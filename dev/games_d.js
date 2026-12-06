/* ================= v4 ================= */
/* ---------- えいごの こえ ---------- */
function enVoice(){try{const vs=speechSynthesis.getVoices().filter(v=>/^en/i.test(v.lang));return vs.find(v=>/en[-_]US/i.test(v.lang)&&/samantha|ava|allison|susan|google/i.test(v.name))||vs.find(v=>/en[-_]US/i.test(v.lang))||vs[0]||null;}catch(e){return null;}}
function sayEn(text){if(!S.set.voice||!text||!('speechSynthesis' in window)||(TEST&&window.__fast))return Promise.resolve();
  const my=++sayGen;return new Promise(res=>{let fin=false,tm=0;const end=()=>{if(fin)return;fin=true;clearTimeout(tm);BGM.setDuck(1);res();};
    try{const u=new SpeechSynthesisUtterance(text);u.lang='en-US';const v=enVoice();if(v)u.voice=v;u.rate=.82*(S.set.rate||1);u.pitch=1.1;u.onend=end;u.onerror=end;keepU=u;BGM.setDuck(.3);
      tm=setTimeout(end,1500+text.length*220);const go=()=>{if(my!==sayGen){end();return;}try{speechSynthesis.speak(u);}catch(e){end();}};
      if(speechSynthesis.speaking||speechSynthesis.pending){speechSynthesis.cancel();setTimeout(go,140);}else go();}catch(e){end();}});}

/* ---------- えいご ---------- */
const EN=[['🐶','dog'],['🐱','cat'],['🐰','rabbit'],['🐻','bear'],['🐼','panda'],['🦁','lion'],['🐯','tiger'],['🐘','elephant'],['🦒','giraffe'],['🐵','monkey'],['🐷','pig'],['🐮','cow'],['🐴','horse'],['🐑','sheep'],['🐸','frog'],['🐟','fish'],['🐙','octopus'],['🦀','crab'],['🐦','bird'],['🐔','chicken'],['🐧','penguin'],['🦉','owl'],
 ['🍎','apple'],['🍌','banana'],['🍊','orange'],['🍇','grapes'],['🍓','strawberry'],['🍑','peach'],['🍉','watermelon'],['🍋','lemon'],['🥕','carrot'],['🍅','tomato'],['🌽','corn'],['🍞','bread'],['🍰','cake'],['🍦','ice cream'],['🥚','egg'],['🥛','milk'],
 ['🚗','car'],['🚌','bus'],['🚃','train'],['✈️','airplane'],['🚢','ship'],['🚲','bike'],['🚀','rocket'],['☀️','sun'],['🌙','moon'],['⭐','star'],['☂️','umbrella'],['🌸','flower'],['🌲','tree'],['📖','book'],['✏️','pencil'],['⏰','clock'],['⚽','ball'],['👒','hat'],['👟','shoes'],['🏠','house']];
const ENC_=[['#E5484D','red'],['#3B93CF','blue'],['#F6C83B','yellow'],['#4FA36A','green'],['#F58A4B','orange'],['#EE6FB8','pink'],['#8B6FD6','purple'],['#FFFFFF','white'],['#23373B','black'],['#8C6E54','brown']];
const ENN=['one','two','three','four','five','six','seven','eight','nine','ten'];
async function gameEnglish(api){const lv=api.lv,mode=lv>=4?(S.rot.en||0)%3:lv>=3?(S.rot.en||0)%2:0;S.rot.en=(S.rot.en||0)+1;save();let miss=0;
  const face=h('div',{class:'fc'});const showCard=(node,word)=>{face.replaceChildren(node,h('div',{class:'fc-n en'},word));};
  stage.replaceChildren(h('div',{class:'fcwrap'},face));foot.replaceChildren();
  if(mode===0){const pool=EN.slice(0,[22,38,58,58].lv(lv)),start=(S.rot.enw||0)%pool.length,teach=[];for(let i=0;i<5;i++)teach.push(pool[(start+i)%pool.length]);S.rot.enw=start+5;save();
    await api.prompt('えいごで いって みよう','英語で言ってみよう。よく聞いてね',400);
    for(const w of teach){showCard(h('div',{class:'fc-e emo'},w[0]),w[1]);await sayEn(w[1]);await api.wait(500);await sayEn(w[1]);await api.wait(700);}
    for(const w of shuffle(teach).slice(0,3)){const ops=shuffle([w].concat(shuffle(pool.filter(x=>x!==w)).slice(0,lv>=2?3:2)));
      promptEl.textContent=`「${w[1]}」は どれ？`;lastSay='';api.live(sayEn(w[1]).then(()=>say('は、どれ？')));
      miss+=await cards(api,null,ops,w,o=>[h('span',{class:'big emo'},o[0]),lv>=3?h('span',{class:'nm en'},o[1]):null],ops.length===4?2:3);
      await api.live(sayEn(`Yes! ${w[1]}!`));await api.cheer('',700);}}
  else if(mode===1){const cols=shuffle(ENC_).slice(0,5);
    await api.prompt('いろを えいごで いって みよう','色を英語で言ってみよう',300);
    for(const c of cols){showCard(h('div',{class:'fc-s'},s('svg',{viewBox:'0 0 100 100'},shp(0,c[0],50,50,38))),c[1]);await sayEn(c[1]);await api.wait(800);}
    for(const c of shuffle(cols).slice(0,3)){const ops=shuffle([c].concat(shuffle(cols.filter(x=>x!==c)).slice(0,2)));
      promptEl.textContent=`「${c[1]}」は どれ？`;api.live(sayEn(c[1]).then(()=>say('は、どれ？')));
      miss+=await cards(api,null,ops,c,o=>s('svg',{viewBox:'0 0 100 100'},shp(0,o[0],50,50,36)),3);await api.live(sayEn(`Yes! ${c[1]}!`));await api.cheer('',600);}}
  else{await api.prompt('かずを えいごで かぞえよう','数を英語で数えよう',300);
    for(let n=1;n<=10;n++){showCard(h('div',{class:'fc-s'},dotCard(n)),ENN[n-1]);await sayEn(ENN[n-1]);await api.wait(350);}
    for(let q=0;q<3;q++){const n=1+rnd(10);let b;do{b=1+rnd(10);}while(Math.abs(b-n)<2);
      promptEl.textContent=`「${ENN[n-1]}」は どっち？`;api.live(sayEn(ENN[n-1]).then(()=>say('は、どっち？')));
      miss+=await cards(api,null,shuffle([n,b]),n,o=>dotCard(o),2);await api.live(sayEn(`Yes! ${ENN[n-1]}!`));await api.cheer('',600);}}
  api.done(miss);
}

/* ---------- なぞなぞ ---------- */
const NAZO=[
 ['あかくて まるくて、しゃりっと あまい くだもの なあに？','赤くて丸くて、しゃりっと甘い果物、なあに？',['🍎','りんご']],
 ['はなが ながくて、おおきな みみの どうぶつ なあに？','鼻が長くて、大きな耳の動物、なあに？',['🐘','ぞう']],
 ['くびが とっても ながい どうぶつ なあに？','首がとっても長い動物、なあに？',['🦒','きりん']],
 ['きいろくて ながくて、かわを むいて たべる くだもの なあに？','黄色くて長くて、皮をむいて食べる果物、なあに？',['🍌','ばなな']],
 ['あめの ひに ひらいて、さして あるく もの なあに？','雨の日に開いて、さして歩くもの、なあに？',['☂️','かさ']],
 ['ぴょんぴょん はねる、みみの ながい どうぶつ なあに？','ぴょんぴょん跳ねる、耳の長い動物、なあに？',['🐰','うさぎ']],
 ['つめたくて あまい、なつに たべたい もの なあに？','冷たくて甘い、夏に食べたいもの、なあに？',['🍦','そふとくりーむ']],
 ['しろと くろの しまもようの うま なあに？','白と黒のしま模様の馬、なあに？',['🦓','しまうま']],
 ['うみに すんでいて、あしが 8ぽんの いきもの なあに？','海に住んでいて、足が8本の生き物、なあに？',['🐙','たこ']],
 ['かじを けしに くる、あかい くるま なあに？','火事を消しに来る、赤い車、なあに？',['🚒','しょうぼうしゃ']],
 ['ゆきの ひに つくる、まるい からだの にんぎょう なあに？','雪の日に作る、丸い体の人形、なあに？',['⛄','ゆきだるま']],
 ['せなかに かたい こうらを しょった、のんびりやさん なあに？','背中に硬い甲羅をしょった、のんびりやさん、なあに？',['🐢','かめ']],
 ['はちさんが あつめる、あまい もの なあに？','蜂さんが集める、甘いもの、なあに？',['🍯','はちみつ']],
 ['まるくて、けると ころころ ころがる もの なあに？','丸くて、蹴るところころ転がるもの、なあに？',['⚽','ぼーる']],
 ['「もーもー」と ないて、ぎゅうにゅうを くれる どうぶつ なあに？','もーもーと鳴いて、牛乳をくれる動物、なあに？',['🐮','うし']],
 ['はねが あって、そらを とんで いく のりもの なあに？','羽があって、空を飛んでいく乗り物、なあに？',['✈️','ひこうき']],
 ['なかが あかくて たねが くろい、なつの おおきな くだもの なあに？','中が赤くて種が黒い、夏の大きな果物、なあに？',['🍉','すいか']],
 ['あさに 「こけこっこー」と なく とり なあに？','朝に、こけこっこーと鳴く鳥、なあに？',['🐔','にわとり']],
 ['いまの じかんを おしえて くれる もの なあに？','今の時間を教えてくれるもの、なあに？',['⏰','とけい']],
 ['あかくて くろい てんてんが ある、ちいさな むし なあに？','赤くて黒いてんてんがある、小さな虫、なあに？',['🐞','てんとうむし']],
 ['あしが ないのに、にょろにょろ すすむ いきもの なあに？','足がないのに、にょろにょろ進む生き物、なあに？',['🐍','へび']],
 ['せなかに はりが いっぱいの、ちいさな どうぶつ なあに？','背中に針がいっぱいの、小さな動物、なあに？',['🦔','はりねずみ']],
 ['えや じを かく ときに つかう どうぐ なあに？','絵や字を書く時に使う道具、なあに？',['✏️','えんぴつ']],
 ['なつに さく、きいろくて せの たかい はな なあに？','夏に咲く、黄色くて背の高い花、なあに？',['🌻','ひまわり']],
 ['よるの そらに ひかる、まるい もの なあに？','夜の空に光る、丸いもの、なあに？',['🌕','まんげつ']],
 ['あたまに かぶって、ひざしを よける もの なあに？','頭にかぶって、日差しをよけるもの、なあに？',['👒','ぼうし']],
 ['ちいさくて、ちーずが だいすきな どうぶつ なあに？','小さくて、チーズが大好きな動物、なあに？',['🐭','ねずみ']],
 ['みずの なかで およいで、えらで いきを する いきもの なあに？','水の中で泳いで、えらで息をする生き物、なあに？',['🐟','さかな']],
 ['でんしゃよりも ずっと はやい、しろくて ながい でんしゃ なあに？','電車よりもずっと速い、白くて長い電車、なあに？',['🚄','しんかんせん']],
 ['きって たべると なみだが でる、まるい やさい なあに？','切って食べると涙が出る、丸い野菜、なあに？',['🧅','たまねぎ']]
];
async function gameNazo(api){const lv=api.lv;let miss=0;const start=(S.rot.nazo||0)%NAZO.length;S.rot.nazo=start+3;save();
  for(let q=0;q<3;q++){const N=NAZO[(start+q)%NAZO.length],r=N[2],others=shuffle(W.filter(w=>w[0]!==r[0])).slice(0,lv>=2?3:2),ops=shuffle([r].concat(others));
    stage.replaceChildren(h('div',{class:'listen'},h('div',{class:'emo ear'},'❓'),h('p',{class:'stxt'},N[0])));foot.replaceChildren();
    await api.prompt('なぞなぞ だよ',`なぞなぞだよ。${N[1]}`,300);
    promptEl.textContent='なぞなぞ';lastSay=N[1];
    miss+=await cards(api,h('p',{class:'stxt qtext'},N[0]),ops,r,o=>pic(o,lv<=2),ops.length===4?2:3);
    await api.cheer(`せいかい！${sayOf(r)}でした`,1200);}
  api.done(miss);
}

/* ---------- こころ（きもち・あいさつ・ルール） ---------- */
const FACES=[['😄','うれしい','うれしい'],['😢','かなしい','かなしい'],['😠','おこってる','怒ってる'],['😨','こわい','こわい'],['😲','びっくり','びっくり'],['😴','ねむい','ねむい']];
const SITU=[['プレゼントを もらった','プレゼントをもらった','😄'],['だいじな おもちゃが こわれちゃった','大事なおもちゃが壊れちゃった','😢'],['いきなり おおきな おとが した','いきなり大きな音がした','😲'],
 ['ならんで いたのに、じゅんばんを ぬかされた','並んでいたのに、順番をぬかされた','😠'],['よる おそくまで おきて いた','夜遅くまで起きていた','😴'],['くらい へやに ひとりぼっち','暗い部屋にひとりぼっち','😨'],
 ['かけっこで いちばんに なった','かけっこで一番になった','😄'],['ころんで ひざを すりむいた','転んで膝をすりむいた','😢']];
const GREET=[['あさ おきたら？','朝起きたら、なんて言う？','おはよう',['おやすみ','いただきます']],['ごはんを たべる まえ？','ご飯を食べる前、なんて言う？','いただきます',['ごちそうさま','おやすみ']],
 ['たべおわったら？','食べ終わったら、なんて言う？','ごちそうさま',['いただきます','おはよう']],['なにか してもらったら？','何かしてもらったら、なんて言う？','ありがとう',['ごめんなさい','さようなら']],
 ['ぶつかって しまったら？','ぶつかってしまったら、なんて言う？','ごめんなさい',['ありがとう','いただきます']],['ねる まえ？','寝る前、なんて言う？','おやすみなさい',['おはよう','いってきます']],
 ['でかける とき？','出かける時、なんて言う？','いってきます',['ただいま','おやすみ']],['いえに かえって きたら？','家に帰ってきたら、なんて言う？','ただいま',['いってきます','いただきます']]];
const RULE=[['しんごうが あかの ときは？','信号が赤の時は？',['🛑','とまって まつ'],[['🏃','はしって わたる'],['🙈','めを つぶって わたる']]],
 ['でんしゃの なかでは？','電車の中では？',['🤫','しずかに する'],[['📢','おおごえを だす'],['🏃','はしりまわる']]],
 ['ごはんの まえに することは？','ご飯の前にすることは？',['🧼','てを あらう'],[['🎮','げーむを する'],['😴','ねる']]],
 ['せきが でる ときは？','咳が出る時は？',['😷','くちを おさえる'],[['🗣️','ひとに むける'],['🏃','はしる']]],
 ['おともだちが ころんだら？','友達が転んだら？',['🤝','たすけて あげる'],[['😆','わらう'],['🏃','にげる']]],
 ['あそんだ おもちゃは？','遊んだおもちゃは？',['🧺','かたづける'],[['🗑️','すてる'],['🙈','そのまま']]],
 ['じゅんばんを まつ ときは？','順番を待つ時は？',['🧍','ならんで まつ'],[['🤾','わりこむ'],['😠','おこる']]],
 ['どうろの そばでは？','道路のそばでは？',['🧑‍🤝‍🧑','おとなと てを つなぐ'],[['🏃','ひとりで はしる'],['⚽','ぼーるあそび']]]];
async function readOpts(api,list){for(const t of list){await api.say(t,{rate:1.05});await api.wait(250);}}
async function gameKokoro(api){const lv=api.lv,modes=lv>=2?['face','situ','greet','rule']:['face','situ'],mode=modes[(S.rot.kok||0)%modes.length];S.rot.kok=(S.rot.kok||0)+1;save();let miss=0;
  if(mode==='face')for(const f of shuffle(FACES).slice(0,3)){const ops=shuffle([f].concat(shuffle(FACES.filter(x=>x!==f)).slice(0,lv>=2?3:2)));
    api.prompt(`「${f[1]}」 かおは どれ？`,`${f[2]}顔は、どれ？`);miss+=await cards(api,null,ops,f,o=>h('span',{class:'big emo'},o[0]),ops.length===4?2:3);await api.cheer(`${f[2]}顔だね`);}
  else if(mode==='situ')for(const st of shuffle(SITU).slice(0,3)){const right=FACES.find(f=>f[0]===st[2]),ops=shuffle([right].concat(shuffle(FACES.filter(x=>x!==right)).slice(0,2)));
    stage.replaceChildren(h('div',{class:'listen'},h('p',{class:'stxt'},st[0]+'。')));
    api.prompt('どんな きもち かな？',`${st[1]}。どんな気持ちかな？`);miss+=await cards(api,h('p',{class:'stxt qtext'},st[0]+'。'),ops,right,o=>[h('span',{class:'big emo'},o[0]),h('span',{class:'nm'},o[1])],3);
    await api.cheer(`${right[2]}気持ちになるね`,1200);}
  else if(mode==='greet')for(const g of shuffle(GREET).slice(0,3)){const ops=shuffle([g[2]].concat(g[3]));
    stage.replaceChildren(h('div',{class:'listen'},h('div',{class:'emo ear'},'💬')));
    await api.prompt(`${g[0]} なんて いう？`,g[1],200);readOpts(api,ops);
    miss+=await ask(api,ops,g[2],null,'pname',true);foot.replaceChildren();await api.cheer(`そうだね、${g[2]}`,1100);}
  else for(const R of shuffle(RULE).slice(0,3)){const ops=shuffle([R[2]].concat(R[3]));
    stage.replaceChildren(h('div',{class:'listen'},h('div',{class:'emo ear'},'🚸')));
    await api.prompt(R[0],R[1],200);readOpts(api,ops.map(o=>o[1]));
    miss+=await cards(api,null,ops,R[2],o=>[h('span',{class:'big emo'},o[0]),h('span',{class:'nm'},o[1])],3);await api.cheer(`そうだね、${R[2][1]}`,1200);}
  api.done(miss);
}

/* ---------- おりがみ（おって あなを あけると？） ---------- */
function paperSVG(R,C,holes,opt){opt=opt||{};const u=100/Math.max(R,C,4),w=C*u,hh=R*u,ox=(100-w)/2,oy=(100-hh)/2,svg=s('svg',{viewBox:'0 0 100 100'});
  svg.append(s('rect',{x:ox,y:oy,width:w,height:hh,fill:'#FFD3DE',stroke:'#C25B7A','stroke-width':1.4}));
  for(let r=1;r<R;r++)svg.append(s('line',{x1:ox,y1:oy+r*u,x2:ox+w,y2:oy+r*u,stroke:'#E9A7BA','stroke-width':.5}));
  for(let c=1;c<C;c++)svg.append(s('line',{x1:ox+c*u,y1:oy,x2:ox+c*u,y2:oy+hh,stroke:'#E9A7BA','stroke-width':.5}));
  holes.forEach(([r,c])=>svg.append(s('circle',{cx:ox+(c+.5)*u,cy:oy+(r+.5)*u,r:u*.28,fill:'#fff',stroke:'#23373B','stroke-width':1})));
  if(opt.fold==='r')svg.append(s('line',{x1:ox+w,y1:oy-2,x2:ox+w,y2:oy+hh+2,class:'mline'}));
  if(opt.fold==='b')svg.append(s('line',{x1:ox-2,y1:oy+hh,x2:ox+w+2,y2:oy+hh,class:'mline'}));
  if(opt.fold==='rb')svg.append(s('line',{x1:ox+w,y1:oy-2,x2:ox+w,y2:oy+hh+2,class:'mline'}),s('line',{x1:ox-2,y1:oy+hh,x2:ox+w+2,y2:oy+hh,class:'mline'}));
  return svg;}
async function gameOrigami(api){const lv=api.lv,N=4;let miss=0;
  const key=hs=>[...new Set(hs.map(x=>x.join(',')))].sort().join('|');
  for(let q=0;q<3;q++){const mode=lv<=2?'v':lv===3?pick(['v','h']):lv===4?pick(['v','h','q']):'q',nh=lv===1?1:lv===2?2:lv<=4?2:pick([1,2]);
    const cells=[];for(let r=0;r<N;r++)for(let c=0;c<N;c++)if((mode==='v'&&c<2)||(mode==='h'&&r<2)||(mode==='q'&&r<2&&c<2))cells.push([r,c]);
    let holes,opts,g=0;
    do{holes=shuffle(cells).slice(0,nh);
      const mir=(hs,ax)=>hs.flatMap(([r,c])=>ax==='v'?[[r,c],[r,N-1-c]]:ax==='h'?[[r,c],[N-1-r,c]]:[[r,c],[r,N-1-c],[N-1-r,c],[N-1-r,N-1-c]]);
      const slide=hs=>hs.flatMap(([r,c])=>mode==='v'?[[r,c],[r,c+2]]:mode==='h'?[[r,c],[r+2,c]]:[[r,c],[r,c+2],[r+2,c],[r+2,c+2]]);
      opts=[mir(holes,mode)];
      for(const c of [holes,slide(holes),mir(holes,mode==='v'?'h':mode==='h'?'v':'v'),mode==='q'?mir(holes,'h'):null]){if(c&&!opts.some(o=>key(o)===key(c)))opts.push(c);}}
    while(opts.length<3&&g++<60);
    const right=opts[0],show=shuffle(opts.slice(0,lv>=2?4:3));
    const fold=mode==='v'?paperSVG(4,2,holes,{fold:'r'}):mode==='h'?paperSVG(2,4,holes,{fold:'b'}):paperSVG(2,2,holes,{fold:'rb'});
    const qel=h('div',{class:'shq'},h('span',{class:'mx2'},fold),h('span',{class:'arr'},'ひらくと？'));
    api.prompt('おって あなを あけたよ。ひらくと どうなる？','折って穴を開けたよ。開くと、どうなる？');
    miss+=await cards(api,qel,show,right,o=>paperSVG(4,4,o),show.length===4?2:3);
    await api.cheer('折り目のところで、反対にも穴があくね',1400);}
  api.done(miss);
}

/* ---------- せんなぞり（うんぴつ） ---------- */
const ROADS=[
 ['まっすぐ','M14 50H86','🚗','🏁'],['たて','M50 12V88','🐝','🌸'],['ななめ','M16 84L84 16','🚀','🌙'],
 ['ぎざぎざ','M10 72L28 30L46 72L64 30L82 72','🐿️','🌰'],['かいだん','M12 86H30V66H50V46H70V26H88','🐱','🐟'],
 ['なみなみ','M8 50Q19 24 30 50T52 50T74 50T96 50','🐟','🫧'],['やま','M10 78Q30 8 50 78Q70 8 90 78','🐰','🥕'],
 ['まる','M50 14A36 36 0 1 1 49.4 14','🐞','🍀'],['ぐるぐる','M50 50m0 -5a5 5 0 1 1 -1 0a11 11 0 1 0 2 0a17 17 0 1 1 -2 0a23 23 0 1 0 2 0a29 29 0 1 1 -2 0','🐌','🍓'],
 ['くねくね','M12 20H80Q90 20 90 32Q90 44 80 44H20Q10 44 10 56Q10 68 20 68H88','🚂','🏠']];
async function gameUnpitsu(api){const lv=api.lv,pools=[[0,1,2],[3,4,0,1],[5,6,3,4],[7,8,5,6],[9,8,7,6,5]].lv(lv),W0=[17,15,13,11,9].lv(lv);let miss=0;
  for(const ri of shuffle(pools).slice(0,2)){const R=ROADS[ri];
    const svg=s('svg',{viewBox:'0 0 100 100',class:'board game card'}),road=s('path',{d:R[1],fill:'none',stroke:'#E3E7DD','stroke-width':W0,'stroke-linecap':'round','stroke-linejoin':'round'});
    const mid=s('path',{d:R[1],fill:'none',stroke:'#fff','stroke-width':1.2,'stroke-dasharray':'3 3'}),done=s('path',{d:R[1],fill:'none','stroke-width':W0*.55,'stroke-linecap':'round','stroke-linejoin':'round',style:'stroke:var(--c);opacity:.55'});
    const me=s('g'),goal=s('g');svg.append(s('rect',{width:100,height:100,rx:4,fill:'#fff'}),road,mid,done,goal,me);
    stage.replaceChildren(svg);foot.replaceChildren();
    const L=road.getTotalLength(),k=Math.max(20,Math.ceil(L/1.6)),pts=[];for(let i=0;i<=k;i++){const p=road.getPointAtLength(L*i/k);pts.push([p.x,p.y]);}
    done.style.strokeDasharray=L+' '+(L+2);done.style.strokeDashoffset=L;
    const e=pts[k];goal.append(emo(R[3],e[0],e[1],11));me.append(emo(R[2],0,0,11));
    let p=0;const place=()=>{const q=pts[p];me.setAttribute('transform',`translate(${q[0]} ${q[1]})`);done.style.strokeDashoffset=L*(1-p/k);};place();
    api.prompt(`${R[0]}の みちを ゆびで なぞろう`,`${R[0]}の道を、指でなぞろう`);
    miss+=await new Promise(res=>{let down=false,active=false,off=0,m=0;
      const pt=e=>{const r=svg.getBoundingClientRect();return[(e.clientX-r.left)/r.width*100,(e.clientY-r.top)/r.height*100];};
      const adv=q=>{const cur=pts[p];if(!active){if(Math.hypot(q[0]-cur[0],q[1]-cur[1])<W0*1.1)active=true;else return;}
        let moved=false;for(let j=p+1;j<=Math.min(k,p+12);j++){if(Math.hypot(q[0]-pts[j][0],q[1]-pts[j][1])<W0*.7){p=j;moved=true;}else if(moved)break;}
        if(moved){off=0;place();if(p>=k){svg.onpointerdown=svg.onpointermove=null;res(m);}}
        else{let near=1e9;for(let j=Math.max(0,p-6);j<=Math.min(k,p+14);j++)near=Math.min(near,Math.hypot(q[0]-pts[j][0],q[1]-pts[j][1]));if(near>W0*1.3&&!off){off=1;m++;}}};
      svg.onpointerdown=e=>{e.preventDefault();down=true;try{svg.setPointerCapture(e.pointerId);}catch(_){}adv(pt(e));};
      svg.onpointermove=e=>{if(down)adv(pt(e));};svg.onpointerup=svg.onpointercancel=()=>{down=false;active=false;};
      if(TEST)window.__solve=()=>{window.__solve=null;active=true;for(let j=1;j<=k;j++)adv(pts[j]);};});
    await api.cheer(withName('じょうずに なぞれたね！'),1000);}
  api.done(Math.floor(miss/2));
}

/* ---------- ずけい：たりない ピース ---------- */
async function shapeMissing(api){const lv=api.lv;let miss=0;
  for(let q=0;q<3;q++){let base,piece,g=0;const pk=lv<=2?2:lv<=4?3:lv<=5?4:5,bn=lv<=2?7:lv<=4?9:lv<=5?11:13;
    do{base=poly(bn);const set=new Set(base.map(c=>c.join(','))),st=pick(base),pc=[st];
      while(pc.length<pk&&g++<400){const b=pick(pc),d=pick([[0,1],[1,0],[0,-1],[-1,0]]),c=[b[0]+d[0],b[1]+d[1]];if(set.has(c.join(','))&&!pc.some(x=>x[0]===c[0]&&x[1]===c[1]))pc.push(c);}
      piece=pc;}while(piece.length<pk&&g++<600);
    const R=Math.max(...base.map(c=>c[0]))+1,C=Math.max(...base.map(c=>c[1]))+1,u=88/Math.max(R,C),ox=(100-C*u)/2,oy=(100-R*u)/2,svg=s('svg',{viewBox:'0 0 100 100'});
    const inP=c=>piece.some(x=>x[0]===c[0]&&x[1]===c[1]);
    base.forEach(c=>svg.append(s('rect',{x:ox+c[1]*u,y:oy+c[0]*u,width:u,height:u,fill:inP(c)?'#fff':'#4FA36A',stroke:inP(c)?'#E5484D':'#23373B','stroke-width':inP(c)?1.4:1.2,'stroke-dasharray':inP(c)?'3 2':'none'})));
    const rk=pkey(piece),bad=new Set(lv>=3?[rk]:prots(piece)),opts=[{cs:piece}];let tries=0;
    if(lv>=3){const rot=pnorm(prot(piece));if(pkey(rot)!==rk){opts.push({cs:rot});bad.add(pkey(rot));}}
    while(opts.length<(lv>=2?4:3)&&tries++<300){const c=poly(pk),ks=lv>=3?[pkey(c)]:prots(c);if(ks.some(x=>bad.has(x)))continue;ks.forEach(x=>bad.add(x));opts.push({cs:c});}
    api.prompt('あいている ところに ぴったり はまるのは どれ？','空いているところに、ぴったりはまるのはどれ？');
    miss+=await cards(api,svg,shuffle(opts),opts[0],o=>polySVG(o.cs,'#4FA36A',4),opts.length===4?2:3);
    await api.cheer();}
  api.done(miss);
}

/* ---------- くらべる：みずの かさ ---------- */
function glassSVG(o,maxH){const svg=s('svg',{viewBox:'0 0 100 100'}),w=o.w,x=50-w/2,top=14,bot=90,hh=(bot-top)*o.h;
  svg.append(s('rect',{x,y:bot-hh,width:w,height:hh,fill:'#7FC8F0',opacity:.85}),s('path',{d:`M${x} ${top}V${bot}H${x+w}V${top}`,fill:'none',stroke:'#23373B','stroke-width':2.4,'stroke-linejoin':'round'}));return svg;}
async function cmpWater(api){const lv=api.lv,n=lv<=2?3:4;let miss=0;
  for(let q=0;q<3;q++){let gl;const wide=lv>=4&&Math.random()<.5;
    if(wide){const ws=shuffle([26,38,50,62].slice(0,n)),hh=.4+Math.random()*.3;gl=ws.map(w=>({w,h:hh,v:w*hh}));}
    else{const hs=shuffle([.25,.45,.62,.8,.92].slice(0,n));gl=hs.map(h0=>({w:40,h:h0,v:h0}));}
    const less=lv>=2&&!wide&&Math.random()<.4,want=gl.reduce((a,b)=>(less?b.v<a.v:b.v>a.v)?b:a);
    api.prompt(less?'みずが いちばん すくないのは どれ？':'みずが いちばん おおいのは どれ？',less?'水が一番少ないのはどれ？':'水が一番多いのはどれ？');
    miss+=await cards(api,null,gl,want,o=>glassSVG(o),n===4?4:3);
    await api.cheer(wide?'同じ高さなら、太いコップのほうが多いね':'',wide?1500:900);}
  api.done(miss);
}

/* ---------- すうじ：わけっこ・いくつ おおい ---------- */
async function numShare(api){const lv=api.lv;let miss=0;
  for(let q=0;q<3;q++){const k=lv<=2?2:pick([2,3]),m=1+rnd(lv<=2?3:4),N=k*m,e=pick(['🍪','🍬','🍓','🍙','🍎','🍩']),fs=shuffle(['🐰','🐻','🐱','🐶','🐼']).slice(0,k);
    const svg=s('svg',{viewBox:'0 0 200 90'}),sp=Math.min(18,184/N);for(let j=0;j<N;j++)svg.append(emo(e,100+(j-(N-1)/2)*sp,22,Math.min(16,sp*.95)));
    fs.forEach((f,i)=>{const x=100+(i-(k-1)/2)*52;svg.append(emo(f,x,62,24),s('ellipse',{cx:x,cy:82,rx:18,ry:4,fill:'#E3E7DD'}));});
    stage.replaceChildren(h('div',{class:'qa'},h('div',{class:'qa-q card'},svg)));
    api.prompt(`${N}こを ${k}にんで おなじ かずずつ わけると、ひとり なんこ？`,`${N}個を${k}人で、同じ数ずつ分けると、ひとり何個？`);
    miss+=await ask(api,numChoices(m,6),m,null,'num');await api.cheer(`ひとり${m}個ずつだね`,1200);}
  api.done(miss);
}
const PAIRS2=[['🐰','うさぎ','🥕','にんじん'],['🐶','いぬ','🦴','ほね'],['🐵','おさる','🍌','ばなな'],['👦','こども','🎈','ふうせん'],['🐱','ねこ','🐟','おさかな'],['🐻','くま','🍯','はちみつ']];
async function numMore(api){const lv=api.lv;let miss=0;
  for(let q=0;q<3;q++){const P=pick(PAIRS2),a=2+rnd(lv<=2?4:6);let b;do{b=1+rnd(a+2);}while(b===a);const need=lv>=3&&b<a;
    const svg=s('svg',{viewBox:'0 0 200 80'}),n=Math.max(a,b),sp=Math.min(22,190/n);
    for(let j=0;j<a;j++)svg.append(emo(P[0],100+(j-(n-1)/2)*sp,20,Math.min(18,sp*.9)));for(let j=0;j<b;j++)svg.append(emo(P[2],100+(j-(n-1)/2)*sp,58,Math.min(18,sp*.9)));
    stage.replaceChildren(h('div',{class:'qa'},h('div',{class:'qa-q card'},svg)));
    const big=a>b?[P[1],'',a]:[P[3],'',b],small=a>b?P[3]:P[1],d=Math.abs(a-b);
    if(need)api.prompt(`${P[1]} みんなに 1こずつ ${P[3]}を あげるには、あと いくつ いる？`,`${P[1]}みんなに、ひとつずつ${P[3]}をあげるには、あといくつ要る？`);
    else api.prompt(`${big[0]}は ${small}より いくつ おおい？`,`${big[0]}は、${small}より、いくつ多い？`);
    miss+=await ask(api,numChoices(d,6),d,null,'num');await api.cheer(`${d}個だね`,1000);}
  api.done(miss);
}

/* ---------- きおく：すうじ（すうしょう）・いろと かたち ---------- */
async function memDigits(api){const len=[2,3,3,4,4,5,6,7,8,9].lv(api.lv);let miss=0;
  const slots=h('div',{class:'wslots'}),pad=h('div',{class:'kpad'});const keys=[];
  for(let d=1;d<=9;d++){const b=h('button',{type:'button',class:'choice num kp'},d);keys.push(b);pad.append(b);}
  stage.replaceChildren(h('div',{class:'reveal'},h('div',{class:'pic emo'},'👂'),slots));foot.replaceChildren(pad);
  for(let r=0;r<2;r++){const seq=[];while(seq.length<len){const x=1+rnd(9);if(seq[seq.length-1]!==x)seq.push(x);}
    for(;;){slots.replaceChildren(...seq.map(()=>h('span',{class:'wslot'})));keys.forEach(b=>{b.onclick=null;b.removeAttribute('data-r');});
      await api.prompt('いう すうじを おぼえてね','言う数字を、覚えてね',300);
      for(const d of seq){if(!S.set.voice){slots.children[seq.indexOf(d)].textContent=d;}await Promise.all([api.say(String(d),{rate:1}),api.wait(650)]);}
      if(!S.set.voice){await api.wait(1500);[...slots.children].forEach(x=>x.textContent='');}
      api.prompt('おなじ じゅんに おしてね','同じ順に押してね');
      const ok=await new Promise(res=>{let k=0;const mark=()=>{if(TEST)keys.forEach((b,i)=>b.toggleAttribute('data-r',i+1===seq[k]));};mark();
        keys.forEach((b,i)=>{b.onclick=()=>{if(i+1===seq[k]){slots.children[k].textContent=seq[k];slots.children[k].classList.add('on');k++;tone(600+k*60,0,.1,.06);if(k===seq.length){keys.forEach(x=>{x.onclick=null;x.removeAttribute('data-r');});res(true);}else mark();}
          else{keys.forEach(x=>{x.onclick=null;x.removeAttribute('data-r');});res(false);}};});});
      if(ok)break;miss++;sfx.no();await api.wait(800);}
    await api.cheer();}
  api.done(miss);
}
async function memColor(api){const k=[2,3,3,4,4,5,5,6,6,6].lv(api.lv),MC=TOK_COL.concat(['#EE6FB8','#23373B','#9C6430']);let miss=0;
  for(let r=0;r<2;r++){const shapes=shuffle([0,1,2,4,5,6]).slice(0,k),cols=shuffle(MC).slice(0,k);
    const svg=s('svg',{viewBox:`0 0 ${k*30} 34`});shapes.forEach((sh,i)=>svg.append(shp(sh,cols[i],15+i*30,17,12)));
    stage.replaceChildren(h('div',{class:'qa'},h('div',{class:'qa-q card'},svg)));foot.replaceChildren();
    await api.prompt('かたちと いろを おぼえてね','形と色を覚えてね',1800+k*500);
    stage.replaceChildren(h('div',{class:'irow'},h('span',{class:'q'},'？')));await api.wait(500);
    const i=rnd(k),qs=s('svg',{viewBox:'0 0 34 34'});qs.append(shp(shapes[i],'#FFFFFF',17,17,12));
    stage.replaceChildren(h('div',{class:'qa'},h('div',{class:'qa-q card'},qs)));
    api.prompt(`この ${SHAPES[shapes[i]]}は なにいろ だった？`,`この${SHAPES_S[shapes[i]]}は、何色だった？`);
    const right=cols[i],ops=shuffle([right].concat(shuffle(cols.filter(c=>c!==right)).slice(0,2).concat(k<3?shuffle(TOK_COL.filter(c=>!cols.includes(c))).slice(0,3-k):[])).slice(0,3));
    miss+=await ask(api,shuffle([...new Set([right].concat(ops))].slice(0,3)),right,c=>s('svg',{viewBox:'0 0 30 30',width:34,height:34},shp(0,c,15,15,11)),'pic');
    await api.cheer();}
  api.done(miss);
}

/* ---------- きせつ：そだつと なに？・どこに すんでる？ ---------- */
const PL={umi:['🌊','うみ'],sabaku:['🏜️','さばく'],yama:['⛰️','やま'],mori:['🌳','もり'],kori:['🧊','こおりの くに'],boku:['🏡','ぼくじょう'],hana:['🌼','はなばたけ'],ike:['💧','いけ']};
const GROW=[['🐛','いもむし',['🦋','ちょうちょ'],[['🐝','はち'],['🐌','かたつむり']]],['🐣','ひよこ',['🐔','にわとり'],[['🐶','いぬ'],['🐟','さかな']]],
  ['🌰','どんぐり',['🌳','き'],[['🌻','ひまわり'],['🍄','きのこ']]],['🥚','たまご',['🐣','ひよこ'],[['🐶','こいぬ'],['🐱','こねこ']]],['👶','あかちゃん',['🧒','こども'],[['🐣','ひよこ'],['🌳','き']]]];
const HOME=[['🐟','さかな','umi',['sabaku','yama']],['🐧','ぺんぎん','kori',['sabaku','mori']],['🐪','らくだ','sabaku',['kori','umi']],['🐿️','りす','mori',['umi','sabaku']],
  ['🐄','うし','boku',['umi','kori']],['🐝','はち','hana',['umi','sabaku']],['🐸','かえる','ike',['sabaku','kori']],['🦅','わし','yama',['sabaku','kori']]];
async function seasonGrow(api){let miss=0;
  for(const g of shuffle(GROW).slice(0,3)){const ops=shuffle([g[2]].concat(g[3]));
    stage.replaceChildren(h('div',{class:'reveal'},h('div',{class:'pic emo'},g[0]),h('div',{class:'word'},g[1])));
    api.prompt(`${g[1]}が そだつと なにに なる？`,`${g[1]}が育つと、何になる？`);
    miss+=await ask(api,ops,g[2],o=>[h('span',{class:'emo'},o[0]),' '+o[1]],'seas',true);foot.replaceChildren();await api.cheer(`${g[1]}は、${g[2][1]}になるね`,1200);}
  api.done(miss);
}
async function seasonHome(api){let miss=0;
  for(const g0 of shuffle(HOME).slice(0,3)){const g=[g0[0],g0[1],PL[g0[2]]],ops=shuffle([g[2]].concat(g0[3].map(k=>PL[k])));
    stage.replaceChildren(h('div',{class:'reveal'},h('div',{class:'pic emo'},g[0]),h('div',{class:'word'},g[1])));
    api.prompt(`${g[1]}は どこに すんでる？`,`${g[1]}は、どこに住んでる？`);
    miss+=await ask(api,ops,g[2],o=>[h('span',{class:'emo'},o[0]),' '+o[1]],'seas',true);foot.replaceChildren();await api.cheer(`${g[1]}は、${g[2][1]}に住んでるね`,1200);}
  api.done(miss);
}
