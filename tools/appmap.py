#!/usr/bin/env python3
"""Copies the map (map.js, map.json) into the app repo and writes its map.css with every rule under #mapov,
so nothing leaks into the app's own styles. Run from the home repo: python3 tools/appmap.py ../dokodemojapanese.github.io"""
import re,sys,os,shutil
A=sys.argv[1]+'/map/';os.makedirs(A,exist_ok=True)
for f in('map.js','map.json'):shutil.copy('map/'+f,A+f)
c=open('map/map.css',encoding='utf8').read();parts=re.split(r'(?=/\* )',c);keep=''
for p in parts:
    if re.match(r'/\* (the map|map page|colour legend) ',p):keep+=re.sub(r'/\*.*?\*/','',p,flags=re.S)
keep+=''.join(re.findall(r'(?m)^(?:\.m-hb i\{[^}]*\})',c))
def rules(t):
    o='';i=0
    while i<len(t):
        j=t.find('{',i)
        if j<0:break
        sel=t[i:j].strip();d=1;k=j+1
        while d:d+={'{':1,'}':-1}.get(t[k],0);k+=1
        b=t[j+1:k-1]
        if sel.startswith('@media'):
            x=rules(b);o+=sel+'{'+x+'}' if x else ''
        elif sel.startswith('@'):o+=sel+'{'+b+'}'
        else:
            s=[x.strip() for x in sel.split(',')];s=[x for x in s if not x.startswith(('.d-','html','.ls')) or x.startswith('.ls')]
            if s:o+=','.join('#mapov '+x for x in s)+'{'+b+'}'
        i=k
    return o
x='''#mapov{--d-navy:#1F3A68;--d-ink:#14223D;--d-red:#E3262B;--d-mute:#566076;--d-line:#E0E5EE;--d-bg:#F4F6FA;position:fixed;inset:0;z-index:1200;background:#F4F6FA;color:#14223D;display:flex;flex-direction:column;font-size:16px;line-height:1.6}#mapov[hidden]{display:none}
#mapov .mh{flex:none;display:flex;align-items:center;gap:6px;background:#1F3A68;color:#fff;padding:calc(6px + env(safe-area-inset-top)) 8px 6px}#mapov .mh button{width:48px;height:48px;border:0;background:none;color:#fff;font-size:30px;line-height:1;display:flex;align-items:center;justify-content:center}#mapov .mh b{flex:1;font-size:18px;line-height:1.5}#mapov .mh i{width:48px}
#mapov .mb{flex:1;overflow:auto;-webkit-overflow-scrolling:touch;overscroll-behavior:contain;padding-bottom:calc(30px + env(safe-area-inset-bottom))}#mapov button,#mapov input,#mapov select{font-family:inherit}
#mapov .d-sp{flex:none;width:54px;height:54px;border:0;border-radius:50%;background:#E3262B;color:#fff;display:flex;align-items:center;justify-content:center}#mapov .d-rd{font-size:16px;line-height:1.75;color:#566076}#mapov .d-mn{font-size:20px;font-weight:700;line-height:1.75;color:#1F3A68}
#mapov .m-pn{width:auto!important;max-width:none!important;min-width:0;display:block;color:#14223D;background:#fff!important}@media(min-width:700px) and (max-width:1339px){#mapov .m-pn{width:400px!important}}
body.dark #mapov{filter:invert(.92) hue-rotate(180deg)}body.dark #mapov img{filter:invert(1) hue-rotate(180deg)}
'''
open(A+'map.css','w',encoding='utf8').write('/* made by home/tools/appmap.py from home/map/map.css: do not edit here */\n'+x+rules(keep)+'\n')
print(os.path.getsize(A+'map.css'))
