import sys,re
from art import *
p=sys.argv[1];s=open(p,encoding='utf8').read()
L=s.split('\n');out=[]
for l in L:
    if l.startswith('@keyframes xmT'): out.append('@keyframes xmT{to{transform:translateX(460px)}}\n@keyframes xmB{50%{transform:translateY(4px)}}');continue
    if l.startswith('.xml{position:fixed'):
        out.append('/* Santa, the sleigh and the presents: one seamless strip that glides along under the header */\n.xml{position:fixed;left:0;right:0;height:76px;overflow:hidden;pointer-events:none;transition:opacity .3s}.xml.q{opacity:0}.xml.q:before{animation-play-state:paused}.xml:before{content:"";position:absolute;top:2px;bottom:0;left:-460px;right:0;background:'+uri(SANTA)+' 0 0/460px auto repeat-x;animation:xmT 15s linear infinite;will-change:transform}');continue
    if 'html.xm nav .sq{position' in l:
        out.append('html.xm nav .sq{position:relative;overflow:visible!important}html.xm nav .sq:before{content:"";position:absolute;left:-9px;top:-13px;width:28px;height:23px;background:'+uri(I['holly'])+' center/contain no-repeat;transform:rotate(-10deg)}html.xm nav button[data-t=talk] .sq:before{background-image:'+uri(I['elf'])+'}html.xm nav button[data-t=practice] .sq:before{background-image:'+uri(I['bow'])+'}');continue
    if 'html.xm #app main .grid .tile .ic{' in l:
        q='html.xm #app main .grid .tile'
        r='/* every icon wears something: seven small things in turn */\n'+q+' .ic{position:relative;overflow:visible!important}'+q+' .ic:before{content:"";position:absolute;left:-15px;top:-15px;width:42px;height:35px;background:'+uri(I['hat'])+' center/contain no-repeat;transform:rotate(-16deg);z-index:1;pointer-events:none}'
        for n,k in ((2,'holly'),(3,'elf'),(4,'bell'),(5,'bow'),(6,'ant'),(0,'cane')):
            x={'ant':'left:50%;top:-22px;margin-left:-22px;width:44px;height:37px;transform:none;','bell':'transform:rotate(-12deg);'}.get(k,'')
            r+='\n'+q+f':nth-child(7n{"+"+str(n) if n else ""}) .ic:before{{{x}background-image:'+uri(I[k])+'}'
        out.append(r);continue
    out.append(l.replace('.xml{animation:none}','.xml:before{animation:none;left:0}').replace('html.xm-main #app main{padding-top:30px}','html.xm-main #app main{padding-top:62px}').replace('Own drawings: lights,','Own drawings: Santa and his sleigh,'))
s='\n'.join(out).replace('@keyframes xmB{50%{transform:translateY(4px)}}','').replace('\n\n\n','\n')
open(p,'w',encoding='utf8').write(s);print(len(s))
