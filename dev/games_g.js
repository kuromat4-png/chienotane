/* ===== v7: ばんの あそび（すごろく・リバーシ・ミニしょうぎ・いしとり） ===== */
const bgWrap=(top,board,bottom)=>{stage.replaceChildren(h('div',{class:'bg'},top,board,bottom||null));foot.replaceChildren();};
const bgInfo=t=>h('div',{class:'bg-info'},t);
function childPick(api,setup){return api.live(new Promise(res=>{setup(res);}));}
/* --- すごろく：数字のならんだ一本道。サイコロの数だけ「かぞえて」とまるますを自分でタッチ --- */
async function gameSugoroku(api){const lv=api.lv,[N,DM,DN]=[[20,3,1],[30,6,1],[50,6,1],[100,6,2]].lv(lv),cols=10,rows=Math.ceil(N/cols);let me=0,cpu=0,miss=0,turn=0;
  const cells=[],grid=h('div',{class:'sg',style:`--c:${cols}`});for(let i=1;i<=N;i++){const c=h('button',{class:'sg-c',type:'button'},h('span',{class:'sg-n'},i));cells.push(c);grid.append(c);}
  const goal=h('div',{class:'bg-info'},`${N}に さきに ついたら かち（🐰が きみ・🐻が くまさん）`),info=bgInfo(''),dieBox=h('div',{class:'sg-die'});
  const draw=()=>{cells.forEach((c,i)=>{const n=i+1;c.classList.remove('me','cpu','hint','tgt');delete c.dataset.r;c.querySelectorAll('.tk').forEach(x=>x.remove());if(me===n)c.append(h('span',{class:'tk emo'},'🐰'));if(cpu===n)c.append(h('span',{class:'tk emo',style:me===n?'margin-left:14px':''},'🐻'));});};
  bgWrap(h('div',null,goal,info),h('div',{class:'sg-wrap'},grid),dieBox);draw();
  const roll=()=>Array.from({length:DN},()=>1+rnd(DM));
  while(me<N&&cpu<N&&turn<80){turn++;
    info.textContent='きみの ばん。サイコロを ふろう';const db=h('button',{class:'btn solid',type:'button'},'🎲 サイコロを ふる');if(TEST)db.dataset.r=1;dieBox.replaceChildren(db);
    api.say('サイコロを ふってね');await childPick(api,r=>{db.onclick=()=>{delete db.dataset.r;r();};});
    const d=roll(),sum=d.reduce((a,b)=>a+b,0),tgt=Math.min(N,me+sum);dieBox.replaceChildren(h('div',{class:'sg-face'},d.map(x=>h('span',null,'⚀⚁⚂⚃⚄⚅'[x-1]||x))),h('b',null,` ${sum}`));
    info.textContent=`${sum} すすむと どこ？ ${me?me+'から ':''}かぞえて、とまる ますを タッチ`;await api.say(`${sum}。${me?me+'から':'はじめから'}、${sum}つ すすむと、どこかな？`);
    let wrong=0;cells[tgt-1].dataset.r=1;
    await childPick(api,r=>{cells.forEach((c,i)=>{c.onclick=async()=>{const n=i+1;if(n===tgt){cells.forEach(x=>x.onclick=null);r();return;}
      wrong++;miss+=wrong===1?1:0;if(wrong>=2){for(let k=me+1;k<=tgt;k++)cells[k-1].classList.add('hint');api.say(`${me+1}から ${tgt}まで、いっしょに かぞえよう`);}else api.say(`おしい。${me?me+'の となりから':'1から'}、ひとつずつ かぞえてみよう`);};});});
    sfx.ok();me=tgt;draw();cells[me-1].classList.add('me');await api.say(`${me}！`);if(me>=N)break;
    info.textContent='くまさんの ばん';await api.wait(500);const cd=roll(),cs=Math.max(1,cd.reduce((a,b)=>a+b,0)-(lv<=2?1:0));dieBox.replaceChildren(h('span',null,'🐻 '),h('b',null,`${cs}`));
    cpu=Math.min(N,cpu+cs);draw();cells[cpu-1].classList.add('cpu');await api.say(`くまさんは ${cs}。${cpu}に すすんだよ`);await api.wait(300);}
  const win=me>=N;await api.say(win?'ゴール！ きみの かち！':'くまさんの かち。つぎは かてるよ');api.done(win?miss>1?1:0:4);}
/* --- リバーシ（6×6） --- */
const RV_W=[[50,-15,5,5,-15,50],[-15,-20,1,1,-20,-15],[5,1,1,1,1,5],[5,1,1,1,1,5],[-15,-20,1,1,-20,-15],[50,-15,5,5,-15,50]];
function rvFlips(b,r,c,p){if(b[r][c])return [];const out=[];for(const[dr,dc]of[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]]){const line=[];let y=r+dr,x=c+dc;while(y>=0&&y<6&&x>=0&&x<6&&b[y][x]===-p){line.push([y,x]);y+=dr;x+=dc;}if(line.length&&y>=0&&y<6&&x>=0&&x<6&&b[y][x]===p)out.push(...line);}return out;}
const rvMoves=(b,p)=>{const m=[];for(let r=0;r<6;r++)for(let c=0;c<6;c++){const f=rvFlips(b,r,c,p);if(f.length)m.push([r,c,f]);}return m;};
const rvPlay=(b,[r,c,f],p)=>{const n=b.map(x=>x.slice());n[r][c]=p;f.forEach(([y,x])=>n[y][x]=p);return n;};
const rvEval=(b,p)=>{let s=0;for(let r=0;r<6;r++)for(let c=0;c<6;c++)s+=b[r][c]*RV_W[r][c];return s*p;};
function rvAB(b,p,d,a,be){const ms=rvMoves(b,p);if(!d||(!ms.length&&!rvMoves(b,-p).length))return rvEval(b,p);if(!ms.length)return -rvAB(b,-p,d-1,-be,-a);for(const m of ms){a=Math.max(a,-rvAB(rvPlay(b,m,p),-p,d-1,-be,-a));if(a>=be)break;}return a;}
function rvAI(b,lv){const ms=rvMoves(b,-1);if(lv===1)return pick(ms);if(lv===2)return ms.reduce((x,y)=>y[2].length>x[2].length?y:x);
  if(lv===3)return ms.reduce((x,y)=>RV_W[y[0]][y[1]]+y[2].length>RV_W[x[0]][x[1]]+x[2].length?y:x);let best=null,bv=-1e9;for(const m of shuffle(ms)){const v=-rvAB(rvPlay(b,m,-1),1,2,-1e9,1e9);if(v>bv){bv=v;best=m;}}return best;}
async function gameReversi(api){const lv=api.lv;let b=Array.from({length:6},()=>Array(6).fill(0));b[2][2]=b[3][3]=-1;b[2][3]=b[3][2]=1;
  const cells=[],grid=h('div',{class:'rv'});for(let r=0;r<6;r++)for(let c=0;c<6;c++){const e=h('button',{class:'rv-c',type:'button'});cells.push(e);grid.append(e);}
  const info=bgInfo(''),score=h('div',{class:'bg-score'});bgWrap(h('div',null,h('div',{class:'bg-info'},'くろ（きみ）で しろを はさむと、ひっくりかえるよ'),info),grid,score);
  const draw=(hint,last)=>{let k=0,w=0;cells.forEach((e,i)=>{const r=i/6|0,c=i%6,v=b[r][c];e.replaceChildren(v?h('span',{class:'rv-s '+(v>0?'k':'w')}):hint&&hint.some(m=>m[0]===r&&m[1]===c)?h('span',{class:'rv-dot'}):'');e.classList.toggle('last',!!last&&last[0]===r&&last[1]===c);if(v>0)k++;if(v<0)w++;});score.textContent=`⚫ ${k}　⚪ ${w}`;return[k,w];};
  let guard=0;while(guard++<80){const my=rvMoves(b,1),op=rvMoves(b,-1);if(!my.length&&!op.length)break;
    if(my.length){info.textContent='きみの ばん';draw(lv<=3?my:null);api.say(guard===1?'くろの いしを おいてね。しろを はさむと ひっくりかえるよ':'きみの ばん');
      const m=await childPick(api,r=>{cells.forEach((e,i)=>{e.onclick=()=>{const mm=my.find(x=>x[0]===(i/6|0)&&x[1]===i%6);if(mm){cells.forEach(x=>x.onclick=null);r(mm);}else api.say('そこには おけないよ。しろを はさめる ところを さがそう');};});if(TEST)window.__solve=()=>{window.__solve=null;cells.forEach(x=>x.onclick=null);r(pick(my));};});
      b=rvPlay(b,m,1);sfx.ok();draw(null,m);await api.wait(450);}
    else{info.textContent='おける ところが ないので パス';await api.say('おける ところが ないね。パス');}
    const op2=rvMoves(b,-1);if(op2.length){info.textContent='しろの ばん…';await api.wait(500);const m=rvAI(b,lv);b=rvPlay(b,m,-1);draw(null,m);await api.wait(400);}}
  const [k,w]=draw();const res=k>w?0:k===w?1:4;await api.say(k>w?`くろ ${k}、しろ ${w}。きみの かち！`:k===w?'ひきわけ！':`くろ ${k}、しろ ${w}。しろの かち。つぎは かどを ねらってみよう`);api.done(res);}
/* --- ミニしょうぎ（3×4）：王・飛・角・歩（と）。とった こまは つかえる。王を とるか、王が むこうの はしに ぶじに つけば かち --- */
const SG_Y={K:'おう',R:'ひしゃ',B:'かく',P:'ふ',T:'と'};
const SG_MV={K:[[-1,-1],[-1,0],[-1,1],[0,-1],[0,1],[1,-1],[1,0],[1,1]],R:[[-1,0],[1,0],[0,-1],[0,1]],B:[[-1,-1],[-1,1],[1,-1],[1,1]],P:[[-1,0]],T:[[-1,-1],[-1,0],[-1,1],[0,-1],[0,1],[1,0]]},SG_NM={K:'王',R:'飛',B:'角',P:'歩',T:'と'},SG_V={K:1000,R:5,B:5,P:1,T:6};
const sgInit=()=>({b:[[{t:'B',o:-1},{t:'K',o:-1},{t:'R',o:-1}],[null,{t:'P',o:-1},null],[null,{t:'P',o:1},null],[{t:'B',o:1},{t:'K',o:1},{t:'R',o:1}]].map(r=>r.map(x=>x&&{...x})),hand:{1:[],'-1':[]}});
function sgMoves(st,p){const out=[];for(let r=0;r<4;r++)for(let c=0;c<3;c++){const x=st.b[r][c];if(!x||x.o!==p)continue;for(const[dr,dc]of SG_MV[x.t]){const y=r+dr*p,z=c+dc*p;if(y<0||y>3||z<0||z>2)continue;const t=st.b[y][z];if(t&&t.o===p)continue;out.push({f:[r,c],to:[y,z]});}}
  const hd=[...new Set(st.hand[p])];for(const t of hd)for(let r=0;r<4;r++)for(let c=0;c<3;c++)if(!st.b[r][c]&&!(t==='P'&&r===(p>0?0:3)))out.push({d:t,to:[r,c]});return out;}
function sgPlay(st,m,p){const b=st.b.map(r=>r.map(x=>x&&{...x})),hand={1:st.hand[1].slice(),'-1':st.hand[-1].slice()};let cap=null;
  if(m.d){b[m.to[0]][m.to[1]]={t:m.d,o:p};hand[p].splice(hand[p].indexOf(m.d),1);}
  else{const x=b[m.f[0]][m.f[1]];b[m.f[0]][m.f[1]]=null;cap=b[m.to[0]][m.to[1]];if(cap)hand[p].push(cap.t==='T'?'P':cap.t);if(x.t==='P'&&m.to[0]===(p>0?0:3))x.t='T';b[m.to[0]][m.to[1]]=x;}
  return{b,hand,cap:cap&&cap.t};}
const sgKing=(st,p)=>{for(let r=0;r<4;r++)for(let c=0;c<3;c++){const x=st.b[r][c];if(x&&x.t==='K'&&x.o===p)return[r,c];}return null;};
const sgAttacked=(st,sq,by)=>sgMoves(st,by).some(m=>!m.d&&m.to[0]===sq[0]&&m.to[1]===sq[1]);
function sgWinner(st,justMoved){for(const p of[1,-1])if(!sgKing(st,p))return -p;const k=sgKing(st,justMoved);if(k&&k[0]===(justMoved>0?0:3)&&!sgAttacked(st,k,-justMoved))return justMoved;return 0;}
function sgEval(st,p){let s=0;for(let r=0;r<4;r++)for(let c=0;c<3;c++){const x=st.b[r][c];if(x)s+=x.o*(SG_V[x.t]+(x.t==='K'?(x.o>0?3-r:r)*0.3:0));}for(const q of[1,-1])st.hand[q].forEach(t=>s+=q*SG_V[t]*0.9);return s*p;}
function sgAB(st,p,d,a,be){const w=sgWinner(st,-p);if(w)return w===p?9999+d:-9999-d;if(!d)return sgEval(st,p);for(const m of sgMoves(st,p)){a=Math.max(a,-sgAB(sgPlay(st,m,p),-p,d-1,-be,-a));if(a>=be)break;}return a;}
function sgAI(st,lv){const ms=shuffle(sgMoves(st,-1)),dep=[1,2,3,4].lv(lv);if(lv===1&&rnd(3)===0)return pick(ms);let best=ms[0],bv=-1e9;for(const m of ms){const v=-sgAB(sgPlay(st,m,-1),1,dep-1,-1e9,1e9)+Math.random()*.1;if(v>bv){bv=v;best=m;}}return best;}
function sgPiece(x){const e=h('span',{class:'sg-p'+(x.o<0?' op':'')+(x.t==='T'?' pro':'')},h('b',null,x.o<0&&x.t==='K'?'玉':SG_NM[x.t]));SG_MV[x.t].forEach(([dr,dc])=>e.append(h('i',{style:`left:${50+dc*38}%;top:${50+dr*38}%`})));return e;}
async function gameShogi(api){const lv=api.lv;let st=sgInit(),sel=null,turn=0;
  const cells=[],grid=h('div',{class:'sh'});for(let i=0;i<12;i++){const e=h('button',{class:'sh-c',type:'button'});cells.push(e);grid.append(e);}
  const opHand=h('div',{class:'sh-hand op'}),myHand=h('div',{class:'sh-hand'}),info=bgInfo('');
  bgWrap(h('div',null,h('div',{class:'bg-info'},'王を とるか、王が むこうの はしまで ぶじに いけたら かち。てんの ほうに うごけるよ'),info,opHand),grid,myHand);
  const draw=(moves)=>{cells.forEach((e,i)=>{const r=i/3|0,c=i%3,x=st.b[r][c];e.replaceChildren(x?sgPiece(x):'');e.classList.remove('last');e.classList.toggle('sel',!!sel&&!sel.d&&sel.f[0]===r&&sel.f[1]===c);e.classList.toggle('can',!!moves&&moves.some(m=>m.to[0]===r&&m.to[1]===c));});
    const hb=(p,box)=>box.replaceChildren(h('span',{class:'lbl'},p>0?'きみの もちごま':'あいての もちごま'),...st.hand[p].map((t,j)=>{const b=h('button',{class:'sh-h'+(sel&&sel.d===t&&sel.j===j&&p>0?' sel':''),type:'button'},sgPiece({t,o:p}));if(p>0)b.onclick=()=>pickHand(t,j);return b;}));hb(1,myHand);hb(-1,opHand);};
  let resolveMove=null,legal=[];
  const pickHand=(t,j)=>{if(!resolveMove)return;sel={d:t,j};draw(legal.filter(m=>m.d===t));};
  let res=0;
  while(turn++<60){legal=sgMoves(st,1);sel=null;info.textContent='きみの ばん：うごかす こまを タッチ';draw();if(turn===1)api.say('うごかす こまを えらんでね。てんの ほうに うごけるよ');
    const m=await childPick(api,r=>{resolveMove=r;cells.forEach((e,i)=>{e.onclick=()=>{const rr=i/3|0,cc=i%3,x=st.b[rr][cc];
      if(sel){const mm=legal.find(m=>(sel.d?m.d===sel.d:m.f&&m.f[0]===sel.f[0]&&m.f[1]===sel.f[1])&&m.to[0]===rr&&m.to[1]===cc);if(mm){resolveMove=null;r(mm);return;}}
      if(x&&x.o===1){sel={f:[rr,cc]};draw(legal.filter(m=>m.f&&m.f[0]===rr&&m.f[1]===cc));}else if(sel){api.say('そこには いけないよ');}};});
      if(TEST)window.__solve=()=>{window.__solve=null;resolveMove=null;r(pick(legal));};});
    const before=st;st=sgPlay(st,m,1);sel=null;draw();sfx.ok();if(st.cap)await api.say(`${SG_Y[st.cap]}を とった！`);let w=sgWinner(st,1);if(w){res=w;break;}
    info.textContent='あいての ばん…';await api.wait(600);const cm=sgAI(st,lv);st=sgPlay(st,cm,-1);draw();if(cm.to)cells[cm.to[0]*3+cm.to[1]].classList.add('last');if(st.cap)await api.say(`あ、${SG_Y[st.cap]}を とられた`);w=sgWinner(st,-1);if(w){res=w;break;}await api.wait(250);}
  await api.say(res>0?'きみの かち！ すごい！':res<0?'あいての かち。つぎは おうを まもりながら せめてみよう':'ここまで。いい しょうぶだったね');api.done(res>0?0:res<0?4:1);}
/* --- いしとり（囲碁の入口）：さきに あいての いしを 1つでも とったら かち --- */
function goGroup(b,n,y,x){const col=b[y][x],seen=new Set([y*n+x]),st=[[y,x]],libs=new Set();while(st.length){const[cy,cx]=st.pop();for(const[dy,dx]of[[1,0],[-1,0],[0,1],[0,-1]]){const ny=cy+dy,nx=cx+dx;if(ny<0||nx<0||ny>=n||nx>=n)continue;const v=b[ny][nx];if(!v)libs.add(ny*n+nx);else if(v===col&&!seen.has(ny*n+nx)){seen.add(ny*n+nx);st.push([ny,nx]);}}}return{stones:[...seen],libs:[...libs]};}
function goTry(b,n,y,x,p){if(b[y][x])return null;const nb=b.map(r=>r.slice());nb[y][x]=p;let cap=0;for(const[dy,dx]of[[1,0],[-1,0],[0,1],[0,-1]]){const ny=y+dy,nx=x+dx;if(ny<0||nx<0||ny>=n||nx>=n||nb[ny][nx]!==-p)continue;const g=goGroup(nb,n,ny,nx);if(!g.libs.length){cap+=g.stones.length;g.stones.forEach(k=>nb[k/n|0][k%n]=0);}}
  if(!cap&&!goGroup(nb,n,y,x).libs.length)return null;return{b:nb,cap};}
function goAI(b,n,lv){const mv=[];for(let y=0;y<n;y++)for(let x=0;x<n;x++){const t=goTry(b,n,y,x,-1);if(t)mv.push([y,x,t]);}if(!mv.length)return null;
  const capm=mv.filter(m=>m[2].cap);if(capm.length&&lv>=2)return capm[0];if(lv===1&&rnd(2))return pick(mv);
  const score=m=>{const nb=m[2].b;let s=Math.random();const my=goGroup(nb,n,m[0],m[1]).libs.length;if(my===1)s-=50;s+=my*2;
    for(let y=0;y<n;y++)for(let x=0;x<n;x++)if(nb[y][x]===1){const g=goGroup(nb,n,y,x);if(g.libs.length===1)s+=lv>=3?30:10;}
    for(let y=0;y<n;y++)for(let x=0;x<n;x++)if(b[y][x]===-1){const g0=goGroup(b,n,y,x).libs.length;if(g0===1&&goGroup(nb,n,y,x).libs.length>1)s+=40;}
    return s;};return mv.reduce((a,c)=>score(c)>score(a)?c:a);}
async function gameIshitori(api){const lv=api.lv,n=[5,7,7,9].lv(lv);let b=Array.from({length:n},()=>Array(n).fill(0)),guard=0,res=0;
  const pad=n<=5?13:n<=7?10:8,u=(100-2*pad)/(n-1),svg=s('svg',{viewBox:'0 0 100 100',class:'go'}),info=bgInfo('');
  bgWrap(h('div',null,h('div',{class:'bg-info'},'さきに あいての いしを 1つでも とったら かち。まわりを ぜんぶ かこむと とれるよ'),info),h('div',{class:'go-wrap'},svg));
  const draw=(last)=>{svg.replaceChildren(s('rect',{x:0,y:0,width:100,height:100,rx:3,fill:'#E8C27A'}));for(let i=0;i<n;i++){svg.append(s('line',{x1:pad,y1:pad+i*u,x2:100-pad,y2:pad+i*u,stroke:'#5b4320','stroke-width':.4}),s('line',{x1:pad+i*u,y1:pad,x2:pad+i*u,y2:100-pad,stroke:'#5b4320','stroke-width':.4}));}
    for(let y=0;y<n;y++)for(let x=0;x<n;x++){const v=b[y][x];if(v){const atari=lv<=2&&goGroup(b,n,y,x).libs.length===1;svg.append(s('circle',{cx:pad+x*u,cy:pad+y*u,r:u*.45,fill:v>0?'#222':'#fafafa',stroke:atari?'#E5484D':'#333','stroke-width':atari?1.4:.4}));if(last&&last[0]===y&&last[1]===x)svg.append(s('circle',{cx:pad+x*u,cy:pad+y*u,r:u*.12,fill:v>0?'#fff':'#222'}));}}
    for(let y=0;y<n;y++)for(let x=0;x<n;x++){const r=s('rect',{x:pad+x*u-u/2,y:pad+y*u-u/2,width:u,height:u,fill:'transparent',class:'go-hit'});r.dataset.y=y;r.dataset.x=x;svg.append(r);}};
  draw();
  while(guard++<n*n){let any=false;for(let y=0;y<n&&!any;y++)for(let x=0;x<n&&!any;x++)if(goTry(b,n,y,x,1))any=true;if(!any)break;info.textContent='きみの ばん（くろ）';if(guard===1)api.say(lv<=2?'くろの いしを おいてね。あかい わの いしは、あと 1つで とれるよ':'くろの いしを おいてね');
    const mv=await childPick(api,r=>{svg.onclick=e=>{const t=e.target.closest('.go-hit');if(!t)return;const y=+t.dataset.y,x=+t.dataset.x,tr=goTry(b,n,y,x,1);if(!tr){api.say(b[y][x]?'そこには もう いしが あるよ':'そこに おくと すぐ とられちゃうよ');return;}svg.onclick=null;r([y,x,tr]);};
      if(TEST)window.__solve=()=>{const opts=[];for(let y=0;y<n;y++)for(let x=0;x<n;x++){const t=goTry(b,n,y,x,1);if(t)opts.push([y,x,t]);}window.__solve=null;svg.onclick=null;r(pick(opts));};});
    b=mv[2].b;sfx.ok();draw([mv[0],mv[1]]);if(mv[2].cap){res=1;break;}
    info.textContent='しろの ばん…';await api.wait(550);const am=goAI(b,n,lv);if(!am){res=0;break;}b=am[2].b;draw([am[0],am[1]]);if(am[2].cap){res=-1;break;}await api.wait(200);}
  await api.say(res>0?'とった！ きみの かち！':res<0?'とられちゃった。しろの かち。あかい わの いしに きを つけよう':'おしまい');api.done(res>0?0:res<0?4:1);}
