/* ===== 第13版（2026-12）：やじるしめいろ・ひとふでがき・ならべパズル・シーソー・てんずけい・かさねる ===== */

/* --- やじるしめいろ：やじるしを ならべてから「すすめ！」。さきを よんで てじゅんを くみたてる（プログラミングの かんがえかた） --- */
const YJ_D={U:[0,-1,'↑'],R:[1,0,'→'],D:[0,1,'↓'],L:[-1,0,'←']};
function yjPath(n,rock,a,b){const key=(x,y)=>y*n+x,prev=new Map([[key(a[0],a[1]),null]]),q=[a];
  while(q.length){const [x,y]=q.shift();if(x===b[0]&&y===b[1])break;
    for(const k of shuffle(['U','R','D','L'])){const nx=x+YJ_D[k][0],ny=y+YJ_D[k][1];if(nx<0||ny<0||nx>=n||ny>=n||rock.has(key(nx,ny))||prev.has(key(nx,ny)))continue;prev.set(key(nx,ny),[x,y,k]);q.push([nx,ny]);}}
  if(!prev.has(key(b[0],b[1])))return null;const out=[];let c=b;for(;;){const p=prev.get(key(c[0],c[1]));if(!p)break;out.unshift(p[2]);c=[p[0],p[1]];}return out;}
function yjMake(lv){const [n,nr,star,lim,minL]=[[3,0,0,0,2],[3,1,0,0,3],[4,2,0,0,4],[4,3,0,0,4],[5,4,1,0,5],[5,6,1,0,6],[5,6,1,1,6],[6,9,1,1,8]].lv(lv);
  for(let t=0;t<400;t++){const cells=shuffle(Array.from({length:n*n},(_,i)=>[i%n,Math.floor(i/n)])),st=cells[0],go=cells[1],sr=star?cells[2]:null,rock=new Set(cells.slice(3,3+nr).map(c=>c[1]*n+c[0]));
    const p1=yjPath(n,rock,st,sr||go),p2=sr?yjPath(n,rock,sr,go):[];if(!p1||!p2)continue;const sol=p1.concat(p2);if(sol.length<minL||sol.length>12)continue;
    return{n,st,go,sr,rock,sol,lim:lim?sol.length:12};}
  return{n:3,st:[0,2],go:[2,0],sr:null,rock:new Set(),sol:['R','R','U','U'],lim:12};}
function yjPlay(api,P){return api.live(new Promise(res=>{const n=P.n;let prog=[],busy=false,fin=false,miss=0,fails=0,pos=P.st.slice(),got=false;
  const board=h('div',{class:'yj-board',style:`--n:${n}`}),cells=[];
  for(let i=0;i<n*n;i++){const x=i%n,y=Math.floor(i/n),c=h('div',{class:'yj-c'});
    if(P.rock.has(i))c.append(h('span',{class:'emo'},'🌳'));else if(x===P.go[0]&&y===P.go[1])c.append(h('span',{class:'emo'},'🍎'));else if(P.sr&&x===P.sr[0]&&y===P.sr[1])c.append(h('span',{class:'emo yj-star'},'⭐'));
    cells.push(c);board.append(c);}
  const me=h('div',{class:'yj-me tane',html:taneSVG('')});board.append(me);
  const place=()=>{me.style.left=pos[0]/n*100+'%';me.style.top=pos[1]/n*100+'%';};place();
  const strip=h('div',{class:'yj-prog'}),pad=h('div',{class:'yj-pad'}),info=h('p',{class:'yj-info'});
  const drawProg=cur=>{strip.replaceChildren(...Array.from({length:P.lim<12?P.lim:Math.max(prog.length+1,6)},(_,i)=>h('i',{class:(prog[i]?'on':'')+(i===cur?' cur':'')},prog[i]?YJ_D[prog[i]][2]:'')));
    info.textContent=P.lim<12?`やじるしは ${P.lim}こ まで`:'';goB.disabled=busy||!prog.length;};
  const add=k=>{if(busy||fin||prog.length>=P.lim)return;prog.push(k);sfx.tick();drawProg(-1);};
  const goB=h('button',{class:'btn solid yj-go',type:'button',onclick:()=>run()},'すすめ！');
  pad.append(...['L','U','D','R'].map(k=>h('button',{class:'yj-k',type:'button','aria-label':YJ_D[k][2],onclick:()=>add(k)},YJ_D[k][2])),
    h('button',{class:'yj-k del',type:'button',onclick:()=>{if(busy||fin)return;prog.pop();drawProg(-1);}},'けす'),goB);
  async function run(){if(busy||fin||!prog.length)return;busy=true;drawProg(-1);let ok=true;
    for(let i=0;i<prog.length;i++){drawProg(i);const d=YJ_D[prog[i]],nx=pos[0]+d[0],ny=pos[1]+d[1];
      if(nx<0||ny<0||nx>=n||ny>=n||P.rock.has(ny*n+nx)){ok=false;me.classList.remove('wob');void me.offsetWidth;me.classList.add('wob');sfx.no();await api.wait(450);break;}
      pos=[nx,ny];place();sfx.tick();await api.wait(330);
      if(P.sr&&nx===P.sr[0]&&ny===P.sr[1]&&!got){got=true;const st=board.querySelector('.yj-star');if(st)st.style.visibility='hidden';sfx.ok();}}
    const goal=pos[0]===P.go[0]&&pos[1]===P.go[1];
    if(ok&&goal&&(!P.sr||got)){fin=true;me.innerHTML=taneSVG('joy');res(miss);return;}
    miss++;fails++;api.say(!ok?'ぶつかっちゃった。もういちど かんがえよう':goal?'ほしを とってから ゴールだよ':'ゴールに とどかなかったね。もういちど かんがえよう');
    await api.wait(650);pos=P.st.slice();got=false;const st=board.querySelector('.yj-star');if(st)st.style.visibility='';place();busy=false;
    if(fails>=2){let c=P.st.slice();for(const k of P.sol){c=[c[0]+YJ_D[k][0],c[1]+YJ_D[k][1]];cells[c[1]*n+c[0]].classList.add('hint');}}
    drawProg(-1);}
  stage.replaceChildren(h('div',{class:'yj'},board,h('div',{class:'yj-side'},info,strip,pad)));foot.replaceChildren();drawProg(-1);
  if(TEST)window.__solve=()=>{if(busy||fin)return;prog=P.sol.slice();drawProg(-1);run();};}));}
async function gameYajirushi(api){const lv=api.lv;let miss=0;
  for(let q=0;q<2;q++){const P=yjMake(lv);
    api.prompt(P.sr?'⭐を とってから 🍎へ。やじるしを ならべて「すすめ！」':'🍎まで いけるように やじるしを ならべて「すすめ！」',P.sr?'星を取ってから、りんごまで行こう。矢印を並べて、すすめ、を押してね':'りんごまで行けるように、矢印を並べて、すすめ、を押してね');
    miss+=await yjPlay(api,P);await api.cheer(pick(['ゴール！ よく かんがえたね','ぴったり ついたね！','さきまで よめたね']));}
  api.done(miss);}

/* --- ひとふでがき：ぜんぶの ますを 1かいずつ とおる --- */
function hfMake(lv){const [w,hh,L]=[[3,3,5],[3,3,7],[4,3,9],[4,4,12],[4,4,15],[5,5,18],[5,5,21],[5,5,24]].lv(lv),N=w*hh;
  const nb=i=>{const x=i%w,y=Math.floor(i/w),o=[];if(x>0)o.push(i-1);if(x<w-1)o.push(i+1);if(y>0)o.push(i-w);if(y<hh-1)o.push(i+w);return o;};
  for(let t=0;t<60;t++){const path=[rnd(N)],seen=new Set(path);let budget=3000;const tight=L/N>.75;
    const go=()=>{if(path.length>=L)return true;if(--budget<0)return false;const c=path[path.length-1];let o=shuffle(nb(c).filter(i=>!seen.has(i)));
      if(tight)o=o.map(i=>[i,nb(i).filter(j=>!seen.has(j)).length]).sort((a,b)=>a[1]-b[1]).map(x=>x[0]);
      for(const k of o){path.push(k);seen.add(k);if(go())return true;path.pop();seen.delete(k);}return false;};
    if(go())return{w,h:hh,path,nb};}
  const path=[];for(let y=0;y<hh;y++)for(let x=0;x<w;x++)path.push(y*w+(y%2?w-1-x:x));return{w,h:hh,path:path.slice(0,L),nb};}
function hfPlay(api,P){return api.live(new Promise(res=>{const {w,h:hh}=P,act=new Set(P.path),start=P.path[0];let path=[start],miss=0,dead=0,fin=false,down=false;
  const cx=i=>i%w*100+50,cy=i=>Math.floor(i/w)*100+50;
  const svg=s('svg',{viewBox:`0 0 ${w*100} ${hh*100}`,class:'hf-svg',style:`--ar:${w}/${hh}`}),gC=s('g'),line=s('polyline',{fill:'none',class:'hf-line','stroke-width':40,'stroke-linecap':'round','stroke-linejoin':'round'}),gH=s('g'),head=s('g');
  const rects={};for(const i of act){const r=s('rect',{x:i%w*100+5,y:Math.floor(i/w)*100+5,width:90,height:90,rx:16,class:'hf-c'});rects[i]=r;gC.append(r);}
  svg.append(gC,line,gH,head);
  const draw=()=>{for(const i of act)rects[i].classList.toggle('on',path.includes(i));line.setAttribute('points',path.map(i=>cx(i)+','+cy(i)).join(' '));
    const hd=path[path.length-1];head.replaceChildren(s('circle',{cx:cx(hd),cy:cy(hd),r:34,class:'hf-head'}),emo('🐞',cx(hd),cy(hd),44));left.textContent=`あと ${act.size-path.length}ます`;};
  const left=h('p',{class:'yj-info'});
  const free=i=>P.nb(i).filter(j=>act.has(j)&&!path.includes(j));
  const check=()=>{if(path.length===act.size){fin=true;res(miss);return;}
    if(!free(path[path.length-1]).length){dead++;if(dead<=2)miss++;sfx.no();api.say(dead>=2?'すうじの じゅんばんに すすんで みよう':'いきどまり。とおった ますを タッチすると、もどれるよ');
      if(dead>=2&&!gH.childNodes.length)P.path.slice(0,Math.ceil(P.path.length/2)).forEach((i,k)=>gH.append(s('text',{x:cx(i),y:cy(i)-26,class:'hf-num','text-anchor':'middle'},String(k+1))));}};
  const at=ev=>{const r=svg.getBoundingClientRect(),x=Math.floor((ev.clientX-r.left)/r.width*w),y=Math.floor((ev.clientY-r.top)/r.height*hh);return x<0||y<0||x>=w||y>=hh?-1:y*w+x;};
  const touch=(i,tap)=>{if(fin||i<0||!act.has(i))return;const hd=path[path.length-1],k=path.indexOf(i);
    if(k>=0){if(i===hd)return;if(tap||k===path.length-2){path=path.slice(0,k+1);sfx.tick();draw();}return;}
    if(P.nb(hd).includes(i)){path.push(i);sfx.tick();draw();check();}};
  svg.addEventListener('pointerdown',ev=>{ev.preventDefault();down=true;try{svg.setPointerCapture(ev.pointerId);}catch(e){}touch(at(ev),true);});
  svg.addEventListener('pointermove',ev=>{if(down)touch(at(ev),false);});
  ['pointerup','pointercancel'].forEach(t=>svg.addEventListener(t,()=>{down=false;}));
  stage.replaceChildren(h('div',{class:'hf'},svg,left));
  foot.replaceChildren(h('button',{class:'btn ghost',type:'button',onclick:()=>{if(fin)return;path=[start];draw();}},'さいしょから'));draw();
  if(TEST)window.__solve=()=>{if(fin)return;path=P.path.slice();draw();check();};}));}
async function gameHitofude(api){const lv=api.lv;let miss=0;
  for(let q=0;q<(lv<=3?3:2);q++){const P=hfMake(lv);
    api.prompt('🐞から ゆびで なぞって、ぜんぶの ますを 1かいずつ とおろう','てんとう虫から、指でなぞって、全部のますを、1回ずつ通ろう');
    miss+=await hfPlay(api,P);await api.cheer(pick(['ぜんぶ とおれたね！','ひとふでで かけたね','みちを よく かんがえたね']));}
  api.done(miss);}

/* --- ならべパズル：たて・よこ（上の段は ふとい しかくの 中も）に おなじ えが 1つずつ --- */
const NB_SETS=[['🍎','🍌','🍇','🍓'],['🐶','🐱','🐰','🐻'],['🚗','🚌','🚃','🚀'],['⭐','🌙','🌈','☁️'],['🌷','🌻','🍀','🍄']];
function nbMake(lv){const [n,box,empt]=[[3,0,2],[3,0,4],[4,0,5],[4,1,6],[4,1,8],[4,1,10]].lv(lv);
  for(let t=0;t<300;t++){let g;
    if(n===3){const base=[[0,1,2],[1,2,0],[2,0,1]],rp=shuffle([0,1,2]),cp=shuffle([0,1,2]),sp=shuffle([0,1,2]);g=rp.map(r=>cp.map(c=>sp[base[r][c]]));}
    else{const base=[[0,1,2,3],[2,3,0,1],[1,0,3,2],[3,2,1,0]],band=()=>shuffle([0,1]).flatMap(b=>shuffle([0,1]).map(i=>b*2+i)),rows=band(),cols=band(),sp=shuffle([0,1,2,3]);g=rows.map(r=>cols.map(c=>sp[base[r][c]]));}
    const hole=new Set(shuffle(Array.from({length:n*n},(_,i)=>i)).slice(0,empt)),order=[],all=new Set(hole);
    const cand=i=>{const r=Math.floor(i/n),c=i%n,used=new Set();for(let k=0;k<n;k++){if(!hole.has(r*n+k))used.add(g[r][k]);if(!hole.has(k*n+c))used.add(g[k][c]);}
      if(box){const br=r-r%2,bc=c-c%2;for(let y=br;y<br+2;y++)for(let x=bc;x<bc+2;x++)if(!hole.has(y*n+x))used.add(g[y][x]);}return n-used.size;};
    let ok=true;while(hole.size){const one=shuffle([...hole]).find(i=>cand(i)===1);if(one==null){ok=false;break;}order.push(one);hole.delete(one);}
    if(ok)return{n,box,g,order,holes:all};}
  return{n:3,box:0,g:[[0,1,2],[1,2,0],[2,0,1]],order:[4],holes:new Set([4])};}
function nbPlay(api,P){return api.live(new Promise(res=>{const {n,g}=P,set=pick(NB_SETS).slice(0,n);let k=0,miss=0,wrongHere=0;const filled=new Set();
  const board=h('div',{class:'nb-board'+(P.box?' box':''),style:`--n:${n}`}),cells=[];
  for(let i=0;i<n*n;i++){const c=h('div',{class:'nb-c'});if(P.box&&((Math.floor(i/n)>>1)+(i%n>>1))%2)c.classList.add('alt');cells.push(c);board.append(c);}
  const tray=h('div',{class:'nb-tray'}),btns=set.map((e,v)=>{const b=h('button',{class:'nb-b',type:'button'},h('span',{class:'emo'},e));
    b.onclick=()=>{if(k>=P.order.length)return;const i=P.order[k],r=Math.floor(i/n),c=i%n;
      if(v===g[r][c]){filled.add(i);k++;wrongHere=0;sfx.tick();draw();if(k>=P.order.length)api.later(()=>res(miss),350);}
      else{if(!wrongHere)miss++;wrongHere++;sfx.no();b.classList.remove('wob');void b.offsetWidth;b.classList.add('wob');
        cells.forEach((x,j)=>x.classList.toggle('look',j!==i&&(Math.floor(j/n)===r||j%n===c||(P.box&&Math.floor(j/n)>>1===r>>1&&j%n>>1===c>>1))));
        api.say(P.box?'たて、よこ、太い四角の中に、もう ある絵は 入らないよ':'たてと よこを みてみよう。もう ある絵は 入らないよ');}};
    return b;});
  tray.append(...btns);
  function draw(){const cur=P.order[k];cells.forEach((c,i)=>{const r=Math.floor(i/n),x=i%n,open=P.holes.has(i)&&!filled.has(i);c.classList.remove('look');c.classList.toggle('cur',i===cur);c.classList.toggle('put',filled.has(i));
      c.replaceChildren(open?(i===cur?h('span',{class:'nb-q'},'？'):''):h('span',{class:'emo'},set[g[r][x]]));});
    if(TEST)btns.forEach((b,v)=>{delete b.dataset.r;if(cur!=null&&v===g[Math.floor(cur/n)][cur%n])b.dataset.r=1;});}
  stage.replaceChildren(h('div',{class:'nb'},board,tray));foot.replaceChildren();draw();}));}
async function gameNarabe(api){const lv=api.lv;let miss=0;
  for(let q=0;q<[2,2,2,1,1,1].lv(lv);q++){const P=nbMake(lv);
    api.prompt(P.box?'たて・よこ・ふとい しかくに、おなじ えは 1つずつ。？は どれ？':'たて・よこに、おなじ えは 1つずつ。？に はいるのは どれ？',P.box?'たて、よこ、太い四角の中に、同じ絵は1つずつ。はてなに入るのは、どれ？':'たてにも、よこにも、同じ絵は1つずつ。はてなに入るのは、どれ？');
    miss+=await nbPlay(api,P);await api.cheer(pick(['ぜんぶ ならんだね！','たてと よこを よく みたね','ぴったり！']));}
  api.done(miss);}

/* --- シーソー：かたむきから おもさを くらべる／つりあいから かずを かんがえる --- */
const SS_IT=[['🍎','りんご'],['🍊','みかん'],['🍋','れもん'],['🍑','もも'],['🍐','なし'],['🥝','きうい'],['🍅','とまと'],['🥔','じゃがいも']];
function ssSVG(rows){const H=128,svg=s('svg',{viewBox:`0 0 300 ${rows.length*H}`,class:'ss-svg'});
  rows.forEach(([L,R,tilt],k)=>{const y0=k*H,a=tilt*9,g=s('g',{transform:`rotate(${-a} 150 ${y0+86})`});
    g.append(s('rect',{x:22,y:y0+81,width:256,height:10,rx:5,fill:'#B9793F'}));
    const put=(arr,cx)=>{const z=arr.length>2?34:arr.length>1?42:54,st=z*.86;arr.forEach((e,i)=>g.append(emo(e,cx+(i-(arr.length-1)/2)*st,y0+81-z*.5,z)));};
    put(L,72);put(R,228);
    svg.append(s('path',{d:`M150 ${y0+88}l-20 34h40z`,fill:'#6B7F80'}),g);
    if(k)svg.append(s('line',{x1:10,x2:290,y1:y0+1,y2:y0+1,stroke:'#D7DDCF','stroke-width':2,'stroke-dasharray':'6 6'}));});
  return svg;}
async function gameSeesaw(api){const lv=api.lv;let miss=0;
  for(let q=0;q<3;q++){
    if(lv<=6){const n=[2,2,3,3,4,4].lv(lv),it=shuffle(SS_IT).slice(0,n);/* it[0] が いちばん おもい */
      let rows=[];for(let i=0;i<n-1;i++){const fl=rnd(2);rows.push(fl?[[it[i+1][0]],[it[i][0]],-1]:[[it[i][0]],[it[i+1][0]],1]);}
      if(lv>=4)rows=shuffle(rows);
      const mode=lv===1?0:lv===3?0:lv===6?rnd(3):rnd(2),r=mode===0?it[0]:mode===1?it[n-1]:it[1];
      api.prompt(n===2?(mode===0?'おもいのは どっち？':'かるいのは どっち？'):mode===0?'いちばん おもいのは どれ？':mode===1?'いちばん かるいのは どれ？':'2ばんめに おもいのは どれ？',
        n===2?(mode===0?'重いのは、どっち？':'軽いのは、どっち？'):mode===0?'いちばん重いのは、どれ？':mode===1?'いちばん軽いのは、どれ？':'2番目に重いのは、どれ？');
      miss+=await cards(api,ssSVG(rows),shuffle(it),r,o=>pic(o,false),n);
      await api.cheer(`${r[1]}だね。${n===2?'さがった ほうが おもいよ':'シーソーを よく みたね'}`);}
    else{const it=shuffle(SS_IT).slice(0,3),a=2+rnd(2),b=2+rnd(2);let rows,ans,qt,qs;
      if(lv===7){const m=a===2?2+rnd(2):2;rows=[[[it[0][0]],Array(a).fill(it[1][0]),0]];ans=a*m;qt=`${it[0][1]} ${m}こと つりあう ${it[1][1]}は なんこ？`;qs=`${it[0][1]}、${m}こと釣り合う、${it[1][1]}は、何個？`;}
      else{rows=[[[it[0][0]],Array(a).fill(it[1][0]),0],[[it[1][0]],Array(b).fill(it[2][0]),0]];ans=a*b;qt=`${it[0][1]} 1こと つりあう ${it[2][1]}は なんこ？`;qs=`${it[0][1]}、1個と釣り合う、${it[2][1]}は、何個？`;}
      const ops=[...new Set([ans,ans-1,ans+1,ans+2,Math.max(1,ans-2)])].filter(x=>x>0).slice(0,4).sort((x,y)=>x-y);
      api.prompt(qt,qs);miss+=await cards(api,ssSVG(rows),ops,ans,oT,ops.length);await api.cheer(`${ans}こ だね`);}
  }
  api.done(miss);}

/* --- てんずけい：おてほんと おなじ せんを、てんと てんを つないで かく --- */
function tzMake(lv){const [n,L,diag]=[[3,3,0],[3,5,0],[4,6,0],[4,7,1],[4,9,1],[5,10,1],[5,13,1]].lv(lv),key=(a,b)=>a<b?a+'-'+b:b+'-'+a;
  for(let t=0;t<300;t++){let c=rnd(n*n);const segs=new Set(),ds=diag?[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]]:[[1,0],[-1,0],[0,1],[0,-1]];let dg=0;
    for(let k=0;k<L*8&&segs.size<L;k++){const x=c%n,y=Math.floor(c/n),o=shuffle(ds).map(([dx,dy])=>[x+dx,y+dy,dx&&dy]).filter(([a,b])=>a>=0&&b>=0&&a<n&&b<n).map(([a,b,d])=>[b*n+a,d]).filter(([d])=>!segs.has(key(c,d)));
      if(!o.length)break;segs.add(key(c,o[0][0]));if(o[0][1])dg++;c=o[0][0];}
    if(segs.size===L&&(!diag||dg>=2))return{n,segs,key};}
  return{n:3,segs:new Set(['0-1','1-4','4-7']),key};}
function tzSVG(n,cls){const svg=s('svg',{viewBox:`0 0 ${n*100} ${n*100}`,class:'tz-svg '+cls}),gL=s('g'),gD=s('g');
  for(let i=0;i<n*n;i++)gD.append(s('circle',{cx:i%n*100+50,cy:Math.floor(i/n)*100+50,r:9,class:'tz-dot'}));svg.append(gL,gD);return{svg,gL,gD};}
const tzLine=(n,k,cls)=>{const [a,b]=k.split('-').map(Number);return s('line',{x1:a%n*100+50,y1:Math.floor(a/n)*100+50,x2:b%n*100+50,y2:Math.floor(b/n)*100+50,class:cls,'stroke-linecap':'round'});};
function tzPlay(api,P){return api.live(new Promise(res=>{const {n,segs,key}=P,drawn=new Set();let sel=-1,miss=0,wrong=0,fin=false,down=false;
  const M=tzSVG(n,'model'),D=tzSVG(n,'draw'),gHint=s('g');D.svg.insertBefore(gHint,D.gL);
  for(const k of segs)M.gL.append(tzLine(n,k,'tz-l'));
  const dots=[...D.gD.childNodes],mark=()=>dots.forEach((d,i)=>d.classList.toggle('sel',i===sel));
  const adj=(a,b)=>Math.abs(a%n-b%n)<=1&&Math.abs(Math.floor(a/n)-Math.floor(b/n))<=1&&a!==b;
  const tryLine=(a,b)=>{const k=key(a,b);if(drawn.has(k))return;
    if(segs.has(k)){drawn.add(k);D.gL.append(tzLine(n,k,'tz-l'));sfx.tick();if(drawn.size===segs.size){fin=true;sel=-1;mark();res(miss);}}
    else{wrong++;if(wrong<=3)miss++;sfx.no();const l=tzLine(n,k,'tz-l bad');D.gL.append(l);setTimeout(()=>l.remove(),450);
      if(wrong===3){for(const g of segs)gHint.append(tzLine(n,g,'tz-l hint'));api.say('うすい せんを なぞって みよう');}}};
  const at=ev=>{const r=D.svg.getBoundingClientRect(),fx=(ev.clientX-r.left)/r.width*n,fy=(ev.clientY-r.top)/r.height*n,x=Math.floor(fx),y=Math.floor(fy);
    if(x<0||y<0||x>=n||y>=n)return -1;return Math.hypot(fx-x-.5,fy-y-.5)<.34?y*n+x:-1;};
  const hit=d=>{if(fin||d<0||d===sel)return;if(sel>=0&&adj(sel,d))tryLine(sel,d);sel=fin?-1:d;mark();};
  D.svg.addEventListener('pointerdown',ev=>{ev.preventDefault();down=true;try{D.svg.setPointerCapture(ev.pointerId);}catch(e){}hit(at(ev));});
  D.svg.addEventListener('pointermove',ev=>{if(down)hit(at(ev));});
  ['pointerup','pointercancel'].forEach(t=>D.svg.addEventListener(t,()=>{down=false;}));
  stage.replaceChildren(h('div',{class:'tz'},h('div',{class:'tz-m'},h('small',null,'おてほん'),M.svg),h('div',{class:'tz-d'},h('small',null,'ここに かく'),D.svg)));foot.replaceChildren();
  if(TEST)window.__solve=()=>{if(fin)return;for(const k of segs)if(!drawn.has(k)){const [a,b]=k.split('-').map(Number);tryLine(a,b);}};}));}
async function gameTenzu(api){const lv=api.lv;let miss=0;
  for(let q=0;q<2;q++){const P=tzMake(lv);
    api.prompt('おてほんと おなじに なるように、てんと てんを ゆびで つなごう','お手本と同じになるように、点と点を、指でつなごう');
    miss+=await tzPlay(api,P);await api.cheer(pick(['おてほんと おなじだね！','ていねいに かけたね','よく みて かけたね']));}
  api.done(miss);}

/* --- かさねる：2まいの えを かさねると どうなる（上の段は ぱたんと おって かさねる） --- */
function ksSVG(n,marks,cls){const svg=s('svg',{viewBox:`0 0 ${n*100} ${n*100}`,class:'ks-svg '+(cls||'')});
  svg.append(s('rect',{x:3,y:3,width:n*100-6,height:n*100-6,rx:14,class:'ks-bg'}));
  for(let i=1;i<n;i++)svg.append(s('line',{x1:i*100,x2:i*100,y1:6,y2:n*100-6,class:'ks-g'}),s('line',{y1:i*100,y2:i*100,x1:6,x2:n*100-6,class:'ks-g'}));
  for(const [i,col] of marks)svg.append(s('circle',{cx:i%n*100+50,cy:Math.floor(i/n)*100+50,r:33,fill:col}));return svg;}
function ksMake(lv){const [n,ka,kb,fold,no]=[[2,1,1,0,3],[3,2,2,0,3],[3,3,3,0,4],[3,2,2,1,3],[4,4,4,0,4],[4,3,3,1,4]].lv(lv),N=n*n;
  for(let t=0;t<200;t++){const all=shuffle(Array.from({length:N},(_,i)=>i)),A=all.slice(0,ka),ov=lv>=3&&!fold&&rnd(2)?1:0,B=shuffle(all.slice(ka-ov)).slice(0,kb);
    const flip=i=>Math.floor(i/n)*n+(n-1-i%n),Be=fold?B.map(flip):B,K=a=>[...new Set(a)].sort((x,y)=>x-y),ans=K(A.concat(Be)),ak=ans.join(',');
    const outs=new Map();const add=a=>{a=K(a);const k=a.join(',');if(k!==ak&&a.length&&!outs.has(k))outs.set(k,a);};
    if(fold)add(A.concat(B));
    for(let k=0;k<40&&outs.size<no-1;k++){const m=rnd(3),emp=shuffle(Array.from({length:N},(_,i)=>i).filter(i=>!ans.includes(i)));
      if(m===0&&emp.length){const c=ans.slice();c[rnd(c.length)]=emp[0];add(c);}else if(m===1&&ans.length>1){const c=ans.slice();c.splice(rnd(c.length),1);add(c);}else if(emp.length)add(ans.concat(emp[0]));}
    if(outs.size<no-1)continue;const right={cells:ans},ops=shuffle([right].concat([...outs.values()].slice(0,no-1).map(c=>({cells:c}))));
    return{n,A,B,fold,right,ops,no};}
  return null;}
async function gameKasane(api){const lv=api.lv;let miss=0;
  for(let q=0;q<3;q++){const P=ksMake(lv);if(!P)break;
    const qn=h('div',{class:'ks-q'},ksSVG(P.n,P.A.map(i=>[i,'#3B93CF'])),h('span',{class:'ks-sign'},P.fold?'↩':'＋'),ksSVG(P.n,P.B.map(i=>[i,'#EE7A3B'])));
    api.prompt(P.fold?'みぎの えを ぱたんと うらがえして かさねると？':'2まいを そのまま かさねると どうなる？',P.fold?'右の絵を、ぱたんと裏返して、左に重ねると、どうなる？':'2枚を、そのまま重ねると、どうなる？');
    miss+=await cards(api,qn,P.ops,P.right,o=>ksSVG(P.n,o.cells.map(i=>[i,'#23373B']),'opt'),P.no===4?2:3);
    await api.cheer(pick(['かさねると こう なるね','あたまの なかで かさねられたね','よく みて いたね']));}
  api.done(miss);}
