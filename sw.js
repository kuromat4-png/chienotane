/* ちえのたね・さわってぽん：電波の ない ところでも 開ける ように する しくみ。
   つながる ときは いつも ネットの 新しい ページを 使い、控えを 更新する。つながらない とき（または 4秒 待っても 返事が ない とき）だけ、控えを 出す。
   何か うまく いかない ときは、何も せず ふつうの 通信に まかせる（アプリが 開かなく なる ことを さける）。 */
const NAME='chienotane-pages-v1';
const FIRST=['./','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png','pon/','pon/manifest.webmanifest','pon/icon-180.png','pon/icon-192.png'];
self.addEventListener('install',e=>{self.skipWaiting();
  e.waitUntil(caches.open(NAME).then(c=>Promise.all(FIRST.map(u=>fetch(u,{cache:'no-cache'}).then(r=>r&&r.ok?c.put(new URL(u,self.registration.scope).href,r):0).catch(()=>0)))).catch(()=>0));});
self.addEventListener('activate',e=>{e.waitUntil(self.clients.claim());});
self.addEventListener('fetch',e=>{
  let r,u;try{r=e.request;u=new URL(r.url);}catch(x){return;}
  if(r.method!=='GET'||u.origin!==self.location.origin||!u.href.startsWith(self.registration.scope))return;
  const key=u.origin+u.pathname.replace(/index\.html$/,'');
  e.respondWith((async()=>{
    let old;try{const c=await caches.open(NAME);old=await c.match(key);}catch(x){}
    const net=fetch(r).then(res=>{if(res&&res.ok&&res.type==='basic'){const cp=res.clone();caches.open(NAME).then(c=>c.put(key,cp)).catch(()=>0);}return res;});
    if(!old)return net;
    return Promise.race([net.catch(()=>old),new Promise(ok=>setTimeout(()=>ok(old),4000))]);
  })());
});
