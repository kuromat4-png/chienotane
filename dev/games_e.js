/* ===== v5: けいさん・おおきいかず・カタカナ・かんじ・すいり／段を大幅に追加 ===== */
Object.defineProperty(Array.prototype,'lv',{value:function(l){return this[Math.max(1,Math.min(l|0,this.length))-1];}});
const qT=(t,big)=>h('p',{class:big===2?'qmid':big?'qbig':'stxt qtext'},t),oT=o=>h('span',{class:'otxt'},String(o)),oW=o=>h('span',{class:'otxt w'},String(o)),R2=(a,b)=>a+rnd(b-a+1),qE=e=>h('span',{class:'emo',style:'font-size:clamp(64px,22vw,120px);line-height:1.1'},e);
function nearNums(ans,lo,hi,n,d){d=d||1;const set=[ans];let g=0;while(set.length<n&&g++<300){const c=ans+d*pick([-3,-2,-1,1,2,3]);if(c>=lo&&c<=hi&&!set.includes(c))set.push(c);}for(let c=lo;set.length<n;c+=d)if(!set.includes(c))set.push(c);return shuffle(set);}
const uniq4=(ans,cs)=>{const s=[ans];for(const c of cs)if(s.length<4&&c>=0&&!s.includes(c))s.push(c);for(let k=1;s.length<4;k++)if(!s.includes(ans+k))s.push(ans+k);return shuffle(s);};
const sayMath=t=>/□/.test(t)?t.replace(/\+/g,'たす').replace(/−/g,'ひく').replace(/□/g,'しかく').replace(/=/g,'は')+'。しかくに入る数は？':t.replace(/\+/g,'たす').replace(/−/g,'ひく').replace(/×/g,'かける').replace(/= \?/,'は、いくつ？');
function keisanQ(lv){let a,b,c,t,ans,hi=10,aid=null,d=1;const P=()=>{ans=a+b;t=`${a} + ${b} = ?`;},M=()=>{ans=a-b;t=`${a} − ${b} = ?`;};
  if(lv===1){a=R2(1,4);b=R2(1,5-a);P();hi=6;aid=[a,b];}
  else if(lv===2){a=R2(2,5);b=R2(1,a-1);M();hi=5;aid=[a,0];}
  else if(lv===3){a=R2(1,8);b=R2(1,10-a);if(a+b<6)a+=3;P();hi=11;aid=[a,b];}
  else if(lv===4){a=R2(5,10);b=R2(1,a-1);M();aid=[a,0];}
  else if(lv===5){c=R2(4,10);a=R2(1,c-1);ans=c-a;t=`${a} + □ = ${c}`;}
  else if(lv===6){a=R2(10,15);b=R2(1,19-a);P();hi=20;}
  else if(lv===7){a=R2(2,9);b=R2(11-a,9);P();hi=19;}
  else if(lv===8){a=R2(11,18);b=R2(a-9,9);M();}
  else if(lv===9){a=R2(2,9);b=R2(1,9);c=R2(1,Math.min(9,a+b-1));ans=a+b-c;t=`${a} + ${b} − ${c} = ?`;hi=18;}
  else if(lv===10){d=10;hi=100;if(rnd(2)){a=10*R2(1,8);b=10*R2(1,9-a/10);P();}else{a=10*R2(2,9);b=10*R2(1,a/10-1);M();}}
  else if(lv===11){a=R2(11,89);b=R2(1,9);P();hi=99;}
  else if(lv===12){a=R2(21,99);b=R2(1,9);M();hi=99;}
  else if(lv===13){a=pick([2,5,10]);b=R2(1,9);ans=a*b;t=`${a} × ${b} = ?`;hi=100;}
  else{a=R2(2,9);b=R2(2,9);ans=a*b;t=`${a} × ${b} = ?`;hi=81;}
  return{t,ans,hi,aid,d};}
async function gameKeisan(api){const lv=api.lv;let miss=0,last='';
  for(let q=0;q<4;q++){let Q,g=0;do{Q=keisanQ(lv);}while(Q.t===last&&g++<20);last=Q.t;const e=pick(['🍎','🍓','🍊','🍩','⭐']);
    const aid=Q.aid?h('p',{class:'stxt emo',style:'text-align:center;margin:6px 0 0'},e.repeat(Q.aid[0])+(Q.aid[1]?'　＋　'+e.repeat(Q.aid[1]):'')):null;
    api.prompt(/□/.test(Q.t)?'□に はいる かずは？':'こたえは どれ？',sayMath(Q.t));
    miss+=await cards(api,h('div',{style:'display:flex;flex-direction:column;align-items:center;gap:6px'},qT(Q.t,1),aid),nearNums(Q.ans,0,Q.hi,4,Q.d),Q.ans,oT,2);await api.cheer(`${Q.ans}。正解！`);}
  api.done(miss);}
function ookiiQ(lv){let t,ans,ops,big=0,p=null;const some=(n,lo,hi)=>{const s=new Set();while(s.size<n)s.add(R2(lo,hi));return [...s];};
  const nextQ=hi=>{const n=R2(1,hi-1),prev=lv>=2&&n>1&&rnd(2);ans=prev?n-1:n+1;t=`${n} の ${prev?'ひとつ まえ':'つぎ'}の かずは？`;ops=nearNums(ans,0,hi+2,4);};
  const maxQ=(n,lo,hi,close)=>{let a;if(close){const b=R2(lo,hi-12);a=some(n,b,b+12);}else a=some(n,lo,hi);const small=lv>=5&&rnd(2);ans=small?Math.min(...a):Math.max(...a);t=`いちばん ${small?'ちいさい':'おおきい'} かずは どれ？`;ops=a;};
  if(lv===1)nextQ(10);else if(lv===2)nextQ(20);else if(lv===3)maxQ(3,1,20);else if(lv===4)nextQ(50);else if(lv===5)maxQ(4,1,50);
  else if(lv===6){const a=R2(1,9),b=R2(0,9);ans=a*10+b;t=`10が ${a}こ、1が ${b}こで いくつ？`;ops=uniq4(ans,shuffle([b*10+a,ans+10,ans-10,ans+1,a+b]));}
  else if(lv===7)maxQ(4,10,100,1);
  else if(lv===8){const d=pick([2,5,10]),s0=d*R2(1,5);t=[0,1,2,3].map(i=>s0+d*i).join('、')+'、□';ans=s0+d*4;ops=nearNums(ans,0,200,4,d===10?10:1);big=2;p='□に はいる かずは？';}
  else if(lv===9)maxQ(4,100,999,rnd(2));
  else if(rnd(2)){const n=R2(98,400);ans=n+2;t=`${n}、${n+1}、□、${n+3}`;ops=nearNums(ans,0,999,4);big=2;p='□に はいる かずは？';}
  else{const a=R2(1,9),b=R2(0,9),c=R2(0,9);ans=a*100+b*10+c;t=`100が ${a}こ、10が ${b}こ、1が ${c}こで いくつ？`;ops=uniq4(ans,shuffle([a*100+c*10+b,b*100+a*10+c,ans+10,ans+100,a+b+c]));}
  return{t,ans,ops,big,p};}
async function gameOokii(api){let miss=0,last='';
  for(let q=0;q<4;q++){let Q,g=0;do{Q=(api.lv>=2&&rnd(4)===0)?countdownQ(api.lv):ookiiQ(api.lv);}while(Q.t===last&&g++<20);last=Q.t;
    api.prompt(Q.p||Q.t,Q.p?'しかくに入る数はどれ？':Q.t.replace(/の かず/,'の数').replace(/かずは/,'数は'));
    miss+=await cards(api,Q.p?qT(Q.t,2):null,Q.ops,Q.ans,oT,2);await api.cheer(`${Q.ans}。正解！`);}
  api.done(miss);}
const SU_A=[['🐰','うさぎ'],['🐻','くま'],['🐱','ねこ'],['🐶','いぬ'],['🐘','ぞう'],['🐵','さる'],['🐼','パンダ'],['🦊','きつね']],SU_K=[['はやい','おそい'],['おおきい','ちいさい'],['おもい','かるい'],['せが たかい','せが ひくい']];
async function gameSuiri(api){const lv=api.lv;let miss=0;
  for(let q=0;q<3;q++){
    if(lv<=4){const n=[3,3,4,5][lv-1],an=shuffle(SU_A).slice(0,n),k=pick(SU_K);let st=[];for(let i=0;i<n-1;i++)st.push(`${an[i][1]}は ${an[i+1][1]}より ${k[0]}。`);if(lv>=2)st=shuffle(st);
      const mode=lv===1?0:lv<=3?rnd(2):rnd(3),r=mode===0?an[0]:mode===1?an[n-1]:an[1],qs=mode===0?`いちばん ${k[0]}のは だれ？`:mode===1?`いちばん ${k[1]}のは だれ？`:`2ばんめに ${k[0]}のは だれ？`;
      api.prompt(qs,st.join('')+qs);
      miss+=await cards(api,h('p',{class:'stxt qtext'},st.map(x=>h('span',{style:'display:block'},x))),shuffle(an),r,o=>pic(o,true),n===4?2:3);await api.cheer(`${r[1]}。正解！`);}
    else{const mk=(a0,f,n)=>{const s=[a0];for(let i=1;i<n;i++)s.push(f(s[i-1],i));return s;};let seq;
      if(lv===5){const d=pick([1,2]);seq=mk(R2(1,6),x=>x+d,5);}
      else if(lv===6){const d=pick([-1,-2,3,5,10]);seq=mk(d<0?R2(12,20):d>=5?d*R2(1,4):R2(1,9),x=>x+d,5);}
      else if(lv===7){const d=pick([2,3,4,5]);seq=mk(R2(1,9),x=>x+d,6);}
      else if(lv===8)seq=rnd(2)?mk(pick([1,2,3]),x=>x*2,5):mk(R2(1,5),(x,i)=>x+i,6);
      else if(lv===9){const a=pick([1,2]),b=pick([3,4]);seq=mk(R2(1,5),(x,i)=>x+(i%2?a:b),7);}
      else if(rnd(2)){seq=[1,pick([1,2,3])];while(seq.length<7)seq.push(seq[seq.length-1]+seq[seq.length-2]);}
      else{const p0=R2(1,5),q0=R2(12,20);seq=[0,1,2,3,4,5,6].map(i=>i%2?q0-(i>>1)*2:p0+(i>>1)*3);}
      const hole=lv>=7?2+rnd(seq.length-2):seq.length-1,ans=seq[hole];
      api.prompt('□に はいる かずは？','しかくに入る数はどれ？');
      miss+=await cards(api,qT(seq.map((x,i)=>i===hole?'□':x).join('、'),2),nearNums(ans,0,ans+12,4),ans,oT,2);await api.cheer(`${ans}。正解！`);}}
  api.done(miss);}
const HK='あいうえおかきくけこさしすせそたちつてとなにぬねのはひふへほまみむめもやゆよらりるれろわをん',KK='アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン';
const KW=[['🍞','パン'],['🍌','バナナ'],['🍅','トマト'],['🍰','ケーキ'],['🚌','バス'],['🍈','メロン'],['🎹','ピアノ'],['🦁','ライオン'],['🐨','コアラ'],['🐧','ペンギン'],['🍋','レモン'],['🥛','ミルク'],['🚀','ロケット'],['🎾','テニス'],['🍦','アイス'],['🧃','ジュース'],['🍫','チョコレート'],['🚕','タクシー'],['🎸','ギター'],['📷','カメラ'],['🍕','ピザ'],['🍔','ハンバーガー'],['🦒','キリン'],['🐼','パンダ'],['🍊','オレンジ'],['🥝','キウイ'],['🚁','ヘリコプター'],['⚽','サッカー'],['👕','シャツ'],['🍜','ラーメン'],['🍛','カレー'],['🥗','サラダ'],['🍮','プリン'],['🐬','イルカ'],['🦓','シマウマ'],['🦍','ゴリラ'],['🦛','カバ'],['🎮','ゲーム'],['📺','テレビ'],['🔔','ベル'],['🍪','クッキー'],['🍩','ドーナツ'],['🚚','トラック'],['🛝','ブランコ'],['🎈','ボール'],['🥄','スプーン'],['🍴','フォーク'],['🧤','タオル']].filter(w=>!['🛝','🎈','🧤'].includes(w[0]));
const k2h=w=>[...w].map(c=>c==='ー'?c:String.fromCharCode(c.charCodeAt(0)-96)).join('');
async function gameKatakana(api){const lv=api.lv;let miss=0;
  if(lv<=4){const N=[10,20,46,46][lv-1],rev=lv===4,from=rev?HK:KK,to=rev?KK:HK,n=lv===1?3:4;
    for(const i of shuffle([...Array(N).keys()]).slice(0,4)){const ops=[i];while(ops.length<n){const j=rnd(lv<=2?N:46);if(!ops.includes(j))ops.push(j);}
      api.prompt(rev?'おなじ よみの カタカナは どれ？':'おなじ よみの ひらがなは どれ？',rev?`${HK[i]}。同じ読みのカタカナはどれ？`:'同じ読みのひらがなはどれ？');
      miss+=await cards(api,qT(from[i],1),shuffle(ops).map(j=>to[j]),to[i],oT,n===3?3:2);await api.cheer(HK[i]);}}
  else{const pool=lv===5?KW.filter(w=>w[1].length<=3):KW,n=lv===5?3:4;
    for(const w of shuffle(pool).slice(0,3)){const ops=shuffle([w].concat(shuffle(pool.filter(x=>x!==w)).slice(0,n-1)));
      if(lv<=6){api.prompt('この えの なまえは どれ？','この絵の名前はどれ？');miss+=await cards(api,qE(w[0]),ops,w,o=>oW(o[1]),n===3?3:2);}
      else if(lv===7){api.prompt('なんて かいて ある？','何て書いてある？');miss+=await cards(api,qT(w[1],2),ops,w,o=>pic(o,false),2);}
      else{api.prompt('ひらがなで かくと どれ？','ひらがなで書くとどれ？');miss+=await cards(api,qT(w[1],2),ops,w,o=>oW(k2h(o[1])),2);}
      await api.cheer(w[1]);}}
  api.done(miss);}
const KJ_N=['一','二','三','四','五','六','七','八','九','十'],
  KJ_P=[['山','やま','⛰️'],['川','かわ','🏞️'],['木','き','🌳'],['日','ひ','☀️'],['月','つき','🌙'],['火','ひ','🔥'],['水','みず','💧'],['花','はな','🌸'],['雨','あめ','☔'],['森','もり','🌲'],['目','め','👁️'],['耳','みみ','👂'],['口','くち','👄'],['手','て','✋'],['足','あし','🦶'],['犬','いぬ','🐶'],['虫','むし','🐛'],['貝','かい','🐚'],['魚','さかな','🐟'],['鳥','とり','🐦'],['車','くるま','🚗'],['本','ほん','📕'],['星','ほし','⭐'],['雪','ゆき','⛄'],['馬','うま','🐴'],['牛','うし','🐮']],
  KJ_R=[['大','おおきい'],['小','ちいさい'],['上','うえ'],['下','した'],['左','ひだり'],['右','みぎ'],['中','なか'],['人','ひと'],['男','おとこ'],['女','おんな'],['白','しろ'],['赤','あか'],['青','あお'],['金','おかね'],['土','つち'],['空','そら'],['音','おと'],['力','ちから']];
async function gameKanji(api){const lv=api.lv;let miss=0;const all=KJ_P.map(x=>[x[0],x[1]]).concat(KJ_R);
  for(let q=0;q<4;q++){
    if(lv<=2){const N=lv===1?5:10,i=rnd(N),rev=lv===2&&rnd(2),n=lv===1?3:4;
      api.prompt(rev?'おなじ かずの かんじは どれ？':'この かんじは いくつ？',rev?`${i+1}。同じ数の漢字はどれ？`:'この漢字はいくつ？');
      miss+=await cards(api,qT(rev?String(i+1):KJ_N[i],1),nearNums(i+1,1,N,n),i+1,o=>oT(rev?KJ_N[o-1]:o),n===3?3:2);await api.cheer(`${i+1}。正解！`);}
    else if(lv<=5){const pool=lv===3?KJ_P.slice(0,10):KJ_P,w=pick(pool),n=lv===3?3:4,ops=shuffle([w].concat(shuffle(pool.filter(x=>x!==w)).slice(0,n-1)));
      if(lv<=4){api.prompt('この かんじは どれの こと？','この漢字はどれのこと？');miss+=await cards(api,qT(w[0],1),ops,w,o=>h('span',{class:'big emo'},o[2]),n===3?3:2);}
      else{api.prompt('この えの かんじは どれ？',`${w[1]}。この絵の漢字はどれ？`);miss+=await cards(api,qE(w[2]),ops,w,o=>oT(o[0]),2);}
      await api.cheer(`${w[1]}。正解！`);}
    else if(lv<=7){const w=pick(all),ops=[w],rev=lv===7;for(const x of shuffle(all))if(ops.length<4&&!ops.some(y=>y[1]===x[1]||y[0]===x[0]))ops.push(x);
      api.prompt(rev?'この ことばの かんじは どれ？':'なんて よむ？',rev?`${w[1]}。この言葉の漢字はどれ？`:'何て読む？');
      miss+=await cards(api,qT(rev?w[1]:w[0],rev?2:1),shuffle(ops),w,o=>rev?oT(o[0]):oW(o[1]),2);await api.cheer(`${w[1]}。正解！`);}
    else{const n=rnd(6)?R2(11,99):100,t=Math.floor(n/10),u=n%10,kj=n===100?'百':(t>1?KJ_N[t-1]:'')+'十'+(u?KJ_N[u-1]:''),ops=[n];for(const c of shuffle([u*10+t,n+10,n-10,n+1,n-1,t+u]))if(ops.length<4&&c>0&&c<=109&&!ops.includes(c))ops.push(c);
      api.prompt('この かんじは いくつ？','この漢字はいくつ？');miss+=await cards(api,qT(kj,1),shuffle(ops),n,oT,2);await api.cheer(`${n}。正解！`);}}
  api.done(miss);}
