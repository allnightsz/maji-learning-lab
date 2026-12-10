const colors = ['#28599A', '#276E75', '#595294', '#81513C', '#5B6E43', '#815778', '#256688']
const initialsImages = new Map()

function initialsImage(name) {
  if (initialsImages.has(name)) return initialsImages.get(name)
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = 128
  const ctx = canvas.getContext('2d')
  const characters = Array.from(name || '人')
  let hash = 0
  characters.forEach(letter => { hash = (hash * 31 + letter.codePointAt(0)) >>> 0 })
  ctx.fillStyle = colors[hash % colors.length]
  ctx.fillRect(0, 0, 128, 128)
  ctx.fillStyle = '#ffffff'
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.font = '600 72px "PingFang SC", "Microsoft YaHei", sans-serif'
  ctx.fillText(characters[0].toUpperCase(), 64, 68)
  const image = canvas.toDataURL('image/png')
  initialsImages.set(name, image)
  return image
}

function photoUrl(value) {
  if (typeof value !== 'string') return ''
  const url = value.trim()
  // The original API sends this placeholder even when the stored photo is empty.
  if (!url || /^(null|undefined)$/i.test(url) || /(?:^|\/)static\/img\/avatar\.png(?:[?#].*)?$/i.test(url)) return ''
  return url.indexOf('upload/') === 0 ? '/' + url : url
}

function update(el, binding) {
  const state = el.userAvatar
  const data = binding.value || {}
  const name = String(data.name || '').trim()
  const url = photoUrl(data.src)
  if (name === state.name && url === state.url) return
  const sourceChanged = state.url !== url
  state.name = name
  state.url = url
  el.alt = name ? name + '的头像' : '用户头像'
  if (sourceChanged) state.failed = false
  if (!url || state.failed) {
    el.src = initialsImage(name)
  } else if (sourceChanged) {
    el.src = url
  }
}

export default {
  bind(el, binding) {
    const state = {
      onError() {
        if (!state.url || state.failed) return
        state.failed = true
        el.src = initialsImage(state.name)
      }
    }
    el.userAvatar = state
    el.setAttribute('data-user-avatar', '')
    el.addEventListener('error', state.onError)
    update(el, binding)
  },
  update,
  unbind(el) {
    el.removeEventListener('error', el.userAvatar.onError)
    delete el.userAvatar
  }
}
