'use strict';
(() => {
const {courses, labs, assignments} = lessons;
const majors = ['计算机科学与技术','计算机技术','人工智能'];
const faculty = ['邢老师','孙老师','李老师','赵老师','董老师'];
const icons = {
  student:'M2 9 12 4 22 9 12 14Z M6 11v6q6 5 12 0v-6M22 9v7',
  teacher:'M3 3h18v13H11m1-9h5m-5 4h3M2 21v-2a4 4 0 0 1 8 0v2M9 11a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
  admin:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
  info:'M22 12A10 10 0 1 1 2 12a10 10 0 1 1 20 0 M12 11v5m0-9v.3',
  play:'M6 4 20 12 6 20Z', next:'m9 6 6 6-6 6', arrow:'M3 12h17m-6-6 6 6-6 6',
  book:'M12 6c-3-2-6-2-10-1v14c4-1 7-1 10 1 3-2 6-2 10-1V5c-4-1-7-1-10 1v14',
  file:'M5 3h10l4 4v14H5zM14 3v5h5M9 12h6m-6 4h4',
  clock:'M22 12A10 10 0 1 1 2 12a10 10 0 1 1 20 0 M12 6v6l4 2',
  chip:'M5 5h14v14H5zM9 9h6v6H9zM9 2v3m6-3v3M9 19v3m6-3v3M2 9h3m-3 6h3m14-6h3m-3 6h3',
  chart:'M3 4v16h18M7 16v-3m5 3V8m5 8V4',
  network:'M10 4a2 2 0 1 1 4 0 2 2 0 0 1-4 0M2 18a3 3 0 1 1 6 0 3 3 0 0 1-6 0m14 0a3 3 0 1 1 6 0 3 3 0 0 1-6 0M11 6 6 15m7-9 5 9m-10 3h8',
  code:'m7 7-5 5 5 5m10-10 5 5-5 5M14 4l-4 16',
  cube:'M12 2 2 7v10l10 5 10-5V7L12 2ZM2 7l10 5 10-5M12 12v10M7 5l10 5',
  plus:'M12 4v16M4 12h16', check:'M4 12l5 5L20 6',
  users:'M15 21v-2a5 5 0 0 0-5-5H7a5 5 0 0 0-5 5v2M12 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0M16 3a4 4 0 0 1 0 8m2 4q4 1 4 6',
  note:'M4 5h9M4 5v15h15v-8M9 15l1-4 9-9 3 3-9 9z',
};
const icon=(name,size=18)=>`<svg aria-hidden="true" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="${icons[name]}"/></svg>`;
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const clock=t=>new Date(t).toLocaleString('zh-CN',{month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit'});
const stateKey='maji:campus:v1';
const me=1;
function initial(){
  const examples=[
    [3,me,'145 克与 120 克相差 25 克，150 克正好等距，按较轻样本判为纸袋。170 克距离纸盒 10 克。',86,'三个预测都正确。请再解释纸袋样本移动后，两个样本的中点如何变化。'],
    [21,2,'阈值从 0.50 提高到 0.70，P03 不再误报，P04 变成漏报。若要优先检出异常，我选 0.50。'],
    [7,14,'int count(const int a[6]) {\n    int n = 0;\n    for (int i=0; i<6; ++i) n += a[i] >= 30;\n    return n;\n}\n三组测试的结果依次是 4、6、0。'],
    [2,25,'一次报警后，故障概率为 0.08 ÷ (0.08 + 0.18)，约 30.77%。两次报警后为 0.064 ÷ (0.064 + 0.036) = 64%。'],
    [5,9,'D 有两位共同好友 B、C，E 有一位共同好友 C。优先推荐 D。',80,'初次排序正确。请补充新增直接关系后的候选集合。'],
    [0,18,'周一有两笔支付，均价 100 元。周二有两笔支付，均价 75 元。取消订单不计入金额和笔数，重复购买按订单分别计算。',92,'计算正确。若有效订单为零，应标为无定义，避免把无成交当成零元成交。'],
    [8,20,'从下标 0 开始扫描，仅遇到严格更小的值才更新下标，最后返回下标加一。'],
    [4,30,'TP=3，FP=1，TN=3，FN=1。准确率与召回率均为 75%。修正第 3 件后精确率为 80%，召回率为 100%。',98,'复核结果准确，建议在报告里附上修正前后的混淆矩阵。'],
    [18,32,'四个人在两种状态之间交替变化。第 7 轮为 0,1,0,1。'],
    [9,21,'线上毛利率 25%，门店毛利率 10%。合计毛利为 80 元，除以 500 元得到 16%。',90,'总额计算正确。请说明为什么两个渠道不能按相同权重平均。'],
    [1,35,'优先走 S、B、C、G，路径代价 1 + 2 + 1 = 4。',82,'最短路线正确，还要列出每轮候选节点的估价。']
  ];
  return {tasks:[],staff:[...faculty],members:Array.from({length:36},(_,i)=>Math.floor(i/12)),records:[],drafts:{},submissions:
    examples.map(([task,student,answer,score=null,feedback=''],id)=>({id,task,student,answer,score,feedback,at:0}))};
}
function read(){
  try{
    const value=JSON.parse(localStorage.getItem(stateKey));
    if(value && ['tasks','staff','members','records','submissions'].every(k=>Array.isArray(value[k])) && value.drafts)return value;
  }catch{}
  return initial();
}
let state=read(), volatile=false, timer;
const screen=$('screen'), modal=$('modal');
function toast(text){
  $('message').textContent=text;$('message').hidden=false;
  clearTimeout(timer);timer=setTimeout(()=>$('message').hidden=true,3600);
}
function persist(text){
  try{localStorage.setItem(stateKey,JSON.stringify(state));volatile=false;}
  catch{volatile=true;$('storage').textContent='浏览器限制存储，体验数据仅本次有效';}
  if(text)toast(text+(volatile?'（仅本次有效）':''));
}
const course=i=>courses[i].name;
const tasks=()=>[...state.tasks,...assignments];
const task=id=>tasks().find(x=>x.id===Number(id));
const lab=id=>labs.find(x=>x.id===Number(id));
const related=i=>labs.filter(x=>x.course===i);
const mine=id=>state.submissions.find(f=>f.task===id&&f.student===me);
const pending=()=>state.submissions.filter(f=>f.score===null);
const graded=()=>state.submissions.filter(f=>f.score!==null);
const person=n=>n===me?'体验学生':'同学 '+String(n).padStart(2,'0');
const byCourse=(rows,i)=>rows.filter(f=>task(f.task).course===i);
const arrow=(href,txt='查看全部')=>`<a class="more" href="#${href}">${txt}${icon('next',15)}</a>`;
const badge=(title,tone='blue')=>`<span class="badge ${tone}">${esc(title)}</span>`;
const cardTitle=(ico,title,link='')=>`<div class="cardtitle"><h2>${icon(ico,21)}${title}</h2>${link}</div>`;
const status=f=>!f?badge('待提交','orange'):f.score===null?badge('待批改'):badge(f.score+' 分','green');
const empty=msg=>`<p class="emptyline">${msg}</p>`;
const back=(to,text)=>`<a class="back" href="#${to}">← ${text}</a>`;
const courseMark=i=>`<span class="tile c${i}">${icon(['chip','chart','network','code','cube'][i],27)}</span>`;
const heading=(title,desc,action='')=>`<div class="titlebar"><div><h1>${title}</h1><p>${desc}</p></div>${action}</div>`;
const panel=(ico,title,body,link='')=>`<section class="paper">${cardTitle(ico,title,link)}${body}</section>`;
const listLink=(url,title,description,end='',lead='')=>`<a href="#${url}" class="row">${lead}<div class="copy"><strong>${esc(title)}</strong><small>${esc(description)}</small></div>${end}${icon('next',16)}</a>`;
function courseOptions(selected,all=false){
  return (all?'<option value="">全部课程</option>':'')+courses.map((c,i)=>`<option value="${i}" ${String(selected)===String(i)?'selected':''}>${c.name}</option>`).join('');
}
const courseFilter=()=>`<select id="filter" aria-label="按课程筛选">${courseOptions('',true)}</select>`;
function on(id,event,fn){$(id).addEventListener(event,fn);}
function filterRows(fn){
  const refresh=()=>{$('resultsList').innerHTML=fn($('filter').value)||empty('没有符合条件的记录，试试其他筛选条件。');};
  on('filter','change',refresh);
  if($('query'))on('query','input',refresh);
  if($('stateFilter'))on('stateFilter','change',refresh);
  refresh();
}

const activities=createActivities({labs,courses,course,lab,records,task,tasks,graded,majors,person,persist,
  icon,icons,esc,clock,arrow,panel,badge,heading,back,empty,showDialog,toast,courseOptions,get state(){return state;},refresh:route});
function studentHome(){
  const featured=tasks().filter(t=>!mine(t.id)).slice(0,3);
  const feedback=state.submissions.filter(f=>f.student===me&&f.score!==null).sort((a,b)=>(b.marked||0)-(a.marked||0))[0];
  return `<section class="hero">
    <div><p class="overline"><span>推荐实验</span>人工智能基础与应用</p>
    <h1>质检告警阈值实验</h1>
    <p>调整告警线，用 5 件样品看清误报和漏报的变化。</p>
    <div class="actions"><a href="#lab" class="action">${icon('play',17)}进入实验台</a><a href="#student/work/21" class="action light">实验报告 ${icon('arrow',16)}</a></div></div>
    <img src="lab.svg" alt="" width="540" height="280">
  </section>
  ${activities.news()}
  ${activities.showcase()}
  <div class="columns studentCourses">
  ${panel('book','我的课程',courses.map((c,i)=>listLink('student/course/'+i,c.name,
    state.staff[i]+'　·　'+related(i).length+' 个实验　·　'+tasks().filter(t=>t.course===i).length+' 份作业',
    `<span class="level">${c.stage}</span>`,courseMark(i))).join(''),arrow('student/courses','课程库'))}
  <div class="stack">
    ${panel('file','待交作业',featured.map(t=>listLink('student/work/'+t.id,t.title,course(t.course),status(null))).join('')||empty('作业已全部提交。'),arrow('student/works'))}
    ${feedback?panel('note','最新批改',`<a class="comment" href="#student/work/${feedback.task}"><strong>${esc(task(feedback.task).title)}</strong>${status(feedback)}<p>${esc(feedback.feedback)}</p></a>`):''}
  </div></div>${activities.studentExtra()}`;
}
function library(){
  return heading('课程库','从课程进入实验，修改输入或示例代码，核对每次运行的结果。')+
    `<div class="library">${courses.map((c,i)=>`<a href="#student/course/${i}" class="paper coursecard">
      <div class="line">${courseMark(i)}<h2>${c.name}</h2></div>
      <p>${c.summary}</p><div class="line"><small>${esc(state.staff[i])} · ${related(i).length} 个实验 · ${c.stage}</small>${icon('arrow')}</div></a>`).join('')}</div>`;
}
function coursePage(i){
  const c=courses[i];
  const ordered=related(i).sort((a,b)=>Number(b.id===21)-Number(a.id===21));
  return back('student/courses','课程库')+heading(c.name,c.summary,courseMark(i))+
    `<div class="columns">${panel('book','课程实验',ordered.map((l,index)=>listLink(l.id===21?'lab':'student/lab/'+l.id,l.title,
      l.id===21?'拖动阈值 · 对照样品 · 导出数据':l.file?'C 语言源码 · 预期结果核对':'交互实验 · JavaScript 代码',
      '',`<span class="ordinal">${String(index+1).padStart(2,'0')}</span>`)).join(''))}
    ${panel('file','课程作业',tasks().filter(t=>t.course===i).map(t=>listLink('student/work/'+t.id,t.title,state.staff[i],status(mine(t.id)))).join(''))}</div>`;
}
function records(){
  return [...runs.map(r=>({id:21,at:r.at,note:runText(r)})),...state.records]
   .sort((a,b)=>Date.parse(b.at)-Date.parse(a.at));
}
function runText(r){
  const values=counts(r.t);
  return '阈值 '+fixed(r.t)+'　'+labels.map((l,i)=>l+' '+values[i]).join('，')+(r.note?'。'+r.note:'');
}
function studyAdvice(){
  let summary='保存两次不同的阈值后，就能看到哪些样品改变了判定。先试 0.50，再试 0.70。';
  const latest=runs[0], prior=runs.find(r=>r.t!==latest?.t);
  if(prior){
    const changes=samples.filter(s=>classify(s,prior.t)!==classify(s,latest.t))
      .map(s=>s.id+' 从'+labels[classify(s,prior.t)]+'变为'+labels[classify(s,latest.t)]);
    const old=counts(prior.t), now=counts(latest.t);
    summary='阈值从 '+fixed(prior.t)+' 调到 '+fixed(latest.t)+'。'+
      (changes.length?changes.join('，')+'。':'两条告警线之间没有样品改变判定。')+
      '误报从 '+old[1]+' 件变为 '+now[1]+' 件，漏报从 '+old[2]+' 件变为 '+now[2]+' 件。'+
      (now[2]>old[2]?'如果漏检代价更高，请试着降低阈值。':now[1]>old[1]?'误报增加了，请核对新增告警的样品是否正常。':'下一步可以试一试恰好等于样品分数的阈值。');
  }
  return panel('chart','实验反馈','<p class="prose pre">'+esc(summary)+'</p>',arrow('lab','阈值实验'));
}
function progress(){
  const rows=records(), done=new Set(rows.map(r=>r.id));
  const items=state.submissions.filter(f=>f.student===me);
  return heading('学习记录','回看实验笔记、代码改动和老师的批改意见。',arrow('history','阈值记录与导出'))+activities.studySummary()+
    `<div class="columns">${panel('clock','实验记录',rows.map(r=>listLink(r.id===21?'history':'student/lab/'+r.id,lab(r.id).title+' · '+clock(r.at),r.note)).join('')||empty('完成一次实验并保存记录后，这里就会显示实验笔记。<a href="#lab">进入实验台 →</a>'))}
    <div class="stack">${studyAdvice()}${panel('chart','已记录的实验',courses.map((c,i)=>bar(c.name,related(i).filter(l=>done.has(l.id)).length,related(i).length)).join(''))}
    ${panel('note','作业反馈',items.map(f=>listLink('student/work/'+f.task,task(f.task).title,f.feedback||'已提交，等待老师批改。',status(f))).join(''))}</div></div>`;
}


function experiment(l){
  screen.innerHTML=back('student/course/'+l.course,course(l.course))+heading(esc(l.title),'先试一组输入，再改动一个条件，对照输出的变化。',l.source?`<button class="action light" id="download">下载 ${l.file}</button>`:'')+
   `<div class="columns labgrid">
   <section class="paper live">${cardTitle('play','实验台',`<button id="restart">重置实验</button>`)}
   <iframe sandbox="allow-scripts" referrerpolicy="no-referrer" id="preview" title="交互实验"></iframe>
   <details class="source"><summary>修改 JavaScript 示例</summary><p class="muted">点击运行后，学习记录会保留首处改动的摘要。请勿输入密钥或个人信息。</p>
   <textarea id="source" spellcheck="false" aria-label="JavaScript 示例代码">${esc(l.js)}</textarea>
   <button class="action" id="runCode">运行修改后的代码</button></details></section>
   <div class="stack">
    ${panel('book','实验说明',`<div class="prose">${l.detail}</div>`)}
    ${panel('note','观察笔记',`<form id="memo" class="form"><textarea maxlength="800" rows="3" aria-label="观察笔记" placeholder="记录输入、输出和发现……"></textarea>
    <div class="line"><button class="action">保存实验记录</button>${arrow('student/records','学习记录')}</div></form>`)}
   </div></div>`;
  if(l.source)on('download','click',()=>{
    const a=document.createElement('a');
    a.href=URL.createObjectURL(new Blob([l.source],{type:'text/plain;charset=utf-8'}));
    a.download=l.file;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000);
  });
  // Untrusted edits run only after a click, inside an isolated sandbox without same-origin access.
  function preview(code){
    const safeCode=code.replace(/<\/script/gi,'<\\/script');
    $('preview').srcdoc=`<!doctype html><html lang="zh-CN"><head><meta charset="utf-8">
      <meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'; script-src 'unsafe-inline'; base-uri 'none'; form-action 'none'">
      <style>${l.css}
      body{margin:0;font:15px/1.7 'PingFang SC',sans-serif;color:#183254}
      body :is(main,section){box-sizing:border-box;width:100%!important;max-width:none!important;padding:16px 19px!important;margin:0!important;background:#fff!important;border:none!important}
      body :is(main,section) h2{font-size:19px}button{cursor:pointer}
      body :is(main,section) button:first-of-type{background:#205edc;border-color:#205edc;color:#fff}
      pre,p{overflow-wrap:anywhere;white-space:pre-wrap}#error{color:#a0441e;padding:0 14px}#error:empty{display:none}
      </style></head><body><p id="error" role="alert"></p>${l.html}
      <script>window.onerror=function(message){document.getElementById('error').textContent=message};</script>
      <script>${safeCode}\n</script></body></html>`;
  }
  let lastCode=l.js;
  preview(l.js);
  on('runCode','click',()=>{
    const code=$('source').value;
    if(code!==lastCode){
      const a=lastCode.split('\n'), b=code.split('\n');
      let k=0;
      while(k<a.length && a[k]===b[k])k++;
      const excerpt=line=>(line||'（空行）').trim().slice(0,90);
      state.records.unshift({id:l.id,note:'运行修改后的代码，首处变化在第 '+(k+1)+' 行。'+excerpt(a[k])+' → '+excerpt(b[k]),at:new Date().toISOString()});
      state.records=state.records.slice(0,300);persist('本次代码变化已记入学习记录。');
    }
    lastCode=code;preview(code);$('preview').scrollIntoView({block:'center'});
  });
  on('restart','click',()=>{lastCode=l.js;$('source').value=l.js;preview(l.js);toast('已恢复原始代码和样例输入。');});
  on('memo','submit',e=>{
    e.preventDefault();const field=e.target.querySelector('textarea');
    state.records.unshift({id:l.id,note:field.value.trim()||'已查看实验示例',at:new Date().toISOString()});
    state.records=state.records.slice(0,300);persist('已保存到学习记录。');field.value='';
  });
}

function assignmentDetails(t){
  return `<div class="prose">${t.detail||`<p class="pre">${esc(t.body)}</p>`}</div>`;
}
function assignmentList(teacher){
  const actions=teacher?`<a class="action" href="#teacher/new">${icon('plus')}布置作业</a>`:'';
  screen.innerHTML=heading(teacher?'作业管理':'我的作业','共 '+tasks().length+' 份作业，可按课程筛选。',actions)+
    `<section class="paper"><div class="filters">${courseFilter()}<select id="stateFilter" aria-label="按状态筛选"><option value="">全部状态</option>
    ${teacher?'<option>待批改</option><option>有提交</option><option>暂无提交</option>':'<option>待提交</option><option>待批改</option><option>已批改</option>'}
    </select></div><div id="resultsList"></div></section>`;
  filterRows(c=>tasks().filter(t=>c===''||t.course===Number(c)).map(t=>{
    const f=mine(t.id), submissions=state.submissions.filter(s=>s.task===t.id);
    const marked=submissions.filter(s=>s.score!==null).length;
    const check=$('stateFilter').value;
    const progress=!f?'待提交':f.score===null?'待批改':'已批改';
    if(check && (teacher?(check==='待批改'?marked===submissions.length:check==='有提交'?!submissions.length:submissions.length):check!==progress))return '';
    return listLink((teacher?'teacher/task/':'student/work/')+t.id,t.title,
      course(t.course)+' · '+state.staff[t.course]+(state.drafts[t.id]&&!teacher?' · 草稿已保存':''),
      teacher?badge(submissions.length+' 份提交 · '+(submissions.length-marked)+' 待批改',submissions.length-marked?'orange':'blue'):status(f));
  }).join(''));
}
function work(t){
  const f=mine(t.id), isLab=t.id===21;
  const detail=panel('book','作业要求',assignmentDetails(t),isLab?arrow('lab','进入实验台'):arrow('student/course/'+t.course,'相关实验'));
  const result= f?panel('note',f.score===null?'已提交，等待批改':'批改结果',`<div class="prose">${status(f)}<p class="pre">${esc(f.feedback||'切换到教师端即可查看并批改这份作业。')}</p></div>`,arrow('teacher/grade/'+f.id,'教师批改')):'';
  screen.innerHTML=back('student/works','我的作业')+heading(esc(t.title),course(t.course)+' · '+esc(state.staff[t.course]))+
    `<div class="columns"><div class="stack">${detail}${result}</div>
    ${panel('file','我的答案',`<form class="form" id="answerForm">
      ${isLab?'<button type="button" id="insertRuns">引用最近两次实验记录</button>':''}
      <textarea id="answer" aria-label="我的答案" rows="10" required maxlength="8000" placeholder="写下计算过程、代码或实验结论……">${esc(state.drafts[t.id]??f?.answer??'')}</textarea>
      <small>${f?.score!=null?'重新提交后，原评分将更新为待批改。':'模拟提交只在当前浏览器生效。'}</small>
      <div class="actions"><button class="action" type="submit">${f?'重新提交':'提交作业'}</button><button type="button" id="draft">保存草稿</button></div></form>`)}
    </div>`;
  const saveDraft=()=>{state.drafts[t.id]=$('answer').value;persist();};
  on('draft','click',()=>{saveDraft();toast('已保存草稿。');});
  on('answer','input',saveDraft);
  if(isLab)on('insertRuns','click',()=>{
    if(!runs.length){toast('先到实验台点击“记录本次运行”，再引用结果。');return;}
    const value=[...runs.slice(0,2).reverse().map(runText),$('answer').value].join('\n');
    if(value.length>8000){toast('内容过长，请先精简答案。');return;}
    $('answer').value=value;saveDraft();$('answer').focus();
  });
  on('answerForm','submit',e=>{
    e.preventDefault();const answer=$('answer').value.trim();
    if(!answer)return toast('请先填写答案。');
    if(f?.score!=null&&!confirm('重新提交将清除这份作业当前的评分和评语。确定提交吗？'))return;
    const submission={id:f?f.id:state.submissions.length,task:t.id,student:me,answer,score:null,feedback:'',at:Date.now()};
    state.submissions=state.submissions.filter(item=>item!==f);state.submissions.unshift(submission);
    delete state.drafts[t.id];persist('已提交，可切换到教师端批改。');route();
  });
}

function bar(name,count,total,url=''){
  const content=`<span class="line"><span>${esc(name)}</span><b>${count} / ${total}</b></span><span class="track"><i style="width:${100*count/Math.max(1,total)}%"></i></span>`;
  return url?`<a href="#${url}" class="bar">${content}</a>`:`<div class="bar">${content}</div>`;
}
function stats(items){
  return `<div class="stats">${items.map(([ico,label,value,href],i)=>`<a class="stat" href="#${href}"><span class="tile c${i}">${icon(ico,24)}</span><div><small>${label}</small><strong>${value}</strong></div>${icon('next',16)}</a>`).join('')}</div>`;
}
function submissionRow(f){
  const t=task(f.task);
  return listLink('teacher/grade/'+f.id,t.title,person(f.student)+' · '+course(t.course)+' · '+(f.at?clock(f.at):'示例提交'),status(f));
}
function teacherHome(){
  return heading('教学概览','查看各门课的提交情况，给学生打分并写下修改建议。',`<a href="#teacher/new" class="action">${icon('plus')}布置作业</a>`)+
    stats([['file','已布置作业',tasks().length,'teacher/tasks'],['book','收到提交',state.submissions.length,'teacher/reviews'],['clock','待批改',pending().length,'teacher/reviews/pending'],['check','已批改',graded().length,'teacher/reviews/graded']])+
    `<div class="columns">
    ${panel('note','待批改',pending().slice(0,6).map(submissionRow).join('')||empty('所有提交都已批改。'),arrow('teacher/reviews','全部提交'))}
    ${panel('chart','批改进度',courses.map((c,i)=>bar(c.name,byCourse(graded(),i).length,byCourse(state.submissions,i).length,'teacher/reviews/course'+i)).join(''),'<small>已批改 / 收到提交</small>')}
    </div>`+activities.teacherExtra();
}
function createTask(){
  screen.innerHTML=back('teacher/tasks','作业管理')+heading('布置作业','发布后，学生端的待交作业列表会同步更新。')+
    `<section class="paper composer"><form class="form" id="newTask">
    <label>课程<select name="course">${courseOptions(0)}</select></label>
    <label>作业标题<input name="title" maxlength="60" required placeholder="例如，比较两次运行的错误样本"></label>
    <label>作业要求<textarea name="body" rows="6" maxlength="2000" required placeholder="写明任务、提交内容和评分标准"></textarea></label>
    <div class="actions"><button class="action">发布作业</button>${back('teacher/tasks','取消')}</div>
    </form></section>`;
  on('newTask','submit',e=>{
    e.preventDefault();const data=new FormData(e.target);
    const t={id:tasks().length,course:Number(data.get('course')),title:data.get('title').trim(),body:data.get('body').trim()};
    if(!t.title||!t.body)return toast('请输入标题和作业要求。');
    state.tasks.unshift(t);persist('已发布，学生端可以查看。');location.hash='teacher/task/'+t.id;
  });
}
function teacherTask(t){
  const items=state.submissions.filter(f=>f.task===t.id);
  return back('teacher/tasks','作业管理')+heading(esc(t.title),course(t.course)+' · '+esc(state.staff[t.course]),arrow('student/work/'+t.id,'学生端作答'))+
    `<div class="columns">${panel('book','作业要求',assignmentDetails(t))}
    ${panel('file','学生提交',items.map(submissionRow).join('')||empty('还没有提交。可从上方进入学生端作答。'))}</div>`;
}
function reviews(selected=''){
  screen.innerHTML=heading('提交批改','打开一份作业，核对学生答案并保存评语。')+
    `<section class="paper"><div class="filters">${courseFilter()}<select id="stateFilter" aria-label="按批改状态筛选"><option value="">全部提交</option><option value="pending">待批改</option><option value="graded">已批改</option></select></div><div id="resultsList"></div></section>`;
  if(['pending','graded'].includes(selected))$('stateFilter').value=selected;
  if(/^course[0-4]$/.test(selected))$('filter').value=selected.slice(-1);
  filterRows(c=>state.submissions.filter(f=>(c===''||task(f.task).course===Number(c))&&(!$('stateFilter').value||(f.score===null?'pending':'graded')===$('stateFilter').value)).map(submissionRow).join(''));
}
function grade(f){
  const t=task(f.task);
  screen.innerHTML=back('teacher/reviews','提交批改')+heading(esc(t.title),course(t.course)+' · '+person(f.student)+' · '+majors[state.members[f.student-1]],
    f.student===me?arrow('student/work/'+t.id,'查看学生端反馈'):'')+
    `<div class="columns"><div class="stack">
    ${panel('file','学生答案',`<p class="prose pre">${esc(f.answer)}</p>`,status(f))}
    ${panel('book','作业要求',assignmentDetails(t))}</div>
    ${panel('note','教师批改',`<form id="mark" class="form">
    <label>成绩（0–100 分）<input type="number" name="score" min="0" max="100" step="1" value="${esc(f.score)}" required></label>
    <label>评语<textarea name="feedback" maxlength="1000" rows="6" required placeholder="说明做对的地方和下一步修改建议">${esc(f.feedback)}</textarea></label>
    <button class="action">保存批改</button></form>`)}</div>`;
  on('mark','submit',e=>{
    e.preventDefault();const data=new FormData(e.target);
    if(!data.get('feedback').trim())return toast('请填写评语。');
    f.score=Number(data.get('score'));f.feedback=data.get('feedback').trim();f.marked=Date.now();
    persist(f.student===me?'评分已保存，学生端可查看。':'已保存这份示例提交的评分。');route();
  });
}


function adminHome(){
  return heading('管理概览','按专业查看学生分布，管理课程与任课教师。',arrow('admin/members','查看学生名册'))+
    stats([['users','学生人数',state.members.length,'admin/members'],['teacher','任课教师',new Set(state.staff).size,'admin/courses'],['book','公开课程',courses.length,'admin/courses'],['code','实验项目',labs.length,'admin/courses']])+
    `<div class="columns">
    ${panel('book','课程与任课教师',courses.map((c,i)=>listLink('admin/courses/'+i,c.name,related(i).length+' 个实验 · '+tasks().filter(t=>t.course===i).length+' 份作业',badge(state.staff[i]),courseMark(i))).join(''),arrow('admin/courses','调整任课'))}
    <div class="stack">${panel('users','学生专业分布',majors.map((m,i)=>bar(m,state.members.filter(v=>v===i).length,state.members.length,'admin/members/'+i)).join(''),arrow('admin/members','学生管理'))}
    ${panel('chart','教学数据',listLink('teacher/tasks','作业题目',tasks().length+' 份作业，分布在 5 门课中')+listLink('teacher/reviews','作业批改','已批改 '+graded().length+' 份，待批改 '+pending().length+' 份'))}</div></div>`+activities.adminExtra();
}
function manageCourses(i){
  if(i!==undefined&&courses[i]){
    screen.innerHTML=back('admin/courses','课程管理')+heading(course(i),'调整任课教师后，学生端和教师端的课程信息会同步更新。')+
      `<div class="columns">${panel('book','实验目录',related(i).map(l=>listLink(l.id===21?'lab':'student/lab/'+l.id,l.title,'进入学生端预览')).join(''))}
      ${panel('teacher','任课设置',`<form class="form" id="change"><label>任课教师<select id="staff">${faculty.map((n)=>`<option ${state.staff[i]===n?'selected':''}>${n}</option>`).join('')}</select></label><button class="action">保存任课设置</button></form>`)}</div>`;
    on('change','submit',e=>{
      e.preventDefault();state.staff[i]=$('staff').value;persist('已更新课程的任课教师。');location.hash='admin/courses';
    });return;
  }
  screen.innerHTML=heading('课程管理','选择课程查看实验目录或调整任课教师。')+
   panel('book','全部课程',courses.map((c,i)=>listLink('admin/courses/'+i,c.name,related(i).length+' 个实验 · '+tasks().filter(t=>t.course===i).length+' 份作业',badge(state.staff[i]),courseMark(i))).join(''));
}
function majorOptions(i){
  return majors.map((m,j)=>`<option value="${j}" ${i===j?'selected':''}>${m}</option>`).join('');
}
function roster(major){
  screen.innerHTML=heading('学生管理','名册使用虚拟编号。可按专业筛选，或调整学生所属专业。')+
    `<section class="paper"><div class="filters">
    <select id="filter" aria-label="筛选专业"><option value="">全部专业</option>${majorOptions(Number(major))}</select>
    <input type="search" id="query" placeholder="搜索学生或编号" aria-label="搜索学生或编号"><small id="total"></small>
    </div><div id="resultsList"></div></section>`;
  filterRows(c=>{
    const rows=state.members.map((v,i)=>{
      const n=i+1,name=person(n),code='MJ'+String(n).padStart(3,'0');
      if((c!==''&&v!==Number(c))||!(name+code).toLowerCase().includes($('query').value.trim().toLowerCase()))return '';
      const sent=state.submissions.filter(s=>s.student===n).length;
      return `<div class="row member"><span class="avatar c${v}">${String(n).padStart(2,'0')}</span><div class="copy"><strong>${name}</strong><small>${code} · ${sent} 份提交</small></div><span class="major">${majors[v]}</span><button data-edit="${i}" aria-label="调整${name}的专业">调整专业</button></div>`;
    }).filter(Boolean);
    $('total').textContent='共 '+rows.length+' 人';return rows.join('');
  });
  on('resultsList','click',e=>{
    const button=e.target.closest('button[data-edit]');if(!button)return;
    const i=Number(button.dataset.edit);
    showDialog('调整专业',`<form id="change" class="form"><label>${person(i+1)} 的专业<select id="major">${majorOptions(state.members[i])}</select></label><button class="action">保存修改</button></form>`);
    on('change','submit',e=>{
      e.preventDefault();state.members[i]=Number($('major').value);persist('已调整学生专业。');modal.close();
      $('filter').dispatchEvent(new Event('change'));
    });
  });
}

function showDialog(title,body){
  modal.innerHTML=`<div class="cardtitle"><h2 id="modalTitle">${title}</h2><button aria-label="关闭" id="closeDialog">✕</button></div>${body}`;
  on('closeDialog','click',()=>modal.close());modal.showModal();
}
on('help','click',()=>{
  showDialog('三端体验说明',`<div class="prose">
    <p>学生、教师和管理员共用一套浏览器示例数据。切换角色即可查看每一步的结果。</p>
    <ol><li>在<a href="#lab">学生端</a>记录两次阈值，写报告并提交。</li>
    <li>切换到<a href="#teacher">教师端</a>，打开“体验学生”的提交并批改。</li>
    <li>回到<a href="#student/works">我的作业</a>看评语，或去<a href="#admin">管理端</a>调整专业和任课教师。</li></ol>
    <p>学生首页还能体验三个交互作品、完成随堂挑战和收藏实验。在教师端发布公告、回复讨论后，可切回学生端核对。管理端可以置顶或隐藏讨论。</p>
    <p>公开体验不连接课堂数据库，不会向老师发送作业。真实账号、跨设备同步和 AI 伴学需使用完整课堂系统。</p>
    <button id="reset">恢复示例数据</button></div>`);
  on('reset','click',()=>{
    if(!confirm('将重置当前浏览器的课堂数据，包括作业、批改、任课、名册、实验笔记、收藏、答题、公告与讨论。原阈值实验记录会保留。继续吗？'))return;
    state=initial();persist('示例数据已恢复。');modal.close();location.hash='student';route();
  });
});

const tabs={
  student:[['','学习中心'],['courses','课程库'],['explore','实验库'],['works','我的作业'],['records','学习记录'],['challenge','随堂挑战'],['gallery','作品展览'],['forum','学习社区']],
  teacher:[['','教学概览'],['tasks','作业管理'],['reviews','提交批改'],['forum','学习社区']],
  admin:[['','管理概览'],['courses','课程管理'],['members','学生管理'],['forum','讨论管理']]
};
document.querySelectorAll('[data-role]').forEach(a=>a.insertAdjacentHTML('afterbegin',icon(a.dataset.role,20)));
$('help').insertAdjacentHTML('afterbegin',icon('info',16));
function route(){
  if(!volatile)state=read();
  if(modal.open)modal.close();
  const [root,section,arg]=location.hash.slice(1).split('/');
  const bench=['lab','history','samples'].includes(root);
  const role=['teacher','admin'].includes(root)?root:'student';
  const active=bench?'courses':({course:'courses',lab:'courses',work:'works',grade:'reviews',task:'tasks',new:'tasks',topic:'forum'})[section]||section||'';
  document.querySelectorAll('[data-role]').forEach(a=>{
    if(a.dataset.role===role)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');
  });
  $('tabs').innerHTML=tabs[role].map(([path,label])=>`<a href="#${role}${path?'/'+path:''}" ${active===path?'aria-current="page"':''}>${label}</a>`).join('');
  $('bench').hidden=!bench;screen.hidden=bench;screen.replaceChildren();
  const id=arg!==undefined && /^\d+$/.test(arg)?Number(arg):undefined;
  const put=view=>{screen.innerHTML=view;};
  if(bench){if(!memoryOnly)runs=readHistory();displayHistory();render();}
  else if(section==='forum')put(activities.community(role));
  else if(section==='topic')put(activities.thread(role,id));
  else if(role==='teacher'){
    const item=state.submissions.find(f=>f.id===id);
    if(section==='reviews')reviews(arg);
    else if(section==='tasks')assignmentList(true);
    else if(section==='new')createTask();
    else if(section==='task'&&task(id))put(teacherTask(task(id)));
    else if(section==='grade'&&item)grade(item);
    else put(teacherHome());
  }else if(role==='admin'){
    if(section==='members')roster(id);
    else if(section==='courses')manageCourses(id);
    else put(adminHome());
  }else{
    if(section==='explore')put(activities.catalog(false));
    else if(section==='challenge')put(activities.practice());
    else if(section==='gallery')put(activities.galleryPage());
    else if(section==='courses')put(library());
    else if(section==='course'&&courses[id])put(coursePage(id));
    else if(section==='lab'&&lab(id)&&id!==21)experiment(lab(id));
    else if(section==='works')assignmentList(false);
    else if(section==='work'&&task(id))work(task(id));
    else if(section==='records')put(progress());
    else put(studentHome());
  }
  document.title='码迹 · '+document.querySelector('[data-role][aria-current]').textContent+' · '+(bench?'质检告警阈值实验':(screen.querySelector('.hero')?'学习中心':screen.querySelector('h1,h2')?.textContent)||'学习中心');
  if(bench&&root!=='lab')$(root).scrollIntoView();else window.scrollTo(0,0);
}
on('save','click',()=>toast(memoryOnly?'浏览器限制存储，请及时导出记录。':'已保存阈值 '+fixed(Number($('threshold').value))+' 的实验记录。'));
window.addEventListener('hashchange',route);
window.addEventListener('storage',e=>{
  if(e.key===stateKey&&!volatile){
    if(screen.querySelector('#answerForm, #newTask, #mark, #change, #reply')||modal.open){
      document.querySelectorAll('#main form button, #main form textarea, #modal form button').forEach(el=>el.disabled=true);
      toast('另一标签页已更新数据。为避免覆盖，请刷新页面后继续。');return;
    }
    if($('preview')){state=read();return;}
    state=read();route();
  }
});
route();
})();
