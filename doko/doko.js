/* Doko Sensei: tap him and he hops, says a short Japanese phrase and shows what it means. */
(function(){
var d=document,P=[['がんばって！','ကြိုးစားနော် 💪','You can do it!'],['できるよ！','လုပ်နိုင်ပါတယ်!','You’ve got this!'],['一緒にがんばろう！','အတူတူ ကြိုးစားကြမယ်!','Let’s do our best together!'],['一歩ずつ','တစ်လှမ်းချင်း သွားကြမယ်','One step at a time'],['毎日コツコツ','နေ့တိုင်း နည်းနည်းချင်း','A little every day'],['間違えてもOK！','မှားလည်း ကိစ္စမရှိဘူး!','Mistakes are OK!'],['声に出して読もう','အသံထွက်ပြီး ဖတ်ကြည့်ရအောင်','Read it out loud'],['継続は力なり','ဇွဲရှိရင် အောင်မြင်တယ်','Persistence is power'],['千里の道も一歩から','ခရီးဝေးလည်း တစ်လှမ်းကစ','A long road starts with one step'],['七転び八起き','ခုနစ်ခါလဲ ရှစ်ခါထ','Fall seven times, rise eight'],['その調子！','ဒီအတိုင်း ဆက်သွား!','Keep it up!'],['すごい！','တော်လိုက်တာ!','Amazing!']],n=Math.floor(Math.random()*P.length);
function lang(){return (d.body.className.match(/l-(my|ja|en)/)||[])[1]||'my'}
function say(s){try{var u=new SpeechSynthesisUtterance(s);u.lang='ja-JP';u.rate=.9;var v=speechSynthesis.getVoices().filter(function(x){return /ja/i.test(x.lang)})[0];if(v)u.voice=v;speechSynthesis.cancel();speechSynthesis.speak(u)}catch(e){}}
d.addEventListener('click',function(e){
 var b=e.target.closest&&e.target.closest('.dk');
 [].forEach.call(d.querySelectorAll('.dk.on'),function(x){if(x!==b)x.classList.remove('on')});
 if(!b)return;e.preventDefault();
 var p=P[n++%P.length],l=lang(),s=b.querySelector('.sy')||(b.closest('.doko')||b).querySelector('.bub');
 if(!s&&!b.closest('.doko')){s=d.createElement('span');s.className='sy pop';s.setAttribute('aria-live','polite');b.insertBefore(s,b.firstChild)}
 if(s){s.innerHTML='';var j=d.createElement('b'),m=d.createElement('small');j.lang='ja';j.textContent=p[0];s.appendChild(j);if(l!=='ja'){m.textContent=l==='en'?p[2]:p[1];m.style.fontSize='13.5px';s.appendChild(m)}}
 b.classList.add('on');b.classList.remove('hop');void b.offsetWidth;b.classList.add('hop');say(p[0]);
});
})();
