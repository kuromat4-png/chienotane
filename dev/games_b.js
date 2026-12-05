/* ================= ずけい ================= */
const pnorm=cs=>{const mr=Math.min(...cs.map(c=>c[0])),mc=Math.min(...cs.map(c=>c[1]));return cs.map(c=>[c[0]-mr,c[1]-mc]).sort((a,b)=>a[0]-b[0]||a[1]-b[1]);};
const pkey=cs=>pnorm(cs).map(c=>c.join('')).join('|');
const prot=cs=>cs.map(c=>[c[1],-c[0]]);
const pflip=cs=>cs.map(c=>[c[0],-c[1]]);
const prots=cs=>{const out=[];let x=cs;for(let i=0;i<4;i++){out.push(pkey(x));x=prot(x);}return out;};
function poly(n){const cs=[[0,0]];let g=0;while(cs.length<n&&g++<500){const b=pick(cs),d=pick([[0,1],[1,0],[0,-1],[-1,0]]),c=[b[0]+d[0],b[1]+d[1]];if(!cs.some(x=>x[0]===c[0]&&x[1]===c[1]))cs.push(c);}return pnorm(cs);}
function polySVG(cs,col,size){const n=pnorm(cs),R=Math.max(...n.map(c=>c[0]))+1,C=Math.max(...n.map(c=>c[1]))+1,u=92/size,ox=(100-C*u)/2,oy=(100-R*u)/2;
  const svg=s('svg',{viewBox:'0 0 100 100'});n.forEach(c=>svg.append(s('rect',{x:ox+c[1]*u,y:oy+c[0]*u,width:u,height:u,fill:col,stroke:'#23373B','stroke-width':1.6,'stroke-linejoin':'round'})));return svg;}
function gameShape(api){const m=[shapeBlocks,shapeSame,shapeMissing,shapeMirror,shapeOverlay,shapeDots],f=m[(S.rot.shape||0)%m.length];S.rot.shape=(S.rot.shape||0)+1;save();return f(api);}
function blocksSVG(hm){const R=hm.length,C=hm[0].length,a=13,b=7.5,hh=14;let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;
  const P=(r,c,z)=>{const x=(c-r)*a,y=(c+r)*b-z*hh;x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y);y1=Math.max(y1,y);return x.toFixed(1)+' '+y.toFixed(1);};
  const g=s('g',{stroke:'#23373B','stroke-width':.9,'stroke-linejoin':'round'});
  for(let d=0;d<=R+C-2;d++)for(let r=0;r<R;r++){const c=d-r;if(c<0||c>=C)continue;
    for(let z=0;z<hm[r][c];z++){
      g.append(s('path',{d:`M${P(r+1,c,z+1)}L${P(r+1,c+1,z+1)}L${P(r+1,c+1,z)}L${P(r+1,c,z)}Z`,fill:'#F4A62A'}),
        s('path',{d:`M${P(r,c+1,z+1)}L${P(r+1,c+1,z+1)}L${P(r+1,c+1,z)}L${P(r,c+1,z)}Z`,fill:'#D98A12'}),
        s('path',{d:`M${P(r,c,z+1)}L${P(r,c+1,z+1)}L${P(r+1,c+1,z+1)}L${P(r+1,c,z+1)}Z`,fill:'#FFD98A'}));}}
  const m=4;return s('svg',{viewBox:`${x0-m} ${y0-m} ${x1-x0+2*m} ${y1-y0+2*m}`},g);}
function genBlocks(lv){const cfg=[[1,3,2,2,4],[2,2,2,3,6],[2,2,3,4,8],[3,3,3,6,11],[3,3,4,8,15],[3,4,4,10,20],[4,4,4,14,28]].lv(lv),R=cfg[0],C=cfg[1],H=cfg[2];
  for(let t=0;t<400;t++){const hm=[];let sum=0;
    for(let r=0;r<R;r++){hm.push([]);for(let c=0;c<C;c++){const cap=Math.min(r?hm[r-1][c]:H,c?hm[r][c-1]:H),v=(r||c)?rnd(cap+1):1+rnd(H);hm[r].push(v);sum+=v;}}
    if(sum>=cfg[3]&&sum<=cfg[4])return{hm,sum};}
  return{hm:[[2,1]],sum:3};}
async function shapeBlocks(api){let miss=0,last=0;
  for(let q=0;q<3;q++){let b,g=0;do{b=genBlocks(api.lv);}while(b.sum===last&&g++<20);last=b.sum;
    stage.replaceChildren(h('div',{class:'qa'},h('div',{class:'qa-q card'},blocksSVG(b.hm))));
    api.prompt('つみきは ぜんぶで いくつ？','積み木は全部でいくつ？');
    miss+=await ask(api,numChoices(b.sum,16),b.sum,null,'num');
    await api.cheer(`${b.sum}個。正解！`);}
  api.done(miss);
}
async function shapeSame(api){const lv=api.lv,n=lv<=2?4:lv<=4?5:lv<=5?6:7;let miss=0;
  for(let q=0;q<3;q++){let Tg,g=0;do{Tg=poly(n);}while(prots(Tg).includes(pkey(pflip(Tg)))&&g++<80);
    const col=pick(TOK_COL),bad=new Set(prots(Tg)),turn=c=>pnorm([prot(c),prot(prot(c)),prot(prot(prot(c)))][rnd(3)]);
    const right={cs:lv===1?Tg:turn(Tg)},opts=[right];let mir=lv>=3,tries=0;
    while(opts.length<(lv>=3?4:3)&&tries++<300){let c;if(mir){mir=false;c=pnorm(pflip(Tg));}else c=poly(n);
      const ks=prots(c);if(ks.some(k=>bad.has(k)))continue;ks.forEach(k=>bad.add(k));opts.push({cs:lv===1?c:turn(c)});}
    api.prompt(lv===1?'おなじ かたちは どれ？':'まわすと おなじに なるのは どれ？',lv===1?'同じ形はどれ？':'回すと同じになるのはどれ？');
    miss+=await cards(api,polySVG(Tg,col,n),shuffle(opts),right,o=>polySVG(o.cs,col,n),opts.length===4?2:opts.length);
    await api.cheer();}
  api.done(miss);
}
function mirrorQ(n,g,horiz){const svg=s('svg',{viewBox:horiz?'-4 -4 108 228':'-4 -4 228 108'}),cs=100/n;
  g.forEach((k,i)=>svg.append(s('rect',{x:(i%n)*cs,y:Math.floor(i/n)*cs,width:cs,height:cs,fill:k||'#fff',stroke:'#23373B','stroke-width':1.2})));
  svg.append(horiz?s('line',{x1:-2,y1:110,x2:102,y2:110,class:'mline'}):s('line',{x1:110,y1:-2,x2:110,y2:102,class:'mline'}),
    s('rect',{x:horiz?0:120,y:horiz?120:0,width:100,height:100,fill:'#fff',stroke:'#23373B','stroke-width':1.2,'stroke-dasharray':'4 3'}),
    s('text',{x:horiz?50:170,y:horiz?170:50,dy:'.36em','text-anchor':'middle','font-size':44,style:'font-family:var(--f-kaku);fill:var(--c)'},'？'));return svg;}
async function shapeMirror(api){const lv=api.lv,n=lv<=3?3:lv<=5?4:5,k=lv<=2?3:lv<=4?4:lv<=5?6:9;let miss=0;
  const flipV=g=>g.map((_,i)=>g[Math.floor(i/n)*n+(n-1-i%n)]),flipH=g=>g.map((_,i)=>g[(n-1-Math.floor(i/n))*n+i%n]);
  for(let q=0;q<3;q++){const horiz=lv>=3&&Math.random()<.5;let g,ops,guard=0;
    do{g=new Array(n*n).fill(0);shuffle(g.map((_,i)=>i)).slice(0,k).forEach((i,j)=>{g[i]=lv>=4&&j%2?'#E5484D':'#3B93CF';});
      const right=horiz?flipH(g):flipV(g),o2=horiz?flipV(g):flipH(g),o3=right.slice(),i1=o3.findIndex(x=>x),i0=o3.findIndex(x=>!x);o3[i0]=o3[i1];o3[i1]=0;
      ops=[right,g,o3,o2];}while(new Set(ops.map(o=>o.join())).size<4&&guard++<200);
    const right=ops[0];
    api.prompt('かがみに うつすと どうなる？','鏡に映すとどうなる？');
    miss+=await cards(api,mirrorQ(n,g,horiz),shuffle(lv===1?ops.slice(0,3):ops),right,o=>gridSVG(n,o),lv===1?3:2);
    await api.cheer();}
  api.done(miss);
}
function overlayQ(n,A,B){const svg=s('svg',{viewBox:'-4 -4 248 108'}),cs=100/n;
  [A,B].forEach((g,j)=>g.forEach((k,i)=>svg.append(s('rect',{x:j*140+(i%n)*cs,y:Math.floor(i/n)*cs,width:cs,height:cs,fill:k||'#fff',stroke:'#23373B','stroke-width':1.2}))));
  svg.append(s('text',{x:120,y:50,dy:'.36em','text-anchor':'middle','font-size':26,style:'font-family:var(--f-kaku);fill:var(--c)'},'と'));return svg;}
async function shapeOverlay(api){const lv=api.lv,n=lv<=3?3:4,ka=lv<=2?2:3,kb=lv<=1?1:lv<=3?2:3;let miss=0;
  for(let q=0;q<3;q++){const idx=shuffle(Array.from({length:n*n},(_,i)=>i)),A=idx.slice(0,ka),B=idx.slice(ka,ka+kb),rest=idx.slice(ka+kb);
    const mk=list=>{const g=new Array(n*n).fill(0);list.forEach(i=>{g[i]='#3B93CF';});return g;};
    const right=mk(A.concat(B)),o1=mk(A.concat(B.slice(1)).concat([rest[0]])),o2=mk(A.concat(B).concat([rest[1]])),o3=mk(A.slice(1).concat(B));
    api.prompt('2まいを かさねると どうなる？','2枚を重ねるとどうなる？');
    miss+=await cards(api,overlayQ(n,mk(A),mk(B)),shuffle(lv===1?[right,o2,o3]:[right,o1,o2,o3]),right,o=>gridSVG(n,o),lv===1?3:2);
    await api.cheer();}
  api.done(miss);
}
function shapeDots(api){const lv=api.lv,n=lv<=2?3:lv<=4?4:5,k=[3,4,5,6,8,10,12].lv(lv),diag=lv>=3;
  const sk=(a,b)=>a<b?a+'-'+b:b+'-'+a,model=new Set();let cur=rnd(n*n),g=0;
  while(model.size<k&&g++<800){const r=Math.floor(cur/n),c=cur%n,d=pick(diag?[[0,1],[1,0],[0,-1],[-1,0],[1,1],[1,-1],[-1,1],[-1,-1]]:[[0,1],[1,0],[0,-1],[-1,0]]),nr=r+d[0],nc=c+d[1];
    if(nr<0||nc<0||nr>=n||nc>=n)continue;const nx=nr*n+nc;model.add(sk(cur,nx));cur=nx;}
  const sp=80/(n-1),pos=i=>[10+(i%n)*sp,10+Math.floor(i/n)*sp];
  const base=()=>{const svg=s('svg',{viewBox:'0 0 100 100',class:'game'});svg.append(s('rect',{x:1,y:1,width:98,height:98,rx:6,fill:'#fff',stroke:'#D7DDCF','stroke-width':1.5}));return svg;};
  const line=(key,cls)=>{const p=key.split('-').map(Number),a=pos(p[0]),b=pos(p[1]);return s('line',{x1:a[0],y1:a[1],x2:b[0],y2:b[1],class:cls});};
  const dots=svg=>{for(let i=0;i<n*n;i++){const p=pos(i);svg.append(s('circle',{cx:p[0],cy:p[1],r:2.6,class:'dg-dot'}));}};
  const ms=base();model.forEach(key=>ms.append(line(key,'dg-model')));dots(ms);
  const ws=base(),lines=s('g'),rub=s('line',{class:'dg-rub',visibility:'hidden'});ws.append(lines,rub);dots(ws);
  api.prompt('おてほんと おなじに せんを ひこう','お手本と同じに、線を引こう');
  stage.replaceChildren(h('div',{class:'qa'},h('div',{class:'qa-q'},ms),h('div',{class:'qa-q'},ws)));foot.replaceChildren();
  const drawn=new Set();let at=null,down=false,moved=false,miss=0,fin=false;
  const pt=e=>{const r=ws.getBoundingClientRect(),u=Math.min(r.width,r.height),ox=r.left+(r.width-u)/2,oy=r.top+(r.height-u)/2;return[(e.clientX-ox)/u*100,(e.clientY-oy)/u*100];};
  const near=(q,lim)=>{let best=-1,bd=lim;for(let i=0;i<n*n;i++){const p=pos(i),d=Math.hypot(p[0]-q[0],p[1]-q[1]);if(d<bd){bd=d;best=i;}}return best;};
  const adj=(a,b)=>a!==b&&Math.abs(a%n-b%n)<=1&&Math.abs(Math.floor(a/n)-Math.floor(b/n))<=1;
  const add=key=>{if(fin||drawn.has(key))return;
    if(model.has(key)){drawn.add(key);lines.append(line(key,'dg-seg'));if(drawn.size===model.size){fin=true;rub.setAttribute('visibility','hidden');api.cheer(null,700).then(()=>api.done(Math.floor(miss/2)));}else sfx.tick();}
    else{miss++;sfx.no();const l=line(key,'dg-bad');lines.append(l);setTimeout(()=>l.remove(),450);}};
  const step=d=>{if(d<0||d===at)return;if(at!==null&&adj(at,d))add(sk(at,d));at=d;};
  ws.addEventListener('pointerdown',e=>{e.preventDefault();if(fin)return;down=true;moved=false;try{ws.setPointerCapture(e.pointerId);}catch(_){}const d=near(pt(e),sp*.48);if(d>=0)step(d);});
  ws.addEventListener('pointermove',e=>{if(!down||fin)return;moved=true;const q=pt(e),d=near(q,sp*.36);if(d>=0)step(d);
    if(at!==null){const a=pos(at);rub.setAttribute('x1',a[0]);rub.setAttribute('y1',a[1]);rub.setAttribute('x2',q[0]);rub.setAttribute('y2',q[1]);rub.setAttribute('visibility','visible');}});
  const up=()=>{down=false;rub.setAttribute('visibility','hidden');if(moved)at=null;};ws.addEventListener('pointerup',up);ws.addEventListener('pointercancel',up);
  if(TEST)window.__solve=()=>{window.__solve=null;[...model].forEach(add);};
}

/* ================= きまり ================= */
function gamePattern(api){const m=[patSeries,patBox],f=m[(S.rot.pat||0)%m.length];S.rot.pat=(S.rot.pat||0)+1;save();return f(api);}
function tokRow(toks,hole){const n=toks.length,svg=s('svg',{viewBox:`0 0 ${n*24} 28`});
  toks.forEach((t,i)=>{const cx=12+i*24;
    if(i===hole)svg.append(s('rect',{x:cx-10,y:4,width:20,height:20,rx:3,fill:'#fff','stroke-width':1.4,'stroke-dasharray':'3 2',style:'stroke:var(--c)'}),s('text',{x:cx,y:14,dy:'.36em','text-anchor':'middle','font-size':13,style:'font-family:var(--f-kaku);fill:var(--c)'},'？'));
    else svg.append(shp(t.k,t.c,cx,14,9));});return svg;}
async function patSeries(api){const lv=api.lv,pats=[['AB'],['AAB','ABB'],['ABC'],['AABB','ABAC','ABCB'],['ABCD','AABC','ABBC'],['AABCD','ABCDC','ABBCD'],['AABBCD','ABCABD','ABACAD']].lv(lv);let miss=0;
  for(let q=0;q<3;q++){const pat=pick(pats),ks=shuffle([0,1,2,4,5,6]),cs=shuffle(TOK_COL),same=Math.random()<.35,sym={};
    [...new Set(pat)].forEach((ch,i)=>{sym[ch]={k:same?ks[0]:ks[i],c:cs[i]};});
    const len=Math.min(9,Math.max(6,pat.length*2+(lv>=4?2:1))),seq=[];for(let i=0;i<len;i++)seq.push(sym[pat[i%pat.length]]);
    const hole=lv>=4?pat.length+rnd(len-pat.length):len-1,right=seq[hole],ops=Object.values(sym);
    if(ops.length<3)ops.push({k:same?ks[0]:ks[4],c:cs[4]});
    api.prompt('？に はいるのは どれ？','はてなに入るのはどれ？');
    miss+=await cards(api,tokRow(seq,hole),shuffle(ops),right,o=>s('svg',{viewBox:'0 0 28 28'},shp(o.k,o.c,14,14,10)),ops.length);
    await api.cheer();}
  api.done(miss);
}
function boxRows(rows,e){const svg=s('svg',{viewBox:`0 0 200 ${rows.length*36}`});
  rows.forEach((r,i)=>{const y=18+i*36;
    const put=(n,x0,w)=>{const sp=Math.min(13,w/n);for(let j=0;j<n;j++)svg.append(emo(e,x0+w/2+(j-(n-1)/2)*sp,y,Math.min(12,sp*1.05)));};
    put(r[0],2,74);
    svg.append(s('path',{d:`M78 ${y}h5M117 ${y}h5`,class:'marr'}),s('rect',{x:84,y:y-13,width:32,height:26,rx:5,class:'mbox'}),s('text',{x:100,y,dy:'.36em','text-anchor':'middle','font-size':9,class:'mboxt'},'はこ'));
    if(r[1]==null)svg.append(s('text',{x:161,y,dy:'.36em','text-anchor':'middle','font-size':20,style:'font-family:var(--f-kaku);fill:var(--c)'},'？'));else put(r[1],124,74);});
  return svg;}
async function patBox(api){const rule=pick([[1],[1,2],[2,-1],[-1,-2,3],[3,-2,'x2'],[4,-2,'x2'],[4,-2,3,'x2']].lv(api.lv)),f=x=>rule==='x2'?x*2:x+rule,e=pick(['🍎','🍓','⭐','🍩','🐟']);let miss=0;
  const lo=typeof rule==='number'&&rule<0?1-rule:1,hi=rule==='x2'?4:Math.min(6,8-(rule>0?rule:0));
  const xs=shuffle(Array.from({length:hi-lo+1},(_,i)=>lo+i));
  await api.prompt('まほうの はこの きまりを みつけよう','魔法の箱の決まりを見つけよう',300);
  for(let q=0;q<2;q++){const x=xs[2+q],ans=f(x);
    stage.replaceChildren(h('div',{class:'qa'},h('div',{class:'qa-q card'},boxRows([[xs[0],f(xs[0])],[xs[1],f(xs[1])],[x,null]],e))));
    api.prompt('はこを とおると いくつに なる？','箱を通るといくつになる？');
    miss+=await ask(api,numChoices(ans,9),ans,null,'num');
    await api.cheer(`${ans}個。正解！`);}
  api.done(miss);
}

/* ================= くらべる ================= */
function gameCompare(api){const m=[cmpSeesaw,cmpWater,cmpLength,cmpOrder],f=m[(S.rot.cmp||0)%m.length];S.rot.cmp=(S.rot.cmp||0)+1;save();return f(api);}
function seesaw(l,r,tilt){const g=s('g');
  g.append(s('path',{d:'M50 31L42 47H58Z',fill:'#8C6E54'}),s('g',{transform:`rotate(${tilt*12} 50 31)`},s('rect',{x:8,y:28,width:84,height:5,rx:2.5,fill:'#23373B'}),emo(l,20,17,20),emo(r,80,17,20)));return g;}
async function cmpSeesaw(api){const lv=api.lv,F=['🍎','🍊','🍋','🍑','🍐','🍇','🥝'];let miss=0;
  for(let q=0;q<3;q++){const n=lv===1?2:lv<=3?3:lv<=5?4:5,it=shuffle(F).slice(0,n);let pairs=[];
    for(let i=0;i<n-1;i++)pairs.push([it[i],it[i+1]]);if(lv>=3)pairs=shuffle(pairs);
    const svg=s('svg',{viewBox:`0 0 100 ${pairs.length*52}`});
    pairs.forEach((p,i)=>{const g=Math.random()<.5?seesaw(p[1],p[0],1):seesaw(p[0],p[1],-1);g.setAttribute('transform',`translate(0 ${i*52})`);svg.append(g);});
    const second=lv>=5&&Math.random()<.4,light=!second&&lv>=3&&Math.random()<.5,right=second?it[1]:light?it[n-1]:it[0];
    api.prompt(second?'2ばんめに おもいのは どれ？':light?'いちばん かるいのは どれ？':n===2?'おもいのは どっち？':'いちばん おもいのは どれ？',
      second?'2番目に重いのはどれ？':light?'一番軽いのはどれ？':n===2?'重いのはどっち？':'一番重いのはどれ？');
    miss+=await cards(api,svg,shuffle(it),right,o=>h('span',{class:'big emo'},o),n);
    await api.cheer();}
  api.done(miss);
}
async function cmpLength(api){const lv=api.lv,n=lv<=1?3:lv<=3?4:5;let miss=0;
  for(let q=0;q<3;q++){const gap=lv<=2?14:lv<=4?8:lv<=5?5:3,base=20+rnd(15),lens=shuffle(Array.from({length:n},(_,i)=>base+i*gap)),short=lv>=2&&Math.random()<.5;
    const want=short?Math.min(...lens):Math.max(...lens),svg=s('svg',{viewBox:`0 0 100 ${n*18+6}`,class:'game'});
    api.prompt(short?'いちばん みじかいのは どれ？':'いちばん ながいのは どれ？',short?'一番短いのはどれ？':'一番長いのはどれ？');
    miss+=await new Promise(res=>{let mm=0,lock=false;lens.forEach((L,i)=>{const x=lv>=2?rnd(Math.max(1,96-L)):3,y=12+i*18;
        const g=s('g',{class:'bar-h'},s('rect',{x:0,y:y-9,width:100,height:18,fill:'transparent'}),s('rect',{x,y:y-4.5,width:L,height:9,rx:4.5,fill:TOK_COL[i%5]}));
        if(TEST&&L===want)g.dataset.r=1;
        g.addEventListener('pointerdown',()=>{if(lock)return;if(L===want){lock=true;g.classList.add('ok');res(mm);}else if(!g.classList.contains('wrong')){mm++;sfx.no();g.classList.add('wrong');}});svg.append(g);});
      stage.replaceChildren(h('div',{class:'qa'},h('div',{class:'qa-q card'},svg)));foot.replaceChildren();});
    await api.cheer();}
  api.done(miss);
}
async function cmpOrder(api){const lv=api.lv,n=lv<=2?3:lv<=4?4:5;let miss=0;
  for(let q=0;q<2;q++){const desc=lv>=3&&Math.random()<.5,e=pick(['🐻','🍎','⭐','🐟','🌳','🚗','🎈']),sizes=shuffle(Array.from({length:n},(_,i)=>i)),order=sizes.slice().sort((a,b)=>desc?b-a:a-b);
    api.prompt(desc?'おおきい じゅんに おしてね':'ちいさい じゅんに おしてね',desc?'大きい順に押してね':'小さい順に押してね');
    miss+=await new Promise(res=>{let mm=0,k=0;const row=h('div',{class:'orow'}),bs=[];
      const mark=()=>{if(TEST)bs.forEach((b,i)=>b.toggleAttribute('data-r',k<n&&sizes[i]===order[k]));};
      sizes.forEach(sz=>{const b=h('button',{class:'obtn',type:'button'},h('span',{class:'emo',style:`font-size:${Math.round((.42+sz*(.58/(n-1)))*100)}%`},e));bs.push(b);
        b.onclick=()=>{if(b.classList.contains('ok'))return;if(sz===order[k]){b.classList.add('ok');b.append(h('i',null,k+1));k++;mark();if(k===n)res(mm);else sfx.tick();}
          else{mm++;sfx.no();b.classList.remove('wob');void b.offsetWidth;b.classList.add('wob');}};row.append(b);});
      mark();stage.replaceChildren(row);foot.replaceChildren();});
    await api.cheer();}
  api.done(miss);
}

/* ================= なかま ================= */
const FAR=[['animal','vehicle'],['fruit','vehicle'],['food','animal'],['tool','animal'],['bug','food'],['veg','vehicle'],['bird','tool'],['sea','food']];
const NEAR=[['veg','fruit'],['bird','bug'],['sea','animal'],['food','fruit'],['bird','animal'],['veg','food'],['bug','sea']];
function gameGroup(api){const m=[grpOdd,grpCollect],f=m[(S.rot.grp||0)%m.length];S.rot.grp=(S.rot.grp||0)+1;save();return f(api);}
async function grpOdd(api){const lv=api.lv;let miss=0;
  for(let q=0;q<3;q++){const pr=shuffle(pick(lv<=2?FAR:NEAR)),X=VOC[pr[0]],Y=VOC[pr[1]],n=lv>=4?5:lv>=2?4:3;
    const y=pick(Y.w),ops=shuffle(shuffle(X.w).slice(0,n-1).concat([y]));
    api.prompt('なかまはずれは どれ？','仲間はずれはどれ？');
    miss+=await cards(api,null,ops,y,o=>pic(o,lv<=2),n===4?2:3);
    await api.cheer(`${sayOf(y)}は、${Y.s}。ほかは、${X.s}だね`,1500);}
  api.done(miss);
}
async function grpCollect(api){const lv=api.lv;let miss=0;
  for(let q=0;q<2;q++){const pr=shuffle(pick(lv<=2?FAR:NEAR)),X=VOC[pr[0]],Y=VOC[pr[1]],nx=lv>=3?4:3;
    const xs=shuffle(X.w).slice(0,nx),ops=shuffle(xs.concat(shuffle(Y.w).slice(0,nx)));
    api.prompt(`${X.n}を ぜんぶ えらぼう`,`${X.s}を全部選ぼう`);
    miss+=await new Promise(res=>{let mm=0,left=nx;
      const grid=h('div',{class:'qa-o',style:`--n:${ops.length>6?4:3}`},ops.map(o=>{const b=h('button',{class:'ocard',type:'button'},pic(o,lv<=2)),isX=xs.includes(o);
        if(TEST&&isX)b.dataset.r=1;
        b.onclick=()=>{if(b.classList.contains('right'))return;if(isX){b.classList.add('right');markSeen(o);b.removeAttribute('data-r');left--;if(!left)res(mm);else sfx.tick();}else{mm++;b.classList.add('wrong');b.disabled=true;sfx.no();}};return b;}));
      stage.replaceChildren(h('div',{class:'qa'},grid));foot.replaceChildren();});
    await api.cheer();}
  api.done(miss);
}

/* ================= ことば ================= */
const SMALL='ゃゅょぁぃぅぇぉ';
const beats=w=>[...w].filter(ch=>!SMALL.includes(ch)).length;
function gameWord(api){const m=[wordFirst,wordBuild,wordSound,wordShiri,wordOpp,wordBeats],f=m[(S.rot.word||0)%m.length];S.rot.word=(S.rot.word||0)+1;save();return f(api);}
async function wordFirst(api){const lv=api.lv;let miss=0;const heads=[...new Set(W.map(w=>w[1][0]))].filter(c=>c>='あ'&&c<='ん');
  for(const ch of shuffle(heads).slice(0,3)){const right=pick(W.filter(w=>w[1][0]===ch)),others=shuffle(W.filter(w=>w[1][0]!==ch)).slice(0,lv>=3?3:2);
    api.prompt(`「${ch}」で はじまるのは どれ？`,`${kata(ch)}で始まるのはどれ？`);
    miss+=await cards(api,null,shuffle([right].concat(others)),right,o=>pic(o,lv<=1),others.length===3?2:3);
    await api.cheer(sayOf(right));}
  api.done(miss);
}
async function wordShiri(api){const lv=api.lv;let miss=0;const heads=W.filter(w=>!/[んーゃゅょっ]$/.test(w[1]));
  for(let q=0;q<3;q++){let A,Bs=[],g=0;
    do{A=pick(heads);const L=A[1].slice(-1);Bs=W.filter(w=>w!==A&&w[1][0]===L&&!w[1].endsWith('ん'));}while(!Bs.length&&g++<300);
    if(!Bs.length)continue;
    const B=pick(Bs),L=A[1].slice(-1),others=shuffle(W.filter(w=>w[1][0]!==L&&w!==A)).slice(0,2);
    const qel=h('div',{class:'shq'},h('span',{class:'big emo'},A[0]),h('span',{class:'word'},A[1].slice(0,-1),h('b',null,L)),h('span',{class:'arr'},'→ ？'));
    api.prompt('しりとりで つづくのは どれ？',`${sayOf(A)}。しりとりで続くのはどれ？`);
    miss+=await cards(api,qel,shuffle([B].concat(others)),B,o=>pic(o,lv<=2),3);
    await api.cheer(`${sayOf(A)}、${sayOf(B)}`,1200);}
  api.done(miss);
}
async function wordBeats(api){const lv=api.lv;let miss=0;
  const pool=W.filter(w=>{const b=beats(w[1]);return b>=2&&b<=(lv<=1?4:6)&&(lv>=3||!/[ゃゅょっー]/.test(w[1]));});
  for(const w of shuffle(pool).slice(0,3)){const n=beats(w[1]);
    stage.replaceChildren(h('div',{class:'reveal'},h('div',{class:'pic emo'},w[0]),lv<=2?h('div',{class:'word'},w[1]):null));
    api.prompt('おとの かずは いくつ？',`${sayOf(w)}。音の数はいくつ？`);
    miss+=await ask(api,numChoices(n,5),n,null,'num');
    await api.cheer(`${sayOf(w)}。${n}つ`);}
  api.done(miss);
}

/* ================= にほんちず ================= */
function regionOrder(){const base=[1,3,4,5,2,0],hr=S.set.home?REGIONS.findIndex(r=>r.ids.includes(S.set.home)):-1;return hr<0?base:[hr].concat(base.filter(i=>i!==hr));}
function mapSVG(reg){const ids=reg.ids,svg=s('svg',{class:'game jmap'}),el={},off={};let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;
  ids.filter(i=>i!==47).forEach(i=>{const b=pbox(i);x0=Math.min(x0,b.x);y0=Math.min(y0,b.y);x1=Math.max(x1,b.x+b.w);y1=Math.max(y1,b.y+b.h);});
  const m=Math.max(x1-x0,y1-y0)*.07;x0-=m;y0-=m;x1+=m;y1+=m;const fs=Math.max(x1-x0,y1-y0)*.05;
  svg.setAttribute('viewBox',`${x0} ${y0} ${x1-x0} ${y1-y0}`);
  for(let pass=0;pass<2;pass++)for(let i=1;i<=47;i++){const inR=ids.includes(i);if(inR!==(pass===1))continue;if(i===47&&!inR)continue;
    const p=s('path',{d:PREFD[i].d,class:inR?'pf in':'pf'});
    if(i===47){const b=pbox(47),k=Math.min(.6,(x1-x0)*.3/b.w),tx=x0+m*.5-b.x*k,ty=y1-m*.5-(b.y+b.h)*k;off[47]=[tx,ty,k];p.setAttribute('transform',`translate(${tx} ${ty}) scale(${k})`);
      svg.append(s('rect',{x:x0+m*.2,y:y1-m*.8-b.h*k,width:b.w*k+m*.6,height:b.h*k+m*.6,class:'pinset'}));}
    if(inR){p.dataset.id=i;el[i]=p;}svg.append(p);}
  const labs=s('g');svg.append(labs);
  const cen=id=>{const c=PREFD[id].c,o=off[id]||[0,0,1];return[c[0]*o[2]+o[0],c[1]*o[2]+o[1]];};
  const M={svg,
    hi(id,on){el[id].classList.toggle('hi',on);},
    done(id){el[id].classList.remove('hi','bad','hint');el[id].classList.add('done');},
    label(id,temp){const c=cen(id),t=s('text',{x:c[0],y:c[1],dy:'.36em','text-anchor':'middle','font-size':fs,class:'plab'},PN[id].replace(/(けん|ふ|と)$/,''));
      labs.append(t);if(temp)setTimeout(()=>t.remove(),1300);return t;},
    clear(){labs.replaceChildren();},
    find(id){return new Promise(res=>{let mm=0;if(TEST)el[id].dataset.r=1;
      const h0=e=>{e.preventDefault();let t=e.target&&e.target.dataset&&e.target.dataset.id?+e.target.dataset.id:0;
        if(!t){let bd=46;for(const i of ids){const r=el[i].getBoundingClientRect(),d=Math.hypot(r.left+r.width/2-e.clientX,r.top+r.height/2-e.clientY);if(d<bd){bd=d;t=i;}}}
        if(!t)return;
        if(t===id){svg.removeEventListener('pointerdown',h0);el[id].removeAttribute('data-r');M.done(id);res(mm);}
        else{mm++;sfx.no();const p=el[t];p.classList.add('bad');setTimeout(()=>p.classList.remove('bad'),700);M.label(t,true);
          if(mm>=2){el[id].classList.remove('hint');void el[id].getBoundingClientRect();el[id].classList.add('hint');}}};
      svg.addEventListener('pointerdown',h0);});}};
  return M;}
async function gameMap(api){const lv=api.lv,ord=regionOrder(),ri=lv<=6?ord[lv-1]:ord[rnd(6)],reg=REGIONS[ri],key='m'+ri;let miss=0;
  const M=mapSVG(reg);stage.replaceChildren(M.svg);foot.replaceChildren();
  if(!(S.rot[key]>=2)||Math.random()<.3){
    await api.prompt(reg.n,`${reg.s}。よく見ててね`,400);
    for(const id of reg.ids){M.hi(id,true);const t=M.label(id);await Promise.all([api.say(PK[id],{rate:1.1}),api.wait(850)]);await api.wait(150);M.hi(id,false);t.remove();}
    S.rot[key]=(S.rot[key]||0)+1;save();}
  let qs=shuffle(reg.ids).slice(0,3);
  if(S.set.home&&reg.ids.includes(S.set.home)&&!qs.includes(S.set.home))qs[0]=S.set.home;
  for(const id of qs){
    if(lv>=2&&Math.random()<.4){M.hi(id,true);api.prompt('ここは どこ？','ここはどこ？');
      miss+=await ask(api,shuffle([id].concat(shuffle(reg.ids.filter(x=>x!==id)).slice(0,2))),id,o=>PN[o],'pname',true);
      foot.replaceChildren();M.done(id);M.label(id);}
    else{api.prompt(`${PN[id]}は どこ？`,`${PK[id]}はどこ？`);miss+=await M.find(id);M.label(id);}
    await api.cheer(PK[id]);}
  api.done(miss);
}

/* ================= こっき ================= */
async function gameFlag(api){const lv=api.lv,pool=FLAGS.slice(0,Math.min(FLAGS.length,6+(lv-1)*5));let miss=0;
  const teach=shuffle(lv===1?pool:pool.slice(-5).concat(shuffle(pool.slice(0,-5)).slice(0,1))).slice(0,5);
  const face=h('div',{class:'fc'});stage.replaceChildren(h('div',{class:'fcwrap'},face));foot.replaceChildren();
  await api.prompt('せかいの こっき','世界の国旗。よく見ててね',400);
  for(const f of teach){face.replaceChildren(h('div',{class:'fc-e emo'},f[0]),h('div',{class:'fc-n'},f[1]));await Promise.all([api.say(sayOf(f),{rate:1.1}),api.wait(950)]);await api.wait(200);}
  const qs=shuffle(teach).slice(0,3);
  for(let q=0;q<3;q++){const f=qs[q],others=shuffle(pool.filter(x=>x!==f));
    if(q%2===0){const ops=shuffle([f].concat(others.slice(0,lv>=3?3:2)));
      api.prompt(`${f[1]}の はたは どれ？`,`${sayOf(f)}の旗はどれ？`);
      miss+=await cards(api,null,ops,f,o=>h('span',{class:'big emo'},o[0]),ops.length===4?2:3);}
    else{stage.replaceChildren(h('div',{class:'fcwrap'},h('div',{class:'fc'},h('div',{class:'fc-e emo'},f[0]))));
      api.prompt('どこの くにの はた？','どこの国の旗？');
      miss+=await ask(api,shuffle([f].concat(others.slice(0,2))),f,o=>o[1],'pname',true);foot.replaceChildren();}
    await api.cheer(sayOf(f));}
  api.done(miss);
}

/* ================= きせつ・くらし ================= */
const LIFEQ=[
 ['あめの ひに つかうのは どれ？','雨の日に使うのはどれ？',['☂️','かさ'],[['🕶️','さんぐらす'],['🧤','てぶくろ'],['👒','ぼうし']]],
 ['ゆきの ひに つくるのは どれ？','雪の日に作るのはどれ？',['⛄','ゆきだるま'],[['🏖️','すなやま'],['🎐','ふうりん'],['🎆','はなび']]],
 ['あつい ひに たべたいのは どれ？','暑い日に食べたいのはどれ？',['🍧','かきごおり'],[['🍲','おなべ'],['🍠','やきいも'],['🍜','らーめん']]],
 ['さむい ひに つけるのは どれ？','寒い日につけるのはどれ？',['🧤','てぶくろ'],[['🕶️','さんぐらす'],['👒','むぎわらぼうし'],['🎐','ふうりん']]],
 ['よるの そらに みえるのは どれ？','夜の空に見えるのはどれ？',['🌙','つき'],[['☀️','たいよう'],['🌈','にじ'],['🌻','ひまわり']]],
 ['てを あらう ときに つかうのは どれ？','手を洗う時に使うのはどれ？',['🧼','せっけん'],[['✂️','はさみ'],['🔑','かぎ'],['🥄','すぷーん']]],
 ['かみを きる ときに つかうのは どれ？','紙を切る時に使うのはどれ？',['✂️','はさみ'],[['🥄','すぷーん'],['🔑','かぎ'],['🧹','ほうき']]],
 ['そうじの ときに つかうのは どれ？','掃除の時に使うのはどれ？',['🧹','ほうき'],[['✏️','えんぴつ'],['🥢','はし'],['👓','めがね']]],
 ['びょうきの ひとを はこぶ くるまは どれ？','病気の人を運ぶ車はどれ？',['🚑','きゅうきゅうしゃ'],[['🚒','しょうぼうしゃ'],['🚓','ぱとかー'],['🚌','ばす']]],
 ['かじを けす くるまは どれ？','火事を消す車はどれ？',['🚒','しょうぼうしゃ'],[['🚑','きゅうきゅうしゃ'],['🚕','たくしー'],['🚜','とらくたー']]],
 ['そらを とぶ のりものは どれ？','空を飛ぶ乗り物はどれ？',['✈️','ひこうき'],[['🚢','ふね'],['🚃','でんしゃ'],['🚲','じてんしゃ']]],
 ['うみを すすむ のりものは どれ？','海を進む乗り物はどれ？',['🚢','ふね'],[['🚗','くるま'],['🚁','へりこぷたー'],['🚂','きしゃ']]],
 ['たまごを うむのは どれ？','卵を産むのはどれ？',['🐔','にわとり'],[['🐶','いぬ'],['🐱','ねこ'],['🐮','うし']]],
 ['つちの なかで そだつ やさいは どれ？','土の中で育つ野菜はどれ？',['🥕','にんじん'],[['🍅','とまと'],['🍆','なす'],['🥒','きゅうり']]],
 ['きに なる くだものは どれ？','木になる果物はどれ？',['🍎','りんご'],[['🍓','いちご'],['🍉','すいか'],['🍈','めろん']]],
 ['ごはんを たべる ときに つかうのは どれ？','ご飯を食べる時に使うのはどれ？',['🥢','はし'],[['✏️','えんぴつ'],['🔨','かなづち'],['🧹','ほうき']]]
];
const NEXTQ=[[['はる','なつ','あき','ふゆ'],['春','夏','秋','冬']],[['げつようび','かようび','すいようび','もくようび','きんようび','どようび','にちようび'],['月曜日','火曜日','水曜日','木曜日','金曜日','土曜日','日曜日']],[['あさ','ひる','よる'],['朝','昼','夜']]];
async function gameSeason(api){const lv=api.lv,modes=lv>=3?['s','life','m','grow','next','home']:lv>=2?['s','life','grow','m','home']:['s','life','grow'],mode=modes[(S.rot.season||0)%modes.length];S.rot.season=(S.rot.season||0)+1;save();let miss=0;
  const showPic=(e,name)=>stage.replaceChildren(h('div',{class:'reveal'},h('div',{class:'pic emo'},e),h('div',{class:'word'},name)));
  if(mode==='grow')return seasonGrow(api);
  if(mode==='home')return seasonHome(api);
  if(mode==='s')for(const it of shuffle(SITEMS).slice(0,3)){showPic(it[0],it[1]);
    api.prompt('いつの きせつ かな？',`${it[3]||it[1]}。いつの季節かな？`);
    miss+=await ask(api,SEAS,SEAS[it[2]],o=>[h('span',{class:'emo'},o[0]),' '+o[1]],'seas');
    await api.cheer(`${it[3]||it[1]}は、${SEAS[it[2]][2]}`);}
  else if(mode==='m')for(const ev of shuffle(EVENTS).slice(0,3)){showPic(ev[0],ev[1]);
    api.prompt('なんがつ かな？',`${ev[3]||ev[1]}は、何月かな？`);
    miss+=await ask(api,numChoices(ev[2],10).sort((a,b)=>a-b),ev[2],o=>o+'がつ','seas');
    await api.cheer(`${ev[3]||ev[1]}は、${ev[2]}月`);}
  else if(mode==='next')for(let q=0;q<3;q++){const sq=NEXTQ[q%NEXTQ.length],n=sq[0].length,i=rnd(n),j=(i+1)%n;
    showPic(q%NEXTQ.length===0?SEAS[i][0]:q%NEXTQ.length===1?'📅':['🌅','☀️','🌙'][i],sq[0][i]);
    api.prompt(`${sq[0][i]}の つぎは どれ？`,`${sq[1][i]}の次はどれ？`);
    const others=shuffle(sq[0].filter((_,x)=>x!==i&&x!==j)).slice(0,2);
    miss+=await ask(api,shuffle([sq[0][j]].concat(others)),sq[0][j],null,'pname',n>4);foot.replaceChildren();
    await api.cheer(`${sq[1][i]}の次は、${sq[1][j]}`);}
  else for(const L of shuffle(LIFEQ).slice(0,3)){
    api.prompt(L[0],L[1]);
    miss+=await cards(api,null,shuffle([L[2]].concat(shuffle(L[3]).slice(0,lv>=2?3:2))),L[2],o=>pic(o,true),lv>=2?2:3);
    await api.cheer();}
  api.done(miss);
}

/* ================= すうじ：あわせて・のこり ================= */
async function numArith(api,sub){const max=[5,5,8,10].lv(api.lv);let miss=0;
  for(let q=0;q<3;q++){let a,b;if(sub){a=2+rnd(max-1);b=1+rnd(a-1);}else{a=1+rnd(max-1);b=1+rnd(Math.max(1,Math.min(max-a,4)));}
    const e=sub?pick(['🍎','🍓','🍊','🍩','🍙']):pick(COUNT_EMO),ans=sub?a-b:a+b,svg=s('svg',{viewBox:'0 0 200 70'});
    const put=(n,x0,w,fade)=>{const sp=Math.min(22,w/n);for(let j=0;j<n;j++){const x=x0+w/2+(j-(n-1)/2)*sp;svg.append(emo(e,x,35,Math.min(20,sp*.95),fade&&j>=n-fade?{opacity:.28}:null));
      if(fade&&j>=n-fade)svg.append(s('path',{d:`M${x-6} 27l12 16M${x+6} 27l-12 16`,stroke:'#E5484D','stroke-width':2.2,'stroke-linecap':'round'}));}};
    if(sub)put(a,4,192,b);else{put(a,2,90);put(b,108,90);svg.append(s('text',{x:100,y:35,dy:'.36em','text-anchor':'middle','font-size':16,style:'font-family:var(--f-kaku);fill:var(--c)'},'と'));}
    stage.replaceChildren(h('div',{class:'qa'},h('div',{class:'qa-q card'},svg)));
    api.prompt(sub?`${a}こ あって ${b}こ たべると のこりは いくつ？`:`${a}こと ${b}こ あわせて いくつ？`,sub?`${a}個あって、${b}個食べると、残りはいくつ？`:`${a}個と${b}個、合わせていくつ？`);
    miss+=await ask(api,numChoices(ans,max+2),ans,null,'num');
    await api.cheer(`${ans}個。正解！`);}
  api.done(miss);
}
const numAdd=api=>numArith(api,false),numSub=api=>numArith(api,true);
