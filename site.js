/* Dokodemo Nihongo: header menu, start line, study today, related-word lines. No libraries. */
(function(){
var d=document,B=d.body,E=function(i){return d.getElementById(i)};
function ls(k,v){try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v)}catch(e){return null}}
function LG(){return (B.className.match(/l-(my|ja|en)/)||[])[1]||'my'}
function T(a,b,c){var l=LG();return l==='ja'?b:l==='en'?c:a}
function M(m,e){return LG()==='my'?m:(e||m)}
function H(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function say(s){try{var u=new SpeechSynthesisUtterance(s);u.lang='ja-JP';u.rate=.9;var v=speechSynthesis.getVoices().filter(function(x){return /ja/i.test(x.lang)})[0];if(v)u.voice=v;speechSynthesis.cancel();speechSynthesis.speak(u)}catch(e){}}
var SPK='<svg width="25" height="25" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z" fill="currentColor"/><path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11"/></svg>';
function day(){var x=new Date();return Math.floor(Date.UTC(x.getFullYear(),x.getMonth(),x.getDate())/864e5)}
function jget(k,v){try{return JSON.parse(localStorage.getItem(k))||v}catch(e){return v}}
/* review cards, kept on this device. b = step 0 to 6, d = day it comes back */
var RV={key:'dk.rv',gap:[0,1,3,7,14,30,60],all:function(){return jget('dk.rv',{})},save:function(o){ls('dk.rv',JSON.stringify(o));RV.badge();dispatchEvent(new Event('dkdirty'))},get:function(t,k){return RV.all()[t+':'+k]},
 toggle:function(c){var o=RV.all(),i=c.t+':'+c.k;if(o[i])delete o[i];else{o[i]={t:c.t,k:c.k,r:c.r||'',m:c.m||'',e:c.e||'',x:c.x||'',lv:c.lv||0,b:0,d:day(),a:Date.now(),u:Date.now()};ev('review_add')}RV.save(o);return !!o[i]},
 due:function(){var o=RV.all(),n=day();return Object.keys(o).filter(function(i){return o[i].d<=n})},
 grade:function(i,g){var o=RV.all(),c=o[i];if(!c)return;c.b=g===0?0:g===1?Math.max(1,c.b):Math.min(6,c.b+1);c.d=day()+(g===0?0:g===1?1:RV.gap[c.b]);c.n=(c.n||0)+1;c.u=Date.now();if(g===0)c.f=(c.f||0)+1;RV.save(o);log(c.t,c.k,c.lv,g>0)},
 badge:function(){var n=RV.due().length;[].forEach.call(d.querySelectorAll('[href="/review.html"]'),function(a){var b=a.querySelector('.d-n');if(!n){if(b)b.remove();return}if(!b){b=d.createElement('strong');b.className='d-n';(a.querySelector('b')||a).appendChild(b)}b.textContent=n})}};
var LGC=[];
/* every answer (review or quiz) is counted per day and per item, on this device */
function log(t,k,lv,ok,ls1){var a=jget('dk.act',{}),d0=day(),x=a[d0]=a[d0]||{n:0,o:0},s=jget('dk.sn',{}),i=t+':'+k,y=s[i]||[0,0,0,0,lv||0],q=ls1?'l':t;x.n++;x[q]=x[q]||[0,0];x[q][0]++;if(ok){x.o++;x[q][1]++}Object.keys(a).forEach(function(j){if(j<d0-380)delete a[j]});ls('dk.act',JSON.stringify(a));
 y[ok?0:1]++;y[2]=d0;y[3]=ok?Math.max(0,y[3])+1:Math.min(0,y[3])-1;y[4]=lv||y[4]||0;s[i]=y;ls('dk.sn',JSON.stringify(s));dispatchEvent(new Event('dkdirty'))}
function jlpt(){var n=new Date(),t0=new Date(n.getFullYear(),n.getMonth(),n.getDate()),c=[];[0,1].forEach(function(y){[6,11].forEach(function(m){var x=new Date(n.getFullYear()+y,m,1);x.setDate(1+(7-x.getDay())%7);if(x>=t0)c.push(x)})});return {d:c[0],n:Math.round((c[0]-t0)/864e5)}}
window.DKP={log:log,jlpt:jlpt,jget:jget,T:T,M:M,H:H,LG:LG,say:say,spk:SPK,day:day,rv:RV,rub:rub,ls:ls,ev:ev,fav:function(){return jget('dxfav',[])},setFav:function(k,on){var f=jget('dxfav',[]).filter(function(x){return x!==k});if(on)f.unshift(k);ls('dxfav',JSON.stringify(f.slice(0,200)));dispatchEvent(new Event('dkdirty'))},onLang:function(f){LGC.push(f)}};
/* "{起|お|4}きる" to ruby. 4 = JLPT level of the kanji, so the reader can hide the ones already known */
function rub(s){return H(s).replace(/\{([^|{}]*)\|([^|{}]*)\|(\d)\}/g,'<ruby data-n="$3">$1<rt>$2</rt></ruby>')}
function ev(n){try{if(window.gtag)gtag('event',n)}catch(e){}}
/* visits: once per 30 quiet minutes. Signed in: map/cloud.js sends it with the login; a guest is only a number per country and city */
var DEV=async function(){var n=navigator,u=n.userAgent||'',m='',o='',x,v;try{
 if(/iPhone|iPad|iPod/.test(u)||(n.platform==='MacIntel'&&n.maxTouchPoints>1)){m=/iPhone/.test(u)?'iPhone':/iPod/.test(u)?'iPod':'iPad';x=u.match(/ OS (\d+)[_.](\d+)/);v=u.match(/Version\/(\d+)(?:\.(\d+))?/);x=v&&(!x||+v[1]>=+x[1])?v:x;o=(m==='iPad'?'iPadOS':'iOS')+(x?' '+x[1]+'.'+(x[2]||0):'')}
 else{var h=n.userAgentData&&n.userAgentData.getHighEntropyValues?await n.userAgentData.getHighEntropyValues(['model','platformVersion']).catch(function(){return null}):null,a=u.match(/Android (\d+)[^;)]*;([^)]*)\)/),j=h?parseInt(h.platformVersion,10)||0:0;
  if(a){m=h&&h.model||a[2].split(';').map(function(s){return s.replace(/ Build.*$/,'').trim()}).filter(function(s){return s&&!/^(wv|K|Mobile|Tablet|rv:.*|[a-z]{2}-[a-z]{2})$/i.test(s)})[0]||'';o='Android '+(j||a[1])}
  else if(/Windows/.test(u))o='Windows'+(h?j>=13?' 11':j?' 10':'':'');else if(/CrOS/.test(u))o='ChromeOS';else if(/Mac OS/.test(u))o='macOS'+(j?' '+j:'');else if(/Linux/.test(u))o='Linux'}
}catch(e){}return {model:m==='K'?'':m.slice(0,40),os:o}};
DKP.use=async function(tk,nm){try{if(!/(^|\.)dokodemonihongo\.com$/.test(location.hostname))return;var t=+(ls('dk.use')||0),n=Date.now();if(n-t<18e5&&n>=t)return;ls('dk.use',n);
 var dv=tk?await DEV():{};
 fetch('https://dokodemo-pay.dokodemonihongo.workers.dev/v1/use'+(tk?'':'/guest'),{method:'POST',headers:tk?{'Content-Type':'application/json',Authorization:'Bearer '+tk}:{'Content-Type':'application/json'},body:JSON.stringify({model:dv.model,os:dv.os,site:'web',geo:true,name:String(nm||'').slice(0,40),plat:/iPhone|iPad|iPod/.test(navigator.userAgent)?'ios':/Android/i.test(navigator.userAgent)?'android':'pc'})}).catch(function(){})}catch(e){}};
setTimeout(function(){if(ls('dk.cl')!=='1')DKP.use()},5000);

/* language: the home page has its own switch, level pages use this one */
if(B.classList.contains('d-p')){
 var setL=function(l){B.className='d-p l-'+l;d.documentElement.lang=l;ls('dkl',l);[].forEach.call(d.querySelectorAll('.d-lang button'),function(b){b.classList.toggle('on',b.dataset.set===l)})};
 var l0=ls('dkl');setL(/^(my|ja|en)$/.test(l0)?l0:/^ja/i.test(navigator.language||'')?'ja':'my');
 d.addEventListener('click',function(e){var b=e.target.closest('.d-lang button');if(b)setL(b.dataset.set)});
}

/* red o for text that scripts add later (tools/build.py does the same for the page itself) */
function red(n){
 if(n.nodeType===3){var p=n.parentNode,s=n.nodeValue;if(!p||!/dokodemo/i.test(s)||!/[Dd]okodemo/.test(s)||(p.closest&&p.closest('script,style,svg,textarea,option,title,[contenteditable]')))return;
  var f=d.createDocumentFragment(),i=0,m,r=/[Dd]okodemo/g;
  while((m=r.exec(s))){var a=s.charAt(m.index-1),z=s.charAt(m.index+8),q=m[0][0]==='d'||/[A-Za-z0-9@\/._]/.test(a)||/[A-Za-z0-9@\/_]/.test(z),w=q?f:d.createElement('dk-w'),o=d.createElement(q?'dk-r':'dk-o');
   f.appendChild(d.createTextNode(s.slice(i,m.index)));o.textContent='o';w.appendChild(d.createTextNode(m[0].slice(0,3)));w.appendChild(o);w.appendChild(d.createTextNode('demo'));if(!q)f.appendChild(w);i=m.index+8}
  f.appendChild(d.createTextNode(s.slice(i)));p.replaceChild(f,n)}
 else if(n.nodeType===1&&/dokodemo/i.test(n.textContent)){var k=d.createTreeWalker(n,4),l=[];while(k.nextNode())l.push(k.currentNode);l.forEach(red)}
}
RV.badge();red(B);new MutationObserver(function(a){a.forEach(function(x){if(x.type==='characterData')red(x.target);else [].forEach.call(x.addedNodes,red)})}).observe(B,{childList:true,subtree:true,characterData:true});

/* header */
var h=E('hd'),bg=E('bg'),ds=h?[].slice.call(h.querySelectorAll('.d-nav details')):[];
function shut(){if(!h)return;h.classList.remove('open');d.documentElement.classList.remove('d-lock');if(bg){bg.textContent='☰';bg.setAttribute('aria-expanded','false')}}
if(bg)bg.onclick=function(){var o=h.classList.toggle('open');d.documentElement.classList.toggle('d-lock',o);bg.textContent=o?'✕':'☰';bg.setAttribute('aria-expanded',o)};
ds.forEach(function(x){x.addEventListener('toggle',function(){if(x.open&&!h.classList.contains('open'))ds.forEach(function(y){if(y!==x)y.open=false})})});
d.addEventListener('click',function(e){if(!h)return;if(!e.target.closest('.d-nav details'))ds.forEach(function(x){if(!h.classList.contains('open'))x.open=false});if(e.target.closest('.d-sh a')){ds.forEach(function(x){x.open=false});shut()}});
d.addEventListener('keydown',function(e){if(e.key==='Escape'){ds.forEach(function(x){x.open=false});shut()}});
/* furigana: all / only kanji harder than my level / none */
(function(){var R=d.documentElement,bx=E('fu');
 function lvn(){var l=+(ls('dk.fulv')||ls('dk.tlv')||5);return l>=1&&l<=5?l:5}
 function set(){var f=ls('dk.fu')||'all';R.classList.remove('fu-off','fu-up');if(f!=='all')R.classList.add('fu-'+f);R.setAttribute('data-fl',lvn());if(!bx)return;
  bx.querySelector('.d-fp').innerHTML='<p>'+T('ခန်းဂျီးပေါ်က အသံထွက် (ふりがな)','ふりがな','Furigana')+'</p>'+[['all',T('အကုန် ပြပါ','すべて表示','Show all')],['up',T('ကိုယ့်အဆင့်ထက် ခက်တာပဲ ပြပါ','自分のレベルより難しい漢字だけ','Only kanji above my level')],['off',T('အကုန် ဖျောက်ပါ','すべて隠す','Hide all')]].map(function(x){return '<button type="button" role="radio" aria-checked="'+(x[0]===f)+'" data-f="'+x[0]+'">'+x[1]+'</button>'}).join('')+(f==='up'?'<div class="d-fl"><span>'+T('ကိုယ့်အဆင့်','自分のレベル','My level')+'</span>'+[5,4,3,2,1].map(function(n){return '<button type="button" data-l="'+n+'" aria-pressed="'+(n===lvn())+'">N'+n+'</button>'}).join('')+'</div>':'')+'<div class="d-fx" lang="ja">'+rub('{毎朝|まいあさ|5}、{電車|でんしゃ|5}で{日本語|にほんご|5}を{勉強|べんきょう|3}します。')+'</div>'}
 if(bx){bx.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;if(b.dataset.f){ls('dk.fu',b.dataset.f);ev('furigana_'+b.dataset.f)}if(b.dataset.l)ls('dk.fulv',b.dataset.l);set()});d.addEventListener('click',function(e){if(e.target.isConnected&&!e.target.closest('#fu'))bx.open=false});d.addEventListener('keydown',function(e){if(e.key==='Escape')bx.open=false})}
 set();var lg=LG();new MutationObserver(function(){if(LG()!==lg){lg=LG();set();LGC.forEach(function(f){f()})}}).observe(B,{attributes:true,attributeFilter:['class']})})();
/* keep the chosen language when a link opens the app */
d.addEventListener('click',function(e){var a=e.target.closest('a[href^="/app.html?"]');if(!a||e.defaultPrevented)return;var u=a.getAttribute('href');if(u.indexOf('hl=')<0)a.setAttribute('href',u+'&hl='+LG());else a.setAttribute('href',u.replace(/hl=\w+/,'hl='+LG()))});

/* side menu: level switch, links that follow the level, open or closed (remembered) */
(function(){var s=E('sd'),o=E('sdo'),R=d.documentElement;if(!s)return;var fix=+s.dataset.lv||0,w=function(){return innerWidth>=760};
 function lv(){var l=fix||+(ls('dk.tlv')||5);return l>=1&&l<=5?l:5}
 function put(){var n=lv();[].forEach.call(s.querySelectorAll('[data-l0]'),function(b){b.setAttribute('aria-pressed',+b.dataset.l0===n)});[].forEach.call(s.querySelectorAll('a[data-h]'),function(a){a.setAttribute('href',a.dataset.h.replace(/%n/g,n))});[].forEach.call(d.querySelectorAll('.sd-n'),function(x){x.textContent='N'+n})}
 function show(v,k){if(w()){R.classList.toggle('sd-off',!v);if(k)ls('dk.sd',v?'1':'0')}R.classList.toggle('sd-on',v&&!w());o.setAttribute('aria-expanded',v);dispatchEvent(new Event('dkfit'))}
 s.addEventListener('click',function(e){var b=e.target.closest('button'),a=e.target.closest('a');if(a&&!w())show(false);if(!b)return;if(b.dataset.l0){ls('dk.tlv',b.dataset.l0);if(fix)location.href='/n'+b.dataset.l0+'.html';else{put();dispatchEvent(new Event('dklv'))}}else if(b.className==='sd-x')show(false,1)});
 o.onclick=function(){show(true,1)};E('sdb').onclick=function(){show(false)};d.addEventListener('keydown',function(e){if(e.key==='Escape'&&R.classList.contains('sd-on'))show(false)});
 var pw=w();addEventListener('resize',function(){if(w()!==pw){pw=w();R.classList.remove('sd-on')}});if(w()&&ls('dk.sd')==='0')show(false);put();
 if(location.hash){var hs=function(){[].forEach.call(s.querySelectorAll('a'),function(a){if(a.pathname===location.pathname)a.classList.toggle('on',a.hash===(s.querySelector('a[href$="'+CSS.escape(location.hash).replace(/^\\#/,'#')+'"]')?location.hash:''))})};hs();addEventListener('hashchange',hs)}
})();

/* start line */
var sl=E('sln');
if(sl){
 var dn=function(){return (ls('dk.line')||'').split(',').filter(Boolean)};
 var line=function(){var a=dn(),nx=0;[].forEach.call(sl.children,function(l){var on=a.indexOf(l.dataset.s)>-1,g=l.querySelector('em');l.className=on?'dn':nx?'':(nx=1,'nx');g.textContent=on?'✓':g.dataset.g})};
 sl.addEventListener('click',function(e){var a=e.target.closest('a');if(!a)return;var k=a.parentNode.dataset.s,x=dn();if(x.indexOf(k)<0){x.push(k);ls('dk.line',x.join(','))}ev('home_line_'+k)});
 addEventListener('pageshow',line);line();
}

/* study today */
var td=E('td');
if(td){(function(){
 var D={},fix=+td.dataset.lv||0,lv=fix||+(ls('dk.tlv')||ls('dk.lv'))||5;if(!(lv>=1&&lv<=5))lv=5;
 var C=['#E3262B','#1F3A68','#1B7F5C'];
 function pick(a){var x=new Date(),n=Math.floor(Date.UTC(x.getFullYear(),x.getMonth(),x.getDate())/864e5);return a[n%a.length]}
 function sp(s){return '<button type="button" class="d-sp" data-say="'+H(s)+'" aria-label="'+T('နားထောင်','聞く','Listen')+'">'+SPK+'</button>'}
 function ex(s,q,r,m,f){return '<button type="button" class="d-ex'+(f&&f!==s?' fr':'')+'" data-say="'+H(q)+'"><span lang="ja">'+(f?rub(f):H(s))+'</span>'+(r&&r!==s?'<i lang="ja" class="fu-r">'+H(r)+'</i>':'')+'<small>'+H(m)+'</small></button>'}
 function mo(h,a,b,c){return '<a class="d-mo" href="'+h+'">'+T(a,b,c)+'</a>'}
 var AP='/app.html?from=home&amp;src=web&amp;';
 function rb(c){var on=RV.get(c.t,c.k);return '<button type="button" class="d-mo rv" data-rv="'+H(JSON.stringify(c))+'" aria-pressed="'+!!on+'">'+(on?'✓ '+T('Review ထဲမှာ','復習に入っています','In review'):'＋ Review')+'</button>'}
 function mp(k){return '/map.html#q='+encodeURIComponent(k)}
 function nd(x){return {t:x[0],k:x[1],r:x[2],m:x[3],e:x[4],lv:x[5]}}
 function maps(){if(!D[lv]||D[lv]==='x'||!E('tdm'))return;var go=function(){var x=D[lv],w=pick(x.w),k=pick(x.k);[[w,w[6],{t:'w',k:w[0],r:w[1],m:w[2],e:w[3]}],[k,k[7],{t:'k',k:k[0],r:(k[2]||k[1]||'').split('・')[0].replace(/[-.]/g,''),m:k[3],e:k[4]}]].forEach(function(a,i){var el=E('tdm'+i);if(!el||!a[1])return;var r={};for(var c in a[1])if(c!=='n'){r[c]=a[1][c].map(nd);r[c].n=a[1].n[c]||0}DKM.draw(el,[{n:a[2],rel:r}],{mini:1,nl:4,max:el.clientWidth>=660?6:el.clientWidth>=520||el.clientWidth<330?4:3});})};
  if(window.DKM)go();else if(!maps.s){maps.s=d.createElement('script');maps.s.src='/map/map.js?v=4';maps.s.onload=go;d.head.appendChild(maps.s)}else maps.s.addEventListener('load',go)}
 function draw(){
  var x=D[lv],h='';
  if(!fix)h='<div class="d-sw" role="group" aria-label="JLPT">'+[5,4,3,2,1].map(function(l){return '<button type="button" data-v="'+l+'" aria-pressed="'+(l===lv)+'"'+(l===lv?' class="on"':'')+'>N'+l+'</button>'}).join('')+'</div>';
  if(x==='x')h+='<div class="d-c"><img class="dk-s" style="align-self:flex-start" src="/doko/wifi.webp" alt=""><p class="d-rd">'+T('ဖွင့်လို့ မရသေးပါ။ အင်တာနက် စစ်ပြီး ပြန်စမ်းပါ။','読み込めませんでした。接続を確認してください。','Could not load. Check your connection and try again.')+'</p><button type="button" class="d-ex" data-re="1">↻ '+T('ပြန်စမ်းမယ်','もう一度','Try again')+'</button></div>';
  else if(!x)h+='<div class="d-c" style="min-height:420px;align-items:center;justify-content:center"><img class="dk-s" src="/doko/books.webp" alt=""><p class="d-rd">'+T('ဖွင့်နေပါတယ်…','読み込み中…','Loading…')+'</p></div>';
  else{
   var w=pick(x.w),k=pick(x.k),g=pick(x.g),f=k[5][0];
   h+='<div class="d-td"><article class="d-c"><h3>'+T('ယနေ့ စကားလုံး','今日のことば','Word of the day')+'</h3><div class="d-hd"><div><div class="d-jp" lang="ja">'+H(w[0])+'</div><div class="d-rd fu-r" lang="ja">'+H(w[1])+'</div></div>'+sp(w[1])+'</div><div class="d-mn">'+H(M(w[2],w[3]))+'</div>'+(w[4]?ex(w[4][0],w[4][0],'',M(w[4][1],w[4][2]),w[4][3]):'')+'<div class="d-ac">'+rb({t:'w',k:w[0],r:w[1],m:w[2],e:w[3],x:w[4]?w[4][3]:'',lv:lv})+mo('/#w='+encodeURIComponent(w[0]),'စကားလုံး ကြည့်မယ်','ことばを見る','See the word')+mo(mp(w[0]),'မြေပုံ ကြည့်မယ်','路線図を見る','See the map')+'</div>'+'</article>'
   +'<article class="d-c"><h3>'+T('ယနေ့ ခန်းဂျီး','今日の漢字','Kanji of the day')+'</h3><div class="d-hd"><span class="d-jp k" lang="ja">'+H(k[0])+'</span><div><div class="d-mn">'+H(M(k[3],k[4]))+'</div><div class="d-rd" lang="ja">'+(k[1]?'音 '+H(k[1]):'')+(k[1]&&k[2]?'<br>':'')+(k[2]?'訓 '+H(k[2]):'')+'</div></div>'+sp(f[1]||f[0])+'</div><div class="d-x2">'+k[5].map(function(y){return ex(y[0],y[1]||y[0],y[1],M(y[2],y[3]))}).join('')+'</div>'+'<div class="d-ac">'+rb({t:'k',k:k[0],r:(k[1]?'音 '+k[1]:'')+(k[1]&&k[2]?'　':'')+(k[2]?'訓 '+k[2]:''),m:k[3],e:k[4],x:f[0]+'（'+f[1]+'）',lv:lv})+mo('/#w='+encodeURIComponent(k[0]),'ခန်းဂျီး ကြည့်မယ်','漢字を見る','See this kanji')+mo(mp(k[0]),'မြေပုံ ကြည့်မယ်','路線図を見る','See the map')+'</div>'+'</article>'
   +'<article class="d-c w"><h3>'+T('ယနေ့ သဒ္ဒါ','今日の文法','Grammar of the day')+'</h3><div class="d-g2"><div><div class="d-jp g" lang="ja">'+H(g[0])+'</div><div class="d-mn">'+H(M(g[1],g[2]))+'</div></div><div class="d-x2">'+g[3].map(function(y){return ex(y[0],y[0],'',M(y[1],y[2]),y[3])}).join('')+'</div></div><div class="d-ac">'+rb({t:'g',k:g[0],r:'',m:g[1],e:g[2],x:g[3][0]?g[3][0][3]:'',lv:lv})+(g[4]||g[5]?'<button type="button" class="d-mo" data-pt="1" aria-expanded="false">'+T('ပုံစံ ကြည့်မယ်','つくり方を見る','See the pattern')+'</button>':'')+mo(AP+'tab=words&amp;v=gram&amp;gl='+lv,'N'+lv+' သဒ္ဒါ လေ့လာမယ်','N'+lv+' 文法を学ぶ','Study N'+lv+' grammar')+'</div>'+(g[4]||g[5]?'<div class="d-pt" hidden>'+(g[4]?'<p lang="ja"><b>'+T('ဆက်ပုံ','接続','Form')+'</b>'+H(g[4])+'</p>':'')+(g[5]?'<p><b>'+T('မှတ်ချက်','メモ','Note')+'</b>'+H(g[5])+'</p>':'')+'</div>':'')+'</article>'
   +'<article class="d-c w"><h3>'+T('ယနေ့ မြေပုံ','今日の路線図','Map of the day')+'</h3><p class="d-rd" style="margin:0">'+T('အလယ်က ဘူတာကြီးကနေ ထွက်တဲ့ လိုင်းတစ်လိုင်းက ဆက်နွှယ်မှု တစ်မျိုးပါ။ ဘူတာကို နှိပ်ရင် အဲဒီစကားလုံးရဲ့ မြေပုံ ပွင့်ပါမယ်။','まんなかの駅から出る路線は、つながりの種類ごとに色が違います。駅をタップすると、そのことばの路線図が開きます。','Each line leaving the big station is one kind of relation. Tap a station to open its own map.')+'</p><div class="d-mm" id="tdm">'+[[w[0],T('ယနေ့ စကားလုံး','今日のことば','Word of the day')],[k[0],T('ယနေ့ ခန်းဂျီး','今日の漢字','Kanji of the day')]].map(function(a,i){return '<div><h4>'+a[1]+' · <span lang="ja">'+H(a[0])+'</span></h4><div id="tdm'+i+'" class="m-mini"></div><a class="d-mo" href="'+mp(a[0])+'">'+T('မြေပုံ အပြည့် ဖွင့်မယ်','路線図をひらく','Open the full map')+' ›</a></div>'}).join('')+'</div></article></div>';
  }
  td.innerHTML=h;maps()}
 function load(){var l=lv;if(!D[l]||D[l]==='x'){D[l]=0;fetch('/today'+l+'.json?v=4').then(function(r){if(!r.ok)throw 0;return r.json()}).then(function(j){D[l]=j;draw()}).catch(function(){D[l]='x';draw()})}draw()}
 td.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;if(b.dataset.v){lv=+b.dataset.v;ls('dk.tlv',lv);load()}else if(b.dataset.re)load();else if(b.dataset.say)say(b.dataset.say);else if(b.dataset.rv){var c=JSON.parse(b.dataset.rv),on=RV.toggle(c);b.setAttribute('aria-pressed',on);b.textContent=on?'✓ '+T('Review ထဲမှာ','復習に入っています','In review'):'＋ Review'}else if(b.dataset.pt){var p=b.parentNode.nextSibling;p.hidden=!p.hidden;b.setAttribute('aria-expanded',!p.hidden)}else if(b.dataset.id)location.href=mp(b.dataset.id);else if(b.dataset.mr)location.href=mp(b.dataset.mr.split(':')[0])});
 var tw=innerWidth;addEventListener('resize',function(){if(innerWidth!==tw){tw=innerWidth;maps()}});
 draw();if('IntersectionObserver' in window){var io=new IntersectionObserver(function(a){if(a[0].isIntersecting){io.disconnect();load()}},{rootMargin:'900px'});io.observe(td)}else load();
 LGC.push(draw);
})()}

/* /#w=茶色 opens the word in the dictionary on the home page */
function word(){var m=location.hash.match(/^#w=(.+)/),q=E('dxq');if(!m||!q)return;var s='';try{s=decodeURIComponent(m[1])}catch(e){return}q.value=s;q.dispatchEvent(new Event('input',{bubbles:true}));var t=E('dict');if(t)t.scrollIntoView({block:'start'})}
addEventListener('hashchange',word);if(d.readyState==='complete')word();else addEventListener('load',word);

/* Android tester: one button that goes on to the next step each time it is used (0 to 2, 3 = finished). Google asks everyone to join the group and accept by themselves, so it cannot be fewer. */
var tg=E('tgo');
if(tg){(function(){var a=tg.querySelector('.d-tb'),n=tg.querySelector('.d-tn'),k=tg.querySelector('.d-tk'),li=[].slice.call(d.querySelectorAll('#tester ol li')),st=Math.min(3,Math.max(0,+ls('dk.tst')||0));
 function draw(){var g=[[T('Tester ဝင်မယ်','テスターになる','Become a tester'),T('ပွင့်လာရင် Join group ကို နှိပ်ပါ။ Play Store မှာ သုံးတဲ့ Gmail နဲ့ပဲ ဝင်ပါ','開いたら「Join group（グループに参加）」を押します。Playストアと同じGmailで','On the page that opens, tap Join group. Use the same Gmail as your Play Store')],
  [T('ဆက်မယ် — အတည်ပြုမယ်','次へ：テスターを確定','Next: confirm as tester'),T('ပွင့်လာရင် Become a tester ကို နှိပ်ပါ','開いたら「Become a tester（テスターになる）」を押します','On the page that opens, tap Become a tester')],
  [T('ဆက်မယ် — Play Store က Install','次へ：Playストアでインストール','Next: install from Google Play'),T('App မပေါ်သေးရင် မိနစ်အနည်းငယ် စောင့်ပြီး ပြန်နှိပ်ပါ','アプリが出ないときは、数分待ってもう一度','If the app is not there yet, wait a few minutes and try again')],
  [T('App ကို ဖွင့်မယ်','アプリを開く','Open the app'),T('ကျေးဇူးတင်ပါတယ်။ ၁၄ ရက် မဖျက်ဘဲ ထားပေးပါ','ありがとうございます。14日間そのままにしてください','Thank you. Please keep it for 14 days')]][st];
  a.textContent=g[0];n.textContent=g[1];a.href=li[Math.min(st,2)].querySelector('a').href;k.hidden=!st;k.textContent=T('‹ တစ်ဆင့် ပြန်သွားမယ်','‹ 1つ戻る','‹ Back one step');
  li.forEach(function(x,i){x.className=i<st?'ok':i===st?'on':''})}
 function go(x){st=x;ls('dk.tst',String(x));draw()}
 a.addEventListener('click',function(){if(st<3)setTimeout(function(){go(st+1)},700)});
 k.onclick=function(){go(Math.max(0,st-1))};
 li.slice(0,3).forEach(function(x,i){x.querySelector('a').addEventListener('click',function(){setTimeout(function(){go(i+1)},700)})});
 draw();LGC.push(draw);addEventListener('dktst',function(){st=Math.min(3,Math.max(0,+ls('dk.tst')||0));draw()})})()}

/* 14-day tester campaign (Google Play closed test): popup + Home ad. The same code is in app.js (app) and site.js (website).
   Shown for 14 days from config.json "tstart" while "tpop" and "tcamp" are true. Android browser: one button through join, confirm, install.
   Play app: today's place in the 14 days. Other devices: send the link to a friend with an Android phone. */
function dkTC(o){
 var T=o.T,D=document,U='https://dokodemonihongo.com/#tester',G='https://groups.google.com/g/dokodemo-testers/about',J='https://play.google.com/apps/testing/com.dokodemo.japanese',P='https://play.google.com/store/apps/details?id=com.dokodemo.japanese',dv=/Android/i.test(navigator.userAgent||''),last=null;
 function day0(){var m=/^(\d{4})-(\d\d)-(\d\d)$/.exec(o.start()||'');return m?new Date(+m[1],m[2]-1,+m[3]):null}
 function ymd(x){return x.getFullYear()+'-'+String(x.getMonth()+1).padStart(2,'0')+'-'+String(x.getDate()).padStart(2,'0')}
 function at(i){var a=day0();return new Date(a.getFullYear(),a.getMonth(),a.getDate()+i)}
 function n(){var a=day0(),b=new Date();return a?Math.round((new Date(b.getFullYear(),b.getMonth(),b.getDate())-a)/864e5)+1:0}
 function on(){var k=n();return k>=1&&k<=14}
 function mm(x){return String(x).replace(/\d/g,function(c){return '၀၁၂၃၄၅၆၇၈၉'[c]})}
 function dt(x){var i=x.getMonth(),q=x.getDate();return T(['ဇန်နဝါရီ','ဖေဖော်ဝါရီ','မတ်','ဧပြီ','မေ','ဇွန်','ဇူလိုင်','ဩဂုတ်','စက်တင်ဘာ','အောက်တိုဘာ','နိုဝင်ဘာ','ဒီဇင်ဘာ'][i]+' '+mm(q),(i+1)+'月'+q+'日',['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'][i]+' '+q)}
 function st(){return Math.min(3,Math.max(0,+o.step()||0))}
 function kind(){return o.play()?'play':dv?'and':'oth'}
 function track(){var k=n(),pl=o.play(),ds=pl?o.days():[],h='';for(var i=0;i<14;i++){var ok=pl&&ds.indexOf(ymd(at(i)))>-1;h+='<i class="'+(ok?'ok':'')+(i+1===k?' now':'')+(i+1<k&&!ok?' past':'')+'">'+(ok?'✓':i+1)+'</i>'}return '<div class="tc-tr" aria-hidden="true">'+h+'</div>'}
 function css(){if(D.getElementById('tccss'))return;var c=D.createElement('style');c.id='tccss';c.textContent=
 '#tcov{position:fixed;inset:0;z-index:2600;background:rgba(12,18,34,.68);display:flex;align-items:center;justify-content:center;box-sizing:border-box;padding:calc(12px + env(safe-area-inset-top,0px)) 12px calc(12px + env(safe-area-inset-bottom,0px));opacity:0;transition:opacity .25s;font-family:inherit}#tcov.on{opacity:1}#tcov *{box-sizing:border-box}'+
 '#tcov .tc-b{position:relative;width:min(420px,100%);max-height:100%;overflow-y:auto;overscroll-behavior:contain;background:#fff;color:#14223D;border-radius:30px;box-shadow:0 24px 60px rgba(0,0,0,.45);transform:translateY(30px) scale(.94);transition:transform .45s cubic-bezier(.2,1.3,.4,1);text-align:center}#tcov.on .tc-b{transform:none}'+
 '.tc-h{position:relative;overflow:hidden;background:radial-gradient(circle at 50% 38%,#2F5AA8 0,#1F3A68 45%,#14223D 100%);color:#fff;padding:20px 18px 20px}.tc-h:before{content:"";position:absolute;left:50%;top:86px;width:760px;height:760px;margin:-380px 0 0 -380px;background:repeating-conic-gradient(rgba(245,192,54,.17) 0 10deg,transparent 10deg 24deg);animation:tcR 40s linear infinite}.tc-h>*{position:relative}'+
 '.tc-h img{display:block;height:116px;width:auto;margin:0 auto;animation:tcF 3.2s ease-in-out infinite;filter:drop-shadow(0 8px 12px rgba(0,0,0,.35))}'+
 '.tc-l{display:inline-flex;align-items:baseline;gap:8px;margin-top:6px;font-weight:900;line-height:1}.tc-l b{font-size:62px;color:#F5C036;letter-spacing:-2px;text-shadow:0 4px 0 #A86A08}.tc-l span{font-size:26px;letter-spacing:1px}.tc-k{display:block;margin-top:8px;font-size:13px;font-weight:800;letter-spacing:3px;color:#FFD98A}'+
 '.tc-d{display:inline-block;margin-top:10px;background:rgba(255,255,255,.14);border-radius:16px;padding:5px 14px;font-size:14px;font-weight:700;line-height:1.6}'+
 '#tcov .tc-x{position:absolute;right:8px;top:8px;z-index:3;width:44px;height:44px;border:0;border-radius:22px;background:rgba(255,255,255,.16);color:#fff;font-size:17px;cursor:pointer}'+
 '.tc-m{padding:16px 18px 18px}.tc-m h2{margin:0;font-size:21px;font-weight:900;line-height:1.6;color:#14223D;text-wrap:balance}.tc-m p{margin:6px 0 0;font-size:15px;line-height:1.8;color:#3A465C}'+
 '.tc-tr{display:grid;grid-template-columns:repeat(7,1fr);gap:7px;margin:14px 0 2px}.tc-tr i{display:flex;align-items:center;justify-content:center;height:34px;border-radius:12px;background:#EEF2F9;color:#5B6880;font-style:normal;font-weight:800;font-size:14px}.tc-tr .ok{background:#1B8A4C;color:#fff}.tc-tr .now{outline:3px solid #F5C036;outline-offset:1px;color:#14223D;animation:tcP 1.6s ease-in-out infinite}.tc-tr .now.ok{color:#fff}.tc-tr .past{background:#F6F7FA;color:#6E7A90}'+
 '.tc-s{list-style:none;margin:14px 0 0;padding:0;display:grid;gap:8px;text-align:left}.tc-s li{display:flex;align-items:center;gap:12px;padding:9px 12px;border-radius:16px;background:#F3F6FC;font-size:15px;font-weight:700;line-height:1.6;color:#14223D}.tc-s em{flex:none;display:flex;align-items:center;justify-content:center;width:32px;height:32px;border-radius:50%;background:#1F3A68;color:#fff;font-style:normal;font-weight:900;font-size:15px}.tc-s .cur{background:#FFF4D6;box-shadow:inset 0 0 0 2px #F5C036}.tc-s .cur em{background:#D9382C}.tc-s .done em{background:#1B8A4C}.tc-s .done{color:#4A566C}'+
 '.tc-g{position:relative;overflow:hidden;display:flex;align-items:center;justify-content:center;width:100%;min-height:58px;margin-top:14px;padding:8px 16px;border:0;border-radius:30px;background:linear-gradient(95deg,#D9382C,#C92D55);color:#fff!important;font:inherit;font-size:18px;font-weight:900;line-height:1.5;text-decoration:none!important;cursor:pointer;box-shadow:0 10px 22px -8px rgba(217,56,44,.8)}.tc-g:after{content:"";position:absolute;top:0;bottom:0;left:-60%;width:40%;background:linear-gradient(100deg,transparent,rgba(255,255,255,.45),transparent);animation:tcS 3s ease-in-out infinite}'+
 '.tc-n{min-height:1.7em;margin-top:8px!important;font-size:14px!important;color:#4A566C!important}#tcov .tc-c{display:block;width:100%;min-height:46px;margin-top:4px;border:0;background:none;color:#1F3A68;font:inherit;font-size:15px;font-weight:700;cursor:pointer}'+
 '.tc-q{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-top:14px}#tcov .tc-q button{min-height:74px;padding:8px 4px;border:0;border-radius:18px;background:#EEF2F9;color:#14223D;font:inherit;font-size:14px;font-weight:800;line-height:1.5;cursor:pointer}.tc-q b{display:block;font-size:22px;line-height:1.3}.tc-f{display:inline-flex;align-items:center;min-height:44px;margin-top:6px;color:#1F3A68;font-size:15px;font-weight:700}'+
 '.tc-ad{position:relative;display:flex;align-items:center;gap:12px;width:100%;box-sizing:border-box;overflow:hidden;border:0;border-radius:24px;padding:12px 14px 12px 10px;background:linear-gradient(110deg,#14223D,#1F3A68 55%,#2F5AA8);color:#fff;font:inherit;text-align:left;cursor:pointer;box-shadow:0 10px 24px -10px rgba(20,34,61,.7)}.tc-ad:before{content:"";position:absolute;left:46px;top:50%;width:420px;height:420px;margin:-210px 0 0 -210px;background:repeating-conic-gradient(rgba(245,192,54,.16) 0 10deg,transparent 10deg 24deg);animation:tcR 40s linear infinite}.tc-ad>*{position:relative}.tc-ad img{flex:none;height:78px;width:74px;object-fit:contain}.tc-ad .t{flex:1;min-width:0}.tc-ad .t b{display:block;font-size:17px;font-weight:900;line-height:1.5}.tc-ad .t b u{text-decoration:none;color:#F5C036}.tc-ad .t small{display:block;font-size:13.5px;line-height:1.6;color:#DCE5F5}.tc-ad .bar{display:block;max-width:340px;height:7px;margin-top:7px;border-radius:4px;background:rgba(255,255,255,.2);overflow:hidden}.tc-ad .bar i{display:block;height:100%;border-radius:4px;background:#F5C036}.tc-ad .go{flex:none;align-self:center;margin:0;display:flex;align-items:center;min-height:40px;padding:0 14px;border-radius:20px;background:#F5C036;color:#14223D;font-size:14.5px;font-weight:900}'+
 'body.dark #tcov .tc-b{background:#161C28}body.dark .tc-m h2,body.dark .tc-f,body.dark #tcov .tc-c{color:#E6ECF7}body.dark .tc-m p,body.dark .tc-n{color:#D3DBEA!important}body.dark .tc-s li,body.dark .tc-tr i,body.dark #tcov .tc-q button{background:#263147;color:#E6ECF7}body.dark .tc-tr .ok{background:#1B8A4C;color:#fff}body.dark .tc-s .cur{background:#46391A}'+
 '@keyframes tcR{to{transform:rotate(360deg)}}@keyframes tcF{0%,100%{transform:translateY(0) rotate(-2deg)}50%{transform:translateY(-7px) rotate(2deg)}}@keyframes tcP{50%{outline-offset:4px}}@keyframes tcS{0%,55%{left:-60%}100%{left:130%}}'+
 '@media(max-width:350px){.tc-ad .go{display:none}}@media(max-height:700px){.tc-h img{height:78px}.tc-l b{font-size:48px}}@media(prefers-reduced-motion:reduce){#tcov,#tcov .tc-b{transition:none}.tc-h:before,.tc-h img,.tc-g:after,.tc-tr .now,.tc-ad:before{animation:none}}';D.head.appendChild(c)}
 function body(){var k=kind(),s=st(),h='';
  if(k==='play'){h='<h2>'+T('နေ့ '+mm(n())+' ရောက်ပါပြီ — ကျေးဇူးတင်ပါတယ်',n()+'日目です。ありがとうございます','Day '+n()+' — thank you!')+'</h2><p>'+T('App ကို နေ့တိုင်း ၅ မိနစ်လောက် သုံးပေးပါ။ '+dt(at(13))+' အထိ မဖျက်ပါနဲ့။','毎日5分ほど使ってください。'+dt(at(13))+'まで削除しないでください。','Please use the app for about 5 minutes every day, and keep it until '+dt(at(13))+'.')+'</p>'+track()+
   '<div class="tc-q"><button type="button" data-tc="words"><b>📖</b>'+T('စကားလုံး','ことば','Words')+'</button><button type="button" data-tc="talk"><b>💬</b>'+T('စကားပြော','会話','Dialog')+'</button><button type="button" data-tc="practice"><b>🎯</b>'+T('လေ့ကျင့်ခန်း','練習','Practice')+'</button></div><a class="tc-f" href="https://t.me/DokodemoNihongoBot" target="_blank" rel="noopener">'+T('💬 အကြံပြုချက် ပေးမယ်','💬 感想を送る','💬 Send feedback')+'</a><button type="button" class="tc-g" data-tc="x">'+T('ဆက်လေ့လာမယ်','学習を続ける','Keep learning')+'</button>';return h}
  h='<h2>'+T('Google Play မှာ လူတိုင်း သုံးနိုင်အောင် ကူညီပေးပါ','Google Playでの公開を応援してください','Help us open on Google Play')+'</h2>';
  if(k==='oth')return h+'<p>'+T('Android ဖုန်းနဲ့ ၁၄ ရက် စမ်းပေးမယ့်သူ လိုနေပါတယ်။ Android သုံးတဲ့ သူငယ်ချင်းကို ပို့ပေးပါ။','Androidで14日間試してくれる人を探しています。Androidを使う友だちに送ってください。','We need people to try the app for 14 days on an Android phone. Please send this to a friend who has one.')+'</p>'+track()+'<button type="button" class="tc-g" data-tc="share">'+T('📤 သူငယ်ချင်းကို ပို့မယ်','📤 友だちに送る','📤 Send to a friend')+'</button><p class="tc-n" aria-live="polite"></p><button type="button" class="tc-c" data-tc="x">'+T('နောက်မှ','あとで','Later')+'</button>';
  var L=[T('Google Group မှာ Join group','Googleグループで「Join group」','Join group on Google Groups'),T('Become a tester ကို နှိပ်','「Become a tester」を押す','Tap Become a tester'),T('Play Store ကနေ Install','Playストアでインストール','Install from Google Play'),T('နေ့တိုင်း ဖွင့်ပြီး ၁၄ ရက် မဖျက်နဲ့','毎日開いて14日間削除しない','Open it daily, keep it 14 days')];
  var B=[[T('① Tester ဝင်မယ်','① テスターになる','① Become a tester'),T('Play Store မှာ သုံးတဲ့ Gmail နဲ့ပဲ ဝင်ပါ','Playストアと同じGmailで','Use the same Gmail as your Play Store'),G],[T('② အတည်ပြုမယ်','② テスターを確定','② Confirm as tester'),T('ပွင့်လာရင် Become a tester ကို နှိပ်ပါ','開いたら「Become a tester」を押します','On the page that opens, tap Become a tester'),J],[T('③ Install လုပ်မယ်','③ インストール','③ Install'),T('App မပေါ်သေးရင် မိနစ်အနည်းငယ် စောင့်ပြီး ပြန်နှိပ်ပါ','アプリが出ないときは、数分待ってもう一度','If the app is not there yet, wait a few minutes and try again'),P],[T('App ကို ဖွင့်မယ်','アプリを開く','Open the app'),T('ဒီနေ့ကစပြီး Play Store က App နဲ့ သုံးပေးပါ 🙏','今日からPlayストア版を使ってください 🙏','From today, please use the Google Play app 🙏'),P]][s];
  return h+'<ol class="tc-s">'+L.map(function(x,i){return '<li class="'+(i<s?'done':i===s?'cur':'')+'"><em>'+(i<s?'✓':i+1)+'</em><span>'+x+'</span></li>'}).join('')+'</ol><a class="tc-g" data-tc="step" href="'+B[2]+'" target="_blank" rel="noopener">'+B[0]+'</a><p class="tc-n" aria-live="polite">'+B[1]+'</p>'+(s?'<button type="button" class="tc-c" data-tc="back">'+T('‹ တစ်ဆင့် ပြန်သွားမယ်','‹ 1つ戻る','‹ Back one step')+'</button>':'<button type="button" class="tc-c" data-tc="x">'+T('နောက်မှ','あとで','Later')+'</button>')}
 function close(){var v=D.getElementById('tcov');if(!v)return;D.removeEventListener('keydown',key,true);v.classList.remove('on');setTimeout(function(){v.remove()},260);try{if(last&&last.isConnected)last.focus()}catch(e){}}
 function key(e){if(e.key==='Escape'){e.stopPropagation();close()}}
 function draw(){var v=D.getElementById('tcov');if(v)v.querySelector('.tc-m').innerHTML=body()}
 function set(x){o.step(x);draw();if(o.redraw)o.redraw()}
 function share(){var t=T('Dokodemo — ဂျပန်စာ လေ့လာတဲ့ App။ Android ဖုန်းနဲ့ ၁၄ ရက် စမ်းပေးပါဦး 🙏','Dokodemo（日本語学習アプリ）をAndroidで14日間試してください 🙏','Please try Dokodemo, a Japanese learning app, for 14 days on your Android 🙏'),v=D.querySelector('#tcov .tc-n');
  function ok(){if(v)v.textContent=T('✅ Link ကူးပြီးပါပြီ — Paste လုပ်ပြီး ပို့ပါ','✅ リンクをコピーしました','✅ Link copied — paste and send it')}
  if(navigator.share)navigator.share({text:t,url:U}).catch(function(){});else if(navigator.clipboard)navigator.clipboard.writeText(t+' '+U).then(ok,function(){if(v)v.textContent=U});else if(v)v.textContent=U}
 function open(){if(D.getElementById('tcov'))return;css();last=D.activeElement;var v=D.createElement('div'),e0=dt(at(0)),e1=dt(at(13));v.id='tcov';v.className='mm';v.tabIndex=-1;v.style.outline='none';v.setAttribute('role','dialog');v.setAttribute('aria-modal','true');v.setAttribute('aria-label','14 Days Tester Challenge');
  v.innerHTML='<div class="tc-b"><button type="button" class="tc-x" data-tc="x" aria-label="'+T('ပိတ်မယ်','閉じる','Close')+'">✕</button><div class="tc-h"><img src="'+o.img(kind()==='play'?'trophy':'torch')+'" alt="ドコ先生"><div class="tc-l"><b>14</b><span>DAYS</span></div><span class="tc-k">TESTER CHALLENGE</span><span class="tc-d">📅 '+e0+' → '+e1+'</span></div><div class="tc-m">'+body()+'</div></div>';
  v.onclick=function(e){e.stopPropagation();var b=e.target.closest('[data-tc]'),k=b?b.dataset.tc:e.target===v?'x':'';if(k==='x')close();else if(k==='step'){var s=st();if(s<3)setTimeout(function(){set(s+1)},700)}else if(k==='back')set(Math.max(0,st()-1));else if(k==='share')share();else if(k&&o.go){close();o.go(k)}};
  D.addEventListener('keydown',key,true);D.body.appendChild(v);requestAnimationFrame(function(){requestAnimationFrame(function(){v.classList.add('on');try{v.focus({preventScroll:true})}catch(e){}})})}
 function card(){if(!on())return '';css();var k=kind(),d=n();return '<button type="button" class="tc-ad mm" data-tcopen="1"><img src="'+o.img(k==='play'?'trophy':'torch')+'" alt="" width="74" height="78"><span class="t"><b><u>14 DAYS</u> '+T('စိန်ခေါ်မှု','チャレンジ','Challenge')+'</b><small>'+(k==='play'?T('နေ့ '+mm(d)+' ရောက်ပါပြီ · နေ့တိုင်း ဖွင့်ပေးပါ','今日は'+d+'日目・毎日開いてください','Day '+d+' · open it every day'):k==='and'?T('Android Tester လိုနေပါတယ် · အခမဲ့','Androidテスター募集中・無料','Android testers wanted · free'):T('Android သုံးတဲ့ သူငယ်ချင်းကို ပို့ပါ','Androidの友だちに送る','Send to a friend with Android'))+'</small><span class="bar"><i style="width:'+Math.round(d/14*100)+'%"></i></span></span><span class="go">'+(k==='play'?mm2(d)+'/'+mm2(14):k==='and'?T('ဝင်မယ်','参加','Join'):T('ပို့မယ်','送る','Send'))+'</span></button>'}
 function mm2(x){return T(mm(x),x,x)}
 /* once a day by itself; not again after the three steps, and only once on phones that are not Android */
 function due(){if(!on())return false;var k=kind(),v=o.seen();if(k==='and'&&st()>=3)return false;return k==='oth'?String(v||'').slice(0,2)!=='o:':v!==ymd(new Date())}
 function auto(){o.seen(kind()==='oth'?'o:'+o.start():ymd(new Date()));open()}
 D.addEventListener('click',function(e){if(e.target.closest&&e.target.closest('[data-tcopen]')){e.stopPropagation();e.preventDefault();open()}},true);
 return {on:on,open:open,card:card,due:due,auto:auto,draw:draw,close:close}}
/* switches and the first day come from the app's config.json, so app and website always agree */
(function(){if(/^\/(checkout|payment|pro|admin|my-account|privacy|delete-account)/.test(location.pathname)||!E('today')&&!/^\/(quiz|review|bushu|map|me)/.test(location.pathname))return;
 var c={},ad=null,tc=dkTC({T:T,start:function(){return c.tpop!==false&&c.tcamp===true?c.tstart:''},play:function(){return false},days:function(){return []},step:function(v){return ls('dk.tst',v)},seen:function(v){return ls('dk.tcd',v)},img:function(k){return '/doko/'+k+'.webp'},redraw:function(){dispatchEvent(new Event('dktst'))}});
 function draw(){if(ad)ad.innerHTML=tc.card();tc.draw()}
 function busy(){return document.hidden||[].some.call(d.querySelectorAll('[aria-modal="true"]'),function(x){return x.getClientRects().length})}
 function wait(k){setTimeout(function(){if(!busy()&&tc.due()&&location.hash!=='#tester')tc.auto();else if(k<40)wait(k+1)},k?3000:4000)}
 fetch('https://dokodemojapanese.github.io/config.json?t='+Date.now(),{cache:'no-store'}).then(function(r){return r.json()}).then(function(j){c=j||{};if(!tc.on())return;var s=E('study')||E('today');if(s){ad=d.createElement('div');ad.className='d-s';ad.id='tcad';s.parentNode.insertBefore(ad,s)}draw();LGC.push(draw);if(/[?&]tester=1/.test(location.search))tc.open();else wait(0)}).catch(function(){})})();

/* countdown to the next JLPT (first Sunday of July / December) */
var cd=E('cdn');
if(cd){var n=new Date(),t0=new Date(n.getFullYear(),n.getMonth(),n.getDate()),c=[];[0,1].forEach(function(y){[6,11].forEach(function(m){var x=new Date(n.getFullYear()+y,m,1);x.setDate(1+(7-x.getDay())%7);if(x>=t0)c.push(x)})});var x=c[0];cd.textContent=Math.round((x-t0)/864e5);[].forEach.call(d.querySelectorAll('[data-cd]'),function(s){var l=s.dataset.cd;s.textContent=l==='ja'?x.getFullYear()+'年'+(x.getMonth()+1)+'月'+x.getDate()+'日（日）':l==='en'?x.toLocaleDateString('en-GB',{weekday:'long',day:'numeric',month:'long',year:'numeric'}):x.getFullYear()+' ခုနှစ် '+(x.getMonth()===6?'ဇူလိုင်':'ဒီဇင်ဘာ')+'လ '+x.getDate()+' ရက် (တနင်္ဂနွေ)'})}
})();
