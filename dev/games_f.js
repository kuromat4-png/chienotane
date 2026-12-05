/* ===== v6: 七田式の家庭学習に合わせた追加（かぞえかた・じょし・せかい・けんちょう・デジタルとけい・10のまど・さんかく・あてっこ） ===== */
const CNT=[['🍎','りんご','いっこ','個',1],['✏️','えんぴつ','いっぽん','本',1],['📄','かみ','いちまい','枚',1],['🐶','いぬ','いっぴき','匹',1],['📕','えほん','いっさつ','冊',1],['🚗','くるま','いちだい','台',1],
  ['🐦','とり','いちわ','羽',2],['🐘','ぞう','いっとう','頭',2],['🥤','ジュース','いっぱい','杯',2],['🧦','くつした','いっそく','足',2],['🌸','はな','いちりん','輪',2],['🏠','いえ','いっけん','軒',2],
  ['🧤','てぶくろ','ひとくみ','組',3],['👕','ようふく','いっちゃく','着',3],['✉️','てがみ','いっつう','通',3],['📰','しんぶん','いちぶ','部',3],['🍇','ぶどう','ひとふさ','房',3],['🚲','じてんしゃ','いちだい','台',3],
  ['✈️','ひこうき','いっき','機',4],['🚢','ふね','いっせき','隻',4],['🚣','ボート','いっそう','艘',4],['🚃','でんしゃ','いちりょう','両',4],['🪑','いす','いっきゃく','脚',4],['✂️','はさみ','いっちょう','挺',4],['🖼️','かいが','いってん','点',4],['⛺','テント','ひとはり','張',4]];
const CNT_N={本:['いっぽん','にほん','さんぼん','よんほん','ごほん','ろっぽん'],匹:['いっぴき','にひき','さんびき','よんひき','ごひき','ろっぴき'],杯:['いっぱい','にはい','さんばい','よんはい','ごはい','ろっぱい'],足:['いっそく','にそく','さんぞく','よんそく','ごそく','ろくそく']},
  CNT_W={本:[['ほん','ぽん','ぼん']],匹:[['ひき','ぴき','びき']],杯:[['はい','ぱい','ばい']],足:[['そく','ぞく','っそく']]};
async function gameKazoe(api){const lv=api.lv;let miss=0;
  for(let q=0;q<3;q++){
    if(lv<=5){const pool=CNT.filter(c=>c[4]<=Math.min(lv,4)),w=pick(lv>=4?pool.filter(c=>c[4]>=3):pool),n=lv===1?3:4,ops=[w];
      for(const x of shuffle(pool))if(ops.length<n&&!ops.some(y=>y[2]===x[2]))ops.push(x);
      if(lv<5){api.prompt(`${w[1]}は なんて かぞえる？`,`${w[1]}は、何て数える？`);miss+=await cards(api,qE(w[0]),shuffle(ops),w,o=>oW(o[2]),n===3?3:2);}
      else{api.prompt(`「${w[2]}」と かぞえるのは どれ？`,`${w[2]}と数えるのはどれ？`);miss+=await cards(api,qT(w[2],2),shuffle(ops),w,o=>pic(o,true),2);}
      await api.cheer(`${w[1]}は、${w[2]}。正解！`);}
    else{const k=pick(Object.keys(CNT_N)),it=CNT.find(c=>c[3]===k),n=R2(1,6),right=CNT_N[k][n-1],num=right.replace(/(ほん|ぽん|ぼん|ひき|ぴき|びき|はい|ぱい|ばい|そく|ぞく)$/,'');
      const stems=['いっ','に','さん','よん','ご','ろっ'],st=stems[n-1],ops=[right];for(const t of shuffle(CNT_W[k][0]))if(ops.length<3&&!ops.includes(st+t))ops.push(st+t);while(ops.length<3)ops.push(stems[(n%6)]+CNT_W[k][0][0]);
      api.prompt('なんて いう？',`${it[1]}が${n}。何て言う？`);
      miss+=await cards(api,h('span',{class:'emo',style:'font-size:clamp(30px,9vw,54px);letter-spacing:.05em'},it[0].repeat(n)),shuffle([...new Set(ops)]),right,oW,3);await api.cheer(`${it[1]}が、${right}。正解！`);}}
  api.done(miss);}
const JS=[['ボール□ なげる。','を','のでも'],['えほん□ よむ。','を','のとも'],['みず□ のむ。','を','のでと'],['てがみ□ かく。','を','のとも'],
  ['おかあさん□ かばん。','の','をでに'],['ぼく□ くつ。','の','をでに'],['さくら□ はな。','の','をでに'],['うさぎ□ みみは ながい。','の','をでに'],
  ['いぬ□ ねこが あそぶ。','と','をでに'],['パン□ ぎゅうにゅう。','と','をでに'],['りんご□ みかんを かう。','と','をでに'],
  ['いす□ すわる。','に','をのと'],['そら□ にじが でた。','に','をのと'],['7じ□ おきる。','に','をのと'],['かべ□ えを かざる。','に','のとも'],
  ['はし□ たべる。','で','をのと'],['クレヨン□ えを かく。','で','のとも'],['こうえん□ あそぶ。','で','をのと'],['バス□ でかける。','で','のとも'],
  ['これ□ ぼくの ほんです。','は','をでに'],['きょう□ いい てんきです。','は','をでと'],['あめ□ ふってきた。','が','をのと'],['おなか□ すいた。','が','をのと'],
  ['いぬも ねこ□ だいすき。','も','をでに'],['わたし□ いっしょに いく。','も','をのに']];
const JLV=['をの','をのとに','をのとにで','をのとにではが','をのとにではがも'];
async function gameJoshi(api){const lv=api.lv,set=JLV.lv(lv),pool=JS.filter(x=>set.includes(x[1]));let miss=0;
  for(const it of shuffle(pool).slice(0,4)){const n=lv===1?2:lv<=2?3:4,ops=[it[1]].concat(shuffle([...it[2]].filter(c=>set.includes(c)||lv>=4))).slice(0,n);while(ops.length<n){const c=pick([...it[2]]);if(!ops.includes(c))ops.push(c);}
    api.prompt('□に はいる ことばは？',it[0].replace('□','、なに、')+'　しかくに入るのは？');
    miss+=await cards(api,qT(it[0],2),shuffle(ops),it[1],oT,n===3?3:2);await api.cheer(it[0].replace('□',it[1]));}
  api.done(miss);}
const RG=['アジア','ヨーロッパ','アフリカ','きたアメリカ','みなみアメリカ','オセアニア'];
const WC=[[0,'🇯🇵','にほん'],[0,'🇰🇷','かんこく'],[0,'🇨🇳','ちゅうごく'],[0,'🇮🇳','インド'],[0,'🇹🇭','タイ'],[0,'🇻🇳','ベトナム'],[0,'🇲🇳','モンゴル'],[0,'🇮🇩','インドネシア'],[0,'🇵🇭','フィリピン'],[0,'🇸🇬','シンガポール'],[0,'🇲🇾','マレーシア'],[0,'🇸🇦','サウジアラビア'],[0,'🇹🇷','トルコ'],[0,'🇳🇵','ネパール'],[0,'🇰🇭','カンボジア'],[0,'🇱🇦','ラオス'],[0,'🇲🇲','ミャンマー'],[0,'🇧🇩','バングラデシュ'],[0,'🇱🇰','スリランカ'],[0,'🇮🇷','イラン'],[0,'🇮🇶','イラク'],[0,'🇵🇰','パキスタン'],[0,'🇶🇦','カタール'],[0,'🇦🇪','アラブしゅちょうこくれんぽう'],[0,'🇮🇱','イスラエル'],[0,'🇯🇴','ヨルダン'],[0,'🇰🇼','クウェート'],[0,'🇧🇹','ブータン'],[0,'🇲🇻','モルディブ'],[0,'🇧🇳','ブルネイ'],
  [1,'🇬🇧','イギリス'],[1,'🇫🇷','フランス'],[1,'🇩🇪','ドイツ'],[1,'🇮🇹','イタリア'],[1,'🇪🇸','スペイン'],[1,'🇵🇹','ポルトガル'],[1,'🇳🇱','オランダ'],[1,'🇧🇪','ベルギー'],[1,'🇨🇭','スイス'],[1,'🇦🇹','オーストリア'],[1,'🇸🇪','スウェーデン'],[1,'🇳🇴','ノルウェー'],[1,'🇫🇮','フィンランド'],[1,'🇩🇰','デンマーク'],[1,'🇮🇸','アイスランド'],[1,'🇮🇪','アイルランド'],[1,'🇵🇱','ポーランド'],[1,'🇨🇿','チェコ'],[1,'🇬🇷','ギリシャ'],[1,'🇭🇺','ハンガリー'],[1,'🇷🇴','ルーマニア'],[1,'🇺🇦','ウクライナ'],[1,'🇧🇬','ブルガリア'],[1,'🇱🇺','ルクセンブルク'],[1,'🇸🇰','スロバキア'],
  [2,'🇪🇬','エジプト'],[2,'🇰🇪','ケニア'],[2,'🇿🇦','みなみアフリカ'],[2,'🇳🇬','ナイジェリア'],[2,'🇪🇹','エチオピア'],[2,'🇬🇭','ガーナ'],[2,'🇲🇦','モロッコ'],[2,'🇹🇿','タンザニア'],[2,'🇸🇳','セネガル'],[2,'🇨🇲','カメルーン'],[2,'🇲🇬','マダガスカル'],[2,'🇩🇿','アルジェリア'],[2,'🇹🇳','チュニジア'],[2,'🇿🇲','ザンビア'],[2,'🇿🇼','ジンバブエ'],[2,'🇨🇮','コートジボワール'],[2,'🇸🇩','スーダン'],[2,'🇦🇴','アンゴラ'],[2,'🇲🇺','モーリシャス'],[2,'🇱🇾','リビア'],
  [3,'🇺🇸','アメリカ'],[3,'🇨🇦','カナダ'],[3,'🇲🇽','メキシコ'],[3,'🇨🇺','キューバ'],[3,'🇯🇲','ジャマイカ'],[3,'🇵🇦','パナマ'],[3,'🇨🇷','コスタリカ'],[3,'🇬🇹','グアテマラ'],[3,'🇧🇸','バハマ'],[3,'🇭🇹','ハイチ'],
  [4,'🇧🇷','ブラジル'],[4,'🇦🇷','アルゼンチン'],[4,'🇨🇱','チリ'],[4,'🇵🇪','ペルー'],[4,'🇨🇴','コロンビア'],[4,'🇻🇪','ベネズエラ'],[4,'🇪🇨','エクアドル'],[4,'🇧🇴','ボリビア'],[4,'🇺🇾','ウルグアイ'],[4,'🇵🇾','パラグアイ'],
  [5,'🇦🇺','オーストラリア'],[5,'🇳🇿','ニュージーランド'],[5,'🇫🇯','フィジー'],[5,'🇵🇬','パプアニューギニア']];
const famous=c=>WC.filter(x=>x[0]===c[0]).indexOf(c)<5;
async function gameSekai(api){const lv=api.lv;let miss=0;
  for(let q=0;q<4;q++){
    if(lv<=3){const regs=lv===1?[0,1,2]:[0,1,2,3,4,5],pool=WC.filter(c=>regs.includes(c[0])&&(lv===3||famous(c))),c=pick(pool),ops=[c[0]].concat(shuffle(regs.filter(r=>r!==c[0])).slice(0,lv===1?2:3));
      api.prompt(`${c[2]}は どこの くに？`,`${c[2]}は、どこの国？`);miss+=await cards(api,[qE(c[1]),h('p',{class:'stxt',style:'text-align:center;margin:0'},c[2])],shuffle(ops),c[0],o=>oW(RG[o]),ops.length===3?3:2);await api.cheer(`${c[2]}は、${RG[c[0]]}の国。`);}
    else if(lv===4){const r=pick([0,1,2,3,4]),c=pick(WC.filter(x=>x[0]===r)),ops=[c].concat(shuffle(WC.filter(x=>x[0]!==r)).slice(0,3));
      api.prompt(`${RG[r]}の くには どれ？`,`${RG[r]}の国はどれ？`);miss+=await cards(api,qT(RG[r],2),shuffle(ops),c,o=>[h('span',{class:'big emo'},o[1]),h('span',{class:'nm'},o[2])],2);await api.cheer(`${c[2]}。正解！`);}
    else{const c=pick(lv===5?WC.filter(famous):WC),same=WC.filter(x=>x!==c&&(lv===5||x[0]===c[0])),ops=[c].concat(shuffle(same).slice(0,3));
      api.prompt('この こっきの くには どれ？','この国旗の国はどれ？');miss+=await cards(api,qE(c[1]),shuffle(ops),c,o=>oW(o[2]),2);await api.cheer(`${c[2]}。正解！`);}}
  api.done(miss);}
const CAP=[,['さっぽろ','札幌'],['あおもり','青森'],['もりおか','盛岡'],['せんだい','仙台'],['あきた','秋田'],['やまがた','山形'],['ふくしま','福島'],['みと','水戸'],['うつのみや','宇都宮'],['まえばし','前橋'],['さいたま','さいたま'],['ちば','千葉'],['しんじゅく','新宿'],['よこはま','横浜'],['にいがた','新潟'],['とやま','富山'],['かなざわ','金沢'],['ふくい','福井'],['こうふ','甲府'],['ながの','長野'],['ぎふ','岐阜'],['しずおか','静岡'],['なごや','名古屋'],['つ','津'],['おおつ','大津'],['きょうと','京都'],['おおさか','大阪'],['こうべ','神戸'],['なら','奈良'],['わかやま','和歌山'],['とっとり','鳥取'],['まつえ','松江'],['おかやま','岡山'],['ひろしま','広島'],['やまぐち','山口'],['とくしま','徳島'],['たかまつ','高松'],['まつやま','松山'],['こうち','高知'],['ふくおか','福岡'],['さが','佐賀'],['ながさき','長崎'],['くまもと','熊本'],['おおいた','大分'],['みやざき','宮崎'],['かごしま','鹿児島'],['なは','那覇']];
const capOdd=id=>!PK[id].startsWith(CAP[id][1]);
async function gameKencho(api){const lv=api.lv;let miss=0;const ord=regionOrder();
  for(let q=0;q<4;q++){let ids,rev=false;
    if(lv<=6)ids=REGIONS[ord[lv-1]].ids;else{ids=[];for(let i=1;i<=47;i++)if(lv===7?capOdd(i):true)ids.push(i);rev=lv===8;}
    const id=pick(ids),pool=(lv<=6?ids:Array.from({length:47},(_,i)=>i+1)).filter(x=>x!==id),ops=[id].concat(shuffle(pool).slice(0,ids.length<4?ids.length-1:3));
    if(!rev){api.prompt(`${PN[id]}の けんちょうは どこ？`,`${PK[id]}の県庁所在地はどこ？`);miss+=await cards(api,qT(PK[id],2),shuffle(ops),id,o=>[h('span',{class:'otxt w'},CAP[o][1]),h('span',{class:'nm'},CAP[o][0])],2);}
    else{api.prompt(`「${CAP[id][0]}」が けんちょうの けんは？`,`${CAP[id][1]}が県庁所在地の県は？`);miss+=await cards(api,qT(CAP[id][1]+'し',2),shuffle(ops),id,o=>[h('span',{class:'otxt w'},PK[o]),h('span',{class:'nm'},PN[o])],2);}
    await api.cheer(`${PK[id]}の県庁所在地は、${CAP[id][1]}。正解！`);}
  api.done(miss);}
const dig=t=>`${Math.floor(t/60)}:${String(t%60).padStart(2,'0')}`,miniClock=t=>{const c=clockFace(0);c.set(t);c.svg.setAttribute('class','');c.svg.style.width='100%';c.svg.style.maxWidth='150px';return c.svg;};
const ampm=t=>{const H=Math.floor(t/60),m=t%60,hh=H%12===0&&H>0?12:H%12;return `${H<12||H===24?'ごぜん':'ごご'}${hh}じ${m===30?'はん':m?m+'ふん':''}`;};
async function gameDokei(api){const lv=api.lv;let miss=0;
  for(let q=0;q<4;q++){let t;
    if(lv===1)t=R2(1,12)*60;else if(lv<=3)t=R2(1,12)*60+pick([0,30]);else if(lv===4)t=R2(13,23)*60;else if(lv===5)t=R2(13,23)*60+pick([0,30]);else t=R2(0,23)*60+5*R2(0,11);
    const t12=t%720,mk=x=>{const s=new Set([x]);for(const d of shuffle([60,-60,30,-30,120,300,-300,360]))if(s.size<4)s.add(((x+d)%720+720)%720);return shuffle([...s]);};
    if(lv===3){const ops=mk(t12);api.prompt('この とけいは なんじ？','この時計は何時？');miss+=await cards(api,miniClock(t12),ops,t12,o=>oT(dig(o===0?720:o)),2);}
    else if(lv===4){const H=t/60,opts=shuffle([...new Set([ampm(t),ampm((H-12)*60),ampm(((H+2-1)%24+1)*60),ampm(((H-14+24)%24||24)*60)])]).slice(0,4);if(!opts.includes(ampm(t)))opts[0]=ampm(t);
      api.prompt('この じこくは なんて いう？',`${dig(t)}。何て言う？`);miss+=await cards(api,qT(dig(t),1),shuffle(opts),ampm(t),oW,2);}
    else{const ops=mk(t12);api.prompt('おなじ じこくの とけいは どれ？',`${dig(t)}。同じ時刻の時計はどれ？`);miss+=await cards(api,qT(dig(t),1),ops,t12,miniClock,2);}
    await api.cheer(`${dig(t)}。${ampm(t)}。`);}
  api.done(miss);}
function frameSVG(n,k,cross){const fr=Math.max(1,Math.ceil(Math.max(n,k?5:1)/10)),five=n<=5&&!k&&n>=0&&fr===1&&n<=5&&k!==10,cols=k===5?5:10,rows=k===5?1:fr,svg=s('svg',{viewBox:`0 0 ${cols*20+4} ${rows*22+2}`,style:'width:100%;max-width:420px'});
  for(let r=0;r<rows;r++)for(let i=0;i<cols;i++){const idx=r*cols+i,x=2+i*20,y=2+r*22;svg.append(s('rect',{x,y,width:20,height:20,fill:'#fff',stroke:'#3a3a3a','stroke-width':1.2}));
    if(idx<n){const col=(idx%10)<5?'#E5484D':'#F6C83B';svg.append(s('circle',{cx:x+10,cy:y+10,r:7.5,fill:col,stroke:'#333','stroke-width':.8}));if(cross&&idx>=n-cross)svg.append(s('path',{d:`M${x+3} ${y+3}l14 14M${x+17} ${y+3}l-14 14`,stroke:'#333','stroke-width':2}));}
    else if(k&&idx<k)svg.append(s('circle',{cx:x+10,cy:y+10,r:7,fill:'none',stroke:'#E5484D','stroke-width':1,'stroke-dasharray':'2 2'}));}
  return svg;}
async function gameTenframe(api){const lv=api.lv;let miss=0;
  for(let q=0;q<4;q++){let n,ans,txt,say0,box,flash=0,cross=0,k=0,hi=10;
    if(lv===1){n=R2(1,5);k=5;ans=n;txt='いくつ ある？';hi=5;}
    else if(lv===2){n=R2(1,4);k=5;ans=5-n;txt='あと いくつで 5に なる？';hi=5;}
    else if(lv===3){n=R2(3,10);ans=n;txt='かぞえずに パッと みて いくつ？';flash=1600;}
    else if(lv===4){n=R2(1,9);k=10;ans=10-n;txt='あと いくつで 10に なる？';}
    else if(lv===5){n=R2(11,20);ans=n;txt='パッと みて いくつ？';flash=1800;hi=20;}
    else if(lv===6){const a=R2(6,9),b=R2(11-a,9);n=a+b;ans=n;txt=`${a}と ${b}で いくつ？`;hi=20;}
    else if(lv===7){n=R2(4,20);ans=n;txt='パッと みて いくつ？';flash=800;hi=20;}
    else{n=R2(6,10);cross=R2(1,n-1);ans=n-cross;txt=`${n}から ${cross} とると のこりは？`;}
    const f=frameSVG(n,k,cross);box=h('div',{style:'width:100%;display:flex;justify-content:center'},f);stage.replaceChildren(h('div',{class:'qa'},h('div',{class:'qa-q card'},box)));foot.replaceChildren();
    api.prompt(txt,txt.replace(/かぞえずに パッと みて/,'数えずにパッと見て'));
    if(flash){await api.wait(flash);box.replaceChildren(h('p',{class:'stxt',style:'margin:0'},'いくつ だった？'));}
    miss+=await ask(api,nearNums(ans,0,hi,4),ans,null,'num');await api.cheer(`${ans}。正解！`);}
  api.done(miss);}
function triPts(kind){let a,b,c;const r=()=>Math.random();
  for(let g=0;g<200;g++){
    if(kind==='eq'){const L=60+r()*15,th=r()*Math.PI*2;a=[0,0];b=[L,0];c=[L/2,-L*.866];const R=p=>[p[0]*Math.cos(th)-p[1]*Math.sin(th),p[0]*Math.sin(th)+p[1]*Math.cos(th)];[a,b,c]=[a,b,c].map(R);}
    else if(kind==='iso'){const B=40+r()*30,H=pick([0.35,0.55,1.2,1.4])*B+r()*8;a=[0,0];b=[B,0];c=[B/2,-H];}
    else if(kind==='right'){const p=40+r()*30,q=p*(0.45+r()*0.35);a=[0,0];b=[p,0];c=[0,-q];if(r()<.5)[a,b,c]=[[0,0],[q,0],[0,-p]];}
    else{a=[0,0];b=[50+r()*25,0];c=[10+r()*25,-(30+r()*35)];}
    const d=(p,q)=>Math.hypot(p[0]-q[0],p[1]-q[1]),L=[d(a,b),d(b,c),d(c,a)].sort((x,y)=>x-y),ang=Math.acos(Math.max(-1,Math.min(1,(L[0]**2+L[1]**2-L[2]**2)/(2*L[0]*L[1]))))*180/Math.PI;
    const isoish=L[1]-L[0]<5||L[2]-L[1]<5,rightish=Math.abs(ang-90)<9;
    if(kind==='sc'&&(isoish||rightish||ang>100))continue;if(kind==='iso'&&(L[2]-L[0]<8||rightish))continue;if(kind==='right'&&L[1]-L[0]<8)continue;
    const th=kind==='eq'?0:r()*Math.PI*2,P=[a,b,c].map(p=>[p[0]*Math.cos(th)-p[1]*Math.sin(th),p[0]*Math.sin(th)+p[1]*Math.cos(th)]);return P;}
  return [[0,0],[60,0],[20,-50]];}
function polySVG(P,fill){const xs=P.map(p=>p[0]),ys=P.map(p=>p[1]),mx=(Math.min(...xs)+Math.max(...xs))/2,my=(Math.min(...ys)+Math.max(...ys))/2,k=70/Math.max(Math.max(...xs)-Math.min(...xs),Math.max(...ys)-Math.min(...ys),40);
  return s('svg',{viewBox:'0 0 100 100',style:'width:100%;max-width:130px'},s('polygon',{points:P.map(p=>`${50+(p[0]-mx)*k},${50+(p[1]-my)*k}`).join(' '),fill:fill||'#BFE3F2',stroke:'#2a3a44','stroke-width':2.2,'stroke-linejoin':'round'}));}
const rectPts=(w,hh,th)=>[[0,0],[w,0],[w,hh],[0,hh]].map(p=>[p[0]*Math.cos(th)-p[1]*Math.sin(th),p[0]*Math.sin(th)+p[1]*Math.cos(th)]);
const TRI_NM={eq:['せいさんかくけい','正三角形'],iso:['にとうへんさんかくけい','二等辺三角形'],right:['ちょっかくさんかくけい','直角三角形']};
async function gameSankaku(api){const lv=api.lv;let miss=0;
  for(let q=0;q<3;q++){let target,ops,name,yomi;
    if(lv===1){const sh={さんかく:()=>polySVG(triPts('eq'),'#F8C6C6'),しかく:()=>polySVG(rectPts(60,60,0),'#C6E6C8'),まる:()=>s('svg',{viewBox:'0 0 100 100',style:'width:100%;max-width:130px'},s('circle',{cx:50,cy:50,r:34,fill:'#FBE6A6',stroke:'#2a3a44','stroke-width':2.2})),ほし:()=>s('svg',{viewBox:'0 0 100 100',style:'width:100%;max-width:130px'},s('polygon',{points:'50,14 60,40 88,40 65,57 74,84 50,68 26,84 35,57 12,40 40,40',fill:'#D9C8F2',stroke:'#2a3a44','stroke-width':2.2}))};
      const keys=shuffle(Object.keys(sh)).slice(0,3);target=keys[0];ops=shuffle(keys);name=yomi=target;miss+=await new Promise(async r=>{api.prompt(`${name}は どれ？`,`${name}はどれ？`);r(await cards(api,null,ops,target,o=>sh[o](),3));});}
    else if(lv===2){const sq=pick([0,0.4,0.785]),opts=[{k:'sq',P:rectPts(60,60,sq)},{k:'r1',P:rectPts(75,40,R2(0,2)*0.4)},{k:'r2',P:rectPts(40,70,0)}];target=opts[0];ops=shuffle(opts);name='せいほうけい（ましかく）';
      api.prompt(`${name}は どれ？`,'正方形、ましかくはどれ？');miss+=await cards(api,null,ops,target,o=>polySVG(o.P,'#C6E6C8'),3);}
    else{const kind=lv===3?'eq':lv===4?'iso':lv===5?'right':pick(['eq','iso','right']),bad=kind==='eq'?['iso','right','sc']:kind==='iso'?['sc','right','sc']:['eq','iso','sc'];
      const right=kind==='right'?{P:triPts('right')}:{P:triPts(kind)},bads=bad.map(b=>({P:triPts(b)}));
      if(kind==='iso')bads[1]={P:triPts('right')};
      if(kind==='right'){bads[1]={P:triPts('iso')};}
      ops=shuffle([right].concat(bads));const nm=TRI_NM[kind];api.prompt(`${nm[0]}は どれ？`,`${nm[1]}はどれ？`);
      miss+=await cards(api,lv>=6?qT(nm[1],2):null,ops,right,o=>polySVG(o.P),2);}
    await api.cheer('正解！');}
  api.done(miss);}
async function gameEsp(api){const C=[['#E5484D','あか'],['#3B93CF','あお'],['#F6C83B','きいろ'],['#4FA36A','みどり'],['#9B6BD3','むらさき']];let hit=0;
  for(let q=0;q<5;q++){const star=rnd(5);api.prompt('ほしは どの カードの うしろ？','星はどのカードの後ろかな？');
    await new Promise(res=>{let lock=false;const bs=C.map((c,i)=>{const b=h('button',{class:'ocard',type:'button',style:`background:${c[0]};min-height:110px`},h('span',{class:'nm',style:'color:#fff'},c[1]));if(TEST&&i===star)b.dataset.r=1;
      b.onclick=async()=>{if(lock)return;lock=true;bs.forEach((x,j)=>{x.replaceChildren(h('span',{class:'big emo'},j===star?'⭐':''));});if(i===star){hit++;sfx.ok&&sfx.ok();await api.cheer('あたり！');}else{await api.say('ざんねん。ほしは ここだったよ。');}await api.wait(500);res();};return b;});
      stage.replaceChildren(h('div',{class:'qa solo'},h('div',{class:'qa-o',style:'--n:5'},bs)));foot.replaceChildren();});}
  await api.say(`${hit}かい あたったよ。`);api.done(0);}
function countdownQ(lv){const hi=[20,20,20,50,50,100,100,100,1000,1000].lv(lv),step=lv>=9?pick([1,100]):lv>=8?pick([1,2,5,10]):1,top=step*R2(5,Math.floor(hi/step)),seq=[0,1,2,3,4].map(i=>top-i*step),hole=R2(1,4);
  return{t:seq.map((x,i)=>i===hole?'□':x).join('、'),ans:seq[hole],ops:nearNums(seq[hole],0,hi,4,step>=10?step:1),big:2,p:'□に はいる かずは？'};}
