'use strict';
// These activities share the browser's classroom data. No account or network request is needed.
function createActivities(ctx){
  const {labs,courses,course,lab,records,task,tasks,graded,majors,person,persist,
    icon,esc,clock,arrow,panel,badge,heading,back,empty,showDialog,toast,courseOptions}=ctx;
  const get=()=>ctx.state;
  const data=()=>get().activities ??= {
    favorites:[],answers:{},mistakes:[],notices:[],topics:[],replies:{},likes:[],hidden:[],pins:[],selected:0
  };
  const labUrl=id=>id===21?'#lab':'#student/lab/'+id;
  const section=(title,action='',subtitle='')=>`<div class="areaTitle"><div><h2>${title}</h2>${subtitle?`<p>${subtitle}</p>`:''}</div>${action}</div>`;
  const colors=['#2d65ec','#007c6c','#7250c6','#a4560b','#086d9c'];
  const glyph={
    star:'M12 3l2.95 5.98 6.6.96-4.78 4.65 1.13 6.57L12 18.05 6.1 21.16l1.13-6.57-4.78-4.65 6.6-.96z',
    chat:'M5 17a9 9 0 1 1 5 3l-6 1z M8 10h8m-8 4h5',
    speaker:'M4 9h4l12-5v15L8 14H4V9zm4 0v5l2 6H7l-2-6',
    path:'M4 6h12a3 3 0 1 1 0 6H8a3 3 0 1 0 0 6h12m-3-3 3 3-3 3',
    target:'M20 12a8 8 0 1 1-8-8m4 8a4 4 0 1 1-4-4m0 4 9-9m-1 1v4h-4V4h4',
    download:'M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5',
    heart:'M12 21 3 12C-2 5 7 0 12 6c5-6 14-1 9 6Z',
    search:'M17 10A7 7 0 1 1 3 10a7 7 0 1 1 14 0zm-2 5 6 6',
    up:'M5 14l7-7 7 7'
  };
  Object.assign(ctx.icons,glyph);
  const groups=[
    ['程序基础','练习条件判断和数组遍历，检查容易遗漏的边界值。',[3]],
    ['数据与模型','从订单数据开始，尝试分类、预测和模型评价。',[1,0]],
    ['综合应用','用图搜索和概率推断解决路径与传播问题。',[2,4]]
  ];
  const challenges=[
   [21,'质检阈值','样品分数为 0.50，告警阈值也为 0.50，人工复核为正常。该如何记录？',['命中','误报','正确放行'],1,'分数等于阈值也会告警。样品实际正常，所以这次告警属于误报。'],
   [3,'条件判断','读数依次为 29、30、32、28、30、31。把 > 30 改成 >= 30 后，多算了几笔？',['2 笔','1 笔','4 笔'],0,'只有两个恰好等于 30 的读数改变了判定。'],
   [1,'订单统计','两笔已支付订单分别为 80 元和 120 元，另有一笔 60 元的订单取消了。按支付订单计算，客单价是多少？',['86.67 元','130 元','100 元'],2,'只对已支付订单求平均，合计 200 元除以 2 笔。'],
   [9,'共同好友','A 认识 B 和 C，D 也认识 B 和 C，E 只认识 C。按共同好友数，先为 A 推荐谁？',['D','E','两人相同'],0,'D 与 A 有两位共同好友，E 与 A 只有一位。'],
   [16,'路径规划','A* 使用 f = g + h。起点在 (1,1)，终点在 (4,3)，只能水平或竖直移动。起点的曼哈顿距离是多少？',['3','5','7'],1,'横向移动 3 格、纵向移动 2 格，合计 5 格。'],
   [0,'最近邻分类','140 克的样本是纸袋，180 克的样本是纸盒。按等距取较轻样本的规则，160 克会被分到哪一类？',['纸盒','无法确定','纸袋'],2,'两个样本都相差 20 克，规则要求等距时取较轻的 140 克样本。'],
   [11,'数组遍历','库存依次为 12、7、9、7、10，要找首次最低库存，哪天应当被保留？',['第 2 天','第 4 天','第 5 天'],0,'并列最小时保留原下标，只有严格更小才更新。'],
   [7,'加权毛利率','两个品类销售额分别为 100 元和 300 元，毛利分别为 40 元和 30 元。合计毛利率是多少？',['25%','17.5%','35%'],1,'总毛利 70 元除以总销售额 400 元，得到 17.5%。'],
   [22,'消息扩散','网络中只有 A—B、B—C、C—D 三条边。消息从 A 出发，每轮传播一跳。两轮结束后，有多少人知道消息（含 A）？',['2 人','4 人','3 人'],2,'第一轮到达 B，第二轮到达 C。D 在第三轮才收到。'],
   [18,'Q 学习','旧 Q 值为 2，学习率为 0.5，目标值为 8。按 Q ← Q + α(目标值 − Q) 更新，结果是多少？',['5','6','8'],0,'目标值与旧值相差 6，更新其中的一半，即从 2 增加到 5。']
  ];
  const answers=()=>Object.entries(data().answers);
  function roadmap(){
    const finished=new Set(records().map(r=>r.id));
    return `<div class="road">${groups.map(([name,desc,ids],i)=>{
      const list=ids.flatMap(k=>labs.filter(l=>l.course===k));
      const n=list.filter(l=>finished.has(l.id)).length;
      const next=list.find(l=>!finished.has(l.id))||list[0];
      return `<div class="stage"><span class="num c${i}">0${i+1}</span><div><div class="line"><b>${name}</b><small>已记录 ${n} / ${list.length}</small></div>
      <p>${desc}</p><a href="${labUrl(next.id)}">${n===list.length?'回看':'下一项'} · ${next.title} ${icon('arrow',14)}</a></div></div>`;
    }).join('')}</div>`;
  }
  function quiz(){
    const d=data(), idx=d.selected, [id,title,q,options,correct,why]=challenges[idx], choice=d.answers[idx];
    const answered=choice!==undefined, count=answers().length;
    const next=Array.from(challenges,(_,i)=>(idx+i+1)%challenges.length).find(i=>d.answers[i]===undefined)??-1;
    const wrong=answers().filter(([i,a])=>challenges[i][4]!==a);
    return `<div class="quizBody"><div class="line">${badge(title)}<small>第 ${idx+1} / ${challenges.length} 题</small></div>
      <p class="question">${q}</p>
      <div class="choices">${options.map((label,i)=>`<button data-op="choose" data-id="${i}" ${answered?'disabled':''} class="${!answered?'':i===correct?'right':choice===i?'incorrect':''}"><b>${'ABC'[i]}</b>${label}${answered&&i===correct?icon('check'):''}</button>`).join('')}</div>
      ${answered?`<p class="explain" role="status"><b>${choice===correct?'答对了。':'答案是 '+('ABC'[correct])+'。'}</b>${why} <a href="${labUrl(id)}">动手验证 ↗</a></p>`:''}
      <div class="line quizFoot"><small>已答 ${count} 题 · 正确 ${count-wrong.length} 题</small>
      ${answered?`<button class="action" data-op="${next<0?'restart':'advance'}" data-id="${next}">${next<0?'再练一轮':'下一题'} ${icon('arrow',15)}</button>`:
      `<a href="${labUrl(id)}">相关实验 ↗</a>`}</div></div>`;
  }
  function review(){
    const ids=data().mistakes;
    showDialog('错题回顾',`<div class="prose">${ids.length?ids.map(i=>{
      const [id,title,q,options,correct,why]=challenges[i];
      return `<div class="retry"><b>${title}</b><p>${q}</p><details><summary>看解析</summary><p>${options[correct]}。${why}</p></details>
      <div class="line"><a href="${labUrl(id)}">相关实验 ↗</a><button data-op="retry" data-id="${i}">重新作答</button></div></div>`;
    }).join(''):'答错的题目会收录在这里，订正后自动移除。'}</div>`);
  }
  function renderQuiz(){
    $('challenge').innerHTML=quiz();
    $('errors').textContent='错题回顾 · '+data().mistakes.length;
    if($('numbers'))$('numbers').innerHTML=numbers();
    persist();
  }
  function quizAction(op,i){
    const d=data();
    if(op==='choose'){
      if(d.answers[d.selected]!==undefined)return;
      d.answers[d.selected]=i;
      d.mistakes=d.mistakes.filter(x=>x!==d.selected);
      if(i!==challenges[d.selected][4])d.mistakes.push(d.selected);
    }else if(op==='restart'){d.answers={};d.selected=0;}
    else if(op==='retry'){modalClose();d.selected=i;delete d.answers[i];}
    else d.selected=i;
    renderQuiz();
    if(op!=='choose')$('challenge').querySelector('button:enabled')?.focus({preventScroll:true});
  }

  function numbers(){
    const d=data();
    return '<div class="numbers">'+challenges.map((q,i)=>{
      const cls=d.answers[i]===undefined?'':d.answers[i]===q[4]?'passed':'missed';
      const label=cls==='passed'?'已答对':cls==='missed'?'待订正':'未答';
      return '<button class="'+cls+'" data-op="advance" data-id="'+i+'" aria-label="第 '+(i+1)+' 题，'+label+'" aria-current="'+(i===d.selected)+'">'+(i+1)+'</button>';
    }).join('')+'</div><p class="chartHint">选题号可回看解析。绿色为已答对，橙色为待订正。</p>';
  }
  function practice(){
    return heading('随堂挑战','每门课两道题。选择答案后可以查看解析，或进入实验检验自己的判断。')+
      '<div class="columns"><div class="stack">'+panel('target','练习题','<div id="challenge">'+quiz()+'</div>', '<button class="plain" id="errors" data-op="review">错题回顾 · '+data().mistakes.length+'</button>')+
      panel('chart','本轮作答情况','<div id="numbers">'+numbers()+'</div>')+'</div>'+
      panel('path','学习路径','<div id="road">'+roadmap()+'</div>',arrow('student/records','学习记录'))+'</div>';
  }
  const keywords=['最近邻 距离 标签','订单 支付 平均值','投票 意见 振荡','边界 数组 温度','','分类 混淆矩阵','分类 阈值 召回率','毛利率 加权','漏斗 点击 支付','共同好友 图 推荐','扩散 传播 轮次','库存 最小值 数组','连续增长 函数','促销 销售 毛利','活动 到场率 漏斗','退款 比率 去重','A* 搜索 最短路径','贝叶斯 后验 故障','Q 学习 强化学习','用水量 连续 条件','加权 折扣 促销','告警 阈值 误报 漏报','传播 消息 网络','贝叶斯 概率 报警'];
  const labOrder=[0,16,3,7,22,18,21,11,1,2,5,6,8,9,10,12,13,14,15,17,19,20,23];
  const isStar=id=>data().favorites.includes(id);
  function star(id){
    const label=isStar(id)?'取消收藏':'收藏';
    return `<button data-op="favorite" data-id="${id}" aria-pressed="${isStar(id)}" aria-label="${label}《${esc(lab(id).title)}》" title="${label}" class="fav">${icon('star',19)}</button>`;
  }
  function labCard(l){
    return `<div class="labCard"><a href="${labUrl(l.id)}"><small style="color:${colors[l.course]}"><i></i>${course(l.course)}</small>
    <b>${esc(l.title)}</b><span>${keywords[l.id].split(' ').join(' · ')}</span></a>${star(l.id)}</div>`;
  }
  function catalog(home){
    return `<section class="area" id="explorer">
      ${section('实验库',home?arrow('student/explore','全部 23 个实验'):arrow('student','学习中心'))}
      <div class="exploreTools"><div class="chips" id="chips">
      ${['精选','AI 基础','数据分析','社会计算','C 语言','高级 AI','我的收藏'].map((t,i)=>`<button data-op="selectCourse" data-id="${i}" aria-pressed="${i===0}">${!i&&!home?'全部':t}</button>`).join('')}</div>
      <label class="quickSearch">${icon('search')}<input type="search" id="labSearch" placeholder="搜索实验或知识点" aria-label="搜索实验或知识点"></label></div>
      <div class="labList" id="labList" data-home="${home}">${labOrder.slice(0,home?6:23).map(id=>labCard(lab(id))).join('')}</div></section>`;
  }
  function findLabs(){
    const i=Number($('chips').querySelector('[aria-pressed=true]').dataset.id);
    const text=$('labSearch').value.toLowerCase().trim();
    const matches=labOrder.map(lab).filter(l=>(!i||(i===6?isStar(l.id):i-1===l.course))&&
      (l.title+course(l.course)+keywords[l.id]).toLowerCase().includes(text));
    const home=$('labList').dataset.home==='true';
    $('labList').innerHTML=matches.slice(0,home&&!i&&!text?6:23).map(labCard).join('')||
      empty(i===6&&!text?'点击实验右上角的星标，就能在这里找到它。':'没有匹配的实验，请换个关键词或切换分类。');
  }
  const gallery=[
    [16,'巡检机器人的最短路','在地图上摆放障碍，看机器人怎么绕路。','A* 搜索'],
    [22,'一条消息能传多远','切换消息源，逐轮观察哪些同学收到了消息。','网络传播'],
    [7,'两家门店的毛利账','改变销售额，看看哪家店对总毛利率影响更大。','加权平均']
  ];
  const visual=(body)=>`<svg viewBox="0 0 360 156" aria-hidden="true" fill="none">${body}</svg>`;
  const dots=[[70,77],[138,32],[154,119],[230,71],[294,30],[304,121],[232,136]];
  const edges=[[0,1],[0,2],[1,3],[2,3],[2,6],[3,4],[3,5],[3,6],[5,6]];
  function network(source=0,turn=1){
    let seen=new Set([source]),latest=new Set(seen);
    for(let round=0;round<turn;round++){
      const next=new Set();
      for(const [a,b] of edges){
        if(seen.has(a)&&!seen.has(b))next.add(b);
        if(seen.has(b)&&!seen.has(a))next.add(a);
      }
      next.forEach(v=>seen.add(v));latest=next;
    }
    const lines=edges.map(([a,b])=>`<path d="M${dots[a].join(' ')} L${dots[b].join(' ')}" stroke="${seen.has(a)&&seen.has(b)?'#097c8e':'#77bcbf'}" stroke-width="2" stroke-dasharray="${seen.has(a)&&seen.has(b)?'none':'4 4'}"/>`).join('');
    const nodes=dots.map(([x,y],i)=>`<g transform="translate(${x} ${y})">${i===source?'<circle r="26" fill="#12ae9a" opacity=".17"/>':''}<circle r="${i===source?19:15}" fill="${i===source?'#056776':seen.has(i)?'#10a896':'white'}" stroke="#fbffff" stroke-width="2"/><text y="5" font-weight="650" text-anchor="middle" fill="${seen.has(i)?'#fff':'#24888a'}">${'ABCDEFG'[i]}</text></g>`).join('');
    return {image:visual(lines+nodes),total:seen.size,newNames:[...latest].map(i=>'ABCDEFG'[i]).join('、')||'无'};
  }
  function chart(a,b){
    const bars=[[71,a,'甲店','#7662e8'],[158,b,'乙店','#aca0ff'],[245,a+b,'合计','#5745c9']];
    return visual('<path d="M43 127H320M43 81H320M43 35H320" stroke="#a198e2" stroke-opacity=".6" stroke-dasharray="4 4"/>'+
      bars.map(([x,v,n,c])=>`<rect x="${x}" y="${127-v*99/(a+b)}" width="46" height="${v*99/(a+b)}" rx="6" fill="${c}"/><text text-anchor="middle" x="${x+23}" y="${120-v*99/(a+b)}" fill="#493997" font-weight="600" font-size="14">${v}</text><text text-anchor="middle" x="${x+23}" y="145" fill="#493997" font-size="13">${n}</text>`).join(''));
  }
  const initialWalls=[2,5,11,14,16,20,22,25,31,37,38,43];
  function solve(walls){
    const end=44,open=new Set([0]),cost=[0],parent=[];
    const h=i=>8-i%9+4-Math.floor(i/9);
    while(open.size){
      const cur=[...open].sort((a,b)=>cost[a]+h(a)-cost[b]-h(b)||h(a)-h(b))[0];
      if(cur===end){
        const path=[];for(let v=cur;v!==undefined;v=parent[v])path.unshift(v);
        return path;
      }
      open.delete(cur);
      for(const n of [cur+1,cur+9,cur-1,cur-9]){
        if(n<0||n>end||Math.abs(n%9-cur%9)>1||walls.has(n))continue;
        if(cost[n]===undefined||cost[n]>cost[cur]+1){
          cost[n]=cost[cur]+1;parent[n]=cur;open.add(n);
        }
      }
    }
    return [];
  }
  function previewMap(){
    const x=i=>76+(i%9)*26, y=i=>26+Math.floor(i/9)*26;
    const cells=Array.from({length:45},(_,i)=>`<rect x="${x(i)-11}" y="${y(i)-11}" width="22" height="22" rx="4" fill="${initialWalls.includes(i)?'#799eef':'#ffffffcf'}"/>`).join('');
    const route=solve(new Set(initialWalls));
    return visual(cells+`<polyline stroke-linejoin="round" stroke="#235fe7" stroke-width="5" points="${route.map(i=>x(i)+','+y(i)).join(' ')}"/><circle cx="76" cy="26" r="8" fill="#245ade"/><circle cx="284" cy="130" r="8" fill="#ff9753"/>`);
  }
  function showcase(){
    const images=[previewMap(),network(0,2).image,chart(120,280)];
    return `<section class="area">${section('作品展览',arrow('student/gallery','查看作品与原理'))}
    <div class="gallery">${gallery.map(([,name,desc,tag],i)=>`<button class="piece" data-op="piece" data-id="${i}">
      <span class="art art${i}">${images[i]}</span><span class="caption"><span class="line"><b>${name}</b>${icon('arrow',18)}</span>
      <span>${desc}</span><small>${tag}　·　交互作品 0${i+1}</small></span></button>`).join('')}</div></section>`;
  }
  const modalClose=()=>$('modal').close();
  function openPiece(i){
    const [id,name,desc]=gallery[i];
    const line=(label,id,max,val,min=0,step=1)=>`<label class="adjust">${label}<output id="${id}N">${val}</output><input id="${id}" type="range" min="${min}" max="${max}" step="${step}" value="${val}"></label>`;
    const config=[
      '<div class="mapBoard" id="grid"></div><div class="line"><small>点击格子增减障碍，浅蓝格表示最短路。</small><button id="clearMap">恢复地图</button></div>',
      `<div class="art art1" id="graphView"></div><label>消息源 <select id="origin">${Array.from('ABCDEFG',(s,i)=>`<option value="${i}">${s}</option>`).join('')}</select></label>${line('传播轮数','turn',4,1)}`,
      `<div class="art art2" id="graphView"></div>${line('甲店销售额（元） · 毛利率 40%','shopA',500,120,20,20)}${line('乙店销售额（元） · 毛利率 10%','shopB',500,280,20,20)}`
    ];
    showDialog(name,`<div class="workshop"><p>${desc}</p>${config[i]}<p id="outcome" role="status"></p>
      <div class="line"><button type="button" id="remember">保存观察结果</button><a href="${labUrl(id)}" class="action">相关实验 ${icon('arrow',15)}</a></div></div>`);
    const walls=new Set(initialWalls);
    function calc(){
      let result;
      if(i===0){
        const route=solve(walls);
        $('grid').innerHTML=Array.from({length:45},(_,k)=>{
          const end=k===0||k===44;
          const label=k===0?'起':k===44?'终':walls.has(k)?'障碍':route.includes(k)?'路径':'空格';
          return `<button aria-label="第${Math.floor(k/9)+1}行第${k%9+1}列 ${label}" data-cell="${k}" class="${end?'fixed':walls.has(k)?'wall':route.includes(k)?'pathCell':''}" ${end?'disabled':''}>${end?label:''}</button>`;
        }).join('');
        result=walls.size+' 个障碍，'+(route.length?'从起点到终点最少需要 '+(route.length-1)+' 步。':'终点不可达。试着移除一处障碍。');
      }else if(i===1){
        const turn=Number($('turn').value),from=Number($('origin').value), net=network(from,turn);
        $('turnN').value=turn;$('graphView').innerHTML=net.image;
        result='从 '+('ABCDEFG'[from])+' 出发，第 '+turn+' 轮共有 '+net.total+' 人知情。'+(turn?'本轮新增 '+net.newNames+'。':'消息还没有传出。');
      }else{
        const a=Number($('shopA').value),b=Number($('shopB').value);
        $('shopAN').value=a;$('shopBN').value=b;$('graphView').innerHTML=chart(a,b);
        result='两店毛利合计 '+(a*.4+b*.1).toFixed(2)+' 元，除以总销售额 '+(a+b)+' 元，合计毛利率为 '+((40*a+10*b)/(a+b)).toFixed(2)+'%。';
      }
      $('outcome').textContent=result;
    }
    calc();
    if(i===0){
      $('grid').onclick=e=>{
        const k=Number(e.target.dataset.cell);
        if(!(k>0&&k<44))return;
        if(walls.has(k))walls.delete(k);else walls.add(k);
        calc();$('grid').children[k].focus({preventScroll:true});
      };
      $('clearMap').onclick=()=>{walls.clear();initialWalls.forEach(v=>walls.add(v));calc();};
    }else $('modal').querySelectorAll('select,input').forEach(el=>el.oninput=calc);
    $('remember').onclick=()=>{
      get().records.unshift({id,note:name+' · '+$('outcome').textContent,at:new Date().toISOString()});
      get().records=get().records.slice(0,300);persist('已保存到学习记录。');modalClose();
      if($('road'))$('road').innerHTML=roadmap();
    };
  }


  const baseTopics=[
    [0,'为什么 160 克的商品会被分到纸袋？','纸袋样本是 140 克，纸盒是 180 克。距离相同的时候，调换数组中的顺序，会不会改变结果？','同学 08','先比较距离，再比较样本重量。这道题明确规定选较轻的样本，所以顺序改变也应该选纸袋。'],
    [3,'温度计数怎么测出漏掉了等号？','我用 29、31 测试，两种写法输出一样。怎样设计一组能看出区别的输入？','同学 14','给六个 30。用大于号会得到 0，改成大于等于应当得到 6。'],
    [16,'A* 搜索找到的路线为什么不同？','我和同学的路线都走了 7 步，但是转弯的位置不同。有什么办法确认结果对不对？','同学 31','先检查有没有穿墙或斜走，再用广度优先搜索复核最短步数。在等代价网格中，最短路线可以有多条。'],
    [7,'两家店的毛利率能不能直接取平均？','我用 40% 和 10% 求平均得到了 25%，但程序算出来的更低，应该按什么核对？','同学 19','看两家店的销售额是否相同。分别计算毛利额，再用毛利之和除以销售额之和。'],
    [2,'投票结果为什么每两轮就会重复？','更新数组时如果从左到右直接改，结果好像很快就稳定了。同步投票应该怎么写？','同学 27','每轮都从旧数组读取，用新数组记录结果。等所有成员都算完，才替换上一轮的数据。']
  ].map(([labId,title,body,author,reply],id)=>({id,course:lab(labId).course,labId,title,body,author,reply}));
  const notices=()=>[...data().notices,
    {title:'实验报告记得对照两次结果，说明 P03 和 P04 的变化',body:'先在质检实验台分别记录 0.50 和 0.70 两组数据，再引用到报告中。请结合样品编号说明误报与漏报的变化。',course:0,href:'#student/work/21'},
    {title:'C 语言边界测试：请多试一组六个 30 的输入',body:'分别运行大于和大于等于两种判断，记录输出。再把全部输入改为 29，解释两组测试为什么不同。',course:3,href:labUrl(3)},
    {title:'路径规划实验可以先在地图上试走',body:'添加障碍后观察最少步数，再到代码实验中尝试修改搜索的启发函数。注意障碍和路线是否相交。',course:4,href:labUrl(16)}
  ];
  const topics=()=>[...data().topics,...baseTopics].sort((a,b)=>Number(data().pins.includes(b.id))-Number(data().pins.includes(a.id)));
  const replies=t=>[...(t.reply?[{body:t.reply,author:get().staff[t.course]}]:[]),...(data().replies[t.id]||[])];
  const published=()=>topics().filter(t=>!data().hidden.includes(t.id));
  const news=()=>`<button type="button" class="news" data-op="notice" data-id="0"><span>${icon('speaker',19)}课堂公告</span><b>${esc(notices()[0].title)}</b>${icon('next',16)}</button>`;
  function noticeList(role){
    return panel('speaker','课堂公告',notices().slice(0,5).map((n,i)=>`<button class="simpleRow" data-op="notice" data-id="${i}"><span>${esc(n.title)}<small>${course(n.course)} · ${esc(n.author||get().staff[n.course])} · ${n.at?clock(n.at):'示例公告'}</small></span>${icon('next',16)}</button>`).join(''),
      role==='teacher'?'<button class="plain" data-op="announce">＋ 发布公告</button>':'<button class="plain" data-op="notices">全部公告</button>');
  }
  function notice(i){
    const n=notices()[i];
    showDialog('课堂公告',`<div class="prose"><b>${esc(n.title)}</b><p><small>${course(n.course)} · ${esc(n.author||get().staff[n.course])} · ${n.at?clock(n.at):'示例公告'}</small></p><p class="pre">${esc(n.body)}</p><div class="line"><button data-op="notices">全部公告</button><a class="action" href="${n.href||'#student/course/'+n.course}">${n.href?'查看任务':'进入课程'} →</a></div></div>`);
  }
  const roleName=()=>location.hash.startsWith('#teacher')?'teacher':location.hash.startsWith('#admin')?'admin':'student';
  function forumRows(role,short=false,c=''){
    const d=data(),items=(role==='admin'?topics():published()).filter(t=>c===''||t.course===Number(c));
    return items.slice(0,short?4:items.length).map(t=>`<div class="threadRow"><a class="topicLink" href="#${role}/topic/${t.id}">
      <span class="avatar c${t.course}">${esc(t.author==='体验学生'?'我':t.author.slice(-2))}</span>
      <span class="threadCopy"><b>${d.pins.includes(t.id)?badge('置顶'):''}${d.hidden.includes(t.id)?badge('已隐藏','orange'):''}${esc(t.title)}</b>
      <small>${esc(t.author)} · ${course(t.course)} · ${t.at?clock(t.at):'示例讨论'}</small></span>
      <span class="replyCount">${icon('chat',15)} ${replies(t).length}</span></a>
      ${role==='admin'?`<div class="mods"><button data-op="pin" data-id="${t.id}">${d.pins.includes(t.id)?'取消置顶':'置顶'}</button><button data-op="hide" data-id="${t.id}">${d.hidden.includes(t.id)?'恢复显示':'隐藏'}</button></div>`:''}</div>`).join('')||empty('这个分类下暂时没有讨论。');
  }
  function community(role){
    const admin=role==='admin';
    return heading(admin?'讨论管理':'学习社区',admin?'置顶有参考价值的问题，或隐藏不再适合课堂展示的讨论。':'所有发帖与回复只在此浏览器中可见。',admin?'':'<button class="action" data-op="post">＋ 发起讨论</button>')+
      `<div class="columns forum"><section class="paper"><div class="cardtitle"><h2>课堂讨论</h2><select aria-label="筛选讨论课程" id="forumFilter">${courseOptions('',true)}</select></div><div id="discussionRows">${forumRows(role)}</div></section>
      ${noticeList(role)}</div>`;
  }
  function thread(role,id){
    const t=(role==='admin'?topics():published()).find(t=>t.id===id);
    if(!t)return back(role+'/forum','返回讨论列表')+empty('该讨论暂时不可见。');
    const liked=data().likes.includes(id);
    return back(role+'/forum','讨论列表')+heading(esc(t.title),course(t.course)+' · '+esc(t.author))+
      `<div class="columns"><div class="stack">${panel('chat','问题详情',`<div class="prose"><p class="pre">${esc(t.body)}</p></div>`,`<button data-op="like" data-id="${id}" aria-pressed="${liked}" class="like">${icon('heart',16)} ${liked?'已赞同':'赞同'}</button>`)}
      ${panel('note','回复 · '+replies(t).length,replies(t).map(r=>`<div class="response"><b>${esc(r.author)}</b> <small>${r.at?clock(r.at):'示例回复'}</small><p class="pre">${esc(r.body)}</p></div>`).join('')||empty('还没有回复，写下你的思路。'))}</div>
      <div class="stack">${panel('file','参与讨论',`<form class="form" id="reply" data-topic="${id}"><label>${role==='student'?'体验学生':role==='admin'?'管理员':esc(get().staff[t.course])}<textarea name="body" rows="4" required maxlength="1000" placeholder="补充解题思路或建议"></textarea></label><button class="action">发布回复</button></form>`)}
      ${t.labId!==undefined?`<a href="${labUrl(t.labId)}" class="paper simpleRow"><span>${esc(lab(t.labId).title)}<small>打开相关实验</small></span>${icon('arrow')}</a>`:''}</div></div>`;
  }
  function write(kind){
    const announcement=kind==='announce',role=roleName(),name=announcement?'公告':'讨论';
    showDialog(announcement?'发布课堂公告':'发起讨论',`<form id="compose" class="form">
      <label>课程<select name="course">${courseOptions(0)}</select></label>
      <label>${name}标题<input required name="title" maxlength="60"></label>
      <label>${name}内容<textarea required name="body" maxlength="1500" rows="5"></textarea></label>
      <small>仅在当前浏览器中展示，请勿输入个人隐私信息。</small><button class="action">发布${name}</button></form>`);
    $('compose').onsubmit=e=>{
      e.preventDefault();const values=new FormData(e.target),d=data();
      const entry={title:values.get('title').trim(),course:Number(values.get('course')),body:values.get('body').trim(),at:Date.now()};
      if(!entry.title||!entry.body){e.target.querySelector('small').textContent='请输入标题和正文。';return;}
      if(announcement){
        d.notices.unshift({...entry,author:get().staff[entry.course]});modalClose();persist('公告已发布，学生首页可以查看。');ctx.refresh();
      }else{
        const id=d.topics.length+baseTopics.length;
        d.topics.unshift({...entry,id,author:role==='teacher'?get().staff[entry.course]:'体验学生'});
        modalClose();persist('讨论已保存。');location.hash=role+'/topic/'+id;
      }
    };
  }

  function csv(name,rows){
    const encode=x=>{
      const v=String(x??'').replaceAll('"','""');
      return '"'+(/^\s*[-=+@]/.test(v)?"'":'')+v+'"';
    };
    const blob=new Blob(['\ufeff'+rows.map(r=>r.map(encode).join(',')).join('\r\n')],{type:'text/csv;charset=utf-8'});
    const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='码迹-'+name+'.csv';a.click();
    setTimeout(()=>URL.revokeObjectURL(a.href),2000);
  }
  const expButton=(op,text)=>`<button class="plain" data-op="${op}">${icon('download',16)} ${text}</button>`;
  function gradeChart(filter=''){
    const list=graded().filter(f=>filter===''||task(f.task).course===Number(filter));
    const mean=list.length?(list.reduce((s,f)=>s+f.score,0)/list.length).toFixed(1):'—';
    const bins=[[0,59],[60,69],[70,79],[80,89],[90,100]];
    return `<div class="gradeNumbers"><span>已批改 <b>${list.length}</b> 份</span><span>平均分 <b>${mean}</b></span></div>
      <div class="distribution">${bins.map(([min,max])=>{
        const n=list.filter(f=>f.score>=min&&f.score<=max).length;
        return `<button class="bin" data-op="bin" data-id="${min}" ${n?'':'disabled'} aria-label="${min} 至 ${max} 分，共 ${n} 份"><b>${n}</b><i style="height:${n*106/(list.length||1)}px"></i><small>${min?min+'–'+max:'60 以下'}</small></button>`;
      }).join('')}</div><p class="chartHint">点击有分数的柱形，查看对应答卷。</p>`;
  }
  function analytics(){
    return `<section class="area">${section('学情分析',expButton('scores','导出成绩'))}<div class="columns">
      ${panel('chart','成绩分布','<div id="gradeChart">'+gradeChart()+'</div>',`<select aria-label="按课程查看成绩" id="gradeFilter">${courseOptions('',true)}</select>`)}
      ${noticeList('teacher')}</div></section>`;
  }
  function resourceChart(){
    const scale=Math.max(1,...courses.map((c,i)=>Math.max(labs.filter(l=>l.course===i).length,tasks().filter(t=>t.course===i).length)));
    return panel('chart','课程资源分布',`<div class="loads">${courses.map((c,i)=>{
      const n=labs.filter(l=>l.course===i).length,m=tasks().filter(t=>t.course===i).length;
      return `<a href="#admin/courses/${i}"><span>${c.name}</span><div><i style="width:${n*92/scale}%"><b>${n}</b></i><i style="width:${m*92/scale}%"><b>${m}</b></i></div></a>`;
    }).join('')}</div>`,'<div class="keys"><span>实验</span><span>作业</span></div>');
  }
  function adminExtra(){
    return `<section class="area">${section('资源与名册',expButton('roster','导出学生名册'))}
    <div class="columns">${resourceChart()}
    ${panel('users','专业参与情况',majors.map((m,i)=>{
      const rows=get().submissions.filter(f=>get().members[f.student-1]===i);
      return `<a href="#admin/members/${i}" class="simpleRow"><span>${m}<small>${new Set(rows.map(r=>r.student)).size} 人提交 · ${rows.length} 份作业 · ${rows.filter(r=>r.score!==null).length} 份已批改</small></span>${icon('next',16)}</a>`;
    }).join(''))}</div></section>
    <section class="area">${panel('chat','讨论管理','<div id="discussionRows">'+forumRows('admin',true)+'</div>',arrow('admin/forum','管理全部'))}</section>`;
  }
  function teacherExtra(){
    return analytics()+`<section class="area">${panel('chat','课堂讨论',forumRows('teacher',true),arrow('teacher/forum','进入社区'))}</section>`;
  }
  function studentExtra(){
    return `<section class="area columns study">
      ${panel('path','学习路径','<div id="road">'+roadmap()+'</div>',arrow('student/records','学习记录'))}
      ${panel('target','随堂挑战','<div id="challenge">'+quiz()+'</div>',`<button class="plain" id="errors" data-op="review">错题回顾 · ${data().mistakes.length}</button>`)}
      </section>${catalog(true)}
      <section class="area columns forum">
      ${panel('chat','学习社区',forumRows('student',true),arrow('student/forum','参与讨论'))}
      ${noticeList('student')}</section>`;
  }
  function galleryPage(){
    return back('student','学习中心')+showcase().replace(arrow('student/gallery','查看作品与原理'),'')+
      `<section class="area">${panel('book','作品原理',[
       '巡检机器人每次横向或纵向移动一格，A* 把已走过的步数和到终点的曼哈顿距离相加，优先尝试总估值较小的位置。',
       '每一轮只让上一轮已知消息的节点向邻居传播。不同路线可能到达同一节点，用集合去重可以避免重复计数。',
       '先分别计算每家店的销售额与毛利率的乘积，再用两店毛利之和除以总销售额。销售额更高的门店对合计毛利率影响更大。'
      ].map((s,i)=>`<a class="simpleRow" href="${labUrl(gallery[i][0])}"><span>${gallery[i][1]}<small>${s}</small></span>${icon('arrow')}</a>`).join(''))}</section>`;
  }
  function studySummary(){
    const d=data(),count=challenges.length,right=answers().filter(([i,a])=>a===challenges[i][4]).length;
    return `<section class="area compact">${panel('target','学习小结',`<div class="summaryline"><span>实验记录 <b>${records().length}</b></span><span>收藏实验 <b>${d.favorites.length}</b></span><span>本轮答对 <b>${right} / ${count}</b></span><span>待订正 <b>${d.mistakes.length}</b></span></div>`,expButton('study','导出学习记录'))}</section>`;
  }
  function events(e){
    const btn=e.target.closest('button[data-op]');
    if(!btn)return;
    const op=btn.dataset.op,i=Number(btn.dataset.id),d=data();
    if(['choose','retry','restart','advance'].includes(op)){quizAction(op,i);return;}
    if(btn.closest('dialog')&&['notice','notices'].includes(op))modalClose();
    switch(op){
      case 'review':review();break;
      case 'piece':openPiece(i);break;
      case 'selectCourse':
        $('chips').querySelectorAll('button').forEach(el=>el.setAttribute('aria-pressed',el===btn));
        findLabs();break;
      case 'favorite':{
        d.favorites=isStar(i)?d.favorites.filter(x=>x!==i):[i,...d.favorites];
        persist(isStar(i)?'已加入我的收藏。':'已取消收藏。');
        if($('labList')){
          findLabs();
          const next=$('labList').querySelector('button[data-id="'+i+'"]')||$('chips').querySelector('[aria-pressed=true]');
          next.focus({preventScroll:true});
        }else btn.outerHTML=star(i);
        break;
      }
      case 'announce':case 'post':write(op);break;
      case 'notice':notice(i);break;
      case 'notices':showDialog('全部课堂公告',notices().map((n,j)=>`<button class="simpleRow" data-op="notice" data-id="${j}"><span>${esc(n.title)}<small>${course(n.course)}</small></span>${icon('next',16)}</button>`).join(''));break;
      case 'hide':case 'pin':case 'like':{
        const key=({hide:'hidden',pin:'pins',like:'likes'})[op];
        d[key]=d[key].includes(i)?d[key].filter(v=>v!==i):[i,...d[key]];
        persist();
        if(op==='like'){
          const active=d.likes.includes(i);btn.setAttribute('aria-pressed',active);btn.innerHTML=icon('heart',16)+(active?' 已赞同':' 赞同');
        }else $('discussionRows').innerHTML=forumRows('admin',!$('forumFilter'),$('forumFilter')?.value||'');
        break;
      }
      case 'bin':{
        const filter=$('gradeFilter').value,max=i===0?59:i===90?100:i+9;
        showDialog(i+' 至 '+max+' 分的答卷',graded().filter(f=>(filter===''||task(f.task).course===Number(filter))&&f.score>=i&&f.score<=max)
          .map(f=>`<a class="simpleRow" href="#teacher/grade/${f.id}"><span>${esc(task(f.task).title)}<small>${person(f.student)}</small></span>${badge(f.score+' 分','green')}</a>`).join(''));
        break;
      }
      case 'scores':{
        const filter=$('gradeFilter').value;
        csv('作业成绩',[['课程','作业','学生','专业','成绩','评语'],...get().submissions.filter(f=>filter===''||task(f.task).course===Number(filter))
          .map(f=>[course(task(f.task).course),task(f.task).title,person(f.student),majors[get().members[f.student-1]],f.score??'待批改',f.feedback])]);break;
      }
      case 'roster':csv('学生名册',[['编号','学生','专业','提交数'],...get().members.map((m,k)=>['MJ'+String(k+1).padStart(3,'0'),person(k+1),majors[m],get().submissions.filter(f=>f.student===k+1).length])]);break;
      case 'study':csv('学习记录',[['时间','课程','实验','记录'],...records().map(r=>[clock(r.at),course(lab(r.id).course),lab(r.id).title,r.note])]);break;
      case 'top':window.scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});break;
    }
  }
  document.addEventListener('click',events);
  document.addEventListener('input',e=>{if(e.target.id==='labSearch')findLabs();});
  document.addEventListener('change',e=>{
    if(e.target.id==='gradeFilter')$('gradeChart').innerHTML=gradeChart(e.target.value);
    if(e.target.id==='forumFilter')$('discussionRows').innerHTML=forumRows(roleName(),false,e.target.value);
  });
  document.addEventListener('submit',e=>{
    if(e.target.id!=='reply')return;
    e.preventDefault();
    const id=Number(e.target.dataset.topic),topic=topics().find(t=>t.id===id),d=data();
    const body=new FormData(e.target).get('body').trim();
    if(!body)return toast('请填写回复。');
    const author=roleName()==='teacher'?get().staff[topic.course]:roleName()==='admin'?'管理员':'体验学生';
    (d.replies[id]??=[]).push({body,author,at:Date.now()});persist('回复已保存。');ctx.refresh();
    document.querySelector('.response:last-child')?.scrollIntoView({block:'nearest'});
  });
  return {practice,showcase,studentExtra,teacherExtra,adminExtra,studySummary,catalog,galleryPage,news,community,thread};
}
