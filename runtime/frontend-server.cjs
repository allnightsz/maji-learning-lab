const fs = require('node:fs')
const http = require('node:http')
const path = require('node:path')
const { pipeline } = require('node:stream')

const host = process.env.MAJI_BIND || '127.0.0.1'
const upstreamHost = process.env.MAJI_BACKEND_HOST || '127.0.0.1'
const port = Number(process.env.MAJI_WEB_PORT || 8002)
const backendPort = Number(process.env.MAJI_BACKEND_PORT || 8089)
const webRoot = process.env.MAJI_WEB_ROOT || path.join(__dirname, 'frontend')
const mime = {
  '.html': 'text/html; charset=utf-8', '.js': 'application/javascript',
  '.json': 'application/json', '.css': 'text/css', '.svg': 'image/svg+xml',
  '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg',
  '.gif': 'image/gif', '.webp': 'image/webp', '.ico': 'image/x-icon',
  '.woff': 'font/woff', '.woff2': 'font/woff2', '.ttf': 'font/ttf',
  '.eot': 'application/vnd.ms-fontobject', '.swf': 'application/x-shockwave-flash',
  '.wasm': 'application/wasm', '.mp4': 'video/mp4'
}

function backendPath(url) {
  const prefix = url.match(/^\/(?:apis|staff-api)(?=[/\?]|$)/)
  if (prefix) {
    const rest = url.slice(prefix[0].length)
    return rest.startsWith('/') ? rest : '/' + rest
  }
  return /^\/(?:static|upload|AppFile|mywebsocket|websocket)(?:[/\?]|$)/.test(url) ? url : null
}

function cookiePrefix(req) {
  if (req.url.startsWith('/staff-api')) return 'maji_staff_'
  if (req.url.startsWith('/apis')) return 'maji_student_'
  const referrer = req.headers.referer || ''
  return (/^https?:\/\/[^/]+\/manager\//.test(referrer)) ? 'maji_staff_' : 'maji_student_'
}

function proxyOptions(request, target) {
  const headers = { ...request.headers, host: host + ':' + backendPort }
  const prefix = cookiePrefix(request)
  const scopedCookies = (headers.cookie || '').split(';').map(entry => entry.trim())
    .filter(entry => entry.startsWith(prefix)).map(entry => entry.slice(prefix.length))
  delete headers.cookie
  if (scopedCookies.length) headers.cookie = scopedCookies.join('; ')
  return {
    hostname: upstreamHost, port: backendPort, path: target, method: request.method,
    headers
  }
}

function reply(res, status, body) {
  res.writeHead(status, { 'content-type': 'text/plain; charset=utf-8' })
  res.end(body)
}

const server = http.createServer(async (req, res) => {
  const target = backendPath(req.url)
  if (target !== null) {
    const upstream = http.request(proxyOptions(req, target), incoming => {
      const headers = { ...incoming.headers }
      if (headers['set-cookie']) {
        const prefix = cookiePrefix(req)
        headers['set-cookie'] = headers['set-cookie'].map(cookie => prefix + cookie)
      }
      res.writeHead(incoming.statusCode, headers)
      pipeline(incoming, res, () => {})
    })
    upstream.on('error', () => {
      if (!res.headersSent) reply(res, 502, '无法连接本机后端（127.0.0.1:8089）')
      else res.destroy()
    })
    req.on('aborted', () => upstream.destroy())
    res.on('close', () => { if (!res.writableEnded) upstream.destroy() })
    req.pipe(upstream)
    return
  }
  if (!['GET', 'HEAD'].includes(req.method)) return reply(res, 405, 'Method not allowed')
  try {
    const url = new URL(req.url, 'http://localhost')
    let name = decodeURIComponent(url.pathname)
    if (name === '/admin' || name === '/admin/') {
      res.writeHead(302, { location: '/manager/?appid=123#/login' })
      return res.end()
    }
    if (name === '/manager') {
      res.writeHead(308, { location: '/manager/' + url.search })
      return res.end()
    }
    if (name.endsWith('/')) name += 'index.html'
    const filename = path.resolve(webRoot, '.' + name)
    if (!filename.startsWith(webRoot + path.sep)) return reply(res, 403, 'Forbidden')
    const stat = await fs.promises.stat(filename)
    if (res.destroyed || res.writableEnded) return
    if (!stat.isFile()) return reply(res, 404, 'Not found')
    res.writeHead(200, {
      'content-type': mime[path.extname(filename)] || 'application/octet-stream',
      'content-length': stat.size
    })
    if (req.method === 'HEAD') return res.end()
    pipeline(fs.createReadStream(filename), res, () => {})
  } catch (error) {
    if (res.destroyed || res.writableEnded) return
    if (res.headersSent) return res.destroy()
    reply(res, error.code === 'ENOENT' || error.code === 'ENOTDIR' ? 404 : 400, 'File unavailable')
  }
})

function writeUpgradeHeaders(socket, response, upgraded) {
  const headers = ['HTTP/1.1 ' + response.statusCode + ' ' + response.statusMessage]
  for (let i = 0; i < response.rawHeaders.length; i += 2) {
    const name = response.rawHeaders[i]
    if (!upgraded && /^(connection|transfer-encoding|keep-alive)$/i.test(name)) continue
    headers.push(name + ': ' + response.rawHeaders[i + 1])
  }
  if (!upgraded) headers.push('Connection: close')
  socket.write(headers.join('\r\n') + '\r\n\r\n')
}

server.on('upgrade', (req, client, head) => {
  const target = backendPath(req.url)
  if (target === null) return client.end('HTTP/1.1 404 Not Found\r\nConnection: close\r\n\r\n')
  const upstream = http.request(proxyOptions(req, target))
  client.on('error', () => upstream.destroy())
  upstream.on('upgrade', (response, remote, initialData) => {
    writeUpgradeHeaders(client, response, true)
    if (head.length) remote.write(head)
    if (initialData.length) client.write(initialData)
    remote.on('error', () => client.destroy())
    remote.on('close', () => client.destroy())
    client.on('close', () => remote.destroy())
    client.pipe(remote).pipe(client)
  })
  upstream.on('response', incoming => {
    // No upgrade. Return the real backend status with a close-delimited body.
    writeUpgradeHeaders(client, incoming, false)
    incoming.pipe(client)
  })
  upstream.on('error', () => {
    if (!client.destroyed) client.end('HTTP/1.1 502 Bad Gateway\r\nConnection: close\r\n\r\n')
  })
  upstream.end()
})

server.listen(port, host, () => console.log('学生端 http://' + host + ':' + port + '/，管理端 /manager/'))
