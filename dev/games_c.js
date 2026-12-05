/* ================= v3: ずかん（あつめた ことば） ================= */
VOC.body={n:'からだ',s:'体',w:[['👀','め','目'],['👂','みみ','耳'],['👃','はな','鼻'],['👄','くち','口'],['✋','て','手'],['🦶','あし','足'],['🦷','は','歯'],['💪','うで','腕']]};
const ZK={};for(const k in VOC)for(const w of VOC[k].w)ZK[w[0]]=1;
function markSeen(o){if(Array.isArray(o)&&typeof o[0]==='string'&&ZK[o[0]]&&!S.seen[o[0]]){S.seen[o[0]]=1;save();}}
const zCount=()=>Object.keys(ZK).filter(e=>S.seen[e]).length;
function gameZukan(api){let cat=Object.keys(VOC)[0];
  const tot=Object.keys(ZK).length;
  const draw=()=>{const c=VOC[cat];
    const tabs=h('div',{class:'ztabs'},Object.keys(VOC).map(k=>h('button',{type:'button',class:'ztab'+(k===cat?' on':''),onclick:()=>{cat=k;draw();}},VOC[k].n)));
    const view=h('div',{class:'zview'},h('span',{class:'emo zbig'},'📖'),h('span',{class:'znm'},'さわってね'));
    const grid=h('div',{class:'zgrid'},c.w.map(w=>{const got=!!S.seen[w[0]];
      return h('button',{type:'button',class:'zcell'+(got?'':' no'),onclick:()=>{
        if(got){view.replaceChildren(h('span',{class:'emo zbig'},w[0]),h('span',{class:'znm'},w[1]));say(sayOf(w));}
        else{view.replaceChildren(h('span',{class:'emo zbig sil'},w[0]),h('span',{class:'znm'},'？？？'));say('なにかな？まだ見つけていないよ');}}},
        h('span',{class:'emo'+(got?'':' sil')},w[0]),h('span',{class:'zn'},got?w[1]:'？'));}));
    stage.replaceChildren(h('div',{class:'zwrap'},tabs,view,grid));
    promptEl.textContent=`ずかん　${zCount()} / ${tot}`;};
  lastSay=`図鑑。集めた言葉は、${zCount()}個`;say(lastSay);foot.replaceChildren();draw();
  if(TEST)window.__solve=()=>{window.__solve=null;api.done(0);};
}

/* ================= かげえ ================= */
async function gameShadow(api){const lv=api.lv;let miss=0;const cats=['animal','bird','sea','vehicle','fruit','veg','tool','bug','food'];
  for(let q=0;q<3;q++){const cat=VOC[pick(cats)],n=lv>=3?4:3,ops=shuffle(cat.w).slice(0,n),r=pick(ops),rev=lv>=2&&q===1;
    const tf=lv>=4?pick(['scaleX(-1)','rotate(25deg)','rotate(-25deg)']):'none';
    const sil=(o,tr)=>h('span',{class:'big emo sil',style:`display:inline-block;transform:${tr||'none'}`},o[0]);
    if(!rev){api.prompt('この かげは だれ？','この影はだれ？');
      miss+=await cards(api,h('div',{class:'shq'},sil(r,tf)),ops,r,o=>pic(o,lv<=2),n===4?2:3);}
    else{api.prompt(`${r[1]}の かげは どれ？`,`${sayOf(r)}の影はどれ？`);
      miss+=await cards(api,h('div',{class:'shq'},h('span',{class:'big emo'},r[0])),ops,r,o=>sil(o,tf),n===4?2:3);}
    await api.cheer(sayOf(r));}
  api.done(miss);
}

/* ================= さがしもの ================= */
async function gameSearch(api){const lv=api.lv,cfg=[[9,2],[14,3],[20,3],[28,4],[36,5],[44,5],[52,6],[60,7]].lv(lv),N=cfg[0],K=cfg[1];let miss=0;
  const BG=['#E4F3D6','#DCEFFC','#FFF0CC','#FFE3EB','#E8E5F9'];
  for(let round=0;round<2;round++){const ck=pick(['animal','fruit','sea','vehicle','food','bug','veg']),pool=shuffle(VOC[ck].w.filter(w=>!['🦟','🐜','🕷️'].includes(w[0]))),tg=pool[0],others=pool.slice(1,lv<=2?4:9);
    const gap=N>24?11:N>14?13:16,pts=[];let g=0;
    while(pts.length<N&&g++<8000){const x=8+Math.random()*84,y=8+Math.random()*84;if(pts.every(p=>Math.hypot(p[0]-x,p[1]-y)>gap))pts.push([x,y]);}
    const items=pts.map((p,i)=>({x:p[0],y:p[1],t:i<K,e:i<K?tg[0]:pick(others)[0]}));
    const fs=gap*.78,svg=s('svg',{viewBox:'0 0 100 100',class:'board game card'});svg.append(s('rect',{width:100,height:100,rx:4,fill:pick(BG)}));
    items.forEach(it=>{it.el=s('text',{dy:'.35em','font-size':fs,'text-anchor':'middle',class:'emo',transform:`translate(${it.x} ${it.y}) rotate(${(Math.random()-.5)*(lv>=3?70:30)})`},it.e);svg.append(it.el);});
    stage.replaceChildren(svg);
    const left=h('div',{class:'left'});for(let i=0;i<K;i++)left.append(h('i'));
    foot.replaceChildren(h('div',{class:'note'},h('span',{class:'emo',style:'font-size:40px;line-height:1'},tg[0]),'を さがそう',left));
    api.prompt(`${tg[1]}を ${K}こ みつけよう`,`${sayOf(tg)}を${K}つ見つけよう`);
    miss+=await new Promise(res=>{let m=0,f=0;
      const hit=it=>{if(it.done)return;if(it.t){it.done=true;svg.append(s('circle',{cx:it.x,cy:it.y,r:fs*.62,class:'d-ring',pathLength:1}));left.children[f].classList.add('on');f++;
          if(f===K){svg.onpointerdown=null;res(m);}else say(`あと${K-f}つ`);}
        else{m++;sfx.no();svg.classList.remove('wob');void svg.getBoundingClientRect();svg.classList.add('wob');}};
      svg.onpointerdown=e=>{e.preventDefault();const r=svg.getBoundingClientRect(),x=(e.clientX-r.left)/r.width*100,y=(e.clientY-r.top)/r.height*100;
        let best=null,bd=fs*.75;for(const it of items){const d=Math.hypot(it.x-x,it.y-y);if(d<bd){bd=d;best=it;}}if(best)hit(best);};
      if(TEST)window.__solve=()=>{window.__solve=null;items.filter(it=>it.t).forEach(hit);};});
    markSeen(tg);await api.cheer();}
  api.done(miss);
}

/* ================= てんつなぎ ================= */
const DOTSHAPES=[
  ['ほし','⭐','#F6C83B',(()=>{const a=[];for(let i=0;i<10;i++){const r=i%2?17:40,t=-Math.PI/2+i*Math.PI/5;a.push([50+r*Math.cos(t),52+r*Math.sin(t)]);}return a;})()],
  ['おうち','🏠','#E5484D',[[20,88],[20,48],[50,16],[80,48],[80,88]]],
  ['ダイヤ','💎','#3B93CF',[[50,10],[84,42],[50,90],[16,42]]],
  ['さかな','🐟','#3B93CF',[[10,50],[30,32],[55,27],[72,40],[90,24],[90,76],[72,60],[55,73],[30,68]]],
  ['き','🌲','#4FA36A',[[50,8],[72,38],[60,38],[82,62],[56,62],[56,90],[44,90],[44,62],[18,62],[40,38],[28,38]]],
  ['ふね','⛵','#F58A4B',[[12,62],[47,62],[47,10],[80,54],[53,54],[53,62],[88,62],[74,86],[26,86]]],
  ['ロケット','🚀','#8B6FD6',[[50,6],[64,28],[64,66],[80,88],[60,80],[40,80],[20,88],[36,66],[36,28]]],
  ['おうかん','👑','#F4A62A',[[14,80],[14,32],[32,56],[50,22],[68,56],[86,32],[86,80]]],
  ['ねこ','🐱','#F58A4B',[[22,32],[33,10],[45,27],[55,27],[67,10],[78,32],[85,56],[71,80],[50,88],[29,80],[15,56]]],
  ['ハート','💗','#EE6FB8',(()=>{const a=[];for(let i=0;i<12;i++){const t=i/12*Math.PI*2;a.push([50+2.6*16*Math.pow(Math.sin(t),3),46-2.6*(13*Math.cos(t)-5*Math.cos(2*t)-2*Math.cos(3*t)-Math.cos(4*t))]);}return a;})()]
];
function subdiv(pts,target){pts=pts.map(p=>p.slice());while(pts.length<target){let bi=0,bl=-1;
  for(let i=0;i<pts.length;i++){const a=pts[i],b=pts[(i+1)%pts.length],l=Math.hypot(a[0]-b[0],a[1]-b[1]);if(l>bl){bl=l;bi=i;}}
  const a=pts[bi],b=pts[(bi+1)%pts.length];pts.splice(bi+1,0,[(a[0]+b[0])/2,(a[1]+b[1])/2]);}return pts;}
async function gameConnect(api){const lv=api.lv,tgt=[5,8,10,14,20,26,32,40].lv(lv);let miss=0;
  const pool=DOTSHAPES.filter(x=>x[3].length<=tgt);
  for(const sh of shuffle(pool).slice(0,2)){const pts=subdiv(sh[3],tgt),n=pts.length,cx=pts.reduce((a,p)=>a+p[0],0)/n,cy=pts.reduce((a,p)=>a+p[1],0)/n;
    const svg=s('svg',{viewBox:'0 0 100 100',class:'board game card'}),lines=s('g'),dots=s('g'),fill=s('polygon',{points:pts.map(p=>p.join(',')).join(' '),fill:sh[2],opacity:0,style:'transition:opacity .5s'});
    svg.append(s('rect',{width:100,height:100,rx:4,fill:'#fff'}),fill,lines,dots);
    const els=pts.map((p,i)=>{const dx=p[0]-cx,dy=p[1]-cy,dl=Math.hypot(dx,dy)||1,lx=p[0]+dx/dl*5.5,ly=p[1]+dy/dl*5.5;
      const g=s('g',null,s('circle',{cx:p[0],cy:p[1],r:2.4,fill:'#23373B'}),s('text',{x:lx,y:ly,dy:'.36em','text-anchor':'middle','font-size':n>14?4.2:5,style:'font-family:var(--f-ui);font-weight:900;fill:#23373B'},i+1));dots.append(g);return g;});
    stage.replaceChildren(svg);foot.replaceChildren();
    api.prompt(`1から ${n}まで じゅんばんに つなごう`,`1から${n}まで、順番につなごう`);
    miss+=await new Promise(res=>{let next=0,m=0,down=false;
      const mark=()=>{els.forEach((g,i)=>g.firstChild.setAttribute('fill',i===next?'#E5484D':'#23373B'));if(TEST)svg.dataset.next=next;};mark();
      const link=(a,b)=>lines.append(s('line',{x1:pts[a][0],y1:pts[a][1],x2:pts[b][0],y2:pts[b][1],stroke:sh[2],'stroke-width':2.4,'stroke-linecap':'round'}));
      const hitDot=i=>{if(i!==next){if(i>next){m++;sfx.no();}return;}
        if(i>0)link(i-1,i);next++;
        if(next===n){link(n-1,0);fill.setAttribute('opacity',.85);svg.onpointerdown=svg.onpointermove=null;res(m);}else{sfx.tick();mark();}};
      const pt=e=>{const r=svg.getBoundingClientRect();return[(e.clientX-r.left)/r.width*100,(e.clientY-r.top)/r.height*100];};
      const near=(q,lim)=>{let b=-1,bd=lim;pts.forEach((p,i)=>{const d=Math.hypot(p[0]-q[0],p[1]-q[1]);if(d<bd){bd=d;b=i;}});return b;};
      svg.onpointerdown=e=>{e.preventDefault();down=true;try{svg.setPointerCapture(e.pointerId);}catch(_){}const i=near(pt(e),7);if(i>=0)hitDot(i);};
      svg.onpointermove=e=>{if(!down)return;const i=near(pt(e),4.5);if(i===next)hitDot(i);};
      svg.onpointerup=svg.onpointercancel=()=>{down=false;};
      if(TEST)window.__solve=()=>{window.__solve=null;for(let i=next;i<n;i++)hitDot(i);};});
    stage.append(h('div',{class:'cname'},h('span',{class:'emo'},sh[1]),' '+sh[0]));
    await api.cheer(`${sh[0]}ができたね`,1200);}
  api.done(miss);
}

/* ================= ぬりえ ================= */
const PAL=[['#E5484D','あか','赤'],['#F58A4B','おれんじ','オレンジ'],['#F6C83B','きいろ','黄色'],['#8CC63F','きみどり','黄緑'],['#3E9A57','みどり','緑'],['#7FC8F0','みずいろ','水色'],['#3B6FCF','あお','青'],['#8B6FD6','むらさき','紫'],['#EE8FC0','ぴんく','ピンク'],['#8C6E54','ちゃいろ','茶色'],['#FFFFFF','しろ','白'],['#555F63','はいいろ','灰色']];
const NURIE=[
 ['おうち',[['rect',{x:0,y:0,width:100,height:70}],['rect',{x:0,y:70,width:100,height:30}],['circle',{cx:82,cy:16,r:9}],['ellipse',{cx:24,cy:16,rx:13,ry:6}],['path',{d:'M18 48L50 20L82 48Z'}],['rect',{x:24,y:48,width:52,height:38}],['rect',{x:44,y:62,width:12,height:24}],['rect',{x:29,y:54,width:11,height:10}],['rect',{x:60,y:54,width:11,height:10}],['circle',{cx:10,cy:82,r:5}],['circle',{cx:90,cy:84,r:5}]]],
 ['おはな',[['rect',{x:0,y:0,width:100,height:100}],['path',{d:'M34 76H66L61 96H39Z'}],['rect',{x:48,y:44,width:4,height:32}],['ellipse',{cx:39,cy:62,rx:10,ry:4.5,transform:'rotate(-30 39 62)'}],['ellipse',{cx:61,cy:58,rx:10,ry:4.5,transform:'rotate(30 61 58)'}],
   ...[0,1,2,3,4,5].map(i=>['circle',{cx:50+14*Math.cos(i*Math.PI/3),cy:30+14*Math.sin(i*Math.PI/3),r:9}]),['circle',{cx:50,cy:30,r:8}]]],
 ['さかな',[['rect',{x:0,y:0,width:100,height:100}],['path',{d:'M0 92Q25 84 50 92T100 92V100H0Z'}],['path',{d:'M74 50L94 34V66Z'}],['ellipse',{cx:46,cy:50,rx:30,ry:18}],['path',{d:'M38 34Q46 22 58 33Z'}],['circle',{cx:30,cy:46,r:4}],['circle',{cx:16,cy:20,r:4}],['circle',{cx:24,cy:10,r:3}],['path',{d:'M84 92Q78 76 86 64Q90 76 88 92Z'}]]],
 ['くるま',[['rect',{x:0,y:0,width:100,height:74}],['rect',{x:0,y:74,width:100,height:26}],['circle',{cx:16,cy:16,r:8}],['path',{d:'M12 66V50L26 48L36 32H64L76 48L88 50V66Z'}],['path',{d:'M40 36H50V48H31Z'}],['path',{d:'M54 36H62L71 48H54Z'}],['circle',{cx:30,cy:68,r:9}],['circle',{cx:72,cy:68,r:9}],['circle',{cx:30,cy:68,r:3.5}],['circle',{cx:72,cy:68,r:3.5}]]],
 ['ちょうちょ',[['rect',{x:0,y:0,width:100,height:100}],['ellipse',{cx:33,cy:38,rx:18,ry:14,transform:'rotate(-20 33 38)'}],['ellipse',{cx:67,cy:38,rx:18,ry:14,transform:'rotate(20 67 38)'}],['ellipse',{cx:37,cy:62,rx:12,ry:10,transform:'rotate(20 37 62)'}],['ellipse',{cx:63,cy:62,rx:12,ry:10,transform:'rotate(-20 63 62)'}],['ellipse',{cx:50,cy:50,rx:4,ry:20}],['circle',{cx:33,cy:38,r:5}],['circle',{cx:67,cy:38,r:5}],['circle',{cx:14,cy:88,r:6}],['circle',{cx:86,cy:88,r:6}]]],
 ['ケーキ',[['rect',{x:0,y:0,width:100,height:100}],['ellipse',{cx:50,cy:86,rx:42,ry:8}],['rect',{x:20,y:58,width:60,height:24}],['rect',{x:26,y:38,width:48,height:20}],['path',{d:'M26 40Q32 46 38 40Q44 46 50 40Q56 46 62 40Q68 46 74 40V36H26Z'}],['rect',{x:36,y:24,width:4,height:14}],['rect',{x:48,y:24,width:4,height:14}],['rect',{x:60,y:24,width:4,height:14}],['ellipse',{cx:38,cy:19,rx:2.6,ry:4}],['ellipse',{cx:50,cy:19,rx:2.6,ry:4}],['ellipse',{cx:62,cy:19,rx:2.6,ry:4}],['circle',{cx:32,cy:70,r:4}],['circle',{cx:50,cy:70,r:4}],['circle',{cx:68,cy:70,r:4}]]]
];
function gameNurie(api){const pg=NURIE[(S.rot.nurie||0)%NURIE.length];S.rot.nurie=(S.rot.nurie||0)+1;save();
  let col=PAL[0][0],filled=0;
  const svg=s('svg',{viewBox:'0 0 100 100',class:'board game card nurie'});
  pg[1].forEach(([tag,a])=>{const el=s(tag,Object.assign({fill:'#fff',stroke:'#23373B','stroke-width':.9,'stroke-linejoin':'round'},a));
    el.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();if(!el.dataset.f){el.dataset.f=1;filled++;}el.setAttribute('fill',col);tone(520+rnd(6)*60,0,.12,.05);if(filled>=3)ok.disabled=false;});svg.append(el);});
  stage.replaceChildren(svg);
  const pal=h('div',{class:'pal'},PAL.map((p,i)=>{const b=h('button',{type:'button',class:'pc'+(i?'':' on'),style:`--pc:${p[0]}`,'aria-label':p[1]});
    b.onclick=()=>{col=p[0];pal.querySelectorAll('.pc').forEach(x=>x.classList.remove('on'));b.classList.add('on');say(p[2]);};return b;}));
  const ok=h('button',{class:'btn solid',type:'button',disabled:''},'できた');
  ok.onclick=()=>{ok.disabled=true;api.cheer('きれいにぬれたね',900).then(()=>api.done(0));};
  foot.replaceChildren(h('div',{class:'nfoot'},pal,ok));
  api.prompt(`${pg[0]}の ぬりえ`,`${pg[0]}のぬりえ。好きな色で塗ろう`);
  if(TEST)window.__solve=()=>{window.__solve=null;ok.disabled=false;ok.click();};
}

/* ================= おかね ================= */
const COIN={1:['#D9DDE0','#8E979C'],5:['#E9C55C','#A9821C',1],10:['#C47C4C','#875029'],50:['#DCE1E4','#8E979C',1],100:['#E2E5E7','#8E979C'],500:['#E5CF84','#A68E3A']};
function coin(v,cx,cy,r){const c=COIN[v],g=s('g');g.append(s('circle',{cx,cy,r,fill:c[0],stroke:c[1],'stroke-width':r*.1}));
  if(c[2])g.append(s('circle',{cx,cy,r:r*.22,fill:'#fff',stroke:c[1],'stroke-width':r*.06}));
  g.append(s('text',{x:cx,y:c[2]?cy-r*.48:cy,dy:'.36em','text-anchor':'middle','font-size':r*(String(v).length>2?.62:.78),style:`font-family:var(--f-ui);font-weight:900;fill:${c[1]}`},v));return g;}
function coinRow(list){const n=list.length,r=Math.min(13,90/n/2.3),svg=s('svg',{viewBox:'0 0 100 40'});
  const per=Math.ceil(n/(n>7?2:1)),rows=Math.ceil(n/per),rr=rows>1?Math.min(r,9):r;
  list.forEach((v,i)=>{const row=Math.floor(i/per),k=i%per,cnt=Math.min(per,n-row*per);svg.append(coin(v,50+(k-(cnt-1)/2)*rr*2.3,rows>1?11+row*19:20,rr));});return svg;}
function moneyPlan(lv){lv=Math.min(lv,7);const sets=[[1],[10,1],[10,5,1],[100,50,10,1],[100,50,10,1],[100,50,10,5,1],[500,100,50,10,5,1]].lv(lv),max=[5,30,40,180,180,400,900].lv(lv);
  const out=[];let left=Math.max(2,1+rnd(max)),total=left;
  for(const v of sets){let k=Math.floor(left/v);if(v===1&&k>5){k=5;}left-=k*v;for(let i=0;i<k;i++)out.push(v);}
  if(left){total-=left;}
  return{coins:out,total};}
function moneyChoices(n){const c=new Set([n]);for(const d of shuffle([1,-1,10,-10,5,-5,2,-2]))if(c.size<3&&n+d>0)c.add(n+d);return shuffle([...c]);}
/* お金をおぼえる：本物に近い色・大きさ・穴で描く（図柄は描かない） */
const MONEY=[[1,'1えん','1円玉','銀色で、いちばん軽い、1円玉'],[5,'5えん','5円玉','金色で、まんなかに穴があいている、5円玉'],[10,'10えん','10円玉','茶色の、10円玉'],
  [50,'50えん','50円玉','銀色で、穴があいている、50円玉'],[100,'100えん','100円玉','銀色の、100円玉'],[500,'500えん','500円玉','いちばん大きい、500円玉'],
  [1000,'1000えん','千円札','青っぽい、千円札'],[5000,'5000えん','五千円札','むらさきっぽい、五千円札'],[10000,'10000えん','一万円札','茶色っぽい、いちばん大きいお札、一万円札']];
const MM=Object.fromEntries(MONEY.map(m=>[m[0],m]));
const CSIZE={1:20,5:22,10:23.5,50:21,100:22.6,500:26.5};
const BILL={1000:['#9DB7DE','#3E5F96'],5000:['#C8B3DE','#6B4E92'],10000:['#D8BF8E','#7A5A2A']};
function moneyPic(v,num){const svg=s('svg',{viewBox:'0 0 100 100'});
  if(v>=1000){const b=BILL[v],w=v===10000?92:v===5000?88:84,hh=w*.5,x=50-w/2,y=50-hh/2;
    svg.append(s('rect',{x,y,width:w,height:hh,rx:3,fill:b[0],stroke:b[1],'stroke-width':1.6}),s('rect',{x:x+4,y:y+4,width:w-8,height:hh-8,rx:2,fill:'none',stroke:b[1],'stroke-width':.8,opacity:.6}),
      s('circle',{cx:x+w*.73,cy:50,r:hh*.3,fill:'#fff',opacity:.55,stroke:b[1],'stroke-width':.6}));
    if(num!==false)svg.append(s('text',{x:x+w*.3,y:50,dy:'.36em','text-anchor':'middle','font-size':hh*.36,style:`font-family:var(--f-ui);font-weight:900;fill:${b[1]}`},v));
    return svg;}
  const r=CSIZE[v]*1.75,c=COIN[v];svg.append(s('circle',{cx:50,cy:50,r,fill:c[0],stroke:c[1],'stroke-width':r*.08}),s('circle',{cx:50,cy:50,r:r*.86,fill:'none',stroke:c[1],'stroke-width':r*.03,opacity:.6}));
  if(c[2])svg.append(s('circle',{cx:50,cy:50,r:r*.2,fill:'#fff',stroke:c[1],'stroke-width':r*.05}));
  if(num!==false)svg.append(s('text',{x:50,y:c[2]?50-r*.5:50,dy:'.36em','text-anchor':'middle','font-size':r*(String(v).length>2?.55:.72),style:`font-family:var(--f-ui);font-weight:900;fill:${c[1]}`},v));
  return svg;}
async function moneyLearn(api){const lv=api.lv,set=MONEY.filter(m=>lv>=2||m[0]<1000).map(m=>m[0]),teach=lv<=1?set:shuffle(set).slice(0,5);let miss=0;
  const face=h('div',{class:'fc'});stage.replaceChildren(h('div',{class:'fcwrap'},face));foot.replaceChildren();
  await api.prompt('おかねを おぼえよう','お金を覚えよう。よく見ててね',400);
  for(const v of teach.slice().sort((a,b)=>a-b)){face.replaceChildren(h('div',{class:'fc-s'},moneyPic(v)),h('div',{class:'fc-n'},MM[v][1]));
    await Promise.all([api.say('これは、'+MM[v][3]),api.wait(1300)]);await api.wait(250);}
  for(let q=0;q<3;q++){const v=pick(teach),ops=shuffle([v].concat(shuffle(set.filter(x=>x!==v&&(lv>=3||Math.abs(Math.log10(x)-Math.log10(v))<2.2))).slice(0,lv>=2?3:2))),hide=lv>=3;
    api.prompt(`${MM[v][1]}は どれ？`,`${MM[v][2]}はどれ？`);
    miss+=await cards(api,null,ops,v,o=>[h('div',{class:'fc-s'},moneyPic(o,!hide)),hide?null:h('span',{class:'nm'},MM[o][1])],ops.length===4?2:3);
    await api.cheer(`そう、${MM[v][3]}`,1400);}
  api.done(miss);
}
async function moneyCompare(api){let miss=0;const set=MONEY.filter(m=>api.lv>=3||m[0]<1000).map(m=>m[0]);
  for(let q=0;q<3;q++){const ab=shuffle(set).slice(0,2),hi=Math.max(...ab),less=api.lv>=3&&Math.random()<.4,want=less?Math.min(...ab):hi;
    api.prompt(less?'すくないのは どっち？':'おおいのは どっち？',less?'少ないお金はどっち？':'多いお金はどっち？');
    miss+=await cards(api,null,ab,want,o=>[h('div',{class:'fc-s'},moneyPic(o)),h('span',{class:'nm'},MM[o][1])],2);
    await api.cheer(`${MM[want][2]}のほうが、${less?'少ない':'多い'}ね`,1300);}
  api.done(miss);
}
async function moneyExchange(api){let miss=0;const pairs=api.lv>=4?[[1,5],[1,10],[5,10],[10,50],[10,100],[50,100],[100,500],[100,1000],[500,1000],[1000,5000],[1000,10000],[5000,10000]]:[[1,5],[1,10],[5,10],[10,50],[10,100],[50,100]];
  for(const [a,b] of shuffle(pairs).slice(0,3)){const n=b/a;
    stage.replaceChildren(h('div',{class:'qa'},h('div',{class:'qa-q card'},h('div',{class:'shq'},h('span',{class:'mx'},moneyPic(a)),h('span',{class:'arr'},'が いくつで'),h('span',{class:'mx'},moneyPic(b))))));
    api.prompt(`${MM[a][1]}が いくつで ${MM[b][1]}？`,`${MM[a][2]}がいくつで、${MM[b][2]}になる？`);
    miss+=await ask(api,shuffle([...new Set([n,n===2?5:2,n===10?5:10,n*2].filter(x=>x>0))].slice(0,3)),n,o=>o+'こ','seas');
    await api.cheer(`${MM[a][2]}が${n}個で、${MM[b][2]}`,1500);}
  api.done(miss);
}
function gameMoney(api){const modes=api.lv>=3?[moneyLearn,moneyCount,moneyExchange,moneyShop,moneyCompare]:api.lv>=2?[moneyLearn,moneyCount,moneyCompare,moneyShop]:[moneyLearn,moneyCount,moneyLearn,moneyShop];
  const m=modes[(S.rot.money||0)%modes.length];S.rot.money=(S.rot.money||0)+1;save();return m(api);}
async function moneyCount(api){let miss=0;
  for(let q=0;q<3;q++){let p,g=0;do{p=moneyPlan(api.lv);}while(p.coins.length<1&&g++<30);
    stage.replaceChildren(h('div',{class:'qa'},h('div',{class:'qa-q card'},coinRow(p.coins))));
    api.prompt('ぜんぶで なんえん？','全部で何円？');
    miss+=await ask(api,moneyChoices(p.total),p.total,o=>o+'えん','seas');
    await api.cheer(`${p.total}円。正解！`);}
  api.done(miss);
}
async function moneyShop(api){const lv=api.lv,ITEMS=['🍎','🍙','🍩','🍦','🧃','🍬','🍌','✏️','🎈','🍪'];let miss=0;
  for(let q=0;q<2;q++){const p=moneyPlan(lv),price=Math.max(1,p.total),item=pick(ITEMS);
    const pay=moneyPlan(lv).coins,need=[];{let left=price;for(const v of [500,100,50,10,5,1]){while(left>=v&&(lv>1||v===1)){need.push(v);left-=v;}}}
    const wallet=shuffle(need.concat(pay.slice(0,lv<=1?2:4))).sort((a,b)=>b-a);
    let tray=[];
    const area=h('div',{class:'shop'});
    const draw=()=>{const sum=tray.reduce((a,b)=>a+b,0);
      const wv=s('svg',{viewBox:'0 0 100 30'}),tv=s('svg',{viewBox:'0 0 100 30'});
      const lay=(svg,list,from)=>{const n=list.length,r=Math.min(9,96/Math.max(n,1)/2.3);list.forEach((v,i)=>{const c=coin(v,50+(i-(n-1)/2)*r*2.3,15,r);c.style.cursor='pointer';
        if(TEST&&from==='w'&&i===wallet.indexOf(nextNeed()))c.dataset.r=1;
        c.addEventListener('pointerdown',e=>{e.preventDefault();if(from==='w'){tray.push(v);wallet.splice(i,1);}else{wallet.push(v);wallet.sort((a,b)=>b-a);tray.splice(i,1);}tone(800,0,.08,.05);draw();});svg.append(c);});};
      lay(wv,wallet,'w');lay(tv,tray,'t');
      area.replaceChildren(h('div',{class:'tag'},h('span',{class:'emo'},item),h('b',null,`${price}えん`)),h('div',{class:'tray'},h('small',null,`はらう おかね　${sum}えん`),tv),h('div',{class:'wallet'},h('small',null,'おさいふ'),wv));};
    const nextNeed=()=>{const rest=need.slice();for(const v of tray){const k=rest.indexOf(v);if(k>=0)rest.splice(k,1);}return rest[0];};
    draw();stage.replaceChildren(area);
    api.prompt(`${price}えん はらおう`,`${price}円、払おう。お財布のお金を押してね`);
    miss+=await new Promise(res=>{let m=0;const b=h('button',{class:'btn solid',type:'button'},'はらう');
      b.onclick=()=>{const sum=tray.reduce((a,c)=>a+c,0);if(sum===price){b.disabled=true;res(m);}else{m++;sfx.no();say(sum>price?'多すぎるよ':'足りないよ');}};
      if(TEST)b.dataset.r=1;
      if(TEST)window.__solve=()=>{window.__solve=null;tray.forEach(v=>wallet.push(v));tray=[];for(const v of need){const k=wallet.indexOf(v);wallet.splice(k,1);tray.push(v);}draw();};
      foot.replaceChildren(h('div',{class:'row'},b));});
    foot.replaceChildren();await api.cheer('ちょうど払えたね！');}
  api.done(miss);
}

/* ================= いち（位置・してん） ================= */
const POSE=['🐶','🐱','🐰','🐻','🐼','🦊','🐸','🐵','🐷','🐮','🐔','🐧','🦁','🐯','🐨','🐹','🦉','🐙'];
function posGrid(R,C,items,hl){const g=h('div',{class:'pgrid',style:`--c:${C};--r:${R};aspect-ratio:${C}/${R}`});items.forEach((e,i)=>g.append(h('span',{class:'pcell emo'+(hl===i?' hl':'')},e)));return h('div',{class:'pgw'},g);}
function gamePosition(api){const m=api.lv>=2?(S.rot.pos||0)%3:0;S.rot.pos=(S.rot.pos||0)+1;save();return m===2?posView(api):posGrid1(api);}
async function posGrid1(api){const lv=api.lv;let miss=0;
  for(let q=0;q<3;q++){const R=lv<=2?1:lv<=4?3:4,C=lv<=1?4:lv<=2?5:lv<=4?3:4,items=shuffle(POSE).slice(0,R*C);let text,say0,ans;
    if(lv===1||(lv>=3&&lv<=4&&q===0)||(lv>=5&&q===0)){let i,dir,j,gg=0;
      do{i=rnd(R*C);dir=pick(R>1?['みぎ','ひだり','うえ','した']:['みぎ','ひだり']);const r=Math.floor(i/C),c=i%C;
        j=dir==='みぎ'?(c<C-1?i+1:-1):dir==='ひだり'?(c>0?i-1:-1):dir==='うえ'?(r>0?i-C:-1):(r<R-1?i+C:-1);}while(j<0&&gg++<100);
      text=`${items[i]}の ${dir}に いるのは だれ？`;say0=`${items[i]==='🐔'?'にわとり':''}`;ans=items[j];
      say0=`この子の、${{みぎ:'右',ひだり:'左',うえ:'上',した:'下'}[dir]}にいるのはだれ？`;
      stage.replaceChildren(h('div',{class:'qa'},h('div',{class:'qa-q card'},posGrid(R,C,items,i))));}
    else if(R===1||lv===2){const k=rnd(C),fromL=Math.random()<.5,nth=fromL?k+1:C-k;
      text=`${fromL?'ひだり':'みぎ'}から ${nth}ばんめは だれ？`;say0=`${fromL?'左':'右'}から${nth}番目はだれ？`;ans=items[k];
      stage.replaceChildren(h('div',{class:'qa'},h('div',{class:'qa-q card'},posGrid(R,C,items))));}
    else{const k=rnd(R*C),r=Math.floor(k/C)+1,c=k%C+1;
      text=`うえから ${r}ばんめ、ひだりから ${c}ばんめは だれ？`;say0=`上から${r}番目、左から${c}番目はだれ？`;ans=items[k];
      stage.replaceChildren(h('div',{class:'qa'},h('div',{class:'qa-q card'},posGrid(R,C,items))));}
    api.prompt(text,say0);
    const ops=shuffle([ans].concat(shuffle(items.filter(e=>e!==ans)).slice(0,2)));
    miss+=await ask(api,ops,ans,e=>h('span',{class:'emo'},e),'pic');
    await api.cheer();}
  api.done(miss);
}
async function posView(api){const lv=api.lv,n=lv>=4?4:3;let miss=0;const O=['🍎','🧸','🌷','⚽','🍩','🚗','🎁'];
  for(let q=0;q<2;q++){const row=shuffle(O).slice(0,n),viewer=pick(['🐻','🐰','🐼','🦊']);
    const top=h('div',{class:'pview'},h('div',{class:'pv-who emo'},viewer),h('div',{class:'pv-table'},row.map(e=>h('span',{class:'emo'},e))),h('div',{class:'pv-you'},'あなた'));
    stage.replaceChildren(h('div',{class:'qa'},h('div',{class:'qa-q card'},top)));
    const right=row.slice().reverse(),opts=[right,row.slice()];
    let g=0;while(opts.length<3&&g++<50){const p=shuffle(row);if(!opts.some(o=>o.join()===p.join()))opts.push(p);}
    api.prompt('むこうから みると どう ならんで みえる？','向こう側から見ると、どう並んで見える？');
    miss+=await ask(api,shuffle(opts),right,o=>h('span',{class:'emo'},o.join(' ')),'pic',true);
    await api.cheer('反対から見ると、順番が逆になるね',1400);}
  api.done(miss);
}

/* ================= ことば：つくる・はんたい・なきごえ ================= */
async function wordBuild(api){const lv=api.lv,max=[3,4,5,6].lv(lv);let miss=0;
  const pool=W.filter(w=>{const L=w[1].length;return L>=2&&L<=max&&!/[ーっ]/.test(w[1])&&(lv>=3||!/[ゃゅょ]/.test(w[1]))&&!/[a-z]/.test(w[1]);});
  for(const w of shuffle(pool).slice(0,3)){const chars=[...w[1]],extra=lv>=2?shuffle(KLIST.filter(c=>!chars.includes(c))).slice(0,lv>=3?2:1):[];
    const slots=chars.map(()=>h('span',{class:'wslot'}));
    stage.replaceChildren(h('div',{class:'reveal'},h('div',{class:'pic emo'},w[0]),h('div',{class:'wslots'},slots)));
    api.prompt('もじを ならべて ことばを つくろう',`${sayOf(w)}。文字を並べて作ろう`);
    miss+=await new Promise(res=>{let k=0,m=0;const tiles=shuffle(chars.concat(extra)).map(c=>h('button',{class:'choice kana wtile',type:'button'},c));
      const mark=()=>{if(!TEST)return;let set=false;tiles.forEach(t=>{const ok=!set&&!t.disabled&&t.textContent===chars[k];t.toggleAttribute('data-r',ok);if(ok)set=true;});};
      tiles.forEach(t=>{t.onclick=()=>{if(t.disabled)return;if(t.textContent===chars[k]){slots[k].textContent=chars[k];slots[k].classList.add('on');t.disabled=true;t.style.visibility='hidden';k++;
          if(k===chars.length)res(m);else{tone(600+k*80,0,.1,.06);mark();}}else{m++;sfx.no();t.classList.remove('wrong');void t.offsetWidth;t.classList.add('wrong');setTimeout(()=>t.classList.remove('wrong'),350);}};});
      foot.replaceChildren(h('div',{class:'choices wrap'},tiles));mark();});
    foot.replaceChildren();markSeen(w);await api.cheer(sayOf(w));}
  api.done(miss);
}
const OPP=[[['🐘','おおきい','大きい'],['🐭','ちいさい','小さい']],[['🔥','あつい','熱い'],['🧊','つめたい','冷たい']],[['☀️','ひる','昼'],['🌙','よる','夜']],[['🐆','はやい','速い'],['🐢','おそい','遅い']],
  [['😄','わらう','笑う'],['😭','なく','泣く']],[['⬆️','うえ','上'],['⬇️','した','下']],[['🌅','おきる','起きる'],['😴','ねる','寝る']],[['🍰','あまい','甘い'],['🌶️','からい','辛い']],
  [['🐍','ながい','長い'],['🐛','みじかい','短い']],[['💡','あかるい','明るい'],['🌑','くらい','暗い']],[['🧺','いっぱい','いっぱい'],['🫙','からっぽ','空っぽ']],[['🏃','はしる','走る'],['🧍','とまる','止まる']]];
async function wordOpp(api){let miss=0;
  for(const pr of shuffle(OPP).slice(0,3)){const [a,b]=Math.random()<.5?pr:[pr[1],pr[0]];
    const others=shuffle(OPP.filter(x=>x!==pr)).slice(0,2).map(x=>pick(x));
    stage.replaceChildren(h('div',{class:'qa'},h('div',{class:'qa-q'},h('div',{class:'shq'},h('span',{class:'big emo'},a[0]),h('span',{class:'word'},a[1])))));
    api.prompt(`「${a[1]}」の はんたいは どれ？`,`${a[2]}、の反対はどれ？`);
    miss+=await ask(api,shuffle([b].concat(others)),b,o=>[h('span',{class:'emo'},o[0]),' '+o[1]],'seas',true);
    await api.cheer(`${a[2]}の反対は、${b[2]}`,1300);}
  api.done(miss);
}
const SND=[['🐶','いぬ','わんわん'],['🐱','ねこ','にゃーにゃー'],['🐮','うし','もーもー'],['🐷','ぶた','ぶーぶー'],['🐔','にわとり','こけこっこー'],['🐸','かえる','けろけろ'],['🦁','らいおん','がおー'],
  ['🐑','ひつじ','めーめー'],['🐴','うま','ひひーん'],['🐭','ねずみ','ちゅーちゅー'],['🦆','あひる','があがあ'],['🐝','はち','ぶんぶん'],['🦉','ふくろう','ほーほー'],['🐦','すずめ','ちゅんちゅん']];
async function wordSound(api){const lv=api.lv;let miss=0;
  for(const x of shuffle(SND).slice(0,3)){stage.replaceChildren(h('div',{class:'listen'},h('div',{class:'emo ear'},'👂'),h('p',{class:'stxt'},`「${x[2]}」`)));
    api.prompt(`「${x[2]}」と なくのは だれ？`,`${x[2]}、${x[2]}。こう鳴くのはだれ？`);
    const ops=shuffle([x].concat(shuffle(SND.filter(y=>y!==x)).slice(0,lv>=2?3:2)));
    miss+=await cards(api,null,ops,x,o=>pic(o,true),ops.length===4?2:3);
    await api.cheer(`${x[1]}は、${x[2]}`);}
  api.done(miss);
}

/* ================= すうじ：いくつと いくつ ================= */
async function numSplit(api){const max=[5,6,8,10].lv(api.lv);let miss=0;
  for(let q=0;q<3;q++){const T0=3+rnd(max-2),a=1+rnd(T0-1),b=T0-a,e=pick(COUNT_EMO),svg=s('svg',{viewBox:'0 0 200 70'});
    const sp=Math.min(20,180/T0);for(let j=0;j<T0;j++){const x=100+(j-(T0-1)/2)*sp;if(j<a)svg.append(emo(e,x,32,Math.min(18,sp*.9)));}
    const bx=100+(a-(T0-1)/2)*sp-sp/2,bw=b*sp;svg.append(s('rect',{x:bx,y:14,width:bw,height:36,rx:5,fill:'#8C6E54'}),s('text',{x:bx+bw/2,y:32,dy:'.36em','text-anchor':'middle','font-size':18,fill:'#fff',style:'font-family:var(--f-kaku)'},'？'));
    svg.append(s('text',{x:100,y:62,dy:'.36em','text-anchor':'middle','font-size':11,style:'font-family:var(--f-ui);font-weight:900;fill:var(--ink)'},`ぜんぶで ${T0}こ`));
    stage.replaceChildren(h('div',{class:'qa'},h('div',{class:'qa-q card'},svg)));
    api.prompt(`${T0}は ${a}と いくつ？`,`${T0}は、${a}といくつ？`);
    miss+=await ask(api,numChoices(b,max),b,null,'num');
    await api.cheer(`${T0}は、${a}と${b}`);}
  api.done(miss);
}

/* ================= きおく：じゅんばん ================= */
async function memSeq(api){const k=[2,3,3,4,5,6,7,8,9,10].lv(api.lv);let miss=0;
  for(let round=0;round<2;round++){const items=shuffle(W).slice(0,k);
    const face=h('div',{class:'fc'});stage.replaceChildren(h('div',{class:'fcwrap'},face));foot.replaceChildren();
    await api.prompt('でてくる じゅんばんを おぼえてね','出てくる順番を覚えてね',500);
    for(const w of items){face.replaceChildren(h('div',{class:'fc-e emo'},w[0]),h('div',{class:'fc-n'},w[1]));await Promise.all([api.say(sayOf(w),{rate:1.05}),api.wait(1100)]);face.replaceChildren();await api.wait(250);}
    api.prompt('でてきた じゅんに おしてね','出てきた順に押してね');
    miss+=await new Promise(res=>{let n=0,m=0;const row=h('div',{class:'orow'}),bs=[];
      const mark=()=>{if(TEST)bs.forEach(b=>b.toggleAttribute('data-r',b._w===items[n]));};
      shuffle(items).forEach(w=>{const b=h('button',{class:'obtn',type:'button'},h('span',{class:'emo',style:'font-size:62%'},w[0]));b._w=w;bs.push(b);
        b.onclick=()=>{if(b.classList.contains('ok'))return;if(w===items[n]){b.classList.add('ok');b.append(h('i',null,n+1));n++;if(n===k)res(m);else{sfx.tick();mark();}}
          else{m++;sfx.no();b.classList.remove('wob');void b.offsetWidth;b.classList.add('wob');}};row.append(b);});
      stage.replaceChildren(row);mark();});
    await api.cheer();}
  api.done(miss);
}

/* ================= えほん（むかしばなし） ================= */
const EHON=[
 {t:'ももたろう',c:'🍑',p:[
  ['👵🌊🍑','むかし むかし、おばあさんが かわで せんたくを していると、おおきな ももが どんぶらこと ながれて きました。','昔々、おばあさんが川で洗濯をしていると、大きな桃が、どんぶらこ、どんぶらこと流れてきました。'],
  ['🍑👶','いえで ももを きって みると、なかから げんきな おとこのこが うまれました。なまえは ももたろう。','家で桃を切ってみると、中から元気な男の子が生まれました。名前は、桃太郎。'],
  ['👦🍡','おおきく なった ももたろうは、わるい おにを こらしめに いく ことに しました。おばあさんは きびだんごを つくって くれました。','大きくなった桃太郎は、悪い鬼をこらしめに行くことにしました。おばあさんは、きびだんごを作ってくれました。'],
  ['🐶🐵🐦','とちゅうで いぬ、さる、きじに あいました。きびだんごを わけて あげると、みんな なかまに なりました。','途中で、犬、猿、きじに会いました。きびだんごを分けてあげると、みんな仲間になりました。'],
  ['⛵🏝️','みんなで ふねに のって、おにがしまへ わたりました。','みんなで船に乗って、鬼ヶ島へ渡りました。'],
  ['👹🙇','みんなで ちからを あわせて がんばると、おには 「もう わるい ことは しません」と あやまりました。','みんなで力を合わせて頑張ると、鬼は、もう悪いことはしません、と謝りました。'],
  ['🏠😊💰','ももたろうたちは たからものを もって かえり、みんなで なかよく くらしました。','桃太郎たちは宝物を持って帰り、みんなで仲良く暮らしました。']],
  q:[['ももたろうの なかまで ない のは？','桃太郎の仲間でないのはどれ？',[['🐱','ねこ'],['🐶','いぬ'],['🐵','さる'],['🐦','きじ']]],['ももたろうは なにから うまれた？','桃太郎は何から生まれた？',[['🍑','もも'],['🍎','りんご'],['🍉','すいか']]]]},
 {t:'うさぎと かめ',c:'🐢',p:[
  ['🐰🐢','あしの はやい うさぎが、のんびりやの かめを からかいました。「かめさんは のろいなあ」','足の速いうさぎが、のんびりやのかめをからかいました。かめさんは、のろいなあ。'],
  ['🐢⛰️','かめは 「それなら あの やまの うえまで きょうそう しよう」と いいました。','かめは、それなら、あの山の上まで競争しよう、と言いました。'],
  ['🐰💨','よーい どん！ うさぎは あっと いう まに ずっと さきへ。','よーい、どん。うさぎは、あっという間に、ずっと先へ。'],
  ['🐰😴🌳','「かめさんは まだまだ こないぞ」 うさぎは きの したで ひるねを はじめました。','かめさんは、まだまだ来ないぞ。うさぎは、木の下で昼寝を始めました。'],
  ['🐢👣','かめは いちども やすまず、こつこつ あるき つづけました。','かめは一度も休まず、こつこつ歩き続けました。'],
  ['🐢🏁🎉','うさぎが めを さますと、かめは もう やまの うえに ついて いました。','うさぎが目を覚ますと、かめは、もう山の上に着いていました。'],
  ['🐰😳🐢','さいごまで あきらめずに がんばった、かめの かちです。','最後まであきらめずに頑張った、かめの勝ちです。']],
  q:[['きょうそうに かったのは？','競争に勝ったのはどっち？',[['🐢','かめ'],['🐰','うさぎ']]],['うさぎは とちゅうで なにを した？','うさぎは途中で何をした？',[['😴','ひるね'],['🍽️','ごはん'],['🏊','およいだ']]]]},
 {t:'おおきな かぶ',c:'🥬',p:[
  ['👴🌱','おじいさんが かぶの たねを まきました。「あまい あまい かぶに なれ。おおきな おおきな かぶに なれ」','おじいさんが、かぶの種をまきました。甘い甘いかぶになれ。大きな大きなかぶになれ。'],
  ['🥬✨','かぶは とても とても おおきく なりました。','かぶは、とてもとても大きくなりました。'],
  ['👴💪🥬','おじいさんが ぬこうと しました。うんとこしょ、どっこいしょ。それでも かぶは ぬけません。','おじいさんが抜こうとしました。うんとこしょ、どっこいしょ。それでも、かぶは抜けません。'],
  ['👵👴🥬','おばあさんを よんで きました。うんとこしょ、どっこいしょ。まだ まだ ぬけません。','おばあさんを呼んできました。うんとこしょ、どっこいしょ。まだまだ抜けません。'],
  ['👧🐶👵👴','まごと いぬも よんで きました。うんとこしょ、どっこいしょ。やっぱり ぬけません。','孫と犬も呼んできました。うんとこしょ、どっこいしょ。やっぱり抜けません。'],
  ['🐭🐱🐶👧','ねこと ねずみも よんで きて、みんなで…うんとこしょ、どっこいしょ！','猫と、ねずみも呼んできて、みんなで、うんとこしょ、どっこいしょ。'],
  ['🥬🎉😊','とうとう かぶは ぬけました！','とうとう、かぶは抜けました。']],
  q:[['さいごに てつだいに きたのは？','最後に手伝いに来たのは誰？',[['🐭','ねずみ'],['🐶','いぬ'],['🐔','にわとり']]],['みんなで ぬいた ものは？','みんなで抜いたものはどれ？',[['🥬','かぶ'],['🥕','にんじん'],['🍠','さつまいも']]]]},
 {t:'かさじぞう',c:'👒',p:[
  ['👴👵🏠❄️','やさしい おじいさんと おばあさんが いました。もうすぐ おしょうがつ なのに、おもちを かう おかねが ありません。','優しいおじいさんと、おばあさんがいました。もうすぐお正月なのに、お餅を買うお金がありません。'],
  ['👴👒👒','おじいさんは かさを つくって、まちへ うりに いきました。でも ひとつも うれません。','おじいさんは笠を作って、町へ売りに行きました。でも、一つも売れません。'],
  ['❄️🗿🗿🗿','かえりみち、ゆきの なかに おじぞうさまが ならんで いました。あたまに ゆきが つもって、さむそうです。','帰り道、雪の中に、お地蔵様が並んでいました。頭に雪が積もって、寒そうです。'],
  ['👴👒🗿','おじいさんは うれのこった かさを、おじぞうさまに かぶせて あげました。','おじいさんは、売れ残った笠を、お地蔵様にかぶせてあげました。'],
  ['🌙🏠👂','その よる、いえの そとから 「よいしょ、よいしょ」と こえが きこえて きました。','その夜、家の外から、よいしょ、よいしょ、と声が聞こえてきました。'],
  ['🍡🐟🎍','とを あけると、おもちや ごちそうが たくさん おいて ありました。','戸を開けると、お餅やごちそうが、たくさん置いてありました。'],
  ['👴👵😊🎍','おじいさんと おばあさんは、たのしい おしょうがつを むかえました。','おじいさんとおばあさんは、楽しいお正月を迎えました。']],
  q:[['おじいさんが つくって いた ものは？','おじいさんが作っていたものはどれ？',[['👒','かさ'],['🧤','てぶくろ'],['👟','くつ']]],['かさを かぶせて あげたのは？','笠をかぶせてあげたのは誰？',[['🗿','おじぞうさま'],['⛄','ゆきだるま'],['🐶','いぬ']]]]},
 {t:'おむすび ころりん',c:'🍙',p:[
  ['👴🌲🍙','やまで しごとを して いた おじいさんが、おひるに おむすびを たべようと すると…','山で仕事をしていたおじいさんが、お昼に、おむすびを食べようとすると、'],
  ['🍙💨🕳️','おむすびが ころころ ころがって、あなの なかへ おちて しまいました。','おむすびが、ころころ転がって、穴の中へ落ちてしまいました。'],
  ['🕳️🎵','あなの なかから 「おむすび ころりん すっとんとん」と たのしい うたが きこえます。','穴の中から、おむすびころりん、すっとんとん、と楽しい歌が聞こえます。'],
  ['👴🕳️🐭🐭','のぞいた おじいさんも ころりと おちて しまいました。そこは ねずみの くにでした。','のぞいたおじいさんも、ころりと落ちてしまいました。そこは、ねずみの国でした。'],
  ['🐭🍡🎁','ねずみたちは おむすびの おれいに ごちそうを ならべ、おみやげを くれました。','ねずみたちは、おむすびのお礼にごちそうを並べ、お土産をくれました。'],
  ['👴👵💰😊','いえで おみやげを あけると、たからものが たくさん はいって いました。','家でお土産を開けると、宝物がたくさん入っていました。']],
  q:[['あなの なかに いたのは？','穴の中にいたのは誰？',[['🐭','ねずみ'],['🐱','ねこ'],['🐻','くま']]],['ころがって いった ものは？','転がっていったものはどれ？',[['🍙','おむすび'],['🍎','りんご'],['⚽','ぼーる']]]]},
 {t:'いっすんぼうし',c:'🥣',p:[
  ['👴👵👦','ゆびほどの ちいさな おとこのこが いました。なまえは いっすんぼうし。','指ほどの、小さな男の子がいました。名前は、一寸法師。'],
  ['🥣🥢🌊','いっすんぼうしは おわんの ふねに のり、おはしを かいに して、かわを くだって みやこへ いきました。','一寸法師は、お椀の船に乗り、お箸をかいにして、川を下って都へ行きました。'],
  ['🏯👸','みやこの おおきな おやしきで、おひめさまの おともを する ことに なりました。','都の大きなお屋敷で、お姫様のお供をすることになりました。'],
  ['👹👸','ある ひ、おにが あらわれて、おひめさまを つれて いこうと しました。','ある日、鬼が現れて、お姫様を連れて行こうとしました。'],
  ['🪡👹😵','いっすんぼうしは はりの かたなで ちくちく。おには 「まいった」と にげて いきました。','一寸法師は、針の刀で、ちくちく。鬼は、参った、と逃げていきました。'],
  ['🔨✨🧑','おにが おとした ふしぎな こづちを ふると、いっすんぼうしは おおきく なりました。','鬼が落とした不思議な小づちを振ると、一寸法師は、大きくなりました。']],
  q:[['いっすんぼうしの ふねは？','一寸法師の船はどれ？',[['🥣','おわん'],['🛶','かぬー'],['🚢','おおきな ふね']]],['かたなの かわりに したのは？','刀の代わりにしたのはどれ？',[['🪡','はり'],['✏️','えんぴつ'],['🥢','おはし']]]]},
 {t:'きんたろう',c:'🐻',p:[
  ['👦⛰️','やまに、きんたろうと いう ちからもちの おとこのこが いました。','山に、金太郎という、力持ちの男の子がいました。'],
  ['🐻🐰🐵🦌','きんたろうの ともだちは、やまの どうぶつたちです。','金太郎の友達は、山の動物たちです。'],
  ['👦🐻','くまと すもうを とっても、きんたろうは まけません。','熊と相撲を取っても、金太郎は負けません。'],
  ['🌊🐰😢','ある ひ、みんなで でかけると、かわに はしが ありません。','ある日、みんなで出かけると、川に橋がありません。'],
  ['👦🌳💪','きんたろうは おおきな きを たおして、はしに しました。','金太郎は、大きな木を倒して、橋にしました。'],
  ['🐻🐰🐵😊','どうぶつたちは よろこんで、みんなで かわを わたりました。','動物たちは喜んで、みんなで川を渡りました。']],
  q:[['きんたろうが すもうを とったのは？','金太郎が相撲を取ったのは誰？',[['🐻','くま'],['🐘','ぞう'],['🦁','らいおん']]],['はしの かわりに したのは？','橋の代わりにしたのはどれ？',[['🌳','き'],['🪨','いし'],['🚗','くるま']]]]},
 {t:'ありと きりぎりす',c:'🐜',p:[
  ['☀️🐜🐜','あつい なつ。ありたちは せっせと たべものを はこんで いました。','暑い夏。ありたちは、せっせと食べ物を運んでいました。'],
  ['🦗🎻','きりぎりすは うたを うたって、あそんで ばかり。','きりぎりすは、歌を歌って、遊んでばかり。'],
  ['🦗❓🐜','「どうして そんなに はたらくの？」「さむい ふゆの ための じゅんびだよ」','どうして、そんなに働くの？寒い冬のための、準備だよ。'],
  ['❄️🦗🥶','やがて さむい ふゆ。きりぎりすは たべものが なくて こまって しまいました。','やがて寒い冬。きりぎりすは、食べ物がなくて困ってしまいました。'],
  ['🏠🐜🍞','ありの いえを たずねると、ありたちは たべものを わけて くれました。','ありの家を訪ねると、ありたちは、食べ物を分けてくれました。'],
  ['🦗🐜😊','「つぎの なつは ぼくも がんばるよ」 きりぎりすは そう いいました。','次の夏は、僕も頑張るよ。きりぎりすは、そう言いました。']],
  q:[['なつに あそんで いたのは？','夏に遊んでいたのは誰？',[['🦗','きりぎりす'],['🐜','あり'],['🐝','はち']]],['ふゆは どんな きせつ？','冬はどんな季節？',[['🥶','さむい'],['🥵','あつい']]]]},
 {t:'ねずみの よめいり',c:'🐭',p:[
  ['🐭🐭👧','ねずみの おとうさんと おかあさんには、かわいい むすめが いました。','ねずみのお父さんとお母さんには、かわいい娘がいました。'],
  ['🐭☀️','「せかいで いちばん つよい ひとの およめさんに しよう」 まず おひさまに たのみました。','世界で一番強い人の、お嫁さんにしよう。まず、お日様に頼みました。'],
  ['☀️☁️','おひさまは いいました。「くもの ほうが つよいよ。わたしを かくして しまうから」','お日様は言いました。雲の方が強いよ。私を隠してしまうから。'],
  ['☁️🌬️','くもは いいました。「かぜの ほうが つよいよ。わたしを ふきとばすから」','雲は言いました。風の方が強いよ。私を吹き飛ばすから。'],
  ['🌬️🧱','かぜは いいました。「かべの ほうが つよいよ。わたしを とめて しまうから」','風は言いました。壁の方が強いよ。私を止めてしまうから。'],
  ['🧱🐭','かべは いいました。「ねずみの ほうが つよいよ。わたしを かじって しまうから」','壁は言いました。ねずみの方が強いよ。私をかじってしまうから。'],
  ['🐭💒🐭','むすめは なかよしの ねずみの およめさんに なりました。','娘は、仲良しのねずみのお嫁さんになりました。']],
  q:[['さいしょに たのみに いったのは？','最初に頼みに行ったのは誰？',[['☀️','おひさま'],['☁️','くも'],['🧱','かべ']]],['かべより つよかったのは？','壁より強かったのは誰？',[['🐭','ねずみ'],['🌬️','かぜ'],['☁️','くも']]]]},
 {t:'うらしまたろう',c:'🐢',p:[
  ['🏖️🐢👦','うらしまたろうは、はまべで こまって いた かめを たすけて あげました。','浦島太郎は、浜辺で困っていたかめを、助けてあげました。'],
  ['🐢🌊','かめは おれいに、うらしまたろうを せなかに のせて、うみの なかへ つれて いきました。','かめはお礼に、浦島太郎を背中に乗せて、海の中へ連れて行きました。'],
  ['🏯🐟🐙','うみの そこには りゅうぐうじょうが あり、おとひめさまが まって いました。','海の底には竜宮城があり、乙姫様が待っていました。'],
  ['🍱🎶🐠','ごちそうを たべたり、さかなたちの おどりを みたり、たのしい まいにちでした。','ごちそうを食べたり、魚たちの踊りを見たり、楽しい毎日でした。'],
  ['🎁👸','かえる とき、おとひめさまは 「あけては いけませんよ」と たまてばこを くれました。','帰る時、乙姫様は、開けてはいけませんよ、と玉手箱をくれました。'],
  ['🏘️❓','むらに もどると、しって いる ひとは だれも いません。ながい ながい ときが たって いたのです。','村に戻ると、知っている人は誰もいません。長い長い時が経っていたのです。'],
  ['🎁💨👴','さびしく なって たまてばこを あけると、しろい けむりが もくもく。うらしまたろうは おじいさんに なりました。','寂しくなって玉手箱を開けると、白い煙がもくもく。浦島太郎は、おじいさんになりました。']],
  q:[['うらしまたろうが たすけたのは？','浦島太郎が助けたのは誰？',[['🐢','かめ'],['🐟','さかな'],['🦀','かに']]],['さいごに あけた ものは？','最後に開けたものはどれ？',[['🎁','たまてばこ'],['🚪','どあ'],['📦','だんぼーる']]]]},
 {t:'つるの おんがえし',c:'🕊️',p:[
  ['👴❄️🕊️','ゆきの ひ、おじいさんは わなに かかった つるを たすけて あげました。','雪の日、おじいさんは、わなにかかった鶴を助けてあげました。'],
  ['🏠👧','その よる、かわいい むすめが 「とめて ください」と たずねて きました。','その夜、かわいい娘が、泊めてください、と訪ねてきました。'],
  ['👧🧵🚪','むすめは 「へやを のぞかないで くださいね」と いって、はたを おりはじめました。','娘は、部屋をのぞかないでくださいね、と言って、機を織り始めました。'],
  ['🧶✨','おった ぬのは とても きれいで、まちで たかく うれました。','織った布はとてもきれいで、町で高く売れました。'],
  ['👀🚪🕊️','きに なった おじいさんが のぞくと、つるが じぶんの はねで ぬのを おって いました。','気になったおじいさんがのぞくと、鶴が、自分の羽で布を織っていました。'],
  ['🕊️☁️','つるは 「ありがとう ございました」と いって、そらへ とんで いきました。','鶴は、ありがとうございました、と言って、空へ飛んでいきました。']],
  q:[['おじいさんが たすけたのは？','おじいさんが助けたのは誰？',[['🕊️','つる'],['🐢','かめ'],['🐭','ねずみ']]],['むすめが おった ものは？','娘が織ったものはどれ？',[['🧶','ぬの'],['🍙','おむすび'],['👒','かさ']]]]},
 {t:'さるかに',c:'🦀',p:[
  ['🦀🍙🐵','かにが おむすびを もって いると、さるが 「かきの たねと とりかえよう」と いいました。','かにがおむすびを持っていると、猿が、柿の種と取り替えよう、と言いました。'],
  ['🦀🌱🌳','かにが たねを うえて だいじに そだてると、かきの きに なりました。','かにが種を植えて大事に育てると、柿の木になりました。'],
  ['🐵🌳🟢','さるは きに のぼって あまい かきを ひとりじめ。かにには かたい あおい かきを なげました。','猿は木に登って、甘い柿を独り占め。かにには、硬い青い柿を投げました。'],
  ['🦀🤕','かには けがを して しまいました。','かには、けがをしてしまいました。'],
  ['🌰🐝🪵','くりと はちと うすが 「さるに はんせい して もらおう」と あつまりました。','栗と、蜂と、臼が、猿に反省してもらおう、と集まりました。'],
  ['🐵😣','さるが いえに かえると、くりが ぱちん、はちが ちくり、うすが どすん。','猿が家に帰ると、栗がぱちん、蜂がちくり、臼がどすん。'],
  ['🐵🙇🦀','さるは 「ごめんなさい」と あやまって、みんな なかなおり しました。','猿は、ごめんなさい、と謝って、みんな仲直りしました。']],
  q:[['かにが うえた たねは？','かにが植えた種は、何の種？',[['🍊','かき'],['🍎','りんご'],['🍇','ぶどう']]],['かにの ために あつまったのは？','かにのために集まったのは誰？',[['🐝','はち'],['🐶','いぬ'],['🐟','さかな']]]]}
];
function ehonNext(){let best=0,min=1e9;EHON.forEach((b,i)=>{const n=S.ehon[i]||0;if(n<min){min=n;best=i;}});return best;}
function gameEhon(api,o){
  if(!o.auto&&o.book==null){
    api.prompt('どの えほんを よむ？','どの絵本を読む？');const nx=ehonNext();
    stage.replaceChildren(h('div',{class:'shelf'},EHON.map((b,i)=>h('button',{type:'button',class:'book'+(i===nx?' sug':''),onclick:()=>startGame('ehon',{book:i})},
      h('span',{class:'emo'},b.c),h('b',null,b.t),S.ehon[i]?h('i',null,'✓'):null))));foot.replaceChildren();
    if(TEST)window.__solve=()=>{window.__solve=null;startGame('ehon',{book:nx});};return;}
  if(o.book!=null)backTo=()=>startGame('ehon');
  return readEhon(api,EHON[o.book!=null?o.book:ehonNext()],o.book!=null?o.book:ehonNext());
}
async function readEhon(api,B,idx){let miss=0;
  const scene=h('div',{class:'escene emo'}),txt=h('p',{class:'etext'}),pg=h('div',{class:'epage'});
  stage.replaceChildren(h('div',{class:'ebook'},scene,txt,pg));
  await api.prompt(B.t,B.t+'。はじまり、はじまり',600);
  for(let i=0;i<B.p.length;i++){const P=B.p[i];scene.replaceChildren(...[...P[0]].join('').match(/\p{Extended_Pictographic}(️|‍\p{Extended_Pictographic})*/gu).map(e=>h('span',null,e)));txt.textContent=P[1];pg.textContent=`${i+1} / ${B.p.length}`;
    scene.classList.remove('turn');void scene.offsetWidth;scene.classList.add('turn');
    let skip;const tap=new Promise(r=>{skip=r;});
    const nb=h('button',{class:'btn ghost',type:'button',onclick:()=>{hush();skip();}},'つぎ ▶');foot.replaceChildren(h('div',{class:'row'},nb));
    await api.live(Promise.race([tap,S.set.voice?say(P[2],{rate:.95}).then(()=>wait(900)):dead]));}
  foot.replaceChildren();scene.replaceChildren(h('span',null,B.c));txt.textContent='おしまい';pg.textContent='';
  await api.prompt('おしまい','おしまい。',900);
  S.ehon[idx]=(S.ehon[idx]||0)+1;save();
  for(const q of B.q){api.prompt(q[0],q[1]);const right=q[2][0];
    miss+=await cards(api,null,shuffle(q[2]),right,o=>pic(o,true),q[2].length===4?2:q[2].length);await api.cheer();}
  api.done(miss);
}

/* ================= がっき（もっきん） ================= */
const XY=[[60,'ど','#E5484D'],[62,'れ','#F58A4B'],[64,'み','#F6C83B'],[65,'ふぁ','#8CC63F'],[67,'そ','#3E9A57'],[69,'ら','#3B93CF'],[71,'し','#8B6FD6'],[72,'ど','#EE6FB8']];
function xyKeys(onTap){const keys=XY.map((k,i)=>{const b=h('button',{type:'button',class:'xbar',style:`--bc:${k[2]};height:${92-i*6}%`},k[1]);
  b.addEventListener('pointerdown',e=>{e.preventDefault();const a=ac();if(a){if(!xyKeys.bus){xyKeys.bus=a.createGain();xyKeys.bus.gain.value=.5;xyKeys.bus.connect(a.destination);}bell(xyKeys.bus,mf(k[0]+12),a.currentTime,.8,.6);}
    b.classList.add('hit');setTimeout(()=>b.classList.remove('hit'),120);onTap(i,b);});return b;});
  return{el:h('div',{class:'xylo'},keys),keys};}
function playNote(i,keys){const a=ac();if(a){if(!xyKeys.bus){xyKeys.bus=a.createGain();xyKeys.bus.gain.value=.5;xyKeys.bus.connect(a.destination);}bell(xyKeys.bus,mf(XY[i][0]+12),a.currentTime,.8,.6);}
  if(keys){keys[i].classList.add('hit');setTimeout(()=>keys[i].classList.remove('hit'),180);}}
const SIMPLE=SONGS.filter(sg=>sg.m.every(n=>XY.some(k=>k[0]===n[0])));
function gameGakki(api){const m=api.lv>=2?(S.rot.gakki||0)%3:(S.rot.gakki||0)%2;S.rot.gakki=(S.rot.gakki||0)+1;save();return [gakkiSong,gakkiFree,gakkiEcho][m](api);}
async function gakkiSong(api){const sg=SIMPLE[(S.rot.gsong||0)%SIMPLE.length];S.rot.gsong=(S.rot.gsong||0)+1;save();
  const len=Math.min(sg.m.length,[14,22,99,99,99].lv(api.lv)),notes=sg.m.slice(0,len).map(n=>XY.findIndex(k=>k[0]===n[0]));
  let k=0,miss=0,res;const fin=new Promise(r=>{res=r;});
  const X=xyKeys((i,b)=>{if(k>=notes.length)return;if(i===notes[k]){k++;mark();if(k===notes.length)res();}else miss++;});
  const mark=()=>X.keys.forEach((b,i)=>{b.classList.toggle('next',k<notes.length&&i===notes[k]);if(TEST)b.toggleAttribute('data-r',k<notes.length&&i===notes[k]);});
  stage.replaceChildren(h('div',{class:'gk'},h('div',{class:'sname'},'♪ '+sg.n),X.el));foot.replaceChildren();
  await api.prompt('ひかる ところを たたいてね',`${sg.n}をひいてみよう。光るところをたたいてね`);mark();
  await api.live(fin);X.keys.forEach(b=>b.classList.remove('next'));
  await api.cheer(withName('じょうずにひけたね！'),1400);api.done(Math.floor(miss/3));
}
function gakkiFree(api){let n=0;
  const X=xyKeys(()=>{n++;if(n===12)ok.disabled=false;});
  const ok=h('button',{class:'btn solid',type:'button',disabled:''},'おしまい');ok.onclick=()=>{ok.disabled=true;api.cheer('すてきな おんがくだったね',900).then(()=>api.done(0));};
  stage.replaceChildren(h('div',{class:'gk'},X.el));foot.replaceChildren(h('div',{class:'row'},ok));
  api.prompt('すきに たたいて あそぼう','好きにたたいて、音を出してみよう');
  if(TEST)window.__solve=()=>{window.__solve=null;ok.disabled=false;ok.click();};
}
async function gakkiEcho(api){const len=[2,2,3,4,5,6,7,8].lv(api.lv);let miss=0;
  const X=xyKeys((i)=>{if(cb)cb(i);});let cb=null;
  stage.replaceChildren(h('div',{class:'gk'},X.el));foot.replaceChildren();
  for(let r=0;r<3;r++){const seq=[];for(let i=0;i<len;i++){let x;do{x=rnd(api.lv<=2?5:8);}while(seq.length&&x===seq[seq.length-1]);seq.push(x);}
    for(;;){cb=null;await api.prompt('おなじ おとを まねしてね','よく聞いて、同じ音をまねしてね',300);
      for(const i of seq){playNote(i,X.keys);await api.wait(620);}
      const ok=await new Promise(res=>{let k=0;const mark=()=>{if(TEST)X.keys.forEach((b,i)=>b.toggleAttribute('data-r',i===seq[k]));};mark();
        cb=i=>{if(i===seq[k]){k++;if(k===seq.length){cb=null;X.keys.forEach(b=>b.removeAttribute('data-r'));res(true);}else mark();}else{cb=null;X.keys.forEach(b=>b.removeAttribute('data-r'));res(false);}};});
      if(ok)break;miss++;sfx.no();await api.wait(900);}
    await api.cheer();}
  api.done(miss);
}
