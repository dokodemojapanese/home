/* Dokodemo Nihongo: Google sign-in and cloud copy of the website progress (same Firebase project as the app).
   Saved at users/{uid}/web/main, apart from the app's own backup in users/{uid}.
   Each save is read, merged, then written with a version check, so two devices do not overwrite each other. */
(function(){
var P=window.DKP,d=document;if(!P)return;
var ON=true; /* false = only browsers opened once with ?cloud=1 */
try{if(/[?&]cloud=1/.test(location.search))localStorage.setItem('dk.cltest','1')}catch(e){}
if(!ON&&P.ls('dk.cltest')!=='1')return;
var CFG={apiKey:'AIzaSyD9P_ur4AeKnTChUpc90IKb3cVO2siNNxE',authDomain:'dokodemo-push.firebaseapp.com',projectId:'dokodemo-push',appId:'1:942835095638:web:e62989a4ab6692f22543f7'};
var SDK='https://www.gstatic.com/firebasejs/10.12.2/',A=null,U=null,busy=null,last='',tm=0,ST={on:true,u:null,s:'',t:0,ready:false};
function js(u){return new Promise(function(y,n){var s=d.createElement('script');s.src=u;s.onload=y;s.onerror=function(){s.remove();n({code:'net'})};d.head.appendChild(s)})}
function auth(){return A||(A=js(SDK+'firebase-app-compat.js').then(function(){return js(SDK+'firebase-auth-compat.js')}).then(function(){if(!firebase.apps.length)firebase.initializeApp(CFG);ST.ready=true;return firebase.auth()}).catch(function(e){A=null;throw e}))}
function tell(s){ST.s=s;ST.u=U?{n:U.displayName||'',e:U.email||''}:null;ST.t=+(P.ls('dk.clt')||0);dispatchEvent(new Event('dkcloud'))}
function dev(){var i=P.ls('dk.dev');if(!i){i=Math.random().toString(36).slice(2,8)+Date.now().toString(36).slice(-4);P.ls('dk.dev',i)}return i}
var J=P.jget,W=function(k,v){P.ls(k,JSON.stringify(v))};
/* list of ids after both sides changed: kept if new, dropped if one side removed something both had */
function ids(l,c,b){var B={},L={},C={},o=[];b.forEach(function(x){B[x]=1});l.forEach(function(x){L[x]=1});c.forEach(function(x){C[x]=1});l.concat(c).forEach(function(x){if(o.indexOf(x)<0&&(L[x]&&C[x]||!B[x]))o.push(x)});return o}
function local(){return {rv:J('dk.rv',{}),sn:J('dk.sn',{}),ls:J('dk.ls',{}),mk:J('dk.mk',[]),fav:J('dxfav',[]),goal:P.ls('dk.goal')||'',act:J('dk.act',{}),rvd:J('dk.rvd',[])}}
function merge(l,c,b){var o={v:1,rv:{},sn:{},ls:{},act:{}};c=c||{};b=b||{};
 var lr=l.rv,cr=c.rv||{};ids(Object.keys(lr),Object.keys(cr),b.rv||[]).forEach(function(i){var x=lr[i],y=cr[i];o.rv[i]=!y||x&&(x.u||x.a||0)>=(y.u||y.a||0)?x:y});
 var cs=c.sn||{};Object.keys(l.sn).concat(Object.keys(cs)).forEach(function(i){if(o.sn[i])return;var x=l.sn[i],y=cs[i];o.sn[i]=!y?x:!x?y:x[2]!==y[2]?(x[2]>y[2]?x:y):(x[0]+x[1]>=y[0]+y[1]?x:y)});
 var cl=c.ls||{};Object.keys(l.ls).concat(Object.keys(cl)).forEach(function(k){var z=o.ls[k]={},x=l.ls[k]||{},y=cl[k]||{};Object.keys(x).concat(Object.keys(y)).forEach(function(i){z[i]=Math.max(x[i]||0,y[i]||0)})});
 var cm=c.mk||[],m={};cm.concat(l.mk).forEach(function(x){m[x.t]=x});o.mk=ids(l.mk.map(function(x){return ''+x.t}),cm.map(function(x){return ''+x.t}),b.mk||[]).map(function(t){return m[t]}).sort(function(x,y){return y.t-x.t}).slice(0,60);
 o.fav=ids(l.fav,c.fav||[],b.fav||[]).slice(0,200);o.goal=l.goal!==(b.goal||'')?l.goal:c.goal||l.goal;
 o.rvd=l.rvd.concat(c.rvd||[]).filter(function(x,i,a){return a.indexOf(x)===i}).sort(function(x,y){return x-y}).slice(-400);
 Object.keys(c.act||{}).forEach(function(k){o.act[k]=c.act[k]});o.act[dev()]=l.act;return o}
function others(act){var o={},me=dev();Object.keys(act).forEach(function(k){if(k===me)return;Object.keys(act[k]).forEach(function(t){var x=act[k][t],y=o[t]=o[t]||{n:0,o:0};['n','o'].forEach(function(f){y[f]+=x[f]||0});['k','w','g','l'].forEach(function(f){if(x[f]){y[f]=y[f]||[0,0];y[f][0]+=x[f][0];y[f][1]+=x[f][1]}})})});return o}
function apply(o){W('dk.rv',o.rv);W('dk.sn',o.sn);W('dk.ls',o.ls);W('dk.mk',o.mk);W('dxfav',o.fav);W('dk.rvd',o.rvd);if(o.goal)P.ls('dk.goal',o.goal);W('dk.act2',others(o.act))}
function base(o){W('dk.clb',{rv:Object.keys(o.rv),mk:o.mk.map(function(x){return ''+x.t}),fav:o.fav,goal:o.goal})}
function wipe(){['dk.rv','dk.sn','dk.ls','dk.mk','dxfav','dk.rvd','dk.goal','dk.act','dk.act2','dk.clb','dk.dev'].forEach(function(k){try{localStorage.removeItem(k)}catch(e){}})}
function url(){return 'https://firestore.googleapis.com/v1/projects/'+CFG.projectId+'/databases/(default)/documents/users/'+U.uid+'/web/main'}
function fail(r){var e={code:r.status===403?'rule':'http'+r.status};throw e}
function snap(){var l=local();return JSON.stringify([l.rv,l.sn,l.ls,l.mk,l.fav,l.goal,l.act])}
function once(n){var t,ut='';return U.getIdToken().then(function(x){t=x;return fetch(url(),{headers:{Authorization:'Bearer '+t},cache:'no-store'})}).then(function(r){if(r.status===404)return null;if(!r.ok)fail(r);return r.json()}).then(function(j){
  var c=null;if(j){ut=j.updateTime;try{c=JSON.parse(j.fields.d.stringValue)}catch(e){c=null}}
  /* another account used this browser before: its progress is already in its own cloud copy, so start from this account's copy */
  var was=P.ls('dk.clu');if(was&&was!==U.uid)wipe();
  var o=merge(local(),c,J('dk.clb',{})),s=JSON.stringify(o);if(s.length>9e5){Object.keys(o.sn).sort(function(a,b){return o.sn[a][2]-o.sn[b][2]}).slice(0,Math.ceil(Object.keys(o.sn).length/3)).forEach(function(i){delete o.sn[i]});s=JSON.stringify(o)}
  return fetch(url()+'?updateMask.fieldPaths=d&updateMask.fieldPaths=ts&'+(ut?'currentDocument.updateTime='+encodeURIComponent(ut):'currentDocument.exists=false'),{method:'PATCH',headers:{'Content-Type':'application/json',Authorization:'Bearer '+t},body:JSON.stringify({fields:{d:{stringValue:s},ts:{timestampValue:new Date().toISOString()}}})}).then(function(r){
   if((r.status===400||r.status===409||r.status===404||r.status===412)&&n<3)return new Promise(function(y){setTimeout(y,300*(n+1))}).then(function(){return once(n+1)});if(!r.ok)fail(r);
   /* answers given while the save was on its way stay on this device and go up next time */
   var now=local(),b0=J('dk.clb',{});base(o);P.ls('dk.clu',U.uid);var z=merge(now,o,b0);apply(z);last=snap();P.ls('dk.clt',Date.now());P.rv.badge();dispatchEvent(new Event('dksync'))})})}
function sync(force){if(!U)return Promise.resolve();if(busy)return busy;if(!force&&snap()===last)return Promise.resolve();tell('busy');busy=once(0).then(function(){busy=null;tell('ok')},function(e){busy=null;tell(e&&e.code==='rule'?'rule':'err')});return busy}
function later(){clearTimeout(tm);tm=setTimeout(function(){sync()},6000)}
function watch(){if(watch.on)return;watch.on=1;setInterval(function(){if(U&&d.visibilityState==='visible'&&snap()!==last)sync()},30000);d.addEventListener('visibilitychange',function(){if(!U)return;if(d.visibilityState==='hidden')sync();else if(Date.now()-ST.t>60000)sync(true)});addEventListener('dkdirty',later);addEventListener('online',function(){sync(true)})}
function user(u){U=u;if(u){P.ls('dk.cl','1');u.getIdToken().then(function(t){if(P.use)P.use(t,u.displayName)}).catch(function(){});watch();tell('busy');return sync(true)}try{localStorage.removeItem('dk.cl')}catch(e){}tell('')}
ST.login=function(){ /* the window must open right on the tap, so the sign-in code is loaded beforehand */
 if(!ST.ready){tell('load');auth().then(function(){tell('again')},function(){tell('net')});return}
 var p=new firebase.auth.GoogleAuthProvider();p.setCustomParameters({prompt:'select_account'});tell('wait');
 firebase.auth().signInWithPopup(p).then(function(r){P.ev('web_login');if(r&&r.user&&!U)user(r.user)},function(e){var c=e&&e.code||'';tell(/closed|cancel/.test(c)?'':/blocked/.test(c)?'popup':/network/.test(c)?'net':/unsupported|disallowed/.test(c)?'app':'fail')})};
ST.logout=function(){sync().then(function(){return auth()}).then(function(a){return a.signOut()}).then(function(){user(null)})};
ST.sync=function(){return sync(true)};
/* deletes everything tied to the login, the same as "Delete account" in the app. An old sign-in is confirmed by Google first. */
ST.erase=function(){if(!U)return;var u=U,old=Date.now()-new Date((u.metadata||{}).lastSignInTime||0).getTime()>240000,g=(u.providerData||[]).some(function(p){return p&&p.providerId==='google.com'}),b=url().replace(/users\/.*/,'');
 if(old&&!g){tell('relog');return}
 var p0;if(old){tell('wait2');var p=new firebase.auth.GoogleAuthProvider();p.setCustomParameters({login_hint:u.email||''});p0=u.reauthenticateWithPopup(p)}else p0=Promise.resolve();
 p0.then(function(){U=null;ST.s='del';dispatchEvent(new Event('dkcloud'));return Promise.resolve(busy)}).then(function(){return u.getIdToken(true)}).then(function(t){return fetch('https://dokodemo-pay.dokodemonihongo.workers.dev/v1/me',{method:'DELETE',headers:{Authorization:'Bearer '+t}}).then(function(r){if(r.ok)return t;return r.json().catch(function(){return {}}).then(function(j){if(j.error!=='not_ready')fail(r);return t})})}).then(function(t){return ['users/'+u.uid+'/web/main','board/'+u.uid,'oc_note/'+u.uid,'members/'+u.uid,'users/'+u.uid].reduce(function(q,x){return q.then(function(){return fetch(b+x,{method:'DELETE',headers:{Authorization:'Bearer '+t}}).then(function(r){if(!r.ok&&r.status!==404)fail(r)})})},Promise.resolve())}).then(function(){ST.gone=1;return u.delete()}).then(function(){['dk.clu','dk.clb','dk.clt','dk.cl','dk.act2','myaing.acct','myaing.synced'].forEach(function(k){try{localStorage.removeItem(k)}catch(e){}});U=null;ST.gone=0;tell('erased')},function(e){var c=e&&e.code||'';U=u;ST.gone=0;tell(/closed|cancel/.test(c)?'keep':/mismatch/.test(c)?'diff':/blocked/.test(c)?'popup':'delerr')})};
window.DKC=ST;
if(P.ls('dk.cl')==='1'||d.getElementById('mep')||d.getElementById('prp'))auth().then(function(a){a.onAuthStateChanged(function(u){if(u&&(!U||U.uid!==u.uid))user(u);else if(!u&&ST.gone)return;else if(!u&&(U||P.ls('dk.cl')))user(null);else if(!u)tell(ST.s)})},function(){tell(P.ls('dk.cl')==='1'?'net':'')});
})();
