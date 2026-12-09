/* ================= ことば・カードのデータ ================= */
const VOC={
animal:{n:'どうぶつ',s:'動物',w:[['🐶','いぬ'],['🐱','ねこ'],['🐭','ねずみ'],['🐰','うさぎ'],['🦊','きつね'],['🐻','くま'],['🐼','ぱんだ','パンダ'],['🐨','こあら','コアラ'],['🐯','とら'],['🦁','らいおん','ライオン'],['🐮','うし'],['🐷','ぶた'],['🐵','さる'],['🐘','ぞう'],['🦒','きりん'],['🦓','しまうま'],['🐴','うま'],['🐑','ひつじ'],['🐪','らくだ'],['🦘','かんがるー','カンガルー'],['🦛','かば'],['🦏','さい'],['🦔','はりねずみ'],['🦌','しか'],['🐺','おおかみ'],['🐗','いのしし'],['🐸','かえる'],['🐢','かめ'],['🐍','へび'],['🐊','わに']]},
bird:{n:'とり',s:'鳥',w:[['🐔','にわとり'],['🐥','ひよこ'],['🐧','ぺんぎん','ペンギン'],['🦆','かも'],['🦉','ふくろう'],['🦅','わし'],['🦜','おうむ'],['🦩','ふらみんご','フラミンゴ'],['🦚','くじゃく'],['🦢','はくちょう'],['🕊️','はと'],['🦃','しちめんちょう']]},
bug:{n:'むし',s:'虫',w:[['🐜','あり'],['🐝','はち'],['🦋','ちょうちょ'],['🐞','てんとうむし'],['🐛','いもむし'],['🦗','こおろぎ'],['🕷️','くも'],['🐌','かたつむり'],['🦟','か','蚊'],['🦂','さそり']]},
sea:{n:'うみの いきもの',s:'海の生き物',w:[['🐟','さかな'],['🐠','ねったいぎょ'],['🐡','ふぐ'],['🦈','さめ'],['🐬','いるか'],['🐳','くじら'],['🐙','たこ'],['🦑','いか'],['🦀','かに'],['🦐','えび'],['🐚','かいがら'],['🦞','ざりがに'],['🦦','らっこ']]},
veg:{n:'やさい',s:'野菜',w:[['🥕','にんじん'],['🌽','とうもろこし'],['🍆','なす'],['🍅','とまと','トマト'],['🥦','ぶろっこりー','ブロッコリー'],['🥒','きゅうり'],['🥬','はくさい'],['🧅','たまねぎ'],['🧄','にんにく'],['🥔','じゃがいも'],['🍠','さつまいも'],['🍄','きのこ'],['🎃','かぼちゃ'],['🌶️','とうがらし']]},
fruit:{n:'くだもの',s:'果物',w:[['🍎','りんご'],['🍊','みかん'],['🍋','れもん','レモン'],['🍌','ばなな','バナナ'],['🍇','ぶどう'],['🍓','いちご'],['🍑','もも','桃'],['🍒','さくらんぼ'],['🍉','すいか'],['🥝','きうい','キウイ'],['🍍','ぱいなっぷる','パイナップル'],['🍈','めろん','メロン'],['🍐','ようなし','洋梨'],['🥭','まんごー','マンゴー'],['🌰','くり','栗']]},
food:{n:'たべもの',s:'食べ物',w:[['🍙','おにぎり'],['🍞','ぱん','パン'],['🍚','ごはん'],['🍜','らーめん','ラーメン'],['🍝','すぱげってぃ','スパゲッティ'],['🍛','かれー','カレー'],['🍣','すし','お寿司'],['🍔','はんばーがー','ハンバーガー'],['🍟','ぽてと','ポテト'],['🍕','ぴざ','ピザ'],['🥚','たまご'],['🧀','ちーず','チーズ'],['🍰','けーき','ケーキ'],['🍩','どーなつ','ドーナツ'],['🍪','くっきー','クッキー'],['🍫','ちょこれーと','チョコレート'],['🍦','そふとくりーむ','ソフトクリーム'],['🍮','ぷりん','プリン'],['🍡','だんご'],['🥞','ほっとけーき','ホットケーキ'],['🥛','ぎゅうにゅう'],['🍱','おべんとう']]},
vehicle:{n:'のりもの',s:'乗り物',w:[['🚗','くるま'],['🚌','ばす','バス'],['🚒','しょうぼうしゃ'],['🚑','きゅうきゅうしゃ'],['🚓','ぱとかー','パトカー'],['🚜','とらくたー','トラクター'],['🚲','じてんしゃ'],['🚂','きしゃ','汽車'],['🚄','しんかんせん'],['🚃','でんしゃ'],['✈️','ひこうき'],['🚀','ろけっと','ロケット'],['🚁','へりこぷたー','ヘリコプター'],['⛵','よっと','ヨット'],['🚢','ふね','船'],['🏍️','ばいく','バイク'],['🚚','とらっく','トラック'],['🚕','たくしー','タクシー']]},
tool:{n:'みのまわりの もの',s:'身の回りの物',w:[['✂️','はさみ'],['✏️','えんぴつ'],['📖','ほん','本'],['🔑','かぎ','鍵'],['☂️','かさ','傘'],['⏰','とけい'],['📱','でんわ'],['🪑','いす'],['🛏️','べっど','ベッド'],['🚪','どあ','ドア'],['🧹','ほうき'],['🧺','かご'],['🔨','かなづち'],['🕯️','ろうそく'],['🧼','せっけん'],['👓','めがね'],['🎒','かばん'],['👟','くつ','靴'],['👕','しゃつ','シャツ'],['🧦','くつした'],['🧤','てぶくろ'],['🧣','まふらー','マフラー'],['👒','ぼうし'],['🥄','すぷーん','スプーン'],['🍴','ふぉーく','フォーク'],['🥢','はし','お箸']]},
nature:{n:'しぜん',s:'自然',w:[['☀️','たいよう'],['☁️','くも','雲'],['☔','あめ','雨'],['⛄','ゆきだるま'],['⚡','かみなり'],['🌈','にじ','虹'],['🌙','つき','月'],['⭐','ほし','星'],['🌊','なみ','波'],['🔥','ひ','火'],['🌋','かざん'],['⛰️','やま','山'],['🌲','き','木'],['🌸','さくら'],['🌻','ひまわり'],['🌷','ちゅーりっぷ','チューリップ'],['🍁','もみじ'],['🍀','くろーばー','クローバー'],['🌵','さぼてん','サボテン']]}
};
const COLORS=[['#E5484D','あか','赤'],['#3B93CF','あお','青'],['#F6C83B','きいろ','黄色'],['#4FA36A','みどり','緑'],['#F58A4B','おれんじ','オレンジ'],['#EE6FB8','ぴんく','ピンク'],['#8B6FD6','むらさき','紫'],['#8C6E54','ちゃいろ','茶色'],['#FFFFFF','しろ','白'],['#23373B','くろ','黒']];
const SHAPES=['まる','さんかく','しかく','ながしかく','ほし','はーと','ひしがた','だえん'];
const SHAPES_S=['丸','三角','四角','長四角','星','ハート','ひし形','楕円'];
const TOK_COL=['#E5484D','#3B93CF','#F4A62A','#4FA36A','#8B6FD6'];
const FLAGS=[['🇯🇵','にほん','日本'],['🇺🇸','アメリカ'],['🇨🇳','ちゅうごく','中国'],['🇰🇷','かんこく','韓国'],['🇬🇧','イギリス'],['🇫🇷','フランス'],['🇩🇪','ドイツ'],['🇮🇹','イタリア'],['🇨🇦','カナダ'],['🇧🇷','ブラジル'],['🇦🇺','オーストラリア'],['🇮🇳','インド'],['🇪🇸','スペイン'],['🇷🇺','ロシア'],['🇲🇽','メキシコ'],['🇪🇬','エジプト'],['🇹🇭','タイ'],['🇨🇭','スイス'],['🇸🇪','スウェーデン'],['🇬🇷','ギリシャ'],['🇹🇷','トルコ'],['🇻🇳','ベトナム'],['🇮🇩','インドネシア'],['🇵🇭','フィリピン'],['🇳🇱','オランダ'],['🇦🇷','アルゼンチン'],['🇰🇪','ケニア'],['🇿🇦','みなみアフリカ','南アフリカ'],['🇳🇿','ニュージーランド'],['🇫🇮','フィンランド'],['🇳🇴','ノルウェー'],['🇵🇹','ポルトガル'],['🇧🇪','ベルギー'],['🇯🇲','ジャマイカ'],['🇲🇳','モンゴル'],['🇳🇵','ネパール'],['🇵🇪','ペルー'],['🇸🇬','シンガポール'],['🇲🇾','マレーシア'],['🇸🇦','サウジアラビア']];
const SEAS=[['🌸','はる','春'],['🌻','なつ','夏'],['🍁','あき','秋'],['⛄','ふゆ','冬']];
const SITEMS=[['🌸','さくら',0],['🌷','ちゅーりっぷ',0,'チューリップ'],['🎎','ひなまつり',0,'ひな祭り'],['🎏','こいのぼり',0],['🦋','ちょうちょ',0],['🍓','いちご',0],['🎒','にゅうがくしき',0,'入学式'],
 ['🌻','ひまわり',1],['🍉','すいか',1],['🍧','かきごおり',1,'かき氷'],['🎆','はなび',1,'花火'],['🎋','たなばた',1,'七夕'],['🎐','ふうりん',1,'風鈴'],['🏖️','うみあそび',1,'海遊び'],['👒','むぎわらぼうし',1,'麦わら帽子'],
 ['🍁','もみじ',2],['🎑','おつきみ',2,'お月見'],['🌰','くり',2,'栗'],['🍠','やきいも',2,'焼き芋'],['🍄','きのこ',2],['🎃','はろうぃん',2,'ハロウィン'],['🌾','いねかり',2,'稲刈り'],['🍇','ぶどう',2],
 ['⛄','ゆきだるま',3,'雪だるま'],['🎄','くりすます',3,'クリスマス'],['🎍','おしょうがつ',3,'お正月'],['👹','せつぶん',3,'節分'],['🧤','てぶくろ',3,'手袋'],['🍊','みかん',3],['⛷️','すきー',3,'スキー'],['🧣','まふらー',3,'マフラー']];
const EVENTS=[['🎍','おしょうがつ',1,'お正月'],['👹','せつぶん',2,'節分'],['🎎','ひなまつり',3,'ひな祭り'],['🎒','にゅうがくしき',4,'入学式'],['🎏','こどものひ',5,'こどもの日'],['☔','つゆ',6,'梅雨'],['🎋','たなばた',7,'七夕'],['🎆','はなびたいかい',8,'花火大会'],['🎑','おつきみ',9,'お月見'],['🎃','はろうぃん',10,'ハロウィン'],['👘','しちごさん',11,'七五三'],['🎄','くりすます',12,'クリスマス']];
const PREFD=/*PREF*/{};
const PN=[,'ほっかいどう','あおもりけん','いわてけん','みやぎけん','あきたけん','やまがたけん','ふくしまけん','いばらきけん','とちぎけん','ぐんまけん','さいたまけん','ちばけん','とうきょうと','かながわけん','にいがたけん','とやまけん','いしかわけん','ふくいけん','やまなしけん','ながのけん','ぎふけん','しずおかけん','あいちけん','みえけん','しがけん','きょうとふ','おおさかふ','ひょうごけん','ならけん','わかやまけん','とっとりけん','しまねけん','おかやまけん','ひろしまけん','やまぐちけん','とくしまけん','かがわけん','えひめけん','こうちけん','ふくおかけん','さがけん','ながさきけん','くまもとけん','おおいたけん','みやざきけん','かごしまけん','おきなわけん'];
const PK=[,'北海道','青森県','岩手県','宮城県','秋田県','山形県','福島県','茨城県','栃木県','群馬県','埼玉県','千葉県','東京都','神奈川県','新潟県','富山県','石川県','福井県','山梨県','長野県','岐阜県','静岡県','愛知県','三重県','滋賀県','京都府','大阪府','兵庫県','奈良県','和歌山県','鳥取県','島根県','岡山県','広島県','山口県','徳島県','香川県','愛媛県','高知県','福岡県','佐賀県','長崎県','熊本県','大分県','宮崎県','鹿児島県','沖縄県'];
const REGIONS=[{n:'ほっかいどう・とうほく',s:'北海道と東北',ids:[1,2,3,4,5,6,7]},{n:'かんとう',s:'関東',ids:[8,9,10,11,12,13,14]},{n:'ちゅうぶ',s:'中部',ids:[15,16,17,18,19,20,21,22,23]},
  {n:'きんき',s:'近畿',ids:[24,25,26,27,28,29,30]},{n:'ちゅうごく・しこく',s:'中国と四国',ids:[31,32,33,34,35,36,37,38,39]},{n:'きゅうしゅう・おきなわ',s:'九州と沖縄',ids:[40,41,42,43,44,45,46,47]}];
const W=(()=>{const seen={},out=[];for(const k in VOC)for(const w of VOC[k].w){if(seen[w[1]])continue;seen[w[1]]=1;out.push(w);}return out;})();
const MEMO=VOC.animal.w.concat(VOC.fruit.w,VOC.vehicle.w,VOC.sea.w).map(w=>w[0]);
const sayOf=w=>w[2]||w[1];

/* ================= 共通の部品 ================= */
function ask(api,opts,right,mk,cls,col){
  return new Promise(res=>{let miss=0,lock=false;
    foot.replaceChildren(h('div',{class:'choices'+(col?' col':'')},opts.map(o=>{const b=h('button',{class:'choice '+(cls||''),type:'button'},mk?mk(o):String(o));
      if(TEST&&o===right)b.dataset.r=1;
      b.onclick=()=>{if(lock)return;if(o===right){lock=true;b.classList.add('right');markSeen(right);res(miss);}else{if(!miss)redoKeep(api,'ask',{st:[...stage.childNodes].map(n=>n.cloneNode(true)),opts:opts.slice(),right,mk,cls,col});miss++;b.classList.add('wrong');b.disabled=true;sfx.no();}};
      return b;})));});
}
function cards(api,q,opts,right,mk,cols){
  return new Promise(res=>{let miss=0,lock=false;
    const grid=h('div',{class:'qa-o',style:`--n:${cols||opts.length}`},opts.map(o=>{const b=h('button',{class:'ocard',type:'button'},mk(o));
      if(TEST&&o===right)b.dataset.r=1;
      b.onclick=()=>{if(lock)return;if(o===right){lock=true;b.classList.add('right');markSeen(right);res(miss);}else{if(!miss)redoKeep(api,'cards',{q:cloneQ(q),opts:opts.slice(),right,mk,cols});miss++;b.classList.add('wrong');b.disabled=true;sfx.no();
        /* 2かい まちがえたら、こたえの ふだが そっと ゆれて おしえる（まちがいつづけて いやに ならない ように） */
        if(miss>=2&&opts.length>=4){const rb=[...grid.children][opts.indexOf(right)];if(rb)rb.classList.add('hintme');}}};
      return b;}));
    if(!q&&opts.length===3)grid.classList.add('n3');
    stage.replaceChildren(h('div',{class:'qa'+(q?'':' solo')},q?h('div',{class:'qa-q'},q):null,grid));foot.replaceChildren();});
}
const pic=(o,name)=>[h('span',{class:'big emo'},o[0]),name?h('span',{class:'nm'},o[1]):null];
function shp(k,col,cx,cy,r){const a={fill:col,stroke:'rgba(35,55,59,.4)','stroke-width':r*.07,'stroke-linejoin':'round'};
  if(k===0)return s('circle',Object.assign({cx,cy,r},a));
  if(k===1)return s('path',Object.assign({d:`M${cx} ${cy-r}L${cx+r*.95} ${cy+r*.75}H${cx-r*.95}Z`},a));
  if(k===2)return s('rect',Object.assign({x:cx-r*.85,y:cy-r*.85,width:r*1.7,height:r*1.7,rx:r*.08},a));
  if(k===3)return s('rect',Object.assign({x:cx-r,y:cy-r*.55,width:r*2,height:r*1.1,rx:r*.08},a));
  if(k===4){let d='';for(let i=0;i<10;i++){const rr=i%2?r*.45:r,t=-Math.PI/2+i*Math.PI/5;d+=(i?'L':'M')+(cx+rr*Math.cos(t)).toFixed(1)+' '+(cy+rr*Math.sin(t)).toFixed(1);}return s('path',Object.assign({d:d+'Z'},a));}
  if(k===5)return s('path',Object.assign({d:`M${cx} ${cy+r*.85}C${cx-r*1.5} ${cy-r*.1} ${cx-r*.6} ${cy-r*1.15} ${cx} ${cy-r*.35}C${cx+r*.6} ${cy-r*1.15} ${cx+r*1.5} ${cy-r*.1} ${cx} ${cy+r*.85}Z`},a));
  if(k===6)return s('path',Object.assign({d:`M${cx} ${cy-r}L${cx+r*.7} ${cy}L${cx} ${cy+r}L${cx-r*.7} ${cy}Z`},a));
  return s('ellipse',Object.assign({cx,cy,rx:r,ry:r*.6},a));}
function gridSVG(n,g){const svg=s('svg',{viewBox:'-4 -4 108 108'}),cs=100/n;
  g.forEach((k,i)=>svg.append(s('rect',{x:(i%n)*cs,y:Math.floor(i/n)*cs,width:cs,height:cs,fill:k||'#fff',stroke:'#23373B','stroke-width':1.2})));return svg;}
const _pb={};
function pbox(id){if(_pb[id])return _pb[id];const m=PREFD[id].d.match(/-?\d+/g).map(Number);let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;
  for(let i=0;i<m.length;i+=2){x0=Math.min(x0,m[i]);x1=Math.max(x1,m[i]);y0=Math.min(y0,m[i+1]);y1=Math.max(y1,m[i+1]);}
  return _pb[id]={x:x0,y:y0,w:x1-x0,h:y1-y0};}
function prefShape(id){const b=pbox(id),k=80/Math.max(b.w,b.h);
  return s('path',{d:PREFD[id].d,fill:'#4FA36A',stroke:'#23373B','stroke-width':1.4/k,'stroke-linejoin':'round',transform:`translate(${50-(b.x+b.w/2)*k} ${50-(b.y+b.h/2)*k}) scale(${k})`});}

/* ================= カード（フラッシュ） ================= */
function decks(){const d=[];
  for(const k in VOC)d.push({n:VOC[k].n,s:VOC[k].s,it:VOC[k].w.map(w=>({e:w[0],name:w[1],say:sayOf(w)}))});
  d.splice(2,0,{n:'いろ',s:'色',it:COLORS.map(c=>({svg:()=>shp(0,c[0],50,50,38),name:c[1],say:c[2]}))});
  d.splice(5,0,{n:'かたち',s:'形',it:SHAPES.map((n,i)=>({svg:()=>shp(i,'#3B93CF',50,50,38),name:n,say:SHAPES_S[i]}))});
  d.splice(8,0,{n:'せかいの こっき',s:'世界の国旗',it:FLAGS.slice(0,20).map(f=>({e:f[0],name:f[1],say:sayOf(f)}))});
  d.push({n:'きせつの ぎょうじ',s:'季節の行事',it:EVENTS.map(e=>({e:e[0],name:e[1],say:e[3]||e[1]}))});
  d.splice(11,0,{n:'おかね',s:'お金',it:MONEY.map(m=>({svg:()=>moneyPic(m[0]),name:m[1],say:m[2]}))});
  REGIONS.forEach((r,i)=>d.splice(3+i*2,0,{n:r.n,s:r.s,it:r.ids.map(id=>({svg:()=>prefShape(id),name:PN[id],say:PK[id]}))}));
  return d;}
function cardFace(it){return it.e?h('div',{class:'fc-e emo'},it.e):h('div',{class:'fc-s'},s('svg',{viewBox:'0 0 100 100'},it.svg()));}
async function gameFlash(api){
  const D=decks(),deck=D[(S.rot.flash||0)%D.length];S.rot.flash=(S.rot.flash||0)+1;save();
  const n=Math.max(4,Math.min([10,12,15,18,20].lv(api.lv),deck.it.length-2)),rate=[1.1,1.25,1.4,1.6,1.8].lv(api.lv);
  const show=shuffle(deck.it).slice(0,n),rest=deck.it.filter(x=>!show.includes(x));
  const face=h('div',{class:'fc'}),bar=h('div',{class:'fc-bar'},h('i'));
  stage.replaceChildren(h('div',{class:'fcwrap'},face,bar));foot.replaceChildren();
  await api.prompt(deck.n,(deck.s||deck.n)+'。よく見ててね',700);
  for(let i=0;i<show.length;i++){const it=show[i];if(it.e)markSeen([it.e]);
    face.replaceChildren(cardFace(it),h('div',{class:'fc-n'},it.name));bar.firstChild.style.width=((i+1)/show.length*100)+'%';
    await Promise.all([api.say(it.say||it.name,{rate}),api.wait(650)]);await api.wait(110);}
  let miss=0;
  for(let q=0;q<2&&rest.length;q++){const r=pick(show),ops=shuffle([r].concat(shuffle(rest).slice(0,api.lv>=2?2:1)));
    api.prompt('でてきたのは どれ？','出てきたのはどれ？');
    miss+=await cards(api,null,ops,r,o=>[cardFace(o),h('span',{class:'nm'},o.name)]);
    await api.cheer(r.say||r.name);}
  api.done(miss);
}

/* ================= ドッツ ================= */
function dotCard(n){const svg=s('svg',{viewBox:'0 0 100 100',class:'dotc'});svg.append(s('rect',{x:1,y:1,width:98,height:98,rx:6,fill:'#fff',stroke:'#D7DDCF','stroke-width':1.5}));
  const r=n<=10?5.2:n<=20?4.2:n<=35?3.4:2.8,pts=[];let guard=0;
  while(pts.length<n&&guard++<6000){const x=9+Math.random()*82,y=9+Math.random()*82;if(pts.every(p=>Math.hypot(p[0]-x,p[1]-y)>r*2.25))pts.push([x,y]);}
  pts.forEach(p=>svg.append(s('circle',{cx:p[0],cy:p[1],r,fill:'#E5484D'})));return svg;}
async function gameDots(api){
  const max=[10,20,30,40,50,60,80,100].lv(api.lv),st=(S.rot.dots||0)%max;S.rot.dots=st+3;save();
  const seq=[];for(let i=0;i<6;i++)seq.push((st+i)%max+1);
  const box=h('div',{class:'board'});stage.replaceChildren(box);foot.replaceChildren();
  await api.prompt('てんの かずを みててね','点の数を見ててね',600);
  for(const n of seq){box.replaceChildren(dotCard(n));await Promise.all([api.say(String(n),{rate:1.15}),api.wait(750)]);await api.wait(140);}
  let miss=0;
  for(let q=0;q<2;q++){const a=pick(seq);let b,g=0;do{b=1+rnd(max);}while((Math.abs(a-b)<(api.lv===1?3:2)||Math.abs(a-b)>Math.max(4,a*.6))&&g++<80);if(b===a)b=a>3?a-3:a+3;
    api.prompt(`${a}は どっち？`,`${a}はどっち？`);
    miss+=await cards(api,null,shuffle([a,b]),a,o=>dotCard(o));
    await api.cheer(String(a));}
  api.done(miss);
}

/* ================= きおく ================= */
function gameMemory(api){const m=[memWhere,memSeq,memDigits,memPairs,memColor,memSimon,memGone],f=m[(S.rot.mem||0)%m.length];S.rot.mem=(S.rot.mem||0)+1;save();return f(api);}
async function memWhere(api){const cfg=[[2,2,2],[2,2,3],[3,3,3],[3,3,4],[3,3,5],[4,4,6],[4,4,7],[4,4,8],[5,5,9],[5,5,10]].lv(api.lv),R=cfg[0],C=cfg[1],k=cfg[2],hold=[3200,3000,3000,2800,2800,2800,2700,2600,2600,2500].lv(api.lv);let miss=0;
  for(let round=0;round<2;round++){
    const cells=shuffle(Array.from({length:R*C},(_,i)=>i)).slice(0,k),items=shuffle(MEMO).slice(0,k),els=[];
    const grid=h('div',{class:'mgrid board',style:`--n:${C}`});
    for(let i=0;i<R*C;i++){const j=cells.indexOf(i),b=h('button',{class:'mcell',type:'button'},h('span',{class:'emo'},j>=0?items[j]:''));els.push(b);grid.append(b);}
    stage.replaceChildren(grid);foot.replaceChildren();
    await api.prompt('どこに なにが あるか おぼえてね','どこに何があるか、覚えてね',hold);
    els.forEach(b=>b.classList.add('hide'));
    for(const j of shuffle(items.map((_,x)=>x)).slice(0,Math.min(k,2))){
      foot.replaceChildren(h('div',{class:'note'},h('span',{class:'emo',style:'font-size:44px;line-height:1'},items[j]),'は どこ？'));
      api.prompt('どこに あったかな？','どこにあったかな？');
      miss+=await new Promise(res=>{let m=0;els.forEach((b,i)=>{if(TEST)b.toggleAttribute('data-r',i===cells[j]);
        b.onclick=()=>{if(i===cells[j]){b.classList.remove('hide');b.classList.add('ok');els.forEach(x=>{x.onclick=null;x.removeAttribute('data-r');});res(m);}
          else if(b.classList.contains('hide')){m++;sfx.no();b.classList.remove('wob');void b.offsetWidth;b.classList.add('wob');}};});});
      await api.cheer();}
  }
  api.done(miss);
}
function memPairs(api){const np=[2,3,4,5,6,8,9,10,11,12].lv(api.lv),cols=np===2?2:np===3?3:4;
  const em=shuffle(MEMO).slice(0,np),deck=shuffle(em.concat(em));let open=[],found=0,bad=0,lock=false;
  api.prompt('おなじ えを 2まい みつけよう','同じ絵を2枚見つけよう');
  const grid=h('div',{class:'mgrid board',style:`--n:${cols}`}),bs=[];
  deck.forEach(e=>{const b=h('button',{class:'mcell hide',type:'button'},h('span',{class:'emo'},e));bs.push(b);
    b.onclick=()=>{if(lock||!b.classList.contains('hide'))return;b.classList.remove('hide');sfx.tick();open.push(b);
      if(open.length<2)return;const x=open[0],y=open[1];open=[];
      if(x.textContent===y.textContent){x.classList.add('ok');y.classList.add('ok');found++;if(found===np)api.cheer(null,700).then(()=>api.done(Math.max(0,bad-np)));}
      else{bad++;lock=true;api.later(()=>{x.classList.add('hide');y.classList.add('hide');lock=false;},900);}};
    grid.append(b);});
  stage.replaceChildren(grid);foot.replaceChildren();
  if(TEST)window.__solve=()=>{window.__solve=null;em.forEach(e=>bs.filter(b=>b.textContent===e).forEach(b=>b.click()));};
}
async function memSimon(api){const n=api.lv>=4?3:2,len=[2,3,4,4,5,6,7,8,9,10].lv(api.lv);let miss=0;
  const cols=['#E5484D','#3B93CF','#F6C83B','#4FA36A','#8B6FD6','#F58A4B','#EE6FB8','#2BB5A5','#8C6E54'];
  const grid=h('div',{class:'mgrid board',style:`--n:${n}`}),pads=[];
  for(let i=0;i<n*n;i++){const b=h('button',{class:'pad',type:'button',style:`--pc:${cols[i]}`});pads.push(b);grid.append(b);}
  stage.replaceChildren(grid);foot.replaceChildren();
  const flash=async i=>{pads[i].classList.add('lit');tone(330+i*70,0,.3,.1);await api.wait(430);pads[i].classList.remove('lit');await api.wait(190);};
  for(let round=0;round<2;round++){const seq=[];for(let i=0;i<len;i++){let x;do{x=rnd(n*n);}while(seq.length&&x===seq[seq.length-1]);seq.push(x);}
    for(let tries=0;;tries++){
      pads.forEach(p=>{p.onclick=null;});
      await api.prompt('ひかる じゅんばんを おぼえてね','光る順番を覚えてね',500);
      for(const i of seq)await flash(i);
      api.prompt('おなじ じゅんばんで おしてね','同じ順番で押してね');
      const ok=await new Promise(res=>{let k=0;const mark=()=>{if(TEST)pads.forEach((p,i)=>p.toggleAttribute('data-r',i===seq[k]));};mark();
        pads.forEach((p,i)=>{p.onclick=()=>{tone(330+i*70,0,.25,.1);p.classList.add('lit');setTimeout(()=>p.classList.remove('lit'),200);
          if(i===seq[k]){k++;if(k===seq.length){pads.forEach(x=>{x.onclick=null;x.removeAttribute('data-r');});res(true);}else mark();}
          else{pads.forEach(x=>{x.onclick=null;x.removeAttribute('data-r');});res(false);}};});});
      if(ok)break;miss++;sfx.no();await api.wait(800);}
    await api.cheer();}
  api.done(miss);
}
async function memGone(api){const k=[3,3,4,5,6,7,8,9,10,10].lv(api.lv);let miss=0;
  const row=arr=>h('div',{class:'irow'},arr.map(e=>h('span',{class:'emo'},e)));
  for(let round=0;round<2;round++){const items=shuffle(MEMO).slice(0,k),gone=pick(items);
    stage.replaceChildren(row(items));foot.replaceChildren();
    await api.prompt('よく みて おぼえてね','よく見て、覚えてね',2200+k*350);
    stage.replaceChildren(h('div',{class:'irow'},h('span',{class:'q'},'？')));await api.wait(700);
    const left=items.filter(e=>e!==gone);stage.replaceChildren(row(api.lv>=3?shuffle(left):left));
    api.prompt('なくなったのは どれ？','なくなったのはどれ？');
    miss+=await ask(api,shuffle([gone].concat(shuffle(left).slice(0,2))),gone,e=>h('span',{class:'emo'},e),'pic');
    await api.cheer();}
  api.done(miss);
}

/* ================= あんしょう ================= */
const RECITE=[
 {l:['ふるいけや','かわず とびこむ','みずの おと'],s:['ふるいけや','かわず とびこむ','みずの おと'],by:'まつお ばしょう'},
 {l:['やせがえる','まけるな いっさ','これに あり'],s:['やせがえる','まけるな いっさ','これに あり'],by:'こばやし いっさ'},
 {l:['いぬも あるけば','ぼうに あたる'],s:['犬も歩けば','棒に当たる'],by:'ことわざ'},
 {l:['すずめのこ','そこのけ そこのけ','おうまが とおる'],s:['すずめのこ','そこのけ そこのけ','おうまが とおる'],by:'こばやし いっさ'},
 {l:['ね うし とら う','たつ み うま ひつじ','さる とり いぬ い'],s:['ね、うし、とら、う','たつ、み、うま、ひつじ','さる、とり、いぬ、い'],by:'じゅうにし'},
 {l:['なのはなや','つきは ひがしに','ひは にしに'],s:['なのはなや','つきは ひがしに','ひは にしに'],by:'よさ ぶそん'},
 {l:['ちりも つもれば','やまと なる'],s:['ちりも積もれば','山となる'],by:'ことわざ'},
 {l:['かき くえば','かねが なるなり','ほうりゅうじ'],s:['かき くえば','かねが なるなり','ほうりゅうじ'],by:'まさおか しき'},
 {l:['せり なずな','ごぎょう はこべら ほとけのざ','すずな すずしろ'],s:['せり、なずな','ごぎょう、はこべら、ほとけのざ','すずな、すずしろ'],by:'はるの ななくさ'},
 {l:['ゆき とけて','むら いっぱいの','こどもかな'],s:['ゆき とけて','むら いっぱいの','こどもかな'],by:'こばやし いっさ'},
 {l:['ななころび','やおき'],s:['七転び','八起き'],by:'ことわざ'},
 {l:['あさがおに','つるべ とられて','もらいみず'],s:['あさがおに','つるべ とられて','もらいみず'],by:'かがの ちよじょ'},
 {l:['めいげつを','とってくれろと','なく こかな'],s:['めいげつを','とってくれろと','なく こかな'],by:'こばやし いっさ'},
 {l:['いそがば','まわれ'],s:['急がば','回れ'],by:'ことわざ'},
 {l:['はるの うみ','ひねもす のたり','のたりかな'],s:['はるの うみ','ひねもす のたり','のたりかな'],by:'よさ ぶそん'},
 {l:['われと きて','あそべや おやの','ない すずめ'],s:['われと きて','あそべや おやの','ない すずめ'],by:'こばやし いっさ'}
];
async function gameRecite(api){
  const rc=S.rc,P=RECITE[(rc.i||0)%RECITE.length];let miss=0;
  const lines=P.l.map(t=>h('p',{class:'rl'},t));
  stage.replaceChildren(h('div',{class:'recite'},lines,h('p',{class:'rby'},P.by)));foot.replaceChildren();
  const mark=(i,cls)=>lines.forEach((e,j)=>{e.classList.toggle('on',cls==='on'&&j===i);e.classList.toggle('you',cls==='you'&&j===i);});
  const read=async rate=>{for(let i=0;i<lines.length;i++){mark(i,'on');await Promise.all([api.say(P.s[i],{rate}),api.wait(S.set.voice?0:900)]);await api.wait(260);}mark(-1);};
  await api.prompt('きょうの あんしょう','今日の暗唱。よく聞いてね',500);
  await read(.95);
  await api.prompt('いっしょに いってみよう','一緒に言ってみよう',400);
  for(let i=0;i<lines.length;i++){mark(i,'on');const t0=Date.now();await api.say(P.s[i],{rate:.9});
    mark(i,'you');await api.wait(Math.max(1000,Math.min(3600,Date.now()-t0))+300);}
  mark(-1);
  if(api.lv>=2){const k=rnd(P.l.length),right=P.l[k];
    const others=shuffle(RECITE.filter(x=>x!==P&&x.l.length===P.l.length).map(x=>x.l[k]).filter(t=>t!==right)).slice(0,2);
    if(others.length){lines[k].textContent='？？？';mark(k,'on');
      api.prompt('ここに はいるのは どれ？','ここに入るのはどれ？');
      miss+=await ask(api,shuffle([right].concat(others)),right,null,'line',true);
      lines[k].textContent=right;foot.replaceChildren();await api.cheer();}}
  api.prompt('もういちど きいてね','もう一度聞いてね');await api.wait(S.set.voice?1300:300);
  await read(1);
  rc.n=(rc.n||0)+1;if(rc.n>=3){rc.n=0;rc.i=(rc.i||0)+1;}save();
  api.done(miss);
}

/* ================= おはなしの きおく ================= */
const ST={
 who:[['🐰','うさぎさん'],['🐻','くまさん'],['🐱','ねこさん'],['🐶','いぬさん'],['🐵','おさるさん'],['🐼','ぱんださん','パンダさん'],['🦊','きつねさん'],['🐷','ぶたさん']],
 col:[['#E5484D','あかい','赤い'],['#3B93CF','あおい','青い'],['#F6C83B','きいろい','黄色い'],['#FFFFFF','しろい','白い'],['#23373B','くろい','黒い']],
 place:[['🌳','こうえん','公園'],['🏖️','うみ','海'],['⛰️','やま','山'],['🌲','もり','森'],['🏪','おみせ','お店']],
 fruit:[['🍎','りんご'],['🍌','ばなな','バナナ'],['🍓','いちご'],['🍊','みかん'],['🍇','ぶどう']],
 play:[['⚽','ぼーるあそび','ぼーるあそびを しました','ボール遊びをしました'],['🎨','おえかき','おえかきを しました','お絵かきをしました'],['📖','えほん','えほんを よみました','絵本を読みました'],['🎵','うた','うたを うたいました','歌を歌いました']],
 wx:[['☀️','はれ','晴れ'],['☔','あめ','雨'],['⛄','ゆき','雪']],
 gift:[['🌷','おはな','お花'],['🍪','くっきー','クッキー'],['🎈','ふうせん','風船']]
};
function makeStory(lv){const A=pick(ST.who);let B;do{B=pick(ST.who);}while(B===A);
  const c=pick(ST.col),p=pick(ST.place),f=pick(ST.fruit),n=1+rnd(lv>=3?5:3),pl=pick(ST.play),w=pick(ST.wx),g=pick(ST.gift),a=sayOf(A),b=sayOf(B);
  const t=[],sy=[],q=[];
  const Q=(text,say,list,right,mk)=>q.push({text,say,list,right,mk});
  const em=o=>pic(o,true);
  if(lv>=4){t.push(`${w[1]}の ひの ことです。`);sy.push(`${w[2]}の日のことです。`);Q('どんな てんきの ひ だった？','どんな天気の日だった？',ST.wx,w,em);}
  if(lv>=2){t.push(`${A[1]}は ${c[1]} ぼうしを かぶって、${p[1]}へ でかけました。`);sy.push(`${a}は、${c[2]}帽子をかぶって、${p[2]}へ出かけました。`);}
  else{t.push(`${A[1]}は ${p[1]}へ でかけました。`);sy.push(`${a}は、${p[2]}へ出かけました。`);}
  Q('だれの おはなし だった？','誰のお話だった？',ST.who,A,em);
  Q('どこへ でかけた？','どこへ出かけた？',ST.place,p,em);
  if(lv>=2)Q('ぼうしは なにいろ だった？','帽子は何色だった？',ST.col,c,o=>s('svg',{viewBox:'0 0 100 100'},shp(0,o[0],50,50,36)));
  t.push(`そこで ${f[1]}を ${n}こ みつけました。`);sy.push(`そこで、${sayOf(f)}を${n}個見つけました。`);
  Q('なにを みつけた？','何を見つけた？',ST.fruit,f,em);
  if(lv>=2)Q('いくつ みつけた？','いくつ見つけた？',[1,2,3,4,5],n,null);
  if(lv>=3){t.push(`そこへ ${B[1]}が やってきて、いっしょに ${pl[2]}。`);sy.push(`そこへ、${b}がやってきて、一緒に${pl[3]}。`);
    Q('あとから きたのは だれ？','後から来たのは誰？',ST.who.filter(x=>x!==A),B,em);Q('いっしょに なにを した？','一緒に何をした？',ST.play,pl,em);}
  if(lv>=4){t.push(`かえりに ${B[1]}は ${A[1]}に ${g[1]}を くれました。`);sy.push(`帰りに、${b}は、${a}に${g[2]}をくれました。`);Q('なにを もらった？','何をもらった？',ST.gift,g,em);}
  return{t,sy,q:shuffle(q).slice(0,[2,3,3,4].lv(lv))};}
async function gameStory(api){const st=makeStory(api.lv);let miss=0;
  stage.replaceChildren(h('div',{class:'listen'},h('div',{class:'emo ear'},'👂'),S.set.voice?null:h('p',{class:'stxt'},st.t.join(''))));foot.replaceChildren();
  await api.prompt('おはなしを よく きいてね','お話をよく聞いてね',500);
  for(const x of st.sy){await api.say(x,{rate:.95});await api.wait(S.set.voice?280:2200);}
  await api.wait(300);
  for(const q of st.q){let ops;
    if(typeof q.right==='number'){ops=[q.right].concat(shuffle(q.list.filter(o=>o!==q.right)).slice(0,2)).sort((x,y)=>x-y);}
    else ops=shuffle([q.right].concat(shuffle(q.list.filter(o=>o!==q.right)).slice(0,2)));
    api.prompt(q.text,q.say);
    miss+=await cards(api,null,ops,q.right,q.mk||(o=>h('span',{class:'numbig'},o)));
    await api.cheer();}
  api.done(miss);
}
