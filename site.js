/* Dokodemo Nihongo: header menu, start line, study today, related-word lines. No libraries. */
(function(){
var d=document,B=d.body,E=function(i){return d.getElementById(i)};
function ls(k,v){try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v)}catch(e){return null}}
function LG(){return (B.className.match(/l-(my|ja|en)/)||[])[1]||'my'}
function T(a,b,c){var l=LG();return l==='ja'?b:l==='en'?c:a}
function M(m,e){return LG()==='my'?m:(e||m)}
function H(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function ev(n){try{if(window.gtag)gtag('event',n)}catch(e){}}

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
red(B);new MutationObserver(function(a){a.forEach(function(x){if(x.type==='characterData')red(x.target);else [].forEach.call(x.addedNodes,red)})}).observe(B,{childList:true,subtree:true,characterData:true});

/* header */
var h=E('hd'),bg=E('bg'),ds=h?[].slice.call(h.querySelectorAll('.d-nav details')):[];
function shut(){if(!h)return;h.classList.remove('open');d.documentElement.classList.remove('d-lock');if(bg){bg.textContent='☰';bg.setAttribute('aria-expanded','false')}}
if(bg)bg.onclick=function(){var o=h.classList.toggle('open');d.documentElement.classList.toggle('d-lock',o);bg.textContent=o?'✕':'☰';bg.setAttribute('aria-expanded',o)};
ds.forEach(function(x){x.addEventListener('toggle',function(){if(x.open&&!h.classList.contains('open'))ds.forEach(function(y){if(y!==x)y.open=false})})});
d.addEventListener('click',function(e){if(!h)return;if(!e.target.closest('.d-nav details'))ds.forEach(function(x){if(!h.classList.contains('open'))x.open=false});if(e.target.closest('.d-sh a')){ds.forEach(function(x){x.open=false});shut()}});
d.addEventListener('keydown',function(e){if(e.key==='Escape'){ds.forEach(function(x){x.open=false});shut()}});
/* keep the chosen language when a link opens the app */
d.addEventListener('click',function(e){var a=e.target.closest('a[href^="/app.html?"]');if(!a||e.defaultPrevented)return;var u=a.getAttribute('href');if(u.indexOf('hl=')<0)a.setAttribute('href',u+'&hl='+LG());else a.setAttribute('href',u.replace(/hl=\w+/,'hl='+LG()))});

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
 function sp(s){return '<button type="button" class="d-sp" data-say="'+H(s)+'" aria-label="'+T('နားထောင်','聞く','Listen')+'"><svg width="25" height="25" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z" fill="currentColor"/><path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11"/></svg></button>'}
 function ex(s,q,r,m){return '<button type="button" class="d-ex" data-say="'+H(q)+'"><span lang="ja">'+H(s)+'</span>'+(r&&r!==s?'<i lang="ja">'+H(r)+'</i>':'')+'<small>'+H(m)+'</small></button>'}
 function mo(q,a,b,c){return '<a class="d-mo" href="/app.html?from=home&amp;src=web&amp;tab=words&amp;'+q+'">'+T(a,b,c)+' ›</a>'}
 function net(c,hub,mean,ws){return ws.length?'<div class="d-nl" style="--c:'+c+'" tabindex="0"><div class="d-hub"><b lang="ja">'+H(hub)+'</b><small>'+H(mean)+'</small></div>'+ws.map(function(w){return '<a href="/#w='+encodeURIComponent(w[0])+'"><b lang="ja">'+H(w[0])+'</b><i lang="ja">'+H(w[1])+'</i><small>'+H(M(w[2],w[3]))+'</small></a>'}).join('')+'</div>':''}
 function draw(){
  var x=D[lv],h='';
  if(!fix)h='<div class="d-sw" role="group" aria-label="JLPT">'+[5,4,3,2,1].map(function(l){return '<button type="button" data-v="'+l+'" aria-pressed="'+(l===lv)+'"'+(l===lv?' class="on"':'')+'>N'+l+'</button>'}).join('')+'</div>';
  if(x==='x')h+='<div class="d-c"><img class="dk-s" style="align-self:flex-start" src="/doko/wifi.webp" alt=""><p class="d-rd">'+T('ဖွင့်လို့ မရသေးပါ။ အင်တာနက် စစ်ပြီး ပြန်စမ်းပါ။','読み込めませんでした。接続を確認してください。','Could not load. Check your connection and try again.')+'</p><button type="button" class="d-ex" data-re="1">↻ '+T('ပြန်စမ်းမယ်','もう一度','Try again')+'</button></div>';
  else if(!x)h+='<div class="d-c" style="min-height:420px;align-items:center;justify-content:center"><img class="dk-s" src="/doko/books.webp" alt=""><p class="d-rd">'+T('ဖွင့်နေပါတယ်…','読み込み中…','Loading…')+'</p></div>';
  else{
   var w=pick(x.w),k=pick(x.k),g=pick(x.g),f=k[5][0];
   h+='<div class="d-td"><article class="d-c"><h3>'+T('ယနေ့ စကားလုံး','今日のことば','Word of the day')+'</h3><div class="d-hd"><div><div class="d-jp" lang="ja">'+H(w[0])+'</div><div class="d-rd" lang="ja">'+H(w[1])+'</div></div>'+sp(w[1])+'</div><div class="d-mn">'+H(M(w[2],w[3]))+'</div>'+(w[4]?ex(w[4][0],w[4][0],'',M(w[4][1],w[4][2])):'')+mo('jl='+lv+'&amp;jt=kotoba','N'+lv+' စကားလုံးများ','N'+lv+' 語彙へ','N'+lv+' words')+'</article>'
   +'<article class="d-c"><h3>'+T('ယနေ့ ခန်းဂျီး','今日の漢字','Kanji of the day')+'</h3><div class="d-hd"><span class="d-jp k" lang="ja">'+H(k[0])+'</span><div><div class="d-mn">'+H(M(k[3],k[4]))+'</div><div class="d-rd" lang="ja">'+(k[1]?'音 '+H(k[1]):'')+(k[1]&&k[2]?'<br>':'')+(k[2]?'訓 '+H(k[2]):'')+'</div></div>'+sp(f[1]||f[0])+'</div><div class="d-x2">'+k[5].map(function(y){return ex(y[0],y[1]||y[0],y[1],M(y[2],y[3]))}).join('')+'</div>'+mo('jl='+lv+'&amp;jt=kanji','N'+lv+' ခန်းဂျီးများ','N'+lv+' 漢字へ','N'+lv+' kanji')+'</article>'
   +'<article class="d-c w"><h3>'+T('ယနေ့ သဒ္ဒါ','今日の文法','Grammar of the day')+'</h3><div class="d-g2"><div><div class="d-jp g" lang="ja">'+H(g[0])+'</div><div class="d-mn">'+H(M(g[1],g[2]))+'</div></div><div class="d-x2">'+g[3].map(function(y){return ex(y[0],y[0],'',M(y[1],y[2]))}).join('')+'</div></div>'+mo('v=gram&amp;gl='+lv,'N'+lv+' သဒ္ဒါများ','N'+lv+' 文法へ','N'+lv+' grammar')+'</article>'
   +'<article class="d-c w"><h3>'+T('ယနေ့ စကားလုံး လိုင်းများ','今日のことば路線','Word lines of the day')+'</h3><p class="d-rd" style="margin:0">'+T('ခန်းဂျီးတစ်လုံးက လိုင်းတစ်ခု။ အဲဒီခန်းဂျီးပါတဲ့ စကားလုံးတွေက ဘူတာတွေပါ။ နှိပ်ရင် အဘိဓာန်မှာ ပွင့်ပါမယ်။','漢字ひとつが一つの路線、その漢字を使うことばが駅です。タップすると辞書で開きます。','Each kanji is a line, and the words that use it are its stations. Tap one to open it in the dictionary.')+'</p><div class="d-net">'+w[5].map(function(r,i){return r[0]===k[0]?'':net(C[(i+1)%3],r[0],M(r[1],r[2]),r[3])}).join('')+net(C[0],k[0],M(k[3],k[4]),k[6])+'</div></article></div>';
  }
  td.innerHTML=h}
 function load(){var l=lv;if(!D[l]||D[l]==='x'){D[l]=0;fetch('/today'+l+'.json?v=3').then(function(r){if(!r.ok)throw 0;return r.json()}).then(function(j){D[l]=j;draw()}).catch(function(){D[l]='x';draw()})}draw()}
 function say(s){try{var u=new SpeechSynthesisUtterance(s);u.lang='ja-JP';u.rate=.9;var v=speechSynthesis.getVoices().filter(function(x){return /ja/i.test(x.lang)})[0];if(v)u.voice=v;speechSynthesis.cancel();speechSynthesis.speak(u)}catch(e){}}
 td.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;if(b.dataset.v){lv=+b.dataset.v;ls('dk.tlv',lv);load()}else if(b.dataset.re)load();else if(b.dataset.say)say(b.dataset.say)});
 draw();if('IntersectionObserver' in window){var io=new IntersectionObserver(function(a){if(a[0].isIntersecting){io.disconnect();load()}},{rootMargin:'900px'});io.observe(td)}else load();
 var lg=LG();new MutationObserver(function(){if(LG()!==lg){lg=LG();draw()}}).observe(B,{attributes:true,attributeFilter:['class']});
})()}

/* /#w=茶色 opens the word in the dictionary on the home page */
function word(){var m=location.hash.match(/^#w=(.+)/),q=E('dxq');if(!m||!q)return;var s='';try{s=decodeURIComponent(m[1])}catch(e){return}q.value=s;q.dispatchEvent(new Event('input',{bubbles:true}));var t=E('dict');if(t)t.scrollIntoView({block:'start'})}
addEventListener('hashchange',word);if(d.readyState==='complete')word();else addEventListener('load',word);

/* countdown to the next JLPT (first Sunday of July / December) */
var cd=E('cdn');
if(cd){var n=new Date(),t0=new Date(n.getFullYear(),n.getMonth(),n.getDate()),c=[];[0,1].forEach(function(y){[6,11].forEach(function(m){var x=new Date(n.getFullYear()+y,m,1);x.setDate(1+(7-x.getDay())%7);if(x>=t0)c.push(x)})});var x=c[0];cd.textContent=Math.round((x-t0)/864e5);[].forEach.call(d.querySelectorAll('[data-cd]'),function(s){var l=s.dataset.cd;s.textContent=l==='ja'?x.getFullYear()+'年'+(x.getMonth()+1)+'月'+x.getDate()+'日（日）':l==='en'?x.toLocaleDateString('en-GB',{weekday:'long',day:'numeric',month:'long',year:'numeric'}):x.getFullYear()+' ခုနှစ် '+(x.getMonth()===6?'ဇူလိုင်':'ဒီဇင်ဘာ')+'လ '+x.getDate()+' ရက် (တနင်္ဂနွေ)'})}
})();
