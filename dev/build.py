# ちえのたね の組み立て。
#   python3 dev/build.py test     → dev/test.html（テスト用）と dev/check.js（構文チェック用）
#   python3 dev/build.py release  → index.html（公開用。リポジトリの直下）
import sys,re,os,glob
D=os.path.dirname(os.path.abspath(__file__))
rd=lambda n:open(os.path.join(D,n),encoding='utf-8').read()
src=rd('src.html');kana=rd('kana.json');pref=rd('geo/pref.json')
files=sorted(f for f in glob.glob(os.path.join(D,'games_*.js')) if re.fullmatch(r'games_[a-z]+\.js',os.path.basename(f)))
more='\n'.join(open(f,encoding='utf-8').read() for f in files)
mode=sys.argv[1] if len(sys.argv)>1 else 'test'
for k in ('/*KANA*/{}','/*MORE*/','/*TEST*/false'): assert src.count(k)==1,k
out=src.replace('/*MORE*/',more)
assert out.count('/*PREF*/{}')==1 and out.count('/*KANA*/{}')==1,'目印の文字列が増減している'
out=out.replace('/*KANA*/{}',kana).replace('/*PREF*/{}',pref)
if mode=='release':
    out=re.sub(r'\nwindow\.__tane=.*?;\n','\n',out)
    assert '__tane' not in out
    dst=os.path.join(D,'..','index.html')
else:
    out=out.replace('/*TEST*/false','true')
    dst=os.path.join(D,'test.html')
open(dst,'w',encoding='utf-8').write(out)
m=re.search(r'<script>\n(.*)</script>',out,re.S)
open(os.path.join(D,'check.js'),'w',encoding='utf-8').write(m.group(1))
print(mode,[os.path.basename(f) for f in files],len(out))
