# 画面の写真を撮って見た目を確かめる（iPhone SE の大きさ 375×667）。
#   python3 dev/shot.py              … ホーム（上・下）を dev/shot_home.png に
#   python3 dev/shot.py keisan 3     … そのあそびの 3段目 を dev/shot_keisan_3.png に
import asyncio,sys,os
from playwright.async_api import async_playwright
D=os.path.dirname(os.path.abspath(__file__))
async def main():
    a=sys.argv[1:]
    async with async_playwright() as p:
        b=None
        for path in ('/usr/bin/google-chrome','/usr/bin/chromium','/usr/bin/chromium-browser'):
            if os.path.exists(path): b=await p.chromium.launch(executable_path=path,args=['--no-sandbox']);break
        if not b: b=await p.chromium.launch(args=['--no-sandbox'])
        pg=await b.new_page(viewport={'width':375,'height':667},device_scale_factor=2)
        await pg.goto('file://'+os.path.join(D,'test.html'));await pg.wait_for_timeout(600)
        await pg.evaluate("()=>{const s=window.__tane.S.set;s.sound=false;s.voice=false;s.music=false;}")
        if not a:
            await pg.screenshot(path=os.path.join(D,'shot_home.png'));await pg.evaluate("()=>{document.querySelector('#home').scrollTop=99999}");await pg.wait_for_timeout(200)
            await pg.screenshot(path=os.path.join(D,'shot_home_bottom.png'));print('shot_home.png shot_home_bottom.png')
        else:
            g=a[0];lv=int(a[1]) if len(a)>1 else 1
            await pg.evaluate("([g,lv])=>{const T=window.__tane;T.S.lv[g]=lv;T.S.day.flowers=0;T.startGame(g,{auto:true});}",[g,lv]);await pg.wait_for_timeout(1500)
            f=os.path.join(D,f'shot_{g}_{lv}.png');await pg.screenshot(path=f);print(f)
        await b.close()
asyncio.run(main())
