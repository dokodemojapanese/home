/* Dokodemo Nihongo: review cards. Kept on this device only. */
(function(){
var d=document,P=window.DKP,T=P.T,M=P.M,H=P.H,R=P.rv,el=d.getElementById('rvp');if(!el)return;
var q=[],i=0,open=false,ok=0,miss={},run=false,rev=P.ls('dk.rvm')==='1',fl='all';
function c(id){return R.all()[id]}
function steps(b){var s='<span class="r-st" aria-label="'+T('အဆင့်','段階','Step')+' '+b+'/6">';for(var j=1;j<=6;j++)s+='<i'+(j<=b?' class="on"':'')+'></i>';return s+'</span>'}
function when(x){var n=x.d-P.day();return n<=0?T('ဒီနေ့','今日','Today'):n===1?T('မနက်ဖြန်','明日','Tomorrow'):T(n+' ရက်နေရင်',n+'日後','In '+n+' days')}
function kind(t){return t==='k'?T('ခန်းဂျီး','漢字','Kanji'):t==='g'?T('သဒ္ဒါ','文法','Grammar'):T('စကားလုံး','ことば','Word')}
function doko(k,t){return '<div class="r-dk"><p>'+t+'</p><img class="dk-s" src="/doko/'+k+'.webp" alt="" style="--h:130px"></div>'}
function card(){var id=q[i],x=c(id);if(!x){next();return ''}
 var f=rev?'<div class="r-mn">'+H(M(x.m,x.e))+'</div>':'<div class="r-jp'+(x.t==='k'?' k':x.k.length>6?' s':'')+'" lang="ja">'+H(x.k)+'</div>';
 var bk=(rev?'<div class="r-jp'+(x.t==='k'?' k':x.k.length>6?' s':'')+'" lang="ja">'+H(x.k)+'</div>':'')+(x.r&&x.r!==x.k?'<div class="r-rd" lang="ja">'+H(x.r)+'</div>':'')+(rev?'':'<div class="r-mn">'+H(M(x.m,x.e))+'</div>')+(x.x?'<div class="r-ex" lang="ja">'+P.rub(x.x)+'</div>':'');
 return '<div class="r-pg"><span>'+(i+1)+' / '+q.length+'</span><div><i style="width:'+(i/q.length*100)+'%"></i></div><button type="button" class="m-bt" data-a="stop">'+T('ရပ်မယ်','やめる','Stop')+'</button></div><div class="r-cd"><div class="r-k">'+kind(x.t)+(x.lv?' · N'+x.lv:'')+steps(x.b)+'</div>'+f
 +(open?'<div class="r-bk">'+bk+'</div><button type="button" class="d-sp" data-say="'+H(x.t==='w'&&x.r?x.r:x.k.replace(/[〜~]/g,''))+'" aria-label="'+T('နားထောင်','聞く','Listen')+'">'+P.spk+'</button>':'')+'</div>'
 +(open?'<div class="r-gr"><button type="button" data-g="0" class="a"><b>'+T('မမှတ်မိဘူး','忘れた','Forgot')+'</b><small>'+T('ဒီနေ့ ပြန်လာမယ်','今日もう一度','Again today')+'</small></button><button type="button" data-g="1" class="b"><b>'+T('ခက်တယ်','難しい','Hard')+'</b><small>'+T('မနက်ဖြန်','明日','Tomorrow')+'</small></button><button type="button" data-g="2" class="c"><b>'+T('မှတ်မိတယ်','覚えた','Got it')+'</b><small>'+(function(n){return T(n+' ရက်နေရင်',n+'日後','In '+n+(n===1?' day':' days'))})(R.gap[Math.min(6,x.b+1)])+'</small></button></div>'
 :'<button type="button" class="m-bt r r-op" data-a="open">'+T('အဖြေ ကြည့်မယ်','答えを見る','Show the answer')+'</button>')}
function next(){i++;open=false;if(i>=q.length)run='done'}
function home(){var o=R.all(),ids=Object.keys(o),due=R.due(),done=ids.filter(function(k){return o[k].b>=5}).length,fv=P.fav(),un=fv.filter(function(k){return !o['w:'+k]&&!o['k:'+k]});
 var h='<div class="r-sm"><div><b>'+due.length+'</b><span>'+T('ဒီနေ့ ပြန်ကြည့်ရန်','今日の復習','Due today')+'</span></div><div><b>'+ids.length+'</b><span>'+T('ကတ် အားလုံး','すべてのカード','All cards')+'</span></div><div><b>'+done+'</b><span>'+T('ကောင်းကောင်း မှတ်မိပြီ','しっかり覚えた','Well learned')+'</span></div></div>';
 if(run==='done')h+=doko(ok===q.length?'trophy':'thumb',T('ပြီးပါပြီ။ ကတ် '+q.length+' ကတ်ထဲက '+ok+' ကတ် မှတ်မိပါတယ်။','おつかれさま！'+q.length+'枚のうち'+ok+'枚、覚えていました。','Done! You remembered '+ok+' of '+q.length+'.'));
 else if(!ids.length)h+=doko('point',T('ကတ် မရှိသေးပါ။ ယနေ့ လေ့လာရန် (သို့) မြေပုံမှာ ＋ Review ကို နှိပ်ပါ။','まだカードがありません。「今日の学習」か路線図で＋Reviewを押してください。','No cards yet. Tap ＋ Review in Study today or on the map.'));
 h+='<div class="r-go">'+(due.length?'<button type="button" class="m-bt r" data-a="go">'+T('စမယ်','復習をはじめる','Start')+' ('+due.length+')</button>':ids.length?'<button type="button" class="m-bt r" data-a="all">'+T('အားလုံး ပြန်ကြည့်မယ်','すべて復習する','Review them all')+'</button>':'<a class="m-bt r" href="/#today">'+T('ယနေ့ လေ့လာရန်','今日の学習へ','Study today')+'</a><a class="m-bt" href="/map.html">'+T('မြေပုံ ဖွင့်မယ်','路線図をひらく','Open the map')+'</a>')
 +(ids.length?'<button type="button" class="m-bt" data-a="rev" aria-pressed="'+rev+'">'+(rev?T('အဓိပ္ပာယ် → ဂျပန်စာ','意味 → 日本語','Meaning → Japanese'):T('ဂျပန်စာ → အဓိပ္ပာယ်','日本語 → 意味','Japanese → Meaning'))+' ⇄</button>':'')+(un.length?'<button type="button" class="m-bt" data-a="fav">★ '+T('သိမ်းထားတဲ့ စကားလုံး '+un.length+' လုံး ထည့်မယ်','保存したことば'+un.length+'語を追加','Add '+un.length+' saved words')+'</button>':'')+'</div>';
 if(ids.length){ids.sort(function(a,b){return o[a].d-o[b].d||o[b].a-o[a].a});var ks=['all','w','k','g'].filter(function(t){return t==='all'||ids.some(function(k){return o[k].t===t})});
  h+='<div class="m-ch r-f">'+(ks.length>2?ks.map(function(t){return '<button type="button" data-f="'+t+'" aria-pressed="'+(fl===t)+'">'+(t==='all'?T('အားလုံး','すべて','All'):kind(t))+'</button>'}).join(''):'')+'</div><ul class="r-l">'+ids.filter(function(k){return fl==='all'||o[k].t===fl}).map(function(k){var x=o[k];return '<li><button type="button" class="r-w" data-say="'+H(x.t==='w'&&x.r?x.r:x.k.replace(/[〜~]/g,''))+'"><b lang="ja">'+H(x.k)+'</b><span>'+H(M(x.m,x.e))+'</span></button>'+steps(x.b)+'<em>'+when(x)+'</em>'+(x.t==='g'?'':'<a href="/map.html#q='+encodeURIComponent(x.k)+'">'+T('မြေပုံ','路線図','Map')+'</a>')+'<button type="button" class="r-x" data-x="'+H(k)+'" aria-label="'+T('ဖယ်မယ်','はずす','Remove')+' '+H(x.k)+'">✕</button></li>'}).join('')+'</ul>'}
 return h+'<p class="d-key">'+T('အကောင့်မဝင်ရင် ကတ်တွေက ဒီဘရောက်ဇာထဲမှာပဲ ရှိပါတယ်။ ကိုယ့်စာမျက်နှာမှာ Google နဲ့ ဝင်ထားရင် စက်တိုင်းမှာ တူပါမယ်။ မှတ်မိတဲ့ကတ်က ၁၊ ၃၊ ၇၊ ၁၄၊ ၃၀၊ ၆၀ ရက် ခြားပြီး ပြန်လာပါမယ်။','ログインしない場合、カードはこのブラウザにだけ保存されます。マイページでGoogleログインすると、どの端末でも同じカードが使えます。覚えたカードは1・3・7・14・30・60日後に出てきます。','Without signing in, cards stay only in this browser. Sign in with Google on My page to have them on every device. Cards you remember come back after 1, 3, 7, 14, 30 and 60 days.')+'</p>'}
function draw(){el.innerHTML=run===true?card():'';if(run!==true)el.innerHTML=home()}
el.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;var D=b.dataset;
 if(D.say!==undefined){P.say(D.say);return}
 if(D.g!==undefined){var g=+D.g,id=q[i];if(run!==true)return;R.grade(id,g);if(g===0&&q.filter(function(x){return x===id}).length<3)q.push(id);if(g===0)miss[id]=1;next();if(run==='done'){var u={};q.forEach(function(x){u[x]=1});q=Object.keys(u);ok=q.filter(function(x){return !miss[x]}).length}draw();return}
 if(D.x){var o=R.all();delete o[D.x];R.save(o);draw();return}
 if(D.f){fl=D.f;draw();return}
 if(D.a==='open'){open=true;draw();var x=c(q[i]);if(x&&x.t!=='k')P.say(x.t==='w'&&x.r?x.r:x.k.replace(/[〜~]/g,''));return}
 if(D.a==='stop'){run=false;draw();return}
 if(D.a==='rev'){rev=!rev;P.ls('dk.rvm',rev?'1':'0');draw();return}
 if(D.a==='go'||D.a==='all'){q=D.a==='go'?R.due():Object.keys(R.all());q.sort(function(){return Math.random()-.5});i=0;ok=0;miss={};open=false;run=true;draw();el.scrollIntoView({block:'start'});return}
 if(D.a==='fav'){b.disabled=true;var s=function(){DKM.load().then(function(){P.fav().forEach(function(k){var n=DKM.node(k);if(n&&!R.get(n.t,n.k))R.toggle({t:n.t,k:n.k,r:n.r,m:n.m,e:n.e,lv:n.lv})});draw()}).catch(function(){b.disabled=false})};if(window.DKM)s();else{var j=d.createElement('script');j.src='/map/map.js?v=4';j.onload=s;d.head.appendChild(j)}}});
d.addEventListener('keydown',function(e){if(run!==true||/INPUT|TEXTAREA/.test(e.target.tagName))return;if((e.key===' '||e.key==='Enter')&&!open&&e.target.tagName!=='BUTTON'){e.preventDefault();open=true;draw()}else if(open&&/^[123]$/.test(e.key)){var b=el.querySelector('[data-g="'+(e.key-1)+'"]');if(b)b.click()}});
draw();P.onLang(draw);addEventListener('dksync',function(){if(run!==true)draw()});
})();
