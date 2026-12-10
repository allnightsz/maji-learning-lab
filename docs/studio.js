'use strict';
const samples = [
  {id:'P01', score:15, defect:false}, {id:'P02', score:35, defect:true},
  {id:'P03', score:50, defect:false}, {id:'P04', score:65, defect:true},
  {id:'P05', score:85, defect:true}
];
const $ = id => document.getElementById(id);
const labels = ['命中','误报','漏报','正确放行'];
const fixed = n => (n / 100).toFixed(2);
const classify = (s, t) => s.score >= t ? (s.defect ? 0 : 1) : (s.defect ? 2 : 3);
const counts = t => samples.reduce((sum,s) => {sum[classify(s,t)]++;return sum;},[0,0,0,0]);
const key = 'maji:threshold:runs:v1';
let memoryOnly = false;
function readHistory(){
  try {
    const rows = JSON.parse(localStorage.getItem(key) || '[]');
    return Array.isArray(rows) ? rows.filter(r=>r && Number.isInteger(r.t) && r.t>=0 && r.t<=100 && typeof r.note==='string' && typeof r.at==='string' && Number.isFinite(Date.parse(r.at))).slice(0,200) : [];
  } catch {return [];}
}
let runs = readHistory();
function tag(name,text){
  const node=document.createElement(name);node.textContent=text;return node;
}
function graph(t){
  const area=$('chart');area.replaceChildren();
  function draw(type,attrs,content){
    const n=document.createElementNS('http://www.w3.org/2000/svg',type);
    for(const [k,v] of Object.entries(attrs))n.setAttribute(k,v);
    if(content!==undefined)n.textContent=content;
    area.append(n);return n;
  }
  const x=v=>56+v*5.05, y=i=>46+29*i;
  draw('rect',{x:x(t),y:28,width:x(100)-x(t),height:151,fill:'#76aef2',opacity:'.13'});
  for(const n of [0,25,50,75,100]){
    draw('line',{x1:x(n),x2:x(n),y1:28,y2:179,stroke:'#58738b','stroke-dasharray':'2 5'});
    draw('text',{x:x(n),y:200,'text-anchor':'middle',fill:'#c7d9eb','font-size':12},fixed(n));
  }
  samples.forEach((s,i)=>{
    draw('text',{x:2,y:y(i)+4,fill:'#d6e4f2','font-size':13},s.id);
    draw('line',{x1:x(0),x2:x(100),y1:y(i),y2:y(i),stroke:'#52718b','stroke-opacity':'.46'});
    const px=x(s.score),py=y(i);
    if(s.defect)draw('polygon',{points:[[px,py-6],[px+6,py],[px,py+6],[px-6,py]].map(p=>p.join(',')).join(' '),fill:'#ffc378'});
    else draw('circle',{cx:px,cy:py,r:5.5,fill:'#73d4c6'});
    draw('text',{x:px+12,y:py+4,fill:'#edf4fa','font-size':12},fixed(s.score));
  });
  draw('line',{x1:x(t),x2:x(t),y1:24,y2:179,stroke:'#f5f9fd','stroke-width':1.7,'stroke-dasharray':'4 4'});
  draw('text',{x:Math.max(78,Math.min(526,x(t))),y:17,'text-anchor':'middle',fill:'#fff','font-size':13},'阈值 '+fixed(t));
  area.setAttribute('aria-label','告警阈值 '+fixed(t)+'。样品分数和实际类别详见下方逐件核对表。');
}
function render(){
  const t=Number($('threshold').value);$('value').textContent=fixed(t);$('threshold').setAttribute('aria-valuetext',fixed(t));
  graph(t);
  $('rows').replaceChildren(...samples.map(s=>{
    const row=document.createElement('tr'),k=classify(s,t);
    [s.id,fixed(s.score),s.defect?'异常':'正常',labels[k]].forEach(v=>row.append(tag('td',v)));
    row.lastChild.className=k===1||k===2?'warn':'good';return row;
  }));
  $('metrics').replaceChildren(...counts(t).map((v,i)=>{
    const n=document.createElement('div');n.className='metric';n.append(tag('strong',String(v)),tag('span',labels[i]));return n;
  }));
  const prev=runs[0];
  if(prev && prev.t!==t){
    const changed=samples.filter(s=>classify(s,prev.t)!==classify(s,t)).map(s=>s.id+' 从'+labels[classify(s,prev.t)]+'变为'+labels[classify(s,t)]);
    $('comparison').textContent='与最近记录 '+fixed(prev.t)+' 相比，'+(changed.length?changed.join('，'):'五件样品的判定相同')+'。';
  }else $('comparison').textContent=prev?'当前阈值与最近一次记录相同。':'';
}
function displayHistory(){
  $('runs').replaceChildren();
  $('export').disabled=!runs.length;
  if(!runs.length){const li=tag('li','运行一次后，这里会保存阈值、结果和观察笔记。');li.className='empty';$('runs').append(li);}
  for(const r of runs){
    const li=document.createElement('li'),btn=document.createElement('button');btn.className='record';
    const v=counts(r.t),time=new Date(r.at).toLocaleString('zh-CN',{month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit'});
    btn.append(tag('strong',time+'　阈值 '+fixed(r.t)),tag('span','命中 '+v[0]+' · 误报 '+v[1]+' · 漏报 '+v[2]+(r.note?'　'+r.note:'')));
    btn.addEventListener('click',()=>{$('threshold').value=r.t;$('note').value=r.note;render();$('status').textContent='已恢复阈值 '+fixed(r.t);$('threshold').focus();});
    li.append(btn);$('runs').append(li);
  }
}
$('threshold').addEventListener('input',render);
document.querySelectorAll('[data-preset]').forEach(b=>b.addEventListener('click',()=>{$('threshold').value=b.dataset.preset;render();}));
$('save').addEventListener('click',()=>{
  if(!memoryOnly)runs=readHistory();
  runs.unshift({t:Number($('threshold').value),note:$('note').value.trim(),at:new Date().toISOString()});runs=runs.slice(0,200);
  try{localStorage.setItem(key,JSON.stringify(runs));}
  catch {memoryOnly=true;$('historyHelp').textContent='当前浏览器限制存储，请在离开前导出 CSV。';}
  $('note').value='';displayHistory();render();$('status').textContent='已保存第 '+runs.length+' 条运行记录。';
});
window.addEventListener('storage',e=>{if(e.key===key&&!memoryOnly){runs=readHistory();displayHistory();render();}});
$('export').addEventListener('click',()=>{
  const csvCell=x=>{let t=String(x);if(/^[\s]*[=+@-]/.test(t)) t="'"+t;return '"'+t.replaceAll('"','""')+'"';};
  const data=[['时间','阈值',...labels,'观察笔记'],...runs.map(r=>[r.at,fixed(r.t),...counts(r.t),r.note])].map(r=>r.map(csvCell).join(',')).join('\r\n');
  const url=URL.createObjectURL(new Blob(['\ufeff'+data],{type:'text/csv;charset=utf-8'}));const a=document.createElement('a');a.href=url;a.download='码迹-阈值实验记录.csv';a.click();setTimeout(()=>URL.revokeObjectURL(url),1500);
});
if(['127.0.0.1','localhost'].includes(location.hostname) && location.port==='8002' && location.pathname.startsWith('/start/'))document.querySelectorAll('.local-only').forEach(a=>a.hidden=false);
displayHistory();render();
