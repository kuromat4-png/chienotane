# 全あそびを自動で最後まで遊ばせるテスト。
#   python3 dev/test.py                 … 全あそび・全段（数分かかる。120秒で切られる環境では分けて実行）
#   python3 dev/test.py keisan ookii    … 指定したあそびだけ・全段
#   python3 dev/test.py --quick         … 全あそびの 1段目・まんなか・いちばん上 だけ
#   --said を付けると、読み上げた文を dev/said.json に書き出す
# 最後の行が「runs N bad 0」なら合格。bad が1つでもあれば公開しない。
# めいろ・まちがいさがし・パズルは自動では解けないので、エラーが出ないことだけを見る。
import asyncio,sys,os,json
from playwright.async_api import async_playwright
D=os.path.dirname(os.path.abspath(__file__))
SOLVE="""async(args)=>{const [id,lv,reps,lim]=args;const T=window.__tane;const out=[];
 const sleep=ms=>new Promise(r=>setTimeout(r,ms));
 for(let rep=0;rep<reps;rep++){
  T.S.lv[id]=lv;T.S.day.flowers=0;T.S.day.course=null;window.__err=[];
  T.startGame(id,{auto:true});
  let ok=false,t0=Date.now(),clicks=0;
  while(Date.now()-t0<lim){
    if(!document.querySelector('#done').hidden){ok=true;break;}
    if(window.__err&&window.__err.length)break;
    if(window.__solve){try{window.__solve();}catch(e){window.__err.push('solve '+e);}}
    const el=document.querySelector('#play [data-r]');
    if(el){el.dispatchEvent(new PointerEvent('pointerdown',{bubbles:true,clientX:5,clientY:5}));if(el.click)el.click();clicks++;}
    await sleep(15);
  }
  out.push({rep,ok,clicks,err:(window.__err||[]).join(' | ').slice(0,400),prompt:document.querySelector('#prompt').textContent});
 }
 return out;}"""
async def browser(p):
    for path in ('/usr/bin/google-chrome','/usr/bin/chromium','/usr/bin/chromium-browser'):
        if os.path.exists(path): return await p.chromium.launch(executable_path=path,args=['--no-sandbox'])
    return await p.chromium.launch(args=['--no-sandbox'])
async def main():
    args=sys.argv[1:];quick='--quick' in args;only=[a for a in args if not a.startswith('--')]
    async with async_playwright() as p:
        b=await browser(p)
        pg=await b.new_page(viewport={'width':375,'height':640})
        errs=[];pg.on('pageerror',lambda e:errs.append('PAGEERR '+str(e)[:300]))
        pg.on('console',lambda m:errs.append('CONSOLE '+m.text[:300]) if m.type=='error' and 'ERR_FILE_NOT_FOUND' not in m.text else None)
        await pg.goto('file://'+os.path.join(D,'test.html'));await pg.wait_for_timeout(500)
        await pg.evaluate("()=>{window.__fast=true;window.__tane.S.set.sound=false;}")
        games=await pg.evaluate("()=>window.__tane.ORDER.map(k=>[k,window.__tane.GAMES[k].max])")
        miss=[g for g in only if g not in dict(games)]
        if miss: print('そんな あそびは 無い:',miss);sys.exit(1)
        skip={'maze','diff','puzzle'};bad=0;tot=0
        for g,mx in games:
            if only and g not in only: continue
            lvs=range(1,mx+1) if not quick else sorted({1,(mx+1)//2,mx})
            for lv in lvs:
                res=await pg.evaluate(SOLVE,[g,lv,(1 if g in skip else 2 if quick else 6),(1500 if g in skip else 9000)])
                for r in res:
                    tot+=1
                    if g in skip:
                        if r['err']: bad+=1;print('ERR',g,lv,r)
                    elif not r['ok']: bad+=1;print('FAIL',g,lv,r)
        if '--said' in args:  # 読み上げた文を dev/said.json に書き出す（読み間違いの点検用）
            json.dump(await pg.evaluate('()=>window.__said||[]'),open(os.path.join(D,'said.json'),'w',encoding='utf-8'),ensure_ascii=False)
        if errs: bad+=len(errs);print('\n'.join(errs[:20]))
        print('runs',tot,'bad',bad)
        await b.close()
        sys.exit(1 if bad else 0)
asyncio.run(main())
