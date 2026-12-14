(() => {
 const a=document.createElement('a');a.href='/start/#lab';a.textContent='打开阈值实验台 ↗';a.setAttribute('aria-label','打开码迹质检告警阈值实验台');
 Object.assign(a.style,{position:'fixed',bottom:'14px',left:'16px',color:'#175793',background:'#fff',border:'1px solid #ccdeec',borderRadius:'20px',padding:'6px 14px',font:'14px/1.5 system-ui,sans-serif',textDecoration:'none',zIndex:'50'});
 document.body.append(a);
 function sync(){a.hidden=!location.hash.includes('/login');a.style.display=a.hidden?'none':'block'}
 sync();window.addEventListener('hashchange',sync);
})();
