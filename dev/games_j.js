/* ===== 第14版（2026-12）：りけいの あそび（かずのせん・はかる・グラフ・わける・じっけん・はぐるま） ===== */
const numOps=(ans,extra)=>{const st=[ans];for(const c of (extra||[]).concat([ans+1,ans-1,ans+2,ans-2,ans+3]))if(st.length<4&&c>=0&&!st.includes(c))st.push(c);return st.sort((a,b)=>a-b);};

/* --- かずのせん：かずが せんの どこに あるか（かずの おおきさの かんかく） --- */
const KZ=[[10,1,'all',.5,1],[10,1,[0,5,10],.5,1],[10,1,[0,10],.5,1],[20,1,[0,10,20],.5,1],[20,5,[0,10,20],1.2,1],[100,10,[0,50,100],5,10],[100,10,[0,50,100],5,1],[100,50,[0,100],8,1]];
function kzSVG(c,at){const [max,tick,labels]=c,X=v=>70+v/max*860,svg=s('svg',{viewBox:'0 0 1000 270',class:'kz-svg'});
  svg.append(s('line',{x1:70,x2:930,y1:170,y2:170,class:'kz-l'}));
  for(let v=0;v<=max;v+=tick){const lab=labels==='all'||labels.includes(v);svg.append(s('line',{x1:X(v),x2:X(v),y1:170-(lab?30:17),y2:170+(lab?30:17),class:'kz-l'}));
    if(lab)svg.append(s('text',{x:X(v),y:245,class:'kz-t','text-anchor':'middle'},String(v)));}
  const gM=s('g',{class:'kz-m'});gM.append(s('path',{d:'M0 0l-16-26h32z',class:'kz-p'}),emo('🐸',0,-66,84));svg.append(gM);
  const set=v=>{gM.style.display=v==null?'none':'';if(v!=null)gM.setAttribute('transform',`translate(${X(v)} 150)`);};set(at);return{svg,X,set,max};}
function kzPlace(api,c,target){return api.live(new Promise(res=>{const [max,,,tol]=c,K=kzSVG(c,null);let miss=0,wrong=0,fin=false;const msg=h('p',{class:'yj-info kz-msg'});
  const ring=s('circle',{cx:K.X(target),cy:170,r:26,class:'kz-ring'});ring.style.display='none';K.svg.append(ring);
  const tap=v=>{if(fin)return;v=Math.max(0,Math.min(max,v));
    if(Math.abs(v-target)<=tol){fin=true;K.set(target);msg.textContent='';sfx.tick();api.later(()=>res(miss),350);return;}
    K.set(v);wrong++;if(miss<2)miss++;sfx.no();msg.textContent=v<target?'もっと みぎだよ →':'← もっと ひだりだよ';api.say(v<target?'もっと、みぎだよ':'もっと、ひだりだよ');if(wrong>=2)ring.style.display='';};
  K.svg.addEventListener('pointerdown',ev=>{ev.preventDefault();const r=K.svg.getBoundingClientRect();tap(((ev.clientX-r.left)/r.width*1000-70)/860*max);});
  stage.replaceChildren(h('div',{class:'kz'},h('div',{class:'kz-n'},String(target)),K.svg,msg));foot.replaceChildren();
  if(TEST)window.__solve=()=>tap(target);}));}
async function gameKazusen(api){const lv=api.lv,c=KZ.lv(lv),[max,,,tol,stp]=c;let miss=0,used=[];
  for(let q=0;q<4;q++){let t;for(let k=0;k<30;k++){t=stp*R2(1,Math.floor(max/stp)-1);if(!used.includes(t))break;}used.push(t);
    if(lv>=2&&q%2){api.prompt('🐸は いくつの ところに いる？','かえるは、いくつのところにいる？');const d=max>20?(stp===10?10:rnd(2)?5:10):1;
      miss+=await cards(api,kzSVG(c,t).svg,nearNums(t,d,max-d,4,d).sort((a,b)=>a-b),t,oT,4);await api.cheer(`${t}だね`);}
    else{api.prompt(`${t}は どこ？ せんの うえを タッチ`,`${t}は、どこかな？線の上をタッチしてね`);miss+=await kzPlace(api,c,t);await api.cheer(pick([`ぴったり ${t}！`,'かずの ばしょが わかったね','よく かんがえたね']));}}
  api.done(miss);}

/* --- はかる：つみき なんこぶん → ものさしで なんセンチ --- */
const HK_OBJ=[['✏️','えんぴつ','#F2B84B'],['🥕','にんじん','#EE7A3B'],['🥒','きゅうり','#4FA36A'],['🖍️','クレヨン','#E2587A'],['🥖','パン','#C98A4B'],['🐛','いもむし','#7BC47F'],['🚃','でんしゃ','#3B93CF'],['🍆','なす','#7C62C4']];
function hkSVG(rows,ruler){const U=ruler?52:58,W=Math.max(...rows.map(r=>r.max||r.to))*U+70,RH=ruler?170:150,svg=s('svg',{viewBox:`0 0 ${W} ${rows.length*RH}`,class:'hk-svg'});
  rows.forEach((r,k)=>{const y=k*RH,x0=35;
    svg.append(emo(r.o[0],x0+r.from*U-2,y+32,36,{'text-anchor':'start'}),s('text',{x:x0+r.from*U+44,y:y+42,class:'hk-nm'},r.o[1]));
    svg.append(s('rect',{x:x0+r.from*U,y:y+56,width:(r.to-r.from)*U,height:30,rx:15,fill:r.o[2]}));
    if(ruler){svg.append(s('rect',{x:x0-18,y:y+94,width:r.max*U+36,height:58,rx:8,class:'hk-r'}));
      for(let i=0;i<=r.max;i++)svg.append(s('line',{x1:x0+i*U,x2:x0+i*U,y1:y+94,y2:y+114,class:'hk-tk'}),s('text',{x:x0+i*U,y:y+142,class:'hk-tn','text-anchor':'middle'},String(i)));}
    else for(let i=r.from;i<r.to;i++)svg.append(s('rect',{x:x0+i*U+3,y:y+94,width:U-6,height:U-6,rx:9,class:'hk-b'}));});
  return svg;}
async function gameHakaru(api){const lv=api.lv;let miss=0;
  for(let q=0;q<3;q++){const ob=shuffle(HK_OBJ);let rows,ans,qt,qs,ex=[],ruler=lv>=4;
    if(lv<=2){ans=lv===1?R2(2,5):R2(4,8);rows=[{o:ob[0],from:0,to:ans}];qt=`${ob[0][1]}は つみき なんこぶん？`;qs=`${ob[0][1]}は、積み木、何個分？`;}
    else if(lv===3){const a=R2(3,7),b=R2(1,a-1);ans=a-b;rows=[{o:ob[0],from:0,to:a},{o:ob[1],from:0,to:b}];qt=`${ob[0][1]}は ${ob[1][1]}より つみき なんこぶん ながい？`;qs=`${ob[0][1]}は、${ob[1][1]}より、積み木、何個分、長い？`;ex=[a,b];}
    else if(lv===4){ans=R2(2,10);rows=[{o:ob[0],from:0,to:ans,max:Math.min(12,ans+2)}];qt=`${ob[0][1]}の ながさは なんセンチ？`;qs=`${ob[0][1]}の長さは、何センチ？`;}
    else if(lv===5){const a=R2(1,3);ans=R2(2,7);rows=[{o:ob[0],from:a,to:a+ans,max:a+ans+1}];qt=`${ob[0][1]}の ながさは なんセンチ？（はじまりに ちゅうい）`;qs=`${ob[0][1]}の長さは、何センチ？はじまりの目盛りに、注意してね`;ex=[a+ans,a];}
    else{const a=R2(4,8),b=R2(1,a-2),f=rnd(2)?R2(1,2):0;ans=a-b;rows=[{o:ob[0],from:f,to:f+a,max:10},{o:ob[1],from:0,to:b,max:10}];qt=`${ob[0][1]}は ${ob[1][1]}より なんセンチ ながい？`;qs=`${ob[0][1]}は、${ob[1][1]}より、何センチ長い？`;ex=[a,b,f+a];}
    api.prompt(qt,qs);miss+=await cards(api,hkSVG(rows,ruler),numOps(ans,ex),ans,oT,4);
    await api.cheer(lv===5?`${ans}センチ。めもりの かずを かぞえたね`:`${ans}${ruler?'センチ':'こぶん'} だね`);}
  api.done(miss);}

/* --- グラフ：えグラフ・ぼうグラフを よむ（データを くらべる） --- */
const GR_SETS=[[['🍎','りんご'],['🍌','ばなな'],['🍓','いちご'],['🍊','みかん']],[['🐶','いぬ'],['🐱','ねこ'],['🐰','うさぎ'],['🐦','とり']],[['🚗','くるま'],['🚌','バス'],['🚲','じてんしゃ'],['🚃','でんしゃ']],[['☀️','はれ'],['☁️','くもり'],['☔','あめ'],['⛄','ゆき']]];
const GR_COL=['#E2587A','#F2B84B','#4FA36A','#3B93CF'];
function grSVG(cats,vals,bar){const n=cats.length,top=bar?10:Math.max(...vals),cw=bar?92:86,ch=bar?30:62,x0=bar?64:20,H=top*ch+20,svg=s('svg',{viewBox:`0 0 ${x0+n*cw+16} ${H+78}`,class:'gr-svg'});
  if(bar)for(let v=0;v<=10;v++)svg.append(s('line',{x1:x0-6,x2:x0+n*cw,y1:H-v*ch,y2:H-v*ch,class:v%5?'gr-g':'gr-g big'}),s('text',{x:x0-14,y:H-v*ch+9,class:'gr-n','text-anchor':'end'},String(v)));
  cats.forEach((c,i)=>{const cx=x0+i*cw+cw/2;
    if(bar)svg.append(s('rect',{x:cx-26,y:H-vals[i]*ch,width:52,height:vals[i]*ch,rx:5,fill:GR_COL[i]}));
    else for(let k=0;k<vals[i];k++)svg.append(emo(c[0],cx,H-k*ch-ch/2,48));
    svg.append(emo(c[0],cx,H+40,bar?46:38));if(!bar)svg.append(s('circle',{cx,cy:H+40,r:30,class:'gr-c'}));});
  svg.append(s('line',{x1:x0-6,x2:x0+n*cw,y1:H,y2:H,class:'gr-base'}));return svg;}
async function gameGraph(api){const lv=api.lv;let miss=0;
  for(let q=0;q<3;q++){const n=[2,3,3,4,3,4].lv(lv),cats=shuffle(pick(GR_SETS)).slice(0,n),bar=lv>=5,vals=shuffle(bar?[1,2,3,4,5,6,7,8,9,10]:[1,2,3,4,5,6]).slice(0,n),g=grSVG(cats,vals,bar);
    if(lv<=2){const most=lv===1||rnd(2),t=most?Math.max(...vals):Math.min(...vals),r=cats[vals.indexOf(t)];
      api.prompt(n===2?'おおいのは どっち？':most?'いちばん おおいのは どれ？':'いちばん すくないのは どれ？',n===2?'多いのは、どっち？':most?'いちばん多いのは、どれ？':'いちばん少ないのは、どれ？');
      miss+=await cards(api,g,cats,r,o=>pic(o,true),n);await api.cheer(`${r[1]}だね。たかさを くらべたね`);}
    else{const i=rnd(n);let j=rnd(n);if(j===i)j=(i+1)%n;let ans,qt,qs,ex=[];
      if(lv===3||lv===5){ans=vals[i];qt=`${cats[i][0]} ${cats[i][1]}は いくつ？`;qs=`${cats[i][1]}は、いくつ？`;}
      else if(lv===4||rnd(2)){const a=vals[i]>vals[j]?i:j,b=a===i?j:i;ans=vals[a]-vals[b];qt=`${cats[a][0]}は ${cats[b][0]}より いくつ おおい？`;qs=`${cats[a][1]}は、${cats[b][1]}より、いくつ多い？`;ex=[vals[a],vals[b]];}
      else{ans=vals[i]+vals[j];qt=`${cats[i][0]}と ${cats[j][0]}を あわせると いくつ？`;qs=`${cats[i][1]}と、${cats[j][1]}を合わせると、いくつ？`;ex=[vals[i],vals[j]];}
      api.prompt(qt,qs);miss+=await cards(api,g,numOps(ans,ex),ans,oT,4);await api.cheer(`${ans}だね。グラフが よめたね`);}}
  api.done(miss);}

/* --- わける：はんぶん・4ぶんの1（ぶんすうの いりぐち）、おなじ かずずつ わける --- */
const WK_U={2:[[0,128],[0,236]],3:[[0,80,210],[0,150,230]],4:[[0,55,180,250],[0,120,180,300]]};
function wkSVG(o){const svg=s('svg',{viewBox:'0 0 100 100',class:'wk-svg'}),n=o.n,col='#F2B84B';
  if(o.sh==='bar'){const cut=o.u?WK_U[n][o.u-1].map(a=>a/360):Array.from({length:n},(_,i)=>i/n);svg.append(s('rect',{x:6,y:24,width:88,height:52,rx:6,class:'wk-bg'}));
    cut.forEach((f,i)=>{const x=6+f*88,w=((cut[i+1]==null?1:cut[i+1])-f)*88;if(i<o.k)svg.append(s('rect',{x,y:24,width:w,height:52,fill:col}));});
    cut.slice(1).forEach(f=>svg.append(s('line',{x1:6+f*88,x2:6+f*88,y1:24,y2:76,class:'wk-l'})));svg.append(s('rect',{x:6,y:24,width:88,height:52,rx:6,class:'wk-o'}));return svg;}
  const ang=o.u?WK_U[n][o.u-1]:Array.from({length:n},(_,i)=>i*360/n),P=a=>[50+44*Math.sin(a*Math.PI/180),50-44*Math.cos(a*Math.PI/180)];
  svg.append(s('circle',{cx:50,cy:50,r:44,class:'wk-bg'}));
  ang.forEach((a,i)=>{const b=ang[i+1]==null?360:ang[i+1];if(i<o.k){const [x1,y1]=P(a),[x2,y2]=P(b);svg.append(s('path',{d:`M50 50L${x1} ${y1}A44 44 0 ${b-a>180?1:0} 1 ${x2} ${y2}z`,fill:col}));}});
  ang.forEach(a=>{const [x,y]=P(a);svg.append(s('line',{x1:50,y1:50,x2:x,y2:y,class:'wk-l'}));});svg.append(s('circle',{cx:50,cy:50,r:44,class:'wk-o'}));return svg;}
async function gameWakeru(api){const lv=api.lv;let miss=0;
  for(let q=0;q<3;q++){const sh=rnd(2)?'pie':'bar',W=(n,k,u)=>({n,k,u:u||0,sh});let ops,r,qt,qs,qn=null,after;
    if(lv===1){r=W(2,0);ops=[r,W(2,0,1),W(2,0,2)];qt='おなじ おおきさ 2つに わけた「はんぶんこ」は どれ？';qs='同じ大きさ、2つに分けた、はんぶんこは、どれ？';after='おなじ おおきさ だから、はんぶんこ だね';}
    else if(lv===2){r=W(4,0);ops=[r,W(4,0,1),W(4,0,2),W(3,0)];qt='おなじ おおきさ 4つに わけたのは どれ？';qs='同じ大きさ、4つに分けたのは、どれ？';after='4つとも おなじ おおきさ だね';}
    else if(lv===3){r=rnd(2)?W(2,1):W(4,2);ops=[r,W(4,1),W(4,3)];qt='はんぶんに いろが ついて いるのは どれ？';qs='はんぶんに、色がついているのは、どれ？';after='はんぶんは、2ぶんの1 とも いうよ';}
    else if(lv===4){const k=rnd(2)?1:3;r=W(4,k);ops=[W(4,1),W(4,2),W(4,3),W(2,1)].filter(o=>o.k!==k||o.n!==4).slice(0,3).concat(r);qt=`4ぶんの${k}に いろが ついて いるのは どれ？`;qs=`4分の${k}に、色がついているのは、どれ？`;after=`4つに わけた うちの ${k}つぶん だね`;}
    else if(lv===5){const p=R2(2,3),k=R2(2,p===2?5:4),T=p*k,e=pick(['🍪','🍓','🍬','🍩']);
      qn=h('div',{class:'wk-share'},h('p',{class:'emo'},e.repeat(T)),h('p',{class:'emo'},'🧒'.repeat(p)));
      api.prompt(`${e} ${T}こを ${p}にんで おなじ かずずつ わけると、ひとり なんこ？`,`${T}個を、${p}人で、同じ数ずつ分けると、ひとり、何個？`);
      miss+=await cards(api,qn,numOps(k,[T,p]),k,oT,4);await api.cheer(`ひとり ${k}こ だね`);continue;}
    else if(rnd(2)){const k=R2(1,2);r=W(3,k);ops=[W(3,1),W(3,2),W(2,1),W(4,1)].filter(o=>!(o.n===3&&o.k===k)).slice(0,3).concat(r);qt=`3ぶんの${k}に いろが ついて いるのは どれ？`;qs=`3分の${k}に、色がついているのは、どれ？`;after=`3つに わけた うちの ${k}つぶん だね`;}
    else{qn=wkSVG(W(2,1));r=W(4,2);ops=[r,W(4,1),W(4,3),W(3,1)];qt='この えと おなじ ひろさに いろが ついて いるのは どれ？';qs='この絵と、同じ広さに、色がついているのは、どれ？';after='2ぶんの1 と 4ぶんの2 は、おなじ ひろさ だね';}
    api.prompt(qt,qs);miss+=await cards(api,qn,shuffle(ops),r,wkSVG,ops.length===4?2:3);await api.cheer(after);}
  api.done(miss);}

/* --- じっけん：よそう してから たしかめる（うく・しずむ／じしゃく／でんき）。まちがっても「だから じっけんは おもしろい」 ---
   [え, なまえ, けっか(1=うく・つく), ひとこと]。たしかな ものだけ 入れる（かたち・ざいりょうで かわる ものは 入れない） */
const JK={
  f1:[['🍎','りんご',1],['🪨','いし',0],['🦆','あひるの おもちゃ',1],['🔑','かぎ',0],['🍃','はっぱ',1],['🪙','コイン',0],['⚽','ボール',1],['🔩','ねじ',0]],
  f2:[['🧊','こおり',1,'こおりは みずより かるいんだ'],['🍉','すいか',1,'おおきくても うくんだね'],['🍇','ぶどう',0,'ちいさくても しずむんだね'],['🥔','じゃがいも',0],['🍊','みかん',1,'かわの なかに くうきが あるんだ'],['🕯️','ろうそく',1],['🧱','れんが',0],['🪵','まるた',1,'おもくても、きは うくんだ'],['✏️','えんぴつ',1]],
  m1:[['📎','クリップ',1],['🔩','てつの ねじ',1],['📌','がびょう',1],['🔧','スパナ',1],['✏️','えんぴつ',0],['📄','かみ',0],['🧸','ぬいぐるみ',0],['🍃','はっぱ',0],['🧦','くつした',0],['🥛','ガラスの コップ',0]],
  m2:[['🪙','10えんだま',0,'どうは じしゃくに つかないんだ'],['🪙','1えんだま',0,'アルミは じしゃくに つかないんだ'],['🥫','スチールの かん',1,'スチールは てつ だから つくよ'],['🥫','アルミの かん',0,'アルミは じしゃくに つかないんだ'],['🧷','あんぜんピン',1],['🔨','かなづち',1],['💍','きんの ゆびわ',0,'きんは じしゃくに つかないんだ']],
  c1:[['📎','クリップ',1,'きんぞくは でんきを とおすよ'],['🪙','10えんだま',1,'じしゃくには つかないけど、でんきは とおすよ'],['🔩','ねじ',1],['🔑','きんぞくの かぎ',1],['💍','きんの ゆびわ',1,'きんぞくは でんきを とおすよ'],['🧦','くつした',0],['📄','かみ',0],['🎈','ふうせん',0,'ゴムは でんきを とおさないよ'],['🥛','ガラスの コップ',0],['🧸','ぬいぐるみ',0],['🪵','き',0],['🧱','れんが',0]]};
const JK_T={f:{q:n=>`${n}を みずに いれると…？`,v:n=>`${n}を、水に入れると、浮く？沈む？`,y:'うく',n:'しずむ',ry:'ういたね',rn:'しずんだね'},
  m:{q:n=>`${n}に じしゃくを ちかづけると…？`,v:n=>`${n}に、磁石を近づけると、つく？つかない？`,y:'つく',n:'つかない',ry:'じしゃくに ついたね',rn:'じしゃくに つかなかったね'},
  c:{q:n=>`${n}を でんきの みちに つなぐと、あかりは…？`,v:n=>`${n}を、電気の道につなぐと、明かりは、つく？つかない？`,y:'つく',n:'つかない',ry:'あかりが ついたね',rn:'あかりは つかなかったね'}};
function jkScene(api,tp,it){const svg=s('svg',{viewBox:'0 0 300 220',class:'jk-svg'}),G=(x,y,ch,z)=>{const g=s('g',{class:'jk-g'});g.append(emo(ch,x,y,z));return g;},mv=(g,t,sec)=>{g.style.transition=`transform ${sec}s cubic-bezier(.3,0,.4,1)`;g.style.transform=t;};let play;
  if(tp==='f'){const it_=G(150,34,it[0],56);svg.append(s('rect',{x:46,y:92,width:208,height:114,rx:6,fill:'#BFE3F5'}),it_,s('rect',{x:46,y:92,width:208,height:114,rx:6,fill:'#BFE3F5',opacity:.45}),s('path',{d:'M42 66V204a8 8 0 0 0 8 8H250a8 8 0 0 0 8-8V66',class:'jk-tank'}));
    play=async()=>{mv(it_,`translateY(${it[2]?56:140}px)`,it[2]?.7:1.2);sfx.tick();await api.wait(it[2]?800:1300);if(it[2])it_.firstChild.classList.add('bob');};}
  else if(tp==='m'){const mg=G(62,112,'🧲',70),it_=G(222,118,it[0],56);svg.append(s('line',{x1:20,x2:280,y1:160,y2:160,class:'jk-desk'}),it_,mg);
    play=async()=>{mv(mg,'translateX(92px)',.8);await api.wait(850);if(it[2]){mv(it_,'translateX(-22px)',.12);sfx.tick();await api.wait(250);mv(mg,'translate(60px,-40px)',.6);mv(it_,'translate(-54px,-40px)',.6);await api.wait(650);}else{await api.wait(350);mv(mg,'translateX(0px)',.7);await api.wait(750);}};}
  else{const glow=s('circle',{cx:150,cy:58,r:52,fill:'#FFE98A',opacity:0}),bulb=G(150,60,'💡',64);bulb.style.opacity=.35;glow.style.transition='opacity .4s';bulb.style.transition='opacity .4s';
    svg.append(s('path',{d:'M72 150V96Q72 60 118 60M182 60Q232 60 232 96V118M232 182Q232 204 200 204H104Q72 204 72 186',class:'jk-wire'}),glow,bulb,G(72,168,'🔋',46),G(232,150,it[0],50));
    play=async()=>{await api.wait(350);if(it[2]){glow.style.opacity=.9;bulb.style.opacity=1;sfx.tick();}await api.wait(900);};}
  return{svg,play};}
async function gameJikken(api){const lv=api.lv;let miss=0;
  const pool=lv===1?JK.f1.map(x=>['f',x]):lv===2?JK.f2.concat(shuffle(JK.f1).slice(0,2)).map(x=>['f',x]):lv===3?JK.m1.map(x=>['m',x]):lv===4?JK.m2.concat(shuffle(JK.m1).slice(0,2)).map(x=>['m',x]):lv===5?JK.c1.map(x=>['c',x])
    :[].concat(shuffle(JK.f2).slice(0,3).map(x=>['f',x]),shuffle(JK.m2).slice(0,3).map(x=>['m',x]),shuffle(JK.c1).slice(0,3).map(x=>['c',x]));
  for(const [tp,it] of shuffle(pool).slice(0,4)){const T=JK_T[tp],sc=jkScene(api,tp,it),res=h('p',{class:'jk-res'},'よそう して みよう');
    api.prompt(T.q(it[1]),T.v(it[1]));
    const guess=await api.live(new Promise(ok=>{const mk=(lab,val)=>{const b=h('button',{class:'jk-b',type:'button',onclick:()=>{bs.forEach(x=>{x.disabled=true;});b.classList.add('pick');ok(val);}},lab);if(TEST&&val===it[2])b.dataset.r=1;return b;},bs=[mk(T.y,1),mk(T.n,0)];
      stage.replaceChildren(h('div',{class:'jk'},h('div',{class:'jk-top'},h('span',{class:'emo'},it[0]),h('b',null,it[1])),sc.svg,res,h('div',{class:'jk-bs'},bs)));foot.replaceChildren();}));
    res.textContent='たしかめて みよう…';await sc.play();const out=it[2]?T.ry:T.rn;res.textContent=`${it[1]}は ${out}`;
    if(guess===it[2])await api.cheer(`よそう どおり！ ${out}。${it[3]||''}`,1500);
    else{miss++;sfx.tick();await api.say(`よそうと ちがったね。${it[1]}は、${out}。${it[3]||'だから じっけんは おもしろいね'}`);await api.wait(700);}}
  api.done(miss);}

/* --- はぐるま：となりは はんたいに まわる／ちいさいほど はやく まわる（しくみを かんがえる） --- */
function hgPath(r,n){let d='';for(let t=0;t<n;t++){const w=2*Math.PI/n,b=t*w;[[0,r-6],[.16,r+7],[.36,r+7],[.52,r-6]].forEach(([f,R],i)=>{d+=(t||i?'L':'M')+(R*Math.cos(b+f*w)).toFixed(1)+' '+(R*Math.sin(b+f*w)).toFixed(1);});}return d+'z';}
const HG_COL=['#E2587A','#3B93CF','#4FA36A','#F2B84B','#7C62C4','#EE7A3B'];
function hgSVG(rs,dir0,o){o=o||{};const pos=[];let x=0,y=0;rs.forEach((r,i)=>{if(i){const d=rs[i-1]+r,a=(rs.length>3?(i%2?-1:1)*28:0)*Math.PI/180;x+=d*Math.cos(a);y+=d*Math.sin(a);}pos.push([x,y]);});
  const x0=Math.min(...pos.map((p,i)=>p[0]-rs[i]))-12,x1=Math.max(...pos.map((p,i)=>p[0]+rs[i]))+12,y0=Math.min(...pos.map((p,i)=>p[1]-rs[i]))-(o.arrow?34:12),y1=Math.max(...pos.map((p,i)=>p[1]+rs[i]))+12;
  const svg=s('svg',{viewBox:`${x0} ${y0} ${x1-x0} ${y1-y0}`,class:'hg-svg'});
  rs.forEach((r,i)=>{const n=Math.round(r/3.6),dir=dir0*(i%2?-1:1),g=s('g',{transform:`translate(${pos[i][0]} ${pos[i][1]}) rotate(${i%2?180/n:0})`}),rot=s('g',{class:'hg-r '+(dir>0?'cw':'ccw')+(i===0&&o.arrow?' first':''),style:`--d:${(n*.28).toFixed(2)}s`});
    rot.append(s('path',{d:hgPath(r,n),fill:(o.cols||HG_COL)[i%6]}),s('circle',{r:r*.28,fill:'#fff'}),s('circle',{cx:r*.62,r:Math.max(3,r*.09),fill:'#fff',opacity:.9}));g.append(rot);svg.append(g);
    if(o.q&&i===rs.length-1)svg.append(s('text',{x:pos[i][0],y:pos[i][1]+11,class:'hg-q','text-anchor':'middle'},'？'));});
  if(o.arrow){const r=rs[0]+14;svg.append(s('g',{transform:`translate(${pos[0][0]} ${pos[0][1]}) scale(${dir0>0?1:-1} 1)`},s('path',{d:`M${-r*.7} ${-r*.72}A${r} ${r} 0 0 1 ${r*.7} ${-r*.72}`,class:'hg-ar'}),s('path',{d:'M0 -14L12 8L-12 8z',class:'hg-ah',transform:`translate(${r*.7} ${-r*.72}) rotate(134)`})));}
  return svg;}
const hgIcon=o=>[s('svg',{viewBox:'-50 -50 100 100',class:'hg-ic'},s('g',{transform:`scale(${o.d>0?1:-1} 1)`},s('path',{d:'M-28 -22A36 36 0 1 1 -28 22',class:'hg-ar'}),s('path',{d:'M0 -15L13 9L-13 9z',class:'hg-ah',transform:'translate(-28 22) rotate(-38)'}))),h('span',{class:'nm'},o.t)];
async function gameHaguruma(api){const lv=api.lv;let miss=0;
  for(let q=0;q<3;q++){const speed=lv===5||(lv===6&&rnd(2));let svg;
    if(!speed){const n=[2,3,4,5,5,6].lv(lv),rs=Array.from({length:n},()=>lv>=3?pick([26,36,46]):36),d0=lv===1?1:rnd(2)?1:-1,last=d0*(n%2?1:-1),ops=[{d:1,t:'とけいまわり'},{d:-1,t:'はんたいまわり'}];
      svg=hgSVG(rs,d0,{arrow:1,q:1});api.prompt('やじるしの ほうへ まわすと「？」は どっちに まわる？','矢印のほうへ回すと、はてなの歯車は、どっちに回る？');
      miss+=await cards(api,svg,ops,ops[last>0?0:1],hgIcon,2);svg.classList.add('run');await api.cheer('となりの はぐるまは、はんたいに まわるよ',2200);}
    else{const n=lv===5?3:4,rs=shuffle([24,34,44,54]).slice(0,n),cols=shuffle(HG_COL).slice(0,n),fast=lv===5||rnd(2),t=fast?Math.min(...rs):Math.max(...rs),ops=rs.map((r,i)=>({r,c:cols[i]}));
      svg=hgSVG(rs,1,{cols});api.prompt(fast?'まわすと、いちばん はやく まわるのは どれ？':'まわすと、いちばん ゆっくり まわるのは どれ？',fast?'回すと、いちばん速く回るのは、どれ？':'回すと、いちばんゆっくり回るのは、どれ？');
      miss+=await cards(api,svg,ops,ops[rs.indexOf(t)],o=>s('svg',{viewBox:'-60 -60 120 120',class:'hg-ic'},s('path',{d:hgPath(o.r*.9,Math.round(o.r/3.6)),fill:o.c}),s('circle',{r:o.r*.25,fill:'#fff'})),n);
      svg.classList.add('run');await api.cheer(fast?'ちいさい はぐるまほど、はやく まわるよ':'おおきい はぐるまほど、ゆっくり まわるよ',2400);}}
  api.done(miss);}
