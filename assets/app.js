
"use strict";
/* ============ ثوابت ============ */
const MAX_FILE = 200 * 1024 * 1024;      // 200 ميغابايت
const CHUNK = 16 * 1024; // قطع صغيرة للشبكة الضعيفة: استئناف أدق ونص يمر بينها                  // حجم القطعة
const STUN = [{urls:["stun:stun.l.google.com:19302","stun:stun1.l.google.com:19302"]}];
const LIMITS_HTML = `<b>كيف بيشتغل البيت الكبير؟</b><br>
• رسائلك بتمشي مباشرة بينك وبين صاحبك، وبتتحفظ عندكم إنتو الاتنين بس.<br>
• لما تكونوا فاتحين التطبيق، رسائلكم بتصل في لحظتها. والبتكتبو وصاحبك ما متصل بيوصلو أول ما تتصلوا.<br>
• إشعاراتك بتوصلك والتطبيق مفتوح أو في الخلفية، ورسائلك محفوظة وبتصلك أول ما تفتح.<br>
• في نفس الواي فاي، بتتكلموا بدون إنترنت وبدون تنشيط.<br>
• تقدر ترسل ملفات لحدي 200 ميغابايت، وحالتك بتقعد 24 ساعة وتصل للناس الاخترتهم بس.`;

const SECURITY_HTML = `
<h3 style="margin-top:0">خصوصيتك أولاً</h3>
<p class="muted">البيت الكبير بيوصّلك بصاحبك مباشرة، بدون حساب وبدون رقم تلفون. رسائلك وملفاتك وحالاتك بتتحفظ عندك وعند أصحابك بس، واتصالك مشفّر عشان كلامك يفضل بينكم.</p>
<h3>كيف بتتصل بصاحبك؟</h3>
<p class="muted">امسح رمز QR وانتو مع بعض، أو تبادلوا كود الدعوة في الخاص. كل دعوة بتشتغل مرة واحدة وبتنتهي بعد 30 دقيقة، وبياناتها بعد علامة # في الرابط فما بتصل أي خادم. الاتصال المباشر ممكن يوري صاحبك عنوان شبكتك (IP) زي أي اتصال مباشر، فتبادل الدعوات مع ناس بتثق فيهم بس. بنستخدم STUN بس عشان التلفونات تلقى بعض (وهو بيشوف عنوان IP بتاعك)، وما في TURN بيمرّر كلامك — عشان كده لو الشبكة منعت الاتصال المباشر، ممكن الاتصال ما يتم. صاحبك ومحادثتكم ثابتين عندك، ورسائلك بتترسل براها أول ما تتصلوا.</p>
<h3>رمز الأمان</h3>
<p class="muted">لكل صاحب رمز أمان خاص بيهو. قارنو معاهو أول مرة، ولو اتغير بعدين التطبيق بيوقف الاتصال وبيحذّرك لحدي ما تقرر بنفسك.</p>
<h3>الإشعارات</h3>
<p class="muted">لو فعّلت الإشعارات، بيوصلك تنبيه عام لو جاتك رسالة والتطبيق مقفول: «في زول رسل ليك رسالة تعال التطبيق»، بدون اسم المرسل وبدون نص الرسالة. وده الافتراضي حتى والتطبيق مفتوح، وتقدر تغيرو من الإعدادات.</p>
<h3>خادم التوصيل الصغير</h3>
<p class="muted">عشان تلفونك وتلفون صاحبك يلقوا بعض بعد أول تعارف، في خادم توصيل صغير بيعرّفهم ببعض لحظياً وبيبعت التنبيه العام. رسائلك وملفاتك وحالاتك ما بتعدي عليهو ولا بتتحفظ فيهو، وبيشوف بس إنو في اتصال حصل ومتين. الخادم بيشوف عنوان IP بتاع تلفونك ومعرّفات مجزأة (هاش) ليك ولأصحابك عشان يعرّفكم ببعض، لكن ما بيشوف رسائلك ولا بيخزن محتوى.</p>
<h3>وضع الميريا</h3>
<p class="muted">لو إنت وصاحبك في نفس الواي فاي، بتتكلموا بدون إنترنت وبدون تنشيط، واتصالكم مشفّر وخصوصيتكم محفوظة.</p>
<h3>القفل والبصمة</h3>
<p class="muted">بياناتك بتتشفر في تلفونك تلقائياً بمفتاح محفوظ في الجهاز، حتى بدون كلمة سر، لو جهازك دعم حفظ المفتاح — ولو ما دعم، التطبيق بيحذّرك وكلمة المرور هي البديل. ده بيحميها لو زول نسخ ملفات التطبيق، لكن أي زول يفتح التطبيق في تلفونك بيقدر يشوفها. كلمة السر بتضيف قفل بيطلبها كل مرة تفتح، فهي حماية أقوى — اختار كلمة أطول بتتذكرها، وفعّل فتح البصمة عشان تفتح بسرعة.</p>
<h3>صلاحياتك في يدك</h3>
<p class="muted">الكاميرا والمايكروفون والإشعارات بتشتغل بإذنك وقت الاستعمال بس.</p>
<h3>نسختك الاحتياطية باختيارك</h3>
<p class="muted">إنت البتقرر متين تعمل نسخة احتياطية ووين تحفظها، من الإعدادات وقت ما تحب. فيها أصحابك ومجموعاتك ورسائلك النصية وجهات الاتصال، وبدون الصور والملفات والصوتيات ومفتاحك الخاص. النسخة دايماً مشفرة بكلمة سر بتختارها، وما بتتفتح إلا بيها.</p>
<h3>حدود التشفير بصراحة</h3>
<p class="muted">اتصالك بصاحبك مشفّر بـ DTLS ومصادَق بمفتاح هويته، فالرسائل والملفات بتمشي مشفرة بين تلفونينكم وما بيقراها وسيط. لكن ده ما تشفير رسائل مستقل بمفاتيح بتتجدد كل رسالة: تقنية Double Ratchet ما مطبقة حالياً، فما بنوعد بخصائصها. الاتصال المباشر بيوري صاحبك عنوان شبكتك (IP). ولو أضفنا TURN مستقبلاً عشان يمرّر الاتصال، حيمرّر بيانات مشفرة لكنه حيشوف بيانات وصفية زي العناوين والتوقيت. التطبيق ما بيخفي هويتك إخفاءً كاملاً ولا بيعد بحماية مطلقة.</p>
<h3>لو ضاع تلفونك أو مفتاحك</h3>
<p class="muted">ما في حساب عندنا نرجّع ليك بيهو هويتك: مفتاحك الخاص في جهازك بس. لو ضاع التلفون، أو حذفت بيانات المتصفح/الموقع، أو مسحت التطبيق، الهوية القديمة ما بتترجع — حتى لو عندك نسخة احتياطية — وبتبدأ بهوية جديدة وتعرّف أصحابك من جديد، ورمز أمانك حيتغير وهم حيتلقوا تحذير. نقل الهوية لجهاز جديد ما مدعوم حالياً، والمفتاح المثبّت عند خادم التوصيل ما بيتبدل بطلب جديد ساكت.</p>
<p class="muted">النسخة الاحتياطية بترجّع: أصحابك ومجموعاتك ورسائلك النصية وجهات الاتصال. وما بترجّع: هويتك ومفتاحك الخاص، ولا الصور والملفات والصوتيات والحالات. عشان كده اعمل نسخة احتياطية من وقت لوقت واحفظ كلمة سرها، لكن اعرف إنها ما بديل عن التلفون ذاتو.</p>
<h3>سياسة الخصوصية باختصار</h3>
<p class="muted">ما في حساب ولا رقم تلفون ولا إعلانات ولا تتبّع. بياناتك محفوظة في تلفونك ومشفرة تلقائياً، وكلمة السر بتضيف قفل عند الفتح، ورسائلك بتمشي مباشرة بينك وبين أصحابك. خادم التوصيل بيعرّف التلفونات ببعض وبيبعت التنبيه العام بس، وما بيخزن محتوى. النسخة الاحتياطية باختيارك ومشفرة بكلمة سرك.</p>
<h3>عندك مشكلة أو ملاحظة؟</h3>
<p class="muted">تواصل مع الدعم: <b dir="ltr">0962768516</b> — مكالمة أو واتساب، ونرد عليك بأسرع ما نقدر.</p>
<h3>الحالات والمقربون</h3>
<p class="muted">حالتك بتوصل للناس الاخترتهم بس وبتقعد 24 ساعة. وقائمة مقربينك خاصة بيك.</p>`;
let securityReturnTo = "viewWelcome";
function openSecurity(from){ securityReturnTo = from; $("#securityBody").innerHTML = SECURITY_HTML; show("viewSecurity"); }

/* ============ أدوات صغيرة ============ */
const $ = s => document.querySelector(s);
const uuid = () => crypto.randomUUID ? crypto.randomUUID() :
  "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g,c=>{const r=Math.random()*16|0;return (c==="x"?r:(r&0x3|0x8)).toString(16)});
const esc = s => String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
/* معرّفات جاية من الطرف التاني: بتتقبل بس لو نظيفة تماماً (ضد حقن HTML/JS) */
const validId=v=>typeof v==="string"&&/^[A-Za-z0-9-]{1,64}$/.test(v);
const cleanStr=(v,m=500)=>typeof v==="string"?v.slice(0,m):"";
const cleanNum=(v,max=1e15)=>{ const n=Number(v); return isFinite(n)&&n>=0?Math.min(n,max):0; };
function validPub(pub){ try{ const j=JSON.parse(pub);
  return j&&j.kty==="EC"&&j.crv==="P-256"&&/^[A-Za-z0-9_-]{20,100}$/.test(j.x||"")&&/^[A-Za-z0-9_-]{20,100}$/.test(j.y||"")?pub:null;
}catch(e){ return null; } }
function cleanRemote(r){ if(!r||!validId(r.id)) return null;
  return {id:r.id,name:cleanStr(r.name,200)||"صاحب",pub:validPub(r.pub),bio:cleanStr(r.bio,500),
    username:cleanStr(r.username,100),profileUpdatedAt:cleanNum(r.profileUpdatedAt)}; }
const fmtSize = n => { n=Number(n)||0; return n<1024? n+" B" : n<1048576? (n/1024).toFixed(1)+" KB" : n<1073741824? (n/1048576).toFixed(1)+" MB" : (n/1073741824).toFixed(2)+" GB"; };
const fmtTime = ts => new Date(ts).toLocaleTimeString("ar",{hour:"2-digit",minute:"2-digit"});
let toastTimer;
/* خصوصية الإشعارات: الافتراضي إخفاء اسم المرسل — العنوان اسم التطبيق والنص بس.
   المتغير ده بيتزامن مع prefs.hideSenderInNotifications في applyPrefs. */
let notifyHideSender=true;
function senderHidden(){ return notifyHideSender!==false; }
function refreshNotifyUI(){
  const btn=$("#notifyBtn"), st=$("#notifyState"); if(!btn||!st) return;
  const nativeSt=nativeNotifyStatus();
  if(nativeSt||isNativeApp()){
    // نسخة APK: التنبيه المقفول بيجي من خدمة أندرويد، ما من Web Push.
    const off=$("#pushOffBtn"); if(off) off.style.display=nativeSt&&nativeSt.enabled?"block":"none";
    if(nativeSt&&nativeSt.enabled&&nativeSt.permission){ btn.textContent="الإشعارات مفعّلة ✓"; btn.disabled=true;
      st.textContent="الإشعارات شغالة: لو جاتك رسالة والتطبيق مقفول بيوصلك تنبيه عام، ورسائلك محفوظة وبتصلك أول ما تفتح."; }
    else if(nativeSt&&nativeSt.enabled){ btn.textContent="تفعيل إشعارات الجهاز"; btn.disabled=false;
      st.textContent="لسه إذن الإشعارات ما اتسمح. اضغط الزر واسمح بالإشعارات عشان يوصلك التنبيه والتطبيق مقفول."; }
    else { btn.textContent="تفعيل إشعارات الجهاز"; btn.disabled=false;
      st.textContent="لسه ما اتفعّلت. اضغط الزر واسمح بالإشعارات، والتنبيه داخل التطبيق شغال عندك دايماً."; }
    return;
  }
  if(!("Notification" in window)||location.protocol==="file:"){
    btn.textContent="إشعارات الجهاز ما متاحة هنا"; btn.disabled=false;
    st.textContent="إشعارات الجهاز بتشتغل لما تفتح التطبيق من الرابط في كروم. التنبيه داخل التطبيق شغال عندك دايماً.";
    return;
  }
  const perm=Notification.permission;
  const off=$("#pushOffBtn"); if(off) off.style.display=perm==="granted"?"block":"none";
  if(perm==="granted"){ btn.textContent="الإشعارات مفعّلة ✓"; btn.disabled=true;
    st.textContent="الإشعارات شغالة: لو جاتك رسالة والتطبيق مقفول بيوصلك تنبيه عام، ورسائلك محفوظة وبتصلك أول ما تفتح."; }
  else if(perm==="denied"){ btn.textContent="تفعيل إشعارات الجهاز"; btn.disabled=false;
    st.textContent="الإذن مرفوض من المتصفح. عشان تفعّلو: اضغط علامة القفل جنب الرابط ← الأذونات ← الإشعارات ← سماح، وبعدين ارجع هنا. التنبيه داخل التطبيق شغال عندك دايماً."; }
  else { btn.textContent="تفعيل إشعارات الجهاز"; btn.disabled=false;
    st.textContent="لسه ما اتفعّلت. اضغط الزر واسمح بالإشعارات، والتنبيه داخل التطبيق شغال عندك دايماً."; }
}
window.addEventListener("focus",()=>refreshNotifyUI());
document.addEventListener("visibilitychange",()=>{ if(!document.hidden) refreshNotifyUI(); });
function notify(sender,body){
  if(!document.hidden) return;
  if(!("Notification" in window)||Notification.permission!=="granted") return;
  const title=senderHidden()?"البيت الكبير":(sender||"البيت الكبير");
  try{ new Notification(title,{body,dir:"rtl",lang:"ar"}); }catch(e){}
}
/* نص الإشعار: الرسالة النصية زي ما هي، والوسائط بوصف عام بدون اسم ملف أو تعليق */
function notifyBodyOf(m){
  if(!m) return "رسالة جديدة";
  if(m.kind==="text"){ const t=String(m.text||"").trim(); return t?(t.length>160?t.slice(0,160)+"…":t):"رسالة جديدة"; }
  if(m.kind==="image") return "صورة جديدة";
  if(m.kind==="video") return "فيديو جديد";
  if(m.kind==="voice") return "رسالة صوتية جديدة";
  if(m.kind==="audio") return "مقطع صوتي جديد";
  if(m.kind==="contact") return "جهة اتصال جديدة";
  if(m.kind==="call") return "مكالمة جديدة";
  return "ملف جديد";
}
/* تنبيه وارد: داخل التطبيق (toast) + إشعار جهاز. مع الإخفاء بيظهر النص بس في الاتنين. */
const GENERIC_NOTICE="في زول رسل ليك رسالة تعال التطبيق";
function alertIncoming(sender,body,legacyToast,legacyBody){
  playTone(chatPref(currentFriend).tone);
  if(senderHidden()){ toast(GENERIC_NOTICE); notify(sender,GENERIC_NOTICE); }
  else { toast(legacyToast); notify(sender,legacyBody||body); }
}
function toast(msg){ const t=$("#toast"); t.textContent=msg; t.style.display="block"; clearTimeout(toastTimer); toastTimer=setTimeout(()=>t.style.display="none",3400); }

/* ============ قاعدة البيانات المحلية IndexedDB ============ */
let db;
function openDB(){ return new Promise((res,rej)=>{
  const r = indexedDB.open("localchat",4);
  r.onupgradeneeded = () => { const d=r.result;
    if(!d.objectStoreNames.contains("meta")) d.createObjectStore("meta",{keyPath:"k"});
    if(!d.objectStoreNames.contains("friends")) d.createObjectStore("friends",{keyPath:"id"});
    if(!d.objectStoreNames.contains("messages")){ const m=d.createObjectStore("messages",{keyPath:"id"}); m.createIndex("friendId","friendId"); }
    if(!d.objectStoreNames.contains("blobs")) d.createObjectStore("blobs",{keyPath:"id"});
    if(!d.objectStoreNames.contains("groups")) d.createObjectStore("groups",{keyPath:"id"});
    if(!d.objectStoreNames.contains("partials")) d.createObjectStore("partials",{keyPath:"id"});
    if(!d.objectStoreNames.contains("statuses")){ const st=d.createObjectStore("statuses",{keyPath:"id"}); st.createIndex("ownerId","ownerId"); }
  };
  r.onsuccess=()=>{db=r.result;res()}; r.onerror=()=>rej(r.error);
});}
function tx(store,mode,fn){ return new Promise((res,rej)=>{
  const t=db.transaction(store,mode), s=t.objectStore(store); let out;
  const req=fn(s); if(req) req.onsuccess=()=>out=req.result;
  t.oncomplete=()=>res(out); t.onerror=()=>rej(t.error);
});}
const rawGet=(st,k)=>tx(st,"readonly",s=>s.get(k));
const rawPut=(st,v)=>tx(st,"readwrite",s=>s.put(v));
const dbDel=(st,k)=>tx(st,"readwrite",s=>s.delete(k));
const rawAll=st=>tx(st,"readonly",s=>s.getAll());

/* ============ التشفير المحلي ============
   بدون كلمة سر: مفتاح جهاز عشوائي غير قابل للاستخراج بيتحفظ كـ CryptoKey
   في IndexedDB وبيشفّر السجلات تلقائياً. ده بيحمي نسخة ملفات التطبيق،
   لكنه ما قفل: أي زول يفتح التطبيق في الجهاز بيقدر يشوف البيانات.
   بكلمة سر: مفتاح بيانات عشوائي بيتلفّ بمفتاح مشتق منها بـ PBKDF2،
   وكلمة السر نفسها ما بتتحفظ ولا بتتسجل في أي مكان.
   السجلات بتتشفر AES-GCM في IndexedDB، وكل تشفيرة بـ IV عشوائي جديد. */
let cryptoKey=null;         // CryptoKey اليومي في الذاكرة بس (غير قابل للاستخراج)
let deviceKeyCache=null;    // مفتاح الجهاز (بدون كلمة سر)
let deviceKeyFailed=false;  // فشل تشفير الجهاز: تحذير صريح، ما ادعاء حماية
let pinProtected=false;     // في كلمة سر مفعّلة؟ القفل التلقائي بيشتغل بس وقتها
let bioRawKey=null;         // مفتاح البيانات الخام في جلسة البصمة بس، عشان تغيير كلمة السر بدون القديمة
const ENC_STORES=new Set(["meta","friends","groups","messages","partials","blobs","statuses"]);
const PLAIN_META=new Set(["salt","verifier","lockTimeout","bioWrap","appIconVariant","usedCodes","pinWrap","kdfIter","deviceKey","unlockThrottle"]);
const PBKDF2_ITER=600000;
const PBKDF2_LEGACY_ITER=310000;
const te=new TextEncoder(), td=new TextDecoder();
function bytesToB64(b){ let s=""; const u=new Uint8Array(b); for(let i=0;i<u.length;i+=8192) s+=String.fromCharCode(...u.subarray(i,i+8192)); return btoa(s); }
function b64ToBytes(s){ const bin=atob(s); const u=new Uint8Array(bin.length); for(let i=0;i<bin.length;i++) u[i]=bin.charCodeAt(i); return u; }
async function deriveRaw(pin,salt,iter=PBKDF2_ITER){
  const base=await crypto.subtle.importKey("raw",te.encode(pin),"PBKDF2",false,["deriveBits"]);
  const bits=await crypto.subtle.deriveBits({name:"PBKDF2",salt,iterations:iter,hash:"SHA-256"},base,256);
  return new Uint8Array(bits);
}
/* المفتاح اليومي دايماً غير قابل للاستخراج؛ الخام بيظهر بس لحظة اللفّ/الفكّ */
const importDataKey=raw=>crypto.subtle.importKey("raw",raw,{name:"AES-GCM",length:256},false,["encrypt","decrypt"]);
async function deriveKey(pin,salt,iter=PBKDF2_ITER){
  const raw=await deriveRaw(pin,salt,iter);
  try{ return await importDataKey(raw); } finally{ raw.fill(0); }
}
const keyKind=key=>!key?null:(key===deviceKeyCache?"d":"p");
const isDeviceKey=k=>!!k&&k.type==="secret"&&k.extractable===false&&k.algorithm&&k.algorithm.name==="AES-GCM"&&k.usages.includes("encrypt")&&k.usages.includes("decrypt");
/* مفتاح الجهاز: بيتنشئ وبيتحفظ قبل تشفير أي سجل، وبنتأكد إنو رجع من
   IndexedDB شغال قبل ما نعتمد عليهو. لو الجهاز/المتصفح ما بيدعم حفظ
   CryptoKey، بنرجع null وبنفضل بدون تشفير تلقائي بدل ما نضيّع بيانات. */
async function ensureDeviceKey(create=true){
  if(deviceKeyCache) return deviceKeyCache;
  let createdNew=false;
  try{
    const rec=await rawGet("meta","deviceKey");
    if(rec){
      if(isDeviceKey(rec.v)){ deviceKeyCache=rec.v; deviceKeyFailed=false; return deviceKeyCache; }
      deviceKeyFailed=true; return null; // سجل غريب: ما بنكتب فوقه، وبنحذّر
    }
    if(!create) return null;
    const k=await crypto.subtle.generateKey({name:"AES-GCM",length:256},false,["encrypt","decrypt"]);
    createdNew=true;
    await rawPut("meta",{k:"deviceKey",v:k});
    const back=await rawGet("meta","deviceKey");
    if(!back||!isDeviceKey(back.v)) throw new Error("deviceKey unsupported");
    const probe=await encJSON(back.v,{check:"device-ok"});
    if((await decJSON(back.v,probe)).check!=="device-ok") throw new Error("deviceKey probe");
    deviceKeyCache=back.v; deviceKeyFailed=false; return deviceKeyCache;
  }catch(e){
    // مفتاح لسه منشأ وما اتشفّر بيهو أي سجل: مسحه آمن. سجل قديم ما بنلمسه.
    if(createdNew){ try{ await dbDel("meta","deviceKey"); }catch(_){} }
    deviceKeyFailed=true; return null;
  }
}
async function gzipBytes(bytes){
  if(!window.CompressionStream||bytes.length<1024) return null;
  try{ const buf=await new Response(new Blob([bytes]).stream().pipeThrough(new CompressionStream("gzip"))).arrayBuffer();
    return buf.byteLength<bytes.length*0.92?new Uint8Array(buf):null; }catch(e){ return null; }
}
async function gunzipBytes(bytes){
  const buf=await new Response(new Blob([bytes]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer();
  return new Uint8Array(buf);
}
async function encJSON(key,obj){
  const iv=crypto.getRandomValues(new Uint8Array(12));
  const ct=await crypto.subtle.encrypt({name:"AES-GCM",iv},key,te.encode(JSON.stringify(obj)));
  const out=new Uint8Array(12+ct.byteLength); out.set(iv); out.set(new Uint8Array(ct),12);
  return bytesToB64(out);
}
/* ضغط قبل التشفير للنصوص/المستندات: gz=1 في السجل، والقديم بدونها بيُقرأ عادي */
async function encJSONGz(key,obj){
  let plain=te.encode(JSON.stringify(obj)), gz=0;
  const packed=await gzipBytes(plain);
  if(packed){ plain=packed; gz=1; }
  const iv=crypto.getRandomValues(new Uint8Array(12));
  const ct=await crypto.subtle.encrypt({name:"AES-GCM",iv},key,plain);
  const out=new Uint8Array(12+ct.byteLength); out.set(iv); out.set(new Uint8Array(ct),12);
  return {enc:bytesToB64(out),gz};
}
async function decJSON(key,b64,gz){
  const raw=b64ToBytes(b64);
  let pt=new Uint8Array(await crypto.subtle.decrypt({name:"AES-GCM",iv:raw.subarray(0,12)},key,raw.subarray(12)));
  if(gz) pt=await gunzipBytes(pt);
  return JSON.parse(td.decode(pt));
}
const BLOB_CHUNK=4*1024*1024;
async function encBlob(key,blob){
  const parts=[];
  for(let off=0;off<Math.max(blob.size,1);off+=BLOB_CHUNK){
    const chunk=await blob.slice(off,off+BLOB_CHUNK).arrayBuffer();
    const iv=crypto.getRandomValues(new Uint8Array(12));
    const ct=await crypto.subtle.encrypt({name:"AES-GCM",iv},key,chunk);
    parts.push(iv,new Uint8Array(ct));
    if(blob.size===0) break;
  }
  return new Blob(parts);
}
async function decBlob(key,encBlob,type){
  const parts=[]; const rec=BLOB_CHUNK+12+16;
  for(let off=0;off<encBlob.size;off+=rec){
    const slice=await encBlob.slice(off,off+rec).arrayBuffer();
    const u=new Uint8Array(slice);
    const pt=await crypto.subtle.decrypt({name:"AES-GCM",iv:u.subarray(0,12)},key,u.subarray(12));
    parts.push(pt);
  }
  return new Blob(parts,{type:type||""});
}
function partialToJSON(v){ return {...v,parts:(v.parts||[]).map(x=>bytesToB64(x))}; }
function partialFromJSON(v){ return {...v,parts:(v.parts||[]).map(x=>b64ToBytes(x).buffer)}; }
async function encryptRecord(st,v,key=cryptoKey){
  if(!key||!ENC_STORES.has(st)) return v;
  if(st==="meta"&&PLAIN_META.has(v.k)) return v;
  if(st==="blobs"){
    let blob=v.blob, gz=0;
    if(/^(text\/|application\/(json|xml|xhtml\+xml)|image\/svg\+xml)/.test(blob.type||"")&&blob.size>4096&&blob.size<20*1024*1024){
      const packed=await gzipBytes(new Uint8Array(await blob.arrayBuffer()));
      if(packed){ blob=new Blob([packed],{type:blob.type}); gz=1; }
    }
    return {id:v.id,mime:v.blob.type,gz,encBlob:await encBlob(key,blob),kk:keyKind(key)};
  }
  const data=st==="partials"?partialToJSON(v):v;
  const packed=await encJSONGz(key,data);
  const rec={enc:packed.enc,gz:packed.gz,kk:keyKind(key)}; // kk: نوع المفتاح بس، عشان استكمال الترحيل لو اتقفل في النص
  if(v.id) rec.id=v.id;
  if(v.k) rec.k=v.k;
  if(st==="messages") rec.friendId=v.friendId; // للفهرس بس، المحتوى مشفر
  if(st==="statuses") rec.ownerId=v.ownerId; // للفهرس بس، المحتوى مشفر
  return rec;
}
async function decryptRecord(st,rec,key=cryptoKey){
  if(!rec) return rec;
  if(st==="blobs"&&rec.encBlob){
    if(!key) throw new Error("locked");
    let blob=await decBlob(key,rec.encBlob,rec.mime);
    if(rec.gz) blob=new Blob([await gunzipBytes(new Uint8Array(await blob.arrayBuffer()))],{type:rec.mime});
    return {id:rec.id,blob};
  }
  if(rec.enc){
    if(!key) throw new Error("locked");
    const data=await decJSON(key,rec.enc,rec.gz);
    return st==="partials"?partialFromJSON(data):data;
  }
  return rec;
}
const dbGet=async(st,k)=>decryptRecord(st,await rawGet(st,k));
const dbPut=async(st,v)=>rawPut(st,await encryptRecord(st,v));
const dbAll=async st=>{ const rows=await rawAll(st); const out=[]; for(const r of rows) out.push(await decryptRecord(st,r)); return out; };
async function dbByFriend(fid){
  const rows=await new Promise((res,rej)=>{
    const r=db.transaction("messages").objectStore("messages").index("friendId").getAll(fid);
    r.onsuccess=()=>res(r.result); r.onerror=()=>rej(r.error);
  });
  const out=[]; for(const r of rows) out.push(await decryptRecord("messages",r));
  return out.sort((a,b)=>a.ts-b.ts);
}
/* مفتاح بيانات عشوائي ثابت، بيتلفّ بمفتاح مشتق من كلمة السر (ملح عشوائي
   جديد كل مرة). تغيير كلمة السر بيعيد لفّ المفتاح بس — البيانات ما بتتلمس،
   فما في ضياع لو التطبيق اتقفل في النص. rawKey اختياري: الخام الحالي عند
   تغيير كلمة السر أو الترحيل من البيانات القديمة. */
async function setupPIN(pin,rawKey){
  const raw=rawKey?new Uint8Array(rawKey):crypto.getRandomValues(new Uint8Array(32));
  try{
    const salt=crypto.getRandomValues(new Uint8Array(16));
    const kek=await deriveKey(pin,salt,PBKDF2_ITER);
    const wrap={v:2,salt:bytesToB64(salt),iter:PBKDF2_ITER,wrapped:await encJSON(kek,{key:bytesToB64(raw)})};
    const dk=await importDataKey(raw);
    const verifier=await encJSON(dk,{check:"localchat-ok"});
    await rawPut("meta",{k:"pinWrap",v:wrap}); // علامة الالتزام أولاً
    await rawPut("meta",{k:"salt",v:bytesToB64(salt)});
    await rawPut("meta",{k:"kdfIter",v:PBKDF2_ITER});
    await rawPut("meta",{k:"verifier",v:verifier});
    pinProtected=true;
    return dk;
  } finally{ raw.fill(0); }
}
/* بيرجع {key,raw} أو null. الخام للّفّ من جديد بس (تغيير كلمة السر/بصمة)،
   والمستدعي مسؤول يصفّرو. كلمة السر ما بتتحفظ ولا بتتسجل. */
async function verifyPINRaw(pin){
  const verRec=await rawGet("meta","verifier");
  if(!verRec) return null;
  const wrapRec=await rawGet("meta","pinWrap");
  if(wrapRec&&wrapRec.v&&wrapRec.v.wrapped){
    let raw=null;
    try{
      const iter=Math.floor(Number(wrapRec.v.iter)||PBKDF2_ITER);
      if(iter<100000||iter>2000000) return null;
      const kek=await deriveKey(pin,b64ToBytes(wrapRec.v.salt),iter);
      const out=await decJSON(kek,wrapRec.v.wrapped);
      raw=b64ToBytes(out.key);
      if(raw.length!==32){ raw.fill(0); return null; }
      const dk=await importDataKey(raw);
      const v=await decJSON(dk,verRec.v);
      if(v.check!=="localchat-ok"){ raw.fill(0); return null; }
      return {key:dk,raw};
    }catch(e){ if(raw) raw.fill(0); return null; }
  }
  // بيانات قديمة: المفتاح مشتق مباشرة من كلمة السر (310 ألف) — نفتح ونرحّل للفّ
  const saltRec=await rawGet("meta","salt");
  if(!saltRec) return null;
  const iterRec=await rawGet("meta","kdfIter");
  let raw;
  try{ raw=await deriveRaw(pin,b64ToBytes(saltRec.v),iterRec?iterRec.v:PBKDF2_LEGACY_ITER); }
  catch(e){ return null; }
  try{
    const key=await importDataKey(raw);
    const v=await decJSON(key,verRec.v);
    if(v.check!=="localchat-ok"){ raw.fill(0); return null; }
    try{ await setupPIN(pin,raw); }catch(e){/* الترحيل بيحاول تاني المرة الجاية */}
    return {key,raw};
  }catch(e){ raw.fill(0); return null; }
}
async function verifyPIN(pin){
  const r=await verifyPINRaw(pin);
  if(!r) return null;
  r.raw.fill(0);
  return r.key;
}
/* إبطاء محاولات الفتح: بعد 3 غلطات انتظار بيزيد (5،10،20… لحدي 60 ثانية).
   بيتحفظ في الجهاز عشان إعادة الفتح ما تصفّرو. الحماية الأساسية هي
   PBKDF2 بـ600 ألف دورة، وده بس بيصعّب التجريب من واجهة التطبيق. */
async function unlockWaitMs(){
  try{ const rec=await rawGet("meta","unlockThrottle");
    return rec&&rec.v?Math.max(0,(+rec.v.until||0)-Date.now()):0; }catch(e){ return 0; }
}
async function recordUnlockFail(){
  try{ const rec=await rawGet("meta","unlockThrottle");
    const n=((rec&&rec.v&&+rec.v.n)||0)+1;
    const delay=n<=2?0:Math.min(60,5*Math.pow(2,n-3))*1000;
    await rawPut("meta",{k:"unlockThrottle",v:{n,until:Date.now()+delay}});
  }catch(e){}
}
async function recordUnlockOk(){
  try{ await rawPut("meta",{k:"unlockThrottle",v:{n:0,until:0}}); }catch(e){}
}
/* محاولة تحقق واحدة مع الإبطاء. بيرجع {key,raw?} أو {wait} أو null */
async function attemptVerifyPIN(pin,needRaw=false){
  const wait=await unlockWaitMs();
  if(wait>0) return {wait};
  const r=await verifyPINRaw(pin);
  if(!r){ await recordUnlockFail(); return null; }
  await recordUnlockOk();
  if(!needRaw){ r.raw.fill(0); delete r.raw; }
  return r;
}
/* استكمال الترحيل بأمان لو التطبيق اتقفل في النص:
   - سجلات لسه plain (من قبل التشفير التلقائي/كلمة السر) بتتشفر بالمفتاح الحالي.
   - سجلات مشفرة بمفتاح الجهاز ولسه ما اترحّلت لكلمة السر بتتفك بمفتاح
     الجهاز وتتعاد بالمفتاح الحالي، وبعد اكتمالها بيتمسح مفتاح الجهاز.
   كل سجل بيتبدّل في مكانه، فإعادة التشغيل بتكمّل من محل ما وقفت. */
async function encryptPlainRecords(){
  if(!cryptoKey) return;
  const curKind=keyKind(cryptoKey);
  let deviceLeft=false;
  for(const st of ENC_STORES){
    const rows=await rawAll(st);
    for(const rec of rows){
      if(st==="meta"&&PLAIN_META.has(rec.k)) continue;
      if(!rec.enc&&!rec.encBlob){ await rawPut(st,await encryptRecord(st,rec,cryptoKey)); continue; }
      if(rec.kk&&rec.kk!==curKind){
        if(rec.kk==="d"&&curKind==="p"){
          const dk=deviceKeyCache||await ensureDeviceKey(false);
          if(!dk){ deviceLeft=true; continue; }
          try{ const plain=await decryptRecord(st,rec,dk);
            await rawPut(st,await encryptRecord(st,plain,cryptoKey));
          }catch(e){ deviceLeft=true; }
        } else deviceLeft=true; // مشفر بمفتاح تاني ما عندنا هسي: بنخليه زي ما هو
      }
    }
  }
  if(curKind==="p"&&!deviceLeft){
    try{ await dbDel("meta","deviceKey"); deviceKeyCache=null; }catch(e){}
  }
}
async function reencryptAll(oldKey,newKey){
  for(const st of ENC_STORES){
    const rows=await rawAll(st);
    for(const rec of rows){
      if(st==="meta"&&PLAIN_META.has(rec.k)) continue;
      const plain=await decryptRecord(st,rec,oldKey);
      await rawPut(st,await encryptRecord(st,plain,newKey));
    }
  }
}
async function fingerprint(pub){
  if(!pub) return "—";
  const hash=await crypto.subtle.digest("SHA-256",te.encode(pub));
  const hex=[...new Uint8Array(hash).slice(0,16)].map(x=>x.toString(16).padStart(2,"0")).join("").toUpperCase();
  return hex.replace(/(.{4})(?=.)/g,"$1-");
}
async function ensureIdentityKey(){
  if(!me||me.pub) return;
  const kp=await crypto.subtle.generateKey({name:"ECDSA",namedCurve:"P-256"},true,["sign","verify"]);
  me.pub=JSON.stringify(await crypto.subtle.exportKey("jwk",kp.publicKey));
  me.priv=JSON.stringify(await crypto.subtle.exportKey("jwk",kp.privateKey));
  await dbPut("meta",{k:"me",v:me});
}
function myProfile(){ return {name:me.name,bio:me.bio||"",username:me.username||"",avatar:me.avatar||null,updatedAt:me.profileUpdatedAt||0,showPresence:prefs.lastSeen!==false}; }
function publicMe(){ return {id:me.id,name:me.name,pub:me.pub,bio:me.bio||"",username:me.username||"",profileUpdatedAt:me.profileUpdatedAt||0}; }

/* ============ الحالة ============ */
let me=null;
let strictMode=false; // وضع الميريا اليدوي: بدون STUN
let autoMirya=false;  // وضع الميريا التلقائي: اشتغل براهو لما الإنترنت قطع
const miryaOn=()=>strictMode||autoMirya;                       // {id,name}
let friends=new Map();
let statuses=new Map();           // id -> status record (mine + friends, 24h)
let groups=new Map();             // id -> {id,name,unread,lastTs,lastPreview}
const conns=new Map();             // friendId -> {pc,dc}
let pendingPC=null, pendingKind=null;  // اتصال لسه بيتبني
let currentFriend=null, replyingTo=null, attachKind="file";
const incoming=new Map();          // msgId -> {parts,got,meta}
const sending=new Map();
const resumeWaiters=new Map(); // msgId -> resolve(offset)           // msgId -> {cancelled}
const blobURLs=new Map();
const tempURLs=new Set();
function makeTempURL(blob){ const u=URL.createObjectURL(blob); tempURLs.add(u); return u; }
function revokeTempURL(u){ if(u&&tempURLs.delete(u)) URL.revokeObjectURL(u); }
function revokeBlobURL(id){ const u=blobURLs.get(id); if(u){ URL.revokeObjectURL(u); blobURLs.delete(id); } }

async function loadAll(){
  const m=await dbGet("meta","me"); me=m?m.v:null;
  const sm=await dbGet("meta","strict"); strictMode=!!(sm&&sm.v);
  friends=new Map((await dbAll("friends")).map(f=>[f.id,f]));
  groups=new Map((await dbAll("groups")).map(g=>[g.id,g]));
  statuses=new Map((await dbAll("statuses")).map(st=>[st.id,st]));
  await loadCloseFriends();
  await loadPrefs();
  await purgeExpiredStatuses();
}
async function saveFriend(f){ friends.set(f.id,f); await dbPut("friends",f); }
async function saveGroup(g){ groups.set(g.id,g); await dbPut("groups",g); }

/* ============ ضغط أكواد الاتصال ============ */
function b64url(bytes){ let s=""; const b=new Uint8Array(bytes); for(let i=0;i<b.length;i+=8192) s+=String.fromCharCode(...b.subarray(i,i+8192)); return btoa(s).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,""); }
function unb64url(str){ str=str.replace(/-/g,"+").replace(/_/g,"/"); while(str.length%4) str+="="; const bin=atob(str); const b=new Uint8Array(bin.length); for(let i=0;i<bin.length;i++) b[i]=bin.charCodeAt(i); return b; }
async function encodeCode(obj){
  const raw=new TextEncoder().encode(JSON.stringify(obj));
  if(window.CompressionStream){
    try{
      const cs=new CompressionStream("deflate-raw");
      const buf=await new Response(new Blob([raw]).stream().pipeThrough(cs)).arrayBuffer();
      return "C1."+b64url(buf);
    }catch(e){/* نرجع للعادي */}
  }
  return "J1."+b64url(raw);
}
async function decodeCode(str){
  str=String(str||"");
  const m=str.match(/(?:C1|J1)\.[A-Za-z0-9_-]+/); // نستخرج الكود من رابط أو نص ملصوق
  str=(m?m[0]:str).trim().replace(/\s+/g,"");
  const dot=str.indexOf("."); if(dot<0) throw new Error("bad");
  const tag=str.slice(0,dot), body=str.slice(dot+1);
  let bytes=unb64url(body);
  if(tag==="C1"){
    const ds=new DecompressionStream("deflate-raw");
    bytes=new Uint8Array(await new Response(new Blob([bytes]).stream().pipeThrough(ds)).arrayBuffer());
  } else if(tag!=="J1") throw new Error("bad");
  return JSON.parse(new TextDecoder().decode(bytes));
}
/* تقليص SDP: نحتفظ بالحقول الضرورية بس */
function shrinkSDP(sdp){
  const o={c:[]};
  for(const line of sdp.split(/\r?\n/)){
    if(line.startsWith("a=ice-ufrag:")) o.u=line.slice(12);
    else if(line.startsWith("a=ice-pwd:")) o.p=line.slice(10);
    else if(line.startsWith("a=fingerprint:")) o.f=line.slice(14);
    else if(line.startsWith("a=setup:")) o.s=line.slice(8);
    else if(line.startsWith("a=candidate:")){
      const t=line.slice(12).split(" ");
      // foundation component proto priority ip port typ type [raddr ip rport port] [tcptype x]
      const cand=[t[0],t[1],t[2],t[3],t[4],t[5],t[7]];
      const ri=t.indexOf("raddr"); if(ri>0) cand.push(t[ri+1],t[t.indexOf("rport")+1]);
      const ti=t.indexOf("tcptype"); if(ti>0) cand.push("tcp:"+t[ti+1]);
      o.c.push(cand);
    }
  }
  return o;
}
function expandSDP(o,type){
  const lines=["v=0","o=- 0 2 IN IP4 127.0.0.1","s=-","t=0 0","a=group:BUNDLE 0","a=msid-semantic: WMS",
    "m=application 9 UDP/DTLS/SCTP webrtc-datachannel","c=IN IP4 0.0.0.0",
    "a=ice-ufrag:"+o.u,"a=ice-pwd:"+o.p,"a=ice-options:trickle",
    "a=fingerprint:"+o.f,"a=setup:"+o.s,"a=mid:0","a=sctp-port:5000","a=max-message-size:262144"];
  for(const c of o.c){
    let l=`a=candidate:${c[0]} ${c[1]} ${c[2]} ${c[3]} ${c[4]} ${c[5]} typ ${c[6]}`;
    let i=7;
    if(c[i] && !String(c[i]).startsWith("tcp:")){ l+=` raddr ${c[i]} rport ${c[i+1]}`; i+=2; }
    if(c[i] && String(c[i]).startsWith("tcp:")) l+=" tcptype "+String(c[i]).slice(4);
    lines.push(l+" generation 0");
  }
  lines.push("a=end-of-candidates");
  return {type,sdp:lines.join("\r\n")+"\r\n"};
}
function waitICE(pc,timeout=4500){ return new Promise(res=>{
  if(pc.iceGatheringState==="complete") return res();
  const t=setTimeout(res,timeout);
  pc.addEventListener("icegatheringstatechange",()=>{ if(pc.iceGatheringState==="complete"){clearTimeout(t);res();} });
});}

/* ============ الاتصال ============ */
function setStatus(msg,cls=""){ const el=$("#connectStatus"); el.textContent=msg; el.style.display=msg?"":"none"; el.className="status "+cls; if(cls==="bad") el.scrollIntoView({behavior:"smooth",block:"center"}); }
function newPC(){
  const pc=new RTCPeerConnection({iceServers:miryaOn()?[]:STUN});
  pc.onconnectionstatechange=()=>{
    for(const [fid,c] of conns) if(c.pc!==pc) continue;
    else if(pc.connectionState==="connected"){ setConnState(fid,"connected"); const cur=connStates.get(fid); if(cur){cur.lastSeen=Date.now();cur.attempts=0;} }
    else if(pc.connectionState==="disconnected"){
      setConnState(fid,"reconnecting");
      setTimeout(()=>{ if(conns.get(fid)?.pc===pc&&pc.connectionState!=="connected") iceRestart(fid); },2500);
    }
    else if(["failed","closed"].includes(pc.connectionState)){
      conns.delete(fid); setConnState(fid,"needs-code"); refreshConnUI();
      if(pc.connectionState==="failed") toast("الاتصال فشل — ممكن الشبكة مانعة الاتصال المباشر. اضغط «إعادة اتصال» وجرّبوا شبكة تانية.");
    }
  };
  return pc;
}

/* ملفات كبيرة بذاكرة محدودة: القطع بتتجمع في Blob (بيتخزن برا ذاكرة JS
   غالباً) كل 32 قطعة، والجزئي بيتحفظ مشفراً في blobs بدل base64 في JSON. */
const SPILL_EVERY=32;
function spillParts(inc){
  if(inc.parts.length>=SPILL_EVERY){
    inc.blob=new Blob([inc.blob||new Blob([]),...inc.parts]);
    inc.parts=[];
  }
}
function incBlob(inc,type){ return new Blob([inc.blob||new Blob([]),...inc.parts],{type:type||"application/octet-stream"}); }
let partialSaveWarned=false;
async function persistInc(id,inc,meta){
  spillParts(inc);
  try{
    await dbPut("blobs",{id:"partial:"+id,blob:incBlob(inc)});
    await dbPut("partials",{id,parts:[],got:inc.got,expected:inc.expected||0,meta,spilled:true,savedAt:Date.now()});
    return true;
  }catch(e){
    // فشل تخزين (مساحة ممتلئة غالباً): ما ندّعي إن الاستئناف محفوظ
    if(!partialSaveWarned){ partialSaveWarned=true;
      toast("مساحة الجهاز قربت تمتلئ — الملف الجاي ممكن ما يكمل لو الاتصال قطع. فضّي مساحة من الإعدادات."); }
    return false;
  }
}
async function cleanupExpiredPartials(){
  try{
    const cutoff=Date.now()-7*86400000;
    for(const rec of await dbAll("partials"))
      if(!rec.savedAt||rec.savedAt<cutoff) await clearInc(rec.id);
  }catch(e){}
}
async function loadInc(id,meta,fid){
  const saved=await dbGet("partials",id);
  if(!saved) return {parts:[],blob:null,got:0,expected:0,meta,fid};
  if(!saved.savedAt||saved.savedAt<Date.now()-7*86400000){ await clearInc(id); return {parts:[],blob:null,got:0,expected:0,meta,fid}; }
  let blob=null;
  if(saved.spilled){ const b=await dbGet("blobs","partial:"+id); blob=b?b.blob:null; }
  const parts=saved.parts||[];
  const got=saved.got||0;
  // لو الجزئي المُفرّغ ضاع، ما ندّعي استئناف كاذب: نبدأ من الصفر
  if(saved.spilled&&(!blob||blob.size+parts.reduce((a,x)=>a+(x.byteLength||0),0)<got))
    return {parts:[],blob:null,got:0,expected:0,meta,fid};
  return {parts,blob,got,expected:saved.expected||0,meta,fid};
}
async function clearInc(id){ await dbDel("partials",id); await dbDel("blobs","partial:"+id); }
async function persistPartials(){
  for(const [id,inc] of incoming) await persistInc(id,inc,inc.meta);
}
/* حالة الاتصال: connected / reconnecting / needs-code
   الصاحب والمحادثة والتاريخ ثابتين للأبد. الاتصال نفسه بيتصلّح تلقائياً
   طول ما التطبيقين فاتحين؛ لو التطبيق اتقفل، ما في سيرفر يلقى التلفون
   تاني، فبيحتاج كود جديد — وده بصراحة في الواجهة. */
const connStates=new Map(); // fid -> {state,lastSeen,timer,attempts}
function connState(fid){
  if(isOnline(fid)) return connStates.get(fid)?.state==="reconnecting"?"reconnecting":"connected";
  return connStates.get(fid)?.state||"needs-code";
}
function setConnState(fid,state){
  const cur=connStates.get(fid)||{lastSeen:Date.now(),attempts:0};
  cur.state=state; connStates.set(fid,cur);
  refreshConnUI(); renderFriends();
}
async function iceRestart(fid){
  const c=conns.get(fid);
  if(!c||c.dc.readyState!=="open"){ setConnState(fid,"needs-code"); return false; }
  setConnState(fid,"reconnecting");
  try{
    const offer=await c.pc.createOffer({iceRestart:true});
    await c.pc.setLocalDescription(offer);
    sendControl(fid,{t:"ice-restart",sdp:c.pc.localDescription.sdp});
    return true;
  }catch(e){ setConnState(fid,"needs-code"); return false; }
}
function startKeepalive(fid){
  const cur=connStates.get(fid)||{attempts:0};
  cur.state="connected"; cur.lastSeen=Date.now(); cur.attempts=0;
  if(cur.timer) clearInterval(cur.timer);
  cur.timer=setInterval(()=>{
    const c=conns.get(fid);
    if(!c||c.dc.readyState!=="open"){ clearInterval(cur.timer); return; }
    sendControl(fid,{t:"ping",ts:Date.now()});
    if(Date.now()-cur.lastSeen>40000&&cur.state==="connected"){
      cur.attempts++;
      toast("الاتصال بيقطّع — جارٍ إعادة الاتصال تلقائياً…");
      iceRestart(fid);
    }
  },15000);
  connStates.set(fid,cur);
}
let wakeLockObj=null;
async function applyWakeLock(){
  try{
    if(prefs.wakeLock&&currentFriend&&document.visibilityState==="visible"&&navigator.wakeLock){
      if(!wakeLockObj) wakeLockObj=await navigator.wakeLock.request("screen");
    } else if(wakeLockObj){ await wakeLockObj.release(); wakeLockObj=null; }
  }catch(e){/* المتصفح رفض أو ما بيدعم */}
}
document.addEventListener("visibilitychange",()=>applyWakeLock());

/* ============ تحقق رمز الأمان ============ */
function askFingerprint({title,text,fp,okLabel,noLabel,icon}){
  return new Promise(res=>{
    $("#fpTitle").textContent=title; $("#fpText").textContent=text;
    $("#fpValue").textContent=fp; $("#fpIcon").textContent=icon||"🛡️";
    $("#fpOk").textContent=okLabel; $("#fpNo").textContent=noLabel;
    $("#fpModal").style.display="flex";
    $("#fpOk").onclick=()=>{ $("#fpModal").style.display="none"; res(true); };
    $("#fpNo").onclick=()=>{ $("#fpModal").style.display="none"; res(false); };
  });
}
/* مصادقة الاتصال: كود الدعوة بيحمل id/pub بدون إثبات، فقبل حفظ أي بيانات
   أو إرسال رسائل معلّقة، كل طرف بيوقّع تحدي عشوائي مربوط بمعرّفي الطرفين
   وبصمتي DTLS بتاعة الاتصال ده بالذات، والتاني بيتحقق بالمفتاح المحفوظ. */
function dtlsFp(desc){
  const m=desc&&desc.sdp&&desc.sdp.match(/a=fingerprint:(\S+ \S+)/);
  return m?m[1]:"";
}
function wireDC(dc,remoteRaw){
  const remote=cleanRemote(remoteRaw);
  dc.binaryType="arraybuffer";
  if(!remote){ try{dc.close();}catch(e){} return; }
  const auth={verified:false,peerOk:false,nonce:null,buffer:[],bufBytes:0,done:false};
  dc._auth=auth;
  const fail=msg=>{ if(auth.done) return; auth.done=true;
    try{dc.close();}catch(e){}
    if(msg) toast(msg);
    setConnState(remote.id,"needs-code"); refreshConnUI(); };
  auth.fail=fail;
  const maybeFinish=async()=>{
    if(auth.done||!auth.verified||!auth.peerOk) return;
    auth.done=true; clearTimeout(auth.timer);
    conns.set(remote.id,{pc:dc._pc,dc});
    startKeepalive(remote.id);
    const oldF=friends.get(remote.id);
    const profNewer=(remote.profileUpdatedAt||0)>=(oldF?.profileUpdatedAt||0);
    await saveFriend({...oldF,id:remote.id,name:remote.name,pub:auth.pub,
      fpVerified:oldF&&oldF.pub===auth.pub?!!oldF.fpVerified:false,
      bio:profNewer?(remote.bio||""):(oldF?.bio||""),username:profNewer?(remote.username||""):(oldF?.username||""),
      profileUpdatedAt:Math.max(remote.profileUpdatedAt||0,oldF?.profileUpdatedAt||0),
      unread:oldF?.unread||0,lastTs:oldF?.lastTs||0,lastPreview:oldF?.lastPreview||""});
    startSignaling();
    dc.send(JSON.stringify({t:"hello",id:me.id,name:me.name,pub:me.pub,profile:myProfile()}));
    syncGroupsWith(remote.id);
    setStatus("تم الاتصال بـ "+remote.name+"! افتح المحادثة من القائمة.","ok");
    toast(senderHidden()?"متصل":("متصل بـ "+remote.name));
    refreshConnUI(); renderFriends();
    flushQueue(remote.id);
    flushOutbox(remote.id);
    flushStatusQueue(remote.id);
    for(const item of auth.buffer) onData(remote.id,item,dc);
    auth.buffer=[];
    const curF=friends.get(remote.id);
    if(!(curF&&curF.fpVerified)){
      const fp=await fingerprint(auth.pub);
      const ok=await askFingerprint({icon:"🛡️",
        title:"تأكد إنو ده رمز أمان صاحبك",
        text:"اتصلت بـ "+remote.name+". ده رمز أمانو — قارنو مع الظاهر عندو عشان تطمنوا إنو الاتصال بينكم.",
        fp,okLabel:"تمام، ده رمز أمانو",noLabel:"ما متأكد هسي"});
      if(ok){ const f=friends.get(remote.id); if(f) await saveFriend({...f,fpVerified:true});
        toast(senderHidden()?"اتأكد رمز الأمان":"اتأكد رمز أمان "+remote.name); }
    }
  };
  auth.maybeFinish=maybeFinish;
  dc.onopen=async()=>{
    auth.timer=setTimeout(()=>fail("الاتصال ما اكتمل — جرّبوا دعوة جديدة."),20000);
    auth.nonce=b64url(crypto.getRandomValues(new Uint8Array(24)));
    try{ dc.send(JSON.stringify({t:"auth-challenge",id:me.id,pub:me.pub,nonce:auth.nonce})); }
    catch(e){ fail(); }
  };
  dc.onclose=async()=>{
    const wasConnected=connStates.get(remote.id)?.state==="connected";
    if(conns.get(remote.id)?.dc===dc) conns.delete(remote.id);
    setConnState(remote.id,"needs-code");
    if(wasConnected) toast(senderHidden()?"انقطع الاتصال — المحادثة محفوظة، واضغط «إعادة اتصال» لما تكونوا فاتحين الاتنين.":"انقطع الاتصال بـ "+(friends.get(remote.id)?.name||remote.name)+" — المحادثة محفوظة.");
    refreshConnUI(); renderFriends(); await persistPartials();
  };
  dc.onmessage=async ev=>{
    const data=ev.data;
    if(typeof data==="string"){
      let o=null; try{o=JSON.parse(data);}catch(e){}
      if(o&&o.t==="auth-challenge"){
        // الطرف التاني بيطلب إثبات هويتي: لازم يكون هو المتوقع، وبمفتاح
        if(o.id!==remote.id||!validPub(o.pub)||typeof o.nonce!=="string"||o.nonce.length>200)
          return fail("الاتصال ده ما اتأكد — اتوقف. اعمل دعوة جديدة.");
        const saved=friends.get(remote.id);
        if(saved&&saved.pub&&o.pub!==saved.pub&&remote.pub&&o.pub!==remote.pub)
          return fail("الاتصال ده ما اتأكد — اتوقف. اعمل دعوة جديدة.");
        const pc=dc._pc;
        const text="bayt-auth-v1:"+o.nonce+":"+me.id+":"+remote.id+":"+dtlsFp(pc&&pc.localDescription)+":"+dtlsFp(pc&&pc.remoteDescription);
        try{
          const sig=await signText(text);
          dc.send(JSON.stringify({t:"auth-response",id:me.id,pub:me.pub,sig}));
        }catch(e){ fail(); }
        return;
      }
      if(o&&o.t==="auth-response"){
        if(auth.verified) return;
        const saved=friends.get(remote.id);
        // بدون مفتاح معلن ما في قبول — حتى لو الدعوة جات بدون pub
        if(o.id!==remote.id||!validPub(o.pub)||typeof o.sig!=="string")
          return fail("الاتصال ده ما اتأكد — اتوقف. اعمل دعوة جديدة.");
        if(remote.pub&&o.pub!==remote.pub)
          return fail("الاتصال ده ما اتأكد — اتوقف. اعمل دعوة جديدة.");
        const pc=dc._pc;
        const text="bayt-auth-v1:"+auth.nonce+":"+remote.id+":"+me.id+":"+dtlsFp(pc&&pc.remoteDescription)+":"+dtlsFp(pc&&pc.localDescription);
        if(!await verifyText(o.pub,o.sig,text))
          return fail("الاتصال ده ما اتأكد — اتوقف. اعمل دعوة جديدة.");
        if(saved&&saved.pub&&saved.pub!==o.pub){
          // مفتاح جديد مثبت التوقيع لكن مختلف عن المحفوظ: قرار المستخدم
          const fpNew=await fingerprint(o.pub), fpOld=await fingerprint(saved.pub);
          const ok=await askFingerprint({icon:"⚠️",
            title:"رمز أمان "+remote.name+" اتغير",
            text:"الرمز القديم كان "+fpOld+" وهسي جاي رمز مختلف. ممكن يكون صاحبك غيّر تلفونو أو بدأ من جديد. قارن رمز الأمان معاهو أول، وبعدها قرر نكمّل ولا نوقف الاتصال.",
            fp:fpNew,okLabel:"أنا متأكد، ده صاحبي — كمّل",noLabel:"أوقف الاتصال"});
          if(!ok) return fail("اتوقف الاتصال عشان رمز الأمان اتغير. اتأكد من صاحبك بصوتو أول.");
          await saveFriend({...saved,pub:o.pub,fpVerified:true});
        }
        auth.pub=o.pub; auth.verified=true;
        try{ dc.send(JSON.stringify({t:"auth-ok",id:me.id})); }catch(e){}
        maybeFinish();
        return;
      }
      if(o&&o.t==="auth-ok"){
        if(o.id===remote.id){ auth.peerOk=true; maybeFinish(); }
        return;
      }
    }
    if(!auth.done){
      // قبل اكتمال المصادقة المتبادلة: بنخزّن مؤقتاً بحدود، ما بنعالج
      if(typeof data==="string"&&auth.buffer.length<200&&auth.bufBytes<5*1024*1024){
        auth.buffer.push(data); auth.bufBytes+=data.length;
      }
      return;
    }
    onData(remote.id,data,dc);
  };
}

let jsqrLoading=null;
function loadJsQR(){ if(window.jsQR) return Promise.resolve(true); if(jsqrLoading) return jsqrLoading;
  jsqrLoading=new Promise(res=>{ const sc=document.createElement("script"); sc.src="assets/jsqr.js";
    sc.onload=()=>res(!!window.jsQR); sc.onerror=()=>{jsqrLoading=null;res(false);}; document.head.appendChild(sc); });
  return jsqrLoading; }
/* ============ QR للدعوة والرد ============ */
function renderQR(el,text){
  el.innerHTML="";
  let qr=null;
  for(const ec of ["L","M"]){
    try{ qr=qrcode(0,ec); qr.addData(text,"Byte"); qr.make(); break; }
    catch(e){ qr=null; }
  }
  if(!qr) return false;
  const n=qr.getModuleCount(), quiet=4;
  const scale=Math.max(4,Math.round(528/(n+quiet*2))); // كانفس أصغر: أخف على ذاكرة التلفونات الضعيفة
  const size=(n+quiet*2)*scale;
  const cv=document.createElement("canvas"); cv.width=size; cv.height=size;
  const ctx=cv.getContext("2d");
  ctx.fillStyle="#fff"; ctx.fillRect(0,0,size,size);
  ctx.fillStyle="#000";
  for(let r=0;r<n;r++) for(let c=0;c<n;c++)
    if(qr.isDark(r,c)) ctx.fillRect((c+quiet)*scale,(r+quiet)*scale,scale,scale);
  cv.setAttribute("role","img"); cv.setAttribute("aria-label","رمز QR للاتصال");
  el.appendChild(cv);
  return true;
}
function showQR(boxId,elId,code){
  const ok=renderQR($(elId),code);
  $(boxId).style.display=ok?"block":"none";
  if(ok){ const d=$(boxId).closest("details"); if(d) d.open=true;
    setTimeout(()=>$(boxId).scrollIntoView({block:"center"}),60); }
  return ok;
}
let scanStream=null, scanRAF=0, scanTarget=null;
function stopScan(){
  cancelAnimationFrame(scanRAF);
  if(scanStream){ scanStream.getTracks().forEach(t=>t.stop()); scanStream=null; }
  $("#scanOverlay").style.display="none";
  const v=$("#scanVideo"); if(v) v.srcObject=null;
}
async function startScan(target){ // target: "invite" | "answer"
  scanTarget=target;
  const ov=$("#scanOverlay"), st=$("#scanStatus"), v=$("#scanVideo");
  ov.style.display="flex";
  st.textContent="بنفتح الكاميرا… لو طلبت إذن، وافق عشان نمسح الرمز.";
  if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia){
    st.textContent=mediaErrorText(null,"كاميرا")+" أو الصق الكود بدل المسح.";
    return;
  }
  try{
    scanStream=await getCameraStream(false,true);
  }catch(e){
    st.textContent=(e&&e.name==="NotAllowedError")
      ? "إذن الكاميرا مرفوض. فعّلو من إعدادات المتصفح، أو استخدم «أو الصق الكود»."
      : "ما قدرنا نفتح الكاميرا ("+(e&&e.name||"خطأ")+"). جرّب تاني أو الصق الكود يدوياً.";
    return;
  }
  v.srcObject=scanStream;
  try{ await v.play(); }catch(e){}
  st.textContent="وجّه الكاميرا لرمز QR في تلفون صاحبك وخليهو ثابت جوّه الإطار…";
  const done=async text=>{
    stopScan();
    if(scanTarget==="invite"){
      $("#inviteIn").value=text;
      toast("اتمسح كود الدعوة بنجهّز الرد…");
      try{ await makeAnswer(); }catch(e){ setStatus("حصلت مشكلة — جرّب تاني.","bad"); }
    }else{
      $("#answerIn").value=text;
      toast("اتمسح كود الرد بنتصل…");
      try{ await acceptAnswer(); }catch(e){ setStatus("حصلت مشكلة — جرّب تاني.","bad"); }
    }
  };
  let detector=null;
  if("BarcodeDetector" in window){
    try{ detector=new BarcodeDetector({formats:["qr_code"]}); }catch(e){ detector=null; }
  }
  // تركيز مستمر لو الكاميرا بتدعمو — الرمز كثيف وبيحتاج حدة
  try{ const tr=scanStream.getVideoTracks()[0];
    if(tr&&tr.applyConstraints) tr.applyConstraints({advanced:[{focusMode:"continuous"}]}).catch(()=>{}); }catch(e){}
  const cv=document.createElement("canvas"), ctx=cv.getContext("2d",{willReadFrequently:true});
  let busy=false, frame=0, lastDetect=0, detectPending=false, finished=false;
  const startedAt=Date.now(); let hinted=false;
  const finish=text=>{ if(finished||!scanStream) return; finished=true;
    try{ navigator.vibrate&&navigator.vibrate(80); }catch(e){}
    done(String(text).trim()); };
  const tryJsQR=(sx,sy,sw,sh,outW,invert,contrast)=>{
    const w=Math.min(sw,outW), h=Math.max(1,Math.round(sh*w/sw));
    cv.width=w; cv.height=h; ctx.drawImage(v,sx,sy,sw,sh,0,0,w,h);
    const img=ctx.getImageData(0,0,w,h);
    if(contrast){ // شد تباين للإطارات الضبابية من شاشة لشاشة
      const d=img.data;
      for(let i=0;i<d.length;i+=4){ const g=(d[i]+d[i+1]+d[i+2])/3;
        const t=g<128?Math.max(0,g*1.6-40):Math.min(255,255-(255-g)*1.6+40);
        d[i]=d[i+1]=d[i+2]=t; }
    }
    const res=jsQR(img.data,w,h,{inversionAttempts:invert?"attemptBoth":"dontInvert"});
    return res&&res.data?res.data:null;
  };
  const tick=async()=>{
    if(!scanStream||finished) return;
    if(v.readyState>=2&&v.videoWidth&&!busy){
      busy=true; frame++;
      try{
        // jsQR أولاً في كل إطار — قارئ المتصفح مرات بيعلّق وما بيرجع، فما بنخليهو يعطّل المسح
        if(window.jsQR||await loadJsQR()){
          const vw=v.videoWidth, vh=v.videoHeight, side=Math.min(vw,vh);
          // قص مركزي مربع زي إطار المعاينة: الرمز بيكبر في الصورة وبيتفك أسهل
          let found=tryJsQR((vw-side)/2,(vh-side)/2,side,side,900,frame%4===0,frame%3===0);
          if(!found&&frame%2===0) found=tryJsQR(0,0,vw,vh,1280,false,false);
          if(found){ busy=false; return finish(found); }
        }else if(!detector){
          st.textContent="المتصفح ده ما فيهو قارئ QR. استخدم «أو الصق الكود».";
          stopScan(); return;
        }
        // قارئ المتصفح بالتوازي، بمهلة، وبدون ما يوقف الحلقة
        if(detector&&!detectPending&&Date.now()-lastDetect>300){
          lastDetect=Date.now(); detectPending=true;
          Promise.race([detector.detect(v),new Promise(r=>setTimeout(()=>r(null),600))])
            .then(codes=>{ detectPending=false;
              if(codes&&codes.length&&codes[0].rawValue) finish(codes[0].rawValue); })
            .catch(()=>{ detectPending=false; });
        }
        if(!hinted&&Date.now()-startedAt>7000){ hinted=true;
          st.textContent="لسه بنمسح… قرّب الرمز لحدي ما يملأ الإطار، وخليهو ثابت والإضاءة كويسة."; }
      }catch(e){/* إطار فاشل، نكمل */}
      busy=false;
    }
    scanRAF=requestAnimationFrame(tick);
  };
  tick();
}

/* ============ روابط الدعوة بضغطة واحدة ============ */
let pendingLinkCode=null, acceptAnswerCode=null;
function inviteLink(kind,code){ return location.href.split("#")[0]+"#"+kind+"="+encodeURIComponent(code); }
async function shareLink(kind,code){
  try{ await decodeCode(code); }catch(e){ toast("الدعوة ما اتجهّزت صاح — جرّب إنشاء دعوة جديدة."); return false; }
  if(location.protocol==="file:"){
    const text=(kind==="invite"?"تعال نتكلم في «البيت الكبير». افتح التطبيق والصق الكود ده في «وصلني كود دعوة»: ":"ده كود الرد، الصقو في التطبيق عشان نتصل: ")+code;
    if(navigator.share){ try{ markSystemDialog(); await navigator.share({title:"البيت الكبير",text}); return true; }catch(e){ if(e&&e.name==="AbortError") return false; } }
    copyText(text,"الكود"); return false;
  }
  const url=inviteLink(kind,code);
  const text=kind==="invite"?"تعال نتكلم في «البيت الكبير»":"ده رابط الرد، افتحو عشان نتصل";
  if(navigator.share){ try{ markSystemDialog(); await navigator.share({title:"البيت الكبير",text,url}); return true; }catch(e){ if(e&&e.name==="AbortError") return false; } }
  copyText(url,"الرابط"); return false;
}
async function ensureInviteCode(){ if($("#inviteCode").value&&pendingKind==="offer") return $("#inviteCode").value; return makeInvite(); }
async function ensureAnswerCode(){ if($("#answerCode").value&&pendingKind==="answer") return $("#answerCode").value; return makeAnswer(); }
function parseLinkFragment(){
  const m=location.hash.match(/^#(invite|answer)=(.+)$/);
  if(!m) return null;
  let code=m[2]; try{ code=decodeURIComponent(code); }catch(e){}
  const cm=code.match(/(?:C1|J1)\.[A-Za-z0-9_-]+/);
  return cm?{kind:m[1],code:cm[0]}:null;
}
async function handleLinkFragment(){
  const link=parseLinkFragment(); if(!link) return;
  history.replaceState(null,"",location.href.split("#")[0]);
  if(!me){ pendingLinkCode=link; return; } // بعد الترحيب/الفتح
  if(link.kind==="answer"){
    // لو صفحة الدعوة الأصلية مفتوحة في تبويب تاني، نوصل ليها الرد
    try{ localStorage.setItem("lc-answer-link",JSON.stringify({code:link.code,ts:Date.now()})); }catch(e){}
    if(pendingPC&&pendingKind==="offer"){ $("#answerIn").value=link.code; show("viewConnect"); await acceptAnswer(); }
    else { show("viewHome"); renderFriends(); toast("وصل رابط الرد — لو صفحة الدعوة مفتوحة عندك الاتصال حيتم براهو."); }
    return;
  }
  let payload;
  try{ payload=await decodeCode(link.code); }catch(e){ toast("الرابط ده ما صحيح — خلي صاحبك يرسلو ليك تاني."); return; }
  if(payload.k!=="offer"||!cleanRemote(payload.from)){ toast("الرابط ده ما صحيح — خلي صاحبك يرسلو ليك تاني."); return; }
  payload.from=cleanRemote(payload.from);
  if(payload.exp&&payload.exp<Date.now()){ toast("الدعوة دي انتهت — خلي صاحبك يرسل ليك رابط جديد."); return; }
  if(payload.from.id===me.id){ toast("ده رابطك إنت — ارسلو لصاحبك."); return; }
  $("#inviteIn").value=link.code;
  $("#acceptTitle").textContent=payload.from.name+" دايرك تتصل بيهو";
  $("#acceptSub").textContent="اضغط اتصال، وبعدين أرسل ليهو رابط الرد.";
  $("#acceptAnswerBox").style.display="none";
  $("#acceptConnectBtn").style.display="block";
  const ic=$("#acceptIcon"); if(ic&&typeof appIconHTML==="function") ic.innerHTML=appIconHTML(prefs.appIcon,prefs.appIconCustom);
  show("viewInviteAccept");
}
window.addEventListener("hashchange",()=>{ handleLinkFragment().catch(()=>{}); });
window.addEventListener("storage",async e=>{
  if(e.key!=="lc-answer-link"||!e.newValue) return;
  try{ const o=JSON.parse(e.newValue); if(Date.now()-o.ts>60000) return;
    if(pendingPC&&pendingKind==="offer"){ $("#answerIn").value=o.code; await acceptAnswer(); } }catch(x){}
});
let inviteMaking=null;
function makeInvite(){ if(inviteMaking) return inviteMaking; inviteMaking=makeInviteInner().finally(()=>{inviteMaking=null;}); return inviteMaking; }
async function makeInviteInner(){
  if(pendingPC) try{pendingPC.close()}catch(e){}
  const pc=newPC(); pendingPC=pc; pendingKind="offer"; appliedAnswerCode="";
  const dc=pc.createDataChannel("chat",{ordered:true}); dc._pc=pc;
  pc._dc=dc;
  await pc.setLocalDescription(await pc.createOffer());
  setStatus("بنجهّز الكود… لحظة.","warn");
  await waitICE(pc);
  const code=await encodeCode({v:1,k:"offer",exp:Date.now()+30*60000,from:publicMe(),sdp:shrinkSDP(pc.localDescription.sdp)});
  $("#inviteCode").value=code;
  const qrOk=showQR("#inviteQRBox","#inviteQR",code);
  setStatus(qrOk?"الدعوة جاهزة — ورّي صاحبك رمز QR يمسحو، وخليك في الصفحة دي لحدي ما يرجع ليك بالرد."
                :"الكود جاهز ("+code.length+" حرف) لكن QR ما اتعمل — انسخ الكود من «أو انسخ الكود» وارسلو لصاحبك.","ok");
  return code;
}
async function codeHash(code){ const h=await crypto.subtle.digest("SHA-256",te.encode(code.trim()));
  return [...new Uint8Array(h)].map(x=>x.toString(16).padStart(2,"0")).join("").slice(0,32); }
async function codeUsed(code){ const rec=await rawGet("meta","usedCodes");
  return !!(rec&&Array.isArray(rec.v)&&rec.v.includes(await codeHash(code))); }
async function markCodeUsed(code){ const rec=await rawGet("meta","usedCodes");
  const list=(rec&&Array.isArray(rec.v))?rec.v:[]; list.push(await codeHash(code));
  await rawPut("meta",{k:"usedCodes",v:list.slice(-200)}); }
let answerMaking=null;
function makeAnswer(){ if(answerMaking) return answerMaking; answerMaking=makeAnswerInner().finally(()=>{answerMaking=null;}); return answerMaking; }
async function makeAnswerInner(){
  let payload;
  try{ payload=await decodeCode($("#inviteIn").value); }catch(e){ setStatus("الكود ده ما صحيح — اتأكد إنك لصقتو كامل.","bad"); return; }
  if(payload.k!=="offer"){ setStatus("ده كود رد، ما كود دعوة. الصق كود الدعوة الوصلك من صاحبك.","bad"); return; }
  if(payload.exp&&payload.exp<Date.now()){ setStatus("الدعوة دي انتهت — خلي صاحبك يرسل ليك رابط جديد.","bad"); return; }
  if(!cleanRemote(payload.from)){ setStatus("الكود ده ما صحيح — اتأكد إنك لصقتو كامل.","bad"); return; }
  payload.from=cleanRemote(payload.from);
  if(payload.from.id===me.id){ setStatus("ده كودك إنت! ارسلو لصاحبك وهو يلصقو عندو.","bad"); return; }
  if(await codeUsed($("#inviteIn").value)){ setStatus("الدعوة دي اتستعملت قبل كده — خلي صاحبك يرسل دعوة جديدة.","bad"); return; }
  await markCodeUsed($("#inviteIn").value);
  if(pendingPC) try{pendingPC.close()}catch(e){}
  const pc=newPC(); pendingPC=pc; pendingKind="answer";
  pc.ondatachannel=ev=>{ ev.channel._pc=pc; wireDC(ev.channel,payload.from); };
  await pc.setRemoteDescription(expandSDP(payload.sdp,"offer"));
  await pc.setLocalDescription(await pc.createAnswer());
  setStatus("بنجهّز كود الرد… لحظة.","warn");
  await waitICE(pc);
  const code=await encodeCode({v:1,k:"answer",exp:Date.now()+30*60000,from:publicMe(),sdp:shrinkSDP(pc.localDescription.sdp)});
  $("#answerCode").value=code;
  const qrOk=showQR("#answerQRBox","#answerQR",code);
  setStatus(qrOk?"الرد جاهز — ورّي "+payload.from.name+" رمز QR يمسحو، وخليك فاتح الصفحة دي."
                :"كود الرد جاهز ("+code.length+" حرف) لكن QR ما اتعمل — انسخو من «أو انسخ الكود» وارجع بيهو لـ "+payload.from.name+".","ok");
  return code;
}
let acceptAnswering=false, appliedAnswerCode="";
async function acceptAnswer(){
  if(acceptAnswering) return; // مسح مكرر أو رابط + مسح مع بعض: مرة واحدة بس
  acceptAnswering=true;
  try{
    const rawCode=$("#answerIn").value;
    let payload;
    try{ payload=await decodeCode(rawCode); }catch(e){ setStatus("الكود ده ما صحيح — اتأكد إنك لصقتو كامل.","bad"); return; }
    if(payload.k!=="answer"){ setStatus("ده كود دعوة، ما كود رد. الصق كود الرد الرجع ليك من صاحبك.","bad"); return; }
    if(!cleanRemote(payload.from)){ setStatus("الكود ده ما صحيح — اتأكد إنك لصقتو كامل.","bad"); return; }
    payload.from=cleanRemote(payload.from);
    if(payload.exp&&payload.exp<Date.now()){ setStatus("رابط الرد ده انتهى — اعمل دعوة جديدة وارسلا لصاحبك.","bad"); return; }
    // متصلين أصلاً (تلقائياً أو برد سابق): الرد المكرر بيتجاهل بهدوء
    if(isOnline(payload.from.id)){ setStatus("إنتو متصلين خلاص بـ "+payload.from.name+" ✅","ok"); return; }
    if(rawCode.trim()===appliedAnswerCode){ setStatus("بنتصل بـ "+payload.from.name+"… استنى لحظة.","warn"); return; }
    if(await codeUsed(rawCode)){ setStatus("رابط الرد ده اتستعمل قبل كده — اعمل دعوة جديدة.","bad"); return; }
    if(!pendingPC||pendingKind!=="offer"){ setStatus("أول حاجة اعمل «إنشاء دعوة» في نفس الصفحة دي، بعدين الصق الرد.","bad"); return; }
    const pc=pendingPC;
    if(pc.signalingState!=="have-local-offer"){
      // الرد اتطبق قبل كده (stable + وصف بعيد موجود) أو الدعوة بقت قديمة
      if(pc.remoteDescription){ setStatus("بنتصل بـ "+payload.from.name+"… استنى لحظة.","warn"); return; }
      pendingPC=null; pendingKind=null; appliedAnswerCode="";
      setStatus("الدعوة دي بقت قديمة — اعمل دعوة جديدة وارسلا لصاحبك.","bad"); return;
    }
    wireDC(pc._dc,payload.from);
    try{ await pc.setRemoteDescription(expandSDP(payload.sdp,"answer")); }
    catch(e){ console.warn("acceptAnswer",e);
      if(pc.remoteDescription){ setStatus("بنتصل بـ "+payload.from.name+"… استنى لحظة.","warn"); return; }
      pendingPC=null; pendingKind=null;
      setStatus("ما تم الاتصال — اعمل دعوة جديدة وجرّبوا تاني.","bad"); return; }
    appliedAnswerCode=rawCode.trim(); await markCodeUsed(rawCode);
    setStatus("بنتصل بـ "+payload.from.name+"…","warn");
    setTimeout(()=>{ if(!conns.has(payload.from.id)) setStatus("لسه ما تم الاتصال. اتأكدوا إنكم الاتنين فاتحين التطبيق، ولو الشبكة صارمة جرّبوا نفس الواي فاي أو شبكة تانية.","warn"); },12000);
  }finally{ acceptAnswering=false; }
}


/* ============ خادم التوصيل: اتصال تلقائي بعد أول تعارف ============
   الخادم بيعرّف التلفونين ببعض بس (حضور + عرض/رد الاتصال لحظياً).
   الرسائل والملفات والحالات ما بتعدي عليهو ولا بتتحفظ فيهو. */
const SIGNAL_URL="wss://al-bayt-al-kabir-signal.fayzy856.workers.dev/ws";
let signalWS=null, signalRetry=0, signalTimer=null;
const autoPCs=new Map(); // fid -> pc (محاولة اتصال تلقائي جارية)
async function idHash(id){
  const h=await crypto.subtle.digest("SHA-256",te.encode("bayt-id:"+id));
  return [...new Uint8Array(h)].map(x=>x.toString(16).padStart(2,"0")).join("");
}
function sigNonce(){ return [...crypto.getRandomValues(new Uint8Array(16))].map(x=>x.toString(16).padStart(2,"0")).join(""); }
const seenSignalNonces=new Set(); // منع إعادة إرسال عرض/رد موقّع
function nonceFresh(n){ if(!/^[0-9a-f]{32}$/.test(n||"")||seenSignalNonces.has(n)) return false;
  seenSignalNonces.add(n); if(seenSignalNonces.size>500) seenSignalNonces.clear(),seenSignalNonces.add(n); return true; }
async function signText(text){
  const key=await crypto.subtle.importKey("jwk",JSON.parse(me.priv),{name:"ECDSA",namedCurve:"P-256"},false,["sign"]);
  const sig=await crypto.subtle.sign({name:"ECDSA",hash:"SHA-256"},key,te.encode(text));
  return b64url(sig);
}
async function verifyText(pub,sig,text){
  try{
    const key=await crypto.subtle.importKey("jwk",JSON.parse(pub),{name:"ECDSA",namedCurve:"P-256"},false,["verify"]);
    return await crypto.subtle.verify({name:"ECDSA",hash:"SHA-256"},key,unb64url(sig),te.encode(text));
  }catch(e){ return false; }
}
/* توقيع العمليات الحساسة (تعديل/حذف/حذف حالة/مزامنة مجموعة): المستقبِل بيتحقق
   بتوقيع المرسل بمفتاحو المعروف، ما بيكتفي بإخفاء الأزرار. */
function stableStr(o){ if(Array.isArray(o)) return "["+o.map(stableStr).join(",")+"]";
  if(o&&typeof o==="object") return "{"+Object.keys(o).filter(k=>k!=="sig").sort().map(k=>JSON.stringify(k)+":"+stableStr(o[k])).join(",")+"}";
  return JSON.stringify(o); }
async function signControl(fid,obj){ try{ obj.sig=await signText("bayt-ctl-v1:"+stableStr(obj)); }catch(e){} sendControl(fid,obj); }
async function verifyControl(fid,o){
  const pub=friends.get(fid)?.pub;
  if(!pub) return false; // بدون مفتاح محفوظ ما في قبول لعمليات حساسة
  if(!o.sig) return false;
  return verifyText(pub,o.sig,"bayt-ctl-v1:"+stableStr(o));
}
function signalSend(obj){ if(signalWS&&signalWS.readyState===1) signalWS.send(JSON.stringify(obj)); }
async function startSignaling(){
  if(miryaOn()||!me||!me.priv||!friends.size) return;
  if(signalWS&&signalWS.readyState===0) return;
  if(signalWS&&signalWS.readyState===1){
    // تحديث قائمة الأصحاب برسالة موقّعة، بدون hello تانية
    const myHash=await idHash(me.id), friendHashes=[];
    for(const f of friends.values()) if(!f.blocked) friendHashes.push(await idHash(f.id));
    const ts=Date.now(), nonce=sigNonce();
    signalSend({t:"friends",ts,nonce,friends:friendHashes,
      sig:await signText("bayt-friends-v1:"+myHash+":"+ts+":"+nonce+":"+friendHashes.join(","))});
    return;
  }
  let ws; try{ ws=new WebSocket(SIGNAL_URL); }catch(e){ return; }
  signalWS=ws;
  ws.onopen=async()=>{
    signalRetry=0;
    const myHash=await idHash(me.id);
    const friendHashes=[];
    for(const f of friends.values()) if(!f.blocked) friendHashes.push(await idHash(f.id));
    const ts=Date.now(), nonce=sigNonce();
    signalSend({t:"hello",hash:myHash,pub:me.pub,ts,nonce,friends:friendHashes,
      sig:await signText("bayt-signal-v1:"+myHash+":"+ts+":"+nonce)});
  };
  ws.onmessage=async ev=>{
    let m; try{m=JSON.parse(ev.data);}catch(e){return;}
    if(m.t==="welcome"){
      for(const h of m.online||[]){
        for(const f of friends.values()) if(await idHash(f.id)===h) maybeAutoConnect(f);
      }
    }
    else if(m.t==="presence"&&m.online){
      for(const f of friends.values()) if(await idHash(f.id)===m.hash) maybeAutoConnect(f);
    }
    else if(m.t==="offer") await onAutoOffer(m);
    else if(m.t==="answer") await onAutoAnswer(m);
  };
  ws.onclose=()=>{
    if(signalWS===ws) signalWS=null;
    if(!me||miryaOn()) return;
    signalRetry=Math.min(signalRetry+1,6);
    clearTimeout(signalTimer);
    signalTimer=setTimeout(startSignaling,Math.min(60000,2000*Math.pow(2,signalRetry)));
  };
  ws.onerror=()=>{ try{ws.close();}catch(e){} };
}
function stopSignaling(){ clearTimeout(signalTimer); if(signalWS){ const ws=signalWS; signalWS=null; try{ws.close();}catch(e){} } }

/* وضع الميريا التلقائي: لو الإنترنت قطع وعندك أصحاب معروفين، بيشتغل براهو
   (اتصال مباشر على نفس الواي فاي بدون تنشيط)، وبيقيف براهو لما الإنترنت يرجع.
   المتصفح ما بيقدر يلقى التلفون التاني براهو على الواي فاي، فالاتصال بيتم
   بضغطة واحدة ومسح QR — والاتنين لازم يكونوا فاتحين التطبيق. */
let miryaToastShown=false;
function paintMirya(){
  const b=$("#miryaBanner"); if(b) b.style.display=autoMirya?"block":"none";
  const snb=$("#sameNetBtn");
  if(snb){ snb.textContent=strictMode?"وضع الميريا شغال — اضغط للإيقاف"
    :autoMirya?"وضع الميريا شغال براهو — ما في إنترنت":"فعّل وضع الميريا";
    snb.className=miryaOn()?"primary":""; }
  if(currentFriend) refreshChatHeader();
}
async function internetReachable(){
  if(!navigator.onLine) return false;
  try{
    const ctl=new AbortController(); const t=setTimeout(()=>ctl.abort(),4000);
    await fetch(PUSH_HTTP+"/",{mode:"no-cors",cache:"no-store",signal:ctl.signal});
    clearTimeout(t); return true;
  }catch(e){ return false; }
}

/* ============ تحديث إجباري داخل التطبيق ============
   الفحص بيتم بس والتطبيق متصل بالإنترنت ونجح جلب ملف الإصدار؛ لو ما في
   إنترنت (ميريا) التطبيق بيشتغل عادي وما بيتحظر. لو في إصدار أحدث، شاشة
   التحديث بتقفل التطبيق لحدي ما ينزّل ويتثبّت التحديث بنفس مفتاح التوقيع. */
const APP_VERSION_CODE=1000004;
const UPDATE_URL="https://albaytalkabir.github.io/version.json";
let updateChecked=false,updateTimer=null;
async function checkForUpdate(manual){
  if(updateChecked) return;
  const native=!!(window.__TAURI__||window.AndroidUpdate||window.AndroidBio||location.protocol==="tauri:"||location.hostname==="tauri.localhost");
  if(!native){ if(manual) manualUpdateMsg("فحص التحديث بيشتغل في نسخة التطبيق."); return; }
  if(!navigator.onLine){ if(manual) manualUpdateMsg("ما في إنترنت هسي. وصّل الشبكة وحاول تاني."); return; }
  if(manual) manualUpdateMsg("بنفحص التحديث…");
  try{
    const ctl=new AbortController(); const t=setTimeout(()=>ctl.abort(),8000);
    const res=await fetch(UPDATE_URL+"?t="+Date.now(),{cache:"no-store",signal:ctl.signal});
    clearTimeout(t);
    if(!res.ok){ if(manual) manualUpdateMsg("ما قدرنا نفحص هسي. حاول تاني بعد شوية."); return; }
    const info=await res.json();
    if(info&&Number(info.versionCode)>APP_VERSION_CODE&&typeof info.apkUrl==="string"&&info.apkUrl.startsWith("https://")){
      updateChecked=true; showForcedUpdate(info);
    }else if(manual) manualUpdateMsg("نسختك محدّثة، ما في تحديث جديد.");
  }catch(e){ if(manual) manualUpdateMsg("ما قدرنا نفحص هسي. اتأكد من الشبكة وحاول تاني."); }
}
function startUpdateChecks(){
  checkForUpdate();
  if(updateTimer) return;
  updateTimer=setInterval(checkForUpdate,60000);
  window.addEventListener("online",checkForUpdate);
  document.addEventListener("visibilitychange",()=>{ if(!document.hidden) checkForUpdate(); });
}
setTimeout(startUpdateChecks,1500);
function manualUpdateMsg(t){ const el=document.querySelector("#manualUpdateMsg"); if(el) el.textContent=t; }
document.addEventListener("click",e=>{ if(e.target&&e.target.id==="manualUpdateBtn") checkForUpdate(true); });
function showForcedUpdate(info){
  if(document.querySelector("#forcedUpdate")) return;
  const d=document.createElement("div");
  d.id="forcedUpdate";
  d.style.cssText="position:fixed;inset:0;z-index:999;background:#F1EEE6;color:#142D46;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;padding:28px;text-align:center;font-family:'IBM Plex Sans Arabic',sans-serif;padding-top:calc(max(env(safe-area-inset-top,0px),var(--sat,0px)) + 28px)";
  d.innerHTML='<div style="width:76px;height:76px;border-radius:50%;background:#075B50;display:flex;align-items:center;justify-content:center;box-shadow:0 10px 24px rgba(7,91,80,.25)"><svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="#F1EEE6" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v11"/><path d="m7 10 5 5 5-5"/><path d="M4 19h16"/></svg></div><h2 style="margin:0;font-family:Cairo,sans-serif;font-size:28px;font-weight:800;color:#142D46">في تحديث جديد</h2>'+
    '<p style="margin:0;line-height:1.8;font-family:\'IBM Plex Sans Arabic\',sans-serif;font-size:16px">نزّل التحديث وثبّتو عشان التطبيق يفتح معاك عادي.<br>محادثاتك وبياناتك بتفضل زي ما هي.</p>'+
    '<div style="width:min(320px,85vw);height:10px;background:#ddd;border-radius:99px;overflow:hidden"><div id="updBar" style="height:100%;width:0;background:#075B50;transition:width .3s"></div></div>'+
    '<div id="updPct" class="muted" style="font-family:\'IBM Plex Sans Arabic\',sans-serif"></div>'+
    '<button id="updBtn" class="primary" style="min-width:220px;font-family:\'IBM Plex Sans Arabic\',sans-serif;font-weight:700">تنزيل التحديث</button>';
  document.body.appendChild(d);
  window.__updateProgress=pct=>{
    const bar=document.querySelector("#updBar"), lab=document.querySelector("#updPct");
    if(bar) bar.style.width=Math.max(0,Math.min(100,pct))+"%";
    if(lab) lab.textContent=pct>=100?"اكتمل التنزيل — ثبّت التحديث":"بينزّل… "+Math.round(pct)+"%";
  };
  document.querySelector("#updBtn").onclick=()=>{
    markSystemDialog(600000);
    if(window.AndroidUpdate&&window.AndroidUpdate.downloadAndInstall){
      document.querySelector("#updBtn").disabled=true;
      document.querySelector("#updBtn").textContent="بينزّل التحديث…";
      window.AndroidUpdate.downloadAndInstall(info.apkUrl);
    }else{
      window.open(info.apkUrl,"_blank");
    }
  };
}

async function checkMirya(){
  if(!me||strictMode) return;
  const online=await internetReachable();
  if(!online&&friends.size&&!autoMirya){
    autoMirya=true; stopSignaling(); paintMirya(); startLan();
    if(!miryaToastShown){ miryaToastShown=true;
      toast("ما في إنترنت — وضع الميريا اشتغل براهو. لو صاحبك على نفس الواي فاي، اضغط «اتصال» في محادثتو."); }
  }else if(online&&autoMirya){
    autoMirya=false; miryaToastShown=false; paintMirya(); startSignaling(); startLan();
    toast("رجع الإنترنت — حتتصلوا براكم زي العادة.");
  }
}
window.addEventListener("offline",()=>checkMirya());
window.addEventListener("online",()=>checkMirya());
setInterval(()=>{ if(me&&(autoMirya||!signalWS)) checkMirya(); },30000);


/* ============ تنبيه عام والتطبيق مقفول (Web Push) ============
   التنبيه ثابت: «في زول رسل ليك رسالة تعال التطبيق» — بدون اسم وبدون نص.
   الدفع بدون حمولة، فما في محتوى بيعدي على خادم التوصيل. */
/* ============ الميريا في التطبيق: اكتشاف محلي بدون كود جديد ============
   في نسخة APK، Rust بيبث حضورنا (hash بس) على الشبكة المحلية وبيستقبل
   عروض/ردود موقعة من أصحاب معروفين، فالاتصال بيرجع براهو بعد الخروج
   والرجوع بدون دعوة جديدة وبدون إنترنت. في المتصفح ما في اكتشاف محلي. */
let lanStarted=false, lanBeacon=null, lanListening=false;
function tauriInvoke(cmd,args){
  const t=window.__TAURI__;
  if(t&&t.core&&t.core.invoke) return t.core.invoke(cmd,args||{});
  return null;
}
function lanSend(obj){
  const p=tauriInvoke("lan_send",{payload:JSON.stringify(obj)});
  if(p&&p.catch) p.catch(()=>{});
}
async function startLan(){
  if(!me||!friends.size||!window.__TAURI__) return;
  try{
    if(!lanListening&&window.__TAURI__.event&&window.__TAURI__.event.listen){
      lanListening=true;
      await window.__TAURI__.event.listen("lan-message",async ev=>{
        let m; try{ m=JSON.parse(ev.payload); }catch(e){ return; }
        if(!me||!m||m.from===(await idHash(me.id))) return;
        if(m.t==="lan-hello"){
          for(const f of friends.values()) if(await idHash(f.id)===m.from) maybeAutoConnect(f,true);
        }
        else if(m.t==="offer"){ m.lan=true; await onAutoOffer(m); }
        else if(m.t==="answer"){ m.lan=true; await onAutoAnswer(m); }
      });
    }
    if(!lanStarted){ lanStarted=true; await tauriInvoke("lan_start"); }
    const beacon=async()=>{ if(me) lanSend({t:"lan-hello",from:await idHash(me.id),ts:Date.now()}); };
    beacon();
    clearInterval(lanBeacon); lanBeacon=setInterval(beacon,3000);
  }catch(e){ lanStarted=false; }
}
function stopLan(){
  clearInterval(lanBeacon); lanBeacon=null;
  if(lanStarted){ lanStarted=false; const p=tauriInvoke("lan_stop"); if(p&&p.catch)p.catch(()=>{}); }
}

const PUSH_HTTP="https://al-bayt-al-kabir-signal.fayzy856.workers.dev";
const VAPID_PUBLIC="BMcm2Lv8JsPGp76176EQ_XssyfWPZzSVHT-uhFPL3-8ai92b-y89fqI1N8cwbxZoxq-DPMC2VE0VHYmYwlsUCwk";
let swReg=null;
const pushThrottle=new Map(); // fid -> آخر تنبيه مرسل
function pushSupported(){
  return location.protocol==="https:"&&"serviceWorker" in navigator&&"PushManager" in window&&"Notification" in window;
}
async function registerSW(){
  if(swReg) return swReg;
  if(location.protocol!=="https:"||!("serviceWorker" in navigator)) return null;
  try{
    const hadController=!!navigator.serviceWorker.controller;
    swReg=await navigator.serviceWorker.register("sw.js",{updateViaCache:"none"});
    swReg.update().catch(()=>{});
    // نسخة جديدة فعّلت نفسها: إعادة تحميل مرة واحدة عشان ما تفضل نسخة قديمة
    navigator.serviceWorker.addEventListener("controllerchange",()=>{
      if(!hadController) return;
      try{ if(sessionStorage.getItem("bayt-sw-reloaded")) return;
        sessionStorage.setItem("bayt-sw-reloaded","1"); }catch(e){}
      location.reload();
    });
    return swReg;
  }catch(e){ return null; } // نسخة الملف الواحد ما فيها sw.js — بتشتغل بدون تنبيه مقفول
}
async function pushFriendHashes(){
  const out=[];
  for(const f of friends.values()) if(!f.blocked&&!f.muted) out.push(await idHash(f.id));
  return out;
}
/* نسخة APK: تسجيل أصلي موقّع — التوكن العشوائي من أندرويد (AndroidNotify)
   وقائمة الأصحاب المسموح ليهم ينبّهوك، بنفس توقيع حسابك. الخدمة
   الأمامية بتسأل بالتوكن وبتعرض التنبيه العام الثابت محلياً. */
function nativeNotifyStatus(){
  try{
    if(!window.AndroidNotify||!window.AndroidNotify.status) return null;
    return JSON.parse(window.AndroidNotify.status());
  }catch(e){ return null; }
}
async function waitAndroidNotify(){
  for(let i=0;i<40&&isNativeApp()&&!window.AndroidNotify;i++)
    await new Promise(r=>setTimeout(r,100));
  return window.AndroidNotify||null;
}
async function registerNativeNotify(){
  if(!me||!me.priv) return false;
  const bridge=await waitAndroidNotify(); if(!bridge) return false;
  try{
    const token=bridge.token();
    if(!/^[0-9a-f]{64}$/.test(token||"")) return false;
    const hash=await idHash(me.id), ts=Date.now(), nonce=sigNonce(),
      friendHashes=await pushFriendHashes();
    const r=await fetch(PUSH_HTTP+"/push/native-register",{method:"POST",headers:{"content-type":"application/json"},
      body:JSON.stringify({hash,pub:me.pub,ts,nonce,token,friends:friendHashes,
        sig:await signText("bayt-native-sub-v1:"+hash+":"+ts+":"+nonce+":"+token+":"+friendHashes.join(","))})});
    return r.ok;
  }catch(e){ return false; }
}
async function enableNativeNotify(){
  if(!await registerNativeNotify()) return false;
  try{ window.AndroidNotify.start(); }catch(e){}
  return true;
}
async function disableNativeNotify(){
  const bridge=window.AndroidNotify; if(!bridge) return;
  try{
    const token=bridge.token();
    if(me&&me.priv&&/^[0-9a-f]{64}$/.test(token||"")){
      const hash=await idHash(me.id), ts=Date.now(), nonce=sigNonce();
      await fetch(PUSH_HTTP+"/push/native-unregister",{method:"POST",headers:{"content-type":"application/json"},
        body:JSON.stringify({hash,pub:me.pub,ts,nonce,token,
          sig:await signText("bayt-native-unsub-v1:"+hash+":"+ts+":"+nonce+":"+token)})}).catch(()=>{});
    }
  }catch(e){}
  try{ bridge.stop(); }catch(e){}
}
async function registerPushSubscription(sub){
  if(!me||!me.priv||!sub) return false;
  try{
    const hash=await idHash(me.id), ts=Date.now(), nonce=sigNonce(), friendHashes=await pushFriendHashes();
    const r=await fetch(PUSH_HTTP+"/push/subscribe",{method:"POST",headers:{"content-type":"application/json"},
      body:JSON.stringify({hash,pub:me.pub,ts,nonce,subscription:sub.toJSON(),friends:friendHashes,
        sig:await signText("bayt-push-sub-v1:"+hash+":"+ts+":"+nonce+":"+sub.endpoint+":"+friendHashes.join(","))})});
    return r.ok;
  }catch(e){ return false; }
}
async function enablePush(){
  if(!pushSupported()) return false;
  const reg=await registerSW(); if(!reg) return false;
  try{
    let sub=await reg.pushManager.getSubscription();
    if(!sub) sub=await reg.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:VAPID_PUBLIC});
    return await registerPushSubscription(sub);
  }catch(e){ return false; }
}
async function refreshPushRegistration(){
  // بعد الفتح أو تغيير الكتم/الأصحاب: نحدّث قائمة المسموح ليهم ينبّهوك
  const nativeSt=nativeNotifyStatus();
  if(nativeSt&&nativeSt.enabled&&me&&me.priv){
    if(await registerNativeNotify()&&nativeSt.permission){
      try{ window.AndroidNotify.start(); }catch(e){}
    }
  }
  if(!pushSupported()||Notification.permission!=="granted"||!me||!me.priv) return;
  const reg=await registerSW(); if(!reg) return;
  try{
    const sub=await reg.pushManager.getSubscription();
    if(sub) await registerPushSubscription(sub);
  }catch(e){}
}
async function disablePush(){
  await disableNativeNotify();
  const reg=await registerSW();
  try{
    const sub=reg&&await reg.pushManager.getSubscription();
    if(sub){
      if(me&&me.priv){
        const hash=await idHash(me.id), ts=Date.now(), nonce=sigNonce();
        await fetch(PUSH_HTTP+"/push/unsubscribe",{method:"POST",headers:{"content-type":"application/json"},
          body:JSON.stringify({hash,pub:me.pub,ts,nonce,endpoint:sub.endpoint,
            sig:await signText("bayt-push-unsub-v1:"+hash+":"+ts+":"+nonce+":"+sub.endpoint)})}).catch(()=>{});
      }
      await sub.unsubscribe();
    }
  }catch(e){}
}
async function triggerPush(fid){
  // رسالة/حالة/مكالمة لصاحب معروف ما متصل: تنبيه عام يوقظ تلفونو
  if(miryaOn()||!me||!me.priv||isOnline(fid)) return;
  const f=friends.get(fid); if(!f||f.blocked) return;
  const now=Date.now();
  if(now-(pushThrottle.get(fid)||0)<45000) return;
  pushThrottle.set(fid,now);
  try{
    const from=await idHash(me.id), to=await idHash(fid), ts=now, nonce=sigNonce();
    await fetch(PUSH_HTTP+"/push/notify",{method:"POST",headers:{"content-type":"application/json"},
      body:JSON.stringify({from,to,pub:me.pub,ts,nonce,
        sig:await signText("bayt-push-v1:"+from+":"+to+":"+ts+":"+nonce)})});
  }catch(e){}
}

async function maybeAutoConnect(f,viaLan){
  if((miryaOn()&&!viaLan)||!f||f.blocked||isOnline(f.id)||autoPCs.has(f.id)) return;
  if(me.id>f.id) return; // واحد بس بيبدأ عشان ما يتصادموا: الأصغر معرفاً
  const pc=newPC(); autoPCs.set(f.id,pc);
  const dc=pc.createDataChannel("chat",{ordered:true}); dc._pc=pc; pc._dc=dc;
  wireDC(dc,{id:f.id,name:f.name,pub:f.pub,bio:f.bio,username:f.username,profileUpdatedAt:f.profileUpdatedAt});
  setConnState(f.id,"reconnecting");
  try{
    await pc.setLocalDescription(await pc.createOffer());
    await waitICE(pc);
    const sdp=shrinkSDP(pc.localDescription.sdp), ts=Date.now(), nonce=sigNonce(), toHash=await idHash(f.id);
    const offerMsg={t:"offer",from:await idHash(me.id),to:toHash,sdp,profile:publicMe(),ts,nonce,lan:!!viaLan,
      sig:await signText("bayt-offer-v1:"+toHash+":"+JSON.stringify(sdp)+":"+ts+":"+nonce)};
    if(viaLan||miryaOn()) lanSend(offerMsg); else signalSend(offerMsg);
    setTimeout(()=>{ if(autoPCs.get(f.id)===pc&&!isOnline(f.id)){ autoPCs.delete(f.id); try{pc.close();}catch(e){} setConnState(f.id,"needs-code"); } },45000);
  }catch(e){ autoPCs.delete(f.id); setConnState(f.id,"needs-code"); }
}
async function onAutoOffer(m){
  let f=null;
  for(const x of friends.values()) if(await idHash(x.id)===m.from) f=x;
  if(!f||f.blocked||isOnline(f.id)||autoPCs.has(f.id)) return; // بس أصحاب معروفين
  if(!m.profile||m.profile.id!==f.id||m.profile.pub!==f.pub) return;
  if(Math.abs(Date.now()-(m.ts||0))>5*60000) return;
  if(!nonceFresh(m.nonce)) return;
  if(!await verifyText(f.pub,m.sig,"bayt-offer-v1:"+(await idHash(me.id))+":"+JSON.stringify(m.sdp)+":"+m.ts+":"+m.nonce)) return;
  const pc=newPC(); autoPCs.set(f.id,pc);
  pc.ondatachannel=ev=>{ ev.channel._pc=pc; wireDC(ev.channel,m.profile); };
  setConnState(f.id,"reconnecting");
  try{
    await pc.setRemoteDescription(expandSDP(m.sdp,"offer"));
    await pc.setLocalDescription(await pc.createAnswer());
    await waitICE(pc);
    const sdp=shrinkSDP(pc.localDescription.sdp), ts=Date.now(), nonce=sigNonce();
    const ansMsg={t:"answer",from:await idHash(me.id),to:m.from,sdp,profile:publicMe(),ts,nonce,lan:!!m.lan,
      sig:await signText("bayt-answer-v1:"+m.from+":"+JSON.stringify(sdp)+":"+ts+":"+nonce)};
    if(m.lan||miryaOn()) lanSend(ansMsg); else signalSend(ansMsg);
    setTimeout(()=>{ if(autoPCs.get(f.id)===pc&&!isOnline(f.id)){ autoPCs.delete(f.id); try{pc.close();}catch(e){} setConnState(f.id,"needs-code"); } },45000);
  }catch(e){ autoPCs.delete(f.id); setConnState(f.id,"needs-code"); }
}
async function onAutoAnswer(m){
  let f=null;
  for(const x of friends.values()) if(await idHash(x.id)===m.from) f=x;
  const pc=f&&autoPCs.get(f.id);
  if(!f||!pc||isOnline(f.id)) return;
  if(!m.profile||m.profile.id!==f.id||m.profile.pub!==f.pub) return;
  if(Math.abs(Date.now()-(m.ts||0))>5*60000) return;
  if(!nonceFresh(m.nonce)) return;
  if(!await verifyText(f.pub,m.sig,"bayt-answer-v1:"+(await idHash(me.id))+":"+JSON.stringify(m.sdp)+":"+m.ts+":"+m.nonce)) return;
  if(pc.signalingState!=="have-local-offer") return;
  try{ await pc.setRemoteDescription(expandSDP(m.sdp,"answer")); }catch(e){}
}

/* ============ إرسال واستقبال ============ */
function isOnline(fid){ const c=conns.get(fid); return !!(c&&c.dc.readyState==="open"); }
async function flushQueue(fid){
  if(!isOnline(fid)) return;
  const msgs=(await dbByFriend(fid)).sort((a,b)=>
    ((a.kind==="text"||a.kind==="contact")?0:1)-((b.kind==="text"||b.kind==="contact")?0:1)||a.ts-b.ts);
  for(const m of msgs){
    if(m.from!=="me"||m.status!=="queued") continue;
    if(m.groupId) continue;
    if(m.kind==="text"||m.kind==="contact") sendControl(fid,{t:"msg",m:publicMsg(m)});
    else { const b=await dbGet("blobs",m.blobId); if(b) sendFile(fid,m,b.blob); }
  }
  // رسائل المجموعات المعلّقة للعضو ده
  for(const g of groups.values()){
    if(!g.members.some(x=>x.id===fid)) continue;
    const gmsgs=await dbByFriend(g.id);
    for(const m of gmsgs){
      if(m.from!=="me"||!(m.pendingFor||[]).includes(fid)) continue;
      m.group=groupSnapshot(g);
      if(m.kind==="text"||m.kind==="contact") sendControl(fid,{t:"msg",m:publicMsg(m)});
      else { const b=await dbGet("blobs",m.blobId); if(b) sendFile(fid,m,b.blob); }
    }
  }
}
function publicMsg(m){ const {status,pendingFor,...rest}=m; return rest; }
function sendControl(fid,obj){ const c=conns.get(fid); if(c&&c.dc.readyState==="open") c.dc.send(JSON.stringify(obj)); }

const inboundRate=new Map(); // fid -> [timestamps] حد معدل الرسائل الواردة
async function onData(fid,data){
  if(typeof data!=="string"){ onChunk(fid,data); return; }
  if(data.length>1024*1024) return; // رسالة تحكم أكبر من 1MB بتترفض
  { const now=Date.now(), arr=(inboundRate.get(fid)||[]).filter(t=>now-t<10000);
    arr.push(now); inboundRate.set(fid,arr); if(arr.length>600) return; }
  let o; try{o=JSON.parse(data)}catch(e){return}
  const cs=connStates.get(fid); if(cs){ cs.lastSeen=Date.now(); if(cs.state==="reconnecting"&&o.t!=="ping") setConnState(fid,"connected"); }
  if(o.t==="ping"){ sendControl(fid,{t:"pong",ts:o.ts}); return; }
  if(o.t==="pong"){ if(cs&&o.ts) cs.rtt=Date.now()-o.ts; if(currentFriend===fid) refreshConnUI(); return; }
  if(o.t==="ice-restart"){
    const c=conns.get(fid); if(!c||typeof o.sdp!=="string"||o.sdp.length>65536) return;
    try{
      await c.pc.setRemoteDescription({type:"offer",sdp:o.sdp});
      const answer=await c.pc.createAnswer();
      await c.pc.setLocalDescription(answer);
      sendControl(fid,{t:"ice-restart-answer",sdp:c.pc.localDescription.sdp});
      setConnState(fid,"connected");
    }catch(e){}
    return;
  }
  if(o.t==="ice-restart-answer"){
    const c=conns.get(fid); if(!c||typeof o.sdp!=="string"||o.sdp.length>65536) return;
    if(c.pc.signalingState!=="have-local-offer") return;
    try{ await c.pc.setRemoteDescription({type:"answer",sdp:o.sdp}); setConnState(fid,"connected"); toast("رجع الاتصال "); }catch(e){}
    return;
  }
  if(o.t==="gsync"){ if(await verifyControl(fid,o)) for(const snap of o.groups||[]) await applyGroupSnapshot(snap,fid); }
  else if(o.t==="gnick"){ await applyGroupNick(fid,o); }
  else if(o.t==="hello"){
    // hello ما بتغيّر المفتاح المحفوظ نهائياً — تغيير المفتاح بيتم بس
    // عبر مصادقة الاتصال وقرار المستخدم، وبيصفّر fpVerified هناك
    const f=friends.get(fid)||{id:fid,unread:0};
    await saveFriend({...f,name:cleanStr(o.name,200)||f.name});
    if(o.profile) await applyProfile(fid,o.profile);
    renderFriends(); refreshConnUI();
  }
  else if(o.t==="profile"){ await applyProfile(fid,o.profile); renderFriends(); refreshConnUI(); }
  else if(o.t==="st"){ if(await receiveStatus(fid,o.st)) sendControl(fid,{t:"st-ack",id:o.st.id}); }
  else if(o.t==="st-start"){
    const st=cleanStatus(o.st); if(!st) return;
    if(st.ownerId===fid&&st.expiresAt>Date.now()&&!friends.get(fid)?.blocked){
      let rec=statuses.get(st.id);
      if(!rec){ rec={...st,mine:false,seen:false,mediaReady:false}; await saveStatus(rec); }
      if(rec.mediaReady){ sendControl(fid,{t:"st-resume",id:st.id,got:st.size||0}); sendControl(fid,{t:"st-ack",id:st.id}); }
      else{
        let inc=incomingStatus.get(st.id);
        if(!inc){
          inc=await loadInc(st.id,st,fid);
          incomingStatus.set(st.id,inc);
        }
        sendControl(fid,{t:"st-resume",id:st.id,got:inc.got});
      }
      renderStatusStrip();
    }
  }
  else if(o.t==="st-resume"){
    const w=resumeWaiters.get(o.id);
    if(w&&w.fid===fid){ resumeWaiters.delete(o.id); w.res(Math.max(-1,Math.min(cleanNum(o.got,MAX_FILE)||0,MAX_FILE))); }
  }
  else if(o.t==="st-end"){
    const inc=incomingStatus.get(o.id);
    if(inc&&inc.fid!==fid) return;
    const rec=statuses.get(o.id);
    if(rec&&rec.ownerId!==fid) return;
    if(inc&&rec&&inc.got>=(rec.size||0)){
      incomingStatus.delete(o.id);
      const blob=incBlob(inc,rec.mime);
      await clearInc(o.id);
      await dbPut("blobs",{id:o.id,blob});
      rec.mediaReady=true; rec.blobId=o.id; await saveStatus(rec);
      sendControl(fid,{t:"st-ack",id:o.id});
      renderStatusStrip();
      if(stView&&stView.ownerId===fid) showStatusAt(stView.index);
    } else if(inc){ await persistStatusPartial(o.id); }
  }
  else if(o.t==="st-ack"){
    const rec=statuses.get(o.id);
    if(rec&&rec.mine){ rec.pendingFor=(rec.pendingFor||[]).filter(x=>x!==fid); await saveStatus(rec); renderMyStatusList(); }
  }
  else if(o.t==="st-seen"){
    const rec=statuses.get(o.id);
    if(rec&&rec.mine){ rec.seenBy=rec.seenBy||{}; rec.seenBy[fid]={name:friends.get(fid)?.name||"صاحب",ts:cleanNum(o.ts)||Date.now()}; await saveStatus(rec); renderMyStatusList(); if(stView&&stView.ownerId===me.id) renderSeenBy(rec); }
  }
  else if(o.t==="st-react"){
    const rec=statuses.get(o.id);
    const em=["❤️","😂","😮","😢","👍","🔥"].includes(o.emoji)?o.emoji:null;
    if(rec&&rec.mine){ rec.seenBy=rec.seenBy||{}; const cur=rec.seenBy[fid]||{name:friends.get(fid)?.name||"صاحب",ts:cleanNum(o.ts)||Date.now()};
      cur.reaction=em; rec.seenBy[fid]=cur; await saveStatus(rec); renderMyStatusList();
      if(stView&&stView.ownerId===me.id) renderSeenBy(rec); }
  }
  else if(o.t==="st-del"){
    if(!(await verifyControl(fid,o))) return;
    const rec=statuses.get(o.id);
    if(rec&&rec.ownerId===fid){ await deleteStatusLocal(rec); renderStatusStrip(); }
  }
  else if(o.t==="msg"){ if(await receiveMsg(fid,o.m)) sendControl(fid,{t:"ack",id:o.m.id}); }
  else if(o.t==="read"){
    let changed=false;
    for(const id of (o.ids||[]).slice(0,500)){ if(!validId(id)) continue;
      const m=await dbGet("messages",id); if(!m||m.from!=="me") continue;
      if(!(m.friendId===fid||(m.groupId&&groups.get(m.groupId)?.members.some(x=>x.id===fid)))) continue;
      m.readBy=[...new Set([...(m.readBy||[]),fid])];
      const g=m.groupId?groups.get(m.groupId):null;
      m.read=g?g.members.filter(x=>x.id!==me.id).every(x=>m.readBy.includes(x.id)):true;
      if(m.read&&m.status!=="delivered") m.status="delivered";
      await dbPut("messages",m); changed=true; }
    if(changed&&currentFriend) renderMsgs();
  }
  else if(o.t==="ack"){
    if(!validId(o.id)) return;
    const m=await dbGet("messages",o.id);
    if(m&&m.from==="me"&&(m.friendId===fid||(m.groupId&&groups.get(m.groupId)?.members.some(x=>x.id===fid)))){
      if(m.groupId){
        m.pendingFor=(m.pendingFor||[]).filter(x=>x!==fid);
        if(!m.pendingFor.length) m.status="delivered";
        await dbPut("messages",m);
        if(currentFriend===m.groupId) renderMsgs();
      } else if(m.status!=="delivered"){ m.status="delivered"; await dbPut("messages",m); if(currentFriend===fid) renderMsgs(); }
    }
  }
  else if(o.t==="fdownload"){
    if(!validId(o.id)) return;
    const m=await dbGet("messages",o.id);
    if(m&&m.from==="me"&&(m.friendId===fid||(m.groupId&&groups.get(m.groupId)?.members.some(x=>x.id===fid)))){
      const b=await dbGet("blobs",m.blobId); if(b) sendFile(fid,m,b.blob); }
  }
  else if(o.t==="fstart"){
    if(prefs.dataSaver!==false&&o.m.size>2*1024*1024&&o.m.kind!=="voice"){
      const inc0=incoming.get(o.m.id);
      if(!inc0||!inc0.got){
        await receiveMsg(fid,{...o.m,status:"deferred"},true);
        sendControl(fid,{t:"fresume",id:o.m.id,got:-1});
        if(currentFriend===fid||currentFriend===o.m.groupId) renderMsgs();
        return;
      }
    }
    const ok=await receiveMsg(fid,{...o.m,status:"receiving"},true);
    if(ok){
      let inc=incoming.get(o.m.id);
      if(!inc){
        inc=await loadInc(o.m.id,o.m,fid);
        incoming.set(o.m.id,inc);
      }
      sendControl(fid,{t:"fresume",id:o.m.id,got:inc.got});
      updateProgress(o.m.id,inc.got,o.m.size);
    }
  }
  else if(o.t==="fresume"){
    const w=resumeWaiters.get(o.id);
    if(w&&w.fid===fid){ resumeWaiters.delete(o.id); w.res(Math.max(-1,Math.min(cleanNum(o.got,MAX_FILE)||0,MAX_FILE))); }
  }
  else if(o.t==="fend"){
    const inc=incoming.get(o.id); if(!inc||inc.fid!==fid) return;
    if(inc.got<inc.meta.size){ await persistPartials(); return; } // ناقص: بيستنى الاستئناف
    incoming.delete(o.id);
    const blob=incBlob(inc,inc.meta.mime);
    await clearInc(o.id);
    await dbPut("blobs",{id:o.id,blob});
    const m=await dbGet("messages",o.id);
    if(m){ m.status="received"; m.blobId=o.id; await dbPut("messages",m); }
    sendControl(fid,{t:"ack",id:o.id});
    if(currentFriend===fid) renderMsgs(); renderFriends();
  }
  else if(o.t==="fcancel"){
    const incC=incoming.get(o.id); if(incC&&incC.fid!==fid) return;
    incoming.delete(o.id); await clearInc(o.id);
    const m0=await dbGet("messages",o.id);
    if(m0&&!(m0.friendId===fid||m0.senderId===fid)) return;
    const m=await dbGet("messages",o.id);
    if(m){ m.status="cancelled"; await dbPut("messages",m); if(currentFriend===fid) renderMsgs(); }
  }
  else if(o.t==="edit"){
    if(!(await verifyControl(fid,o))) return;
    const m=await dbGet("messages",o.id);
    // التعديل بيُقبل من صاحب الرسالة بس
    if(m&&!m.deleted&&(m.senderId?m.senderId===fid:m.from==="them")&&
       (m.friendId===fid||(m.groupId&&groups.get(m.groupId)?.members.some(x=>x.id===fid)))){
      m.text=cleanStr(o.text,20000); m.edited=true; await dbPut("messages",m);
      if(currentFriend===m.friendId) renderMsgs();
    }
  }
  else if(o.t==="del"){
    if(!(await verifyControl(fid,o))) return;
    const m=await dbGet("messages",o.id);
    if(m&&(m.senderId?m.senderId===fid:m.from==="them")&&
       (m.friendId===fid||(m.groupId&&groups.get(m.groupId)?.members.some(x=>x.id===fid)))){
      // حذف لدى الجميع: الرسالة بتختفي تماماً، بدون أي أثر أو تنبيه
      if(m.blobId) await dbDel("blobs",m.blobId);
      await dbDel("messages",m.id);
      if(currentFriend===m.friendId) renderMsgs();
      renderFriends();
    }
  }
  else if(o.t==="call-offer") await onCallOffer(fid,o);
  else if(o.t==="call-answer") await onCallAnswer(fid,o);
  else if(o.t==="call-ice"){ const c=conns.get(fid); if(call&&call.fid===fid&&c&&o.candidate&&JSON.stringify(o.candidate).length<4096) try{ await c.pc.addIceCandidate(o.candidate); }catch(e){} }
  else if(o.t==="call-reject"){ if(call&&call.fid===fid) endCallUI(o.reason==="busy"?"مشغول هسي":"اترفضت المكالمة",true); }
  else if(o.t==="call-end"){ if(call&&call.fid===fid) endCallUI("انتهت المكالمة",false,true); }
  else if(o.t==="react"){
    if(!validId(o.id)) return;
    const m=await dbGet("messages",o.id);
    const inConv=m&&(m.friendId===fid||(m.groupId&&groups.get(m.groupId)?.members.some(x=>x.id===fid)));
    if(m&&inConv){ m.reactions=m.reactions||{};
      const emoji=typeof o.emoji==="string"&&o.emoji.length<=16?o.emoji:null;
      if(emoji) m.reactions[fid]=emoji; else delete m.reactions[fid];
      await dbPut("messages",m); if(currentFriend===m.friendId) renderMsgs(); }
  }
}
const MSG_KINDS=new Set(["text","image","video","voice","audio","file","contact","call"]);
function cleanMsg(m){
  if(!m||!validId(m.id)||!MSG_KINDS.has(m.kind)) return null;
  if(m.groupId!==undefined&&m.groupId!==null&&!validId(m.groupId)) return null;
  if(m.senderId!==undefined&&m.senderId!==null&&!validId(m.senderId)) return null;
  const out={id:m.id,kind:m.kind,ts:cleanNum(m.ts)||Date.now(),
    text:cleanStr(m.text,20000),caption:m.caption?cleanStr(m.caption,2000):undefined,
    fileName:m.fileName?cleanStr(m.fileName,300):undefined,
    mime:typeof m.mime==="string"&&/^[\w.+-]+\/[\w.+-]+$/.test(m.mime)?m.mime:undefined,
    size:cleanNum(m.size,MAX_FILE),duration:cleanNum(m.duration,86400),
    senderId:m.senderId||undefined,senderName:m.senderName?cleanStr(m.senderName,200):undefined,
    groupId:m.groupId||undefined,forwarded:!!m.forwarded,edited:!!m.edited,sticker:!!m.sticker};
  if(Array.isArray(m.wave)) out.wave=m.wave.slice(0,64).map(h=>Math.min(1,Math.max(0,Number(h)||0)));
  if(m.contact&&typeof m.contact==="object")
    out.contact={name:cleanStr(m.contact.name,200),phone:cleanStr(m.contact.phone,50)};
  if(m.replyTo&&typeof m.replyTo==="object")
    out.replyTo={id:validId(m.replyTo.id)?m.replyTo.id:"",name:cleanStr(m.replyTo.name,200),text:cleanStr(m.replyTo.text,500)};
  if(m.group) out.group=m.group;
  return out;
}
function cleanStatus(st){
  if(!st||!validId(st.id)||!validId(st.ownerId)) return null;
  if(!["text","image","video","voice","file"].includes(st.kind)) return null;
  return {id:st.id,ownerId:st.ownerId,kind:st.kind,ts:cleanNum(st.ts)||Date.now(),
    expiresAt:cleanNum(st.expiresAt),text:cleanStr(st.text,2000),caption:st.caption?cleanStr(st.caption,2000):undefined,
    bg:typeof st.bg==="string"&&STATUS_BGS.includes(st.bg)?st.bg:STATUS_BGS[0],
    fileName:st.fileName?cleanStr(st.fileName,300):undefined,
    mime:typeof st.mime==="string"&&/^[\w.+-]+\/[\w.+-]+$/.test(st.mime)?st.mime:undefined,
    size:cleanNum(st.size,MAX_FILE),duration:cleanNum(st.duration,86400),
    wave:Array.isArray(st.wave)?st.wave.slice(0,64).map(h=>Math.min(1,Math.max(0,Number(h)||0))):undefined};
}
async function receiveMsg(fid,mRaw,partial=false){
  const m=cleanMsg(mRaw); if(!m) return false;
  if(friends.get(fid)?.blocked&&!m.groupId) return true; // محظور: بتترفض بصمت
  const existing=await dbGet("messages",m.id);
  if(existing&&!partial) return true;               // منع التكرار
  if(existing&&partial){
    // fstart ما بيكتب فوق رسالة محفوظة: بس استئناف لنفس الرسالة الواردة
    const sameConv=existing.friendId===(m.groupId||fid);
    const resumable=["receiving","deferred","cancelled"].includes(existing.status);
    if(!sameConv||!resumable||existing.from==="me") return false;
    if(m.groupId&&existing.senderId&&m.senderId&&existing.senderId!==m.senderId) return false;
  }
  if(m.groupId){
    if(m.senderId&&m.senderId!==fid) return false; // المرسل المعلن لازم يكون صاحب الاتصال ذاتو
    const g=await applyGroupSnapshot(m.group,fid)||groups.get(m.groupId);
    if(!groupEnforcement(g,m.senderId||fid)){
      // رسالة من غير مشرف والمجموعة مقفولة، أو من زول ما عضو: بتترفض وبتتعدّ
      if(g){ g.flagged=(g.flagged||0)+1; await saveGroup(g); }
      return false;
    }
    const msg={...m,friendId:m.groupId,from:m.senderId===me.id?"me":"them",status:partial?"receiving":"received"};
    await dbPut("messages",msg);
    const unread=currentFriend===m.groupId?0:(g.unread||0)+(partial?0:1);
    await saveGroup({...g,unread,lastTs:msg.ts,lastPreview:(m.senderName?m.senderName+": ":"")+previewOf(msg)});
    renderFriends(); if(currentFriend===m.groupId) renderMsgs();
    if(currentFriend!==m.groupId&&!partial&&!g.muted){ alertIncoming("مجموعة «"+g.name+"»",notifyBodyOf(msg),"رسالة في مجموعة «"+g.name+"»",(m.senderName?m.senderName+": ":"")+previewOf(msg)); }
    if(currentFriend===m.groupId&&!document.hidden) sendReadReceipts(m.groupId);
    return true;
  }
  const msg={...m,friendId:fid,from:"them",status:partial?"receiving":"received"};
  await dbPut("messages",msg);
  const f=friends.get(fid)||{id:fid,name:"صاحب",unread:0};
  const unread = currentFriend===fid?0:(f.unread||0)+(partial?0:1);
  await saveFriend({...f,unread,lastTs:msg.ts,lastPreview:previewOf(msg)});
  renderFriends(); if(currentFriend===fid) renderMsgs();
  if(currentFriend!==fid&&!partial&&!f.muted){ alertIncoming(dispName(f),notifyBodyOf(msg),"رسالة جديدة من "+dispName(f),previewOf(msg)); }
  if(currentFriend===fid&&!document.hidden) sendReadReceipts(fid);
  return true;
}
function previewOf(m){
  return m.kind==="call"?m.text : m.caption?previewOf({...m,caption:null})+" — "+m.caption : m.kind==="text"?m.text : m.kind==="image"?"صورة" : m.kind==="video"?"فيديو" :
    m.kind==="voice"?"رسالة صوتية":m.kind==="audio"?"صوت" : m.kind==="contact"?"جهة اتصال" : ""+(m.fileName||"ملف");
}
/* قطع الملفات: [1 بايت نوع][16 بايت معرّف][4 بايت رقم القطعة][البيانات] */
function uuidBytes(u){ return Uint8Array.from(u.replace(/-/g,"").match(/../g).map(h=>parseInt(h,16))); }
function bytesUuid(b){ const h=[...b].map(x=>x.toString(16).padStart(2,"0")).join(""); return `${h.slice(0,8)}-${h.slice(8,12)}-${h.slice(12,16)}-${h.slice(16,20)}-${h.slice(20)}`; }
function onChunk(fid,data){
  const buf=new Uint8Array(data);
  if(buf.length<21||buf.length>CHUNK+21) return; // قطعة أكبر من المتفق عليه بتترفض
  if(buf[0]===2){ // قطعة وسائط حالة
    const id=bytesUuid(buf.subarray(1,17));
    const inc=incomingStatus.get(id); if(!inc||inc.fid!==fid) return;
    if(inc.got+(buf.length-21)>(inc.meta.size||0)+CHUNK) return;
    const seq=new DataView(buf.buffer,buf.byteOffset).getUint32(17);
    if(seq!==(inc.expected||0)) return;
    inc.parts.push(buf.slice(21).buffer); spillParts(inc);
    inc.got+=buf.length-21; inc.expected=seq+1;
    if(inc.expected%64===0) persistStatusPartial(id);
    return;
  }
  if(buf[0]!==1) return;
  const id=bytesUuid(buf.subarray(1,17));
  const inc=incoming.get(id); if(!inc||inc.fid!==fid) return;
  if(inc.got+(buf.length-21)>(inc.meta.size||0)+CHUNK) return;
  const seq=new DataView(buf.buffer,buf.byteOffset).getUint32(17);
  if(seq<(inc.expected||0)) return;            // قطعة وصلت قبل كدا (استئناف)
  if(seq>(inc.expected||0)) return;            // فجوة: ما بنقبل برا الترتيب
  inc.parts.push(buf.slice(21).buffer); spillParts(inc);
  inc.got+=buf.length-21;
  inc.expected=seq+1;
  updateProgress(id,inc.got,inc.meta.size);
  if(inc.expected%64===0) persistPartials();
}
async function sendFile(fid,m,blob){
  const c=conns.get(fid); if(!c||c.dc.readyState!=="open") return;
  const state={cancelled:false}; sending.set(m.id,state);
  setSendState(m.id,"جارٍ الإرسال…");
  sendControl(fid,{t:"fstart",m:publicMsg(m)});
  const resumeFrom=await new Promise(res=>{
    resumeWaiters.set(m.id,{res,fid});
    setTimeout(()=>{ if(resumeWaiters.delete(m.id)) res(0); },2500);
  });
  if(resumeFrom<0){ sending.delete(m.id);
    setSendState(m.id,"صاحبك في وضع توفير البيانات — حيتنزّل لما يضغط تنزيل 📶"); return; }
  const startOff=Math.min(resumeFrom,blob.size);
  if(startOff>0) setSendState(m.id,"بنكمّل الإرسال من "+Math.round(startOff/blob.size*100)+"٪…");
  const idb=uuidBytes(m.id); let seq=Math.floor(startOff/CHUNK);
  for(let off=startOff;off<blob.size;off+=CHUNK){
    if(state.cancelled){ sendControl(fid,{t:"fcancel",id:m.id}); sending.delete(m.id); return; }
    while(c.dc.bufferedAmount>256*1024){ await new Promise(r=>setTimeout(r,30)); if(state.cancelled) break; }
    const slice=await blob.slice(off,off+CHUNK).arrayBuffer();
    const frame=new Uint8Array(21+slice.byteLength);
    frame[0]=1; frame.set(idb,1);
    new DataView(frame.buffer).setUint32(17,seq++);
    frame.set(new Uint8Array(slice),21);
    try{ c.dc.send(frame.buffer); }catch(e){ break; }
    updateProgress(m.id,Math.min(off+CHUNK,blob.size),blob.size);
  }
  sending.delete(m.id);
  if(!state.cancelled){ sendControl(fid,{t:"fend",id:m.id}); }
}
function setSendState(id,text){
  const el=document.querySelector(`[data-sendstate="${CSS.escape(id)}"]`);
  if(el) el.textContent=text;
}
function updateProgress(id,got,total){
  const el=document.querySelector(`[data-prog="${CSS.escape(id)}"]`);
  if(el){ el.style.display="block"; el.firstElementChild.style.width=(total?Math.round(got/total*100):100)+"%"; }
  const lbl=document.querySelector(`[data-proglbl="${CSS.escape(id)}"]`);
  if(lbl) lbl.textContent=fmtSize(got)+" / "+fmtSize(total);
  setSendState(id,"جارٍ الإرسال "+(total?Math.round(got/total*100):100)+"٪");
}


/* ============ المجموعات (mesh فوق الاتصالات الفردية) ============ */
const isGroup=id=>groups.has(id);
const amAdmin=g=>!!g.members.find(m=>m.id===me.id&&m.admin);
function groupSnapshot(g){ return {id:g.id,name:g.name,members:g.members,adminsOnly:!!g.adminsOnly,createdBy:g.createdBy,updatedAt:g.updatedAt}; }
async function applyGroupSnapshot(snapRaw,fromId){
  if(!snapRaw||!validId(snapRaw.id)||!Array.isArray(snapRaw.members)) return null;
  const snap={id:snapRaw.id,name:cleanStr(snapRaw.name,200)||"مجموعة",
    adminsOnly:!!snapRaw.adminsOnly,createdBy:validId(snapRaw.createdBy)?snapRaw.createdBy:"",
    updatedAt:cleanNum(snapRaw.updatedAt),
    members:snapRaw.members.filter(m=>m&&validId(m.id)).slice(0,500).map(m=>({
      id:m.id,name:cleanStr(m.name,200)||"عضو",admin:!!m.admin,
      ...(m.nick?{nick:cleanStr(m.nick,30)}:{}),nickTs:cleanNum(m.nickTs)}))};
  if(!snap.members.length) return null;
  const existing=groups.get(snap.id);
  if(existing&&existing.updatedAt>=snap.updatedAt) return existing;
  if(existing){ const senderMember=existing.members.find(m=>m.id===fromId);
    if(!senderMember||!senderMember.admin) return existing; }
  else if(snap.createdBy!==fromId&&!snap.members.some(m=>m.id===fromId&&m.admin)) return null;
  const iAmMember=snap.members.some(m=>m.id===me.id);
  if(!iAmMember){
    if(existing){ groups.delete(snap.id); await dbDel("groups",snap.id);
      toast(senderHidden()?"اتشلت من مجموعة":"اتشلت من مجموعة «"+snap.name+"»"); renderFriends();
      if(currentFriend===snap.id){ show("viewHome"); } }
    return null;
  }
  if(existing){
    // كنية كل عضو بيملكها هو بس: لقطة جاية من زول تاني ما بتغيّر كنيات الباقين،
    // وكنية المرسل نفسه بتتقبل لو أحدث من العندنا (وبكدا الإزالة بتتزامن كمان)
    snap={...snap,members:snap.members.map(m=>{
      const old=existing.members.find(x=>x.id===m.id);
      if(!old) return m;
      if(m.id===fromId&&(m.nickTs||0)>=(old.nickTs||0)) return m;
      const keep={...m}; if(old.nick) keep.nick=old.nick; else delete keep.nick; keep.nickTs=old.nickTs;
      return keep;
    })};
  }
  const g={...(existing||{unread:0,lastTs:0,lastPreview:"",flagged:0}),...snap};
  await saveGroup(g); renderFriends();
  if(currentFriend===g.id){ refreshConnUI(); renderMsgs(); }
  return g;
}
function broadcastGroup(g){
  for(const m of g.members) if(m.id!==me.id) signControl(m.id,{t:"gsync",groups:[groupSnapshot(g)]});
}
async function touchGroup(g){ g.updatedAt=Date.now(); await saveGroup(g); broadcastGroup(g); }
function syncGroupsWith(fid){
  const shared=[...groups.values()].filter(g=>g.members.some(m=>m.id===fid)&&g.members.some(m=>m.id===me.id));
  if(shared.length) signControl(fid,{t:"gsync",groups:shared.map(groupSnapshot)});
}
async function createGroup(name,memberIds){
  const members=[{id:me.id,name:me.name,admin:true},
    ...memberIds.map(id=>({id,name:friends.get(id)?.name||"صاحب",admin:false}))];
  const g={id:uuid(),name,members,adminsOnly:false,createdBy:me.id,updatedAt:Date.now(),unread:0,lastTs:Date.now(),lastPreview:"اتعملت المجموعة",flagged:0};
  await saveGroup(g); broadcastGroup(g); renderFriends();
  return g;
}
function groupEnforcement(g,senderId){
  // بيرجع true لو الرسالة مسموحة
  if(!g) return false;
  const member=g.members.find(m=>m.id===senderId);
  if(!member) return false;
  if(g.adminsOnly&&!member.admin) return false;
  return true;
}

/* ============ إنشاء الرسائل ============ */

/* ============ الشفت: جهة ذكاء اصطناعي داخل التطبيق ============ */
const AI_ID="alshafat-ai";
const AI_GROUP_ID="ai-council";
const AI_PROVIDERS=[
 {name:"الشفت",status:"متصل — بيرد وينفذ المهمات الكتابية"},
 {name:"Groq",status:"محتاج مفتاحك من console.groq.com يتحفظ بأمان في الخادم"},
 {name:"Claude",status:"محتاج مفتاح Anthropic من console.anthropic.com"},
 {name:"Gemini",status:"محتاج مفتاح Google AI Studio"},
 {name:"ChatGPT",status:"محتاج مفتاح OpenAI من platform.openai.com"},
 {name:"Antigravity",status:"بيئة تطوير، ما عندها واجهة محادثة للمجموعات"}];
async function ensureAiContact(){
  if(!friends.has(AI_GROUP_ID)){
    const g={id:AI_GROUP_ID,name:"مجلس الذكاء",bio:"الشفت + Claude + Gemini + ChatGPT + Groq + Antigravity",ai:true,aiGroup:true,lastTs:Date.now(),
      lastPreview:"اكتب المهمة، والشفت بيجمع أحسن نتيجة. الباقين بيتصلوا بمفاتيحك."};
    friends.set(AI_GROUP_ID,g); await saveFriend(g);
    await dbPut("messages",{id:uuid(),friendId:AI_GROUP_ID,from:AI_GROUP_ID,senderId:AI_GROUP_ID,senderName:"مجلس الذكاء",kind:"text",ts:Date.now(),reactions:{},
      text:"أهلاً بيك في مجلس الذكاء.\n\nالمتصل هسي فعلياً: الشفت بس، وبيرد وبينفذ المهمات الكتابية.\n\nعشان الباقين يشاركوا بجد، كل واحد محتاج مفتاح حسابك يتحفظ بأمان في الخادم، ما في التطبيق:\n1. Groq: console.groq.com\n2. Claude: console.anthropic.com\n3. Gemini: Google AI Studio\n4. ChatGPT: platform.openai.com\n5. Antigravity: بيئة تطوير، ما عندها واجهة محادثة للمجموعات.\n\nما حنعمل ردود وهمية بأسمائهم. اكتب مهمتك وهسي الشفت بيشتغل عليها."});
  }
  if(!friends.has(AI_ID)){
    const f={id:AI_ID,name:"الشفت",bio:"مساعدك الذكي — اسألني أو كلّفني بمهمة",ai:true,lastTs:Date.now(),lastPreview:"أهلاً بيك، أنا الشفت. اسألني أي شي."};
    friends.set(AI_ID,f); await saveFriend(f);
  }
}
async function aiReply(userText,chatId){ chatId=chatId||AI_ID;
  const typing={id:uuid(),friendId:chatId,from:chatId,senderId:chatId,senderName:chatId===AI_GROUP_ID?"الشفت (المجلس)":"الشفت",kind:"text",text:"الشفت بيكتب…",ts:Date.now(),reactions:{}};
  await dbPut("messages",typing); renderMsgs();
  try{
    const hist=(await dbByFriend(chatId)).filter(m=>m.kind==="text"&&m.id!==typing.id).slice(-10)
      .map(m=>({role:m.from==="me"?"user":"assistant",content:m.text}));
    const res=await fetch("https://gen.pollinations.ai/v1/chat/completions",{method:"POST",
      headers:{"content-type":"application/json"},
      body:JSON.stringify({model:"openai",messages:[
        {role:"system",content:"إنت الشفت، مساعد أحمد الذكي داخل تطبيق البيت الكبير السوداني. رد باللهجة السودانية ببساطة ووضوح وخطوات مرقمة قصيرة. نفّذ المهمات الكتابية: صياغة، تلخيص، خطط، أفكار، حسابات. لو المهمة محتاجة تنفيذ خارجي ما بتقدر عليه، قول بصراحة وادّي أقرب خطوة عملية."},
        ...hist]})});
    if(!res.ok) throw new Error("ai "+res.status);
    const data=await res.json();
    const reply=data.choices?.[0]?.message?.content?.trim();
    if(!reply) throw new Error("empty");
    typing.text=reply; typing.ts=Date.now();
    await dbPut("messages",typing);
    const f=friends.get(chatId); if(f) await saveFriend({...f,lastTs:typing.ts,lastPreview:reply.slice(0,80)});
  }catch(e){
    typing.text="ما قدرت أرد هسي — اتأكد من النت وجرّب تاني. رسالتك محفوظة هنا.";
    await dbPut("messages",typing);
  }
  renderMsgs(); renderFriends();
}
async function addMyMsg(fid,m){
  m.id=m.id||uuid(); m.friendId=fid; m.from="me"; m.ts=Date.now(); m.status="queued"; m.reactions={};
  if(replyingTo){ m.replyTo=replyingTo; }
  const g=groups.get(fid);
  if(g){
    if(g.adminsOnly&&!amAdmin(g)){ toast("المشرفون فقط يرسلون في هذه المجموعة."); return m; }
    m.groupId=g.id; m.senderId=me.id; m.senderName=me.name; m.group=groupSnapshot(g);
    m.pendingFor=g.members.filter(x=>x.id!==me.id).map(x=>x.id);
    await dbPut("messages",m);
    await saveGroup({...g,lastTs:m.ts,lastPreview:previewOf(m)});
    replyingTo=null; $("#replyBar").style.display="none";
    renderMsgs(); renderFriends();
    let anyOnline=false;
    for(const mid of m.pendingFor){
      if(!isOnline(mid)) continue;
      anyOnline=true;
      if(m.kind==="text"||m.kind==="contact") sendControl(mid,{t:"msg",m:publicMsg(m)});
      else { const b=await dbGet("blobs",m.blobId); if(b) sendFile(mid,m,b.blob); }
    }
    for(const mid of m.pendingFor) if(!isOnline(mid)) triggerPush(mid);
    if(!anyOnline&&m.pendingFor.length) toast("ما في عضو متصل هسي — الرسالة اتحفظت وحتترسل أول ما تتصلوا.");
    return m;
  }
  if(fid===AI_ID||fid===AI_GROUP_ID){ m.status="delivered"; m.read=true; }
  await dbPut("messages",m);
  const f=friends.get(fid); if(f) await saveFriend({...f,lastTs:m.ts,lastPreview:previewOf(m)});
  replyingTo=null; $("#replyBar").style.display="none";
  renderMsgs(); renderFriends();
  if(fid===AI_ID||fid===AI_GROUP_ID){ if(m.kind==="text") aiReply(m.text,fid); else toast("الشفت بيرد على النصوص هسي — اكتب ليهو مهمتك."); return m; }
  if(isOnline(fid)){
    if(m.kind==="text"||m.kind==="contact") sendControl(fid,{t:"msg",m:publicMsg(m)});
    else { const b=await dbGet("blobs",m.blobId); if(b) sendFile(fid,m,b.blob); }
  } else { triggerPush(fid); toast("ما متصل هسي، الرسالة حتترسل أول ما تتصلوا"); }
  return m;
}
async function sendText(){
  const inp=$("#msgInput"), text=inp.value.trim();
  if(!text||!currentFriend) return;
  inp.value=""; inp.style.height="auto"; updateComposerButtons();
  await addMyMsg(currentFriend,{kind:"text",text});
}
async function sendAttachment(file,kind,caption,extra){
  if(file.size>MAX_FILE){ toast("الملف أكبر من 200 ميغابايت — اختار ملف أصغر."); return; }
  if(prefs.dataSaver!==false&&kind==="image"&&file.size>300*1024){
    try{ const blob=await compressStatusImage(file,1280,0.72);
      if(blob&&blob.size<file.size){ toast("اتضغطت الصورة من "+fmtSize(file.size)+" لـ "+fmtSize(blob.size)+" ");
        file=new File([blob],file.name.replace(/\.[^.]+$/,"")+".jpg",{type:"image/jpeg"}); } }catch(e){}
  }
  if(prefs.dataSaver!==false&&kind==="video"&&file.size>10*1024*1024){
    if(!confirm("الفيديو حجمو "+fmtSize(file.size)+". ترسلو؟")) return;
  }
  const id=uuid();
  await dbPut("blobs",{id,blob:file});
  await addMyMsg(currentFriend,{id,kind,fileName:file.name,mime:file.type,size:file.size,blobId:id,caption:caption||undefined,...(extra||{})});
}


/* ============ التفضيلات والتخصيص ============ */
let prefs={theme:"light",accent:"#C5A46D",wallpaper:"none",fontSize:16,enterSend:true,readReceipts:true,lastSeen:true,wakeLock:false,appIcon:"quttiyaFlag",appIconCustom:null,uiFont:"plex",dataSaver:true,hideSenderInNotifications:true,chatLists:[]};
const ACCENTS=["#C5A46D","#075B50","#35B49A","#142D46","#D21034","#7FA8E0"];
const WALLPAPERS={
  none:"", night:"linear-gradient(180deg,#0b141d,#12202f)",
  sea:"linear-gradient(180deg,#06283d,#0a4d68)", forest:"linear-gradient(180deg,#0a2417,#14402a)",
  dots:"radial-gradient(rgba(255,255,255,.09) 1.5px,transparent 1.6px)"};

/* ============ أيقونة التطبيق (علم السودان + البيت) ============ */
const SD={red:"#D21034",white:"#FFFFFF",black:"#111111",green:"#007229",gold:"#C5A46D"};
/* علم السودان الصحيح: شرائط أفقية أحمر/أبيض/أسود من فوق لتحت،
   ومثلث أخضر عند السارية (الشمال) رأسه في مركز العلم بالضبط.
   كل نسخ الأيقونة بتستخدم الدالة دي بس، فما في رسم تقريبي للعلم. */
function sdFlag(x,y,w,h){
  const t=h/3;
  return `<rect x="${x}" y="${y}" width="${w}" height="${t}" fill="${SD.red}"/>`
    +`<rect x="${x}" y="${y+t}" width="${w}" height="${t}" fill="${SD.white}"/>`
    +`<rect x="${x}" y="${y+2*t}" width="${w}" height="${t}" fill="${SD.black}"/>`
    +`<path d="M${x} ${y} L${x+w/2} ${y+h/2} L${x} ${y+h} Z" fill="${SD.green}"/>`;
}
function iconWrap(inner){
  return `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="البيت الكبير">${inner}</svg>`;
}
/* العلامة الأساسية: القطية السودانية — سقف مخروطي فوق جسم دائري
   هو نفسه فقاعة المحادثة بذيلها، والعلم الصحيح مؤطر في جسمها.
   فكرة واحدة: بيت سوداني بيتكلم. */
function quttiyaIcon(bg,roof,body,frame,tail){
  return iconWrap(`<rect width="100" height="100" rx="22" fill="${bg}"/>`
    +(tail===false?"":`<path d="M30 70 L27 87 L50 74 Z" fill="${body}"/>`)
    +`<rect x="27" y="36" width="46" height="41" rx="13" fill="${body}"/>`
    +`<path d="M50 8 Q84 32 88 40 H12 Q16 32 50 8 Z" fill="${roof}"/>`
    +`<rect x="33" y="45" width="34" height="26" fill="${frame}"/>`
    +sdFlag(35.5,47.5,29,21));
}

/* ===== تنوّع الأيقونات: أعلام عربية صحيحة + دروع كروية عامة + فقاعات =====
   الأعلام مرسومة بنسبها وألوانها الصحيحة؛ العلم الصعب شعاره (مصر/السعودية/العراق/عُمان)
   ما دخلناهو بدل رسم تقريبي. الدروع كروية عامة بألوان محبوبة، بدون شعارات أندية. */
function flagIcon(u,inner){
  return iconWrap(`<defs><clipPath id="fc${u}"><rect width="100" height="100" rx="22"/></clipPath></defs><g clip-path="url(#fc${u})">${inner}</g><rect x="1" y="1" width="98" height="98" rx="21" fill="none" stroke="rgba(20,45,70,.28)" stroke-width="2"/>`);
}
const hStripes=(...cols)=>cols.map((c,i)=>`<rect y="${(100*i/cols.length).toFixed(2)}" width="100" height="${(100/cols.length+0.6).toFixed(2)}" fill="${c}"/>`).join("");
const star=(cx,cy,r,fill,points=5)=>{let d="";for(let i=0;i<points*2;i++){const a=-Math.PI/2+i*Math.PI/points,rr=i%2?r*0.45:r;d+=(i?"L":"M")+(cx+rr*Math.cos(a)).toFixed(1)+" "+(cy+rr*Math.sin(a)).toFixed(1);}return `<path d="${d}Z" fill="${fill}"/>`;};
const crescent=(cx,cy,r,fill)=>`<path fill-rule="evenodd" fill="${fill}" d="M${cx-r} ${cy} a${r} ${r} 0 1 0 ${2*r} 0 a${r} ${r} 0 1 0 ${-2*r} 0 M${cx+r*0.38-r*0.82} ${cy} a${r*0.82} ${r*0.82} 0 1 0 ${1.64*r} 0 a${r*0.82} ${r*0.82} 0 1 0 ${-1.64*r} 0"/>`;
const serrated=(x0,points,depth)=>{let d=`M${x0} 0`;const step=100/points;for(let i=0;i<points;i++){d+=` L${x0+depth} ${(step*(i+0.5)).toFixed(1)} L${x0} ${(step*(i+1)).toFixed(1)}`;}return d;};
function footballIcon(bg,stripe,accent){
  return iconWrap(`<rect width="100" height="100" rx="22" fill="${bg}"/>`
   +`<path d="M50 12 L80 20 V48 Q80 74 50 88 Q20 74 20 48 V20 Z" fill="#FFFFFF"/>`
   +`<path d="M50 12 L80 20 V48 Q80 74 50 88 Q20 74 20 48 V20 Z" fill="none" stroke="${accent}" stroke-width="3"/>`
   +`<path d="M35 17 V72 Q42 79 50 84 V12 Z" fill="${stripe}"/><path d="M65 17 V72 Q58 79 50 84 V12 Z" fill="${stripe}" opacity=".55"/>`
   +`<circle cx="50" cy="46" r="14" fill="#FFFFFF" stroke="#142D46" stroke-width="2.5"/>`
   +`<path d="M50 38 L57 43 L54.5 51 H45.5 L43 43 Z" fill="#142D46"/>`
   +`<path d="M50 38 V32 M57 43 L63 40 M54.5 51 L58 57 M45.5 51 L42 57 M43 43 L37 40" stroke="#142D46" stroke-width="2"/>`);
}
function bubbleIcon(bg,bubble,glyph){
  const inner=glyph==="phone"
    ?`<path d="M38 34 q-3 14 8 24 q10 10 22 8 l3-8 -10-5 -4 4 q-8-4-11-11 l4-4 -5-10 Z" fill="${bg}"/>`
    :glyph==="dots"?`<circle cx="38" cy="50" r="5" fill="${bg}"/><circle cx="52" cy="50" r="5" fill="${bg}"/><circle cx="66" cy="50" r="5" fill="${bg}"/>`
    :`<path d="M36 40 h32 M36 52 h22" stroke="${bg}" stroke-width="6" stroke-linecap="round"/>`;
  return iconWrap(`<rect width="100" height="100" rx="22" fill="${bg}"/>`
   +`<path d="M28 72 L24 88 L46 76 Z" fill="${bubble}"/><circle cx="52" cy="48" r="30" fill="${bubble}"/>`+inner);
}
const APP_ICONS={
  quttiyaFlag:{cat:"home",label:"قطية العلم",svg:u=>quttiyaIcon("#075B50","#C5A46D","#FFFFFF","#075B50")},
  quttiyaShadow:{cat:"home",label:"قطية الظل",svg:u=>quttiyaIcon("#075B50","#F1EEE6","#F1EEE6","#075B50",false)},
  quttiyaNight:{cat:"home",label:"قطية الليل",svg:u=>quttiyaIcon("#142D46","#F1EEE6","#0E7A68","#142D46")},
  quttiyaIvory:{cat:"home",label:"العاجية",svg:u=>quttiyaIcon("#F1EEE6","#C5A46D","#075B50","#F1EEE6")},
  quttiyaLight:{cat:"home",label:"الزمردية الفاتحة",svg:u=>quttiyaIcon("#0E7A68","#C5A46D","#FFFFFF","#0E7A68")},
  quttiyaDark:{cat:"home",label:"الداكنة",svg:u=>quttiyaIcon("#0B1F1A","#C5A46D","#FFFFFF","#0B1F1A")},
  quttiyaGold:{cat:"home",label:"الذهبية",svg:u=>quttiyaIcon("#C5A46D","#142D46","#FFFFFF","#142D46")},
  quttiyaPetroleum:{cat:"home",label:"البترولية",svg:u=>quttiyaIcon("#142D46","#C5A46D","#FFFFFF","#142D46")},
  flagSudan:{cat:"flags",label:"السودان",svg:u=>flagIcon(u,sdFlag(0,0,100,100))},
  flagPalestine:{cat:"flags",label:"فلسطين",svg:u=>flagIcon(u,hStripes("#000000","#FFFFFF","#007A3D")+`<path d="M0 0 L42 50 L0 100 Z" fill="#EE1C25"/>`)},
  flagJordan:{cat:"flags",label:"الأردن",svg:u=>flagIcon(u,hStripes("#000000","#FFFFFF","#007A3D")+`<path d="M0 0 L42 50 L0 100 Z" fill="#CE1126"/>`+star(15,50,6,"#FFFFFF",7))},
  flagUAE:{cat:"flags",label:"الإمارات",svg:u=>flagIcon(u,hStripes("#00732F","#FFFFFF","#000000")+`<rect width="30" height="100" fill="#FF0000"/>`)},
  flagKuwait:{cat:"flags",label:"الكويت",svg:u=>flagIcon(u,hStripes("#007A3D","#FFFFFF","#CE1126")+`<path d="M0 0 H34 L22 33.3 V66.7 L34 100 H0 Z" fill="#000000"/>`)},
  flagQatar:{cat:"flags",label:"قطر",svg:u=>flagIcon(u,`<rect width="100" height="100" fill="#8A1538"/><path d="${serrated(38,9,9)} L0 100 L0 0 Z" fill="#FFFFFF"/>`)},
  flagBahrain:{cat:"flags",label:"البحرين",svg:u=>flagIcon(u,`<rect width="100" height="100" fill="#CE1126"/><path d="${serrated(36,5,10)} L0 100 L0 0 Z" fill="#FFFFFF"/>`)},
  flagYemen:{cat:"flags",label:"اليمن",svg:u=>flagIcon(u,hStripes("#CE1126","#FFFFFF","#000000"))},
  flagLibya:{cat:"flags",label:"ليبيا",svg:u=>flagIcon(u,`<rect width="100" height="25" fill="#E70013"/><rect y="25" width="100" height="50" fill="#000000"/><rect y="75" width="100" height="25" fill="#239E46"/>`+crescent(47,50,11,"#FFFFFF","#000000")+star(58,50,6,"#FFFFFF"))},
  flagMorocco:{cat:"flags",label:"المغرب",svg:u=>flagIcon(u,`<rect width="100" height="100" fill="#C1272D"/><path d="M50 32 L55.5 46 L70 46 L58.5 54.5 L63 68 L50 59.5 L37 68 L41.5 54.5 L30 46 L44.5 46 Z" fill="none" stroke="#006233" stroke-width="3" stroke-linejoin="round"/>`)},
  flagAlgeria:{cat:"flags",label:"الجزائر",svg:u=>flagIcon(u,`<rect width="50" height="100" fill="#006233"/><rect x="50" width="50" height="100" fill="#FFFFFF"/>`+crescent(50,50,17,"#D21034","#FFFFFF")+star(54,50,8,"#D21034"))},
  flagTunisia:{cat:"flags",label:"تونس",svg:u=>flagIcon(u,`<rect width="100" height="100" fill="#E70013"/><circle cx="50" cy="50" r="24" fill="#FFFFFF"/>`+crescent(50,50,17,"#E70013","#FFFFFF")+star(55,50,8,"#E70013"))},
  flagLebanon:{cat:"flags",label:"لبنان",svg:u=>flagIcon(u,`<rect width="100" height="25" fill="#ED1C24"/><rect y="25" width="100" height="50" fill="#FFFFFF"/><rect y="75" width="100" height="25" fill="#ED1C24"/><path d="M50 34 L58 44 H53 L62 54 H55 L64 64 H36 L45 54 H38 L47 44 H42 Z M47 64 h6 v6 h-6 Z" fill="#00A651"/>`)},
  flagMauritania:{cat:"flags",label:"موريتانيا",svg:u=>flagIcon(u,`<rect width="100" height="100" fill="#006233"/><rect width="100" height="16" fill="#D21034"/><rect y="84" width="100" height="16" fill="#D21034"/>`+`<g transform="rotate(-90 50 54)">${crescent(50,54,15,"#FFC400")}</g>`+star(50,40,7,"#FFC400"))},
  flagSomalia:{cat:"flags",label:"الصومال",svg:u=>flagIcon(u,`<rect width="100" height="100" fill="#4189DD"/>`+star(50,50,20,"#FFFFFF"))},
  ballRed:{cat:"ball",label:"درع أحمر",svg:u=>footballIcon("#B91C1C","#DC2626","#F5C518")},
  ballBlue:{cat:"ball",label:"درع أزرق",svg:u=>footballIcon("#1E3A8A","#2563EB","#F5C518")},
  ballWhite:{cat:"ball",label:"درع أبيض",svg:u=>footballIcon("#142D46","#F1EEE6","#C5A46D")},
  ballGreen:{cat:"ball",label:"درع أخضر",svg:u=>footballIcon("#065F46","#10B981","#F5C518")},
  ballBlackWhite:{cat:"ball",label:"درع أسود وأبيض",svg:u=>footballIcon("#111827","#111827","#FFFFFF")},
  ballSky:{cat:"ball",label:"درع سماوي",svg:u=>footballIcon("#0369A1","#38BDF8","#FFFFFF")},
  bubbleGreen:{cat:"bubble",label:"فقاعة خضراء",svg:u=>bubbleIcon("#128C4B","#FFFFFF","phone")},
  bubbleEmerald:{cat:"bubble",label:"فقاعة زمردية",svg:u=>bubbleIcon("#075B50","#FFFFFF","dots")},
  bubbleBlue:{cat:"bubble",label:"فقاعة زرقاء",svg:u=>bubbleIcon("#1D6FD1","#FFFFFF","lines")},
  bubbleGold:{cat:"bubble",label:"فقاعة ذهبية",svg:u=>bubbleIcon("#C5A46D","#142D46","dots")},
  bubbleDark:{cat:"bubble",label:"فقاعة داكنة",svg:u=>bubbleIcon("#142D46","#2FBF71","phone")}
};
let iconUid=0;
function appIconHTML(variant,custom){
  const safeCustom=variant==="custom"?safeImgSrc(custom):null;
  if(safeCustom) return `<img src="${safeCustom}" alt="أيقونة التطبيق">`;
  const ic=APP_ICONS[variant]||APP_ICONS.quttiyaFlag;
  return ic.svg("i"+(++iconUid));
}
function applyAppIcon(variantOverride){
  const variant=variantOverride||prefs.appIcon||"quttiyaFlag";
  const custom=variantOverride?null:prefs.appIconCustom;
  document.querySelectorAll(".appIconSlot").forEach(el=>{ el.innerHTML=appIconHTML(variant,custom); });
  const fav=document.getElementById("appFavicon");
  if(fav){
    const safeCustom=variant==="custom"?safeImgSrc(custom):null;
    if(safeCustom) fav.href=safeCustom;
    else { const ic=APP_ICONS[variant]||APP_ICONS.quttiyaFlag; fav.href="data:image/svg+xml,"+encodeURIComponent(ic.svg("fav")); }
  }
}
async function applyPreUnlockIcon(){
  try{
    const rec=await rawGet("meta","appIconVariant");
    const v=rec&&rec.v;
    // الصورة الخاصة مشفرة مع الرقم، فقبل الفتح بنعرض الافتراضية
    applyAppIcon(v&&v!=="custom"&&APP_ICONS[v]?v:"quttiyaFlag");
  }catch(e){ applyAppIcon("quttiyaFlag"); }
}
async function loadPrefs(){
  const rec=await dbGet("meta","prefs");
  if(rec&&rec.v) prefs={...prefs,...rec.v};
  if(prefs.identityV!==4){ if(["#2aabee","#2FBF71","#7FA8E0"].includes(prefs.accent)) prefs.accent="#C5A46D"; prefs.theme="light"; prefs.identityV=4; }
  if(prefs.iconV!==7){ const OLD={proBubble:"quttiyaFlag",proFlag:"quttiyaFlag",proLine:"quttiyaFlag",flagHouse:"quttiyaFlag",flagWave:"quttiyaNight",flagCircle:"quttiyaIvory",triangleHouse:"quttiyaDark",classic:"quttiyaGold",houseFlag:"quttiyaFlag",houseBubble:"quttiyaFlag",houseWindow:"quttiyaNight",houseIvory:"quttiyaIvory",houseWhite:"quttiyaLight",houseDark:"quttiyaDark",houseGold:"quttiyaGold",flagFull:"quttiyaPetroleum"}; if(OLD[prefs.appIcon]) prefs.appIcon=OLD[prefs.appIcon]; if(!prefs.appIcon||(!APP_ICONS[prefs.appIcon]&&prefs.appIcon!=="custom")) prefs.appIcon="quttiyaFlag"; prefs.iconV=7; }
  applyPrefs();
  return prefs;
}
async function savePrefs(){ await dbPut("meta",{k:"prefs",v:prefs}); try{ await rawPut("meta",{k:"appIconVariant",v:prefs.appIcon||"quttiyaFlag"}); }catch(e){} applyPrefs(); }

/* سمات + إعدادات لكل محادثة */
const CHAT_TONES={default:[880,660],soft:[520,390],bright:[1180,880,1180],deep:[330,247],none:[]};
function chatPref(fid){ return (prefs.chatPrefs&&prefs.chatPrefs[fid])||{}; }
async function setChatPref(fid,patch){
  prefs.chatPrefs=prefs.chatPrefs||{};
  prefs.chatPrefs[fid]={...chatPref(fid),...patch};
  await savePrefs(); applyChatTheme(fid);
}
function applyChatTheme(fid){
  const cp=chatPref(fid||currentFriend);
  const box=$("#chatMsgs");
  if(box){ const wp=cp.wallpaper||prefs.wallpaper;
    const bg=(wp==="custom"&&(cp.wallpaperCustom||prefs.wallpaperCustom))?"url(\""+(cp.wallpaperCustom||prefs.wallpaperCustom)+"\") center/cover":(WALLPAPERS[wp]||"");
    box.style.setProperty("background",bg,"important");
    box.style.setProperty("background-size",wp==="dots"?"22px 22px":"cover","important"); }
  const acc=cp.accent||prefs.accent;
  document.documentElement.style.setProperty("--accent",acc);
  document.documentElement.style.setProperty("--accent2",acc);
}
function playTone(tone){
  const notes=CHAT_TONES[tone||"default"]||[];
  if(!notes.length) return;
  try{
    const ctx=new (window.AudioContext||window.webkitAudioContext)();
    notes.forEach((freq,i)=>{
      const o=ctx.createOscillator(),g=ctx.createGain();
      o.frequency.value=freq;o.type="sine";
      g.gain.setValueAtTime(.12,ctx.currentTime+i*.16);
      g.gain.exponentialRampToValueAtTime(.001,ctx.currentTime+i*.16+.15);
      o.connect(g);g.connect(ctx.destination);
      o.start(ctx.currentTime+i*.16);o.stop(ctx.currentTime+i*.16+.16);
    });
  }catch(e){}
}
function renderChatThemeCard(fid){
  let card=$("#csThemeCard");
  if(!card){
    card=document.createElement("div");card.className="card";card.id="csThemeCard";
    const main=document.querySelector("#viewChatSettings main");
    main.insertBefore(card,main.children[2]||null);
  }
  const cp=chatPref(fid);
  const wpNow=cp.wallpaper||prefs.wallpaper, wpCustomNow=cp.wallpaperCustom||prefs.wallpaperCustom;
  card.innerHTML="<b style=\"font-size:18px\">تخصيص خلفية المحادثة</b>"+
    '<div class="muted small">خلفية خاصة بالمحادثة دي، أو طبّقها على كل محادثاتك.</div>'+
    '<div class="wpPreview" style="background:'+wallpaperCss(wpNow,wpCustomNow).replace(/"/g,"&quot;")+';background-size:'+(wpNow==="dots"?"22px 22px":"cover")+'"><div class="wpBubble wpIn">أهلاً بيك</div><div class="wpBubble wpOut">دي خلفية محادثتنا</div></div>'+
    '<div class="wpActions"><button id="csWpOwn" class="primary">صورة من المعرض</button><button id="csWpAll">تطبيق على كل المحادثات</button></div><div style="height:10px"></div>'+
    '<b>مظهر المحادثة دي</b><div class="muted small">لون ونغمة خاصة بالمحادثة دي بس.</div><div style="height:8px"></div>'+
    '<b class="small">خلفيات جاهزة</b><div class="segRow" id="csWp">'+
    [["","الافتراضية"],["none","بدون"],["night","ليلي"],["sea","بحري"],["forest","أخضر"],["dots","نقط"]]
      .map(([v,l])=>'<button data-cswp="'+v+'" class="'+((cp.wallpaper||"")===v?"on":"")+'">'+l+"</button>").join("")+"</div>"+
    '<b class="small">لون المحادثة</b><div class="accentSwatches" id="csAccent"></div>'+
    '<b class="small">نغمة الإشعار</b><div class="segRow" id="csTone">'+
    [["default","عادية"],["soft","هادية"],["bright","واضحة"],["deep","عميقة"],["none","بدون صوت"]]
      .map(([v,l])=>'<button data-cstone="'+v+'" class="'+((cp.tone||"default")===v?"on":"")+'">'+l+"</button>").join("")+"</div>";
  card.querySelector("#csWpOwn").onclick=()=>pickOwnWallpaper(fid);
  card.querySelector("#csWpAll").onclick=async()=>{ prefs.wallpaper=cp.wallpaper||prefs.wallpaper; if(cp.wallpaperCustom)prefs.wallpaperCustom=cp.wallpaperCustom; await savePrefs(); renderPrefsUI(); toast("اتطبّقت الخلفية على كل المحادثات "); };
  card.querySelectorAll("[data-cswp]").forEach(b=>b.onclick=async()=>{ await setChatPref(fid,{wallpaper:b.dataset.cswp||undefined,wallpaperCustom:undefined}); renderChatThemeCard(fid); });
  const acc=card.querySelector("#csAccent");
  for(const c of ACCENTS){
    const b=document.createElement("button");b.style.background=c;b.className=c===(cp.accent||prefs.accent)?"on":"";
    b.onclick=async()=>{ await setChatPref(fid,{accent:c}); renderChatThemeCard(fid); };
    acc.appendChild(b);
  }
  card.querySelectorAll("[data-cstone]").forEach(b=>b.onclick=async()=>{ await setChatPref(fid,{tone:b.dataset.cstone}); playTone(b.dataset.cstone); renderChatThemeCard(fid); });
}

function applyPrefs(){
  notifyHideSender=prefs.hideSenderInNotifications!==false;
  const light=["light","emerald","gold","ivory"].includes(prefs.theme)||(prefs.theme==="auto"&&window.matchMedia&&matchMedia("(prefers-color-scheme: light)").matches);
  document.body.classList.toggle("light",!!light);
  for(const t of ["emerald","petroleum","gold","ivory"]) document.body.classList.toggle("theme-"+t,prefs.theme===t);
  document.body.classList.toggle("font-cairo",prefs.uiFont==="cairo");
  applyDownloadedFonts();
  document.documentElement.style.setProperty("--accent",prefs.accent);
  document.documentElement.style.setProperty("--accent2",prefs.accent);
  document.documentElement.style.setProperty("--msgFont",(prefs.fontSize||16)+"px");
  applyChatTheme(currentFriend);
  applyAppIcon();
}


let pendingWallpaper=null;
function wallpaperCss(wp,custom){
  if(wp==="custom"&&custom) return 'url("'+custom+'") center/cover';
  return WALLPAPERS[wp]||"linear-gradient(160deg,#075B50,#142D46)";
}
function renderWallpaperCustomizer(){
  const prev=$("#wpPreview"); if(!prev) return;
  const wp=pendingWallpaper?pendingWallpaper.wallpaper:prefs.wallpaper;
  const custom=pendingWallpaper?pendingWallpaper.custom:prefs.wallpaperCustom;
  prev.style.background=wallpaperCss(wp,custom);
  prev.style.backgroundSize=wp==="dots"?"22px 22px":"cover";
  const st=$("#wpCustomState");
  if(st) st.textContent=pendingWallpaper?"دي معاينة بس — اضغط «تطبيق على كل المحادثات» عشان تثبت.":(prefs.wallpaper==="custom"?"خلفية صورتك مطبقة على كل المحادثات.":"اختار صورة أو خلفية جاهزة.");
}
async function imageFileToWallpaper(file){
  const bmp=await createImageBitmap(file);
  const scale=Math.min(1,1080/Math.max(bmp.width,bmp.height));
  const c=document.createElement("canvas");
  c.width=Math.max(1,Math.round(bmp.width*scale)); c.height=Math.max(1,Math.round(bmp.height*scale));
  c.getContext("2d").drawImage(bmp,0,0,c.width,c.height);
  return c.toDataURL("image/jpeg",.82);
}
async function pickOwnWallpaper(fid){
  const input=document.createElement("input"); input.type="file"; input.accept="image/*"; input.style.display="none";
  document.body.appendChild(input); markSystemDialog(180000);
  input.onchange=async()=>{
    const file=input.files&&input.files[0]; input.remove(); clearSystemDialogSoon();
    if(!file) return;
    try{
      const data=await imageFileToWallpaper(file);
      if(fid){ await setChatPref(fid,{wallpaper:"custom",wallpaperCustom:data}); renderChatThemeCard(fid); toast("اتطبّقت الخلفية على المحادثة دي "); }
      else { pendingWallpaper={wallpaper:"custom",custom:data}; renderWallpaperCustomizer(); toast("شوف المعاينة، وبعدها طبّقها على كل المحادثات."); }
    }catch(e){ toast("الصورة دي ما اتقرت — جرّب صورة تانية."); }
  };
  input.click();
}
/* معرض خلفيات + حزم قابلة للتنزيل (بتتحفظ في الجهاز وتشتغل بدون نت) */
async function downloadWallpaperPack(){
  const btn=$("#wpDownloadBtn");
  if(btn){ btn.disabled=true; btn.textContent="بينزّل الحزمة…"; }
  let errEl=$("#wpDownloadError"); if(errEl) errEl.remove();
  try{
    const res=await fetch("https://albaytalkabir.github.io/wallpapers/pack.json",{cache:"no-store"});
    if(!res.ok) throw new Error("pack");
    const pack=await res.json();
    const cached=[];
    for(const w of pack.wallpapers||[]){
      const r=await fetch(w.url); if(!r.ok) continue;
      const svg=await r.text();
      cached.push({id:w.id,label:w.label,data:"data:image/svg+xml;charset=utf-8,"+encodeURIComponent(svg)});
    }
    prefs.wallpaperPack=cached; prefs.themePack=pack.themes||[];
    await savePrefs(); renderWallpaperGallery();
    toast("اتنزّلت حزمة الخلفيات والسمات بتشتغل هسي بدون نت.");
  }catch(e){
    renderWallpaperGallery();
    const b2=$("#wpDownloadBtn");
    if(b2){ b2.textContent="إعادة محاولة التنزيل";
      const d=document.createElement("div"); d.id="wpDownloadError"; d.className="muted small";
      d.textContent="التنزيل ما تم — اتأكد من النت واضغط إعادة المحاولة.";
      b2.before(d); }
    toast("تنزيل الحزمة ما تم — جرّب تاني.");
  }
}
function renderWallpaperGallery(){
  let box=$("#wpGallery");
  if(!box){
    const anchor=$("#prefWallpaper"); if(!anchor) return;
    box=document.createElement("div"); box.id="wpGallery";
    anchor.after(box);
  }
  const pack=prefs.wallpaperPack||[];
  box.innerHTML='<div style="height:8px"></div><b>معرض الخلفيات</b>'+
    (pack.length
      ? '<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:8px 0">'+
        pack.map(w=>'<button data-wpdl="'+w.id+'" style="padding:0;border-radius:14px;overflow:hidden;border:3px solid '+(prefs.wallpaperCustom===w.data?"#075B50":"transparent")+'"><img src="'+w.data+'" style="width:100%;height:86px;object-fit:cover;display:block"><span class="small">'+esc(w.label)+"</span></button>").join("")+"</div>"
      : '<div class="muted small">لسه ما نزّلت حزمة خلفيات.</div>')+
    '<button id="wpDownloadBtn" style="width:100%">تنزيل حزمة خلفيات وسمات من الإنترنت</button>'+
    ((prefs.themePack||[]).length
      ? '<div style="height:8px"></div><b>سمات منزّلة</b><div class="segRow" id="themePackRow">'+
        prefs.themePack.map(t=>'<button data-theme-pack="'+t.id+'">'+esc(t.label)+"</button>").join("")+"</div>"
      : "");
  box.querySelector("#wpDownloadBtn").onclick=downloadWallpaperPack;
  box.querySelectorAll("[data-wpdl]").forEach(b=>b.onclick=async()=>{
    const w=(prefs.wallpaperPack||[]).find(x=>x.id===b.dataset.wpdl); if(!w) return;
    pendingWallpaper={wallpaper:"custom",custom:w.data}; renderWallpaperCustomizer();
    document.querySelector("#wallpaperCustomCard")?.scrollIntoView({behavior:"smooth",block:"start"});
    toast("شوف المعاينة فوق، وبعدها طبّقها على كل المحادثات.");
  });
  box.querySelectorAll("[data-theme-pack]").forEach(b=>b.onclick=async()=>{
    const t=(prefs.themePack||[]).find(x=>x.id===b.dataset.themePack); if(!t) return;
    prefs.theme=t.theme; prefs.accent=t.accent;
    await savePrefs(); renderPrefsUI(); toast("اتطبّقت السمة ");
  });
}

/* خطوط عربية حرة قابلة للتنزيل، بتتحفظ في الجهاز وتشتغل بدون نت */
async function applyDownloadedFonts(){
  for(const f of prefs.fontPack||[]){
    try{ const face=new FontFace(f.family,"url(data:font/ttf;base64,"+f.b64+")"); await face.load(); document.fonts.add(face); }catch(e){}
  }
  let st=document.querySelector("#dlFontStyle");
  if(!st){ st=document.createElement("style"); st.id="dlFontStyle"; document.head.appendChild(st); }
  const fam=(prefs.fontPack||[]).find(f=>f.id===prefs.uiFont);
  st.textContent=fam?("body,body button,body input,body textarea,body select{font-family:'"+fam.family+"','IBM Plex Sans Arabic',sans-serif}"): "";
}
async function downloadFontPack(){
  const btn=$("#fontDownloadBtn"); if(btn){btn.disabled=true;btn.textContent="بينزّل الخطوط…";}
  try{
    const res=await fetch("https://albaytalkabir.github.io/fonts/pack.json",{cache:"no-store"});
    if(!res.ok) throw new Error("pack");
    const pack=await res.json(); const cached=[];
    for(const f of pack.fonts||[]){
      const file=(f.files||[])[0]; if(!file) continue;
      const r=await fetch(file.url); if(!r.ok) continue;
      cached.push({id:f.id,family:f.family,label:f.label,b64:(await r.text()).trim()});
    }
    if(!cached.length) throw new Error("empty");
    prefs.fontPack=cached; await savePrefs(); await applyDownloadedFonts(); renderFontPack();
    toast("اتنزّلت الخطوط — اختار خطك، وبيشتغل بدون نت.");
  }catch(e){
    renderFontPack();
    const b2=$("#fontDownloadBtn");
    if(b2){ b2.textContent="إعادة محاولة تنزيل الخطوط";
      const d=document.createElement("div"); d.className="muted small";
      d.textContent="تنزيل الخطوط ما تم — اتأكد من النت واضغط إعادة المحاولة."; b2.before(d); }
  }
}
function renderFontPack(){
  const box=$("#fontPackBox"); if(!box) return;
  const pack=prefs.fontPack||[];
  box.innerHTML=(pack.length?'<div class="segRow" style="margin:8px 0">'+pack.map(f=>'<button data-dlfont="'+f.id+'" class="'+(prefs.uiFont===f.id?"on":"")+'" style="font-family:\''+f.family+'\'">'+esc(f.label)+"</button>").join("")+"</div>":"")
    +'<button id="fontDownloadBtn" style="width:100%">تنزيل خطوط عربية من الإنترنت</button>'
    +'<p class="muted small">خطوط حرة: تجوال، المراعي، أميري، روبيك. بتتحفظ في جهازك وتشتغل بدون نت.</p>';
  box.querySelector("#fontDownloadBtn").onclick=downloadFontPack;
  box.querySelectorAll("[data-dlfont]").forEach(b=>b.onclick=async()=>{
    prefs.uiFont=b.dataset.dlfont; await savePrefs(); applyPrefs(); renderPrefsUI();
    toast("اتطبّق الخط");
  });
}
function renderPrefsUI(){
  document.querySelectorAll("#prefTheme button").forEach(b=>b.classList.toggle("on",b.dataset.theme===prefs.theme));
  renderWallpaperGallery(); renderWallpaperCustomizer(); renderFontPack(); document.querySelectorAll("#prefWallpaper button").forEach(b=>b.classList.toggle("on",b.dataset.wp===prefs.wallpaper));
  document.querySelectorAll("#prefAudience button").forEach(b=>b.classList.toggle("on",b.dataset.aud===stAudience.mode));
  const acc=$("#prefAccent"); acc.innerHTML="";
  for(const c of ACCENTS){
    const b=document.createElement("button"); b.style.background=c; b.className=c===prefs.accent?"on":"";
    b.title=c;
    b.onclick=async()=>{ prefs.accent=c; await savePrefs(); renderPrefsUI(); toast("اتغيّر لون التمييز"); };
    acc.appendChild(b);
  }
  const ig=$("#prefAppIcon");
  if(ig){
    ig.innerHTML="";
    const SECS=[["home","البيت الكبير"],["flags","أعلام عربية"],["ball","كورة"],["bubble","فقاعات محادثة"]];
    for(const [cat,title] of SECS){
      const h=document.createElement("div"); h.className="iconSec"; h.style.gridColumn="1/-1"; h.textContent=title; ig.appendChild(h);
      for(const [key,ic] of Object.entries(APP_ICONS).filter(([,v])=>(v.cat||"home")===cat)){
        const b=document.createElement("button");
        b.className=(prefs.appIcon===key)?"on":""; b.dataset.iconKey=key;
        b.innerHTML=`<span class="icPrev">${ic.svg("p"+key)}</span><span>${ic.label}</span>`;
        b.onclick=async()=>{ prefs.appIcon=key; await savePrefs(); renderPrefsUI(); if(window.AndroidIcon){ try{window.AndroidIcon.setIcon(key); toast("اتغيّرت أيقونة التطبيق على الشاشة الرئيسية.");}catch(e){} } };
        ig.appendChild(b);
      }
    }
    if(prefs.appIconCustom){
      const h=document.createElement("div"); h.className="iconSec"; h.style.gridColumn="1/-1"; h.textContent="صورتي"; ig.appendChild(h);
      const b=document.createElement("button");
      b.className=(prefs.appIcon==="custom")?"on":"";
      b.innerHTML=`<span class="icPrev"><img src="${safeImgSrc(prefs.appIconCustom)||""}" alt="أيقونتي"></span><span>صورتي</span>`;
      b.onclick=async()=>{ prefs.appIcon="custom"; await savePrefs(); renderPrefsUI(); if(window.__TAURI__) toast("صورتك بتظهر داخل التطبيق. أيقونة الشاشة الرئيسية بتتغيّر من الأيقونات الجاهزة."); };
      ig.appendChild(b);
    }
  }
  document.querySelectorAll("#prefUiFont button").forEach(b=>b.classList.toggle("on",b.dataset.font===(prefs.uiFont||"plex")));
  $("#prefFontSize").value=String(prefs.fontSize||16);
  $("#prefEnterSend").checked=!!prefs.enterSend;
  $("#prefWakeLock").checked=!!prefs.wakeLock;
  $("#prefDataSaver").checked=prefs.dataSaver!==false;
  $("#prefReadReceipts").checked=!!prefs.readReceipts;
  $("#prefLastSeen").checked=!!prefs.lastSeen;
  const hs=$("#prefHideSender"); if(hs) hs.checked=prefs.hideSenderInNotifications!==false;
  renderBlockedList();
}
function renderBlockedList(){
  const box=$("#blockedList"); if(!box) return;
  const arr=[...friends.values()].filter(f=>f.blocked);
  if(!arr.length){ box.innerHTML='<div class="muted small">ما في زول محظور.</div>'; return; }
  box.innerHTML="";
  for(const f of arr){
    const row=document.createElement("div"); row.className="switchRow"; row.style.padding="7px 0";
    row.innerHTML=`${avatarHTML(f,38)}<span style="flex:1">${esc(f.name)}</span>`;
    const b=document.createElement("button"); b.textContent="إلغاء الحظر";
    b.onclick=async()=>{ await saveFriend({...f,blocked:false}); renderBlockedList(); renderFriends(); toast("اتلغى حظر "+f.name); };
    row.appendChild(b); box.appendChild(row);
  }
}
async function renderStorageDetail(){
  const box=$("#storageDetail"); if(!box) return;
  const msgs=await dbAll("messages");
  const blobs=await dbAll("blobs");
  const mediaBytes=blobs.reduce((a,b)=>a+(b.blob?b.blob.size:0),0);
  let est="";
  if(navigator.storage&&navigator.storage.estimate){
    const e=await navigator.storage.estimate();
    est="<br>مساحة المتصفح المستخدمة: "+fmtSize(e.usage||0)+(e.quota?" من "+fmtSize(e.quota):"");
    if(e.quota&&(e.usage||0)/e.quota>0.8) est+="<br><b>المساحة قربت تملأ — امسح الوسائط القديمة من الزر التحت عشان التطبيق ما يعلّق.</b>";
  }
  box.innerHTML="الرسائل: "+msgs.length+" • الأصحاب: "+friends.size+" • المجموعات: "+groups.size+
    "<br>الوسائط والملفات المحفوظة: "+blobs.length+" ملف ("+fmtSize(mediaBytes)+")"+
    "<br>الحالات الشغالة: "+statuses.size+est;
}

/* ============ البروفايل والحالات ============ */
const STATUS_TTL=24*60*60*1000;
const STATUS_VIDEO_MAX=25*1024*1024;
const incomingStatus=new Map(); // statusId -> {parts,got,expected,meta,fid}
let stDraft=null;               // {kind,file,blob,text,bg,caption}
let stView=null;                // {ownerId,list,index,timer}
let currentProfileId=null;

function personOf(id){
  if(me&&id===me.id) return me;
  const f=friends.get(id); if(f) return f;
  for(const g of groups.values()){ const m=g.members.find(x=>x.id===id); if(m) return m; }
  return {id,name:"صاحب"};
}
/* ---- الكنيات ---- */
// كنية خاصة: عندي أنا بس، بتظهر بدل اسم الصاحب في جهازي وما بتترسل لأي زول
function dispName(p){ return p?(p.nick||p.name||"صاحب"):"صاحب"; }
// كنية المجموعة: كل عضو بيعمل كنيتو بنفسو، وبتظهر صغيرة جنب اسمو
function groupNickHTML(g,memberId){
  const m=g&&g.members.find(x=>x.id===memberId);
  return m&&m.nick?` <span class="gnick">· ${esc(m.nick)}</span>`:"";
}
async function setPrivateNick(fid,raw){
  const f=friends.get(fid); if(!f) return;
  const nick=String(raw||"").trim().slice(0,30);
  const nf={...f}; if(nick) nf.nick=nick; else delete nf.nick;
  await saveFriend(nf);           // محلي بس (ومشفر مع القفل) — ما بيترسل
  renderFriends(); refreshConnUI();
  toast(nick?"بقى الاسم عندك «"+nick+"» (كنية خاصة بيك إنت بس)":"اتشالت الكنية، ورجع الاسم الحقيقي.");
}
async function setMyGroupNick(gid,raw){
  const g=groups.get(gid); if(!g) return;
  const mine=g.members.find(m=>m.id===me.id); if(!mine) return;
  const nick=String(raw||"").trim().slice(0,30);
  if(nick) mine.nick=nick; else delete mine.nick;
  mine.nickTs=Math.max(Date.now(),(mine.nickTs||0)+1);
  await touchGroup(g);            // لقطة المجموعة للمتصلين
  const obj={t:"gnick",groupId:gid,nick:nick||null,ts:mine.nickTs};
  for(const m of g.members){
    if(m.id===me.id) continue;
    if(isOnline(m.id)) sendControl(m.id,obj); else await queueOutbox(m.id,obj);
  }
  renderMsgs(); openGroupSettings();
  toast(nick?"كنيتك في المجموعة بقت «"+nick+"» ":"اتشالت كنيتك من المجموعة.");
}
async function applyGroupNick(fid,o){
  const g=groups.get(o.groupId); if(!g) return;
  const m=g.members.find(x=>x.id===fid); if(!m) return;   // الكنية بتتقبل من صاحبها بس
  const ts=Math.min(o.ts||Date.now(),Date.now()); // ساعة مستقبلية ما تقفل الكنية
  if(ts<=(m.nickTs||0)) return;
  const nick=String(o.nick||"").trim().slice(0,30);
  if(nick) m.nick=nick; else delete m.nick;
  m.nickTs=ts;
  await saveGroup(g);
  if(currentFriend===g.id){ renderMsgs(); if($("#viewGroupSettings").classList.contains("active")) openGroupSettings(); }
}
const safeImgSrc=u=>typeof u==="string"&&u.length<=200000&&/^data:image\/(png|jpeg|webp|gif);base64,[A-Za-z0-9+/=]+$/.test(u)?u:null;
function avatarHTML(p,size=48,ring=""){
  const st=`style="width:${size}px;height:${size}px;font-size:${Math.round(size*0.42)}px"`;
  const av=p&&safeImgSrc(p.avatar);
  if(av) return `<div class="avatar ${ring}" ${st}><img src="${av}" alt=""></div>`;
  return `<div class="avatar ${ring}" ${st}>${esc(((p&&p.name)||"؟").trim()[0]||"؟")}</div>`;
}
function setAvatarEl(el,p){
  if(!el) return;
  const av=p&&safeImgSrc(p.avatar); if(av) el.innerHTML=`<img src="${av}" alt="">`;
  else el.textContent=((p&&p.name)||"؟").trim()[0]||"؟";
}
async function applyProfile(fid,prof){
  if(!prof) return;
  const f=friends.get(fid)||{id:fid,unread:0};
  if((prof.updatedAt||0)<(f.profileUpdatedAt||0)) return;
  await saveFriend({...f,name:cleanStr(prof.name,200)||f.name,bio:cleanStr(prof.bio,500),username:cleanStr(prof.username,100),
    avatar:safeImgSrc(prof.avatar),profileUpdatedAt:cleanNum(prof.updatedAt)||Date.now(),showPresence:prof.showPresence!==false});
  if(currentProfileId===fid) openFriendProfile(fid,true);
}
async function broadcastProfile(){
  const prof=myProfile();
  for(const fid of friends.keys()){
    if(isOnline(fid)) sendControl(fid,{t:"profile",profile:prof});
    // الباقين بياخدوا البروفايل الجديد في رسالة hello أول ما تتصلوا
  }
}
async function squareAvatarDataURL(file){
  const url=makeTempURL(file);
  try{
    const img=await new Promise((res,rej)=>{ const i=new Image(); i.onload=()=>res(i); i.onerror=rej; i.src=url; });
    for(const [size,q] of [[256,0.82],[192,0.75],[160,0.7]]){
      const cv=document.createElement("canvas"); cv.width=size; cv.height=size;
      const side=Math.min(img.naturalWidth,img.naturalHeight);
      cv.getContext("2d").drawImage(img,(img.naturalWidth-side)/2,(img.naturalHeight-side)/2,side,side,0,0,size,size);
      const out=cv.toDataURL("image/jpeg",q);
      if(out.length<90000) return out;
    }
    return null;
  } finally { revokeTempURL(url); }
}

/* ---- صندوق صادر للحاجات البتستنى الاتصال (شوهد/حذف حالة) ---- */
async function queueOutbox(fid,obj){
  const rec=await dbGet("meta","outbox");
  const box=rec?rec.v:{};
  box[fid]=[...(box[fid]||[]),obj];
  await dbPut("meta",{k:"outbox",v:box});
}
async function flushOutbox(fid){
  if(!isOnline(fid)) return;
  const rec=await dbGet("meta","outbox");
  const box=rec?rec.v:{};
  const list=box[fid]||[];
  if(!list.length) return;
  for(const obj of list) sendControl(fid,obj);
  delete box[fid];
  await dbPut("meta",{k:"outbox",v:box});
}

/* ---- الحالات: تخزين وانتهاء ---- */
async function saveStatus(st){ statuses.set(st.id,st); await dbPut("statuses",st); }
async function deleteStatusLocal(st){
  statuses.delete(st.id);
  await dbDel("statuses",st.id);
  if(st.blobId) await dbDel("blobs",st.blobId);
  await clearInc(st.id);
  incomingStatus.delete(st.id);
}
async function purgeExpiredStatuses(){
  const now=Date.now();
  for(const st of [...statuses.values()]) if(st.expiresAt<=now) await deleteStatusLocal(st);
}
function activeStatuses(ownerId){
  const now=Date.now();
  return [...statuses.values()].filter(st=>st.ownerId===ownerId&&st.expiresAt>now)
    .sort((a,b)=>a.ts-b.ts);
}
function publicStatus(st){
  const {pendingFor,seenBy,seen,mine,myReaction,...rest}=st; return rest;
}
async function receiveStatus(fid,stRaw){
  if(friends.get(fid)?.blocked) return true;
  const st=cleanStatus(stRaw);
  if(!st||st.ownerId!==fid||st.expiresAt<=Date.now()) return false;
  if(statuses.has(st.id)) return true;
  await saveStatus({...st,mine:false,seen:false,mediaReady:st.kind==="text"});
  renderStatusStrip();
  const f=friends.get(fid);
  if(f&&!f.muted){ alertIncoming(dispName(f),"حالة جديدة","حالة جديدة من "+dispName(f),"رفع حالة جديدة"); }
  return true;
}
async function persistStatusPartial(id){
  const inc=incomingStatus.get(id); if(!inc) return;
  await persistInc(id,inc,{status:true});
}
async function sendStatusTo(fid,st){
  if(st.expiresAt<=Date.now()){ st.pendingFor=(st.pendingFor||[]).filter(x=>x!==fid); await saveStatus(st); return; }
  if(!isOnline(fid)) return;
  if(st.kind==="text"){ sendControl(fid,{t:"st",st:publicStatus(st)}); return; }
  const rec=await dbGet("blobs",st.blobId); if(!rec) return;
  const c=conns.get(fid); if(!c||c.dc.readyState!=="open") return;
  sendControl(fid,{t:"st-start",st:publicStatus(st)});
  const resumeFrom=await new Promise(res=>{
    resumeWaiters.set(st.id,{res,fid});
    setTimeout(()=>{ if(resumeWaiters.delete(st.id)) res(0); },2500);
  });
  const blob=rec.blob, startOff=Math.min(resumeFrom,blob.size);
  const idb=uuidBytes(st.id); let seq=Math.floor(startOff/CHUNK);
  for(let off=startOff;off<blob.size;off+=CHUNK){
    while(c.dc.bufferedAmount>256*1024) await new Promise(r=>setTimeout(r,30));
    if(c.dc.readyState!=="open") return;
    const slice=await blob.slice(off,off+CHUNK).arrayBuffer();
    const frame=new Uint8Array(21+slice.byteLength);
    frame[0]=2; frame.set(idb,1);
    new DataView(frame.buffer).setUint32(17,seq++);
    frame.set(new Uint8Array(slice),21);
    try{ c.dc.send(frame.buffer); }catch(e){ return; }
  }
  sendControl(fid,{t:"st-end",id:st.id});
}
async function flushStatusQueue(fid){
  if(!isOnline(fid)) return;
  await purgeExpiredStatuses();
  for(const st of [...statuses.values()])
    if(st.mine&&(st.pendingFor||[]).includes(fid)) sendStatusTo(fid,st);
}
let stAudience={mode:"all",ids:[]}; // الافتراضي المحفوظ
let closeFriends=new Set(); // قائمة خاصة محلية، ما بتترسل لأي زول
async function loadCloseFriends(){
  const rec=await dbGet("meta","closeFriends");
  closeFriends=new Set(rec&&rec.v?rec.v:[]);
  return closeFriends;
}
async function saveCloseFriends(){
  await dbPut("meta",{k:"closeFriends",v:[...closeFriends]});
}
async function toggleCloseFriend(fid){
  if(closeFriends.has(fid)) closeFriends.delete(fid); else closeFriends.add(fid);
  await saveCloseFriends();
  renderStatusStrip(); renderCloseFriendsList(); renderFriends();
  return closeFriends.has(fid);
}
function renderCloseFriendsList(){
  const box=$("#closeFriendsList"); if(!box) return;
  const arr=[...friends.values()];
  if(!arr.length){ box.innerHTML='<div class="muted small">لسه ما عندك أصحاب — اتصل بصاحب أول.</div>'; return; }
  box.innerHTML="";
  for(const f of arr){
    const row=document.createElement("div"); row.className="switchRow"; row.style.padding="7px 0";
    const isClose=closeFriends.has(f.id);
    row.innerHTML=`${avatarHTML(f,38,isClose?"ringClose":"")}<span style="flex:1">${esc(f.name)}${isClose?' <span class="closeBadge">مقرب</span>':""}</span>`;
    const b=document.createElement("button");
    b.textContent=isClose?"إزالة":"إضافة";
    if(!isClose) b.className="primary";
    b.onclick=async()=>{ const now=await toggleCloseFriend(f.id); toast(now?"بقى من المقربين (بدون ما يعرف)":"اتشال من المقربين (بدون ما يعرف)"); };
    row.appendChild(b); box.appendChild(row);
  }
}
async function loadAudience(){
  const rec=await dbGet("meta","statusAudience");
  if(rec&&rec.v) stAudience={mode:rec.v.mode||"all",ids:rec.v.ids||[]};
  return stAudience;
}
function audienceRecipients(){
  const all=[...friends.keys()];
  if(stAudience.mode==="exclude") return all.filter(id=>!stAudience.ids.includes(id));
  if(stAudience.mode==="only") return all.filter(id=>stAudience.ids.includes(id));
  if(stAudience.mode==="close") return all.filter(id=>closeFriends.has(id));
  return all;
}
function audienceLabelText(){
  const n=audienceRecipients().length, total=friends.size;
  if(stAudience.mode==="exclude") return "حيشوفها "+n+" من "+total+" صديق (باستثناء "+stAudience.ids.filter(id=>friends.has(id)).length+")";
  if(stAudience.mode==="only") return "حيشوفها "+n+" صديق مختار بس";
  if(stAudience.mode==="close") return "حيشوفها المقربون بس ("+n+") — حلقة خضراء زمردية عندهم";
  return "حيشوفها كل أصحابك ("+total+")";
}
function renderAudienceUI(){
  document.querySelectorAll("#stAudienceTabs button").forEach(b=>b.classList.toggle("on",b.dataset.aud===stAudience.mode));
  $("#stAudienceLabel").textContent=audienceLabelText();
  const sl=$("#stAudienceSheetLabel"); if(sl) sl.textContent=audienceLabelText();
  const box=$("#stAudienceList"); box.innerHTML="";
  if(stAudience.mode==="all") return;
  if(stAudience.mode==="close"){
    const names=[...friends.values()].filter(f=>closeFriends.has(f.id)).map(f=>f.name);
    box.innerHTML=names.length
      ? '<div class="muted small">مقربينك: '+names.map(esc).join("، ")+'<br>بتدير القائمة من الإعدادات ← الأصدقاء المقربون.</div>'
      : '<div class="muted small">لسه ما عندك مقربين — ضيفهم من الإعدادات ← الأصدقاء المقربون أول، وإلا الحالة ما حتصل أي زول.</div>';
    return;
  }
  const arr=[...friends.values()];
  if(!arr.length){ box.innerHTML='<div class="muted small">لسه ما عندك أصحاب.</div>'; return; }
  for(const f of arr){
    const row=document.createElement("label"); row.className="switchRow"; row.style.padding="7px 0";
    const checked=stAudience.ids.includes(f.id);
    row.innerHTML=`<input type="checkbox" value="${esc(f.id)}" ${checked?"checked":""}>${avatarHTML(f,38)}<span style="flex:1">${esc(f.name)}</span>`;
    row.querySelector("input").onchange=e=>{
      if(e.target.checked) stAudience.ids=[...new Set([...stAudience.ids,f.id])];
      else stAudience.ids=stAudience.ids.filter(id=>id!==f.id);
      $("#stAudienceLabel").textContent=audienceLabelText();
      const sl=$("#stAudienceSheetLabel"); if(sl) sl.textContent=audienceLabelText();
    };
    box.appendChild(row);
  }
}
async function publishStatus(){
  if(!stDraft){ toast("اختار صورة أو فيديو أو صوتية أو ملف أو اكتب نص أول."); return; }
  const now=Date.now();
  const st={id:uuid(),ownerId:me.id,ownerName:me.name,kind:stDraft.kind,
    text:stDraft.kind==="text"?stDraft.text:undefined,bg:stDraft.bg,
    caption:($("#stCaption").value.trim()||undefined),
    ts:now,expiresAt:now+STATUS_TTL,mine:true,seenBy:{},
    pendingFor:audienceRecipients(),mediaReady:true,audienceMode:stAudience.mode,
    duration:stDraft.duration,wave:stDraft.wave,fileName:stDraft.fileName};
  if(stDraft.kind!=="text"){
    st.blobId=st.id; st.mime=stDraft.blob.type; st.size=stDraft.blob.size;
    await dbPut("blobs",{id:st.id,blob:stDraft.blob});
  }
  await saveStatus(st);
  await dbPut("meta",{k:"statusAudience",v:stAudience}); // اختيارك بيبقى الافتراضي
  stDraft=null;
  show("viewStatusPage"); renderStatusPage(); renderMyStatusList();
  toast("اتنشرت حالتك ⭕ بتقعد 24 ساعة. "+audienceLabelText());
  for(const fid of st.pendingFor){ if(isOnline(fid)) sendStatusTo(fid,st); else triggerPush(fid); }
}
async function deleteMyStatus(st){
  if(!confirm("تحذف الحالة دي عندك وعند أصحابك؟")) return;
  const targets=[...friends.keys()];
  await deleteStatusLocal(st);
  for(const fid of targets){
    if(isOnline(fid)) signControl(fid,{t:"st-del",id:st.id});
    else await queueOutbox(fid,{t:"st-del",id:st.id});
  }
  closeStatusViewer(); renderStatusStrip(); renderMyStatusList();
  toast("اتحذفت الحالة. ملحوظة: لو صاحبك حفظها أو صوّر الشاشة، النسخة العندو ما بتتمسح.");
}

/* ---- شريط الحالات في الرئيسية ---- */
async function renderCallsPage(){
  const fb=$("#callsFriends"), lb=$("#callsLog"); if(!fb||!me) return;
  fb.innerHTML=""; lb.innerHTML="";
  const list=[...friends.values()];
  if(!list.length) fb.innerHTML='<div class="empty">أضف صاحبك الأول عشان تتصل بيهو.</div>';
  for(const f of list){
    const row=document.createElement("div"); row.className="stRow"; row.style.cursor="default";
    row.innerHTML=`${avatarHTML(f,50)}<div style="flex:1;min-width:0"><div class="nm">${esc(dispName(f))}</div><div class="pv">${isOnline(f.id)?"متصل هسي":"ما متصل هسي"}</div></div>`;
    const vb=document.createElement("button"); vb.textContent="صوتية"; vb.onclick=async()=>{ await openChat(f.id); startCall("voice"); };
    const xb=document.createElement("button"); xb.textContent="فيديو"; xb.className="primary"; xb.onclick=async()=>{ await openChat(f.id); startCall("video"); };
    row.append(vb,xb); fb.appendChild(row);
  }
  const logs=(await dbAll("messages")).filter(m=>m.kind==="call").sort((a,b)=>b.ts-a.ts);
  if(!logs.length) lb.innerHTML='<div class="empty">لسه ما في مكالمات.</div>';
  for(const m of logs.slice(0,50)){
    const f=friends.get(m.friendId);
    const row=document.createElement("div"); row.className="stRow"; row.style.cursor="default";
    row.innerHTML=`${f?avatarHTML(f,46):""}<div style="flex:1;min-width:0"><div class="nm">${esc(f?dispName(f):"صاحب")}</div><div class="pv">${esc(m.text||"مكالمة")} • ${fmtListTime(m.ts)}</div></div>`;
    lb.appendChild(row);
  }
}
function renderStatusPage(){
  const box=$("#statusPageList"); if(!box||!me) return;
  box.innerHTML="";
  const mine=activeStatuses(me.id);
  const myRow=document.createElement("div"); myRow.className="stRow"; myRow.style.cursor="default";
  myRow.innerHTML=`<span class="stWrap">${avatarHTML(me,54,mine.length?"ringSeen":"")}<button class="stPlus" id="stPlusBtn" aria-label="حالة جديدة" style="border:0;cursor:pointer">+</button></span>
    <div style="flex:1;min-width:0;cursor:pointer" id="myStatusText"><div class="nm">حالتي${mine.length?" ("+mine.length+")":""}</div><div class="pv">${mine.length?fmtAgo(Math.max(...mine.map(x=>x.ts)))+" — اضغط عشان تشوفها":"اضغط + عشان ترفع حالة"}</div></div>`;
  myRow.querySelector(".stWrap").style.cursor="pointer";
  myRow.querySelector(".avatar").onclick=()=>{ if(mine.length) openStatusViewer(me.id); else openStatusCreate(); };
  myRow.querySelector("#myStatusText").onclick=()=>{ if(mine.length) openStatusViewer(me.id); else openStatusCreate(); };
  myRow.querySelector("#stPlusBtn").onclick=e=>{ e.stopPropagation(); openStatusCreate(); };
  const add=document.createElement("button"); add.className="primary"; add.textContent="حالة جديدة"; add.style.cssText="padding:9px 14px";
  add.onclick=()=>openStatusCreate();
  myRow.appendChild(add); box.appendChild(myRow);
  const owners=[...new Set([...statuses.values()].filter(st=>!st.mine&&st.expiresAt>Date.now()).map(st=>st.ownerId))];
  owners.sort((a,b)=>(activeStatuses(a).some(st=>!st.seen)?0:1)-(activeStatuses(b).some(st=>!st.seen)?0:1));
  if(!owners.length){ const e=document.createElement("div"); e.className="empty"; e.textContent="لسه ما في حالات من أصحابك."; box.appendChild(e); }
  for(const oid of owners){
    const list=activeStatuses(oid); if(!list.length) continue;
    const f=friends.get(oid)||{name:list[0].ownerName||"صاحب"};
    const unseen=list.some(st=>!st.seen);
    const ringCls=!unseen?"ringSeen":(closeFriends.has(oid)?"ringClose":"ringNew");
    const b=document.createElement("button"); b.className="stRow";
    b.innerHTML=`${avatarHTML(f,54,ringCls)}<div style="flex:1;min-width:0"><div class="nm">${esc(dispName(f))}${closeFriends.has(oid)?' <span style="color:#075B50;font-size:12px">⭐ مقربون</span>':""}</div><div class="pv">${fmtAgo(Math.max(...list.map(x=>x.ts)))}</div></div>`;
    b.onclick=()=>openStatusViewer(oid);
    box.appendChild(b);
  }
}
function renderStatusStrip(){ renderStatusPage(); }
function fmtAgo(ts){
  const m=Math.floor((Date.now()-ts)/60000);
  if(m<1) return "هسي";
  if(m<60) return "قبل "+m+" دقيقة";
  const h=Math.floor(m/60);
  return "قبل "+h+(h===1?" ساعة":" ساعات");
}
function renderMyStatusList(){
  const box=$("#myStatusList"); if(!box||!me) return;
  const mine=activeStatuses(me.id);
  if(!mine.length){ box.innerHTML='<div class="muted small">ما عندك حالة شغالة هسي.</div>'; return; }
  box.innerHTML="";
  for(const st of mine.slice().reverse()){
    const seenCount=Object.keys(st.seenBy||{}).length;
    const row=document.createElement("div"); row.className="switchRow"; row.style.padding="7px 0";
    row.innerHTML=`<div style="flex:1">${st.kind==="image"?"صورة":st.kind==="video"?"فيديو":st.kind==="voice"?"صوتية "+fmtDur(st.duration||0):st.kind==="file"?""+esc(st.fileName||"ملف"):""+esc((st.text||"").slice(0,30))}
      <div class="muted small">${fmtAgo(st.ts)} • بتنتهي ${fmtTime(st.expiresAt)} • شافوها ${seenCount}</div></div>`;
    const vb=document.createElement("button"); vb.textContent="شوف";
    vb.onclick=()=>openStatusViewer(me.id);
    const db2=document.createElement("button"); db2.textContent="حذف"; db2.className="danger";
    db2.onclick=()=>deleteMyStatus(st);
    row.append(vb,db2); box.appendChild(row);
  }
}

/* ---- إنشاء حالة ---- */
const STATUS_BGS=["#075e54","#128c7e","#2aabee","#7b61c9","#c2185b","#e65100","#37474f","#000000"];
async function openStatusCreate(){
  stDraft=null;
  await loadAudience();
  renderAudienceUI();
  $("#stMediaPrev").innerHTML="";
  $("#stTextBox").style.display="none";
  $("#stDraftText").value=""; $("#stCaption").value="";
  const sw=$("#stBgSwatches"); sw.innerHTML="";
  STATUS_BGS.forEach((bg,i)=>{
    const b=document.createElement("button"); b.style.background=bg; b.className=i===0?"on":"";
    b.onclick=()=>{ sw.querySelectorAll("button").forEach(x=>x.classList.toggle("on",x===b));
      $("#stDraftText").style.background=bg;
      if(stDraft&&stDraft.kind==="text") stDraft.bg=bg; };
    sw.appendChild(b);
  });
  $("#stDraftText").style.background=STATUS_BGS[0];
  show("viewStatusCreate");
}
async function compressStatusImage(file,maxDim=1080,quality=0.85){
  const url=makeTempURL(file);
  try{
    const img=await new Promise((res,rej)=>{ const i=new Image(); i.onload=()=>res(i); i.onerror=rej; i.src=url; });
    const scale=Math.min(1,maxDim/Math.max(img.naturalWidth,img.naturalHeight));
    const cv=document.createElement("canvas");
    cv.width=Math.round(img.naturalWidth*scale); cv.height=Math.round(img.naturalHeight*scale);
    cv.getContext("2d").drawImage(img,0,0,cv.width,cv.height);
    return await new Promise(res=>cv.toBlob(res,"image/jpeg",quality));
  } finally { revokeTempURL(url); }
}
async function statusMediaPicked(file,kind){
  if(kind==="file"){
    if(file.size>STATUS_VIDEO_MAX){ toast("ملف الحالة لحدي 25 ميغابايت — اختار ملف أصغر."); return; }
    stDraft={kind:"file",blob:file,fileName:file.name};
    $("#stMediaPrev").innerHTML=`<div class="filecard" style="justify-content:center"><div class="ic">📄</div><div>${esc(file.name)}<br><span class="small">${fmtSize(file.size)}</span></div></div>`;
  } else if(kind==="video"){
    if(file.size>STATUS_VIDEO_MAX){ toast("فيديو الحالة لحدي 25 ميغابايت — اختار فيديو أصغر أو قصّو."); return; }
    const url=makeTempURL(file);
    const dur=await new Promise(res=>{ const v=document.createElement("video"); v.preload="metadata"; const done=d=>res(d||0); v.onloadedmetadata=()=>done(v.duration); v.onerror=()=>done(0); setTimeout(()=>done(0),2500); v.src=url; });
    if(isFinite(dur)&&dur>180){ revokeTempURL(url); toast("فيديو الحالة لحدي 3 دقائق — الفيديو ده "+Math.floor(dur/60)+" دقيقة و"+Math.round(dur%60)+" ثانية. قصّو لحدي 3 دقائق أو قسّمو على حالتين."); return; }
    stDraft={kind:"video",blob:file};
    $("#stMediaPrev").innerHTML=`<video src="${url}" controls playsinline style="max-width:100%;max-height:44dvh;border-radius:12px"></video>`;
  } else {
    const blob=await compressStatusImage(file);
    if(!blob){ toast("ما قدرنا نقرا الصورة دي."); return; }
    stDraft={kind:"image",blob};
    $("#stMediaPrev").innerHTML=`<img src="${makeTempURL(blob)}" style="max-width:100%;max-height:44dvh;border-radius:12px">`;
  }
  $("#stTextBox").style.display="none";
}

/* ---- عارض الحالات ---- */
function openStatusViewer(ownerId){
  const list=activeStatuses(ownerId);
  if(!list.length){ toast("ما في حالة شغالة هسي."); return; }
  const firstUnseen=list.findIndex(st=>!st.seen&&!st.mine);
  stView={ownerId,list,index:firstUnseen>=0?firstUnseen:0,timer:null,startedAt:0,dur:5000};
  $("#statusViewer").style.display="flex";
  showStatusAt(stView.index);
}
function closeStatusViewer(){
  if(stView&&stView.timer) clearInterval(stView.timer);
  stView=null;
  $("#statusViewer").style.display="none";
  $("#stMediaBox").innerHTML="";
  renderStatusStrip();
}
async function markStatusSeen(st){
  if(st.mine||st.seen) return;
  st.seen=true; await saveStatus(st);
  if(!prefs.readReceipts) return; // إيصالات القراءة مقفولة: ما بنرسل «شفتها»
  const obj={t:"st-seen",id:st.id,ts:Date.now()};
  if(isOnline(st.ownerId)) sendControl(st.ownerId,obj);
  else await queueOutbox(st.ownerId,obj);
}
function renderSeenBy(st){
  const box=$("#stSeenBy"); if(!box) return;
  const list=Object.values(st.seenBy||{}).sort((a,b)=>(b.ts||0)-(a.ts||0));
  const btn=$("#stViewersBtn"); if(btn) btn.textContent="👁 المشاهدون ("+list.length+")";
  box.innerHTML=list.length?list.map(x=>`<div>${esc(x.name)}${x.reaction?" "+esc(x.reaction):""} <span style="opacity:.75">• ${x.ts?fmtTime(x.ts):""}</span></div>`).join(""):"لسه ما في زول شافها";
}
async function showStatusAt(i){
  if(!stView) return;
  stView.list=activeStatuses(stView.ownerId);
  if(i<0) i=0;
  if(i>=stView.list.length){ closeStatusViewer(); return; }
  stView.index=i;
  const st=stView.list[i];
  const owner=st.mine?me:(friends.get(st.ownerId)||{name:st.ownerName});
  setAvatarEl($("#stHeadAvatar"),owner);
  $("#stHeadName").textContent=st.mine?"حالتي":(owner.name||"صاحب");
  const cb=$("#stCloseBadge");
  if(st.mine&&st.audienceMode==="close"){ cb.textContent="للمقربين فقط"; cb.style.display="inline-block"; }
  else if(!st.mine&&closeFriends.has(st.ownerId)){ cb.textContent="مقربون"; cb.style.display="inline-block"; }
  else cb.style.display="none";
  $("#stHeadTime").textContent=fmtAgo(st.ts);
  $("#stViewCaption").textContent=st.caption||"";
  $("#stViewCaption").style.display=st.caption?"block":"none";
  $("#stReplyRow").style.display=st.mine?"none":"flex";
  $("#stOwnRow").style.display=st.mine?"block":"none";
  $("#stSeenBy").style.display="none";
  const rr=$("#stReactRow"); rr.style.display=st.mine?"none":"flex"; rr.innerHTML="";
  if(!st.mine) for(const em of ["❤️","😂","😮","😢","👍","🔥"]){
    const b=document.createElement("button"); b.textContent=em;
    b.style.cssText="font-size:24px;background:rgba(255,255,255,.16);border:1px solid rgba(255,255,255,.35);border-radius:50%;width:48px;height:48px;padding:0";
    if(st.myReaction===em) b.style.background="rgba(197,164,109,.55)";
    b.onclick=async()=>{ st.myReaction=st.myReaction===em?null:em; await saveStatus(st);
      const obj={t:"st-react",id:st.id,emoji:st.myReaction,ts:Date.now()};
      if(isOnline(st.ownerId)) sendControl(st.ownerId,obj); else await queueOutbox(st.ownerId,obj);
      toast(st.myReaction?"اترسل تفاعلك "+em:"اتشال تفاعلك"); showStatusAt(stView.index); };
    rr.appendChild(b);
  }
  if(st.mine) renderSeenBy(st);
  const seg=$("#stSegments"); seg.innerHTML="";
  stView.list.forEach((_,j)=>{
    const d=document.createElement("div"); d.className="seg";
    d.innerHTML=`<div style="width:${j<i?100:0}%"></div>`; seg.appendChild(d);
  });
  const box=$("#stMediaBox"); box.innerHTML="";
  let dur=5000;
  if(st.kind==="text"){
    box.innerHTML=`<div id="stTextView" style="background:${esc(st.bg||STATUS_BGS[0])}">${emojify(st.text||"")}</div>`;
  } else if(!st.mediaReady){
    box.innerHTML='<div style="color:#fff;text-align:center;padding:20px">⏳ الحالة لسه بتصل…<br><span class="small">خليك متصل بصاحبك عشان تكمل.</span></div>';
    dur=60000;
  } else {
    const url=await blobURL(st.blobId);
    if(st.kind==="image") box.innerHTML=`<img src="${url}" alt="">`;
    else if(st.kind==="voice"){
      const bars=(st.wave&&st.wave.length?st.wave:Array(28).fill(.4)).map(h=>`<i style="height:${Math.max(3,Math.min(44,Math.round((Number(h)||0)*44)))}px"></i>`).join("");
      box.innerHTML=`<div style="color:#fff;text-align:center;padding:24px;width:100%">
        <div style="font-size:44px">🎤</div><div style="font-weight:700;margin:8px 0">رسالة صوتية</div>
        <div class="voiceBox" data-voice="${esc(st.id)}" style="max-width:340px;margin:0 auto">
          <button class="voicePlay" title="تشغيل">▶</button>
          <div class="voiceBars" style="height:46px">${bars}</div>
          <span class="voiceDur" data-total="${cleanNum(st.duration,86400)}">${fmtDur(st.duration||0)}</span>
          <button class="voiceSpeed" title="سرعة التشغيل">1×</button>
          <audio src="${url}" preload="metadata" style="display:none"></audio></div></div>`;
      wireVoicePlayers(box);
  box.querySelectorAll("[data-dl]").forEach(b=>b.onclick=async e=>{
    e.stopPropagation();
    const m=await dbGet("messages",b.dataset.dl); if(!m) return;
    const from=m.senderId||m.friendId;
    if(!isOnline(from)){ toast("صاحبك ما متصل هسي — التنزيل حيتم لما تتصلوا وتضغط تنزيل تاني."); return; }
    m.status="receiving"; await dbPut("messages",m); renderMsgs();
    sendControl(from,{t:"fdownload",id:m.id});
  });
      const a=box.querySelector("audio"); if(a) a.play().catch(()=>{});
      dur=Math.max(5000,((st.duration||5)+1)*1000);
    }
    else if(st.kind==="file"){
      box.innerHTML=`<div style="color:#fff;text-align:center;padding:24px">
        <div style="font-size:52px">📄</div><div style="font-weight:700;margin:10px 0">${esc(st.fileName||"ملف")}</div>
        <div class="small" style="opacity:.85">${fmtSize(st.size||0)}</div>
        <a href="${url}" download="${esc(st.fileName||"file")}"><button class="primary" style="margin-top:14px;border-radius:999px;padding:12px 22px">⬇️ تنزيل الملف</button></a></div>`;
    }
    else{
      box.innerHTML=`<video src="${url}" autoplay playsinline controls style="max-width:100%;max-height:100%"></video>`;
      const v=box.querySelector("video");
      dur=30000;
      v.onloadedmetadata=()=>{ if(stView) stView.dur=Math.min(60000,Math.max(3000,(v.duration||5)*1000)); };
    }
  }
  markStatusSeen(st);
  if(stView.timer) clearInterval(stView.timer);
  stView.dur=dur; stView.startedAt=Date.now();
  const bar=seg.children[i]&&seg.children[i].firstElementChild;
  stView.timer=setInterval(()=>{
    if(!stView){ return; }
    const pct=Math.min(100,(Date.now()-stView.startedAt)/stView.dur*100);
    if(bar) bar.style.width=pct+"%";
    if(pct>=100) showStatusAt(stView.index+1);
  },100);
}

/* ---- بروفايل صاحب ---- */
async function openFriendProfile(fid,refreshOnly=false){
  const f=friends.get(fid); if(!f) return;
  currentProfileId=fid;
  show("viewFriendProfile");
  setAvatarEl($("#fpAvatar"),f);
  $("#fpName").textContent=dispName(f);
  $("#fpUsername").textContent=f.username?"@"+f.username:"";
  $("#fpBio").textContent=f.bio||"";
  $("#fpBio").style.display=f.bio?"block":"none";
  const msgs=await dbByFriend(fid);
  $("#fpInfo").innerHTML=(f.blocked?"محظور عندك • ":"")+(isOnline(fid)?(f.showPresence===false?"آخر ظهور: مخفي":"متصل هسي"):"ما متصل")+" • "+msgs.length+" رسالة<br>رمز الأمان: <b dir=\"ltr\">"+await fingerprint(f.pub)+"</b>";
  $("#fpMute").checked=!!f.muted;
  const isClose=closeFriends.has(fid);
  $("#fpCloseBtn").textContent=isClose?"من المقربين — اضغط للإزالة":"ضيفو للمقربين";
  $("#fpBlockBtn").textContent=f.blocked?"إلغاء الحظر":"حظر";
  $("#fpName").innerHTML=esc(dispName(f))+(isClose?' <span class="closeBadge">مقرب</span>':"");
  $("#fpRealName").textContent=f.nick?("الاسم الحقيقي: "+(f.name||"صاحب")+" • الكنية دي خاصة بيك إنت بس"):"";
  $("#fpNickInput").value=f.nick||"";
  const sts=activeStatuses(fid);
  const sb=$("#fpStatusBtn");
  sb.style.display=sts.length?"block":"none";
  sb.textContent="⭕ شوف الحالة ("+sts.length+")";
  sb.onclick=()=>openStatusViewer(fid);
  const media=msgs.filter(m=>["image","video","audio","file"].includes(m.kind)&&m.blobId);
  const grid=$("#fpMedia"); grid.innerHTML="";
  $("#fpMediaEmpty").style.display=media.length?"none":"block";
  for(const m of media.slice().reverse()){
    const url=await blobURL(m.blobId);
    const cell=document.createElement("a"); cell.className="cell";
    if(url){ cell.href=url; cell.download=m.fileName||"file"; }
    cell.innerHTML=m.kind==="image"&&url?`<img src="${url}">`
      :m.kind==="video"&&url?`<video src="${url}" muted playsinline></video>`
      :(m.kind==="audio"?"🎵":"📄");
    grid.appendChild(cell);
  }
}

/* ============ العرض ============ */
/* زر رجوع أندرويد: يرجع للصفحة القبلها، والخروج من الرئيسية بضغطتين */
let navStack=[], navFromPop=false, lastRootBack=0;
const ROOT_VIEWS=new Set(["viewHome","viewWelcome","viewLock"]);
function show(view){
  const cur=document.querySelector(".view.active")?.id;
  if(!navFromPop&&view!==cur){
    if(ROOT_VIEWS.has(view)){ navStack=[view]; try{history.replaceState({view},"");history.pushState({view,guard:1},"");}catch(e){} }
    else { navStack.push(view); try{history.pushState({view},"");}catch(e){} }
  }
  if(view!=="viewChat"){ const ep=document.querySelector("#emojiPanel"); if(ep&&ep.style.display==="flex"){ ep.style.display="none"; document.body.classList.remove("sheetOpen"); } if(typeof releaseTwemoji==="function") releaseTwemoji(); }
  document.querySelectorAll(".view").forEach(v=>v.classList.toggle("active",v.id===view));
  const nav=$("#bottomNav");
  if(nav){ const tab=view==="viewHome"?"chats":view==="viewStatusPage"?"status":view==="viewCalls"?"calls":null;
    nav.classList.toggle("on",!!tab);
    nav.querySelectorAll("[data-nav]").forEach(b=>b.classList.toggle("active",b.dataset.nav===tab)); }
  if(view==="viewStatusPage") renderStatusPage();
  if(view==="viewCalls") renderCallsPage();
}
/* بعد ضغطة لمس، شيل التركيز من الزر عشان ما يفضل شكله عالق؛
   مستخدم الكيبورد بيحتفظ بالتركيز عادي. */
let lastPointerType="";
document.addEventListener("pointerdown",e=>{lastPointerType=e.pointerType||"";},{passive:true,capture:true});
document.addEventListener("click",e=>{
  if(lastPointerType!=="touch"&&lastPointerType!=="pen"&&!window.matchMedia("(hover:none)").matches) return;
  const b=e.target.closest&&e.target.closest("button,a,[role='button']");
  if(b&&b.blur) setTimeout(()=>{ if(document.activeElement===b) b.blur(); },60);
},true);
window.addEventListener("popstate",()=>{
  if(navStack.length>1){
    navStack.pop();
    navFromPop=true; show(navStack[navStack.length-1]); navFromPop=false;
    return;
  }
  const now=Date.now();
  if(now-lastRootBack<2000){
    if(window.AndroidApp&&window.AndroidApp.exit) window.AndroidApp.exit();
    else if(window.__TAURI__&&window.__TAURI__.window) window.__TAURI__.window.getCurrentWindow().close();
    return;
  }
  lastRootBack=now;
  try{history.pushState({view:navStack[0]||"viewHome"},"");}catch(e){}
  if(typeof toast==="function") toast("اضغط رجوع تاني للخروج");
});
function fmtListTime(ts){const d=new Date(ts),n=new Date();const hm=d.toLocaleTimeString("ar-EG-u-nu-latn",{hour:"numeric",minute:"2-digit"});
 if(d.toDateString()===n.toDateString())return hm;
 const y=new Date(n);y.setDate(n.getDate()-1);if(d.toDateString()===y.toDateString())return "أمس";
 if(n-d<7*864e5)return d.toLocaleDateString("ar-EG",{weekday:"long"});
 return d.toLocaleDateString("ar-EG",{day:"numeric",month:"numeric",year:"2-digit"});}
let activeChatFilter="all", editingListId=null;
function chatLists(){ if(!Array.isArray(prefs.chatLists)) prefs.chatLists=[]; return prefs.chatLists; }
function renderFilterChips(){
  const box=$("#filterChips"); if(!box) return; box.innerHTML="";
  const all=[...friends.values(),...groups.values()];
  const defs=[["all","الكل"],["unread","غير المقروءة"+(all.some(f=>f.unread)?" • "+all.filter(f=>f.unread).length:"")],["groups","المجموعات"],
    ...chatLists().map(l=>[l.id,l.name])];
  for(const [id,label] of defs){
    const b=document.createElement("button"); b.className="filterChip"+(activeChatFilter===id?" on":"");
    b.textContent=label; b.dataset.filter=id;
    b.onclick=()=>{ activeChatFilter=id; renderFriends(); };
    if(!["all","unread","groups"].includes(id)){
      let t=null;
      b.addEventListener("pointerdown",()=>{ t=setTimeout(()=>openListEditor(id),550); });
      ["pointerup","pointercancel","pointerleave"].forEach(ev=>b.addEventListener(ev,()=>clearTimeout(t)));
      b.title="اضغط مطولاً للتعديل";
    }
    box.appendChild(b);
  }
  const add=document.createElement("button"); add.className="filterChip"; add.id="addListChip";
  add.textContent="+ إضافة قائمة جديدة"; add.onclick=()=>openListEditor(null);
  box.appendChild(add);
}
function openListEditor(id){
  editingListId=id;
  const list=id?chatLists().find(l=>l.id===id):null;
  $("#listEditorTitle").textContent=list?"تعديل القائمة":"قائمة جديدة";
  $("#listNameInput").value=list?list.name:"";
  $("#listDeleteBtn").style.display=list?"block":"none";
  const pick=$("#listPick"); pick.innerHTML="";
  const chosen=new Set(list?list.ids:[]);
  for(const f of [...friends.values(),...groups.values()].sort((a,b)=>(a.name||"").localeCompare(b.name||"","ar"))){
    const lab=document.createElement("label");
    const cb=document.createElement("input"); cb.type="checkbox"; cb.value=f.id; cb.checked=chosen.has(f.id);
    const sp=document.createElement("span"); sp.textContent=(isGroup(f.id)?"مجموعة: ":"")+f.name;
    lab.append(cb,sp); pick.appendChild(lab);
  }
  if(!pick.children.length) pick.innerHTML='<div class="muted small">لا محادثات بعد — أضف صاحب أولاً.</div>';
  $("#listEditor").style.display="flex";
  setTimeout(()=>$("#listNameInput").focus(),60);
}
function closeListEditor(){ $("#listEditor").style.display="none"; editingListId=null; }
function renderFriends(){ ensureAiContact();
  const list=$("#friendList"); list.innerHTML="";
  const q=(window.__homeQ||"").trim();
  const custom=chatLists().find(l=>l.id===activeChatFilter);
  if(activeChatFilter!=="all"&&activeChatFilter!=="unread"&&activeChatFilter!=="groups"&&!custom) activeChatFilter="all";
  const arr=[...friends.values(),...groups.values()]
    .filter(f=>activeChatFilter==="all"||(activeChatFilter==="unread"&&f.unread)||(activeChatFilter==="groups"&&isGroup(f.id))||(custom&&custom.ids.includes(f.id)))
    .filter(f=>!q||(f.name||"").includes(q)||(f.lastPreview||"").includes(q)).sort((a,b)=>(b.lastTs||0)-(a.lastTs||0));
  renderFilterChips();
  $("#homeEmpty").style.display=arr.length?"none":"block";
  for(const f of arr){
    const grp=isGroup(f.id);
    const b=document.createElement("div"); b.className="friend";
    const sts=grp?[]:activeStatuses(f.id);
    const ring=sts.length?(sts.some(st=>!st.seen)?(closeFriends.has(f.id)?"ringClose":"ringNew"):"ringSeen"):"";
    const av=document.createElement("button");
    av.className="avatar "+ring; av.style.cssText="width:48px;height:48px;font-size:20px";
    if(grp) av.textContent=(f.name||"م").trim().charAt(0); else setAvatarEl(av,f);
    av.title=grp?"المجموعة":"البروفايل";
    av.onclick=()=>{ if(grp) openChat(f.id); else openFriendProfile(f.id); };
    const avWrap=document.createElement("span"); avWrap.className="avWrap"; avWrap.appendChild(av);
    if(!grp&&f.showPresence!==false&&(connState(f.id)==="connected"||connState(f.id)==="reconnecting")){
      const d=document.createElement("span"); d.className="avDot"+(connState(f.id)==="reconnecting"?" reconnecting":"");
      d.title=connState(f.id)==="connected"?"متصل هسي":"جارٍ إعادة الاتصال"; avWrap.appendChild(d);
    }
    const main=document.createElement("button"); main.className="friendMain";
    const tstr=f.lastTs?fmtListTime(f.lastTs):"";
    main.innerHTML=`<div style="flex:1;min-width:0"><div class="nm">${esc(grp?f.name:dispName(f))}${f.muted?' <span style="color:#8A968E;font-size:12px;font-weight:400">· صامت</span>':""}</div>
      <div class="pv">${esc(f.lastPreview||"")}</div></div>
      <div class="rowMeta"><span class="rowTime${f.unread?" unreadT":""}">${tstr}</span>
      ${f.unread?`<span class="badge">${f.unread}</span>`:""}</div>`;
    main.onclick=()=>openChat(f.id);
    b.append(avWrap,main);
    list.appendChild(b);
  }
  $("#myNameLine").textContent="عاداتنا السودانية لسه معانا"; $("#myNameLine").title=me?("إنت: "+me.name+(me.username?" • @"+me.username:"")):"";
  const ha=$("#homeAvatar"); if(ha&&me) setAvatarEl(ha,me);
  renderStatusStrip();
}
async function sendReadReceipts(fid){
  if(!prefs.readReceipts) return;
  const msgs=await dbByFriend(fid);
  const ids=msgs.filter(m=>m.from==="them"&&!m.readSent).map(m=>m.id);
  if(!ids.length) return;
  for(const m of msgs) if(ids.includes(m.id)){ m.readSent=true; await dbPut("messages",m); }
  const g=groups.get(fid);
  const targets=g?g.members.filter(x=>x.id!==me.id).map(x=>x.id):[fid];
  for(const t of targets){ if(isOnline(t)) sendControl(t,{t:"read",ids,groupId:g?fid:undefined});
    else await queueOutbox(t,{t:"read",ids,groupId:g?fid:undefined}); }
}
async function openChat(fid){
  currentFriend=fid;
  const f=friends.get(fid), g=groups.get(fid);
  if(f&&f.unread) await saveFriend({...f,unread:0});
  if(g&&g.unread) await saveGroup({...g,unread:0});
  show("viewChat"); refreshConnUI(); renderFriends(); renderMsgs();
  sendReadReceipts(fid);
  applyWakeLock();
}
function refreshConnUI(){
  if(!currentFriend) return;
  const g=groups.get(currentFriend);
  if(g){
    const onlineCount=g.members.filter(m=>m.id!==me.id&&isOnline(m.id)).length;
    $("#chatName").textContent=g.name;
    setAvatarEl($("#chatAvatar"),{name:"👥"}); $("#chatAvatar").textContent="👥";
    $("#chatDot").className="dot"+(onlineCount?" on":"");
    $("#chatAvDot").style.display=onlineCount?"block":"none"; $("#chatAvDot").className="avDot";
    $("#chatState").textContent=g.members.length+" عضو • "+onlineCount+" متصل هسي"+(g.adminsOnly?" • المشرفين بس":"");
    $("#chatConnectBtn").style.display="none";
    $("#voiceCallBtn").style.display="none"; $("#videoCallBtn").style.display="none";
    const locked=g.adminsOnly&&!amAdmin(g);
    $("#composerNotice").style.display=locked?"block":"none";
    $("#composerRow").style.display=locked?"none":"flex";
    return;
  }
  $("#composerNotice").style.display="none";
  $("#composerRow").style.display="flex";
  const f=friends.get(currentFriend), on=isOnline(currentFriend);
  $("#chatName").textContent=f?dispName(f):"";
  setAvatarEl($("#chatAvatar"),f);
  $("#chatDot").className="dot"+(on?" on":"");
  const cst=connState(currentFriend);
  const rtt=(connStates.get(currentFriend)||{}).rtt;
  const quality=on&&rtt?(" • الشبكة "+(rtt<250?"جيدة 🟢":rtt<900?"متوسطة 🟡":"ضعيفة 🔴")+" ("+rtt+"ms)"):"";
  $("#chatDot").className="dot"+(cst==="connected"?" on":cst==="reconnecting"?" reconnecting":"");
  const avDot=$("#chatAvDot");
  if(f&&f.showPresence!==false&&(cst==="connected"||cst==="reconnecting")){ avDot.style.display="block"; avDot.className="avDot"+(cst==="reconnecting"?" reconnecting":""); }
  else avDot.style.display="none";
  $("#chatState").textContent=(f&&f.blocked)?"محظور عندك"
    :cst==="reconnecting"?"انقطع — جارٍ إعادة الاتصال… 🟡"
    :on?((f&&f.showPresence===false?"آخر ظهور: مخفي":"متصل هسي")+quality)
    :miryaOn()?"وضع الميريا — اضغط اتصال وورّي صاحبك الرمز":"ما متصل هسي — حيتصل براهو أول ما يفتح التطبيق";
  $("#chatConnectBtn").style.display=on?"none":"block";
  $("#chatConnectBtn").textContent="اتصال";
  $("#voiceCallBtn").style.display="block"; $("#videoCallBtn").style.display="block";
}
async function blobURL(id){
  if(blobURLs.has(id)){ const u=blobURLs.get(id); blobURLs.delete(id); blobURLs.set(id,u); return u; }
  const b=await dbGet("blobs",id); if(!b) return null;
  const u=URL.createObjectURL(b.blob); blobURLs.set(id,u);
  while(blobURLs.size>80){ const oldest=blobURLs.keys().next().value; revokeBlobURL(oldest); }
  return u;
}
async function renderMsgs(){
  if(!currentFriend) return;
  const box=$("#chatMsgs"); const msgs=await dbByFriend(currentFriend);
  const nearBottom=box.scrollHeight-box.scrollTop-box.clientHeight<160;
  box.innerHTML="";
  for(const m of msgs){
    const d=document.createElement("div");
    if(m.kind==="call"){ d.className="sysMsg"; d.textContent=m.text; box.appendChild(d); continue; }
    d.className="bubble"+((m.from==="me"||m.senderId===me.id)?" me":"")+(m.sticker?" stickerMsg":""); d.dataset.id=m.id;
    let inner="";
    if(m.groupId&&m.senderId&&m.senderId!==me.id) inner+=`<div class="small" style="color:var(--accent);font-weight:700">${avatarHTML(personOf(m.senderId),20).replace('class="avatar','class="avatar miniAv')}${esc(m.senderName||"عضو")}${groupNickHTML(groups.get(m.groupId),m.senderId)}</div>`;
    if(m.forwarded&&!m.deleted) inner+=`<div class="fwdLabel">↪️ مُعاد توجيهها</div>`;
    if(m.replyTo) inner+=`<div class="quote">${esc(m.replyTo.name)}: ${emojify(m.replyTo.text)}</div>`;
    if(m.deleted) inner+=`<span class="deletedTxt">اتحذفت الرسالة</span>`;
    else if(m.kind==="text") inner+=emojify(m.text).replace(/\n/g,"<br>");
    else if(m.kind==="contact") inner+=`<div class="filecard"><div class="ic">👤</div><div><b>${esc(m.contact.name)}</b><br><span dir="ltr">${esc(m.contact.phone)}</span></div></div>`;
    else if(m.deleted){ /* محذوفة */ }
    else if(m.status==="deferred"){
      inner+=`<div class="filecard"><div class="ic">${m.kind==="image"?"🖼️":m.kind==="video"?"🎬":m.kind==="audio"?"🎵":"📄"}</div>
        <div style="flex:1;min-width:0">${esc(m.fileName||"ملف")}<br><span class="small">${fmtSize(m.size||0)} — ما اتنزّل عشان توفير البيانات</span></div>
        <button data-dl="${esc(m.id)}">⬇️ تنزيل</button></div>`;
    }
    else if(m.status==="receiving"||m.status==="cancelled"){
      inner+=`<div class="filecard"><div class="ic">📄</div><div>${esc(m.fileName||"ملف")}<br><span class="small">${m.status==="cancelled"?"اتلغى الإرسال":"بيصل هسي…"} <span data-proglbl="${esc(m.id)}"></span></span></div></div>
        <div class="progress" data-prog="${esc(m.id)}"><div></div></div>`;
    } else {
      const url=m.blobId?await blobURL(m.blobId):null;
      if(m.kind==="voice"&&url){
        const bars=(m.wave&&m.wave.length?m.wave:Array(28).fill(.4)).map(h=>`<i style="height:${Math.max(3,Math.min(28,Math.round((Number(h)||0)*28)))}px"></i>`).join("");
        inner+=`<div class="voiceBox" data-voice="${esc(m.id)}">
          <button class="voicePlay" title="تشغيل">▶</button>
          <div class="voiceBars">${bars}</div>
          <span class="voiceDur" data-total="${cleanNum(m.duration,86400)}">${fmtDur(m.duration||0)}</span>
          <button class="voiceSpeed" title="سرعة التشغيل">1×</button>
          <audio src="${url}" preload="metadata" style="display:none"></audio></div>`;
      }
      else if(m.kind==="image"&&url) inner+=`<img src="${url}" alt="">`;
      else if(m.kind==="video"&&url) inner+=`<video src="${url}" controls playsinline></video>`;
      else if(m.kind==="audio"&&url) inner+=`<audio src="${url}" controls></audio>`;
      if(m.caption) inner+=`<div class="caption">${emojify(m.caption)}</div>`;
      if(m.kind!=="voice"&&!m.sticker) inner+=`<div class="filecard"><div class="ic">${m.kind==="voice"?"🎤":m.kind==="image"?"🖼️":m.kind==="video"?"🎬":m.kind==="audio"?"🎵":"📄"}</div>
        <div style="flex:1;min-width:0">${esc(m.fileName||"ملف")}<br><span class="small">${fmtSize(m.size||0)}</span></div>
        ${url?`<a href="${url}" download="${esc(m.fileName||"file")}"><button>⬇️</button></a>`:""}</div>`;
      inner+=`<div class="progress" data-prog="${esc(m.id)}" style="display:none"><div></div></div>
        <div class="small" data-proglbl="${esc(m.id)}"></div>
        ${(m.from==="me"||m.senderId===me.id)?`<div class="small" data-sendstate="${esc(m.id)}">${m.read?'<span class="tickRead">اتقرت ✓✓</span>':m.status==="delivered"?"تم الإرسال ✓✓":m.status==="queued"?"بانتظار الاتصال…":""}</div>`:""}`;
    }
    const reacts=Object.values(m.reactions||{});
    if(reacts.length) inner+=`<div class="react">${reacts.map(r=>emojiHTML(r)).join(" ")}</div>`;
    const tick=(m.from==="me"||m.senderId===me.id)?((m.read||m.status==="delivered")?"✓✓":m.status==="queued"?"◷":"✓"):"";
    inner+=`<div class="meta">${m.edited&&!m.deleted?'<span class="editedMark">معدّلة</span>':""}<span>${fmtTime(m.ts)}</span><span class="${m.read?"tickRead":""}" title="${m.read?"اتقرت":""}">${tick}</span></div>`;
    d.innerHTML=inner;
    let pressTimer=null, pressMoved=false;
    d.addEventListener("pointerdown",e=>{
      pressMoved=false;
      pressTimer=setTimeout(()=>{ if(!pressMoved){ navigator.vibrate&&navigator.vibrate(30); openMsgMenu(m); } },480);
    });
    d.addEventListener("pointermove",()=>{ pressMoved=true; clearTimeout(pressTimer); });
    d.addEventListener("pointerup",()=>clearTimeout(pressTimer));
    d.addEventListener("pointercancel",()=>clearTimeout(pressTimer));
    d.addEventListener("contextmenu",e=>{ e.preventDefault(); openMsgMenu(m); });
    box.appendChild(d);
  }
  wireVoicePlayers(box);
  if(nearBottom||box.scrollTop===0) box.scrollTop=box.scrollHeight;
}


/* ============ رسائل صوتية + فيديو مباشر بالضغط المطول ============ */
function fmtDur(sec){ sec=Math.max(0,Math.round(Number(sec)||0)); return Math.floor(sec/60)+":"+String(sec%60).padStart(2,"0"); }
function wireVoicePlayers(box){
  box.querySelectorAll(".voiceBox").forEach(vb=>{
    if(vb.dataset.wired) return; vb.dataset.wired="1";
    const audio=vb.querySelector("audio"), play=vb.querySelector(".voicePlay"),
          bars=[...vb.querySelectorAll(".voiceBars i")], dur=vb.querySelector(".voiceDur"),
          speed=vb.querySelector(".voiceSpeed");
    const total=parseFloat(dur.dataset.total||"0");
    let fixingDur=false;
    audio.addEventListener("loadedmetadata",()=>{
      if(audio.duration===Infinity){ // خلل معروف في تسجيلات webm
        fixingDur=true;
        const fix=()=>{ audio.removeEventListener("timeupdate",fix); audio.currentTime=0;
          fixingDur=false; if(total) dur.textContent=fmtDur(total);
          bars.forEach(b=>b.classList.remove("on")); };
        audio.addEventListener("timeupdate",fix); audio.currentTime=1e7; } });
    play.onclick=e=>{ e.stopPropagation();
      if(fixingDur){ setTimeout(()=>play.click(),350); return; }
      document.querySelectorAll(".voiceBox audio").forEach(a=>{ if(a!==audio&&!a.paused) a.pause(); });
      if(audio.paused) audio.play().catch(()=>toast("ما قدرنا نشغّل الرسالة الصوتية في الجهاز ده."));
      else audio.pause(); };
    audio.onplay=()=>play.textContent="⏸";
    audio.onpause=()=>play.textContent="▶";
    audio.ontimeupdate=()=>{
      if(fixingDur) return;
      const d=audio.duration&&isFinite(audio.duration)?audio.duration:total;
      if(d){ const n=Math.floor(bars.length*audio.currentTime/d);
        bars.forEach((b,i)=>b.classList.toggle("on",i<n));
        dur.textContent=fmtDur(audio.currentTime); } };
    audio.onended=()=>{ play.textContent="▶"; bars.forEach(b=>b.classList.remove("on"));
      if(total) dur.textContent=fmtDur(total); };
    speed.onclick=e=>{ e.stopPropagation();
      const rates=[1,1.5,2]; const cur=rates.indexOf(audio.playbackRate);
      audio.playbackRate=rates[(cur+1)%rates.length];
      speed.textContent=audio.playbackRate+"×"; };
  });
}
let voiceRec=null;
function updateComposerButtons(){
  const has=$("#msgInput").value.trim().length>0;
  $("#sendBtn").style.display=has?"":"none";
  $("#micBtn").style.display=has?"none":"";
}

/* ============ الكاميرا والمايك: بدائل آمنة ============ */
async function getCameraStream(withAudio=false,hiRes=false){ markSystemDialog(60000);
  if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia) throw new DOMException("no mediaDevices","NotFoundError");
  const tries=[
    {video:{facingMode:{ideal:"environment"},width:{ideal:hiRes?1920:1280},height:{ideal:hiRes?1080:720}},audio:withAudio},
    {video:{facingMode:{ideal:"environment"}},audio:withAudio},
    {video:true,audio:withAudio},
  ];
  if(withAudio) tries.push({video:{facingMode:{ideal:"environment"}},audio:false},{video:true,audio:false});
  let last=null;
  for(const c of tries){ try{ return await navigator.mediaDevices.getUserMedia(c); }catch(e){ last=e;
    if(e&&(e.name==="NotAllowedError"||e.name==="SecurityError")&&!withAudio) throw e; } }
  throw last||new Error("camera");
}
function mediaAvailable(){ return !!(window.isSecureContext&&navigator.mediaDevices&&navigator.mediaDevices.getUserMedia); }
function mediaErrorText(e,what){
  const n=e&&e.name;
  if(!n&&(!window.isSecureContext||location.protocol==="file:"))
    return "ال"+what+" أحسن لما تفتح التطبيق من الرابط في كروم. هسي حنفتح ليك بديل جاهز من جهازك.";
  if(n==="NotAllowedError"||n==="SecurityError") return "إذن ال"+what+" مرفوض. فعّلو من إعدادات المتصفح للموقع ده، وجرّب تاني.";
  if(n==="NotFoundError"||n==="OverconstrainedError") return "ما لقينا "+what+" في الجهاز ده.";
  if(n==="NotReadableError"||n==="AbortError") return "ال"+what+" مشغول في تطبيق تاني — اقفلو وجرّب تاني.";
  return "ما قدرنا نفتح ال"+what+" هسي — جرّب تاني.";
}
let audioFallbackDone=null;
function audioFileFallback(onDone){
  audioFallbackDone=onDone||null;
  const pk=$("#audioPick"); pk.value=""; pk.click();
}
function nativeVideoCapture(onSend){
  const pk=$("#cameraPick"); attachKind="video";
  pk.accept="video/*"; pk.setAttribute("capture","environment"); pk.value="";
  pk.dataset.nativeVideo=onSend?"status":"chat";
  pk.click();
}
async function startVoiceRec(onDone){
  if(voiceRec) return;
  if(!mediaAvailable()||!window.MediaRecorder){ toast(mediaErrorText(null,"مايك")); audioFileFallback(onDone); return; }
  let stream;
  try{ stream=await navigator.mediaDevices.getUserMedia({audio:{channelCount:1,echoCancellation:true,noiseSuppression:true}}); }
  catch(e){ toast(mediaErrorText(e,"مايك")); if(e&&(e.name==="NotAllowedError"||e.name==="SecurityError")) audioFileFallback(onDone); return; }
  const mime=["audio/webm;codecs=opus","audio/webm","audio/mp4","audio/ogg"].find(t=>MediaRecorder.isTypeSupported(t))||"";
  const rec=new MediaRecorder(stream,{...(mime?{mimeType:mime}:{}),audioBitsPerSecond:prefs.dataSaver!==false?20000:48000});
  const chunks=[], peaks=[];
  let analyser=null;
  try{ const ctx=new (window.AudioContext||window.webkitAudioContext)();
    analyser=ctx.createAnalyser(); analyser.fftSize=512;
    ctx.createMediaStreamSource(stream).connect(analyser); }catch(e){}
  const buf=analyser?new Uint8Array(analyser.fftSize):null;
  const peakTimer=setInterval(()=>{ if(!analyser){peaks.push(.4);return;}
    analyser.getByteTimeDomainData(buf);
    let sum=0; for(const v of buf){ const d=(v-128)/128; sum+=d*d; }
    peaks.push(Math.min(1,Math.sqrt(sum/buf.length)*3.2)); },100);
  voiceRec={rec,stream,chunks,peaks,peakTimer,t0:Date.now(),locked:false,cancelled:false,onDone};
  rec.ondataavailable=e=>{ if(e.data.size) chunks.push(e.data); };
  rec.onstop=async()=>{
    clearInterval(peakTimer); stream.getTracks().forEach(t=>t.stop());
    const vr=voiceRec; voiceRec=null;
    $("#recBar").style.display="none"; $("#composerRow").style.display="";
    $("#stRecBar").style.display="none";
    $("#micBtn").classList.remove("recording"); updateComposerButtons();
    const dur=(Date.now()-vr.t0)/1000;
    if(vr.cancelled){ toast("اتلغى التسجيل "); return; }
    if(dur<0.7||!chunks.length){ toast("اضغط مطولاً على المايك عشان تسجّل "); return; }
    const type=rec.mimeType||mime||"audio/webm";
    const ext=type.includes("mp4")?"m4a":type.includes("ogg")?"ogg":"webm";
    const blob=new Blob(chunks,{type});
    const file=new File([blob],"رسالة-صوتية."+ext,{type});
    // موجة من 28 عمود
    const wave=[]; const step=Math.max(1,peaks.length/28);
    for(let i=0;i<28;i++){ const seg=peaks.slice(Math.floor(i*step),Math.floor((i+1)*step));
      wave.push(seg.length?Math.max(.12,Math.max(...seg)):.2); }
    const extra={duration:Math.round(dur*10)/10,wave};
    if(vr.onDone) await vr.onDone(file,extra);
    else await sendAttachment(file,"voice",null,extra);
  };
  rec.start(200);
  if(onDone){ $("#stRecBar").style.display="flex"; }
  else { $("#composerRow").style.display="none"; $("#recBar").style.display="flex"; }
  $("#recSendBtn").style.display="none"; $("#recHint").style.display="";
  $("#micBtn").classList.add("recording");
  navigator.vibrate&&navigator.vibrate(30);
  voiceRec.tick=setInterval(()=>{ if(voiceRec){ const t=fmtDur((Date.now()-voiceRec.t0)/1000); $("#recTime").textContent=t; $("#stRecTime").textContent=t; } },200);
  $("#recTime").textContent="0:00";
}
function stopVoiceRec(cancel){
  if(!voiceRec) return;
  voiceRec.cancelled=!!cancel; clearInterval(voiceRec.tick);
  if(voiceRec.rec.state!=="inactive") voiceRec.rec.stop();
}
function lockVoiceRec(){
  if(!voiceRec||voiceRec.locked) return;
  voiceRec.locked=true;
  $("#recHint").style.display="none"; $("#recSendBtn").style.display="";
  $("#micBtn").classList.remove("recording");
  toast("اتقفل التسجيل — اضغط إرسال لما تخلص.");
}
let vidRec=null, vidRecPending=false, vidRecCancelled=false;
async function startVidRec(onSend){
  if(vidRec) return;
  if(!mediaAvailable()||!window.MediaRecorder){ toast(mediaErrorText(null,"كاميرا")); nativeVideoCapture(onSend); return; }
  let stream; vidRecPending=true; vidRecCancelled=false;
  try{ stream=await getCameraStream(true); }
  catch(e){ vidRecPending=false; toast(mediaErrorText(e,"كاميرا")); nativeVideoCapture(onSend); return; }
  vidRecPending=false;
  if(vidRecCancelled){ stream.getTracks().forEach(t=>t.stop()); return; }
  const mime=["video/webm;codecs=vp9,opus","video/webm","video/mp4"].find(t=>MediaRecorder.isTypeSupported(t))||"";
  const rec=new MediaRecorder(stream,mime?{mimeType:mime}:undefined);
  const chunks=[];
  vidRec={rec,stream,chunks,t0:Date.now(),blob:null,onSend};
  $("#vidSendBtn").textContent=onSend?"استخدم الفيديو ده ➤":"إرسال الفيديو ➤";
  rec.ondataavailable=e=>{ if(e.data.size) chunks.push(e.data); };
  rec.onstop=()=>{
    const type=rec.mimeType||mime||"video/webm";
    vidRec.blob=new Blob(chunks,{type});
    stream.getTracks().forEach(t=>t.stop());
    const pv=$("#vidRecPreview"); pv.srcObject=null; pv.src=makeTempURL(vidRec.blob);
    pv.muted=false; pv.controls=true; pv.loop=true; pv.play().catch(()=>{});
    $("#vidRecHint").textContent="دي المعاينة — ترسلها ولا تعيد؟";
    $("#vidRecActions").style.display="flex";
    clearInterval(vidRec.tick);
  };
  const pv=$("#vidRecPreview"); pv.controls=false; pv.muted=true; pv.loop=false;
  pv.removeAttribute("src"); pv.srcObject=stream;
  $("#vidRecOverlay").style.display="flex"; $("#vidRecActions").style.display="none";
  $("#vidRecHint").textContent="بتسجّل هسي… شيل صباعك عشان توقف";
  rec.start(250); navigator.vibrate&&navigator.vibrate(30);
  vidRec.tick=setInterval(()=>{ if(vidRec) $("#vidRecTime").textContent=fmtDur((Date.now()-vidRec.t0)/1000); },200);
  $("#vidRecTime").textContent="0:00";
}
function stopVidRec(){ if(vidRecPending){ vidRecCancelled=true; return; } if(vidRec&&vidRec.rec.state!=="inactive") vidRec.rec.stop(); }
function closeVidRec(){
  if(vidRec){ clearInterval(vidRec.tick);
    if(vidRec.rec.state!=="inactive"){ vidRec.rec.onstop=null; vidRec.rec.stop(); }
    vidRec.stream.getTracks().forEach(t=>t.stop()); vidRec=null; }
  const pv=$("#vidRecPreview"); pv.pause(); pv.removeAttribute("src"); pv.srcObject=null;
  $("#vidRecOverlay").style.display="none";
}

/* ============ ربط الواجهة ============ */
function copyText(txt,what){
  if(!txt){ toast("ما في كود لسه — اعمل الكود أول."); return; }
  if(navigator.clipboard&&navigator.clipboard.writeText)
    navigator.clipboard.writeText(txt).then(()=>toast("اتنسخ "+what+" — ارسلو عبر أي وسيلة تحبها.")).catch(()=>fallbackCopy(txt));
  else fallbackCopy(txt);
}
function fallbackCopy(txt){
  const ta=document.createElement("textarea"); ta.value=txt; document.body.appendChild(ta);
  ta.select(); try{document.execCommand("copy"); toast("اتنسخ الكود ");}catch(e){toast("انسخ الكود يدوياً من الخانة.");}
  ta.remove();
}
function shareText(txt){
  if(!txt){ toast("ما في كود لسه — اعمل الكود أول."); return; }
  if(navigator.share) (markSystemDialog(),navigator.share({text:txt})).catch(()=>{});
  else copyText(txt,"الكود");
}
/* ============ لوحة الإيموجي (بيانات Unicode + أسماء عربية CLDR) ============ */
const EMOJI_CATS=[["وجوه ومشاعر","😀"],["ناس وجسم","👋"],["حيوانات وطبيعة","🐶"],["أكل وشرب","🍔"],["سفر وأماكن","🚗"],["أنشطة","⚽"],["حاجات","💡"],["رموز","🔣"],["أعلام","🏳️"]];
const EMOJI_DATA=[["😀","وجه بابتسامة عريضة","grinning face ابتسام ضحك وجه بابتسامة عريضة وجه مبتسم",0],["😃","وجه مبتسم بعينين كبيرتين","grinning face with big eyes ابتسام وجه مبتسم بعينين كبيرتين وجه مبتسم بفم مفتوح",0],["😄","وجه مبتسم بعينين باسمتين","grinning face with smiling eyes أعين مبتسمة ابتسام فم مفتوح وجه مبتسم بعينين باسمتين",0],["😁","وجه مشرق بعينين باسمتين","beaming face with smiling eyes إشراقة ابتسامة عين وجه",0],["😆","وجه مبتسم بعينين مغلقتين","grinning squinting face ابتسامة بأعين مغلقة فم مفتوح وجه مبتسم بعينين محدقتين وجه مبتسم بعينين مغلقتين",0],["😅","وجه مبتسم بفم مفتوح وعرق بارد","grinning face with sweat ابتسامة ولكن بعرق بارد عرق بارد وجه مبتسم بفم مفتوح وعرق بارد",0],["🤣","وجه ضاحك يتدحرج على الأرض","rolling on the floor laughing أرض تدحرج ضحك وجه ضاحك يتدحرج على الأرض",0],["😂","وجه بدموع فرح","face with tears of joy دموع فرح وجه وجه بدموع فرح",0],["🙂","وجه بابتسامة بسيطة","slightly smiling face ابتسامة وجه وجه بابتسامة بسيطة",0],["🙃","وجه مقلوب","upside-down face مقلوب وجه",0],["🫠","وجه يذوب","melting face اختفاء تذويب ذوبان سائل",0],["🫫","cracking face","cracking face ",0],["😉","وجه يغمز","winking face غمزة وجه يغمز",0],["😊","وجه باسم بعينين باسمتين","smiling face with smiling eyes أعين مبتسمة ابتسامة وجه وأعين وجه باسم بعينين باسمتين",0],["😇","وجه مبتسم بهالة","smiling face with halo ابتسام هالة وجه مبتسم بهالة",0],["🥰","وجه مبتسم مع ثلاثة قلوب","smiling face with hearts حب عشق وجه مبتسم مع ثلاثة قلوب يحب",0],["😍","وجه مبتسم مع عينين على شكل قلب","smiling face with heart-eyes أعين على شكل قلب حب قلب وجه مبتسم بعيون قلب",0],["🤩","وجه بعينين على شكل نجمة","star-struck أعين عينان نجمة وجه",0],["😘","وجه يرسل قبلة","face blowing a kiss قبلة وجه وجه يرسل قبلة",0],["😗","وجه يقبّل","kissing face قبلة وجه تقبيل وجه يبعث قبلة وجه يقبّل",0],["☺️","وجه مبتسم","smiling face ابتسامة وجه وجه مبتسم وجه مبتسم مفرغ",0],["😚","وجه يقبّل بعينين مغلقتين","kissing face with closed eyes أعين مغلقة تقبيل بأعين مغلقة وجه يقبّل بعينين باسمتين وجه يقبّل بعينين مغلقتين",0],["😙","وجه يقبّل بعينين باسمتين","kissing face with smiling eyes أعين مبتسمة وجه تقبيل وابتسامة وجه يقبّل بعينين باسمتين",0],["🥲","وجه مبتسم مع دمعة","smiling face with tear امتنان دمع فخور مبتسم",0],["😋","وجه يتلذذ بالطعام","face savoring food طعام لذيذ لذيذ وجه يتلذذ بالطعام وجه يستحسن الطعم",0],["😛","وجه بلسان متدلٍ","face with tongue لسان متدلٍ وجه بلسان متدلٍ",0],["😜","وجه بلسان متدلٍ وعين غامزة","winking face with tongue غمزة لسان متدلي مع غمزة مجرد تشويق وجه بلسان بارز وعين غامزة",0],["🤪","وجه غريب الشكل","zany face غريب الأطوار وجه غريب وجه غريب الشكل",0],["😝","وجه بعينين مغلقتين ولسان متدلٍ","squinting face with tongue لسان متدلي وأعين مغلقة مقزز وجه بعينين محدقتين ولسان بارز وجه بعينين مغلقتين ولسان متدلٍ",0],["🤑","وجه بلسان من مال","money-mouth face فم مال وجه وجه بلسان من مال",0],["🤗","وجه يعانق بابتسامة","smiling face with open hands عناق وجه وجه بابتسامة عناق وجه يعانق بابتسامة",0],["🤭","وجه ضاحك مع يد تغطّي الفم","face with hand over mouth وجه ضاحك مع يد تغطّي الفم",0],["🫢","وجه بعينين مفتوحتين ويد تغطّي الفم","face with open eyes and hand over mouth إحراج حيرة خوف دهشة",0],["🫣","وجه يختلس النظر","face with peeking eye اختلاس النظر تحديق مفتون وجه يختلس النظر",0],["🤫","وجه يطلب الصمت","shushing face وجه يطلب الصمت",0],["🤔","وجه يفكر","thinking face تأمل وجه وجه يفكر",0],["🫡","وجه يلقي التحيّة","saluting face تحيّة حسنًا عسكر مشمس",0],["🤐","وجه بفم مقفل","zipper-mouth face فم قفل وجه وجه بفم مقفل",0],["🤨","وجه بحاجب مرفوع","face with raised eyebrow حاجب مرفوع شاكك وجه بحاجب مرفوع يشك",0],["😐","وجه محايد","neutral face جمود حيادية لا تعليق وجه محايد",0],["😑","وجه بدون تعبير","expressionless face لا تعليق وجه بدون تعبير",0],["😶","وجه بدون فم","face without mouth بدون فم وجه بدون فم",0],["🫥","وجه محدّد بنقاط","dotted line face اختفاء خفيّ غير مرئي مكتئب",0],["😶‍🌫️","وجه في الغيوم","face in clouds رأس في الغيوم شارد الذهن وجه في الضباب وجه في الغيوم",0],["😏","وجه بابتسامة متكلفة","smirking face تكلف وجه بابتسامة متكلفة وجه متكلف",0],["😒","وجه غير مستمتع","unamused face غير سعيد وجه غير مستمتع",0],["🙄","وجه بعينين تدوران","face with rolling eyes طوافة عين وجه وجه بأعين دوارة",0],["😬","وجه متجهم","grimacing face عبوس وجه متجهم",0],["😮‍💨","وجه يزفر الهواء","face exhaling راحة زفير صفير همس",0],["🤥","وجه كاذب","lying face كذب وجه وجه كاذب",0],["🫨","وجه يهتز","shaking face اهتزاز زلزال صدمة هزة أرضية",0],["🙂‍↔️","رأس يهتز أفقياً","head shaking horizontally رأس يهتز أفقياً لا، رفض",0],["🙂‍↕️","رأس يهتز عمودياً","head shaking vertically رأس يهتز عمودياً موافقة، نعم",0],["😌","وجه مرتاح","relieved face مطمئن وجه مرتاح",0],["😔","وجه متأمل","pensive face حزين متأمل مكتئب وجه متأمل",0],["😪","وجه ناعس","sleepy face نعس وجه وجه ناعس وجه نعسان",0],["🤤","وجه بلعاب سائل","drooling face لعاب وجه وجه بلعاب سائل",0],["😴","وجه نائم","sleeping face نائم نوم وجه نائم",0],["🫩","face with bags under eyes","face with bags under eyes ",0],["😷","وجه بكمامة","face with medical mask برد كمامة كمامة طبية متوعك صحيًا",0],["🤒","وجه مع ميزان للحرارة","face with thermometer ترمومتر مريض وجه وجه بترمومتر",0],["🤕","وجه بعصابة رأس","face with head-bandage ألم جرح عصابة وجه",0],["🤢","وجه مشمئز","nauseated face اشمئزاز غثيان وجه متقزز وجه مشمئز",0],["🤮","وجه يتقيّأ","face vomiting قيء وجه يتقيأ وجه يتقيّأ يتقيأ",0],["🤧","وجه يعطس","sneezing face عطس وجه يعطس يرحمك الله يرحمكم الله",0],["🥵","وجه حار","hot face حار ضربة شمس محموم وجه بلون أحمر",0],["🥶","وجه بارد","cold face بارد تثليج رقاقات الثلج متجمد",0],["🥴","وجه مصاب بدوار","woozy face ثمل دائخ عينان غير متساويتين فم متموج",0],["😵","وجه دائخ","face with crossed-out eyes وجه دائخ وجه مصاب بالدوار",0],["😵‍💫","وجه بعينين دائختين","face with spiral eyes حلزون دائخ دوامة لولبي",0],["🤯","وجه برأس منفجر","exploding head وجه برأس منفجر",0],["🤠","وجه بقبعة راعي بقر","cowboy hat face راعي بقر قبعة وجه وجه بقبعة راعي بقر",0],["🥳","وجه محتفل","partying face احتفال بوق حفلة قبعة",0],["🥸","وجع مقنّع","disguised face أنف قناع متخفي نظارات",0],["😎","وجه مبتسم بنظارة شمس","smiling face with sunglasses ابتسامة جذاب شمس نظارة",0],["🤓","وجه عبقري","nerd face عبقري وجه",0],["🧐","وجه مع نظارة لعين واحدة","face with monocle وجه مع نظارة لعين واحدة",0],["😕","وجه حائر","confused face حيرة وجه وجه حائر",0],["🫤","وجه بفم مائل","face with diagonal mouth خائب الأمل خيبة أمل شك غير متأكّد",0],["😟","وجه قلق","worried face وجه قلق وجه منزعج",0],["🙁","وجه عابس قليلاً","slightly frowning face عابس وجه وجه عابس قليلاً",0],["☹️","وجه عابس","frowning face عبوس وجه وجه عابس",0],["😮","وجه بفم مفتوح","face with open mouth فم مفتوح وجه بفم مفتوح",0],["😯","وجه مخفوت الصوت","hushed face متفاجئ مدهوش مكتوم الصوت وجه",0],["😲","وجه مندهش","astonished face مصدوم مندهش مندهش تمامًا وجه مندهش",0],["😳","وجه متورد","flushed face متورد مصاب بدوار وجه متورد",0],["🫪","distorted face","distorted face ",0],["🥺","وجه ملتمس","pleading face توسل رحمة عيون جرو وجه ملتمس",0],["🥹","وجه يحبس دموعه","face holding back tears بكاء حزين غاضب فخور",0],["😦","وجه عابس بفم مفتوح","frowning face with open mouth عبوس عبوس بفم مفتوح فم مفتوح وجه عابس بفم مفتوح",0],["😧","وجه مكروب","anguished face تألم وجه مكروب",0],["😨","وجه خائف","fearful face مرعوب وجه خائف",0],["😰","وجه بفم مفتوح وعرق بارد","anxious face with sweat عرق بارد فم مفتوح وجه أزرق يتصبب عرقًا باردًا وجه بفم مفتوح وعرق بارد",0],["😥","وجه خيبة أمل","sad but relieved face احباط خيبة أمل وجه خيبة أمل",0],["😢","وجه يبكي","crying face حزين دموع وجه باك وجه يبكي",0],["😭","وجه يبكي بكاءً مرتفعًا","loudly crying face بكاء دموع صراخ وجه يبكي بكاءً مرتفعًا",0],["😱","وجه خائف يصرخ","face screaming in fear خوف مرعوب وجه خائف يصرخ وجه يصرخ خوفًا",0],["😖","وجه مرتبك","confounded face تائه وجه مرتبك",0],["😣","وجه جاد","persevering face جدية وجه وجه جاد",0],["😞","وجه محبط","disappointed face محبط وجه",0],["😓","وجه بعرق بارد","downcast face with sweat عرق وجه بعرق بارد وجه حزين وجه حزين متعرق",0],["😩","وجه مجهد","weary face متعب وجه ضجر وجه مجهد",0],["😫","وجه متعب","tired face وجه متعب وجه مجهد",0],["🥱","وجه متثائب","yawning face تثاؤب متعب ملل وجه متثائب",0],["😤","وجه بأنف يصدر بخارًا","face with steam from nose فوز نصر وجه وجه بأنف يصدر بخارًا",0],["😡","وجه مشتاط غضبًا","enraged face غاضب هائج وجه أحمر وجه مشتاط غضبًا",0],["😠","وجه غاضب","angry face هائج وجه غاضب",0],["🤬","وجه مع رموز على الفم","face with symbols on mouth سباب وجه مع رموز على الفم وجه يسب يشتم",0],["😈","وجه مبتسم بقرنين","smiling face with horns ابتسام قرون وجه مبتسم بقرنين",0],["👿","وجه غاضب بقرنين","angry face with horns شيطان صغير وجه وجه غاضب بقرنين",0],["💀","جمجمة","skull جسم جمجمة حدوتة وجه",0],["☠️","جمجمة بعظمتين متصالبتين","skull and crossbones جسد جمجمة جمجمة بعظمتين متصالبتين شبح",0],["💩","فضلات","pile of poo روث فضلات كومة فضلات",0],["🤡","وجه مهرج","clown face مهرج وجه",0],["👹","غول","ogre جني حدوتة غول غول ياباني",0],["👺","عفريت","goblin حدوتة عفريت عفريت ياباني وجه",0],["👻","شبح","ghost حدوتة شبح وجه",0],["👽","كائن فضائي","alien حدوتة كائن غريب كائن فضائي وجه",0],["👾","وحش غريب","alien monster حدوتة كائن فضائي وجه وحش",0],["🤖","وجه روبوت","robot إنسان آلي روبوت وجه",0],["😺","وجه قطة مبتسم بفم مفتوح","grinning cat وجه قطة وجه قطة مبتسم بفم مفتوح",0],["😸","وجه قطة مبتسم بعينين باسمتين","grinning cat with smiling eyes ابتسامة عريضة وجه قطة وجه قطة مبتسم بعينين باسمتين وجه قطة مبتسم وعيون مبتسمة",0],["😹","وجه قطة بدموع فرح","cat with tears of joy وجه قطة وجه قطة بدموع فرح",0],["😻","وجه قطة مبتسم بعينين على شكل قلب","smiling cat with heart-eyes حب وجه قطة مبتسم بعين على شكل قلب وجه قطة مبتسم بعينين على شكل قلب",0],["😼","وجه قطة بابتسامة ممتعضة","cat with wry smile ابتسامة ساخرة ساخر وجه قطة وجه قطة بابتسامة ممتعضة",0],["😽","وجه قطة تقبّل","kissing cat أعين مغلقة بوسة تقبيل وجه قطة تقبّل",0],["🙀","وجه قطة مجهد","weary cat اندهاش شديد رباه وجه قطة مجهد",0],["😿","وجه قطة يبكي","crying cat بكاء وجه قطة يبكي",0],["😾","وجه قطة عابس","pouting cat تكشير وجه قطة وجه قطة عابس",0],["🙈","قرد يحجب عينيه","see-no-evil monkey قرد قرد يحجب عينيه",0],["🙉","قرد يحجب أذنيه","hear-no-evil monkey قرد قرد يحجب أذنيه",0],["🙊","قرد يحجب الكلام","speak-no-evil monkey قرد قرد يحجب الكلام قرد يحجب كلامه",0],["💌","خطاب حب","love letter خطاب خطاب حب رسالة عليها قلب رومانسية",0],["💘","قلب وسهم","heart with arrow حب سهم قلب قلب وسهم",0],["💝","قلب عليه شريط","heart with ribbon شريطة فالنتين قلب قلب عليه شريط",0],["💖","قلب لامع","sparkling heart إثارة حب قلب لامع مشاعر",0],["💗","قلب ينمو","growing heart إثارة توتر حب قلب",0],["💓","قلب يخفق","beating heart حب خفقان قلب قلب يخفق",0],["💞","قلوب تدور حول بعضها","revolving hearts جذاب حب قلب قلوب تدور حول بعضها",0],["💕","قلبان","two hearts أحبة حب قلبان مشاعر",0],["💟","زخرفة قلب","heart decoration زخرفة قلب قلب",0],["❣️","قلب على شكل علامة تعجب","heart exclamation تعجب علامة تعجب قلب قلب على شكل علامة تعجب",0],["💔","قلب مكسور","broken heart انكسار قلب قلب مكسور مشاعر",0],["❤️‍🔥","قلب يحترق","heart on fire القلب المقدس حب حريق عشق",0],["❤️‍🩹","قلب يتعافى","mending heart قلب يتعافى",0],["❤️","قلب أحمر","red heart قلب قلب أحمر",0],["🩷","قلب وردي","pink heart إعجاب حب زهري فاتن",0],["🧡","قلب برتقالي","orange heart برتقالة قلب برتقالي",0],["💛","قلب أصفر","yellow heart أصفر قلب مشاعر",0],["💚","قلب أخضر","green heart أخضر قلب مشاعر",0],["💙","قلب أزرق","blue heart أزرق قلب مشاعر",0],["🩵","قلب أزرق فاتح","light blue heart أزرق سماوي أزرق فاتح سماوي شرشيري",0],["💜","قلب أرجواني","purple heart أرجواني قلب مشاعر",0],["🤎","قلب بني","brown heart بني قلب",0],["🖤","قلب أسود","black heart أسود شر قلب",0],["🩶","قلب رمادي","grey heart رمادي صخري فضي قلب",0],["🤍","قلب أبيض","white heart أبيض بياض قلب",0],["💋","علامة قبلة","kiss mark رومانسية شفاه علامة قبلة قبلة",0],["💯","100 درجة","hundred points 100 100 نقطة درجة",0],["💢","رمز الغضب","anger symbol رمز الغضب علامة غضب مشاعر",0],["🫯","fight cloud","fight cloud ",0],["💥","تصادم","collision تصادم رمز تصادم مشاعر هزل",0],["💫","دوار","dizzy تخيل حركة النجوم دوار مشاعر نجوم",0],["💦","عرق يتصبب","sweat droplets عرق عرق يتصبب مبلل عرقًا مشاعر",0],["💨","انطلاقة جري","dashing away انطلاقة جري جري مشاعر هرب",0],["🕳️","ثقب","hole ثقب حفرة",0],["💬","فقاعة كلام","speech balloon بالونة حوار فقاعة كلام",0],["👁️‍🗨️","عين في فقاعة كلام","eye in speech bubble شاهد عين عين في فقاعة كلام فقاعة تفسيرية",0],["🗨️","فقاعة كلام يسرى","left speech bubble حديث حوار فقاعة كلام يسرى",0],["🗯️","فقاعة غضب يمنى","right anger bubble بالون جنون غضب فقاعة",0],["💭","فقاعة أفكار","thought balloon بالونة فقاعة أفكار فكرة هزل",0],["💤","نعسان","zzz شخير مشاعر نعسان",0],["👋","تلويح باليد","waving hand تلويح تلويح باليد يد",1],["🤚","ظهر يد مرفوعة","raised back of hand ظاهر يد ظهر يد مرفوعة مرفوع",1],["🖐️","يد مرفوعة بأصابع متفرقة","hand with fingers splayed إصبع تباعد جسد يد",1],["✋","يد مرفوعة","raised hand جسد قبضة يد يد مرفوعة",1],["🖖","تحية فولكان","vulcan salute إصبع تحية فولكان جسد سبوك",1],["🫱","يد باتجاه اليمين","rightwards hand باتجاه اليمين يد يد باتجاه اليمين يمين",1],["🫲","يد باتجاه اليسار","leftwards hand باتجاه اليسار يد يد باتجاه اليسار يسار",1],["🫳","راحة يد للأسفل","palm down hand إسقاط تجاهل راحة يد للأسفل صرف",1],["🫴","راحة يد للأعلى","palm up hand إيماءة التقاط تعال راحة يد للأعلى",1],["🫷","يد تدفع يسارًا","leftwards pushing hand إيقاف انتظار دفع رفض",1],["🫸","يد تدفع يمينًا","rightwards pushing hand إيقاف انتظار دفع رفض",1],["👌","يد تشير للموافقة","ok hand علامة موافقة يد تشير للموافقة",1],["🤌","أصابع مضمومة","pinched fingers أصابع أصابع مضمومة إيماءة باليد تهكّم",1],["🤏","يد تشير بمقدار ضئيل","pinching hand كمية صغيرة مقدار صغير مقدار ضئيل يد تشير بمقدار ضئيل",1],["✌️","علامة النصر","victory hand انتصار علامة النصر مقص",1],["🤞","أصابع مشبكة","crossed fingers أصابع أصابع مشبكة حظ",1],["🫰","يد مع تقاطع السبابة والإبهام","hand with index finger and thumb crossed أموال انطباق حب غالٍ",1],["🤟","إشارة أحبك","love-you gesture أحبك إشارة أحبك بحبك",1],["🤘","إشارة قرون","sign of the horns إشارة قرون إصبع جسد قرون",1],["🤙","إشارة للاتصال","call me hand إشارة للاتصال اتصال يد",1],["👈","إصبع لليسار","backhand index pointing left إصبع إصبع لليسار السبابة",1],["👉","إصبع لليمين","backhand index pointing right إصبع إصبع لليمين السبابة",1],["👆","إصبع لأعلى","backhand index pointing up إصبع إصبع لأعلى السبابة",1],["🖕","إصبع الوسطى","middle finger إصبع إصبع الوسطى جسد يد",1],["👇","إصبع لأسفل","backhand index pointing down إصبع إصبع لأسفل السبابة",1],["☝️","سبابة يشير لأعلى","index pointing up أعلى إشارة إصبع جسد",1],["🫵","إصبع السبابة يشير إلى الناظر","index pointing at the viewer إشارة إصبع السبابة يشير إلى الناظر الناظر",1],["👍","قبول","thumbs up أعلى إبهام علامة قبول",1],["👎","رفض","thumbs down أسفل إبهام رفض علامة",1],["🫹","leftwards thumb sign","leftwards thumb sign ",1],["🫺","rightwards thumb sign","rightwards thumb sign ",1],["✊","قبضة يد مرفوعة","raised fist جسد قبضة قبضة يد مرفوعة يد",1],["👊","قبضة يد","oncoming fist قبضة يد كف يد",1],["🤛","قبضة لليسار","left-facing fist قبضة قبضة لليسار يسار",1],["🤜","قبضة لليمين","right-facing fist قبضة قبضة لليمين يمين",1],["👏","يدان تصفقان","clapping hands أيادي تصفيق علامة يدان تصفقان",1],["🙌","تشجيع","raising hands احتفال اليدان تشجيع رفع اليدين احتفالاً",1],["🫶","أيدي متشابكة على شكل قلب","heart hands أيدي متشابكة على شكل قلب",1],["👐","يدان مفتوحتان","open hands علامة علامة فتح اليدين مفتوحة يد",1],["🤲","راحتان مفتوحتان","palms up together راحتان مفتوحتان صلاة",1],["🤝","مصافحة","handshake اتفاق اجتماع مصافحة",1],["🙏","يدان مضمومتان","folded hands أداء صلاة إشارة صلاة يد",1],["✍️","يد تكتب","writing hand كتابة يد يد تكتب",1],["💅","طلاء أظافر","nail polish أظافر تهذيب أظافر طلاء أظافر مانكير",1],["🤳","صورة سيلفي","selfie سيلفي صورة سيلفي كاميرا هاتف",1],["💪","عضلة الذراع","flexed biceps عضلات عضلة الذراع قوية مرنة",1],["🦾","ذراع اصطناعية","mechanical arm إمكانية الوصول احتياجات خاصة ترقيع ذراع اصطناعية",1],["🦿","ساق اصطناعية","mechanical leg إمكانية الوصول احتياجات خاصة ترقيع ساق اصطناعية",1],["🦵","ساق","leg ركل ساق طرف",1],["🦶","قدم","foot تعثر دس رفسة ركل",1],["👂","أذن","ear أذن جسم",1],["🦻","أذن مع جهاز سمعي","ear with hearing aid أذن مع جهاز سمعي إمكانية الوصول احتياجات خاصة جهاز سمعي",1],["👃","أنف","nose أنف جسم وجه",1],["🧠","دماغ","brain دماغ ذكي",1],["🫀","عضو القلب","anatomical heart دقات القلب طب القلب عضو عضو القلب",1],["🫁","رئتان","lungs تنفّس جهاز التنفس رئتان زفير",1],["🦷","سن","tooth أسنان سن ضرس طبيب أسنان",1],["🦴","عظمة","bone عظام عظم عظمة هيكل عظمي",1],["👀","عينان","eyes عينان وجه",1],["👁️","عين","eye جسد عين",1],["👅","لسان","tongue جسم لسان وجه",1],["👄","فم","mouth جسم شفتان فم وجه",1],["🫦","عض الشفاه","biting lip خوف عض الشفاه قلق متضايق",1],["👶","رضيع","baby رضيع طفل",1],["🧒","طفل","child طفل",1],["👦","صبي","boy ذكر صبي ولد",1],["👧","فتاة","girl أنثى بنت فتاة",1],["🧑","بالغ","person بالغ شخص كبير",1],["👱","شخص أشقر","person: blond hair أشقر شخص أشقر",1],["👨","رجل","man بالغ رجل شخص كبير",1],["🧔","شخص بلحية","person: beard شخص بلحية شخص مع لحية",1],["🧔‍♂️","رجل بلحية","man: beard رجل رجل بلحية رجل مع لحية لحية",1],["🧔‍♀️","امرأة بلحية","woman: beard امرأة امرأة بلحية امرأة مع لحية لحية",1],["👨‍🦰","man: red hair","man: red hair ",1],["👨‍🦱","man: curly hair","man: curly hair ",1],["👨‍🦳","man: white hair","man: white hair ",1],["👨‍🦲","man: bald","man: bald ",1],["👩","سيدة","woman أنثى أنسة بالغة سيدة",1],["👩‍🦰","woman: red hair","woman: red hair ",1],["🧑‍🦰","person: red hair","person: red hair ",1],["👩‍🦱","woman: curly hair","woman: curly hair ",1],["🧑‍🦱","person: curly hair","person: curly hair ",1],["👩‍🦳","woman: white hair","woman: white hair ",1],["🧑‍🦳","person: white hair","person: white hair ",1],["👩‍🦲","woman: bald","woman: bald ",1],["🧑‍🦲","person: bald","person: bald ",1],["👱‍♀️","امرأة شقراء","woman: blond hair امرأة امرأة شقراء الشعر شقراء",1],["👱‍♂️","رجل أشقر","man: blond hair أشقر رجل رجل أشقر الشعر",1],["🧓","بالغ أكبر في السن","older person بالغ أكبر في السن عجوز كبير في السن",1],["👴","رجل عجوز","old man أشخاص رجل عجوز",1],["👵","سيدة عجوز","old woman أشخاص سيدة عجوز",1],["🙍","شخص عابس","person frowning إشارة شخص شخص عابس",1],["🙍‍♂️","متجهم","man frowning عبوس متجهم مقطب الجبين",1],["🙍‍♀️","متجهمة","woman frowning عبوسة متجهمة مقطبة الجبين",1],["🙎","شخص متجهم","person pouting إشارة شخص شخص متجهم",1],["🙎‍♂️","رجل عابس","man pouting رجل عابس عبوس متجهم مقطب الجبين",1],["🙎‍♀️","سيدة عابسة","woman pouting سيدة عابسة عبوسة متجهمة مقطبة الجبين",1],["🙅","إشارة رفض","person gesturing no أمر سيء إشارة رفض لا ممنوع",1],["🙅‍♂️","غير موافق","man gesturing no إشارة رفض غير موافق",1],["🙅‍♀️","غير موافقة","woman gesturing no إشارة رفض غير موافقة",1],["🙆","إشارة موافقة","person gesturing ok إشارة إشارة موافقة مضبوط وجه",1],["🙆‍♂️","موافق","man gesturing ok إشارة موافقة موافق",1],["🙆‍♀️","موافقة","woman gesturing ok إشارة موافقة موافقة",1],["💁","شخص بيد مائلة","person tipping hand أشخاص شخص بيد مائلة مساعدة معلومات",1],["💁‍♂️","رجل بيد مائلة","man tipping hand رجل بيد مائلة يد مائلة",1],["💁‍♀️","سيدة بيد مائلة","woman tipping hand سيدة بيد مائلة يد مائلة",1],["🙋","شخص يرفع يده","person raising hand إشارة رفع اليد سعادة شخص",1],["🙋‍♂️","رجل يرفع يده","man raising hand رجل يرفع يده يد مرفوعة",1],["🙋‍♀️","سيدة ترفع يدها","woman raising hand سيدة ترفع يدها يد مرفوعة",1],["🧏","شخص أصم","deaf person أذن أصم إمكانية الوصول احتياجات خاصة",1],["🧏‍♂️","رجل أصم","deaf man أصم رجل صمم",1],["🧏‍♀️","سيدة صماء","deaf woman سيدة صماء صمم",1],["🙇","شخص ينحني اعتذارًا","person bowing أسف إشارة انحناء انحناء شديد",1],["🙇‍♂️","رجل ينحني اعتذارًا","man bowing امتنان انحناء رجل ينحني رجل ينحني اعتذارًا",1],["🙇‍♀️","سيدة تنحني اعتذارًا","woman bowing أسف اعتذار امتنان انحناء",1],["🤦","شخص محبط","person facepalming إحباط راحة يد سخط شخص محبط",1],["🤦‍♂️","رجل يشعر بإحباط","man facepalming إحباط رجل يشعر بإحباط صدمة عدم تصديق",1],["🤦‍♀️","سيدة تشعر بإحباط","woman facepalming إحباط سيدة تشعر بإحباط صدمة عدم تصديق",1],["🤷","لا مبالاة","person shrugging جهل شك لا مبالاة",1],["🤷‍♂️","رجل لا يبالي","man shrugging استهجان رجل لا يبالي هز الكتف",1],["🤷‍♀️","سيدة لا تبالي","woman shrugging استهجان سيدة لا تبالي هز الكتف",1],["🧑‍⚕️","موظف بقطاع الصحة","health worker رعاية صحية طبيب معالج ممرض",1],["👨‍⚕️","عامل بقطاع الصحة","man health worker رعاية صحية طبيب عامل بقطاع الصحة معالج",1],["👩‍⚕️","عاملة بقطاع الصحة","woman health worker رعاية صحية طبيبة عاملة بقطاع الصحة معالجة",1],["🧑‍🎓","طالِب","student خريج طالب طالِب",1],["👨‍🎓","طالب","man student خريج طالب",1],["👩‍🎓","طالبة","woman student خريجة طالبة",1],["🧑‍🏫","أستاذ","teacher أستاذ مدرس معلم",1],["👨‍🏫","معلم","man teacher أستاذ أستاذ جامعي مدرس مربي",1],["👩‍🏫","معلمة","woman teacher أستاذة أستاذة جامعية مدرسة مربية",1],["🧑‍⚖️","قاضي","judge عدالة عدل قاضي",1],["👨‍⚖️","قاضٍ","man judge عدالة عدل قاضٍ",1],["👩‍⚖️","قاضية","woman judge عدالة عدل قاضية",1],["🧑‍🌾","مُزارع","farmer عامل زراعي فلاح مزارع مُزارع",1],["👨‍🌾","مزارع","man farmer عامل زراعي فلاح مزارع منسق حدائق",1],["👩‍🌾","مزارعة","woman farmer عاملة زراعية فلاحة مزارعة منسقة حدائق",1],["🧑‍🍳","طاهي","cook شيف طاه طاهي طباخ",1],["👨‍🍳","طباخ","man cook شيف طاه طباخ",1],["👩‍🍳","طباخة","woman cook شيف طاهية طباخة",1],["🧑‍🔧","خبير ميكانيكي","mechanic تاجر حرفي خبير ميكانيكي سباك",1],["👨‍🔧","ميكانيكي","man mechanic حرفي عامل ميكانيكي",1],["👩‍🔧","ميكانيكية","woman mechanic حرفية عاملة ميكانيكية",1],["🧑‍🏭","عامل في مصنع","factory worker تجميع صناعة عامل عامل في مصنع",1],["👨‍🏭","عامل مصنع","man factory worker تجميع صناعة عامل مصنع",1],["👩‍🏭","عاملة مصنع","woman factory worker تجميع صناعة عاملة مصنع",1],["🧑‍💼","موظف مكتب","office worker شركة مدير مهندس موظف",1],["👨‍💼","موظف","man office worker شركة مدير مكتب موظف",1],["👩‍💼","موظفة","woman office worker شركة مديرة مكتب موظفة",1],["🧑‍🔬","عالِم","scientist بيولوجي عالم عالِم فيزيائي",1],["👨‍🔬","عالم","man scientist بيولوجي عالم فيزيائي كيميائي",1],["👩‍🔬","عالِمة","woman scientist بيولوجية عالِمة فيزيائية كيميائية",1],["🧑‍💻","خبير تكنولوجيا","technologist تقني خبير تكنولوجيا عالم تكنولوجيا مبرمج",1],["👨‍💻","عالم تكنولوجيا","man technologist تقني خبير تكنولوجي عالم تكنولوجيا مبتكر",1],["👩‍💻","عالِمة تكنولوجيا","woman technologist تقنية خبيرة تكنولوجيا عالِمة تكنولوجيا مبرمجة",1],["🧑‍🎤","مغنّي","singer استعراضي فنان مطرب مغني",1],["👨‍🎤","مطرب","man singer مطرب مغني ممثل",1],["👩‍🎤","مطربة","woman singer مطربة مغنية ممثلة",1],["🧑‍🎨","فنان رسم","artist رسام فنان فنان رسم",1],["👨‍🎨","رسام","man artist رسام فنان",1],["👩‍🎨","رسامة","woman artist رسامة فنانة",1],["🧑‍✈️","ربان طائرة","pilot ربان طائرة طيار",1],["👨‍✈️","طيار","man pilot ربان طائرة طيار قائد طائرة",1],["👩‍✈️","ربّانة طائرة","woman pilot ربّانة طائرة قائدة طائرة",1],["🧑‍🚀","رائد الفضاء","astronaut رائد الفضاء رائد فضاء صاروخ",1],["👨‍🚀","رائد فضاء","man astronaut رائد فضاء عالم فضاء ملاح فضاء",1],["👩‍🚀","رائدة فضاء","woman astronaut رائدة فضاء ملاحة فضاء",1],["🧑‍🚒","إطفائي","firefighter إطفائي عربة إطفاء",1],["👨‍🚒","رجل إطفاء","man firefighter حريق رجل إطفاء عامل إطفاء",1],["👩‍🚒","سيدة إطفاء","woman firefighter حريق سيدة إطفاء عاملة إطفاء",1],["👮","ضابط شرطة","police officer أشخاص شرطة شرطي ضابط شرطة",1],["👮‍♂️","شرطي","man police officer شرطة شرطي ضابط",1],["👮‍♀️","شرطية","woman police officer شرطة شرطية ضابطة",1],["🕵️","شخص يحقّق","detective جاسوس شخص يحقّق مباحث",1],["🕵️‍♂️","محقّق","man detective تحقيق سري رجل مباحث مباحث محقّق",1],["🕵️‍♀️","محقّقة","woman detective تحقيق سري سيدة مباحث مباحث محقّقة",1],["💂","حارس","guard حارس خفير",1],["💂‍♂️","رجل حراسة","man guard حارس خفير رجل حراسة",1],["💂‍♀️","حارسة","woman guard حارسة خفيرة",1],["🥷","نينجا","ninja خفي متخفي محارب نينجا",1],["👷","شخص يعمل في البناء","construction worker أشخاص بناء شخص يعمل في البناء عامل",1],["👷‍♂️","عامل بناء","man construction worker بناء تشييد عامل",1],["👷‍♀️","عاملة بناء","woman construction worker بناء تشييد عاملة",1],["🫅","شخص يرتدي تاجاً","person with crown شخص يرتدي تاجاً",1],["🤴","أمير","prince أمير برنس",1],["👸","أميرة","princess أشخاص أميرة حدوتة",1],["👳","رجل بعمامة","person wearing turban أشخاص رجل بعمامة رجل يرتدي عمامة عمامة",1],["👳‍♂️","رجل يرتدي عمامة","man wearing turban رجل رجل يرتدي عمامة عمامة",1],["👳‍♀️","سيدة ترتدي عمامة","woman wearing turban سيدة سيدة ترتدي عمامة عمامة",1],["👲","رجل بعمامة صينية","person with skullcap أشخاص رجل بعمامة صينية رجل يرتدي قبعة غوا بي ماو",1],["🧕","امرأة محجّبة","woman with headscarf امرأة محجّبة",1],["🤵","شخص ببدلة رسمية","person in tuxedo شخص شخص ببدلة رسمية شخص بملابس سهرة شخص في بدلة رسمية",1],["🤵‍♂️","رجل يرتدي بدلة رسمية","man in tuxedo بدلة رسمية رجل رجل في بدلة رسمية رجل يرتدي بدلة رسمية",1],["🤵‍♀️","امرأة ببدلة رسمية","woman in tuxedo امرأة امرأة ببدلة رسمية امرأة ترتدي بدلة رسمية بدلة رسمية",1],["👰","عروس بطرحة","person with veil أشخاص حجاب زفاف عروس بحجاب",1],["👰‍♂️","رجل بطرحة","man with veil رجل رجل بطرحة رجل يرتدي طرحة طرحة",1],["👰‍♀️","امرأة بطرحة","woman with veil امرأة امرأة بطرحة امرأة ترتدي طرحة طرحة",1],["🤰","امرأة حامل","pregnant woman امرأة حامل",1],["🫃","رجل حامل","pregnant man بطن حامل رجل حامل ممتلئ",1],["🫄","شخص حامل","pregnant person بطن حامل شخص حامل ممتلئ",1],["🤱","رضاعة","breast-feeding أمومة رضاعة رضيع",1],["👩‍🍼","امرأة تُرضع طفلاً","woman feeding baby امرأة امرأة تُرضع طفلاً رضاعة رضيع",1],["👨‍🍼","رجل يُرضع طفلاً","man feeding baby رجل رجل يُرضع طفلاً رضاعة رضيع",1],["🧑‍🍼","شخص يُرضع طفلاً","person feeding baby رضاعة رضيع شخص شخص يُرضع طفلاً",1],["👼","طفل ملاك","baby angel حدوتة طفل ملاك ملاك وجه",1],["🎅","بابا نويل","santa claus بابا نويل سانتا سانتا كلوز عيد الميلاد",1],["🤶","سيدة سانتا كلوز","mrs. claus أم سانتا كلوز سيدة سانتا كلوز كريسماس",1],["🧑‍🎄","كلوز","mx claus عيد الميلاد كلوز",1],["🦸","بطل خارق","superhero بطل بطل خارق بطلة طيب",1],["🦸‍♂️","بطل خارق رجل","man superhero بطل بطل خارق رجل رجل طيب",1],["🦸‍♀️","بطلة خارقة","woman superhero بطل بطلة بطلة خارقة سيدة",1],["🦹","شرير خارق","supervillain جريمة شر شرير شرير خارق",1],["🦹‍♂️","شرير خارق رجل","man supervillain جريمة رجل شر شرير",1],["🦹‍♀️","شريرة خارقة","woman supervillain جريمة شر شريرة شريرة خارقة",1],["🧙","سحرة","mage سحرة",1],["🧙‍♂️","ساحر","man mage ساحر",1],["🧙‍♀️","ساحرة","woman mage ساحرة",1],["🧚","جنيّة خيالية","fairy جنيّة جنيّة خيالية",1],["🧚‍♂️","جنّي","man fairy جنّي",1],["🧚‍♀️","جنّية","woman fairy جنّية",1],["🧛","مصّاص دماء","vampire مصّاص دماء",1],["🧛‍♂️","مصاص دماء","man vampire مصاص دماء",1],["🧛‍♀️","مصّاصة دماء","woman vampire مصّاصة دماء",1],["🧜","مخلوق بحري بجسد بشري وذيل سمكة","merperson كائن بحري بجسد بشري وذيل سمكة مخلوق بحري بجسد بشري وذيل سمكة",1],["🧜‍♂️","مخلوق له جسد رجل وذيل سمكة","merman مخلوق له جسد رجل وذيل سمكة",1],["🧜‍♀️","حورية بحر","mermaid حورية بحر عروسة البحر",1],["🧝","جنّي صغير","elf إلف إيلف جنّي صغير كائن سحري",1],["🧝‍♂️","جنّي صغير ذكر","man elf جنّي صغير ذكر ذكر إلف ذكر إيلف كائن سحري",1],["🧝‍♀️","جنيّة صغيرة","woman elf أنثى إلف أنثى إيلف جنيّة صغيرة كائن سحري",1],["🧞","مارد سحري","genie مارد سحري",1],["🧞‍♂️","مارد","man genie مارد",1],["🧞‍♀️","ماردة","woman genie ماردة",1],["🧟","زومبي","zombie زومبي",1],["🧟‍♂️","رجل زومبي","man zombie رجل زومبي",1],["🧟‍♀️","امرأة زومبي","woman zombie امرأة زومبي",1],["🧌","الترول","troll الترول",1],["🫈","hairy creature","hairy creature ",1],["💆","شخص يحصل على مساج","person getting massage شخص يحصل على مساج صالون مساج",1],["💆‍♂️","تدليك لرجل","man getting massage تدليك تدليك لرجل مساج",1],["💆‍♀️","تدليك لسيدة","woman getting massage تدليك تدليك لسيدة مساج",1],["💇","شخص يُقص شعره","person getting haircut جمال شخص يُقص شعره صالون تجميل",1],["💇‍♂️","يقص شعره","man getting haircut قص شعر يقص شعره",1],["💇‍♀️","تقص شعرها","woman getting haircut تقص شعرها قص شعر",1],["🚶","شخص يسير","person walking سير شخص يسير مشي",1],["🚶‍♂️","سائر","man walking سائر ماشٍ مترجل",1],["🚶‍♀️","سائرة","woman walking سائرة ماشية مترجلة",1],["🚶‍➡️","person walking facing right","person walking facing right ",1],["🚶‍♀️‍➡️","woman walking facing right","woman walking facing right ",1],["🚶‍♂️‍➡️","man walking facing right","man walking facing right ",1],["🧍","شخص واقف","person standing شخص واقف واقف وقوف يقف",1],["🧍‍♂️","رجل واقف","man standing رجل واقف وقوف يقف",1],["🧍‍♀️","سيدة واقفة","woman standing تقف سيدة واقفة وقوف",1],["🧎","شخص جالس على ركبتيه","person kneeling ركبة ركبتان ركبتين ركوع",1],["🧎‍♂️","رجل جالس على ركبتيه","man kneeling رجل رجل جالس على ركبتيه ركبة ركبتان",1],["🧎‍♀️","سيدة جالسة على ركبتيها","woman kneeling ركبة ركبتان ركبتين ركوع",1],["🧎‍➡️","person kneeling facing right","person kneeling facing right ",1],["🧎‍♀️‍➡️","woman kneeling facing right","woman kneeling facing right ",1],["🧎‍♂️‍➡️","man kneeling facing right","man kneeling facing right ",1],["🧑‍🦯","شخص مع عصا سير","person with white cane أعمى احتياجات خاصة شخص مع عصا سير ضرير",1],["🧑‍🦯‍➡️","person with white cane facing right","person with white cane facing right ",1],["👨‍🦯","رجل بعصا سير","man with white cane أعمى إمكانية الوصول احتياجات خاصة رجل",1],["👨‍🦯‍➡️","man with white cane facing right","man with white cane facing right ",1],["👩‍🦯","سيدة بعصا سير","woman with white cane إمكانية الوصول احتياجات خاصة سيدة سيدة بعصا سير",1],["👩‍🦯‍➡️","woman with white cane facing right","woman with white cane facing right ",1],["🧑‍🦼","شخص على كرسي متحرك كهربائي","person in motorized wheelchair احتياجات خاصة شخص على كرسي متحرك كهربائي كرسي متحرك",1],["🧑‍🦼‍➡️","person in motorized wheelchair facing right","person in motorized wheelchair facing right ",1],["👨‍🦼","رجل على كرسي متحرك كهربائي","man in motorized wheelchair إمكانية الوصول احتياجات خاصة رجل رجل على كرسي متحرك كهربائي",1],["👨‍🦼‍➡️","man in motorized wheelchair facing right","man in motorized wheelchair facing right ",1],["👩‍🦼","سيدة على كرسي متحرك كهربائي","woman in motorized wheelchair إمكانية الوصول احتياجات خاصة سيدة سيدة على كرسي متحرك كهربائي",1],["👩‍🦼‍➡️","woman in motorized wheelchair facing right","woman in motorized wheelchair facing right ",1],["🧑‍🦽","شخص على كرسي متحرك يدوي","person in manual wheelchair احتياجات خاصة شخص على كرسي متحرك يدوي كرسي متحرك",1],["🧑‍🦽‍➡️","person in manual wheelchair facing right","person in manual wheelchair facing right ",1],["👨‍🦽","رجل على كرسي متحرك يدوي","man in manual wheelchair إمكانية الوصول احتياجات خاصة رجل رجل على كرسي متحرك يدوي",1],["👨‍🦽‍➡️","man in manual wheelchair facing right","man in manual wheelchair facing right ",1],["👩‍🦽","سيدة على كرسي متحرك يدوي","woman in manual wheelchair إمكانية الوصول احتياجات خاصة سيدة سيدة على كرسي متحرك يدوي",1],["👩‍🦽‍➡️","woman in manual wheelchair facing right","woman in manual wheelchair facing right ",1],["🏃","شخص يجري","person running رياضة شخص يجري ماراثون",1],["🏃‍♂️","راكض","man running راكض يجري يركض يعدو",1],["🏃‍♀️","راكضة","woman running تجري تركض تعدو راكضة",1],["🏃‍➡️","person running facing right","person running facing right ",1],["🏃‍♀️‍➡️","woman running facing right","woman running facing right ",1],["🏃‍♂️‍➡️","man running facing right","man running facing right ",1],["🧑‍🩰","ballet dancer","ballet dancer ",1],["💃","راقصة","woman dancing أشخاص راقصة رقص",1],["🕺","رجل يرقص","man dancing راقص رجل رجل يرقص",1],["🕴️","رجل أعمال يرتقي","person in suit levitating أعمال بدلة رجل رجل أعمال يرتقي",1],["👯","شخصان يرقصان","people with bunny ears أذن أرنبية أشخاص امرأة بنات راقصة",1],["👯‍♂️","رجلان يرقصان","men with bunny ears حفل رجلان يرقصان رقص",1],["👯‍♀️","امرأتان ترقصان","women with bunny ears امرأتان ترقصان حفل رقص",1],["🧖","شخص في حمّام بخار","person in steamy room شخص في حمّام بخار",1],["🧖‍♂️","رجل في حمّام بخار","man in steamy room رجل في حمّام بخار",1],["🧖‍♀️","امرأة في حمّام بخار","woman in steamy room امرأة في حمّام بخار",1],["🧗","شخص يتسلّق","person climbing شخص يتسلّق",1],["🧗‍♂️","رجل يتسلّق","man climbing رجل يتسلّق",1],["🧗‍♀️","امرأة تتسلّق","woman climbing امرأة تتسلّق",1],["🤺","مبارز","person fencing رياضة سيف شخص مبارز",1],["🏇","سباق خيول","horse racing حصان سباق سباق خيول",1],["⛷️","متزلّج على الثلج","skier تزحلق جليد متزلّج على الثلج",1],["🏂","متزلج","snowboarder تزلج رياضة لوح تزلج متزلج",1],["🏌️","شخص يلعب غولف","person golfing شخص يلعب غولف غولف كرة",1],["🏌️‍♂️","لاعب غولف","man golfing غولف لاعب غولف",1],["🏌️‍♀️","لاعبة غولف","woman golfing غولف لاعبة غولف",1],["🏄","شخص يركب الأمواج","person surfing رياضة شخص يركب أمواج شخص يركب الأمواج",1],["🏄‍♂️","راكب أمواج","man surfing تزلج راكب أمواج ركوب أمواج",1],["🏄‍♀️","راكبة أمواج","woman surfing راكبة أمواج ركوب أمواج سيدة",1],["🚣","شخص يجدف بزورق","person rowing boat شخص يجدف بزورق قارب مركبة",1],["🚣‍♂️","رجل يجدف بقارب","man rowing boat تجديف رجل يجدف بقارب قارب",1],["🚣‍♀️","سيدة تجدف بقارب","woman rowing boat تجديف سيدة تجدف بقارب قارب",1],["🏊","شخص يسبح","person swimming رياضة سباحة شخص يسبح",1],["🏊‍♂️","سباح","man swimming سباح يسبح يعوم",1],["🏊‍♀️","سبَّاحة","woman swimming تسبح تعوم سبَّاحة",1],["⛹️","شخص وكرة","person bouncing ball شخص وكرة كرة",1],["⛹️‍♂️","رجل وكرة","man bouncing ball رجل وكرة كرة",1],["⛹️‍♀️","سيدة وكرة","woman bouncing ball سيدة وكرة كرة",1],["🏋️","شخص يرفع أثقال","person lifting weights أثقال رفع شخص يرفع أثقال",1],["🏋️‍♂️","رافع أثقال","man lifting weights رافع أثقال رفع أثقال",1],["🏋️‍♀️","رافعة أثقال","woman lifting weights رافعة أثقال رفع أثقال",1],["🚴","شخص يركب دراجة","person biking دراجة شخص يركب دراجة",1],["🚴‍♂️","راكب دراجة","man biking دراج دراجة راكب دراجة",1],["🚴‍♀️","راكبة دراجة","woman biking دراجة راكبة دراجة",1],["🚵","شخص يركب دراجة في الجبال","person mountain biking جبال دراجة شخص يركب دراجة في الجبال",1],["🚵‍♂️","متسلق جبال بدراجة","man mountain biking جبال دراجة صعود متسلق جبال بدراجة",1],["🚵‍♀️","متسلقة جبال بدراجة","woman mountain biking جبال دراجة صعود متسلقة جبال بدراجة",1],["🤸","شخص يؤدي حركة العجلة","person cartwheeling جمباز حركة العجلة رياضة شخص",1],["🤸‍♂️","رجل يفعل حركة العجلة","man cartwheeling جمباز رجل يفعل حركة العجلة رياضة عجلة",1],["🤸‍♀️","سيدة تفعل حركة العجلة","woman cartwheeling جمباز رياضة سيدة تفعل حركة العجلة عجلة",1],["🤼","مصارعون","people wrestling رياضة شخص مصارع مصارعة",1],["🤼‍♂️","مصارعة رجال","men wrestling رياضة مصارعة مصارعة رجال",1],["🤼‍♀️","مصارعة سيدات","women wrestling رياضة مصارعة مصارعة سيدات",1],["🤽","شخص يلعب كرة ماء","person playing water polo رياضة شخص شخص يلعب كرة ماء كرة ماء",1],["🤽‍♂️","لاعب كرة ماء","man playing water polo رياضة كرة ماء لاعب كرة ماء",1],["🤽‍♀️","لاعبة كرة ماء","woman playing water polo رياضة كرة ماء لاعبة كرة ماء",1],["🤾","شخص يلعب كرة يد","person playing handball رياضة شخص شخص يلعب كرة يد كرة",1],["🤾‍♂️","لاعب كرة يد","man playing handball رياضة كرة يد لاعب كرة يد",1],["🤾‍♀️","لاعبة كرة يد","woman playing handball رياضة كرة يد لاعبة كرة يد",1],["🤹","شخص يؤدي ألعابًا بهلوانية","person juggling بهلوان توازن شخص يؤدي ألعابًا بهلوانية مهارة",1],["🤹‍♂️","لاعب قذف الكرات","man juggling خدع لاعب قذف الكرات مهام متعددة",1],["🤹‍♀️","لاعبة قذف كرات","woman juggling خدع لاعبة قذف كرات مهام متعددة",1],["🧘","شخص متربّع","person in lotus position شخص متربّع",1],["🧘‍♂️","رجل متربّع","man in lotus position رجل متربّع",1],["🧘‍♀️","امرأة متربّعة","woman in lotus position امرأة متربّعة",1],["🛀","شخص يستحم","person taking bath حوض استحمام شخص يستحم",1],["🛌","شخص على سرير","person in bed شخص على سرير فندق نوم",1],["🧑‍🤝‍🧑","أشخاص يمسكون بأيدي بعضهم","people holding hands أشخاص أشخاص يمسكون بأيدي بعضهم أيدي زوجان",1],["👭","امرأتان تمسكان بيد بعضهما","women holding hands أشخاص امرأتان تمسكان بيد بعضهما زوج يد بيد",1],["👫","رجل وامرأة يمسكان بيد بعضهما","woman and man holding hands أشخاص رجل وامرأة يمسكان بيد بعضهما زوج يد بيد",1],["👬","رجلان يمسكان بيد بعضهما","men holding hands أشخاص رجلان يمسكان بيد بعضهما زوج يد بيد",1],["💏","قبلة","kiss أشخاص تقبيل رومانسية قبلة",1],["👩‍❤️‍💋‍👨","kiss: woman, man","kiss: woman, man ",1],["👨‍❤️‍💋‍👨","kiss: man, man","kiss: man, man ",1],["👩‍❤️‍💋‍👩","kiss: woman, woman","kiss: woman, woman ",1],["💑","زوج وقلب","couple with heart أشخاص رومانسية زوج وقلب قلب",1],["👩‍❤️‍👨","couple with heart: woman, man","couple with heart: woman, man ",1],["👨‍❤️‍👨","couple with heart: man, man","couple with heart: man, man ",1],["👩‍❤️‍👩","couple with heart: woman, woman","couple with heart: woman, woman ",1],["👨‍👩‍👦","family: man, woman, boy","family: man, woman, boy ",1],["👨‍👩‍👧","family: man, woman, girl","family: man, woman, girl ",1],["👨‍👩‍👧‍👦","family: man, woman, girl, boy","family: man, woman, girl, boy ",1],["👨‍👩‍👦‍👦","family: man, woman, boy, boy","family: man, woman, boy, boy ",1],["👨‍👩‍👧‍👧","family: man, woman, girl, girl","family: man, woman, girl, girl ",1],["👨‍👨‍👦","family: man, man, boy","family: man, man, boy ",1],["👨‍👨‍👧","family: man, man, girl","family: man, man, girl ",1],["👨‍👨‍👧‍👦","family: man, man, girl, boy","family: man, man, girl, boy ",1],["👨‍👨‍👦‍👦","family: man, man, boy, boy","family: man, man, boy, boy ",1],["👨‍👨‍👧‍👧","family: man, man, girl, girl","family: man, man, girl, girl ",1],["👩‍👩‍👦","family: woman, woman, boy","family: woman, woman, boy ",1],["👩‍👩‍👧","family: woman, woman, girl","family: woman, woman, girl ",1],["👩‍👩‍👧‍👦","family: woman, woman, girl, boy","family: woman, woman, girl, boy ",1],["👩‍👩‍👦‍👦","family: woman, woman, boy, boy","family: woman, woman, boy, boy ",1],["👩‍👩‍👧‍👧","family: woman, woman, girl, girl","family: woman, woman, girl, girl ",1],["👨‍👦","family: man, boy","family: man, boy ",1],["👨‍👦‍👦","family: man, boy, boy","family: man, boy, boy ",1],["👨‍👧","family: man, girl","family: man, girl ",1],["👨‍👧‍👦","family: man, girl, boy","family: man, girl, boy ",1],["👨‍👧‍👧","family: man, girl, girl","family: man, girl, girl ",1],["👩‍👦","family: woman, boy","family: woman, boy ",1],["👩‍👦‍👦","family: woman, boy, boy","family: woman, boy, boy ",1],["👩‍👧","family: woman, girl","family: woman, girl ",1],["👩‍👧‍👦","family: woman, girl, boy","family: woman, girl, boy ",1],["👩‍👧‍👧","family: woman, girl, girl","family: woman, girl, girl ",1],["🗣️","رأس تتحدث","speaking head تحدث رأس رأس تتحدث نطق",1],["👤","صورة ظلية","bust in silhouette أشخاص صورة صورة ظلية",1],["👥","صورتان ظليتان","busts in silhouette أشخاص صورتان صورتان ظليتان",1],["🫂","شخصان يتعانقان","people hugging ترحيب توديع شخصان يتعانقان شكر",1],["👪","أسرة","family أب أسرة أشخاص أم",1],["🧑‍🧑‍🧒","أسرة: بالغ، بالغة، طفل","family: adult, adult, child أسرة: بالغ، بالغة، طفل",1],["🧑‍🧑‍🧒‍🧒","أسرة: بالغ، بالغة، طفل، طفلة","family: adult, adult, child, child أسرة: بالغ، بالغة، طفل، طفلة",1],["🧑‍🧒","أسرة: بالغ، طفل","family: adult, child أسرة: بالغ، طفل",1],["🧑‍🧒‍🧒","أسرة: بالغ، طفل، طفلة","family: adult, child, child أسرة: بالغ، طفل، طفلة",1],["👣","أثر قدمين","footprints أثر قدم أثر قدمين جسم خطى",1],["🫆","fingerprint","fingerprint ",1],["🐵","وجه قرد","monkey face حيوان قرد وجه",2],["🐒","قرد","monkey حيوان قرد",2],["🦍","غوريلا","gorilla حيوان غوريلا",2],["🦧","إنسان الغاب","orangutan إنسان الغاب قرد",2],["🐶","وجه كلب","dog face حيوان كلب وجه",2],["🐕","كلب","dog حيوان كلب",2],["🦮","كلب دليل","guide dog أعمى إرشاد إمكانية الوصول احتياجات خاصة",2],["🐕‍🦺","كلب مساعدة","service dog أعمى إمكانية الوصول احتياجات خاصة خدمة",2],["🐩","بودل","poodle بودل حيوان كلب",2],["🐺","وجه ذئب","wolf حيوان ذئب وجه",2],["🦊","وجه ثعلب","fox ثعلب حيوان وجه",2],["🦝","راكون","raccoon راقون راكون فضولي ماكر",2],["🐱","وجه قطة","cat face حيوان قطة وجه",2],["🐈","قطة","cat حيوان قطة",2],["🐈‍⬛","هرّ أسود","black cat أسود سوداء سيئ الحظ قطة",2],["🦁","وجه أسد","lion أسد برج وجه",2],["🐯","وجه نمر","tiger face حيوان نمر وجه نمر",2],["🐅","نمر","tiger حيوان نمر",2],["🐆","فهد","leopard حيوان فهد",2],["🐴","وجه حصان","horse face حصان حيوان وجه",2],["🫎","أيّل","moose أيّل ثديات حيوان قرون",2],["🫏","حمار","donkey بغل ثديات جحش حمار",2],["🐎","حصان","horse حصان حيوان",2],["🦄","وجه أحادي قرن","unicorn أحادي القرن وجه وجه أحادي قرن",2],["🦓","حمار وحشي","zebra حمار وحشي",2],["🦌","غزال","deer حيوان غزال",2],["🦬","ثور أمريكي","bison بايسن ثور ثور أمريكي جاموس",2],["🐮","وجه بقرة","cow face بقرة حيوان وجه",2],["🐂","ثور","ox ثور حيوان",2],["🐃","جاموس مائي","water buffalo جاموس مائي جاموسة حيوان",2],["🐄","بقرة","cow بقرة حيوان",2],["🐷","وجه خنزير","pig face حيوان خنزير وجه",2],["🐖","خنزير","pig حيوان خنزير",2],["🐗","خنزير بري","boar حيوان خنزير بري",2],["🐽","أنف خنزير","pig nose أنف حيوان خنزير وجه",2],["🐏","كبش","ram حيوان كبش",2],["🐑","خروف","ewe حيوان خروف",2],["🐐","معزة","goat حيوان معزة",2],["🐪","جمل وحيد السنام","camel جمل وحيد السنام حيوان سنام",2],["🐫","جمل ثنائي السنام","two-hump camel جمل ثنائي السنام حيوان سنام",2],["🦙","لاما","llama ألباكا ألبكة صوف غوناق",2],["🦒","زرافة","giraffe زرافة",2],["🐘","فيل","elephant حيوان فيل",2],["🦣","ماموث","mammoth أنياب صوف ضخم فيل",2],["🦏","وحيد القرن","rhinoceros حيوان وحيد القرن",2],["🦛","فرس النهر","hippopotamus برنيق جاموس البحر سيد قشطة فرس النهر",2],["🐭","وجه فأر","mouse face حيوان فأر وجه",2],["🐁","فأر","mouse حيوان فأر",2],["🐀","جرذ","rat جرذ حيوان فأر كبير",2],["🐹","وجه حيوان الهمستر","hamster حيوان همستر وجه وجه حيوان الهمستر",2],["🐰","وجه أرنب","rabbit face أرنب حيوان وجه",2],["🐇","أرنب","rabbit أرنب حيوان",2],["🐿️","سنجاب","chipmunk سنجاب",2],["🦫","سمّور","beaver سد سمّور قندس",2],["🦔","قنفد","hedgehog قنفد",2],["🦇","خفاش","bat حيوان خفاش",2],["🐻","وجه دب","bear حيوان دب وجه",2],["🐻‍❄️","دب قطبي","polar bear أبيض القطب الشمالي دب دب قطبي",2],["🐨","دب كوالا","koala حيوان دب كوالا",2],["🐼","وجه باندا","panda باندا حيوان وجه",2],["🦥","كسلان","sloth بطيء كسلان كسول",2],["🦦","قندس","otter ثعلب الماء صيد قندس",2],["🦨","ظربان","skunk ظربان مقرف مقزز",2],["🦘","كنغر","kangaroo أستراليا جراب جيب قفز",2],["🦡","غرير","badger أبو كعب ابن عرس رائحة كريهة غرير",2],["🐾","آثار حوافر","paw prints آثار آثار حوافر حيوان",2],["🦃","ديك رومي","turkey حبش ديك رومي رومي",2],["🐔","دجاجة","chicken دجاج دجاجة طائر فرخة",2],["🐓","ديك","rooster ديك طائر",2],["🐣","كتكوت خارج البيضة","hatching chick حيوان فقس كتكوت كتكوت خارج البيضة",2],["🐤","كتكوت صغير","baby chick طائر كتكوت كتكوت صغير",2],["🐥","كتكوت صغير بوجه للأمام","front-facing baby chick طائر كتكوت صغير بوجه للأمام",2],["🐦","طائر","bird طائر عصفور",2],["🐧","بطريق","penguin بطريق طائر",2],["🕊️","حمامة","dove حمامة سلام طائر",2],["🦅","نسر","eagle طائر نسر",2],["🦆","بطة","duck بطة طائر",2],["🦢","إوزة","swan إوز إوز عراقي إوزة بجعة",2],["🦉","بومة","owl بومة طائر",2],["🦤","طائر الدودو","dodo حيوان منقرض ضخم طائر طائر الدودو",2],["🪶","ريشة","feather تحليق خفيف ريشة طائر",2],["🦩","فلامينغو","flamingo استوائي فلامينغو مبهج مبهرج",2],["🦚","طاووس","peacock طائر طاووس طاووسة فتباهي",2],["🦜","ببغاء","parrot أصوات ببغاء تقليد طائر",2],["🪽","جناح","wing أساطير جناح طائر طيران",2],["🐦‍⬛","طائر أسود","black bird أسود طائر غداف غراب",2],["🪿","إوزّة","goose إوز إوزّة ساذج صياح",2],["🐦‍🔥","العنقاء","phoenix العنقاء خيال، طائر النار، انبعاث، تناسخ",2],["🐸","وجه ضفدع","frog حيوان ضفدع وجه",2],["🐊","تمساح","crocodile تمساح حيوان",2],["🐢","سلحفاة","turtle حيوان سلحفاة",2],["🦎","سحلية","lizard زواحف سحلية",2],["🐍","ثعبان","snake ثعبان حية",2],["🐲","وجه تنين","dragon face تنين حيوان وجه",2],["🐉","تنين","dragon تنين حيوان",2],["🦕","ديناصور صوروبودا","sauropod ديناصور صوروبودا",2],["🦖","التيرانوصور","t-rex التيرانوصور",2],["🐳","حوت بنافورة","spouting whale حوت حوت بنافورة حيوان نافورة",2],["🐋","حوت","whale حوت حيوان",2],["🐬","دولفين","dolphin حيوان دولفين",2],["🫍","orca","orca ",2],["🦭","فقمة","seal أسد البحر عجل البحر فقمة كلب البحر",2],["🐟","سمكة","fish برج حيوان سمكة",2],["🐠","سمكة استوائية","tropical fish حيوان سمكة سمكة استوائية",2],["🐡","سمكة منتفخة","blowfish حيوان سمكة سمكة منتفخة",2],["🦈","سمكة قرش","shark سمكة قرش قرش",2],["🐙","أخطبوط","octopus أخطبوط حيوان",2],["🐚","صدفة حلزونية","spiral shell حيوان صدفة حلزونية",2],["🪸","مرجان","coral المحيط شعب مرجانية مرجان",2],["🪼","قنديل بحر","jellyfish ألم بحري قنديل بحر لافقري",2],["🦀","سرطان","crab برج سرطان",2],["🦞","كركند","lobster بيسك جراد البحر حساء بيسك كركند",2],["🦐","جمبري","shrimp جمبري طعام محار",2],["🦑","حبار","squid حبار طعام",2],["🦪","محار","oyster صدف غطس لؤلؤ محار",2],["🐌","حلزون","snail حلزون حيوان قوقع",2],["🦋","فراشة","butterfly جمال حشرة فراشة",2],["🫌","monarch butterfly","monarch butterfly ",2],["🐛","بق","bug أم أربعة وأربعين بق يرقانة حيوان",2],["🐜","نملة","ant حيوان نملة",2],["🐝","نحلة","honeybee حيوان عسل نحل نحل نحلة",2],["🪲","خنفساء","beetle حشرة خنفساء",2],["🐞","دعسوقة","lady beetle حشرة خنفساء دعسوقة",2],["🦗","جدجد","cricket جدجد",2],["🪳","صرصور","cockroach جدجد حشرة صرصور",2],["🕷️","عنكبوت","spider حشرة عنكبوت",2],["🕸️","شبكة عنكبوت","spider web شبكة عنكبوت",2],["🦂","عقرب","scorpion برج عقرب",2],["🦟","بعوضة","mosquito بعوضة حشرة فيروس مرض",2],["🪰","ذبابة","fly حشرة ذبابة عفن مرض",2],["🪱","دودة","worm بريمة دودة دودة أرض دودة علقية",2],["🦠","جرثومة","microbe أميبا بكتيريا جرثوم جرثومة",2],["💐","باقة زهور","bouquet باقة زهور رومانسية ورد",2],["🌸","زهرة الكرز","cherry blossom زهرة زهرة الكرز",2],["💮","وردة بيضاء","white flower زهور طابع وردة بيضاء",2],["🪷","لوتس","lotus البوذية الهند الهندوسية زهرة",2],["🏵️","وردية","rosette نبات وردية",2],["🌹","وردة","rose زهرة وردة",2],["🥀","وردة ذابلة","wilted flower ذابلة زهرة وردة ذابلة",2],["🌺","كركديه","hibiscus زهرة كركديه",2],["🌻","دوار الشمس","sunflower دوار الشمس عباد الشمس",2],["🌼","زهرة","blossom زهرة",2],["🌷","زهرة التوليب","tulip زهرة زهرة التوليب",2],["🪻","زهرة الياقوتية","hyacinth القلنسوة الزرقاء ترمس خزامة زهرة",2],["🌱","شتلة","seedling شتلة نبتة",2],["🪴","نبتة في وعاء","potted plant بدون فائدة رعاية زراعة ممل",2],["🌲","شجرة دائمة الخضرة","evergreen tree شجرة شجرة دائمة الخضرة نبات",2],["🌳","شجرة زائلة الخضرة","deciduous tree تساقط شجرة شجرة زائلة الخضرة متساقط",2],["🌴","نخلة","palm tree شجرة نبات نخلة",2],["🌵","صبار","cactus صبار نبات",2],["🌾","حزمة من الأرز","sheaf of rice حزمة من الأرز سنبلة أرز",2],["🌿","عشب","herb عشب ورق",2],["☘️","نبات النفل","shamrock نبات نبات النفل",2],["🍀","ورقة برسيم رباعية","four leaf clover 4 أربعة برسيم نبات",2],["🍁","ورقة شجر القيقب","maple leaf سقوط قيقب نبات ورقة",2],["🍂","أوراق متساقطة","fallen leaf أوراق متساقطة سقوط نبات ورقة",2],["🍃","ورقة متطايرة","leaf fluttering in wind رياح ريح نبات هبوب",2],["🪹","عش فارغ","empty nest تعشيش عش فارغ",2],["🪺","عش به بيض","nest with eggs تعشيش عش به بيض",2],["🍄","عيش الغراب","mushroom عيش الغراب عيش غراب فطر مشروم",2],["🪾","leafless tree","leafless tree ",2],["🍇","عنب","grapes عنب فاكهة",3],["🍈","شمام","melon شمام فاكهة",3],["🍉","بطيخ","watermelon بطيخ فاكهة",3],["🍊","يوسفي","tangerine برتقال فاكهة يوسفي",3],["🍋","ليمون","lemon فاكهة ليمون موالح",3],["🍋‍🟩","الليم","lime الليم حامض، فاكهة، إستوائي ليم",3],["🍌","موز","banana فاكهة موز",3],["🍍","أناناس","pineapple أناناس فاكهة",3],["🥭","مانجو","mango استوائية فاكهة مانجه مانجو",3],["🍎","تفاح أحمر","red apple تفاح أحمر فاكهة",3],["🍏","تفاح أخضر","green apple تفاح أخضر فاكهة",3],["🍐","كمثرى","pear فاكهة كمثرى",3],["🍑","خوخ","peach خوخ فاكهة",3],["🍒","كرز","cherries فاكهة كرز",3],["🍓","فراولة","strawberry فاكهة فراولة",3],["🫐","توت برّي","blueberries برّي توت عنب برّي",3],["🥝","كيوي","kiwi fruit طعام فاكهة كيوي",3],["🍅","طماطم","tomato خضار طماطم",3],["🫒","زيتون","olive زيتون طعام",3],["🥥","جوز الهند","coconut جوز الهند جوز هند",3],["🥑","أفوكادو","avocado أفوكادو طعام فاكهة",3],["🍆","باذنجان","eggplant باذنجان خضار",3],["🥔","بطاطس","potato بطاطس خضروات طعام",3],["🥕","جزر","carrot جزر خضروات طعام",3],["🌽","ذرة","ear of corn ذرة كوز",3],["🌶️","فلفل حار","hot pepper حار فلفل نبات",3],["🫑","فلفل حلو","bell pepper خضار فلفل فلفل أحمر فلفل حلو",3],["🥒","خيار","cucumber خضروات خيار طعام مخللات",3],["🫝","pickle","pickle ",3],["🥬","خضار ورقي","leafy green خس خضار ورقي خضروات ورقية قرنبيط",3],["🥦","بروكولي","broccoli بروكلي بروكولي",3],["🧄","ثوم","garlic ثوم طعم نكهة",3],["🧅","بصل","onion بصل طعم نكهة",3],["🥜","فول سوداني","peanuts خضروات طعام فول سوداني مكسرات",3],["🫘","بقول","beans بقول بقوليات طعام كلية",3],["🌰","كستناء","chestnut أبو فروة كستناء نبات",3],["🫚","جذر الزنجبيل","ginger root بيرة توابل جذر جذر الزنجبيل",3],["🫛","قرن بازلاء","pea pod إدامامي بازلاء بقلة بقوليات",3],["🍄‍🟫","فطر بني","brown mushroom طعام، فطر، طبيعة، خضار فطر بني",3],["🫜","root vegetable","root vegetable ",3],["🍞","خبز","bread خبز رغيف عيش مطعم",3],["🥐","كرواسون","croissant خبز خبز فرنسي خبز هلالي الشكل كرواسون",3],["🥖","الخبز الفرنسي","baguette bread الخبز الفرنسي باجيت خبز فرنسي طعام",3],["🫓","خبز مفرود","flatbread آريبا بيتا خبز مسطح خبز مفرود",3],["🥨","بريتزل","pretzel بريتزل",3],["🥯","خبز البيغل","bagel بيجل خبز البيجل خبز البيغل مخبز",3],["🥞","فطائر","pancakes طعام فطائر فطيرة كريب",3],["🧇","وافل","waffle متردد مذبذب وافل",3],["🧀","قطعة جبن","cheese wedge جبن قطعة جبن",3],["🍖","لحم بعظم","meat on bone عظم لحم بعظم",3],["🍗","ساق دجاجة","poultry leg دجاجة ساق دجاجة عظم",3],["🥩","قطعة لحم","cut of meat قطعة لحم",3],["🥓","لحم مقدد","bacon طعام لحم لحم خنزير مقدد لحم مقدد",3],["🍔","همبرغر","hamburger برغر مطعم همبرغر",3],["🍟","بطاطس مقلية","french fries بطاطس مقلية مطعم",3],["🍕","بيتزا","pizza بيتزا مطعم",3],["🌭","هوت دوغ","hot dog سجق نقانق هوت دوغ",3],["🥪","ساندوتش","sandwich خبز ساندوتش",3],["🌮","تاكو","taco تاكو مكسيكي",3],["🌯","بوريتو","burrito بوريتو مكسيكي",3],["🫔","تامال","tamale تامال شطيرة مكسيك",3],["🥙","خبز مفرود محشو","stuffed flatbread خبز مفرود خبز مفرود محشو طعام فلافل",3],["🧆","فلافل","falafel حمص طعمية فلافل كرات لحم",3],["🥚","بيض","egg بيض طعام",3],["🍳","مقلاة","cooking طهي قلاية مطعم مقلاة",3],["🥘","مقلاة مسطحة بها طعام","shallow pan of food طعام مسطحة مقلاة مقلاة مسطحة بها طعام",3],["🍲","وعاء طعام","pot of food مطعم وعاء طعام",3],["🫕","فوندو","fondue جبن ذائب سويسرا شوكولاتة",3],["🥣","طبق وملعقة","bowl with spoon طبق وملعقة",3],["🥗","سلطة خضراء","green salad خضراء سلطة طعام",3],["🍿","فشار","popcorn ذرة فشار فيشار",3],["🧈","زبد","butter ألبان زبد منتجات ألبان",3],["🧂","ملح","salt توابل رشاشة ملح ملح مملحة",3],["🥫","طعام معلّب","canned food طعام معلّب",3],["🍱","علبة طعام","bento box بنتو علبة طعام مطعم",3],["🍘","مقرمشات أرز","rice cracker أرز قراقيش أرز مقرمشات أرز",3],["🍙","كرة أرز","rice ball أرز كرة أرز مطعم",3],["🍚","أرز مطبوخ","cooked rice أرز أرز مطبوخ مطعم",3],["🍛","أرز وكاري","curry rice أرز أرز وكاري كاري مطعم",3],["🍜","سلطانية البخار","steaming bowl سلطانية البخار مطعم مكرونة",3],["🍝","سباغتي","spaghetti باستا سباغتي مطعم",3],["🍠","بطاطا حلوة مشوية","roasted sweet potato بطاطا حلوة مشوية بطاطا مشوية بطاطا معسلة مطعم",3],["🍢","طعام مشكل","oden أودين طعام مشكل مطعم",3],["🍣","سوشي","sushi سوشي مطعم",3],["🍤","جمبري مقلي","fried shrimp جمبري جمبري مقلي مطعم",3],["🍥","كعكة سمك بشكل حلزوني","fish cake with swirl سمك كعكة سمك بشكل حلزوني كفتة سمك ملفوفة مطعم",3],["🥮","كعكة القمر","moon cake حلويات خريف صين كعكة القمر",3],["🍡","حلوى الدانغو","dango حلوى حلوى الدانغو",3],["🥟","زلابية صينية","dumpling زلابية صينية",3],["🥠","كعكة الحظ","fortune cookie كعكة الحظ",3],["🥡","علبة طعام للخارج","takeout box علبة طعام للخارج",3],["🍦","آيس كريم مخفف","soft ice cream آيس كريم مخفف مطعم",3],["🍧","آيس كريم مجروش","shaved ice آيس كريم مجروش مطعم",3],["🍨","آيس كريم","ice cream آيس كريم مطعم",3],["🍩","كعكة محلاة","doughnut كعكة محلاة مطعم",3],["🍪","كعكة","cookie كعكة مطعم",3],["🎂","كعكة عيد ميلاد","birthday cake احتفال عيد ميلاد كعكة كعكة عيد ميلاد",3],["🍰","قطعة من الكعك","shortcake قطعة من الكعك كيكة مطعم",3],["🧁","كعكة صغيرة","cupcake حلويات كاب كيك كعك مكوب كعكة صغيرة",3],["🥧","فطيرة","pie فطيرة",3],["🍫","لوح شوكولاتة","chocolate bar بار شيكولاتة لوح شوكولاتة لوح شيكولاتة مطعم",3],["🍬","حلوى","candy حلوى مطعم",3],["🍭","مصاصة","lollipop حلاوة مصاصة مطعم",3],["🍮","كريم كراميل","custard كاسترد كريم كراميل مطعم",3],["🍯","جرة عسل","honey pot جرة عسل مطعم",3],["🍼","زجاجة الرضاعة","baby bottle زجاجة الرضاعة لبن",3],["🥛","كوب حليب","glass of milk حليب شراب كوب",3],["☕","مشروب ساخن","hot beverage بخار ساخن شاي شراب",3],["🫖","إبريق شاي","teapot إبريق شاي مشروب",3],["🍵","فنجان شاي بدون مقبض","teacup without handle شاي شراب فنجان شاي بدون مقبض",3],["🍶","زجاجة وفنجان","sake زجاجة زجاجة وفنجان شراب مطعم",3],["🍾","زجاجة بسدادة مفرقعة","bottle with popping cork بار زجاجة زجاجة بسدادة مفرقعة سدادة",3],["🍷","كأس شراب","wine glass بار خمرة شراب كأس",3],["🍸","كأس عصير كوكتيل","cocktail glass شراب كأس عصير كوكتيل كوكتيل محل تقديم المشروبات",3],["🍹","مشروب استوائي","tropical drink محل تقديم المشروبات مشروب مشروب استوائي",3],["🍺","كأس بيرة","beer mug بار بيرة كأس بيرة ماغ بيرة",3],["🍻","كأسا بيرة","clinking beer mugs بيرة كأسا بيرة كوب كوبان يرتطمان",3],["🥂","كأسان يرتطمان","clinking glasses احتفال ارتطام شراب كأس",3],["🥃","كوب زجاجي","tumbler glass شراب كحول كأس كوب كوب زجاجي",3],["🫗","سكب السائل","pouring liquid سكب سكب السائل شراب فارغ",3],["🥤","كأس وقشة للشرب","cup with straw كأس وقشة للشرب",3],["🧋","شاي الفقاعات","bubble tea حليب شاي شاي الفقاعات فقاعات",3],["🧃","علبة عصير","beverage box عبوة عصير عصير علبة عصير",3],["🧉","متة","mate شراب متة مشروب",3],["🧊","مكعب ثلج","ice برد قمة جليد مكعب ثلج",3],["🥢","عيدان للأكل","chopsticks عيدان للأكل",3],["🍽️","طبق وشوكة وسكينة","fork and knife with plate سكين شوكة طبق طبق وشوكة وسكينة",3],["🍴","شوكة وسكينة","fork and knife سكينة شوكة شوكة وسكينة مطعم",3],["🥄","ملعقة","spoon أدوات مائدة ملعقة",3],["🔪","سكين طهي","kitchen knife سكين سكين طهي",3],["🫙","برطمان","jar برطمان",3],["🏺","جرة","amphora أداة برج جرة دلو",3],["🌍","كرة أرضية تعرض أوروبا وإفريقيا","globe showing europe-africa أوروبا إفريقيا كرة أرضية تعرض أوروبا وإفريقيا",4],["🌎","كرة أرضية تعرض الأمريكتين","globe showing americas أمريكا كرة أرضية تعرض الأمريكتين",4],["🌏","كرة أرضية تعرض آسيا وأستراليا","globe showing asia-australia آسيا أستراليا كرة أرضية تعرض آسيا وأستراليا",4],["🌐","كرة أرضية بخطوط طول","globe with meridians خطوط طول كرة أرضية بخطوط طول",4],["🗺️","خريطة العالم","world map خريطة خريطة العالم عالم",4],["🗾","خريطة اليابان","map of japan اليابان خريطة",4],["🧭","بوصلة","compass استرشاد بالبوصلة بوصلة تنقل مغناطيسي",4],["🏔️","جبل بقمة ثلجية","snow-capped mountain برد جبل جبل بقمة ثلجية جليد",4],["⛰️","جبل","mountain جبل",4],["🛘","landslide","landslide ",4],["🌋","بركان","volcano انفجار بركان ثوران جبل",4],["🗻","جبل فوجي","mount fuji جبل جبل فوجي",4],["🏕️","تخييم","camping تخييم خيمة",4],["🏖️","شاطئ وشمسية","beach with umbrella شاطئ شاطئ وشمسية شمسية",4],["🏜️","صحراء","desert بادية صحراء",4],["🏝️","جزيرة صحراوية","desert island جزيرة جزيرة صحراوية صحراء",4],["🏞️","حديقة وطنية","national park حديقة وطنية متنزه",4],["🏟️","استاد","stadium استاد مدرج ملعب",4],["🏛️","مبنى أثري","classical building أثر قديم كلاسيكي مبنى",4],["🏗️","إنشاءات","building construction إنشاء إنشاءات مبنى",4],["🧱","طوبة","brick حائط طوب طوبة طين",4],["🪨","صخرة","rock ثقيل جلمود حجر صخر",4],["🪵","خشب","wood ألواح خشب خشب لوح",4],["🛖","كوخ","hut بيت بيت دائري كوخ منزل",4],["🏘️","منازل","houses بناء منازل منزل",4],["🏚️","مبنى مهجور","derelict house حطام مباني مبنى مهجور منزل",4],["🏠","منزل","house مبنى منزل",4],["🏡","منزل بحديقة","house with garden حديقة مبنى منزل بحديقة",4],["🏢","مبنى إداري","office building مبنى مبنى إداري مكتب",4],["🏣","مكتب بريد ياباني","japanese post office بريد مكتب بريد مكتب بريد ياباني",4],["🏤","مكتب بريد","post office بريد مكتب بريد مكتب بريد أوروبي",4],["🏥","مستشفى","hospital مبنى مستشفى",4],["🏦","بنك","bank بنك مبنى",4],["🏨","فندق","hotel فندق مبنى",4],["🏩","فندق حب","love hotel حب فندق مبنى",4],["🏪","متجر بقالة","convenience store دكان كشك متجر بقالة متجر صغير",4],["🏫","مدرسة","school مبنى مدرسة",4],["🏬","متجر شامل","department store سوق متجر شامل",4],["🏭","مصنع","factory مبنى مصنع",4],["🏯","قلعة يابانية","japanese castle قلعة قلعة يابانية مبنى",4],["🏰","قلعة","castle قلعة مبنى",4],["💒","كنيسة زفاف","wedding رومانسية زفاف كنيسة زفاف",4],["🗼","برج طوكيو","tokyo tower برج طوكيو",4],["🗽","تمثال الحرية","statue of liberty الحرية تمثال",4],["⛪","كنيسة","church كنيسة مبنى",4],["🕌","مسجد","mosque إسلام دين مسجد مسلمون",4],["🛕","معبد هندوسي","hindu temple معبد هندوسي هندوسية",4],["🕍","معبد يهودي","synagogue دين معبد معبد يهودي يهود",4],["⛩️","ضريح","shinto shrine دين شنتو ضريح",4],["🕋","الكعبة","kaaba إسلام الكعبة دين مسلم",4],["⛲","نافورة","fountain نافورة",4],["⛺","خيمة","tent تخييم خيمة",4],["🌁","ضباب","foggy ضباب طقس",4],["🌃","ليل مع نجوم","night with stars طقس ليل ليل مع نجوم",4],["🏙️","ناطحات سحاب","cityscape مباني مدينة ناطحات سحاب",4],["🌄","شروق على جبل","sunrise over mountains شروق على جبل شمس الصباح",4],["🌅","شروق","sunrise شروق شمس صباح طقس",4],["🌆","غروب مدينة","cityscape at dusk غروب مدينة غسق",4],["🌇","غسق","sunset شمس تغرب غسق",4],["🌉","جسر في الليل","bridge at night جسر جسر في الليل طقس ليل",4],["♨️","ينابيع ساخنة","hot springs ساخن عيون متبخر ينابيع ساخنة",4],["🎠","حصان الدوامة","carousel horse ترفيه حصان حصان الدوامة",4],["🛝","منزلق اللعب","playground slide حديقة ألعاب لعب منزلق اللعب",4],["🎡","عجلة دوارة","ferris wheel ترفيه حديقة دولاب ملاهي دولاب هواء",4],["🎢","قطار ملاهي","roller coaster ترفيه حديقة قطار قطار ملاهي",4],["💈","محل حلاقة","barber pole حلاق شارة محل حلاقة",4],["🎪","خيمة سيرك","circus tent ترفيه خيمة خيمة سرك خيمة سيرك",4],["🚂","جرار بخار","locomotive جرار جرار بخار قطار مركبة",4],["🚃","عربة قطار","railway car ترام عربة قطار قطار كهربائي كهربائي",4],["🚄","قطار سريع","high-speed train شينكانسن قطار قطار سريع مركبة",4],["🚅","قطار سريع بوجه محدب","bullet train شينكانسن بوجه محدب قطار قطار سريع بوجه محدب مركبة",4],["🚆","قطار","train سكة حديد قطار مركبة",4],["🚇","مترو","metro أنفاق مترو مركبة",4],["🚈","نقل خفيف","light rail خفيف سكة حديد مركبة نقل خفيف",4],["🚉","محطة قطار","station قطار محطة",4],["🚊","ترام","tram ترام مركبة",4],["🚝","خط سكة حديد أحادي","monorail خط سكة حديد أحادي مركبة",4],["🚞","سكة حديد جبلية","mountain railway جبل سكة حديد سكة حديد جبلية عربة قطار جبلي",4],["🚋","سيارة ترام","tram car ترام سيارة مركبة",4],["🚌","حافلة","bus حافلة مركبة",4],["🚍","حافلة مقتربة","oncoming bus باص حافلة مقتربة مركبة مقترب",4],["🚎","أتوبيس ترولي","trolleybus أتوبيس ترولي أتوبيس كهربائي ترولي مركبة",4],["🚐","حافلة صغيرة","minibus حافلة حافلة صغيرة مركبة",4],["🚑","سيارة إسعاف","ambulance سيارة إسعاف مركبة",4],["🚒","سيارة إطفاء","fire engine إطفاء سيارة إطفاء سيارة حريق مركبة",4],["🚓","سيارة شرطة","police car سيارة دورية سيارة شرطة شرطة مركبة",4],["🚔","سيارة شرطة مقتربة","oncoming police car سيارة شرطة سيارة شرطة مقتربة شرطة مركبة",4],["🚕","تاكسي","taxi تاكسي مركبة",4],["🚖","تاكسي مقترب","oncoming taxi تاكسي تاكسي مقترب مركبة",4],["🚗","سيارة","automobile سيارة مركبة",4],["🚘","سيارة مقتربة","oncoming automobile سيارة سيارة مقتربة مركبة",4],["🚙","مركبة رياضية","sport utility vehicle آر في سيارة مركبة مركبة رياضية",4],["🛻","شاحنة خفيفة","pickup truck بيك أب شاحنة شاحنة خفيفة",4],["🚚","شاحنة توصيل طلبات","delivery truck شاحنة شاحنة توصيل طلبات مركبة",4],["🚛","لوري","articulated lorry شاحنة لوري لوري شبه مقطورة مركبة",4],["🚜","جرار","tractor جرار مركبة",4],["🏎️","سيارة سباق","racing car سباق سيارة",4],["🏍️","دراجة بخارية","motorcycle دراجة بخارية سباق",4],["🛵","سكوتر بمحرك","motor scooter سكوتر سكوتر بمحرك محرك",4],["🦽","كرسي متحرك يدوي","manual wheelchair إمكانية الوصول احتياجات خاصة كرسي متحرك يدوي",4],["🦼","كرسي متحرك كهربائي","motorized wheelchair إمكانية الوصول احتياجات خاصة كرسي متحرك كهربائي",4],["🛺","توكتوك","auto rickshaw توك توك توكتوك",4],["🚲","دراجة","bicycle بسكلتة دراجة مركبة",4],["🛴","سكوتر بدون محرك","kick scooter ركل سكوتر سكوتر بدون محرك",4],["🛹","لوح التزلج","skateboard لوح لوح التزلج",4],["🛼","حذاء مع عجلات","roller skate حذاء حذاء مع عجلات زلاجة عجلات",4],["🚏","موقف حافلات","bus stop حافلات موقف",4],["🛣️","طريق سريع","motorway طريق طريق سريع",4],["🛤️","سكة حديد","railway track سكة حديد قطار",4],["🛢️","برميل نفط","oil drum برميل برميل نفط زيت",4],["⛽","مضخة وقود","fuel pump بنزين بنزينة محطة مضخة وقود",4],["🛞","عجلة","wheel إطار دائرة دوران عجلة",4],["🚨","إضاءة سيارة شرطة دوارة","police car light إضاءة سيارة شرطة إضاءة سيارة شرطة دوارة سيارة شرطة",4],["🚥","إشارة مرور أفقية","horizontal traffic light إشارات مرور أفقية إشارة مرور أفقية مرور",4],["🚦","إشارة مرور رأسية","vertical traffic light إشارات مرور عرضية إشارة مرور رأسية مرور",4],["🛑","علامة توقف","stop sign توقف شكل سداسي علامة",4],["🚧","تحت الإنشاء","construction إشارة إنشاء تحت الإنشاء",4],["🛙","lighthouse","lighthouse ",4],["⚓","مرساة","anchor إشارة مرساة",4],["🛟","عوامة","ring buoy إنقاذ السلامة حفظ الحياة عوامة",4],["⛵","مركب شراعي","sailboat قارب مركب شراعي منتجع منتجع بحري",4],["🛶","زورق","canoe زورق قارب",4],["🚤","قارب سريع","speedboat قارب قارب سريع مركبة",4],["🛳️","سفينة ركاب","passenger ship راكب سفينة سفينة ركاب مركبة",4],["⛴️","عبّارة","ferry عبّارة مركب",4],["🛥️","زورق بخاري","motor boat بخاري زورق مركب مركبة",4],["🚢","سفينة","ship سفينة مركبة",4],["✈️","طائرة","airplane طائرة مركبة",4],["🛩️","طائرة صغيرة","small airplane طائرة طائرة صغيرة مركبة",4],["🛫","مغادرة طائرة","airplane departure رحيل طائرة مركبة مغادرة طائرة",4],["🛬","وصول طائرة","airplane arrival طائرة مركبة هبوط وصول",4],["🪂","باراشوت","parachute إبحار بالمظلات الهوائية باراشوت مظلة هبوط",4],["💺","مقعد","seat كرسي مقعد",4],["🚁","هليكوبتر","helicopter مركبة هليكوبتر",4],["🚟","سكة حديد معلقة","suspension railway سكة حديد سكة حديد معلقة مركبة معلقة",4],["🚠","قطار جبلي","mountain cableway جبل سيارة سيارة قطار جبلي قطار",4],["🚡","عربة قطار هوائي","aerial tramway خط ترام خط ترام هوائي عربة قطار هوائي غوندولا",4],["🛰️","قمر صناعي","satellite فضاء قمر صناعي مركبة",4],["🚀","صاروخ","rocket صاروخ مركبة",4],["🛸","صحن طائر","flying saucer صحن طائر طبق طائر",4],["🛎️","جرس فندق","bellhop bell جرس فندق",4],["🧳","حقائب السفر","luggage تعبئة حقائب السفر سفر",4],["⌛","مؤقت رملي مكتمل","hourglass done رمال رمل ساعة رملية ساعة رملية مكتملة",4],["⏳","مؤقت رملي غير مكتمل","hourglass not done ساعة رملية مؤقت رملي غير مكتمل موقت",4],["⌚","ساعة","watch ساعة ساعة يد",4],["⏰","ساعة منبه","alarm clock ساعة منبه",4],["⏱️","ساعة توقف","stopwatch ساعة ساعة توقف",4],["⏲️","ساعة مؤقت","timer clock ساعة مؤقت",4],["🕰️","ساعة موقد","mantelpiece clock ساعة ساعة موقد",4],["🕛","الساعة الثانية عشرة","twelve o’clock 12:00 الثانية عشر الساعة الساعة الثانية عشرة",4],["🕧","الثانية عشرة والنصف","twelve-thirty 12:30 الثانية عشرة والنصف الساعة",4],["🕐","الساعة الواحدة","one o’clock 1:00 الساعة الواحدة الواحدة ساعة",4],["🕜","الواحدة والنصف","one-thirty 1:30 الساعة الواحدة والنصف",4],["🕑","الساعة الثانية","two o’clock 2:00 الثانية الساعة",4],["🕝","الثانية والنصف","two-thirty 2:30 الثانية والنصف الساعة",4],["🕒","الساعة الثالثة","three o’clock 3:00 الثالثة الساعة",4],["🕞","الثالثة والنصف","three-thirty الثالثة والنصف الساعة 3:30",4],["🕓","الساعة الرابعة","four o’clock 4:00 الرابعة الساعة",4],["🕟","الرابعة والنصف","four-thirty 4:30 الرابعة والنصف الساعة",4],["🕔","الساعة الخامسة","five o’clock 5:00 الخامسة الساعة",4],["🕠","الخامسة والنصف","five-thirty 5:30 الخامسة والنصف الساعة",4],["🕕","الساعة السادسة","six o’clock 6:00 السادسة الساعة",4],["🕡","السادسة والنصف","six-thirty 6:30 السادسة والنصف الساعة",4],["🕖","الساعة السابعة","seven o’clock 7:00 السابعة الساعة",4],["🕢","السابعة والنصف","seven-thirty 7:30 السابعة والنصف الساعة",4],["🕗","الساعة الثامنة","eight o’clock 8:00 الثامنة الساعة",4],["🕣","الثامنة والنصف","eight-thirty 7:30 الثامنة والنصف الساعة",4],["🕘","الساعة التاسعة","nine o’clock 9:00 التاسعة الساعة",4],["🕤","التاسعة والنصف","nine-thirty 9:30 التاسعة والنصف الساعة",4],["🕙","الساعة العاشرة","ten o’clock 10:00 الساعة العاشرة",4],["🕥","العاشرة والنصف","ten-thirty 10:30 الساعة العاشرة والنصف",4],["🕚","الساعة الحادية عشرة","eleven o’clock 11:00 الحادية عشر الساعة الساعة الحادية عشرة",4],["🕦","الحادية عشر ونصف","eleven-thirty 11:30 الحادية عشر ونصف الساعة",4],["🌑","محاق","new moon طقس فضاء قمر محاق",4],["🌒","هلال بداية الشهر","waxing crescent moon طقس فضاء قمر هلال",4],["🌓","تربيع أول","first quarter moon أول تربيع طقس فضاء",4],["🌔","قمر أحدب متزايد","waxing gibbous moon طقس فضاء قمر قمر أحدب متزايد",4],["🌕","بدر","full moon بدر طقس فضاء قمر",4],["🌖","قمر أحدب متناقص","waning gibbous moon أحدب طقس فضاء قمر",4],["🌗","تربيع ثان","last quarter moon تربيع تربيع ثان طقس فضاء",4],["🌘","هلال آخر الشهر","waning crescent moon طقس فضاء قمر متناقص",4],["🌙","هلال","crescent moon الهلال طقس فضاء قمر",4],["🌚","وجه محاق","new moon face طقس فضاء قمر وجه",4],["🌛","وجه تربيع أول","first quarter moon face أول تربيع طقس فضاء",4],["🌜","وجه تربيع ثانٍ","last quarter moon face تربيع طقس فضا قمر",4],["🌡️","ترمومتر","thermometer ترمومتر طقس",4],["☀️","شمس","sun أشعة ساطعة شمس طقس",4],["🌝","وجه البدر","full moon face ساطعة طقس فضاء قمر",4],["🌞","وجه الشمس","sun with face ساطع شمس طقس فضاء",4],["🪐","كوكب داخل حلقة","ringed planet زحل كوكب داخل حلقة كوكب زحل",4],["⭐","نجم متوسط أبيض","star نجم نجم متوسط أبيض",4],["🌟","نجم ساطع","glowing star إشراق زهو سطوع لامع",4],["🌠","شهاب","shooting star انطلاق سقوط شهاب فضاء",4],["🌌","درب التبانة","milky way درب التبانة مجرة",4],["☁️","سحابة","cloud سحابة طقس",4],["⛅","شمس خلف السحب","sun behind cloud سحابة شمس شمس خلف السحب شمس مع سحب",4],["⛈️","سحابة وبرق ورعد","cloud with lightning and rain رعد سحابة سحابة وبرق ورعد طقس",4],["🌤️","شمس خلف سحابة صغيرة","sun behind small cloud سحاب شمس شمس خلف سحابة صغيرة طقس",4],["🌥️","شمس خلف سحابة كبيرة","sun behind large cloud سحابة شمس شمس خلف سحابة كبيرة طقس",4],["🌦️","شمس خلف سحابة ومطر","sun behind rain cloud سحب شمس شمس خلف سحابة ومطر طقس",4],["🌧️","سحابة ومطر","cloud with rain سحابة ومطر سحب طقس مطر",4],["🌨️","سحابة وثلج","cloud with snow بارد ثلج سحابة سحابة وثلج",4],["🌩️","سحابة وبرق","cloud with lightning برق سحابة سحابة وبرق طقس",4],["🌪️","إعصار","tornado إعصار سحابة طقس",4],["🌫️","ضبابي","fog سحب ضبابي طقس",4],["🌬️","رياح","wind face رياح سحاب طقس هبوب",4],["🌀","عاصفة","cyclone إعصار تيفون دوار طقس",4],["🌈","ألوان الطيف","rainbow ألوان الطيف طقس مطر",4],["🌂","شمسية مغلقة","closed umbrella شمسية شمسية مغلقة طقس مطر",4],["☂️","شمسية","umbrella شمسية طقس مطر ملابس",4],["☔","شمسية وقطرات مطر","umbrella with rain drops شمسية شمسية وقطرات مطر طقس قطرة",4],["⛱️","شمسية على الأرض","umbrella on ground شمس شمسية على الأرض طقس مطر",4],["⚡","جهد كهربي عالٍ","high voltage إشارة إشارة جهد كهربي عالٍ جهد كهربي عالٍ خطر",4],["❄️","كتلة ثلج","snowflake بارد ثلج طقس كتلة ثلج",4],["☃️","رجل ثلج","snowman برد جليد رجل ثلج طقس",4],["⛄","رجل ثلج بدون ثلج متساقط","snowman without snow ثلج رجل ثلج بدون ثلج رجل ثلج بدون ثلج متساقط",4],["☄️","مذنّب","comet فضاء مذنّب",4],["🪋","meteor","meteor ",4],["🔥","حريق","fire حريق لهب",4],["💧","قطرة","droplet عرق قطرة مبلل عرقًا هزل",4],["🌊","موجة","water wave طقس محيط موجة مياه",4],["🎃","هالوين","jack-o-lantern قرع قرعة مضيئة هالوين هالويين",5],["🎄","شجرة عيد الميلاد","christmas tree شجرة شجرة عيد الميلاد",5],["🎆","ألعاب نارية","fireworks ألعاب نارية حفلة",5],["🎇","ماسة نارية","sparkler ماسة ألعاب نارية ماسة نارية",5],["🧨","مفرقعات","firecracker ألعاب نارية ديناميت مفرقعات مفرقعات نارية",5],["✨","ومضات","sparkles نجوم نجوم ساطعة ومضات ومضة",5],["🎈","بالون","balloon احتفال بالون",5],["🎉","فرقعة حفلة","party popper بارتي بوبر فرقعة حفلة",5],["🎊","كرة أوراق ملونة","confetti ball كرة أوراق ملونة كرة كونفتي كونفتي",5],["🎋","شجرة احتفال","tanabata tree شجرة شجرة احتفال شجرة وشرائط ورقية",5],["🎍","ديكور صنوبر","pine decoration احتفال ديكور صنوبر صنوبر عام جديد",5],["🎎","دميتان يابانيتان","japanese dolls احتفال دميتان يابانيتان مهرجان",5],["🎏","قصاصات ملونة","carp streamer أوراق ملونة احتفال قصاصات ملونة",5],["🎐","جرس الريح","wind chime جرس جرس الريح",5],["🎑","احتفال برؤية القمر","moon viewing ceremony احتفال برؤية القمر استطلاع استطلاع القمر",5],["🧧","ظرف أحمر بكتابة صينية","red envelope أموال أنغ بو صين ظرف أحمر بكتابة صينية",5],["🎀","شريط","ribbon حفلة شريط",5],["🎁","هدية ملفوفة","wrapped gift مناسبة هدية هدية ملفوفة",5],["🎗️","شريطة تذكير","reminder ribbon احتفال تذكير شريطة تذكير",5],["🎟️","تذكرتا دخول","admission tickets تذكرة تذكرتا دخول دخول قبول",5],["🎫","تذكرة","ticket تذكرة ترفيه",5],["🎖️","ميدالية عسكرية","military medal احتفال عسكري ميدالية ميدالية عسكرية",5],["🏆","كأس","trophy جائزة كأس",5],["🏅","ميدالية رياضية","sports medal ميدالية ميدالية رياضية",5],["🥇","ميدالية مركز أول","1st place medal أول ذهبية ميدالية ميدالية مركز أول",5],["🥈","ميدالية مركز ثانٍ","2nd place medal ثانٍ فضية ميدالية ميدالية مركز ثانٍ",5],["🥉","ميدالية مركز ثالث","3rd place medal برونزية ثالث ميدالية ميدالية مركز ثالث",5],["⚽","كرة قدم","soccer ball قدم كرة",5],["⚾","بيسبول","baseball بيسبول كرة",5],["🥎","كرة ليّنة","softball سوفتبول ضربة تحتية قفاز كرة",5],["🏀","كرة سلة","basketball رياضة كرة كرة سلة",5],["🏐","كرة طائرة","volleyball كرة كرة طائرة لعب",5],["🏈","كرة قدم أمريكية","american football رياضة كرة كرة قدم أمريكية",5],["🏉","كرة رجبي","rugby football رياضة كرة كرة رجبي",5],["🎾","تنس","tennis تنس رياضة كرة مضرب تنس وكرة",5],["🥏","قرص طائر","flying disc رياضة صحن صحن طائر طبق طائر",5],["🎳","بولينغ","bowling بولينغ كرة بولينغ لعبة",5],["🏏","كريكيت","cricket game كرة كريكيت لعبة مضرب",5],["🏑","هوكي أرضي","field hockey عصا كرة لعبة ملعب",5],["🏒","عصا هوكي جليد","ice hockey ثلج عصا عصا هوكي جليد لعبة",5],["🥍","لاكروس","lacrosse عصا كرة لاكروس لكروس",5],["🏓","تنس الطاولة","ping pong تنس تنس الطاولة ضرب طاولة",5],["🏸","تنس الريشة","badminton تنس الريشة راكيت شطكوك لعبة",5],["🥊","قفاز ملاكمة","boxing glove رياضة قفاز ملاكمة",5],["🥋","زي فنون قتالية","martial arts uniform تايكوندو جودو رياضة زي",5],["🥅","شبكة المرمى","goal net رياضة شبكة شبكة المرمى مرمى",5],["⛳","علم على حفرة","flag in hole حفرة علم على حفرة علم غولف غولف",5],["⛸️","حذاء تزلج","ice skate تزلج ثلج حذاء تزلج",5],["🎣","صنارة صيد","fishing pole استجمام ترفيه سمك صنارة صيد",5],["🤿","قناع غطس","diving mask تحت الماء سكوبا غطس غوص",5],["🎽","قميص رياضي","running shirt جري شيرت للجري ووشاح قميص رياضي",5],["🎿","تزلج","skis تزلج رياضة",5],["🛷","مزلجة","sled مزلجة",5],["🥌","حجرة لعبة الكرلنغ","curling stone حجرة لعبة الكرلنغ",5],["🎯","نشان","bullseye إصابة هدف لعبة مركز هدف نشان",5],["🪀","يويو","yo-yo تأرجح كلات لعبة يويو",5],["🪁","طائرة ورقية","kite تحليق طائرة ورقية طيارة طيران",5],["🔫","مسدس ماء","water pistol طبنجة مسدس مسدس ماء",5],["🎱","بلياردو","pool 8 ball بلياردو كرة رقم ثمانية لعبة",5],["🔮","كرة كريستال","crystal ball تنجيم كرة كريستال",5],["🪄","عصا سحرية","magic wand ساحر ساحرة سحر عصا",5],["🎮","لعبة فيديو","video game ألعاب جويستك لعبة فيديو",5],["🕹️","ذراع تحكم","joystick ذراع تحكم لعبة لعبة فيديو",5],["🎰","جهاز قمار","slot machine جهاز قمار قمار لعبة",5],["🎲","زهر","game die زهر لعبة نرد",5],["🧩","أحجية الصور المقطوعة","puzzle piece أحجية أحجية الصور المقطوعة تركيب دليل",5],["🧸","لعبة محشوة بشكل دب","teddy bear دبدوب دمية لعبة لعبة محشوة بشكل دب",5],["🪅","بنياتا","piñata احتفال بنياتا حفلة حلوى",5],["🪩","الكرة المضيئة","mirror ball الكرة المضيئة",5],["🪆","دمية روسية","nesting dolls دمية دمية روسية روسيا ماتريوشكا",5],["♠️","ورقة البستوني","spade suit بطاقة كوتشينة لعبة ورقة",5],["♥️","ورقة قلب أحمر","heart suit قلب قلوب كوتشينة لعبة",5],["♦️","ورقة لعب بشكل ماسة","diamond suit بطاقة لعب ماسة ورق",5],["♣️","ورقة لعب بشكل شجرة","club suit سباتي شجرة كوتشينة ورق لعب",5],["♟️","بيدق","chess pawn بيدق جندي شطرنج ضعيف",5],["🃏","جوكر","joker أوراق جوكر لعبة ورقة",5],["🀄","لعبة ورق يابانية","mahjong red dragon تنين تنين أحمر لعبة ورق يابانية",5],["🎴","بطاقات لعب","flower playing cards بطاقات لعب كرت زهور لعبة كرت",5],["🎭","قناع وجه","performing arts ترفيه فن فن استعراضي قناع وجه",5],["🖼️","إطار وصورة","framed picture إطار إطار صورة إطار وصورة رسم",5],["🎨","لوحة ألوان الرسام","artist palette رسم لوحة لوحة ألوان الرسام",5],["🧵","بكرة خيط","thread إبرة بكرة بكرة خيط حياكة",5],["🪡","إبرة خياطة","sewing needle إبرة تطريز خياطة غرز",5],["🧶","خيط حياكة","yarn حباكة حياكة خيط حياكة صنارة",5],["🪢","عُقدة","knot حبل عقدة عُقدة متشابك",5],["👓","نظارة","glasses ملابس نظارة",6],["🕶️","نظارة شمس","sunglasses عين مظلم نظارات نظارة",6],["🥽","نظارة واقية","goggles حماية حماية العينين سباحة شرارة",6],["🥼","معطف مختبر","lab coat تجارب حكيم دكتور طبيب",6],["🦺","سترة سلامة","safety vest أمان سترة سلامة صديري",6],["👔","رابطة عنق","necktie رابطة عنق كرافتة ملابس",6],["👕","تي شيرت","t-shirt تي شيرت قميص ملابس",6],["👖","بنطلون جينز","jeans بنطلون جينز جينز ملابس",6],["🧣","وشاح","scarf عنق وشاح",6],["🧤","قفّازان","gloves قفّازان يد",6],["🧥","معطف","coat سترة معطف",6],["🧦","جورب","socks جورب",6],["👗","فستان","dress فستان قطعة واحدة ملابس",6],["👘","كيمونو ياباني","kimono فستان كيمونو ياباني ملابس",6],["🥻","ساري","sari ساري فستان ملابس",6],["🩱","مايوه من قطعة واحدة","one-piece swimsuit بدلة استحمام بدلة سباحة مايوه من قطعة واحدة",6],["🩲","ملابس تحتية","briefs بدلة استحمام بدلة سباحة قطعة واحدة مايوه",6],["🩳","شورت","shorts بدلة استحمام شورت مايوه ملابس تحتية",6],["👙","ملابس البحر","bikini ملابس ملابس استحمام ملابس البحر",6],["👚","ملابس حريمي","woman’s clothes ملابس ملابس حريمي",6],["🪭","مروحة يدوية","folding hand fan تبريد حر خجل رفرف",6],["👛","كيس نقود","purse كيس نقود ملابس نقود",6],["👜","شنطة يد","handbag حقيبة يد شنطة شنطة يد ملابس",6],["👝","محفظة يد","clutch bag حقيبة يد محفظة يد ملابس",6],["🛍️","حقائب تسوق","shopping bags تسوق حقائب تسوق حقيبة فندق",6],["🎒","حقيبة مدرسة","backpack حقيبة مدرسة مدرسة",6],["🩴","صندل إصبع","thong sandal بإصبع صنادل صنادل إصبع صندل إصبع",6],["👞","حذاء رجالي","man’s shoe حذاء حذاء رجالي ملابس",6],["👟","حذاء رياضي","running shoe حذاء حذاء رياضي ملابس",6],["🥾","حذاء لرحلات المشي","hiking boot تخييم جزمة حذاء لرحلات المشي مشي لمسافات طويلة",6],["🥿","حذاء نسائي بدون كعب","flat shoe باليرينا حذاء باليه حذاء نسائي بدون كعب خف",6],["👠","حذاء بكعب عالٍ","high-heeled shoe حذاء حذاء بكعب عالٍ ملابس",6],["👡","صندل حريمي","woman’s sandal صندل صندل حريمي ملابس",6],["🩰","حذاء باليه","ballet shoes باليه حذاء باليه رقص",6],["👢","حذاء طويل الساق حريمي","woman’s boot حذاء طويل الساق حريمي حذاء عال ملابس",6],["🪮","مشط عريض","hair pick أفرو شعر كثافة مشط",6],["👑","تاج","crown تاج ملابس",6],["👒","قبعة حريمي","woman’s hat قبعة قبعة حريمي ملابس",6],["🎩","قبعة رسمية","top hat ترفيه قبعة رسمية قبعة عالية",6],["🎓","قبعة تخرج","graduation cap احتفال تخرج قبعة",6],["🧢","قبعة رياضية","billed cap طاقية قبعة بيسبول قبعة رياضية كاب",6],["🪖","خوذة عسكرية","military helmet جيش خوذة عسكري عسكرية",6],["⛑️","خوذة رجل إنقاذ","rescue worker’s helmet خوذة خوذة رجل إنقاذ صليب قبعة",6],["📿","مسبحة صلاة","prayer beads تسبيح دين صلاة قلادة",6],["💄","أحمر شفاه","lipstick أحمر شفاه تجميل مستحضرات تجميل",6],["💍","خاتم","ring خاتم رومانسية",6],["💎","جوهرة","gem stone جوهرة رومانسية ماسة",6],["🔇","ممنوع الحديث","muted speaker سماعة وعلامة إلغاء ممنوع الحديث هدوء",6],["🔈","صوت سماعة منخفض","speaker low volume صوت سماعة منخفض صوت منخفض مكبّر صوت",6],["🔉","صوت معتدل","speaker medium volume سماعة بصوت منخفض صوت سماعة متوسط صوت معتدل صوت منخفض",6],["🔊","صوت سماعة مرتفع","speaker high volume سماعة بصوت مرتفع صوت سماعة مرتفع مرتفع",6],["📢","مكبر صوت","loudspeaker تواصل سماعة محمولة مجهار مكبر صوت",6],["📣","مضخم الصوت","megaphone تواصل مضخم الصوت هتاف",6],["📯","جرس بريد","postal horn جرس جرس بريد",6],["🔔","جرس","bell جرس كنيسة",6],["🔕","ممنوع استخدام الجرس","bell with slash جرس جرس عليه علامة إلغاء ممنوع استخدام الجرس ممنوع الصوت",6],["🎼","علامة موسيقية","musical score سكور علامة موسيقية موسيقى",6],["🎵","نوتة موسيقية","musical note موسيقى نوتة نوتة موسيقية",6],["🎶","نوتات موسيقية","musical notes موسيقى نوتات نوتات موسيقية نوتة",6],["🎙️","ميكروفون استوديو","studio microphone استوديو مايك موسيقى ميكروفون",6],["🎚️","شريط منسوب","level slider شريط منسوب مؤشر مستوى موسيقى",6],["🎛️","أزرار تحكم","control knobs أزرار تحكم موسيقى",6],["🎤","ميكروفون","microphone كاراوكي مايك ميكروفون",6],["🎧","سماعة رأس","headphone ترفيه سماعة رأس",6],["📻","راديو","radio راديو فيديو",6],["🎷","ساكسفون","saxophone آلة آلة موسيقية ساكسفون موسيقى",6],["🎺","آلة نفخ","trumpet آلة موسيقية آلة نفخ ترومبت عزف",6],["🪊","trombone","trombone ",6],["🪗","أكورديون","accordion آلة موسيقية أكورديون",6],["🎸","غيتار","guitar آلة آلة موسيقية غيتار موسيقى",6],["🎹","بيانو","musical keyboard بيانو عزف لوحة مفاتيح لوحة مفاتيح موسيقية",6],["🎻","كمان","violin آلة موسيقية عزف كمان موسيقى",6],["🪕","آلة بانجو","banjo آلة بانجو موسيقى وتريات",6],["🥁","طبلة","drum طبلة عصا الطبلة موسيقى",6],["🪘","طبل طويل","long drum دق طبل طبل طويل كونغا",6],["🪇","مركاس","maracas آلة موسيقية خشخيشة دق مركاس",6],["🪈","فلوت","flute فلوت قصبة مزمار موسيقى",6],["🪉","harp","harp ",6],["📱","هاتف جوال","mobile phone خلوي محمول نقال هاتف جوال",6],["📲","هاتف جوال مع سهم","mobile phone with arrow إجراء مكالمة هاتف هاتف جوال هاتف جوال مع سهم",6],["☎️","هاتف أرضي","telephone هاتف هاتف أرضي",6],["📞","سماعة هاتف","telephone receiver تليفون تواصل سماعة هاتف هاتف",6],["📟","جهاز نداء آلي","pager تواصل جهاز نداء آلي",6],["📠","فاكس","fax machine تواصل فاكس",6],["🔋","بطارية","battery بطارية طاقة",6],["🪫","بطارية ضعيفة","low battery إلكتروني بطارية ضعيفة",6],["🔌","فيشة كهرباء","electric plug فيشة كهرباء كهرباء",6],["💻","كمبيوتر محمول","laptop شخصي كمبيوتر كمبيوتر محمول لابتوب",6],["🖥️","كمبيوتر","desktop computer سطح مكتب كمبيوتر",6],["🖨️","طابعة","printer طابعة كمبيوتر",6],["⌨️","لوحة مفاتيح","keyboard الكمبيوتر لوحة مفاتيح",6],["🖱️","ماوس","computer mouse 3 ثلاثة زر كمبيوتر",6],["🖲️","كرة مسار","trackball كرة مسار كمبيوتر",6],["💽","قرص كمبيوتر","computer disk قرص قرص كمبيوتر",6],["💾","قرص مرن","floppy disk فلوبي قرص قرص مرن",6],["💿","سي دي","optical disk دي في دي سي دي قرص قرص ضوئي",6],["📀","قرص Dvd","dvd قرص قرص dvd قرص دي في دي",6],["🧮","معداد","abacus تعداد معداد",6],["🎥","كاميرا أفلام","movie camera سينما فيلم كاميرا كاميرا أفلام",6],["🎞️","شريط سينمائي","film frames إطارات سينما شريط سينمائي فيلم",6],["📽️","جهاز عرض أفلام","film projector أفلام إسقاط فيديو جهاز عرض أفلام سينما",6],["🎬","كلاكيت","clapper board ترفيه فيلم كلاكيت",6],["📺","تليفزيون","television تليفزيون فيديو",6],["📷","كاميرا","camera فيديو كاميرا",6],["📸","كاميرا بفلاش","camera with flash فلاش فيديو كاميرا كاميرا بفلاش",6],["📹","كاميرا فيديو","video camera فيديو كاميرا",6],["📼","شريط فيديو","videocassette شريط فيديو",6],["🔍","عدسة مكبرة اتجاه اليسار","magnifying glass tilted left بحث عدسة عدسة مكبرة اتجاه اليسار عدسة مكبرة لليسار",6],["🔎","عدسة مكبرة اتجاه اليمين","magnifying glass tilted right بحث عدسة عدسة مكبرة اتجاه اليمين عدسة مكبرة لليمين",6],["🕯️","شمعة","candle شمعة ضوء",6],["💡","مصباح مضاء","light bulb كهرباء لمبة مضيئة مصباح مضاء",6],["🔦","ضوء فلاش","flashlight ضوء ضوء فلاش كشاف كهربائي",6],["🏮","فانوس بورق أحمر","red paper lantern إزاكايا فانوس فانوس بورق أحمر مطعم",6],["🪔","مصباح ضياء","diya lamp إضاءة زيت مصباح مصباح ضياء",6],["📔","دفتر مزين","notebook with decorative cover دفتر مزخرف دفتر مزين دفتر ملاحظات غلاف",6],["📕","كتاب مغلق","closed book كتاب كتاب مغلق",6],["📖","كتاب مفتوح","open book كتاب كتاب مفتوح",6],["📗","كتاب أخضر","green book كتاب كتاب أخضر",6],["📘","كتاب أزرق","blue book أزرق كتاب",6],["📙","كتاب برتقالي","orange book كتاب كتاب برتقالي",6],["📚","كتب","books كتاب كتب",6],["📓","دفتر ملاحظات","notebook دفتر دفتر ملاحظات",6],["📒","دفتر","ledger دفتر كراسة ملاحظات",6],["📃","صفحة ملفوفة","page with curl صفحة صفحة بطية صفحة ملفوفة",6],["📜","ورقة ملفوفة","scroll ورقة ورقة ملفوفة",6],["📄","مستند","page facing up صفحة صفحة بوجه لأعلى مستند وجه لأعلى",6],["📰","جريدة","newspaper أخبار جريدة صحيفة",6],["🗞️","صحيفة مطوية","rolled-up newspaper أخبار جريدة صحيفة مطوية",6],["📑","لصاقات علامات توقف قراءة","bookmark tabs علامة لصاقات علامات توقف قراءة لصاقة",6],["🔖","علامة توقف قراءة","bookmark علامة علامة توقف قراءة",6],["🏷️","ملصق","label علامة ملصق",6],["🪙","عملة معدنية","coin ذهب عملة معدنية فضة كنز",6],["💰","حقيبة نقود","money bag أموال حقيبة دولارات حقيبة نقود شنطة",6],["🪎","treasure chest","treasure chest ",6],["💴","ورقة ين","yen banknote أموال بانكنوت ورقة ين ين",6],["💵","ورقة دولار","dollar banknote أموال بنكنوت ورقة دولار",6],["💶","ورقة يورو","euro banknote أموال بانكنوت ورقة يورو يورو",6],["💷","ورقة جنيه","pound banknote أموال بانكنوت جنيه ورقة جنيه",6],["💸","أموال تطير","money with wings أموال أموال بأجنحة أموال تطير بانكنوت طائر",6],["💳","بطاقة ائتمان","credit card بطاقة بطاقة ائتمان",6],["🧾","إيصال","receipt إيصال برهان حفظ الدفاتر دليل",6],["💹","مخطط لبيانات متزايدة مع الين","chart increasing with yen أسهم مرتفعة سوق مخطط لبيانات متزايدة مع الين",6],["✉️","ظرف","envelope بريد إلكتروني رسالة ظرف",6],["📧","بريد إلكتروني","e-mail بريد بريد إلكتروني تواصل خطاب",6],["📨","بريد وارد","incoming envelope بريد بريد إلكتروني بريد مستلم تواصل",6],["📩","بريد صادر","envelope with arrow بريد بريد إلكتروني بريد مرسل تواصل",6],["📤","صندوق صادر","outbox tray بريد تواصل صندوق صندوق الوارد",6],["📥","صندوق وارد","inbox tray بريد بريد مستلم تواصل صندوق وارد",6],["📦","طرد","package رزمة طرد علبة",6],["📫","صندوق بريد مغلق بإشارة مرفوعة","closed mailbox with raised flag صندوق بريد بعلامة لأعلى صندوق بريد مغلق بإشارة مرفوعة مغلق",6],["📪","صندوق بريد مغلق بإشارة لأسفل","closed mailbox with lowered flag صندوق بريد بعلامة لأسفل صندوق بريد مغلق بإشارة لأسفل مغلق",6],["📬","صندوق بريد مفتوح بإشارة مرفوعة","open mailbox with raised flag صندوق بريد بعلامة لأسفل صندوق بريد مفتوح بإشارة مرفوعة مفتوح",6],["📭","صندوق بريد مفتوح بإشارة لأسفل","open mailbox with lowered flag صندوق بريد بعلامة لأعلى صندوق بريد مفتوح بإشارة لأسفل مفتوح",6],["📮","صندوق بريد","postbox بريد صندوق بريد",6],["🗳️","صندوق اقتراع وورقة اقتراع","ballot box with ballot اقتراع صندوق صندوق اقتراع وورقة اقتراع",6],["✏️","قلم رصاص","pencil رصاص قلم",6],["✒️","سن قلم أسود","black nib سن سن قلم أسود قلم",6],["🖋️","قلم حبر","fountain pen حبر قلم محبرة",6],["🖊️","قلم","pen جاف حبر قلم",6],["🖌️","فرشاة ألوان","paintbrush رسم فرشاة ألوان",6],["🖍️","قلم شمع ملون","crayon قلم ألوان قلم شمع ملون",6],["📝","مذكرة","memo تواصل مذكرة",6],["🪌","eraser","eraser ",6],["💼","حقيبة كتب","briefcase حقيبة حقيبة كتب",6],["📁","مجلد ملفات","file folder مجلد مجلد ملفات ملف",6],["📂","مجلد مفتوح","open file folder مجلد مجلد ملفات مفتوح مفتوح ملف",6],["🗂️","حاجز بطاقات","card index dividers بطاقة حاجز بطاقات حواجز مؤشر",6],["📅","تقويم","calendar تقويم روزنامة",6],["📆","تقويم بأوراق للقطع","tear-off calendar تقويم بأوراق للقطع روزنامة",6],["🗒️","ورقة ملاحظات","spiral notepad حلزوني ملاحظة ورقة ورقة ملاحظات",6],["🗓️","تقويم حلزوني","spiral calendar تقويم حلزوني ورقة",6],["📇","فهرس بطاقات","card index فهرس فهرس بطاقات",6],["📈","اتجاه لأعلى","chart increasing اتجاه لأعلى ارتفاع مخطط",6],["📉","مخطط بياني لأسفل","chart decreasing انخفاض مخطط مخطط بياني لأسفل",6],["📊","مخطط بياني شريطي","bar chart مخطط مخطط بياني شريطي مخطط شريطي",6],["📋","لوح كتابة مشبكي","clipboard لوح كتابة مشبكي مشبك",6],["📌","دبوس ضغط","pushpin دبوس دبوس ضغط",6],["📍","دبوس مستدير","round pushpin دبوس دبوس مستدير مشبك",6],["📎","مشبك ورق","paperclip مشبك مشبك ورق",6],["🖇️","مشبك ورق مقترن","linked paperclips أوراق مشبك مشبك ورق مقترن",6],["📏","مسطرة","straight ruler حافة مستوية مسطرة",6],["📐","مسطرة مثلثة","triangular ruler مثلث مثلث رسم مسطرة مسطرة مثلثة",6],["✂️","مقص","scissors أداة مقص",6],["🗃️","صندوق بطاقات","card file box بطاقة صندوق صندوق بطاقات ملف",6],["🗄️","خزانة ملفات","file cabinet خزانة خزانة ملفات ملف",6],["🗑️","سلة نفايات","wastebasket سلة نفايات",6],["🔒","قفل","locked قفل مغلق",6],["🔓","قفل مفتوح","unlocked فتح قفل قفل مفتوح",6],["🔏","قفل مغلق بقلم","locked with pen خصوصية قفل عليه قلم حبر قفل مغلق بقلم",6],["🔐","قفل مغلق بمفتاح","locked with key آمن قفل عليه مفتاح قفل مغلق بمفتاح",6],["🔑","مفتاح","key كلمة مرور مفتاح",6],["🗝️","مفتاح قديم","old key قديم قفل مفتاح",6],["🪍","net with handle","net with handle ",6],["🔨","مطرقة","hammer عدة مطرقة",6],["🪓","بلطة","axe بلطة تقسيم تقطيع خشب",6],["⛏️","فأس","pick أداة تنقيب فأس",6],["⚒️","مطرقة ومثقاب","hammer and pick أداة ثقب شاكوش مطرقة",6],["🛠️","شاكوش ومفتاح","hammer and wrench أداة شاكوش شاكوش ومفتاح مفتاح",6],["🗡️","خنجر","dagger خنجر سكين سلاح",6],["⚔️","سيفان متصالبان","crossed swords سلاح سيفان سيفان متصالبان معقوق",6],["💣","قنبلة","bomb قنبلة مشاعر",6],["🪃","خذوف مرتد","boomerang أستراليا ارتداد خذوف كيد",6],["🏹","قوس وسهم","bow and arrow برج الرامي رامي سهم قوس",6],["🛡️","درع","shield درع سلاح",6],["🪚","منشار يدوي","carpentry saw أداة خشب منشار منشار يدوي",6],["🔧","مفتاح ربط","wrench عدة مفتاح ربط",6],["🪛","مفك براغي","screwdriver أداة مفك مفك براغي",6],["🔩","صامولة ومسمار","nut and bolt صامولة صامولة ومسمار عدة مسمار",6],["⚙️","ترس","gear أداة ترس",6],["🗜️","آلة ضغط","clamp آلة ضغط أداة ضغط",6],["⚖️","ميزان","balance scale أداة برج توازن عدالة",6],["🦯","عصا سير","white cane أعمى إمكانية الوصول احتياجات خاصة عصا سير",6],["🔗","علامة رابط","link حلقتان روابط علامة رابط",6],["⛓️‍💥","سلسلة مكسورة","broken chain سلسلة مكسورة يكسر، كسر، سلسلة، أصفاد، حرية",6],["⛓️","سلاسل","chains سلاسل سلسلة",6],["🪝","خطاف","hook إبزيم إلتقاط خطاف صنارة",6],["🧰","صندوق أدوات","toolbox أداة صدر صندوق أدوات ميكانيكي",6],["🧲","مغناطيس","magnet جذب حدوة حصان مغناطيس مغناطيسي",6],["🪜","سلّم","ladder تسلق درج سلّم صعود",6],["🪏","shovel","shovel ",6],["⚗️","أمبيق","alembic أداة أمبيق كيمياء",6],["🧪","أنبوب اختبار","test tube أنبوب اختبار تجربة علوم كيمياء",6],["🧫","صحفة بتري","petri dish أحياء أحيائي بكتيريا ثقافة",6],["🧬","الحامض النووي","dna أحيائي الحامض النووي الحياة تطور",6],["🔬","ميكروسكوب","microscope أداة ميكروسكوب",6],["🔭","تليسكوب","telescope أداة تليسكوب",6],["📡","طبق قمر صناعي","satellite antenna تواصل دش طبق قمر صناعي قمر صناعي",6],["💉","إبرة حقن","syringe إبرة حقن حقنة سرنجة طب",6],["🩸","قطرة دم","drop of blood تبرع بالدم حيض طب طمث",6],["💊","حبوب","pill حبوب طب طبيب",6],["🩹","ضمادة لاصقة","adhesive bandage ضمادة لاصقة لاصقة جروح",6],["🩼","عكاز","crutch إعاقة ضرر عصا عكاز",6],["🩺","سماعة طبيب","stethoscope دكتور سماعة طبيب طب طبيب",6],["🩻","أشعة سينية","x-ray أشعة سينية طبي طبيب عظام",6],["🚪","باب","door باب",6],["🛗","مصعد","elevator إمكانية الوصول رافع مصعد",6],["🪞","مرآة","mirror انعكاس عاكس مرآة مرآة معدنية",6],["🪟","نافذة","window إطار إطلالة شفاف فتحة",6],["🛏️","سرير","bed سرير فندق نوم",6],["🛋️","كنبة ومصباح","couch and lamp فندق كنبة كنبة ومصباح مصباح",6],["🪑","كرسي","chair جلوس قعود كرسي مقعد",6],["🚽","مرحاض","toilet حمام مرحاض",6],["🪠","مكبس غطاس","plunger امتصاص حمام سباك سباكة",6],["🚿","دوش","shower استحمام شاور دوش",6],["🛁","حوض استحمام","bathtub حوض استحمام مغطس",6],["🪤","مصيدة فئران","mouse trap طعم فخ كمين مصيدة",6],["🪒","موس حلاقة","razor حاد حلاقة موس حلاقة",6],["🧴","زجاجة غسول","lotion bottle زجاجة غسول شامبو غسول مرطب",6],["🧷","دبوس أمان","safety pin حفاضة حقيبة بانك روك دبوس أمان",6],["🧹","مكنسة","broom تنظيف ساحرة كنس مكنسة",6],["🧺","سلة","basket رحلة قصيرة زراعة سلة غسيل",6],["🧻","لفة ورق","roll of paper لفة ورق مناشف ورقية ورق تواليت",6],["🪣","دلو","bucket برميل خابية دلو وعاء",6],["🧼","صابون","soap استحمام تنظيف رغوة صابون",6],["🫧","فقاعات","bubbles تحت الماء تنظيف جشاء صابون",6],["🪥","فرشاة أسنان","toothbrush أسنان تنظيف حمام فرشاة",6],["🧽","اسفنجة","sponge اسفنجة تنظيف ماص مسامي",6],["🧯","مطفأة حريق","fire extinguisher إخماد إطفاء حريق مطفأة حريق",6],["🛒","عربة التسوق","shopping cart تروللي تسوق عربة عربة التسوق",6],["🚬","سيجارة","cigarette إشارة تدخين سيجارة مسموح بالتدخين",6],["⚰️","تابوت","coffin تابوت موت",6],["🪦","حجر مقبرة","headstone حجر مقبرة شاهد شاهد القبر قبر",6],["⚱️","رماد موتى","funeral urn جنازة رماد رماد موتى وفاة",6],["🧿","الخرزة الزرقاء","nazar amulet الخرزة الزرقاء حسد حظ خرزة",6],["🪬","خمسة","hamsa العذراء تحصين تعويذة خمسة",6],["🗿","تمثال","moai تمثال موياي",6],["🪧","يافطة","placard اعتصام لافتة مظاهرة يافطة",6],["🪪","بطاقة الهوية","identification card أمان بطاقة الهوية بيانات اعتماد رخصة",6],["🏧","علامة ماكينة صرف آلي","atm sign atm صراف آلي علامة صراف آلي علامة ماكينة صراف آلي",7],["🚮","إشارة صندوق النفايات","litter in bin sign إشارة إشارة صندوق النفايات صندوق نفايات ضع النفايات في مكانها",7],["🚰","مياه صالحة للشرب","potable water إشارة مياه شرب مياه صالحة للشرب",7],["♿","كرسي متحرك","wheelchair symbol إشارة دخول رمز كرسي متحرك كرسي متحرك",7],["🚹","للرجال","men’s room إشارة علامة رجال غرفة رجال للرجال",7],["🚺","للسيدات","women’s room إشارة علامة سيدات غرفة سيدات للسيدات",7],["🚻","دورة مياه","restroom حمام دورة مياه مرحاض",7],["🚼","إشارة طفل","baby symbol إشارة طفل طفل طفل داخل السيارة محطة تغيير ملابس أطفال",7],["🚾","حمام","water closet حمام مرحاض",7],["🛂","مراقبة جوازات السفر","passport control جواز سفر مراقبة مراقبة جوازات السفر",7],["🛃","جمارك","customs جمارك جمرك",7],["🛄","استرداد الحقائب","baggage claim استرداد الحقائب حقائب",7],["🛅","أمتعة","left luggage أمتعة خدمة حقائب السفر",7],["⚠️","إشارة تحذير","warning إشارة تحذير",7],["🚸","عبور أطفال","children crossing أطفال إشارة عبور",7],["⛔","ممنوع الدخول","no entry ممنوع ممنوع الدخول",7],["🚫","ممنوع","prohibited إشارة ممنوع ممنوع الدخول",7],["🚳","ممنوع ركوب الدراجات","no bicycles دراجة مركبة ممنوع البسكلتة ممنوع ركوب الدراجات",7],["🚭","ممنوع التدخين","no smoking إشارة ممنوع التدخين",7],["🚯","ممنوع وضع النفايات","no littering إشارة لا تضع نفايات لا نفايات ممنوع وضع النفايات",7],["🚱","مياه غير صالحة للشرب","non-potable water غير صالحة للشرب مياه مياه غير صالحة للشرب",7],["🚷","ممنوع سير المشاة","no pedestrians إشارة مشاة ممنوع سير المشاة",7],["📵","ممنوع استخدام الهاتف الجوال","no mobile phones جوال ممنوع استخدام الهاتف الجوال ممنوع استخدام الهاتف الخلوي ممنوع الاتصال",7],["🔞","ممنوع لأقل من 18 عامًا","no one under eighteen 18 أقل من 18 ممنوع لأقل من 18 عامًا",7],["☢️","إشعاع","radioactive إشارة إشعاع مشع",7],["☣️","خطورة بيولوجية","biohazard إشارة خطر أحيائي خطورة بيولوجية",7],["⬆️","سهم لأعلى","up arrow اتجاه سهم سهم لأعلى شمال",7],["↗️","سهم لأعلى اليمين","up-right arrow اتجاه سهم سهم لأعلى اليمين شمال شرق",7],["➡️","سهم لليمين","right arrow اتجاه سهم سهم لليمين شرق",7],["↘️","سهم لأسفل اليمين","down-right arrow اتجاه جنوب شرق سهم سهم لأسفل اليمين",7],["⬇️","سهم لأسفل","down arrow اتجاه جنوب سهم سهم لأسفل",7],["↙️","سهم لأسفل اليسار","down-left arrow اتجاه جنوب غرب سهم سهم لأسفل اليسار",7],["⬅️","سهم لليسار","left arrow اتجاه سهم سهم لليسار غرب",7],["↖️","سهم لأعلى اليسار","up-left arrow اتجاه سهم سهم لأعلى اليسار شمال غرب",7],["↕️","سهم لأعلى وأسفل","up-down arrow سهم سهم لأعلى وأسفل",7],["↔️","سهم لليسار واليمين","left-right arrow سهم سهم لليسار واليمين",7],["↩️","سهم أيمن بانحناء أيسر","right arrow curving left سهم سهم أيمن بانحناء أيسر",7],["↪️","سهم أيسر بانحناء أيمن","left arrow curving right سهم سهم أيسر بانحناء أيمن",7],["⤴️","سهم لأعلى من اليسار","right arrow curving up سهم سهم لأعلى من اليسار",7],["⤵️","سهم لأسفل من اليسار","right arrow curving down سهم سهم لأسفل من اليسار لأسفل",7],["🔃","سهمان رأسيان مع عقارب الساعة","clockwise vertical arrows أسهم رأسية مع عقارب الساعة أسهم عمودية باتجاه عقارب الساعة سهمان رأسيان مع عقارب الساعة علامة إعادة تحميل",7],["🔄","زر عكس اتجاه عقارب الساعة","counterclockwise arrows button أسهم زر عكس اتجاه عقارب الساعة عكس اتجاه عقارب الساعة",7],["🔙","سهم رجوع","back arrow رجوع مع سهم أيسر سهم سهم أيسر سهم رجوع",7],["🔚","سهم النهاية","end arrow انتهاء مع سهم أيسر سهم سهم أيسر سهم النهاية",7],["🔛","سهم تشغيل","on! arrow تشغيل مع علامة تعجب وسهم تعجب سهم سهم تشغيل",7],["🔜","سهم علامة قريبًا","soon arrow سهم سهم علامة قريبًا علامة قريبًا قريبًا",7],["🔝","السهم لأعلى","top arrow أعلى أعلى مع سهم لأعلى السهم لأعلى سهم لأعلى",7],["🛐","مكان عبادة","place of worship دين عبادة مصلى مكان عبادة",7],["⚛️","نووي","atom symbol إلحاد نواة نووي",7],["🕉️","دين هندوسي","om دين هندوسي",7],["✡️","نجمة داوود","star of david داوود دين نجم نجمة داوود",7],["☸️","عجلة دارما","wheel of dharma بوذي دارما دين عجلة",7],["☯️","نصفان متكاملان","yin yang تكامل دين نصفان متكاملان",7],["✝️","صليب لاتيني","latin cross دين صليب صليب لاتيني مسيحي",7],["☦️","صليب أرثوزوكس","orthodox cross دين صليب صليب أرثوزوكس مسيحية",7],["☪️","هلال ونجمة","star and crescent إسلام دين مسلم هلال ونجمة",7],["☮️","رمز سلام","peace symbol رمز سلام سلام",7],["🕎","شمعدان شعار اليهودية","menorah دين شمعدان شعار اليهودية شموع",7],["🔯","نجمة سداسية","dotted six-pointed star تنجيم نجمة نجمة سداسية",7],["🪯","خندا","khanda السيخ خندا ديانة",7],["♈","الحمل","aries الأبراج الحمل",7],["♉","الثور","taurus الأبراج الثور",7],["♊","الجوزاء","gemini الأبراج الجوزاء",7],["♋","السرطان","cancer الأبراج السرطان",7],["♌","الأسد","leo الأبراج الأسد",7],["♍","العذراء","virgo الأبراج العذراء",7],["♎","الميزان","libra الأبراج الميزان",7],["♏","العقرب","scorpio الأبراج العقرب",7],["♐","القوس","sagittarius الأبراج القوس",7],["♑","الجدي","capricorn الأبراج الجدي",7],["♒","الدلو","aquarius الأبراج الدلو",7],["♓","الحوت","pisces الأبراج الحوت",7],["⛎","الحواء","ophiuchus الأبراج الحواء",7],["🔀","زر أسهم متداخلة","shuffle tracks button أسهم أسهم يمنى متداخلة زر أسهم متداخلة",7],["🔁","زر تكرار","repeat button أسهم اتجاه عقارب الساعة زر تكرار",7],["🔂","زر تكرار مرة واحدة","repeat single button أسهم باتجاه عقارب الساعة مع رقم 1 زر تكرار مرة واحدة",7],["▶️","زر تشغيل","play button زر تشغيل سهم مثلث يمين",7],["⏩","زر تقديم سريع","fast-forward button زر تقديم سريع سهم سهم مزدوج لليمين يمين",7],["⏭️","زر التالي","next track button المشهد التالي المقطع التالي زر التالي سهم",7],["⏯️","زر تشغيل أو إيقاف مؤقت","play or pause button إيقاف مؤقت تشغيل زر تشغيل أو إيقاف مؤقت سهم",7],["◀️","زر ترجيع","reverse button زر ترجيع سهم مثلث يسار",7],["⏪","زر ترجيع سريع","fast reverse button زر ترجيع سريع سهم سهم مزدوج لليسار يسار",7],["⏮️","زر آخر مقطع","last track button آخر مقطع المشهد السابق زر آخر مقطع سهم",7],["🔼","زر لأعلى","upwards button زر زر لأعلى زر مثلث لأعلى مثلث",7],["⏫","زر سريع لأعلى","fast up button أعلى زر سريع لأعلى سهم سهم مزدوج لأعلى",7],["🔽","زر لأسفل","downwards button زر زر لأسفل زر مثلث لأسفل مثلث",7],["⏬","زر سريع لأسفل","fast down button أسفل زر سريع لأسفل سهم",7],["⏸️","زر إيقاف مؤقت","pause button زر إيقاف مؤقت شريط ضعف متوازٍ",7],["⏹️","زر إيقاف","stop button زر إيقاف مربع",7],["⏺️","زر تسجيل","record button دائرة زر تسجيل",7],["⏏️","زر إخراج","eject button خروج زر إخراج",7],["🎦","سينما","cinema ترفيه سينما",7],["🔅","زر سطوع منخفض","dim button زر سطوع منخفض سطوع معتم منخفض",7],["🔆","زر سطوع مرتفع","bright button زر سطوع مرتفع ساطع سطوع",7],["📶","إشارات هوائي","antenna bars إشارات هوائي الإشارة جوال قوة الإشارة",7],["🛜","اتصال لاسلكي","wireless إنترنت اتصال لاسلكي شبكة كمبيوتر",7],["📳","وضع اهتزاز","vibration mode جوال هاتف هاتف خلوي وضع",7],["📴","إغلاق الجوال","mobile phone off إغلاق الجوال جوال هاتف خلوي هاتف مغلق",7],["♀️","رمز أنثى","female sign رمز أنثى مؤنث",7],["♂️","رمز ذكر","male sign رمز ذكر مذكر",7],["⚧️","رمز المتحوّلين جنسيًا","transgender symbol رمز المتحوّلين جنسيًا متحوّل جنسيًا متحوّلة جنسيًا",7],["✖️","ضرب","multiply × x إلغاء ضرب",7],["➕","علامة جمع","plus + جمع رياضيات علامة جمع",7],["➖","علامة طرح","minus − رياضيات طرح علامة طرح",7],["➗","علامة قسمة","divide ÷ رياضيات علامة قسمة قسمة",7],["🟰","علامة يساوي قاتمة","heavy equals sign رياضيات علامة التساوي علامة يساوي قاتمة",7],["♾️","اللا نهاية","infinity إلى الأبد اللا نهائية اللا نهاية المالا نهاية",7],["‼️","تعجب مزدوج","double exclamation mark تعجب تعجب مزدوج علامة",7],["⁉️","تعجب واستفهام","exclamation question mark استفهام التعجب ترقيم تعجب واستفهام",7],["❓","علامة استفهام حمراء","red question mark استفهام علامة استفهام علامة استفهام حمراء",7],["❔","علامة استفهام بيضاء","white question mark استفهام علامة استفهام بيضاء",7],["❕","علامة تعجب بيضاء","white exclamation mark تعجب علامة تعجب بيضاء",7],["❗","علامة تعجب","red exclamation mark ترقيم علامة علامة تعجب",7],["〰️","شرطة مموجة","wavy dash شرطة شرطة مموجة علامة صوت طويل مموج",7],["💱","صرف عملة","currency exchange أموال صرف عملة عملة",7],["💲","علامة دولار","heavy dollar sign أموال علامة دولار",7],["⚕️","رمز طبي","medical symbol رمز طبي طب فريق",7],["♻️","رمز تدوير","recycling symbol إشارة تدوير رمز تدوير صلبة",7],["⚜️","زنبقة","fleur-de-lis زنبقة زهرة",7],["🔱","رمز ثلاثي الشعب","trident emblem رمز ثلاثي الشعب شعار مرساة",7],["📛","ملصق اسم","name badge اسم ملصق",7],["🔰","ورقة خضراء وصفراء","japanese symbol for beginner أخضر وأصفر مبتدئ ورقة خضراء وصفراء ياباني",7],["⭕","دائرة كبيرة سميكة","hollow red circle o دائرة دائرة كبيرة سميكة",7],["✅","علامة تحديد بيضاء","check mark button تحديد علامة تحديد بيضاء",7],["☑️","مربع اقتراع محدد","check box with check اختيار اقتراع مربع مربع اقتراع محدد",7],["✔️","علامة صح","check mark تحديد علامة علامة صح",7],["❌","علامة X","cross mark إلغاء اكس ضرب علامة",7],["❎","علامة X في مربع","cross mark button علامة علامة x في مربع مربع",7],["➰","عقدة","curly loop أنشوطة عقدة",7],["➿","عقدة مزدوجة","double curly loop اتصال مجاني اليابان عقدة عقدة مزدوجة",7],["〽️","بديل","part alternation mark بديل جزء علامة",7],["✳️","نجمة ثمانية","eight-spoked asterisk نجمة نجمة ثمانية",7],["✴️","نجمة بثمان نقاط","eight-pointed star نجمة نجمة بثمان نقاط",7],["❇️","ومضة","sparkle شرارة ومضة",7],["©️","علامة حقوق نشر","copyright حقوق طبع علامة حقوق نشر",7],["®️","مسجَّل","registered علامة التسجيل مسجَّل",7],["™️","إشارة علامة تجارية","trade mark إشارة إشارة علامة تجارية علامة تجارية",7],["🫟","splatter","splatter ",7],["#️⃣","keycap: #","keycap: # ",7],["*️⃣","keycap: *","keycap: * ",7],["0️⃣","keycap: 0","keycap: 0 ",7],["1️⃣","keycap: 1","keycap: 1 ",7],["2️⃣","keycap: 2","keycap: 2 ",7],["3️⃣","keycap: 3","keycap: 3 ",7],["4️⃣","keycap: 4","keycap: 4 ",7],["5️⃣","keycap: 5","keycap: 5 ",7],["6️⃣","keycap: 6","keycap: 6 ",7],["7️⃣","keycap: 7","keycap: 7 ",7],["8️⃣","keycap: 8","keycap: 8 ",7],["9️⃣","keycap: 9","keycap: 9 ",7],["🔟","keycap: 10","keycap: 10 ",7],["🔠","أحرف كبيرة","input latin uppercase أحرف كبيرة حرف لاتيني كبير",7],["🔡","أحرف صغيرة","input latin lowercase أحرف صغيرة حرف لاتيني صغير",7],["🔢","أرقام","input numbers أرقام أرقام إدخال",7],["🔣","رموز","input symbols رموز رموز إدخال",7],["🔤","أبجدية لاتينية","input latin letters abc أبجدية إدخال لاتينية أبجدية لاتينية إنجليزي",7],["🅰️","زر A","a button (blood type) إيه زر a فصيلة",7],["🆎","زر AB (فئة الدم)","ab button (blood type) إيه بي زر ab (فئة الدم) فصيلة",7],["🅱️","زر B","b button (blood type) بي زر b فصيلة",7],["🆑","مسح داخل مربع","cl button مسح مسح داخل مربع",7],["🆒","بارد داخل مربع","cool button بارد بارد داخل مربع لطيف",7],["🆓","زر \"مجاني\"","free button free حر زر \"مجاني\" كلمة free في مربع",7],["ℹ️","مصدر معلومات","information مصدر معلومات معلومات",7],["🆔","زر \"معرّف الهويّة\"","id button id id في مربع زر \"معرّف الهويّة\" هوية",7],["Ⓜ️","حرف إم","circled m إم حرف إم دائرة",7],["🆕","زر \"جديد\"","new button new جديد زر \"جديد\" كلمة new في مربع",7],["🆖","زر \"غير جيد\"","ng button ng ng في مربع زر \"غير جيد\"",7],["🅾️","زر O","o button (blood type) زر o فصيلة أو",7],["🆗","زر \"موافق\"","ok button ok ok في مربع زر \"موافق\" موافق",7],["🅿️","انتظار سيارات","p button انتظار انتظار سيارات",7],["🆘","زر \"طوارئ\"","sos button sos sos في مربع زر \"طوارئ\" مساعدة",7],["🆙","أعلى","up! button أعلى علامة",7],["🆚","ضد","vs button ضد في مقابل",7],["🈁","هنا بالياباني في مربع","japanese “here” button هنا بالياباني في مربع ياباني",7],["🈂️","الزر /خدمة برسوم/ باليابانية","japanese “service charge” button الزر /خدمة برسوم/ باليابانية ياباني",7],["🈷️","الزر /مبلغ شهري/ باليابانية","japanese “monthly amount” button الزر /مبلغ شهري/ باليابانية اليابانية",7],["🈶","الزر /غير مجاني/ باليابانية","japanese “not free of charge” button الزر /غير مجاني/ باليابانية يابان",7],["🈯","الزر /محجوز/ باليابانية","japanese “reserved” button الزر /محجوز/ باليابانية الياباني",7],["🉐","الزر /صفقة/ باليابانية","japanese “bargain” button الزر /صفقة/ باليابانية اليابان",7],["🈹","الزر /خصم/ باليابانية","japanese “discount” button الزر /خصم/ باليابانية باليابانية",7],["🈚","الزر /مجاناً/ باليابانية","japanese “free of charge” button الزر /مجاناً/ باليابانية الياباني",7],["🈲","الزر /ممنوع/ باليابانية","japanese “prohibited” button الزر /ممنوع/ باليابانية ياباني",7],["🉑","الزر /مقبول/ باليابانية","japanese “acceptable” button الزر /مقبول/ باليابانية صينية",7],["🈸","الزر /تطبيق/ باليابانية","japanese “application” button الزر /تطبيق/ باليابانية صيني",7],["🈴","الزر /درجة النجاح/ باليابانية","japanese “passing grade” button الزر /درجة النجاح/ باليابانية الصينية",7],["🈳","الزر /خالٍ/ باليابانية","japanese “vacancy” button الزر /خالٍ/ باليابانية صيني",7],["㊗️","الزر /تهانينا/ باليابانية","japanese “congratulations” button الزر /تهانينا/ باليابانية تهانينا صينية مبروك",7],["㊙️","الزر /سر/ باليابانية","japanese “secret” button الزر /سر/ باليابانية سر صيني",7],["🈺","الزر /عمل/ باليابانية","japanese “open for business” button الزر /عمل/ باليابانية صيني",7],["🈵","الزر /غير خالٍ/ باليابانية","japanese “no vacancy” button الزر /غير خالٍ/ باليابانية الصينية",7],["🔴","دائرة حمراء","red circle أحمر دائرة دائرة حمراء دائرة حمراء كبيرة",7],["🟠","دائرة برتقالية","orange circle برتقالي دائرة دائرة برتقالية",7],["🟡","دائرة صفراء","yellow circle أصفر دائرة دائرة صفراء",7],["🟢","دائرة خضراء","green circle أخضر دائرة دائرة خضراء",7],["🔵","دائرة زرقاء","blue circle أزرق دائرة دائرة زرقاء دائرة زرقاء كبيرة",7],["🟣","دائرة بنفسجية","purple circle بنفسجي دائرة دائرة بنفسجية",7],["🟤","دائرة بنية","brown circle بني دائرة دائرة بنية",7],["⚫","دائرة سوداء","black circle دائرة دائرة سوداء هندسية",7],["⚪","دائرة بيضاء","white circle دائرة دائرة بيضاء هندسي",7],["🟥","مربع أحمر","red square أحمر مربع",7],["🟧","مربع برتقالي","orange square برتقالي مربع",7],["🟨","مربع أصفر","yellow square أصفر مربع",7],["🟩","مربع أخضر","green square أخضر مربع",7],["🟦","مربع أزرق","blue square أزرق مربع",7],["🟪","مربع بنفسجي","purple square بنفسجي مربع",7],["🟫","مربع بني","brown square بني مربع",7],["⬛","مربع كبير أسود","black large square مربع مربع كبير أسود هندسي",7],["⬜","مربع كبير أبيض","white large square مربع مربع كبير أبيض هندسي",7],["◼️","مربع متوسط أسود","black medium square مربع مربع متوسط أسود هندسي",7],["◻️","مربع متوسط أبيض","white medium square مربع مربع متوسط أبيض هندسي",7],["◾","مربع صغير متوسط أسود","black medium-small square مربع مربع صغير متوسط أسود هندسي",7],["◽","مربع صغير متوسط أبيض","white medium-small square مربع مربع صغير متوسط أبيض هندسي",7],["▪️","مربع صغير أسود","black small square مربع مربع صغير أسود هندسي",7],["▫️","مربع صغير أبيض","white small square مربع مربع صغير أبيض هندسة",7],["🔶","ماسة برتقالي كبيرة","large orange diamond برتقالي ماسة ماسة برتقالي كبيرة ماسة برتقالية كبيرة",7],["🔷","ماسة زرقاء كبيرة","large blue diamond أزرق ماسة ماسة زرقاء كبيرة",7],["🔸","ماسة برتقالي صغيرة","small orange diamond برتقالي ماسة ماسة برتقالي صغيرة ماسة برتقالية صغيرة",7],["🔹","ماسة زرقاء صغيرة","small blue diamond أزرق ماسة ماسة زرقاء صغيرة",7],["🔺","مثلث لأعلى أحمر","red triangle pointed up أحمر مثلث مثلث أحمر لأعلى مثلث لأعلى أحمر",7],["🔻","مثلث لأسفل أحمر","red triangle pointed down أحمر مثلث مثلث أحمر لأسفل مثلث لأسفل أحمر",7],["💠","ماسة مع نقطة","diamond with a dot جذاب شكل ماسة ماسة ماسة مع نقطة",7],["🔘","زر تبادلي","radio button تبادلي زر",7],["🔳","زر مربع أبيض","white square button زر زر مربع أبيض مربع",7],["🔲","زر مربع أسود","black square button زر زر مربع أسود مربع",7],["🏁","علم مربعات","chequered flag رياضة سباق علم علم مربعات",8],["🚩","علم مثلث","triangular flag علم علم مثلث علم معلومات موقع علم موقع مثلث",8],["🎌","علمان متقاطعان","crossed flags أعلام أعلام متقاطعة أعلام متقاطعة لليابان احتفال",8],["🏴","علم أسود يرفرف","black flag علم أسود يرفرف يرفرف",8],["🏳️","علم أبيض يرفرف","white flag رفرفة علم أبيض يرفرف",8],["🏳️‍🌈","علم ألوان طيف","rainbow flag ألوان طيف علم علم ألوان طيف",8],["🏳️‍⚧️","علم المتحولين جنسيًا","transgender flag أبيض أزرق أزرق خفيف المتحولون جنسيًا",8],["🏴‍☠️","علم قراصنة","pirate flag جولي روجر علم قراصنة قراصنة قرصنة",8],["🇦🇨","flag: Ascension Island","flag: ascension island ",8],["🇦🇩","flag: Andorra","flag: andorra ",8],["🇦🇪","flag: United Arab Emirates","flag: united arab emirates ",8],["🇦🇫","flag: Afghanistan","flag: afghanistan ",8],["🇦🇬","flag: Antigua & Barbuda","flag: antigua & barbuda ",8],["🇦🇮","flag: Anguilla","flag: anguilla ",8],["🇦🇱","flag: Albania","flag: albania ",8],["🇦🇲","flag: Armenia","flag: armenia ",8],["🇦🇴","flag: Angola","flag: angola ",8],["🇦🇶","flag: Antarctica","flag: antarctica ",8],["🇦🇷","flag: Argentina","flag: argentina ",8],["🇦🇸","flag: American Samoa","flag: american samoa ",8],["🇦🇹","flag: Austria","flag: austria ",8],["🇦🇺","flag: Australia","flag: australia ",8],["🇦🇼","flag: Aruba","flag: aruba ",8],["🇦🇽","flag: Åland Islands","flag: åland islands ",8],["🇦🇿","flag: Azerbaijan","flag: azerbaijan ",8],["🇧🇦","flag: Bosnia & Herzegovina","flag: bosnia & herzegovina ",8],["🇧🇧","flag: Barbados","flag: barbados ",8],["🇧🇩","flag: Bangladesh","flag: bangladesh ",8],["🇧🇪","flag: Belgium","flag: belgium ",8],["🇧🇫","flag: Burkina Faso","flag: burkina faso ",8],["🇧🇬","flag: Bulgaria","flag: bulgaria ",8],["🇧🇭","flag: Bahrain","flag: bahrain ",8],["🇧🇮","flag: Burundi","flag: burundi ",8],["🇧🇯","flag: Benin","flag: benin ",8],["🇧🇱","flag: St. Barthélemy","flag: st. barthélemy ",8],["🇧🇲","flag: Bermuda","flag: bermuda ",8],["🇧🇳","flag: Brunei","flag: brunei ",8],["🇧🇴","flag: Bolivia","flag: bolivia ",8],["🇧🇶","flag: Caribbean Netherlands","flag: caribbean netherlands ",8],["🇧🇷","flag: Brazil","flag: brazil ",8],["🇧🇸","flag: Bahamas","flag: bahamas ",8],["🇧🇹","flag: Bhutan","flag: bhutan ",8],["🇧🇻","flag: Bouvet Island","flag: bouvet island ",8],["🇧🇼","flag: Botswana","flag: botswana ",8],["🇧🇾","flag: Belarus","flag: belarus ",8],["🇧🇿","flag: Belize","flag: belize ",8],["🇨🇦","flag: Canada","flag: canada ",8],["🇨🇨","flag: Cocos (Keeling) Islands","flag: cocos (keeling) islands ",8],["🇨🇩","flag: Congo - Kinshasa","flag: congo - kinshasa ",8],["🇨🇫","flag: Central African Republic","flag: central african republic ",8],["🇨🇬","flag: Congo - Brazzaville","flag: congo - brazzaville ",8],["🇨🇭","flag: Switzerland","flag: switzerland ",8],["🇨🇮","flag: Côte d’Ivoire","flag: côte d’ivoire ",8],["🇨🇰","flag: Cook Islands","flag: cook islands ",8],["🇨🇱","flag: Chile","flag: chile ",8],["🇨🇲","flag: Cameroon","flag: cameroon ",8],["🇨🇳","flag: China","flag: china ",8],["🇨🇴","flag: Colombia","flag: colombia ",8],["🇨🇵","flag: Clipperton Island","flag: clipperton island ",8],["🇨🇶","flag: Sark","flag: sark ",8],["🇨🇷","flag: Costa Rica","flag: costa rica ",8],["🇨🇺","flag: Cuba","flag: cuba ",8],["🇨🇻","flag: Cape Verde","flag: cape verde ",8],["🇨🇼","flag: Curaçao","flag: curaçao ",8],["🇨🇽","flag: Christmas Island","flag: christmas island ",8],["🇨🇾","flag: Cyprus","flag: cyprus ",8],["🇨🇿","flag: Czechia","flag: czechia ",8],["🇩🇪","flag: Germany","flag: germany ",8],["🇩🇬","flag: Diego Garcia","flag: diego garcia ",8],["🇩🇯","flag: Djibouti","flag: djibouti ",8],["🇩🇰","flag: Denmark","flag: denmark ",8],["🇩🇲","flag: Dominica","flag: dominica ",8],["🇩🇴","flag: Dominican Republic","flag: dominican republic ",8],["🇩🇿","flag: Algeria","flag: algeria ",8],["🇪🇦","flag: Ceuta & Melilla","flag: ceuta & melilla ",8],["🇪🇨","flag: Ecuador","flag: ecuador ",8],["🇪🇪","flag: Estonia","flag: estonia ",8],["🇪🇬","flag: Egypt","flag: egypt ",8],["🇪🇭","flag: Western Sahara","flag: western sahara ",8],["🇪🇷","flag: Eritrea","flag: eritrea ",8],["🇪🇸","flag: Spain","flag: spain ",8],["🇪🇹","flag: Ethiopia","flag: ethiopia ",8],["🇪🇺","flag: European Union","flag: european union ",8],["🇫🇮","flag: Finland","flag: finland ",8],["🇫🇯","flag: Fiji","flag: fiji ",8],["🇫🇰","flag: Falkland Islands","flag: falkland islands ",8],["🇫🇲","flag: Micronesia","flag: micronesia ",8],["🇫🇴","flag: Faroe Islands","flag: faroe islands ",8],["🇫🇷","flag: France","flag: france ",8],["🇬🇦","flag: Gabon","flag: gabon ",8],["🇬🇧","flag: United Kingdom","flag: united kingdom ",8],["🇬🇩","flag: Grenada","flag: grenada ",8],["🇬🇪","flag: Georgia","flag: georgia ",8],["🇬🇫","flag: French Guiana","flag: french guiana ",8],["🇬🇬","flag: Guernsey","flag: guernsey ",8],["🇬🇭","flag: Ghana","flag: ghana ",8],["🇬🇮","flag: Gibraltar","flag: gibraltar ",8],["🇬🇱","flag: Greenland","flag: greenland ",8],["🇬🇲","flag: Gambia","flag: gambia ",8],["🇬🇳","flag: Guinea","flag: guinea ",8],["🇬🇵","flag: Guadeloupe","flag: guadeloupe ",8],["🇬🇶","flag: Equatorial Guinea","flag: equatorial guinea ",8],["🇬🇷","flag: Greece","flag: greece ",8],["🇬🇸","flag: South Georgia & South Sandwich Islands","flag: south georgia & south sandwich islands ",8],["🇬🇹","flag: Guatemala","flag: guatemala ",8],["🇬🇺","flag: Guam","flag: guam ",8],["🇬🇼","flag: Guinea-Bissau","flag: guinea-bissau ",8],["🇬🇾","flag: Guyana","flag: guyana ",8],["🇭🇰","flag: Hong Kong SAR China","flag: hong kong sar china ",8],["🇭🇲","flag: Heard Island & McDonald Islands","flag: heard island & mcdonald islands ",8],["🇭🇳","flag: Honduras","flag: honduras ",8],["🇭🇷","flag: Croatia","flag: croatia ",8],["🇭🇹","flag: Haiti","flag: haiti ",8],["🇭🇺","flag: Hungary","flag: hungary ",8],["🇮🇨","flag: Canary Islands","flag: canary islands ",8],["🇮🇩","flag: Indonesia","flag: indonesia ",8],["🇮🇪","flag: Ireland","flag: ireland ",8],["🇮🇱","flag: Israel","flag: israel ",8],["🇮🇲","flag: Isle of Man","flag: isle of man ",8],["🇮🇳","flag: India","flag: india ",8],["🇮🇴","flag: British Indian Ocean Territory","flag: british indian ocean territory ",8],["🇮🇶","flag: Iraq","flag: iraq ",8],["🇮🇷","flag: Iran","flag: iran ",8],["🇮🇸","flag: Iceland","flag: iceland ",8],["🇮🇹","flag: Italy","flag: italy ",8],["🇯🇪","flag: Jersey","flag: jersey ",8],["🇯🇲","flag: Jamaica","flag: jamaica ",8],["🇯🇴","flag: Jordan","flag: jordan ",8],["🇯🇵","flag: Japan","flag: japan ",8],["🇰🇪","flag: Kenya","flag: kenya ",8],["🇰🇬","flag: Kyrgyzstan","flag: kyrgyzstan ",8],["🇰🇭","flag: Cambodia","flag: cambodia ",8],["🇰🇮","flag: Kiribati","flag: kiribati ",8],["🇰🇲","flag: Comoros","flag: comoros ",8],["🇰🇳","flag: St. Kitts & Nevis","flag: st. kitts & nevis ",8],["🇰🇵","flag: North Korea","flag: north korea ",8],["🇰🇷","flag: South Korea","flag: south korea ",8],["🇰🇼","flag: Kuwait","flag: kuwait ",8],["🇰🇾","flag: Cayman Islands","flag: cayman islands ",8],["🇰🇿","flag: Kazakhstan","flag: kazakhstan ",8],["🇱🇦","flag: Laos","flag: laos ",8],["🇱🇧","flag: Lebanon","flag: lebanon ",8],["🇱🇨","flag: St. Lucia","flag: st. lucia ",8],["🇱🇮","flag: Liechtenstein","flag: liechtenstein ",8],["🇱🇰","flag: Sri Lanka","flag: sri lanka ",8],["🇱🇷","flag: Liberia","flag: liberia ",8],["🇱🇸","flag: Lesotho","flag: lesotho ",8],["🇱🇹","flag: Lithuania","flag: lithuania ",8],["🇱🇺","flag: Luxembourg","flag: luxembourg ",8],["🇱🇻","flag: Latvia","flag: latvia ",8],["🇱🇾","flag: Libya","flag: libya ",8],["🇲🇦","flag: Morocco","flag: morocco ",8],["🇲🇨","flag: Monaco","flag: monaco ",8],["🇲🇩","flag: Moldova","flag: moldova ",8],["🇲🇪","flag: Montenegro","flag: montenegro ",8],["🇲🇫","flag: St. Martin","flag: st. martin ",8],["🇲🇬","flag: Madagascar","flag: madagascar ",8],["🇲🇭","flag: Marshall Islands","flag: marshall islands ",8],["🇲🇰","flag: North Macedonia","flag: north macedonia ",8],["🇲🇱","flag: Mali","flag: mali ",8],["🇲🇲","flag: Myanmar (Burma)","flag: myanmar (burma) ",8],["🇲🇳","flag: Mongolia","flag: mongolia ",8],["🇲🇴","flag: Macao SAR China","flag: macao sar china ",8],["🇲🇵","flag: Northern Mariana Islands","flag: northern mariana islands ",8],["🇲🇶","flag: Martinique","flag: martinique ",8],["🇲🇷","flag: Mauritania","flag: mauritania ",8],["🇲🇸","flag: Montserrat","flag: montserrat ",8],["🇲🇹","flag: Malta","flag: malta ",8],["🇲🇺","flag: Mauritius","flag: mauritius ",8],["🇲🇻","flag: Maldives","flag: maldives ",8],["🇲🇼","flag: Malawi","flag: malawi ",8],["🇲🇽","flag: Mexico","flag: mexico ",8],["🇲🇾","flag: Malaysia","flag: malaysia ",8],["🇲🇿","flag: Mozambique","flag: mozambique ",8],["🇳🇦","flag: Namibia","flag: namibia ",8],["🇳🇨","flag: New Caledonia","flag: new caledonia ",8],["🇳🇪","flag: Niger","flag: niger ",8],["🇳🇫","flag: Norfolk Island","flag: norfolk island ",8],["🇳🇬","flag: Nigeria","flag: nigeria ",8],["🇳🇮","flag: Nicaragua","flag: nicaragua ",8],["🇳🇱","flag: Netherlands","flag: netherlands ",8],["🇳🇴","flag: Norway","flag: norway ",8],["🇳🇵","flag: Nepal","flag: nepal ",8],["🇳🇷","flag: Nauru","flag: nauru ",8],["🇳🇺","flag: Niue","flag: niue ",8],["🇳🇿","flag: New Zealand","flag: new zealand ",8],["🇴🇲","flag: Oman","flag: oman ",8],["🇵🇦","flag: Panama","flag: panama ",8],["🇵🇪","flag: Peru","flag: peru ",8],["🇵🇫","flag: French Polynesia","flag: french polynesia ",8],["🇵🇬","flag: Papua New Guinea","flag: papua new guinea ",8],["🇵🇭","flag: Philippines","flag: philippines ",8],["🇵🇰","flag: Pakistan","flag: pakistan ",8],["🇵🇱","flag: Poland","flag: poland ",8],["🇵🇲","flag: St. Pierre & Miquelon","flag: st. pierre & miquelon ",8],["🇵🇳","flag: Pitcairn Islands","flag: pitcairn islands ",8],["🇵🇷","flag: Puerto Rico","flag: puerto rico ",8],["🇵🇸","flag: Palestinian Territories","flag: palestinian territories ",8],["🇵🇹","flag: Portugal","flag: portugal ",8],["🇵🇼","flag: Palau","flag: palau ",8],["🇵🇾","flag: Paraguay","flag: paraguay ",8],["🇶🇦","flag: Qatar","flag: qatar ",8],["🇷🇪","flag: Réunion","flag: réunion ",8],["🇷🇴","flag: Romania","flag: romania ",8],["🇷🇸","flag: Serbia","flag: serbia ",8],["🇷🇺","flag: Russia","flag: russia ",8],["🇷🇼","flag: Rwanda","flag: rwanda ",8],["🇸🇦","flag: Saudi Arabia","flag: saudi arabia ",8],["🇸🇧","flag: Solomon Islands","flag: solomon islands ",8],["🇸🇨","flag: Seychelles","flag: seychelles ",8],["🇸🇩","flag: Sudan","flag: sudan ",8],["🇸🇪","flag: Sweden","flag: sweden ",8],["🇸🇬","flag: Singapore","flag: singapore ",8],["🇸🇭","flag: St. Helena, Ascension & Tristan da Cunha","flag: st. helena, ascension & tristan da cunha ",8],["🇸🇮","flag: Slovenia","flag: slovenia ",8],["🇸🇯","flag: Svalbard & Jan Mayen","flag: svalbard & jan mayen ",8],["🇸🇰","flag: Slovakia","flag: slovakia ",8],["🇸🇱","flag: Sierra Leone","flag: sierra leone ",8],["🇸🇲","flag: San Marino","flag: san marino ",8],["🇸🇳","flag: Senegal","flag: senegal ",8],["🇸🇴","flag: Somalia","flag: somalia ",8],["🇸🇷","flag: Suriname","flag: suriname ",8],["🇸🇸","flag: South Sudan","flag: south sudan ",8],["🇸🇹","flag: São Tomé & Príncipe","flag: são tomé & príncipe ",8],["🇸🇻","flag: El Salvador","flag: el salvador ",8],["🇸🇽","flag: Sint Maarten","flag: sint maarten ",8],["🇸🇾","flag: Syria","flag: syria ",8],["🇸🇿","flag: Eswatini","flag: eswatini ",8],["🇹🇦","flag: Tristan da Cunha","flag: tristan da cunha ",8],["🇹🇨","flag: Turks & Caicos Islands","flag: turks & caicos islands ",8],["🇹🇩","flag: Chad","flag: chad ",8],["🇹🇫","flag: French Southern and Antarctic Lands","flag: french southern and antarctic lands ",8],["🇹🇬","flag: Togo","flag: togo ",8],["🇹🇭","flag: Thailand","flag: thailand ",8],["🇹🇯","flag: Tajikistan","flag: tajikistan ",8],["🇹🇰","flag: Tokelau","flag: tokelau ",8],["🇹🇱","flag: Timor-Leste","flag: timor-leste ",8],["🇹🇲","flag: Turkmenistan","flag: turkmenistan ",8],["🇹🇳","flag: Tunisia","flag: tunisia ",8],["🇹🇴","flag: Tonga","flag: tonga ",8],["🇹🇷","flag: Türkiye","flag: türkiye ",8],["🇹🇹","flag: Trinidad & Tobago","flag: trinidad & tobago ",8],["🇹🇻","flag: Tuvalu","flag: tuvalu ",8],["🇹🇼","flag: Taiwan","flag: taiwan ",8],["🇹🇿","flag: Tanzania","flag: tanzania ",8],["🇺🇦","flag: Ukraine","flag: ukraine ",8],["🇺🇬","flag: Uganda","flag: uganda ",8],["🇺🇲","flag: U.S. Outlying Islands","flag: u.s. outlying islands ",8],["🇺🇳","flag: United Nations","flag: united nations ",8],["🇺🇸","flag: United States","flag: united states ",8],["🇺🇾","flag: Uruguay","flag: uruguay ",8],["🇺🇿","flag: Uzbekistan","flag: uzbekistan ",8],["🇻🇦","flag: Vatican City","flag: vatican city ",8],["🇻🇨","flag: St. Vincent & Grenadines","flag: st. vincent & grenadines ",8],["🇻🇪","flag: Venezuela","flag: venezuela ",8],["🇻🇬","flag: British Virgin Islands","flag: british virgin islands ",8],["🇻🇮","flag: U.S. Virgin Islands","flag: u.s. virgin islands ",8],["🇻🇳","flag: Vietnam","flag: vietnam ",8],["🇻🇺","flag: Vanuatu","flag: vanuatu ",8],["🇼🇫","flag: Wallis & Futuna","flag: wallis & futuna ",8],["🇼🇸","flag: Samoa","flag: samoa ",8],["🇽🇰","flag: Kosovo","flag: kosovo ",8],["🇾🇪","flag: Yemen","flag: yemen ",8],["🇾🇹","flag: Mayotte","flag: mayotte ",8],["🇿🇦","flag: South Africa","flag: south africa ",8],["🇿🇲","flag: Zambia","flag: zambia ",8],["🇿🇼","flag: Zimbabwe","flag: zimbabwe ",8],["🏴󠁧󠁢󠁥󠁮󠁧󠁿","flag: England","flag: england ",8],["🏴󠁧󠁢󠁳󠁣󠁴󠁿","flag: Scotland","flag: scotland ",8],["🏴󠁧󠁢󠁷󠁬󠁳󠁿","flag: Wales","flag: wales ",8]];

/* رسومات Twemoji المفتوحة (CC-BY 4.0) — أقرب شكل مفتوح لأسلوب آيفون، وليست رسومات Apple.
   Twemoji © Twitter, Inc and other contributors — https://github.com/jdecked/twemoji */
const TW_MISSING=new Set(["🫫", "🫩", "🫪", "🫯", "🫹", "🫺", "🫈", "🧑‍🩰", "🫆", "🫍", "🫌", "🪾", "🫝", "🫜", "🛘", "🛙", "🪋", "🪊", "🪉", "🪎", "🪌", "🪍", "🪏", "🫟", "🇨🇶"]);
const TW_MAP=new Map(); { let i=0; for(const d of EMOJI_DATA){ if(!TW_MISSING.has(d[0])) TW_MAP.set(d[0],i++); } }
let twReady=false, TW_SVGS=null;
const TW_B64="";
let twLoading=null;
function loadTwemoji(){
  if(twReady) return Promise.resolve(true);
  if(twLoading) return twLoading;
  if(!window.DecompressionStream) return Promise.resolve(false);
  twLoading=(async()=>{
    try{
      // فك base64 على دفعات عشان ما نعمل نسخة نصية كاملة إضافية في الذاكرة
      const resp=await fetch("assets/twemoji.b64");
      if(!resp.ok) throw new Error("twemoji fetch "+resp.status);
      const b64=(await resp.text()).replace(/\s/g,"");
      const bin=atob(b64); const bytes=new Uint8Array(bin.length);
      for(let i=0;i<bin.length;i++) bytes[i]=bin.charCodeAt(i);
      const ds=new DecompressionStream("deflate-raw");
      TW_SVGS=await new Response(new Blob([bytes]).stream().pipeThrough(ds)).json();
      twReady=true;
      if(currentFriend) renderMsgs();
      return true;
    }catch(e){ TW_SVGS=null; twReady=false; return false; /* نكمل بإيموجي الجهاز */ }
    finally{ twLoading=null; }
  })();
  return twLoading;
}
/* تحرير رسومات الإيموجي من الذاكرة لما اللوحة تتقفل أو نطلع من المحادثة:
   الرسومات المفكوكة ~3.7MB نص + مئات مستندات SVG في اللوحة المخفية،
   وكانت بتتحمّل تلقائياً عند فتح التطبيق وبتضغط على تلفونات ضعيفة. */
function releaseTwemoji(){
  TW_SVGS=null; twReady=false;
  const panel=document.querySelector("#emojiPanel");
  if(panel) panel.innerHTML="";
}
function emojiHTML(e){
  if(twReady&&TW_MAP.has(e)){
    const src="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(TW_SVGS[TW_MAP.get(e)]);
    return `<span class="emj" role="img" aria-label="${esc(e)}"><img src="${src}" alt="${esc(e)}" loading="lazy" decoding="async"><span class="emjTxt">${esc(e)}</span></span>`;
  }
  return esc(e);
}
function emojify(text){
  const s=String(text??"");
  if(!twReady||!window.Intl||!Intl.Segmenter) return esc(s);
  const seg=new Intl.Segmenter(undefined,{granularity:"grapheme"});
  let out="";
  for(const part of seg.segment(s)){
    const g=part.segment;
    out += TW_MAP.has(g) ? emojiHTML(g) : esc(g);
  }
  return out;
}
let emojiCat=0;

/* ============ الملصقات ============ */
async function blobToDataURL(blob){return new Promise(r=>{const fr=new FileReader();fr.onload=()=>r(fr.result);fr.onerror=()=>r(null);fr.readAsDataURL(blob);});}
async function saveSticker(kind,mime,data){
  prefs.stickers=prefs.stickers||[];
  if(prefs.stickers.some(x=>x.data===data)){toast("الملصق ده محفوظ عندك أصلاً.");return;}
  prefs.stickers.unshift({id:uuid(),kind,mime,data}); prefs.stickers=prefs.stickers.slice(0,60);
  await savePrefs(); toast("اتحفظ الملصق — تلقاهو في لوحة الملصقات.");
}
async function saveMsgAsSticker(m){
  const rec=await dbGet("blobs",m.blobId); const blob=rec&&(rec.blob||rec.v);
  if(!blob){toast("الملصق ما اتنزّل لسه.");return;}
  if(blob.size>3*1024*1024){toast("الملف كبير على ملصق — اختار أصغر من 3 ميغابايت.");return;}
  const data=await blobToDataURL(blob); if(data) await saveSticker(m.kind,m.mime||blob.type,data);
}
async function sendSticker(st){
  const blob=await (await fetch(st.data)).blob();
  const ext=st.kind==="video"?"mp4":(st.mime==="image/svg+xml"?"svg":"jpg");
  const file=new File([blob],"sticker."+ext,{type:st.mime||blob.type});
  await sendAttachment(file,st.kind,null,{sticker:true});
}
async function downloadStickerPack(btn){
  if(btn){btn.disabled=true;btn.textContent="بينزّل الملصقات…";}
  try{
    const res=await fetch("https://albaytalkabir.github.io/stickers/pack.json",{cache:"no-store"});
    if(!res.ok) throw new Error("pack");
    const pack=await res.json(); let added=0;
    prefs.stickers=prefs.stickers||[];
    for(const it of pack.stickers||[]){
      const r=await fetch(it.url); if(!r.ok) continue;
      const svg=await r.text();
      const data="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(svg);
      if(!prefs.stickers.some(x=>x.data===data)){prefs.stickers.push({id:uuid(),kind:"image",mime:"image/svg+xml",data});added++;}
    }
    await savePrefs(); buildEmojiPanel(); toast(added?"اتنزّلت حزمة الملصقات.":"الحزمة موجودة عندك أصلاً.");
  }catch(e){ buildEmojiPanel(); toast("تنزيل الملصقات ما تم — اتأكد من النت وجرّب تاني."); }
}
function createStickerFromPhoto(){
  const inp=document.createElement("input");inp.type="file";inp.accept="image/*";inp.style.display="none";
  document.body.appendChild(inp);markSystemDialog(180000);
  inp.onchange=()=>{const f=inp.files[0];inp.remove();clearSystemDialogSoon();if(!f)return;
    openCropEditor(f,"قص الملصق",async dataURL=>{await saveSticker("image","image/jpeg",dataURL);buildEmojiPanel();});};
  inp.click();
}
function createStickerFromVideo(){
  const inp=document.createElement("input");inp.type="file";inp.accept="video/*";inp.style.display="none";
  document.body.appendChild(inp);markSystemDialog(180000);
  inp.onchange=async()=>{const f=inp.files[0];inp.remove();clearSystemDialogSoon();if(!f)return;
    if(f.size>3*1024*1024){toast("فيديو الملصق لازم يكون أصغر من 3 ميغابايت وقصير.");return;}
    const data=await blobToDataURL(f);
    if(data){await saveSticker("video",f.type||"video/mp4",data);buildEmojiPanel();
      toast("اتحفظ ملصق الفيديو بصوتو — اضغطو للإرسال.");}};
  inp.click();
}
function renderStickerGrid(grid){
  const list=prefs.stickers||[];
  grid.innerHTML='<div style="grid-column:1/-1;display:flex;gap:8px;flex-wrap:wrap">'
    +'<button id="stickerDownloadBtn">تنزيل حزمة ملصقات</button>'
    +'<button id="stickerPhotoBtn">ملصق من صورة</button>'
    +'<button id="stickerVideoBtn">ملصق فيديو بصوت</button></div>'
    +(list.length?"":'<div class="muted" style="grid-column:1/-1;padding:12px">ما عندك ملصقات لسه — نزّل حزمة أو اعمل ملصقك.</div>');
  grid.querySelector("#stickerDownloadBtn").onclick=e=>downloadStickerPack(e.target);
  grid.querySelector("#stickerPhotoBtn").onclick=createStickerFromPhoto;
  grid.querySelector("#stickerVideoBtn").onclick=createStickerFromVideo;
  for(const st of list){
    const b=document.createElement("button");b.type="button";b.title="إرسال الملصق";
    b.innerHTML=st.kind==="video"
      ?'<video src="'+st.data+'" muted playsinline loop style="width:72px;height:72px;object-fit:cover;border-radius:12px"></video>'
      :'<img src="'+st.data+'" style="width:72px;height:72px;object-fit:contain" alt="ملصق">';
    b.onclick=async()=>{await sendSticker(st);};
    b.onmouseenter=()=>{const v=b.querySelector("video");if(v)v.play().catch(()=>{});};
    grid.appendChild(b);
  }
}
function buildEmojiPanel(){
  const panel=$("#emojiPanel");
  panel.innerHTML=`<input id="emojiSearch" placeholder="🔍 ابحث عن إيموجي… (مثال: قلب، سيارة، cat)">
    <div id="emojiTabs"></div><div id="emojiGrid"></div>`;
  const tabs=panel.querySelector("#emojiTabs");
  EMOJI_CATS.forEach(([name,icon],i)=>{
    const b=document.createElement("button"); b.type="button"; b.textContent=icon; b.title=name;
    b.className=i===emojiCat?"on":"";
    b.onclick=()=>{ emojiCat=i; panel.querySelector("#emojiSearch").value="";
      tabs.querySelectorAll("button").forEach((x,j)=>x.classList.toggle("on",j===i));
      renderEmojis(EMOJI_DATA.filter(d=>d[3]===i)); };
    tabs.appendChild(b);
  });
  panel.querySelector("#emojiSearch").addEventListener("input",e=>{
    const q=e.target.value.trim().toLowerCase();
    if(!q){ renderEmojis(EMOJI_DATA.filter(d=>d[3]===emojiCat)); return; }
    renderEmojis(EMOJI_DATA.filter(d=>d[1].includes(q)||d[2].includes(q)).slice(0,240));
  });
  const stb=document.createElement("button");stb.type="button";stb.textContent="ملصقات";stb.title="الملصقات";
  stb.onclick=()=>{tabs.querySelectorAll("button").forEach(x=>x.classList.remove("on"));stb.classList.add("on");
    renderStickerGrid(panel.querySelector("#emojiGrid"));};
  tabs.appendChild(stb);
  renderEmojis(EMOJI_DATA.filter(d=>d[3]===emojiCat));
}
function renderEmojis(list){
  const grid=$("#emojiGrid"); grid.innerHTML="";
  if(!list.length){ grid.innerHTML='<div class="muted" style="padding:12px">ما لقينا إيموجي بالاسم ده.</div>'; return; }
  const frag=document.createDocumentFragment();
  for(const [e,name] of list){
    const b=document.createElement("button"); b.type="button"; b.innerHTML=emojiHTML(e);
    b.title=name; b.dataset.emoji=e; b.onclick=()=>insertEmoji(e);
    frag.appendChild(b);
  }
  grid.appendChild(frag);
}
function insertEmoji(e){
  const inp=$("#msgInput");
  const start=inp.selectionStart??inp.value.length, end=inp.selectionEnd??inp.value.length;
  inp.value=inp.value.slice(0,start)+e+inp.value.slice(end);
  const pos=start+e.length;
  inp.focus(); inp.setSelectionRange(pos,pos);
  inp.dispatchEvent(new Event("input",{bubbles:true}));
}

/* ============ إعدادات المحادثة ============ */
async function openChatSettings(){
  const fid=currentFriend, f=friends.get(fid); if(!f) return;
  show("viewChatSettings");
  setAvatarEl($("#csAvatar"),f);
  $("#csName").textContent=dispName(f);
  $("#csRealName").textContent=f.nick?("الاسم الحقيقي: "+(f.name||"صاحب")+" • الكنية دي خاصة بيك إنت بس"):"";
  $("#csNickInput").value=f.nick||"";
  const msgs=await dbByFriend(fid);
  $("#csInfo").innerHTML=(f.username?"<span dir=\"ltr\">@"+esc(f.username)+"</span><br>":"")+(f.bio?esc(f.bio)+"<br>":"")+(isOnline(fid)?"متصل هسي":"ما متصل")+" • "+msgs.length+" رسالة<br>رمز الأمان: <b dir=\"ltr\">"+await fingerprint(f.pub)+"</b>";
  $("#csMute").checked=!!f.muted; renderChatThemeCard(fid);
  const media=msgs.filter(m=>["image","video","audio","file"].includes(m.kind)&&m.blobId);
  const grid=$("#csMedia"); grid.innerHTML="";
  $("#csMediaEmpty").style.display=media.length?"none":"block";
  for(const m of media.slice().reverse()){
    const url=await blobURL(m.blobId);
    const cell=document.createElement("a"); cell.className="cell";
    if(url){ cell.href=url; cell.download=m.fileName||"file"; }
    cell.innerHTML = m.kind==="image"&&url?`<img src="${url}">`
      : m.kind==="video"&&url?`<video src="${url}" muted playsinline></video>`
      : (m.kind==="audio"?"🎵":"📄");
    grid.appendChild(cell);
  }
}
async function clearChat(){
  const fid=currentFriend;
  if(!confirm("تمسح المحادثة دي من جهازك؟")) return;
  const msgs=await dbByFriend(fid);
  for(const m of msgs){ if(m.blobId) await dbDel("blobs",m.blobId); await dbDel("messages",m.id); }
  const f=friends.get(fid);
  if(f) await saveFriend({...f,unread:0,lastPreview:"",lastTs:0});
  toast("اتمسحت المحادثة من جهازك.");
  show("viewChat"); renderMsgs(); renderFriends();
}

/* ============ محرّر قبل الإرسال ============ */
let ed=null; // {file,kind,img,rotation,filter,crop,draw,text,strokes,drawing}
async function saveDraftAttach(file,kind){
  try{ if(!currentFriend||file.size>MAX_FILE) return;
    await dbPut("blobs",{id:"draft:attach",blob:file});
    await dbPut("meta",{k:"draftAttach",v:{friend:currentFriend,kind,name:file.name,type:file.type,ts:Date.now()}});
  }catch(e){}
}
async function clearDraftAttach(){
  try{ await dbDel("blobs","draft:attach"); await dbDel("meta","draftAttach"); }catch(e){}
}
async function restoreDraftAttach(){
  try{
    const rec=await dbGet("meta","draftAttach"); if(!rec||!rec.v) return false;
    if(Date.now()-rec.v.ts>86400000){ await clearDraftAttach(); return false; }
    const b=await dbGet("blobs","draft:attach"); if(!b||!b.blob){ await clearDraftAttach(); return false; }
    if(!friends.has(rec.v.friend)&&!groups.has(rec.v.friend)){ await clearDraftAttach(); return false; }
    currentFriend=rec.v.friend; openChat(rec.v.friend);
    const file=new File([b.blob],rec.v.name||"ملف",{type:rec.v.type||b.blob.type});
    openEditor(file,rec.v.kind||"file");
    toast("رجعنا ليك الملف الاخترتو — اضغط إرسال.");
    return true;
  }catch(e){ return false; }
}
function openEditor(file,kind){
  if(file.size>MAX_FILE){ toast("الملف أكبر من 200 ميغابايت — اختار ملف أصغر."); return; }
  ed={file,kind,rotation:0,filter:"none",crop:0,draw:false,strokes:[],img:null,edited:false};
  saveDraftAttach(file,kind);
  $("#edTitle").textContent=kind==="image"?"تعديل الصورة قبل الإرسال":"إرسال "+(kind==="video"?"فيديو":kind==="audio"?"صوت":"ملف");
  $("#edName").value=file.name;
  $("#edCaption").value="";
  $("#edImageTools").style.display=kind==="image"?"block":"none";
  $("#edVideoTools").style.display=kind==="video"?"block":"none";
  const prev=$("#edPreview"); prev.innerHTML="";
  const url=makeTempURL(file);
  if(kind==="image"){
    const img=new Image();
    img.onload=()=>{ ed.img=img; drawEditor(); };
    img.src=url;
    const cv=document.createElement("canvas"); cv.id="editCanvas"; prev.appendChild(cv);
    cv.addEventListener("pointerdown",e=>{ if(!ed.draw) return; ed.drawing=[canvasPos(cv,e)]; });
    cv.addEventListener("pointermove",e=>{ if(!ed.draw||!ed.drawing) return; ed.drawing.push(canvasPos(cv,e)); drawEditor(); });
    cv.addEventListener("pointerup",()=>{ if(ed.drawing){ ed.strokes.push(ed.drawing); ed.drawing=null; ed.edited=true; } });
  } else if(kind==="video"){
    const v=document.createElement("video"); v.src=url; v.controls=true; v.playsInline=true;
    v.style.cssText="max-width:100%;max-height:46dvh;border-radius:12px";
    v.onloadedmetadata=()=>{
      const d=Math.floor(v.duration)||0;
      for(const id of ["edTrimStart","edTrimEnd"]){ const s=$("#"+id); s.max=d; }
      $("#edTrimStart").value=0; $("#edTrimEnd").value=d;
      $("#edTrimStartVal").textContent="0"; $("#edTrimEndVal").textContent=d;
      ed.duration=d;
    };
    prev.appendChild(v); ed.videoEl=v;
  } else if(kind==="audio"){
    const a=document.createElement("audio"); a.src=url; a.controls=true; prev.appendChild(a);
  } else {
    prev.innerHTML=`<div style="font-size:64px">📄</div><div class="muted">${esc(file.name)} • ${fmtSize(file.size)}</div>`;
  }
  // إعادة ضبط أدوات الصورة
  $("#edBright").value=100; $("#edContrast").value=100; $("#edText").value=""; $("#edText").style.display="none";
  document.querySelectorAll("#edCrops button").forEach(b=>b.classList.toggle("on",b.dataset.crop==="0"));
  document.querySelectorAll("#edFilters button").forEach(b=>b.classList.toggle("on",b.dataset.filter==="none"));
  $("#edDraw").classList.remove("on");
  show("viewEditor");
}
function canvasPos(cv,e){
  const r=cv.getBoundingClientRect();
  return [(e.clientX-r.left)/r.width*cv.width,(e.clientY-r.top)/r.height*cv.height];
}
function drawEditor(){
  if(!ed||!ed.img) return;
  const cv=$("#editCanvas"); if(!cv) return;
  const img=ed.img, rot=ed.rotation%180!==0;
  let sw=img.naturalWidth, sh=img.naturalHeight, sx=0, sy=0;
  if(ed.crop>0){
    const target=rot?1/ed.crop:ed.crop;
    if(sw/sh>target){ const w=sh*target; sx=(sw-w)/2; sw=w; }
    else { const hh=sw/target; sy=(sh-hh)/2; sh=hh; }
  }
  const scale=Math.min(1,1600/Math.max(rot?sh:sw,rot?sw:sh));
  cv.width=Math.round((rot?sh:sw)*scale); cv.height=Math.round((rot?sw:sh)*scale);
  const ctx=cv.getContext("2d");
  const filters={none:"",vivid:"saturate(1.6)",bw:"grayscale(1)",sepia:"sepia(0.8)"};
  ctx.filter=`${filters[ed.filter]} brightness(${ed.bright||100}%) contrast(${ed.contrast||100}%)`.trim();
  ctx.save();
  ctx.translate(cv.width/2,cv.height/2); ctx.rotate(ed.rotation*Math.PI/180);
  ctx.drawImage(img,sx,sy,sw,sh,-sw*scale/2,-sh*scale/2,sw*scale,sh*scale);
  ctx.restore();
  ctx.filter="none";
  ctx.strokeStyle="#ff3b30"; ctx.lineWidth=Math.max(3,cv.width/180); ctx.lineCap="round"; ctx.lineJoin="round";
  for(const stroke of [...ed.strokes,...(ed.drawing?[ed.drawing]:[])]){
    if(stroke.length<2) continue;
    ctx.beginPath(); ctx.moveTo(stroke[0][0],stroke[0][1]);
    for(const pt of stroke.slice(1)) ctx.lineTo(pt[0],pt[1]);
    ctx.stroke();
  }
  const txt=$("#edText").value.trim();
  if(txt){
    const fs=Math.max(22,cv.width/14);
    ctx.font=`bold ${fs}px system-ui,sans-serif`; ctx.textAlign="center";
    const w=ctx.measureText(txt).width+28;
    ctx.fillStyle="rgba(0,0,0,0.55)";
    ctx.fillRect((cv.width-w)/2,cv.height-fs*1.9,w,fs*1.5);
    ctx.fillStyle="#fff"; ctx.fillText(txt,cv.width/2,cv.height-fs*0.85);
  }
}
async function trimVideo(file,start,end){
  const v=document.createElement("video");
  v.src=makeTempURL(file); v.muted=false; v.playsInline=true;
  await new Promise((res,rej)=>{ v.onloadedmetadata=res; v.onerror=rej; });
  const stream=v.captureStream ? v.captureStream() : null;
  if(!stream||!window.MediaRecorder) throw new Error("unsupported");
  const rec=new MediaRecorder(stream,{mimeType:MediaRecorder.isTypeSupported("video/webm")?"video/webm":""});
  const chunks=[]; rec.ondataavailable=e=>chunks.push(e.data);
  const done=new Promise(res=>rec.onstop=res);
  v.currentTime=start;
  await new Promise(res=>v.onseeked=res);
  rec.start(); await v.play();
  await new Promise(res=>setTimeout(res,(end-start)*1000));
  v.pause(); rec.stop(); await done;
  return new Blob(chunks,{type:rec.mimeType||"video/webm"});
}
async function editorSend(){
  if(!ed) return;
  const name=$("#edName").value.trim()||ed.file.name;
  const caption=$("#edCaption").value.trim();
  let file=ed.file;
  try{
    if(ed.kind==="image"&&ed.edited){
      const cv=$("#editCanvas");
      const blob=await new Promise(res=>cv.toBlob(res,"image/jpeg",0.9));
      file=new File([blob],name.replace(/\.[^.]+$/,"")+".jpg",{type:"image/jpeg"});
    } else if(ed.kind==="video"){
      const start=parseFloat($("#edTrimStart").value), end=parseFloat($("#edTrimEnd").value);
      if(ed.duration&&end-start<ed.duration-0.5){
        toast("بنقص الفيديو… استنى قدر مدة الجزء المختار.");
        const blob=await trimVideo(ed.file,start,end);
        file=new File([blob],name.replace(/\.[^.]+$/,"")+".webm",{type:blob.type});
      } else if(name!==ed.file.name) file=new File([ed.file],name,{type:ed.file.type});
    } else if(name!==ed.file.name){
      file=new File([ed.file],name,{type:ed.file.type});
    }
  }catch(e){
    toast("القص ما نفع في الجهاز ده — حنرسل الفيديو كامل.");
    file=ed.file;
  }
  const kind=ed.kind; ed=null; clearDraftAttach();
  show("viewChat");
  await sendAttachment(file,kind,caption);
}


/* ============ واجهة المجموعات ============ */
function openCreateGroup(){
  const box=$("#cgMembers"); box.innerHTML="";
  const arr=[...friends.values()];
  if(!arr.length) box.innerHTML='<div class="muted">لسه ما عندك أصحاب — اتصل بصاحب أول وبعدين اعمل مجموعة.</div>';
  for(const f of arr){
    const row=document.createElement("label"); row.className="switchRow"; row.style.padding="8px 0";
    row.innerHTML=`<input type="checkbox" value="${esc(f.id)}">${avatarHTML(f,38)}<span style="flex:1">${esc(f.name)}</span><span class="dot ${isOnline(f.id)?"on":""}"></span>`;
    box.appendChild(row);
  }
  show("viewCreateGroup");
}
async function openGroupSettings(){
  const g=groups.get(currentFriend); if(!g) return;
  show("viewGroupSettings");
  const admin=amAdmin(g);
  $("#gsName").textContent=g.name;
  $("#gsInfo").textContent=g.members.length+" عضو"+(g.flagged?" • اترفضت "+g.flagged+" رسالة مخالفة":"");
  const tgl=$("#gsAdminsOnly"); tgl.checked=!!g.adminsOnly; tgl.disabled=!admin;
  $("#gsMyNick").value=(g.members.find(m=>m.id===me.id)||{}).nick||"";
  const box=$("#gsMembers"); box.innerHTML="";
  for(const m of g.members){
    const row=document.createElement("div"); row.className="switchRow"; row.style.padding="7px 0";
    row.innerHTML=`${avatarHTML(personOf(m.id),38)}
      <div style="flex:1">${esc(m.name)}${groupNickHTML(g,m.id)}${m.id===me.id?" (إنت)":""} ${m.admin?'<span class="badge" style="background:var(--accent2);color:#fff">👑 مشرف</span>':""}</div>`;
    if(admin&&m.id!==me.id){
      const pb=document.createElement("button"); pb.textContent=m.admin?"تنزيل مشرف":"ترقية مشرف";
      pb.onclick=async()=>{ m.admin=!m.admin; await touchGroup(g); openGroupSettings(); refreshConnUI(); };
      const rb=document.createElement("button"); rb.textContent="إزالة"; rb.className="danger";
      rb.onclick=async()=>{
        if(!confirm("تشيل "+m.name+" من المجموعة؟")) return;
        g.members=g.members.filter(x=>x.id!==m.id);
        await touchGroup(g);
        signControl(m.id,{t:"gsync",groups:[groupSnapshot(g)]}); // إشعار العضو المُزال نفسه
        openGroupSettings(); refreshConnUI();
      };
      row.append(pb,rb);
    }
    box.appendChild(row);
  }
  const addBox=$("#gsAddList"); addBox.innerHTML="";
  $("#gsAddCard").style.display=admin?"block":"none";
  if(admin){
    const candidates=[...friends.values()].filter(f=>!g.members.some(m=>m.id===f.id));
    if(!candidates.length) addBox.innerHTML='<div class="muted small">كل أصحابك أعضاء أصلاً.</div>';
    for(const f of candidates){
      const row=document.createElement("div"); row.className="switchRow"; row.style.padding="6px 0";
      row.innerHTML=`${avatarHTML(f,38)}<span style="flex:1">${esc(f.name)}</span>`;
      const ab=document.createElement("button"); ab.textContent="➕ إضافة"; ab.className="primary";
      ab.onclick=async()=>{ g.members.push({id:f.id,name:f.name,admin:false}); await touchGroup(g); openGroupSettings(); refreshConnUI(); };
      row.appendChild(ab); addBox.appendChild(row);
    }
  }
}


/* ============ قائمة الضغطة الطويلة ============ */
let menuMsg=null;
function closeMsgMenu(){ $("#msgMenu").style.display="none"; document.body.classList.remove("sheetOpen"); menuMsg=null; }
function chatRecipients(chatId){
  const g=groups.get(chatId);
  return g?g.members.filter(m=>m.id!==me.id).map(m=>m.id):[chatId];
}
function openMsgMenu(m){
  menuMsg=m;
  $("#menuForward").style.display="none";
  $("#menuEdit").style.display="none";
  $("#menuOpts").style.display="block";
  const mine=m.from==="me"||m.senderId===me.id;
  const reacts=$("#menuReacts"); reacts.innerHTML="";
  for(const e of ["❤️","👍","😂","😮","😢","🙏"]){
    const b=document.createElement("button"); b.innerHTML=emojiHTML(e);
    b.onclick=async()=>{
      const cur=(m.reactions||{})[me.id];
      const next=cur===e?null:e;
      m.reactions=m.reactions||{};
      if(next) m.reactions[me.id]=next; else delete m.reactions[me.id];
      await dbPut("messages",m);
      for(const rid of chatRecipients(m.friendId)) sendControl(rid,{t:"react",id:m.id,emoji:next,from:me.id});
      closeMsgMenu(); renderMsgs();
    };
    reacts.appendChild(b);
  }
  const opts=$("#menuOpts"); opts.innerHTML="";
  const addOpt=(label,fn,cls="")=>{
    const b=document.createElement("button"); b.className="opt "+cls; b.textContent=label;
    b.onclick=fn; opts.appendChild(b);
  };
  if(!m.deleted){
    addOpt("↩️ رد",()=>{
      replyingTo={id:m.id,name:mine?me.name:(m.senderName||friends.get(m.friendId)?.name||""),text:previewOf(m).slice(0,80)};
      $("#replyText").textContent="رد على: "+replyingTo.text;
      $("#replyBar").style.display="block"; closeMsgMenu(); $("#msgInput").focus();
    });
    addOpt("↪️ إعادة توجيه",showForwardList);
    if((m.kind==="image"||m.kind==="video")&&m.blobId) addOpt("حفظ كملصق",async()=>{closeMsgMenu();await saveMsgAsSticker(m);});
    if(m.kind==="text"||m.caption) addOpt("نسخ",()=>{
      copyText(m.kind==="text"?m.text:m.caption,"النص"); closeMsgMenu();
    });
    if(mine&&m.kind==="text"&&m.status==="queued") addOpt("إرسال كرسالة SMS (لو تنشيطو خلص)",()=>{
      closeMsgMenu();
      if(!confirm("حترسلها كرسالة SMS عادية من رصيدك، برّه التطبيق. نكمّل؟")) return;
      const a=document.createElement("a");
      a.href="sms:?&body="+encodeURIComponent(m.text);
      document.body.appendChild(a); a.click(); a.remove();
      toast("اتفتح تطبيق الرسائل — اختار رقم صاحبك واضغط إرسال ");
    });
    if(mine&&m.kind==="text") addOpt("✏️ تعديل",()=>{
      $("#menuOpts").style.display="none"; $("#menuReacts").innerHTML="";
      $("#menuEdit").style.display="block"; $("#editText").value=m.text; $("#editText").focus();
    });
  }
  addOpt("حذف لدي",async()=>{
    if(m.blobId) await dbDel("blobs",m.blobId);
    await dbDel("messages",m.id);
    closeMsgMenu(); renderMsgs(); toast("اتحذفت من جهازك بس.");
  },"dangerOpt");
  if(mine&&!m.deleted) addOpt("حذف لدى الجميع",async()=>{
    if(!confirm("تحذف الرسالة دي عندك وعند الطرف التاني؟")) return;
    if(m.blobId) await dbDel("blobs",m.blobId);
    await dbDel("messages",m.id);
    for(const rid of chatRecipients(m.friendId)) signControl(rid,{t:"del",id:m.id});
    closeMsgMenu(); renderMsgs(); toast("اتحذفت لدى الجميع.");
  },"dangerOpt");
  $("#msgMenu").style.display="flex"; document.body.classList.add("sheetOpen");
}
function showForwardList(){
  $("#menuOpts").style.display="none"; $("#menuReacts").innerHTML="";
  $("#menuForward").style.display="block";
  const list=$("#forwardList"); list.innerHTML="";
  const targets=[...friends.values(),...groups.values()];
  if(!targets.length) list.innerHTML='<div class="muted">ما في محادثات تانية.</div>';
  for(const t of targets){
    const b=document.createElement("button"); b.className="opt";
    b.textContent=(isGroup(t.id)?"":"")+t.name;
    b.onclick=async()=>{
      const src=menuMsg; closeMsgMenu();
      const prevChat=currentFriend;
      currentFriend=t.id;
      if(src.kind==="text"){
        await addMyMsg(t.id,{kind:"text",text:src.text,forwarded:true});
      } else if(src.kind==="contact"){
        await addMyMsg(t.id,{kind:"contact",contact:src.contact,forwarded:true});
      } else {
        const rec=await dbGet("blobs",src.blobId);
        if(!rec){ toast("الملف ما موجود في جهازك."); currentFriend=prevChat; return; }
        const id=uuid();
        await dbPut("blobs",{id,blob:rec.blob});
        await addMyMsg(t.id,{id,kind:src.kind,fileName:src.fileName,mime:src.mime,size:src.size,blobId:id,caption:src.caption,forwarded:true});
      }
      currentFriend=prevChat; renderMsgs();
      toast("اتوجّهت إلى "+t.name+" ↪ ");
    };
    list.appendChild(b);
  }
}
async function saveEdit(){
  const m=menuMsg; if(!m) return;
  const text=$("#editText").value.trim(); if(!text) return;
  m.text=text; m.edited=true;
  await dbPut("messages",m);
  for(const rid of chatRecipients(m.friendId)) signControl(rid,{t:"edit",id:m.id,text});
  closeMsgMenu(); renderMsgs(); ;
}


/* ============ المكالمات الصوتية والفيديو ============ */
let call=null; // {fid,kind,state,stream,startedAt,timer,facing}
function callPC(fid){
  const c=conns.get(fid); if(!c) return null;
  if(!c.pc._callWired){
    c.pc._callWired=true;
    c.pc.ontrack=e=>{
      const rv=$("#remoteVideo");
      if(e.streams&&e.streams[0]) rv.srcObject=e.streams[0];
      else { if(!rv.srcObject) rv.srcObject=new MediaStream(); rv.srcObject.addTrack(e.track); }
    };
    c.pc.onicecandidate=e=>{
      if(e.candidate&&call) sendControl(call.fid,{t:"call-ice",candidate:e.candidate.toJSON()});
    };
  }
  return c.pc;
}
async function getMedia(kind,facing="user"){
  return navigator.mediaDevices.getUserMedia({audio:true,video:kind==="video"?{facingMode:facing}:false});
}
async function attachTracks(pc,stream){
  for(const track of stream.getTracks()){
    const sender=pc.getSenders().find(s=>s.track&&s.track.kind===track.kind)||pc.getSenders().find(s=>!s.track);
    if(sender&&sender.replaceTrack) await sender.replaceTrack(track);
    else pc.addTrack(track,stream);
  }
}
function showCallUI(name,state,incoming=false){
  $("#callOverlay").style.display="flex";
  setAvatarEl($("#callAvatar"),call?friends.get(call.fid):null);
  $("#callName").textContent=name;
  $("#callState").textContent=state;
  $("#callAccept").style.display=incoming?"flex":"none";
  $("#callMute").style.display=incoming?"none":"flex";
  $("#callCam").style.display=(!incoming&&call&&call.kind==="video")?"flex":"none";
  $("#callSwitch").style.display=(!incoming&&call&&call.kind==="video")?"flex":"none";
  $("#localVideo").style.display=(call&&call.kind==="video")?"block":"none";
}
function fmtDur(s){ s=Math.max(0,Math.round(s||0)); return Math.floor(s/60)+":"+String(s%60).padStart(2,"0"); }
function startCallTimer(){
  call.startedAt=Date.now();
  call.timer=setInterval(()=>{
    $("#callState").textContent="متصل • "+fmtDur(Math.floor((Date.now()-call.startedAt)/1000));
  },500);
}
async function logCall(fid,text){
  const m={id:uuid(),friendId:fid,from:"me",kind:"call",text,ts:Date.now(),status:"received",reactions:{}};
  await dbPut("messages",m);
  const f=friends.get(fid); if(f) await saveFriend({...f,lastTs:m.ts,lastPreview:text});
  if(currentFriend===fid) renderMsgs();
  renderFriends();
}
async function startCall(kind){
  const fid=currentFriend;
  if(!fid||isGroup(fid)){ toast("المكالمات الجماعية لسه ما جاهزة — المكالمات بين شخصين بس هسي."); return; }
  if(!isOnline(fid)){ triggerPush(fid); toast("صاحبك ما متصل هسي — رسلنا ليهو تنبيه يفتح التطبيق، وحاول تاني بعد شوية."); return; }
  if(call){ toast("في مكالمة شغالة أصلاً."); return; }
  let stream;
  try{ stream=await getMedia(kind); }
  catch(e){ toast(mediaErrorText(e,kind==="video"?"كاميرا":"مايك")); return; }
  call={fid,kind,state:"outgoing",stream,facing:"user"};
  $("#localVideo").srcObject=stream;
  showCallUI(friends.get(fid)?.name||"صاحبك","بنتصل…");
  const pc=callPC(fid);
  await attachTracks(pc,stream);
  const offer=await pc.createOffer();
  await pc.setLocalDescription(offer);
  sendControl(fid,{t:"call-offer",kind,sdp:pc.localDescription.sdp});
}
async function onCallOffer(fid,o){
  if(typeof o.sdp!=="string"||o.sdp.length>65536||!["voice","video"].includes(o.kind)) return;
  if(friends.get(fid)?.blocked){ sendControl(fid,{t:"call-reject",reason:"busy"}); return; }
  if(call){ sendControl(fid,{t:"call-reject",reason:"busy"}); return; }
  call={fid,kind:o.kind,state:"incoming",offerSdp:o.sdp,facing:"user"};
  showCallUI(senderHidden()?"البيت الكبير":(friends.get(fid)?.name||"صاحبك"),(o.kind==="video"?"مكالمة فيديو واردة":"مكالمة صوتية واردة"),true);
  navigator.vibrate&&navigator.vibrate([300,150,300]);
  if(!friends.get(fid)?.muted) notify(friends.get(fid)?.name||"مكالمة واردة",o.kind==="video"?"مكالمة فيديو واردة":"مكالمة صوتية واردة");
}
async function acceptCall(){
  if(!call||call.state!=="incoming") return;
  let stream;
  try{ stream=await getMedia(call.kind); }
  catch(e){ toast(mediaErrorText(e,call.kind==="video"?"كاميرا":"مايك")); rejectCall(); return; }
  call.stream=stream; call.state="active";
  $("#localVideo").srcObject=stream;
  const pc=callPC(call.fid);
  await pc.setRemoteDescription({type:"offer",sdp:call.offerSdp});
  await attachTracks(pc,stream);
  const answer=await pc.createAnswer();
  await pc.setLocalDescription(answer);
  sendControl(call.fid,{t:"call-answer",sdp:pc.localDescription.sdp});
  showCallUI(friends.get(call.fid)?.name||"صاحبك","متصل");
  startCallTimer();
}
async function onCallAnswer(fid,o){
  if(!call||call.fid!==fid||typeof o.sdp!=="string"||o.sdp.length>65536) return;
  const pc=callPC(fid);
  if(pc.signalingState!=="have-local-offer") return;
  try{ await pc.setRemoteDescription({type:"answer",sdp:o.sdp}); }catch(e){ return; }
  call.state="active";
  showCallUI(friends.get(fid)?.name||"صاحبك","متصل");
  startCallTimer();
}
function rejectCall(){
  if(!call) return;
  sendControl(call.fid,{t:"call-reject"});
  logCall(call.fid,(call.kind==="video"?"🎥":"📞")+" مكالمة فائتة");
  cleanupCall();
}
function endCallUI(msg,wasRejected=false,remoteEnded=false){
  if(!call) return;
  const dur=call.startedAt?Math.floor((Date.now()-call.startedAt)/1000):0;
  const icon=call.kind==="video"?"🎥":"📞";
  if(call.state==="active") logCall(call.fid,icon+" مكالمة "+(call.kind==="video"?"فيديو":"صوتية")+" • "+fmtDur(dur));
  else if(wasRejected) logCall(call.fid,icon+" مكالمة مرفوضة");
  else if(remoteEnded&&call.state==="incoming") logCall(call.fid,icon+" مكالمة فائتة");
  toast(msg);
  cleanupCall();
}
function cleanupCall(){
  if(call&&call.timer) clearInterval(call.timer);
  if(call&&call.stream) call.stream.getTracks().forEach(t=>t.stop());
  const c=call&&conns.get(call.fid);
  if(c) c.pc.getSenders().forEach(s=>{ if(s.replaceTrack) s.replaceTrack(null).catch(()=>{}); });
  $("#remoteVideo").srcObject=null; $("#localVideo").srcObject=null;
  $("#callOverlay").style.display="none";
  call=null;
}
function hangUp(){
  if(!call) return;
  if(call.state==="incoming"){ rejectCall(); return; }
  sendControl(call.fid,{t:"call-end"});
  endCallUI("انتهت المكالمة");
}

/* ===== إعادة ترتيب الإعدادات: رئيسية + أقسام فرعية ===== */
const SET_ICONS={
 key:'<path d="M14.8 2.5a7.3 7.3 0 0 0-7.2 8.6L2.8 16v5.2H8v-3h3v-3h3l1-1a7.3 7.3 0 1 0-.2-11.7zm2.7 5.2a1.9 1.9 0 1 1 0 3.8 1.9 1.9 0 0 1 0-3.8z"/>',
 lock:'<path d="M12 2a5 5 0 0 0-5 5v3H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8a2 2 0 0 0-2-2h-1V7a5 5 0 0 0-5-5zm-3 8V7a3 3 0 1 1 6 0v3H9zm3 4a2 2 0 0 1 1 3.7V19h-2v-1.3A2 2 0 0 1 12 14z"/>',
 bell:'<path d="M12 22a2.6 2.6 0 0 0 2.6-2.6H9.4A2.6 2.6 0 0 0 12 22zm7-5v1H5v-1l2-2v-5a5 5 0 0 1 4-4.9V4a1 1 0 1 1 2 0v1.1a5 5 0 0 1 4 4.9v5l2 2z"/>',
 chat:'<path d="M20 3H4a2 2 0 0 0-2 2v14l4-3h14a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2z"/>',
 circle:'<path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm0 3a7 7 0 1 1 0 14 7 7 0 0 1 0-14zm0 4.5A2.5 2.5 0 1 0 12 14.5 2.5 2.5 0 0 0 12 9.5z"/>',
 db:'<path d="M12 3C7 3 3 4.8 3 7s4 4 9 4 9-1.8 9-4-4-4-9-4zm9 6.2c-1.7 1.7-5.2 2.8-9 2.8s-7.3-1.1-9-2.8V12c0 2.2 4 4 9 4s9-1.8 9-4V9.2zm0 5c-1.7 1.7-5.2 2.8-9 2.8s-7.3-1.1-9-2.8V17c0 2.2 4 4 9 4s9-1.8 9-4v-2.8z"/>',
 refresh:'<path d="M17.7 6.3A8 8 0 1 0 20 12h-2.2a5.8 5.8 0 1 1-1.6-4.2L13 11h7V4l-2.3 2.3z"/>',
 help:'<path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm.1 16.5a1.4 1.4 0 1 1 0-2.8 1.4 1.4 0 0 1 0 2.8zM12 14a1 1 0 0 1-1-1c0-2.2 2.6-2.4 2.6-4A1.6 1.6 0 0 0 12 7.4c-.9 0-1.6.7-1.6 1.6H8.2A3.8 3.8 0 0 1 12 5.2a3.8 3.8 0 0 1 3.8 3.8c0 2.8-2.8 3.2-2.8 4.8v.2a1 1 0 0 1-1 1z"/>',
 info:'<path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z"/>',
 chev:'<path d="M15.5 4.5 8 12l7.5 7.5-1.8 1.8L4.4 12l9.3-9.3z"/>',
 back:'<path d="M10 4l8 8-8 8-2.5-2.5L13 12 7.5 6.5z"/>'};
const setSvg=n=>'<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">'+SET_ICONS[n]+'</svg>';
let setCurrentSub=null;
function syncSettingsHome(){
  if(!me) return;
  const n=$("#setHomeName"),b=$("#setHomeBio"),a=$("#setHomeAvatar");
  if(n) n.textContent=me.name||"";
  if(b) b.textContent=me.bio||(me.username?"@"+me.username:"اضغط لتعديل ملفك");
  if(a) setAvatarEl(a,me);
}

/* تأكيد وإعادة افتراضي لكل صفحة إعدادات */
const SET_DEFAULTS={
  chats:{theme:"light",accent:"#C5A46D",wallpaper:"none",fontSize:16,uiFont:"plex",appIcon:"quttiyaFlag",enterSend:true,wakeLock:false},
  notify:{hideSenderInNotifications:true},
  storage:{dataSaver:true},
  privacy:{readReceipts:true,lastSeen:true},
  status:{},
  account:{},backup:{},help:{},about:{},profile:{}
};
let setSnapshot=null,setDirty=false;
function snapshotSettings(id){
  const el=document.querySelector("#setSub-"+id);
  const inputs={};
  if(el) el.querySelectorAll("input,select,textarea").forEach(i=>{ if(i.id) inputs[i.id]=i.type==="checkbox"?i.checked:i.value; });
  setSnapshot={id,prefs:JSON.stringify(prefs),inputs}; setDirty=false; paintSetFooter();
}
function paintSetFooter(){
  document.querySelectorAll(".setConfirmBtn").forEach(b=>{ b.textContent=setDirty?"تأكيد التغييرات ✓":"تأكيد"; });
}
async function confirmSettings(id){
  if(id==="profile"){ const b=$("#saveNameBtn"); if(b) await b.onclick(); }
  await savePrefs();
  if(window.AndroidIcon&&prefs.appIcon&&prefs.appIcon!=="custom"){
    try{ window.AndroidIcon.setIcon(prefs.appIcon); }catch(e){}
  }
  snapshotSettings(id);
  toast("اتحفظت إعدادات الصفحة دي ");
}
async function resetSettingsPage(id){
  const defs=SET_DEFAULTS[id]||{};
  if(id==="profile"){ $("#setBio").value=""; $("#setUsername").value=""; }
  for(const [k,v] of Object.entries(defs)) prefs[k]=v;
  if(id==="account"){ await rawPut("meta",{k:"lockTimeout",v:-1}); lockTimeoutCache=-1; const s=$("#lockTimeoutSel"); if(s)s.value="-1"; }
  await savePrefs(); renderPrefsUI();
  if(window.AndroidIcon&&prefs.appIcon!=="custom"){ try{window.AndroidIcon.setIcon(prefs.appIcon);}catch(e){} }
  snapshotSettings(id);
  toast("رجعت إعدادات الصفحة دي للافتراضي.");
}
function discardSettings(){
  if(!setSnapshot) return;
  try{ prefs={...prefs,...JSON.parse(setSnapshot.prefs)}; }catch(e){}
  const el=document.querySelector("#setSub-"+setSnapshot.id);
  if(el) el.querySelectorAll("input,select,textarea").forEach(i=>{
    if(i.id&&i.id in setSnapshot.inputs){ if(i.type==="checkbox")i.checked=setSnapshot.inputs[i.id]; else i.value=setSnapshot.inputs[i.id]; }
  });
  applyPrefs(); renderPrefsUI(); setDirty=false; paintSetFooter();
}

function openSettingsSub(id){
  if(setDirty&&setCurrentSub&&id!==setCurrentSub){
    if(!confirm("عندك تغييرات ما اتأكدت. تطلع بدون حفظ؟")) return;
    discardSettings();
  }
  setCurrentSub=id;
  const home=$("#setHome"); if(home) home.style.display=id?"none":"block";
  document.querySelectorAll(".setSub").forEach(el=>el.style.display=el.id==="setSub-"+id?"block":"none");
  const main=document.querySelector("#viewSettings main"); if(main) main.scrollTop=0;
  syncSettingsHome();
  if(id) snapshotSettings(id);
}
function restructureSettings(){
  const main=document.querySelector("#viewSettings main");
  if(!main||main.dataset.restructured) return;
  main.dataset.restructured="1";
  const wallpaperCard=$("#wallpaperCustomCard");
  const cards=[...main.querySelectorAll(":scope > .card")].filter(c=>c!==wallpaperCard);
  const titles=[...main.querySelectorAll(":scope > .secTitle")];
  titles.forEach(t=>t.remove());
  // ترتيب البطاقات الحالي معروف: بروفايل، حالاتي، مقربون، خصوصية، هوية(مخفية)، مظهر، تخزين، نسخة، قفل، إشعارات، صارم، حول، أمان، مسح
  const [profile,status,close,privacy,identity,appearance,storage,backup,pin,notify,strict,about,aboutText,secLink,wipe]=cards;
  // فصل توفير البيانات من بطاقة المظهر إلى التخزين والبيانات
  const dsRow=$("#prefDataSaver")?$("#prefDataSaver").closest(".switchRow"):null;
  const dataCard=document.createElement("div"); dataCard.className="card";
  dataCard.innerHTML="<b>البيانات والشبكة الضعيفة</b>";
  if(dsRow) dataCard.appendChild(dsRow);
  const supportCard=document.createElement("div"); supportCard.className="card";
  supportCard.innerHTML='<b>الاتصال بالدعم</b><p class="muted">عندك ملاحظة أو مشكلة؟ تواصل معانا مباشرة:</p>'
    +'<div dir="ltr" style="text-align:center;font-size:26px;font-weight:800;letter-spacing:1px;color:var(--petroleum,#142D46);margin:10px 0">0962 768 516</div>'
    +'<div class="row"><a href="tel:+249962768516" style="flex:1;text-align:center;text-decoration:none;padding:12px;border-radius:999px;background:#075B50;color:#fff;font-weight:700">اتصال</a>'
    +'<a href="https://wa.me/249962768516" target="_blank" rel="noopener" style="flex:1;text-align:center;text-decoration:none;padding:12px;border-radius:999px;border:1px solid var(--border,#ddd);color:inherit">واتساب</a>'
    +'<button id="supportCopyNum" style="flex:1">نسخ الرقم</button></div><div style="height:14px"></div>'
    +'<textarea id="supportMsg" rows="4" maxlength="1000" placeholder="اكتب ملاحظتك…"></textarea><div style="height:8px"></div>'
    +'<div class="row"><button class="primary" id="supportShare" style="flex:1">أرسل ملاحظتك</button><button id="supportCopy" style="flex:1">نسخ الملاحظة</button></div>';
  const cats=[
    ["account","key","الحساب","كلمة السر، البصمة، رمز الأمان",[pin,strict,wipe]],
    ["privacy","lock","الخصوصية","الحالة، الاتصال، المحظورون",[privacy]],
    ["chats","chat","المحادثات","المظهر، الخط، الأيقونة، الخلفية",[wallpaperCard,appearance]],
    ["notify","bell","الإشعارات","إشعارات الجهاز وإخفاء اسم المرسل",[notify]],
    ["storage","db","التخزين والبيانات","المساحة، الوسائط، توفير البيانات",[storage,dataCard]],
    ["status","circle","الحالات والمقربون","حالاتي والأصدقاء المقربون",[status,close]],
    ["backup","refresh","النسخة الاحتياطية","تصدير واستيراد نسخة اختيارية",[backup]],
    ["help","help","المساعدة","الاتصال بالدعم",[supportCard]],
    ["about","info","حول التطبيق","الخصوصية والأمان والإصدار",[about,aboutText,secLink]],
  ];
  const home=document.createElement("div"); home.id="setHome";
  home.innerHTML='<button class="setProfile" id="setProfileRow" type="button"><div class="avatar" id="setHomeAvatar">؟</div><div class="spTxt"><div class="spName" id="setHomeName"></div><div class="spBio" id="setHomeBio"></div></div><span class="setChev">'+setSvg("chev")+'</span></button>'
    +'<div class="setList">'+cats.map(c=>'<button class="setRow" type="button" data-setcat="'+c[0]+'"><span class="setIco">'+setSvg(c[1])+'</span><span class="setTxt"><span class="setT">'+c[2]+'</span><div class="setD">'+c[3]+'</div></span><span class="setChev">'+setSvg("chev")+'</span></button>').join("")+'</div>';
  main.appendChild(home);
  const mkSub=(id,title,nodes)=>{
    const d=document.createElement("div"); d.className="setSub"; d.id="setSub-"+id; d.style.display="none";
    d.innerHTML='<div class="setSubHead"><button type="button" data-setback aria-label="رجوع للإعدادات">'+setSvg("back")+'</button><h2>'+title+'</h2></div>';
    nodes.filter(Boolean).forEach(n=>d.appendChild(n));
    const foot=document.createElement("div"); foot.className="setFooter";
    foot.innerHTML='<button type="button" class="setResetBtn">إعادة الافتراضي</button><button type="button" class="primary setConfirmBtn">تأكيد</button>';
    foot.querySelector(".setConfirmBtn").onclick=()=>confirmSettings(id);
    foot.querySelector(".setResetBtn").onclick=()=>{ if(confirm("ترجع إعدادات الصفحة دي للافتراضي؟")) resetSettingsPage(id); };
    d.appendChild(foot);
    d.addEventListener("input",()=>{ setDirty=true; paintSetFooter(); });
    d.addEventListener("change",()=>{ setDirty=true; paintSetFooter(); });
    d.addEventListener("click",e=>{ if(e.target.closest("[data-icon-key]")){ setDirty=true; paintSetFooter(); } });
    main.appendChild(d); return d;
  };
  mkSub("profile","الملف الشخصي",[profile]);
  cats.forEach(c=>mkSub(c[0],c[2],c[4]));
  if(identity) identity.remove();
  home.querySelector("#setProfileRow").onclick=()=>openSettingsSub("profile");
  home.querySelectorAll("[data-setcat]").forEach(b=>b.onclick=()=>openSettingsSub(b.dataset.setcat));
  main.querySelectorAll("[data-setback]").forEach(b=>b.onclick=()=>openSettingsSub(null));
  // زر رجوع الترويسة: من قسم فرعي يرجع لرئيسية الإعدادات أول
  const headBack=document.querySelector("#viewSettings header [data-back]");
  if(headBack) headBack.addEventListener("click",e=>{
    if(setCurrentSub){ e.stopImmediatePropagation(); e.preventDefault(); openSettingsSub(null); }
  },true);
  openSettingsSub(null);
}

function bind(){
  restructureSettings();
  { const scn=$("#supportCopyNum"); if(scn) scn.onclick=()=>copyText("0962768516","الرقم");
    const sc=$("#supportCopy"), ss=$("#supportShare");
    if(sc) sc.onclick=()=>{ const t=$("#supportMsg").value.trim(); if(!t){ toast("اكتب ملاحظتك أول."); return; } copyText(t,"الملاحظة"); };
    if(ss) ss.onclick=async()=>{ const t=$("#supportMsg").value.trim(); if(!t){ toast("اكتب ملاحظتك أول."); return; }
      if(navigator.share){ try{ markSystemDialog(); await navigator.share({title:"ملاحظة للبيت الكبير",text:t}); }catch(e){} }
      else copyText(t,"الملاحظة"); }; }
  $("#welcomeSecurityLink").onclick=()=>openSecurity("viewWelcome");
  $("#settingsSecurityLink").onclick=()=>openSecurity("viewSettings");
  $("#securityBack").onclick=()=>show(securityReturnTo);
  $("#welcomeGo").onclick=async()=>{
    const name=$("#welcomeName").value.trim(); if(!name){toast("اكتب اسمك أول.");return;}
    const pin=$("#welcomePin").value;
    if(pin){
      if(pin.length<6){ toast("كلمة مرور من 6 أحرف أو أكثر."); return; }
      cryptoKey=await setupPIN(pin);
    } else {
      cryptoKey=await ensureDeviceKey(); // تشفير تلقائي بمفتاح الجهاز
    }
    $("#welcomePin").value="";
    me={id:uuid(),name}; await dbPut("meta",{k:"me",v:me});
    await ensureIdentityKey();
    show("viewHome"); renderFriends();
    if(pendingLinkCode){ const l=pendingLinkCode; pendingLinkCode=null; location.hash=l.kind+"="+l.code; }

  };
  document.querySelectorAll("[data-back]").forEach(b=>b.onclick=()=>{show("viewHome");renderFriends();});
  $("#addFriendBtn").onclick=()=>{show("viewConnect");};
  { const mb=$("#miryaConnectBtn"); if(mb) mb.onclick=async()=>{
      show("viewConnect"); $("#tabInvite").click();
      try{ await makeInvite(); }catch(e){ setStatus("حصلت مشكلة — جرّب تاني.","bad"); }
  }; }
  document.querySelectorAll("#bottomNav [data-nav]").forEach(b=>b.onclick=()=>{
    if(b.dataset.nav==="chats"){ show("viewHome"); renderFriends(); }
    else if(b.dataset.nav==="status"){ show("viewStatusPage"); }
    else if(b.dataset.nav==="calls"){ show("viewCalls"); }
  });
  $("#chatConnectBtn").onclick=async()=>{
    show("viewConnect");
    $("#tabInvite").click();
    toast(miryaOn()?"بنجهّز رمز الاتصال — خلي صاحبك يمسحو من تلفونو.":"بنجهّز كود اتصال جديد — انسخو وارسلو لصاحبك، وخليكم فاتحين التطبيق.");
    try{ await makeInvite(); }catch(e){ setStatus("حصلت مشكلة — جرّب تاني.","bad"); }
  };
  $("#listCancelBtn").onclick=closeListEditor;
  $("#listEditor").addEventListener("click",e=>{ if(e.target.id==="listEditor") closeListEditor(); });
  $("#listSaveBtn").onclick=async()=>{
    const name=$("#listNameInput").value.trim();
    if(!name){ toast("اكتب اسم للقائمة أولاً."); return; }
    const ids=[...document.querySelectorAll("#listPick input:checked")].map(x=>x.value);
    if(editingListId){ const l=chatLists().find(x=>x.id===editingListId); if(l){ l.name=name; l.ids=ids; } activeChatFilter=editingListId; }
    else{ const id="list-"+Date.now().toString(36); chatLists().push({id,name,ids}); activeChatFilter=id; }
    await savePrefs(); closeListEditor(); renderFriends();
  };
  $("#listDeleteBtn").onclick=async()=>{
    prefs.chatLists=chatLists().filter(l=>l.id!==editingListId);
    if(activeChatFilter===editingListId) activeChatFilter="all";
    await savePrefs(); closeListEditor(); renderFriends();
  };
  const hs=$("#homeSearch"); if(hs) hs.oninput=()=>{window.__homeQ=hs.value; renderFriends();};
  const hp=$("#homeProfileBtn"); if(hp) hp.onclick=async()=>{ await $("#settingsBtn").onclick(); openSettingsSub("profile"); };
  $("#settingsBtn").onclick=async()=>{
    show("viewSettings"); // تفتح من أول ضغطة، والتعبئة بعدها
    $("#setName").value=me.name;
    $("#setBio").value=me.bio||"";
    $("#setUsername").value=me.username||"";
    setAvatarEl($("#myProfAvatar"),me);
    renderMyStatusList();
    renderCloseFriendsList();
    await loadAudience();
    renderPrefsUI();
    renderStorageDetail();
    renderBioState();
    if(!window.__setKeepSub) openSettingsSub(null); window.__setKeepSub=false;
    syncSettingsHome();
    $("#strictToggle").checked=strictMode;
    const hasPin=!!(await rawGet("meta","verifier"));
    $("#pinState").textContent=hasPin?"القفل مفعّل، وبياناتك مشفرة بكلمة سرك وبيطلبها عند الفتح."
      :deviceKeyCache?"بياناتك مشفرة في جهازك تلقائياً. فعّل كلمة سر لو داير قفل إضافي بيطلبها كل مرة تفتح."
      :"تنبيه: جهازك ما دعم تشفير البيانات التلقائي، فبياناتك ما مشفرة محلياً هسي. فعّل كلمة مرور من 6 أحرف أو أكثر عشان تتقفل وتتشفر.";
    $("#myFingerprint").textContent=await fingerprint(me.pub);
    const lt=await rawGet("meta","lockTimeout");
    lockTimeoutCache=lt?lt.v:-1;
    $("#lockTimeoutSel").value=String(lockTimeoutCache);
    refreshNotifyUI();
    if(navigator.storage&&navigator.storage.estimate){
      const e=await navigator.storage.estimate();
      $("#storageLine").textContent="المساحة المستخدمة في الجهاز: "+fmtSize(e.usage||0)+(e.quota?" من أصل "+fmtSize(e.quota):"");
    }
  };
  $("#tabInvite").onclick=()=>{ $("#paneInvite").style.display="block"; $("#paneAnswer").style.display="none"; $("#tabInvite").classList.add("on"); $("#tabAnswer").classList.remove("on"); };
  $("#tabAnswer").onclick=()=>{ $("#paneInvite").style.display="none"; $("#paneAnswer").style.display="block"; $("#tabAnswer").classList.add("on"); $("#tabInvite").classList.remove("on"); };
  $("#makeInviteBtn").onclick=()=>makeInvite().catch(e=>setStatus("حصلت مشكلة — جرّب تاني.","bad"));
  $("#makeAnswerBtn").onclick=()=>makeAnswer().catch(e=>setStatus("حصلت مشكلة — جرّب تاني.","bad"));
  $("#connectBtn").onclick=()=>acceptAnswer().catch(e=>setStatus("حصلت مشكلة — جرّب تاني.","bad"));
  $("#scanInviteBtn").onclick=()=>startScan("invite");
  $("#scanAnswerBtn").onclick=()=>startScan("answer");
  $("#scanCloseBtn").onclick=stopScan;
  $("#copyInviteBtn").onclick=()=>copyText($("#inviteCode").value,"كود الدعوة");
  $("#copyAnswerBtn").onclick=()=>copyText($("#answerCode").value,"كود الرد");
  $("#shareInviteBtn").onclick=()=>shareText($("#inviteCode").value);
  $("#shareAnswerBtn").onclick=()=>shareText($("#answerCode").value);
  $("#sendInviteLinkBtn").onclick=async()=>{ try{ const c=await ensureInviteCode(); if(c) await shareLink("invite",c); }catch(e){ setStatus("حصلت مشكلة — جرّب تاني.","bad"); } };
  $("#copyInviteLinkBtn").onclick=async()=>{ try{ const c=await ensureInviteCode(); if(c) copyText(inviteLink("invite",c),"الرابط"); }catch(e){ setStatus("حصلت مشكلة — جرّب تاني.","bad"); } };
  $("#sendAnswerLinkBtn").onclick=async()=>{ try{ const c=await ensureAnswerCode(); if(c) await shareLink("answer",c); }catch(e){ setStatus("حصلت مشكلة — جرّب تاني.","bad"); } };
  $("#copyAnswerLinkBtn").onclick=async()=>{ try{ const c=await ensureAnswerCode(); if(c) copyText(inviteLink("answer",c),"الرابط"); }catch(e){ setStatus("حصلت مشكلة — جرّب تاني.","bad"); } };
  $("#acceptConnectBtn").onclick=async()=>{
    $("#acceptConnectBtn").disabled=true; $("#acceptConnectBtn").textContent="بنجهّز الرد…";
    try{ acceptAnswerCode=await makeAnswer();
      if(acceptAnswerCode){ $("#acceptConnectBtn").style.display="none"; $("#acceptAnswerBox").style.display="block";
        $("#acceptSub").textContent="تمام — أرسل رابط الرد لصاحبك عشان يكتمل الاتصال."; }
    }catch(e){ toast("حصلت مشكلة — جرّب تاني."); }
    $("#acceptConnectBtn").disabled=false; $("#acceptConnectBtn").textContent="اتصال";
  };
  $("#acceptSendAnswerBtn").onclick=()=>{ if(acceptAnswerCode) shareLink("answer",acceptAnswerCode); };
  $("#acceptCopyAnswerBtn").onclick=()=>{ if(acceptAnswerCode) copyText(inviteLink("answer",acceptAnswerCode),"الرابط"); };
  $("#acceptLaterBtn").onclick=()=>{ show("viewHome"); renderFriends(); };
  $("#sendBtn").onclick=sendText;
  updateComposerButtons();
  { // مايك: ضغط مطول + سحب للإلغاء/القفل
    const mic=$("#micBtn"); let sx=0,sy=0,holding=false;
    mic.addEventListener("pointerdown",e=>{ e.preventDefault(); sx=e.clientX; sy=e.clientY; holding=true;
      try{mic.setPointerCapture(e.pointerId);}catch(x){}
      startVoiceRec(); });
    mic.addEventListener("pointermove",e=>{ if(!holding||!voiceRec||voiceRec.locked) return;
      if(sy-e.clientY>75) lockVoiceRec();
      else if(Math.abs(e.clientX-sx)>90){ holding=false; stopVoiceRec(true); } });
    const release=()=>{ if(!holding) return; holding=false;
      if(voiceRec&&!voiceRec.locked) stopVoiceRec(false); };
    mic.addEventListener("pointerup",release);
    mic.addEventListener("pointercancel",release);
    mic.addEventListener("contextmenu",e=>e.preventDefault());
  }
  $("#recCancelBtn").onclick=()=>stopVoiceRec(true);
  $("#recSendBtn").onclick=()=>stopVoiceRec(false);
  $("#recLockBtn").onclick=()=>lockVoiceRec();
  $("#vidSendBtn").onclick=async()=>{ if(!vidRec||!vidRec.blob) return;
    const type=vidRec.blob.type||"video/webm";
    const file=new File([vidRec.blob],"فيديو-مباشر."+(type.includes("mp4")?"mp4":"webm"),{type});
    const cb=vidRec.onSend; closeVidRec();
    if(cb) await cb(file); else await sendAttachment(file,"video",null); };
  $("#vidRetakeBtn").onclick=()=>{ const cb=vidRec?vidRec.onSend:null; closeVidRec(); startVidRec(cb); };
  $("#vidCancelBtn").onclick=()=>closeVidRec();
  $("#msgInput").addEventListener("keydown",e=>{ if(e.key==="Enter"&&!e.shiftKey&&prefs.enterSend){e.preventDefault();sendText();} });
  $("#msgInput").addEventListener("input",e=>{ e.target.style.height="auto"; e.target.style.height=Math.min(e.target.scrollHeight,120)+"px"; updateComposerButtons(); });
  $("#replyCancel").onclick=()=>{replyingTo=null;$("#replyBar").style.display="none";};
  const setComposerPanel=id=>{
    const wasOpen=$("#emojiPanel").style.display==="flex";
    ["#emojiPanel","#attachMenu","#cameraMenu"].forEach(x=>{ const el=$(x); el.style.display=(x===id&&el.style.display!=="flex")?"flex":"none"; });
    document.body.classList.toggle("sheetOpen",["#emojiPanel","#attachMenu","#cameraMenu"].some(x=>$(x).style.display==="flex"));
    const isOpen=$("#emojiPanel").style.display==="flex";
    if(isOpen&&!wasOpen){ buildEmojiPanel(); loadTwemoji().then(ok=>{ if(ok&&$("#emojiPanel").style.display==="flex") buildEmojiPanel(); }); }
    else if(wasOpen&&!isOpen) releaseTwemoji();
  };
  window.__setComposerPanel=setComposerPanel;
  $("#emojiBtn").onclick=()=>setComposerPanel("#emojiPanel");
  $("#attachBtn").onclick=()=>setComposerPanel("#attachMenu");
  document.querySelectorAll("[data-att]").forEach(b=>b.onclick=async()=>{
    $("#attachMenu").style.display="none"; document.body.classList.remove("sheetOpen");
    attachKind=b.dataset.att;
    if(attachKind==="contact"){
      const name=prompt("اسم جهة الاتصال:"); if(!name) return;
      const phone=prompt("رقم التلفون:"); if(!phone) return;
      await addMyMsg(currentFriend,{kind:"contact",contact:{name,phone}});
      return;
    }
    const pick=$("#filePick");
    pick.accept=attachKind==="image"?"image/*":attachKind==="video"?"video/*":attachKind==="audio"?"audio/*":"*/*";
    pick.value=""; pick.click();
  });
  $("#filePick").onchange=e=>{ const f=e.target.files[0]; if(f) openEditor(f,attachKind); };


  $("#createGroupBtn").onclick=openCreateGroup;
  $("#cgCreate").onclick=async()=>{
    const name=$("#cgName").value.trim();
    const ids=[...document.querySelectorAll("#cgMembers input:checked")].map(i=>i.value);
    if(!name){ toast("اكتب اسم المجموعة أول."); return; }
    if(!ids.length){ toast("اختار عضو واحد على الأقل."); return; }
    const g=await createGroup(name,ids);
    toast("اتعملت مجموعة «"+name+"» ");
    openChat(g.id);
  };
  $("#gsBack").onclick=()=>{ show("viewChat"); refreshConnUI(); renderMsgs(); };
  $("#gsAdminsOnly").onchange=async e=>{
    const g=groups.get(currentFriend); if(!g||!amAdmin(g)) return;
    g.adminsOnly=e.target.checked; await touchGroup(g); refreshConnUI(); renderFriends();
    toast(g.adminsOnly?"بقى المشرفين بس يرسلوا":"اتفتح الإرسال لكل الأعضاء");
  };
  $("#gsLeave").onclick=async()=>{
    const g=groups.get(currentFriend); if(!g) return;
    if(!confirm("تغادر مجموعة «"+g.name+"»؟")) return;
    g.members=g.members.filter(m=>m.id!==me.id);
    await touchGroup(g);
    groups.delete(g.id); await dbDel("groups",g.id);
    currentFriend=null; show("viewHome"); renderFriends();
    toast("غادرت المجموعة.");
  };
  $("#msgMenu").addEventListener("click",e=>{ if(e.target.id==="msgMenu") closeMsgMenu(); });
  $("#editSave").onclick=saveEdit;

  $("#voiceCallBtn").onclick=()=>startCall("voice");
  $("#videoCallBtn").onclick=()=>startCall("video");
  $("#callAccept").onclick=acceptCall;
  $("#callEnd").onclick=hangUp;
  $("#callMute").onclick=e=>{
    if(!call||!call.stream) return;
    const t=call.stream.getAudioTracks()[0]; if(!t) return;
    t.enabled=!t.enabled;
    e.currentTarget.classList.toggle("off",!t.enabled);
    e.currentTarget.textContent=t.enabled?"🎤":"🔇";
  };
  $("#callCam").onclick=e=>{
    if(!call||!call.stream) return;
    const t=call.stream.getVideoTracks()[0]; if(!t) return;
    t.enabled=!t.enabled;
    e.currentTarget.classList.toggle("off",!t.enabled);
  };
  $("#callSwitch").onclick=async()=>{
    if(!call||call.kind!=="video") return;
    call.facing=call.facing==="user"?"environment":"user";
    try{
      const s=await getMedia("video",call.facing);
      const newTrack=s.getVideoTracks()[0];
      const old=call.stream.getVideoTracks()[0];
      call.stream.removeTrack(old); old.stop();
      call.stream.addTrack(newTrack);
      const pc=callPC(call.fid);
      const sender=pc.getSenders().find(x=>x.track&&x.track.kind==="video");
      if(sender) await sender.replaceTrack(newTrack);
      $("#localVideo").srcObject=call.stream;
    }catch(e){ toast("تبديل الكاميرا ما نفع في الجهاز ده."); }
  };
  $("#chatSettingsBtn").onclick=()=>{ if(isGroup(currentFriend)) openGroupSettings(); else openChatSettings(); };
  $("#csBack").onclick=()=>{ show("viewChat"); refreshConnUI(); };
  $("#csMute").onchange=async e=>{
    const f=friends.get(currentFriend); if(!f) return;
    await saveFriend({...f,muted:e.target.checked}); renderFriends(); refreshPushRegistration();
    toast(e.target.checked?"اتكتمت إشعارات المحادثة ":"اتفتحت إشعارات المحادثة ");
  };
  $("#csClear").onclick=clearChat;
  $("#csNickSave").onclick=async()=>{ await setPrivateNick(currentFriend,$("#csNickInput").value); openChatSettings(); };
  $("#csNickRemove").onclick=async()=>{ $("#csNickInput").value=""; await setPrivateNick(currentFriend,""); openChatSettings(); };
  $("#gsMyNickSave").onclick=()=>setMyGroupNick(currentFriend,$("#gsMyNick").value);
  $("#gsMyNickRemove").onclick=()=>{ $("#gsMyNick").value=""; setMyGroupNick(currentFriend,""); };
  { const cam=$("#cameraBtn"); let camTimer=null,camLong=false,camDown=false;
    cam.addEventListener("pointerdown",e=>{ camDown=true; camLong=false;
      camTimer=setTimeout(()=>{ if(camDown){ camLong=true; startVidRec(); } },450); });
    const camUp=()=>{ if(!camDown) return; camDown=false; clearTimeout(camTimer);
      if(camLong){ stopVidRec(); }
      else if(window.__setComposerPanel) window.__setComposerPanel("#cameraMenu"); };
    cam.addEventListener("pointerup",camUp);
    cam.addEventListener("pointercancel",()=>{ camDown=false; clearTimeout(camTimer); if(camLong) stopVidRec(); });
    cam.addEventListener("contextmenu",e=>e.preventDefault());
  }
  document.querySelectorAll("[data-cam]").forEach(b=>b.onclick=()=>{
    $("#cameraMenu").style.display="none"; document.body.classList.remove("sheetOpen");
    attachKind=b.dataset.cam;
    const pick=$("#cameraPick");
    pick.accept=attachKind==="image"?"image/*":"video/*";
    pick.setAttribute("capture","environment");
    pick.value=""; pick.click();
  });
  $("#cameraPick").onchange=async e=>{ const f=e.target.files[0]; if(!f) return;
    if(e.target.dataset.nativeVideo==="status"){ e.target.dataset.nativeVideo=""; await statusMediaPicked(f,"video"); show("viewStatusCreate"); }
    else openEditor(f,attachKind); };
  $("#audioPick").onchange=async e=>{ const f=e.target.files[0]; if(!f) return;
    const dur=await new Promise(res=>{ const a=document.createElement("audio"); a.preload="metadata"; a.onloadedmetadata=()=>res(isFinite(a.duration)?a.duration:0); a.onerror=()=>res(0); a.src=makeTempURL(f); });
    const extra={duration:Math.round(dur*10)/10,wave:Array(28).fill(.35)};
    if(audioFallbackDone){ const cb=audioFallbackDone; audioFallbackDone=null; await cb(f,extra); }
    else await sendAttachment(f,"voice",null,extra); };
  $("#edCancel").onclick=()=>{ ed=null; clearDraftAttach(); show("viewChat"); };
  $("#edSend").onclick=editorSend;
  $("#edRotate").onclick=()=>{ if(ed){ ed.rotation=(ed.rotation+90)%360; ed.edited=true; ed.strokes=[]; drawEditor(); } };
  $("#edDraw").onclick=e=>{ if(ed){ ed.draw=!ed.draw; e.currentTarget.classList.toggle("on",ed.draw); toast(ed.draw?"ارسم بإصبعك على الصورة":"وقف الرسم"); } };
  $("#edTextBtn").onclick=()=>{ const t=$("#edText"); t.style.display=t.style.display==="none"?"block":"none"; if(t.style.display==="block") t.focus(); };
  $("#edText").addEventListener("input",()=>{ if(ed){ ed.edited=true; drawEditor(); } });
  $("#edReset").onclick=()=>{ if(ed){ const f=ed.file,k=ed.kind; openEditor(f,k); } };
  document.querySelectorAll("#edCrops button").forEach(b=>b.onclick=()=>{
    if(!ed) return; ed.crop=parseFloat(b.dataset.crop); ed.edited=true; ed.strokes=[];
    document.querySelectorAll("#edCrops button").forEach(x=>x.classList.toggle("on",x===b)); drawEditor();
  });
  document.querySelectorAll("#edFilters button").forEach(b=>b.onclick=()=>{
    if(!ed) return; ed.filter=b.dataset.filter; ed.edited=true;
    document.querySelectorAll("#edFilters button").forEach(x=>x.classList.toggle("on",x===b)); drawEditor();
  });
  $("#edBright").addEventListener("input",e=>{ if(ed){ ed.bright=e.target.value; ed.edited=true; drawEditor(); } });
  $("#edContrast").addEventListener("input",e=>{ if(ed){ ed.contrast=e.target.value; ed.edited=true; drawEditor(); } });
  $("#edTrimStart").addEventListener("input",e=>$("#edTrimStartVal").textContent=e.target.value);
  $("#edTrimEnd").addEventListener("input",e=>$("#edTrimEndVal").textContent=e.target.value);

  document.querySelectorAll("#prefTheme button").forEach(b=>b.onclick=async()=>{
    prefs.theme=b.dataset.theme; await savePrefs(); renderPrefsUI();
    
  });
  document.querySelectorAll("#prefWallpaper button").forEach(b=>b.onclick=async()=>{
    pendingWallpaper={wallpaper:b.dataset.wp,custom:null}; renderWallpaperCustomizer();
    document.querySelector("#wallpaperCustomCard")?.scrollIntoView({behavior:"smooth",block:"start"});
  });
  { const own=$("#wpOwnPhotoBtn"); if(own) own.onclick=()=>pickOwnWallpaper(null);
    const ready=$("#wpReadyBtn"); if(ready) ready.onclick=()=>document.querySelector("#prefWallpaper")?.scrollIntoView({behavior:"smooth",block:"center"});
    const all=$("#wpApplyAllBtn"); if(all) all.onclick=async()=>{
      if(pendingWallpaper){ prefs.wallpaper=pendingWallpaper.wallpaper; if(pendingWallpaper.custom)prefs.wallpaperCustom=pendingWallpaper.custom; pendingWallpaper=null; }
      await savePrefs(); renderPrefsUI(); toast("اتطبّقت الخلفية على كل المحادثات ");
    };
    const rem=$("#wpRemoveBtn"); if(rem) rem.onclick=async()=>{ pendingWallpaper=null; prefs.wallpaper="none"; prefs.wallpaperCustom=null; await savePrefs(); renderPrefsUI(); toast("اتشالت الخلفية."); };
  }
  document.querySelectorAll("#prefAudience button").forEach(b=>b.onclick=async()=>{
    stAudience.mode=b.dataset.aud;
    await dbPut("meta",{k:"statusAudience",v:stAudience});
    renderPrefsUI();
    
  });
  document.querySelectorAll("#prefUiFont button").forEach(b=>b.onclick=async()=>{
    prefs.uiFont=b.dataset.font; await savePrefs(); renderPrefsUI();
    
  });
  $("#prefFontSize").onchange=async e=>{ prefs.fontSize=parseInt(e.target.value); await savePrefs(); ; };
  $("#prefEnterSend").onchange=async e=>{ prefs.enterSend=e.target.checked; await savePrefs(); };
  { const snb=$("#sameNetBtn");
    const paint=paintMirya;
    snb.onclick=async()=>{ strictMode=!strictMode;
      await dbPut("meta",{k:"strict",v:strictMode});
      const t=$("#strictToggle"); if(t) t.checked=strictMode;
      paint();
      toast(strictMode?"وضع الميريا شغال: بدون إنترنت — لازم صاحبك يفعّلو برضو وتكونوا على نفس الواي فاي."
                      :"رجعنا للوضع العادي (بيحتاج إنترنت عشان تلقوا بعض)."); };
    paint();
  }
  $("#prefDataSaver").onchange=async e=>{ prefs.dataSaver=e.target.checked; await savePrefs();
    toast(e.target.checked?"وضع توفير البيانات شغال ":"وضع توفير البيانات مقفول — جودة كاملة."); };
  $("#prefWakeLock").onchange=async e=>{ prefs.wakeLock=e.target.checked; await savePrefs(); applyWakeLock(); toast(e.target.checked?"الشاشة حتفضل شغالة أثناء المحادثة ":"اتقفل إبقاء الشاشة."); };
  $("#prefReadReceipts").onchange=async e=>{ prefs.readReceipts=e.target.checked; await savePrefs(); toast(e.target.checked?"إيصالات القراءة شغالة ":"إيصالات القراءة مقفولة — ما حيظهر إنك شفت الحالة."); };
  $("#prefLastSeen").onchange=async e=>{
    prefs.lastSeen=e.target.checked; await savePrefs();
    me.profileUpdatedAt=Date.now(); await dbPut("meta",{k:"me",v:me});
    await broadcastProfile();
    toast(e.target.checked?"حالة اتصالك ظاهرة لأصحابك.":"حالة اتصالك مخفية عن أصحابك.");
  };
  $("#clearMediaBtn").onclick=async()=>{
    if(!confirm("تمسح الوسائط المحفوظة؟")) return;
    const blobs=await dbAll("blobs");
    let freed=0;
    for(const b of blobs){ freed+=b.blob?b.blob.size:0; await dbDel("blobs",b.id); revokeBlobURL(b.id); }
    for(const st of [...statuses.values()]) if(st.kind!=="text") await deleteStatusLocal(st);
    renderStorageDetail(); renderStatusStrip();
    toast("اتمسحت الوسائط واتحررت "+fmtSize(freed)+" ");
  };
  $("#fpBlockBtn").onclick=async()=>{
    const f=friends.get(currentProfileId); if(!f) return;
    if(!f.blocked&&!confirm("تحظر "+f.name+"؟")) return;
    await saveFriend({...f,blocked:!f.blocked});
    toast(f.blocked?"اتلغى حظر "+f.name:"اتحظر "+f.name+" ");
    openFriendProfile(currentProfileId,true); renderFriends();
  };
  $("#bioEnrollBtn").onclick=enrollBiometric;
  $("#bioRemoveBtn").onclick=async()=>{
    if(!confirm("تلغي فتح البصمة؟")) return;
    const oldBio=await rawGet("meta","bioWrap");
    await dbDel("meta","bioWrap");
    if(oldBio&&oldBio.v.native) deleteNativeBioKey(oldBio.v);
    renderBioState();
    toast("اتلغى فتح البصمة.");
  };
  $("#bioUnlockBtn").onclick=biometricUnlock;
  $("#prefHideSender").onchange=async e=>{ prefs.hideSenderInNotifications=e.target.checked; await savePrefs();
    toast(e.target.checked?"اسم المرسل مخفي في الإشعارات":"اسم المرسل بيظهر في الإشعارات"); };
  $("#notifyBtn").onclick=async()=>{
    if(isNativeApp()){
      const ok=await enableNativeNotify();
      const nativeSt=nativeNotifyStatus();
      toast(!ok?"التنبيه ما اتفعّل هسي — اتأكد من الشبكة وجرّب تاني.":
        nativeSt&&!nativeSt.permission?"اسمح بالإشعارات عشان يوصلك التنبيه والتطبيق مقفول.":
        "اتفعّلت الإشعارات حيوصلك تنبيه عام لو جاتك رسالة والتطبيق مقفول.");
      refreshNotifyUI(); return;
    }
    if(!("Notification" in window)||location.protocol==="file:"){
      toast("إشعارات الجهاز بتشتغل من الرابط في كروم — التنبيه داخل التطبيق شغال عندك."); refreshNotifyUI(); return; }
    if(Notification.permission==="denied"){
      toast("الإذن مرفوض — فعّلو من علامة القفل جنب الرابط ← الأذونات ← الإشعارات ← سماح."); refreshNotifyUI(); return; }
    let perm="default";
    try{ perm=await Notification.requestPermission(); }catch(e){}
    if(perm==="granted"){
      const ok=await enablePush();
      toast(ok?"اتفعّلت الإشعارات حيوصلك تنبيه عام لو جاتك رسالة والتطبيق مقفول.":"الإذن تمام، لكن تنبيه التطبيق المقفول ما اتفعّل هنا — جرّب من رابط التطبيق في كروم.");
    } else toast(perm==="denied"?"الإذن اترفض — فعّلو من علامة القفل جنب الرابط.":"لسه ما اتفعّلت — اضغط الزر واسمح بالإشعارات.");
    refreshNotifyUI();
  };
  const pushOff=$("#pushOffBtn");
  if(pushOff) pushOff.onclick=async()=>{ await disablePush(); toast("اتوقفت إشعارات الجهاز."); refreshNotifyUI(); };
  $("#strictToggle").onchange=async e=>{
    strictMode=e.target.checked;
    await dbPut("meta",{k:"strict",v:strictMode});
    paintMirya(); if(!strictMode) checkMirya();
    toast(strictMode?"وضع الميريا شغال.":"الوضع العادي شغال.");
  };

  $("#pinSetBtn").onclick=async()=>{
    const cur=$("#pinCurrent").value, nw=$("#pinNew").value;
    if(nw.length<6){ toast("كلمة مرور من 6 أحرف أو أكثر."); return; }
    let oldRaw=null, fromBio=false;
    if(await rawGet("meta","verifier")){
      if(!cur&&bioUnlockedSession&&bioRawKey){ oldRaw=bioRawKey; fromBio=true; } // فتحت بالبصمة: تقدر تغيّر بدون القديمة
      else{
        const r=await attemptVerifyPIN(cur,true);
        if(r&&r.wait){ toast("استنى "+Math.ceil(r.wait/1000)+" ثانية وحاول تاني."); return; }
        if(r) oldRaw=r.raw;
      }
      if(!oldRaw){ toast("كلمة السر الحالية غلط."); return; }
    }
    if(!confirm("تحفظ كلمة السر دي؟")){ if(oldRaw&&!fromBio) oldRaw.fill(0); return; }
    try{
      if(oldRaw){
        // تغيير كلمة السر: إعادة لفّ مفتاح البيانات بس، البيانات ما بتتلمس
        cryptoKey=await setupPIN(nw,oldRaw);
      }else{
        // أول تفعيل: نثبّت القفل أولاً، بعدين نرحّل من مفتاح الجهاز —
        // لو اتقفل في النص، الفتح بكلمة السر بيكمّل الترحيل (encryptPlainRecords)
        const devKey=deviceKeyCache;
        cryptoKey=await setupPIN(nw);
        await reencryptAll(devKey,cryptoKey);
        await encryptPlainRecords(); // بيكمّل أي باقي وبيمسح مفتاح الجهاز
      }
    } finally{
      if(oldRaw) oldRaw.fill(0);
      if(fromBio) bioRawKey=null;
    }
    bioUnlockedSession=false;
    const oldBioWrap=await rawGet("meta","bioWrap");
    if(oldBioWrap){
      await dbDel("meta","bioWrap");
      if(oldBioWrap.v.native) deleteNativeBioKey(oldBioWrap.v);
      toast("اتغيّرت كلمة السر — فعّل فتح البصمة من جديد بيها.");
    }
    $("#pinCurrent").value=""; $("#pinNew").value="";
    toast("اتفعّل القفل والتشفير ");
    window.__setKeepSub=true; $("#settingsBtn").click();
  };
  $("#pinRemoveBtn").onclick=async()=>{
    if(!(await rawGet("meta","verifier"))){ toast("القفل ما مفعّل أصلاً."); return; }
    const r=await attemptVerifyPIN($("#pinCurrent").value);
    if(r&&r.wait){ toast("استنى "+Math.ceil(r.wait/1000)+" ثانية وحاول تاني."); return; }
    const key=r&&r.key;
    if(!key){ toast("كلمة السر الحالية غلط."); return; }
    if(!confirm("تلغي القفل؟ بياناتك حتفضل مشفرة في جهازك تلقائياً، بس بدون كلمة سر عند الفتح.")) return;
    const devKey=await ensureDeviceKey();
    await reencryptAll(key,devKey); // لو اتقفل في النص، الفتح بكلمة السر بيرجّع الباقي
    const oldBioWrap2=await rawGet("meta","bioWrap");
    await dbDel("meta","salt"); await dbDel("meta","verifier"); await dbDel("meta","bioWrap"); await dbDel("meta","pinWrap"); await dbDel("meta","kdfIter");
    if(oldBioWrap2&&oldBioWrap2.v.native) deleteNativeBioKey(oldBioWrap2.v);
    pinProtected=false; bioUnlockedSession=false;
    if(bioRawKey){ bioRawKey.fill(0); bioRawKey=null; }
    cryptoKey=devKey;
    $("#pinCurrent").value=""; $("#pinNew").value="";
    toast(devKey?"اتلغى القفل، وبياناتك لسه مشفرة في جهازك.":"اتلغى القفل.");
    window.__setKeepSub=true; $("#settingsBtn").click();
  };
  $("#lockTimeoutSel").onchange=async e=>{
    const v=parseInt(e.target.value);
    await rawPut("meta",{k:"lockTimeout",v});
    lockTimeoutCache=v; noteActivity(); resetLockTimer();
    toast(v===-1?"حيقفل فوراً لما تطلع من التطبيق.":v===0?"القفل التلقائي مقفول — بيطلب كلمة السر عند الفتح بس.":"حيقفل بعد "+v+(v===1?" دقيقة":" دقائق")+" من عدم الاستخدام.");
  };
  $("#saveNameBtn").onclick=async()=>{
    const name=$("#setName").value.trim(); if(!name){ toast("اكتب اسمك أول."); return; }
    const username=$("#setUsername").value.trim().replace(/^@/,"");
    if(username&&!/^[a-zA-Z0-9_]{3,20}$/.test(username)){ toast("اسم المستخدم: حروف إنجليزية وأرقام و_ بس، من 3 لـ 20."); return; }
    me.name=name; me.bio=$("#setBio").value.trim(); me.username=username;
    me.profileUpdatedAt=Date.now();
    await dbPut("meta",{k:"me",v:me});
    await broadcastProfile();
    ;
    renderFriends(); refreshConnUI(); syncSettingsHome();
  };

/* محرر قص صورة البروفايل/الأيقونة: سحب، تكبير، تدوير، إضاءة */
function openCropEditor(file,title,onApply){
  const url=URL.createObjectURL(file); const img=new Image();
  img.onload=()=>{
    let zoom=1,rot=0,bright=100,ox=0,oy=0,drag=null;
    const ov=document.createElement("div");
    ov.style.cssText="position:fixed;inset:0;z-index:1200;background:rgba(10,25,35,.92);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;padding:20px;color:#F1EEE6";
    ov.innerHTML='<b style="font-family:Cairo,sans-serif;font-size:20px">'+title+'</b>'
      +'<canvas width="640" height="640" style="width:min(84vw,340px);height:min(84vw,340px);border-radius:50%;touch-action:none;background:#142D46;cursor:grab"></canvas>'
      +'<div class="muted small" style="color:#cfd8d3">اسحب الصورة عشان تظبط مكانها</div>'
      +'<label style="width:min(84vw,340px)">تكبير <input type="range" id="cropZoom" min="100" max="300" value="100" style="width:100%"></label>'
      +'<label style="width:min(84vw,340px)">إضاءة <input type="range" id="cropBright" min="60" max="140" value="100" style="width:100%"></label>'
      +'<div class="row"><button id="cropRotate">تدوير</button><button id="cropCancel">إلغاء</button><button id="cropApply" class="primary">اعتماد الصورة</button></div>';
    document.body.appendChild(ov);
    const cv=ov.querySelector("canvas"),ctx=cv.getContext("2d");
    function draw(){
      ctx.clearRect(0,0,640,640); ctx.save();
      ctx.filter="brightness("+bright+"%)";
      ctx.translate(320+ox,320+oy); ctx.rotate(rot*Math.PI/180);
      const base=Math.max(640/img.width,640/img.height)*zoom;
      ctx.drawImage(img,-img.width*base/2,-img.height*base/2,img.width*base,img.height*base);
      ctx.restore();
    }
    draw();
    cv.addEventListener("pointerdown",e=>{drag={x:e.clientX,y:e.clientY,ox,oy};cv.setPointerCapture(e.pointerId);});
    cv.addEventListener("pointermove",e=>{if(!drag)return;const k=640/cv.clientWidth;ox=drag.ox+(e.clientX-drag.x)*k;oy=drag.oy+(e.clientY-drag.y)*k;draw();});
    cv.addEventListener("pointerup",()=>drag=null);
    ov.querySelector("#cropZoom").oninput=e=>{zoom=e.target.value/100;draw();};
    ov.querySelector("#cropBright").oninput=e=>{bright=+e.target.value;draw();};
    ov.querySelector("#cropRotate").onclick=()=>{rot=(rot+90)%360;draw();};
    ov.querySelector("#cropCancel").onclick=()=>{ov.remove();URL.revokeObjectURL(url);};
    ov.querySelector("#cropApply").onclick=async()=>{
      const out=document.createElement("canvas");out.width=out.height=512;
      out.getContext("2d").drawImage(cv,0,0,512,512);
      const dataURL=out.toDataURL("image/jpeg",0.85);
      ov.remove();URL.revokeObjectURL(url); await onApply(dataURL);
    };
  };
  img.onerror=()=>{URL.revokeObjectURL(url);toast("ما قدرنا نقرا الصورة دي — جرّب صورة تانية.");};
  img.src=url;
}
  $("#profPhotoBtn").onclick=()=>{ const pk=$("#profPhotoPick"); pk.value=""; pk.click(); };
  $("#profPhotoPick").onchange=async e=>{
    const f=e.target.files[0]; if(!f) return;
    openCropEditor(f,"قص صورة البروفايل",async dataURL=>{
    me.avatar=dataURL; me.profileUpdatedAt=Date.now();
    await dbPut("meta",{k:"me",v:me});
    setAvatarEl($("#myProfAvatar"),me);
    await broadcastProfile();
    renderFriends(); toast("اتحدّثت صورة البروفايل");
    });
  };
  $("#appIconUploadBtn").onclick=()=>{ const pk=$("#appIconPick"); pk.value=""; pk.click(); };
  $("#appIconPick").onchange=async e=>{
    const f=e.target.files[0]; if(!f) return;
    openCropEditor(f,"قص صورة الأيقونة",async dataURL=>{
      prefs.appIconCustom=dataURL; prefs.appIcon="custom";
      await savePrefs(); renderPrefsUI(); toast("اتطبّقت أيقونتك داخل التطبيق");
    });
  };
  $("#profPhotoRemove").onclick=async()=>{
    if(!me.avatar){ toast("ما في صورة بروفايل أصلاً."); return; }
    me.avatar=null; me.profileUpdatedAt=Date.now();
    await dbPut("meta",{k:"me",v:me});
    setAvatarEl($("#myProfAvatar"),me);
    await broadcastProfile();
    renderFriends();
    ;
  };
  $("#myStatusBtn").onclick=openStatusCreate;
  /* إنشاء حالة */
  $("#stCreateBack").onclick=()=>{ show("viewHome"); renderFriends(); };
  $("#stPickPhoto").onclick=()=>{ const pk=$("#stMediaPick"); pk.removeAttribute("capture"); pk.accept="image/*"; pk.dataset.kind="image"; pk.value=""; pk.click(); };
  $("#stPickVideo").onclick=()=>{ const pk=$("#stMediaPick"); pk.removeAttribute("capture"); pk.accept="video/*"; pk.dataset.kind="video"; pk.value=""; pk.click(); };
  $("#stMediaPick").onchange=e=>{ const f=e.target.files[0]; if(!f) return;
    const kind=f.type.startsWith("video/")?"video":f.type.startsWith("image/")?"image":(e.target.dataset.kind||"file");
    statusMediaPicked(f,kind); };
  $("#stPickFile").onclick=()=>{ const pk=$("#stMediaPick"); pk.removeAttribute("capture"); pk.accept="*/*"; pk.dataset.kind="file"; pk.value=""; pk.click(); };
  { const vb=$("#stVoiceBtn"); let sx=0,holding=false;
    vb.style.touchAction="none";
    vb.addEventListener("pointerdown",e=>{ e.preventDefault(); sx=e.clientX; holding=true;
      try{vb.setPointerCapture(e.pointerId);}catch(x){}
      $("#stTextBox").style.display="none";
      startVoiceRec(async(file,extra)=>{
        stDraft={kind:"voice",blob:file,duration:extra.duration,wave:extra.wave};
        const bars=extra.wave.map(h=>`<i style="height:${Math.max(3,Math.round(h*28))}px"></i>`).join("");
        $("#stMediaPrev").innerHTML=`<div class="voiceBox" data-voice="draft" style="max-width:320px;margin:0 auto">
          <button class="voicePlay" title="تشغيل">▶</button><div class="voiceBars">${bars}</div>
          <span class="voiceDur" data-total="${cleanNum(extra.duration,86400)}">${fmtDur(extra.duration)}</span>
          <button class="voiceSpeed">1×</button>
          <audio src="${makeTempURL(file)}" preload="metadata" style="display:none"></audio></div>
          <p class="muted small">دي حالتك الصوتية — اختار الجمهور واضغط نشر الحالة.</p>`;
        wireVoicePlayers($("#stMediaPrev"));
      }); });
    vb.addEventListener("pointermove",e=>{ if(holding&&Math.abs(e.clientX-sx)>90){ holding=false; stopVoiceRec(true); } });
    const rel=()=>{ if(!holding) return; holding=false; stopVoiceRec(false); };
    vb.addEventListener("pointerup",rel); vb.addEventListener("pointercancel",rel);
    vb.addEventListener("contextmenu",e=>e.preventDefault());
  }
  { const cb=$("#stCamBtn"); let t=null,long=false,down=false;
    cb.style.touchAction="none";
    cb.addEventListener("pointerdown",()=>{ down=true; long=false;
      t=setTimeout(()=>{ if(down){ long=true;
        startVidRec(async(file)=>{ await statusMediaPicked(file,"video"); }); } },450); });
    const up=()=>{ if(!down) return; down=false; clearTimeout(t);
      if(long) stopVidRec();
      else { const pk=$("#stMediaPick"); pk.accept="image/*"; pk.setAttribute("capture","environment");
        pk.dataset.kind="image"; pk.value=""; pk.click(); } };
    cb.addEventListener("pointerup",up);
    cb.addEventListener("pointercancel",()=>{ down=false; clearTimeout(t); if(long) stopVidRec(); });
    cb.addEventListener("contextmenu",e=>e.preventDefault());
  }
  $("#stPickText").onclick=()=>{
    $("#stMediaPrev").innerHTML="";
    $("#stTextBox").style.display="block";
    stDraft={kind:"text",text:"",bg:STATUS_BGS[0]};
    $("#stDraftText").focus();
  };
  $("#stDraftText").addEventListener("input",e=>{
    if(!stDraft||stDraft.kind!=="text") stDraft={kind:"text",text:"",bg:STATUS_BGS[0]};
    stDraft.text=e.target.value;
  });
  document.querySelectorAll("#stAudienceTabs button").forEach(b=>b.onclick=()=>{
    stAudience.mode=b.dataset.aud;
    renderAudienceUI();
  });
  const openAudience=()=>{ renderAudienceUI(); $("#audienceSheet").classList.add("on"); document.body.classList.add("sheetOpen"); };
  const closeAudience=()=>{ $("#audienceSheet").classList.remove("on"); document.body.classList.remove("sheetOpen"); renderAudienceUI(); };
  $("#stAudienceBtn").onclick=openAudience;
  $("#audienceDone").onclick=closeAudience;
  $("#audienceBg").onclick=closeAudience;
  $("#stPublish").onclick=async()=>{
    if(stDraft&&stDraft.kind==="text"){
      stDraft.text=$("#stDraftText").value.trim();
      if(!stDraft.text){ toast("اكتب نص الحالة أول."); return; }
    }
    await publishStatus();
  };
  /* عارض الحالات */
  $("#stClose").onclick=closeStatusViewer;
  $("#stNext").onclick=()=>{ if(stView) showStatusAt(stView.index+1); };
  $("#stPrev").onclick=()=>{ if(stView) showStatusAt(stView.index-1); };
  $("#stViewersBtn").onclick=()=>{ const b=$("#stSeenBy"); b.style.display=b.style.display==="none"?"block":"none"; };
  $("#stDelete").onclick=()=>{ if(stView) deleteMyStatus(stView.list[stView.index]); };
  $("#stReplySend").onclick=async()=>{
    if(!stView) return;
    const text=$("#stReplyInput").value.trim(); if(!text) return;
    const st=stView.list[stView.index], ownerId=stView.ownerId;
    const label=st.kind==="text"?st.text:(st.caption||({image:"صورة",video:"فيديو",voice:"صوتية",file:st.fileName||"ملف"}[st.kind]||"حالة"));
    $("#stReplyInput").value="";
    closeStatusViewer();
    await openChat(ownerId);
    replyingTo={id:st.id,name:"حالة "+(friends.get(ownerId)?.name||"صاحبك"),text:String(label).slice(0,80)};
    $("#replyText").textContent="رد على الحالة: "+replyingTo.text;
    $("#replyBar").style.display="block";
    $("#msgInput").value=text;
    await sendText();
    toast("اترسل ردك على الحالة ");
  };
  $("#stReplyInput").addEventListener("focus",()=>{ if(stView&&stView.timer){ clearInterval(stView.timer); stView.timer=null; } });
  /* بروفايل صاحب */
  $("#fpBack").onclick=()=>{ show("viewHome"); renderFriends(); };
  $("#fpMessage").onclick=()=>{ if(currentProfileId) openChat(currentProfileId); };
  $("#fpVoice").onclick=async()=>{ if(!currentProfileId) return; await openChat(currentProfileId); startCall("voice"); };
  $("#fpVideo").onclick=async()=>{ if(!currentProfileId) return; await openChat(currentProfileId); startCall("video"); };
  $("#fpCloseBtn").onclick=async()=>{
    if(!currentProfileId) return;
    const now=await toggleCloseFriend(currentProfileId);
    toast(now?"بقى من المقربين (بدون ما يعرف)":"اتشال من المقربين (بدون ما يعرف)");
    openFriendProfile(currentProfileId,true);
  };
  $("#fpNickSave").onclick=async()=>{ await setPrivateNick(currentProfileId,$("#fpNickInput").value); openFriendProfile(currentProfileId,true); };
  $("#fpNickRemove").onclick=async()=>{ $("#fpNickInput").value=""; await setPrivateNick(currentProfileId,""); openFriendProfile(currentProfileId,true); };
  $("#fpMute").onchange=async e=>{
    const f=friends.get(currentProfileId); if(!f) return;
    await saveFriend({...f,muted:e.target.checked}); renderFriends(); refreshPushRegistration();
    toast(e.target.checked?"اتكتمت إشعارات الصاحب ده ":"اتفتحت إشعارات الصاحب ده ");
  };
  const openHeaderProfile=()=>{
    if(!currentFriend) return;
    if(isGroup(currentFriend)) openGroupSettings(); else openFriendProfile(currentFriend);
  };
  $("#chatAvatar").onclick=openHeaderProfile;
  $("#chatTitleBox").onclick=openHeaderProfile;
  $("#exportBtn").onclick=async()=>{
    const {priv:_priv,...mePublic}=me||{};
    const data={app:"localchat",version:1,exportedAt:new Date().toISOString(),me:mePublic,
      friends:[...friends.values()],groups:[...groups.values()],
      messages:(await dbAll("messages")).filter(m=>m.kind==="text"||m.kind==="contact")};
    const pw=prompt("اختار كلمة سر للنسخة الاحتياطية (10 على الأقل) — بيها بس بتتفتح:");
    if(!pw) return;
    if(pw.length<10){ toast("كلمة السر لازم 10 على الأقل — ما اتصدّرت النسخة."); return; }
    const salt=crypto.getRandomValues(new Uint8Array(16));
    const key=await deriveKey(pw,salt);
    const out={app:"localchat",encrypted:true,salt:bytesToB64(salt),iter:PBKDF2_ITER,data:await encJSON(key,data)};
    const a=document.createElement("a");
    a.href=makeTempURL(new Blob([JSON.stringify(out)],{type:"application/json"}));
    a.download="محادثات-محلية-نسخة-احتياطية.json"; a.click();
    setTimeout(()=>revokeTempURL(a.href),4000);
    toast("اتصدّرت نسخة مشفرة بكلمة سرك احفظها في مكان أمين.");
  };
  $("#importBtn").onclick=()=>$("#importPick").click();
  $("#importPick").onchange=async e=>{
    const f=e.target.files[0]; e.target.value=""; if(!f) return;
    try{
      if(f.size>50*1024*1024) throw new Error("big");
      let data=JSON.parse(await f.text());
      if(!data||data.app!=="localchat") throw new Error("bad");
      if(data.encrypted){
        const pin=prompt("النسخة دي مشفرة — اكتب كلمة سرها:");
        if(!pin) return;
        const iter=Math.floor(Number(data.iter)||PBKDF2_LEGACY_ITER);
        if(iter<100000||iter>2000000||typeof data.salt!=="string"||data.salt.length>64||typeof data.data!=="string"||data.data.length<40||data.data.length>60*1024*1024) throw new Error("bad");
        const salt=b64ToBytes(data.salt);
        if(salt.length<16||salt.length>32) throw new Error("bad");
        const key=await deriveKey(pin,salt,iter);
        data=await decJSON(key,data.data); // AES-GCM: أي تعديل في الملف بيخلي الفك يفشل
        if(!data||data.app!=="localchat") throw new Error("bad");
      } else if(!confirm("النسخة دي ما مشفرة (من إصدار قديم). تستوردها؟")) return;
      // فحص الملف قبل قبوله: بنية وأنواع وحدود، وأي حاجة غريبة بتترفض
      const isStr=(v,m=500)=>typeof v==="string"&&v.length<=m;
      if(!data||typeof data!=="object") throw new Error("bad");
      for(const k of ["friends","groups","messages"]) if(data[k]!==undefined&&!Array.isArray(data[k])) throw new Error("bad");
      if((data.friends||[]).length>5000||(data.groups||[]).length>1000||(data.messages||[]).length>200000) throw new Error("big");
      data.friends=(data.friends||[]).filter(fr=>fr&&validId(fr.id)&&isStr(fr.name,200))
        .map(fr=>({id:fr.id,name:fr.name,pub:validPub(fr.pub),bio:isStr(fr.bio,500)?fr.bio:"",
          username:isStr(fr.username,100)?fr.username:"",avatar:safeImgSrc(fr.avatar),unread:0,lastTs:0,lastPreview:""}));
      data.groups=(data.groups||[]).filter(g=>g&&validId(g.id)&&isStr(g.name,200)&&Array.isArray(g.members)&&g.members.length<=500)
        .map(g=>({id:g.id,name:g.name,adminsOnly:!!g.adminsOnly,createdBy:validId(g.createdBy)?g.createdBy:"",
          updatedAt:+g.updatedAt||0,unread:0,lastTs:0,lastPreview:"",flagged:0,
          members:g.members.filter(m=>m&&validId(m.id)).map(m=>({id:m.id,name:isStr(m.name,200)?m.name:"عضو",admin:!!m.admin}))}));
      data.messages=(data.messages||[]).filter(m=>m&&validId(m.id)&&validId(m.friendId)&&(m.kind==="text"||m.kind==="contact"))
        .map(m=>({id:m.id,friendId:m.friendId,from:m.from==="me"?"me":"them",kind:m.kind,
          text:isStr(m.text,20000)?m.text:"",
          contact:m.kind==="contact"&&m.contact?{name:isStr(m.contact.name,200)?m.contact.name:"",phone:isStr(m.contact.phone,40)?m.contact.phone:""}:undefined,
          ts:Math.min(Math.max(+m.ts||Date.now(),0),Date.now()+86400000),status:"received",reactions:{}}));
      let addedF=0,addedG=0,addedM=0;
      for(const fr of data.friends||[]) if(!friends.has(fr.id)){ await saveFriend(fr); addedF++; }
      for(const g of data.groups||[]) if(!groups.has(g.id)){ await saveGroup(g); addedG++; }
      for(const m of data.messages||[]){
        if(!friends.has(m.friendId)&&!groups.has(m.friendId)) continue; // رسالة بدون صاحب/مجموعة معروفة بتتساب
        if(!(await dbGet("messages",m.id))){ await dbPut("messages",m); addedM++; }
      }
      renderFriends(); toast("اتستوردت النسخة أضفنا "+addedF+" صاحب و"+addedG+" مجموعة و"+addedM+" رسالة.");
    }catch(err){ toast("الملف ده ما نسخة صحيحة من التطبيق."); }
  };
  $("#wipeBtn").onclick=async()=>{
    if(!confirm("تمسح كل البيانات وتبدأ من جديد؟")) return;
    try{ await disablePush(); }catch(e){}
    stopSignaling(); stopLan(); stopScan();
    for(const c of conns.values()){ try{c.dc.close();c.pc.close();}catch(e){} } conns.clear();
    for(const pc of autoPCs.values()){ try{pc.close();}catch(e){} } autoPCs.clear();
    if(pendingPC){ try{pendingPC.close();}catch(e){} pendingPC=null; pendingKind=null; }
    for(const st of ["meta","friends","messages","blobs","groups","partials","statuses"]) await tx(st,"readwrite",s=>s.clear());
    for(const id of [...blobURLs.keys()]) revokeBlobURL(id);
    for(const u of [...tempURLs]) revokeTempURL(u);
    cryptoKey=null; deviceKeyCache=null; pinProtected=false; if(bioRawKey){bioRawKey.fill(0);bioRawKey=null;} me=null; friends.clear(); groups.clear(); statuses.clear(); closeFriends.clear(); currentFriend=null; bioUnlockedSession=false;
    try{ localStorage.removeItem("lc-answer-link"); }catch(e){}
    try{ if(window.caches){ for(const k of await caches.keys()) await caches.delete(k); } }catch(e){}
    location.reload();
  };
}

/* ============ فتح بالبصمة (WebAuthn + PRF) ============
   مفتاح البيانات بيتلفّ بمفتاح مشتق من نتيجة PRF بتاعة بصمة الجهاز.
   بيشتغل بس لو اتفعّل قبل نسيان الرقم، وفي متصفح/جهاز بيدعم PRF. */
let bioUnlockedSession=false;
let bioGuidance="";
function bioGuide(msg,focusId){
  bioGuidance=msg;
  const el=$("#bioState"); if(el) el.textContent=msg;
  toast(msg);
  const f=focusId&&$(focusId);
  if(f){ f.scrollIntoView({block:"center",behavior:"smooth"}); f.style.outline="3px solid #C5A46D"; setTimeout(()=>{f.focus();},350);
    f.addEventListener("input",()=>{f.style.outline="";},{once:true}); }
}
function isNativeApp(){ return !!(window.__TAURI__||window.AndroidBio||location.protocol==="tauri:"||location.hostname==="tauri.localhost"); }
async function waitAndroidBio(){
  for(let i=0;i<40&&isNativeApp()&&!window.AndroidBio;i++) await new Promise(r=>setTimeout(r,100));
  return window.AndroidBio||null;
}
function bioCodeWhy(code){
  // أكواد أندرويد الرسمية: 0 تمام، 1 العتاد مشغول، 11 ما في بصمة مسجلة،
  // 12 ما في عتاد، 15 محتاج تحديث أمان، -2 غير مدعوم
  return code===11?"ما في بصمة مسجلة في تلفونك لسه. اضغط الزر وحنفتح ليك إعدادات الأمان تسجّل بصمتك وقفل الشاشة، وبعدين ارجع هنا واضغط تفعيل."
    :code===12?"جهازك ما فيهو مستشعر بصمة، وما في قفل شاشة مفعّل. فعّل قفل شاشة من إعدادات التلفون، أو اكتفي بكلمة سر التطبيق — هي شغالة عادي."
    :code===1?"مستشعر البصمة مشغول أو ما متاح هسي. استنى ثواني واضغط الزر تاني. كلمة سرك شغالة عادي."
    :code===15?"بصمة جهازك محتاجة تحديث أمان من الشركة المصنّعة. حدّث تلفونك لو في تحديث، أو اكتفي بكلمة سر التطبيق هسي."
    :"فتح البصمة ما مدعوم في نسخة أندرويد دي. كلمة سرك شغالة عادي.";
}
function bioErrorWhy(code){
  // أكواد خطأ مطالبة البصمة نفسها
  return code===10||code===13?"اتلغى التأكيد. اضغط الزر وحاول تاني لو داير."
    :code===7?"البصمة اتقفلت مؤقتاً من كترة المحاولات. افتح تلفونك بقفل الشاشة واستنى شوية، وبعدين حاول تاني."
    :code===9?"البصمة مقفولة لحدي ما تفتح تلفونك بقفل الشاشة (PIN أو نمط). افتحو وحاول تاني."
    :code===11?bioCodeWhy(11)
    :code===12?bioCodeWhy(12)
    :code===15?bioCodeWhy(15)
    :code===-100?"طريقة فتح البصمة اتغيّرت في جهازك. ادخل بكلمة سرك وفعّل البصمة من جديد من الإعدادات."
    :"تأكيد البصمة ما تم هسي. حاول تاني، أو اكتفي بكلمة سرك — هي شغالة عادي.";
}
function deleteNativeBioKey(rec){
  try{ if(window.AndroidBio&&window.AndroidBio.deleteKey) window.AndroidBio.deleteKey((rec&&rec.alias)||"bayt_bio"); }catch(e){}
}
async function bioSupported(){
  if(isNativeApp()) await waitAndroidBio();
  if(isNativeApp()&&!window.AndroidBio)
    return {ok:false,code:-1,action:"retry",why:"جسر البصمة ما وصل للصفحة لسه. اضغط الزر تاني بعد ثواني، ولو ما نفع اقفل التطبيق وافتحو. كلمة سرك شغالة عادي."};
  if(window.AndroidBio){
    try{
      if(window.AndroidBio.statusDetail){
        const d=JSON.parse(window.AndroidBio.statusDetail());
        if(d.code===0) return {ok:true,native:true,tier:d.tier,code:0,strong:d.strong,weak:d.weak,device:d.device,
          note:d.tier==="device"?"جهازك ما فيهو بصمة، فالفتح حيكون بقفل شاشة تلفونك (PIN أو نمط).":""};
        return {ok:false,native:true,tier:"none",code:d.code,strong:d.strong,weak:d.weak,device:d.device,
          action:d.code===11?"settings":"retry",why:bioCodeWhy(d.code)};
      }
      const st=window.AndroidBio.status?window.AndroidBio.status():(window.AndroidBio.isAvailable()?0:-1);
      if(st===0) return {ok:true,native:true,tier:"strong",code:0};
      return {ok:false,native:true,code:st,action:st===11?"settings":"retry",why:bioCodeWhy(st)};
    }catch(e){ return {ok:false,code:1,action:"retry",why:bioCodeWhy(1)}; }
  }
  if(location.protocol==="file:") return {ok:false,code:-2,action:"none",why:"افتح التطبيق من الرابط الآمن عشان تفعّل البصمة. كلمة سرك شغالة عادي هسي."};
  if(!window.isSecureContext||!window.PublicKeyCredential||!navigator.credentials)
    return {ok:false,code:-2,action:"none",why:"المتصفح ده ما بيدعم فتح البصمة هسي. كلمة سرك شغالة عادي."};
  try{
    const avail=await PublicKeyCredential.isUserVerifyingPlatformAuthenticatorAvailable();
    if(!avail) return {ok:false,code:11,action:"none",why:"فعّل قفل الشاشة وبصمة جهازك من إعدادات التلفون أول، وبعدين ارجع هنا. كلمة سرك شغالة عادي هسي."};
  }catch(e){ return {ok:false,code:-2,action:"none",why:"المتصفح ده ما بيدعم فتح البصمة هسي. كلمة سرك شغالة عادي."}; }
  return {ok:true,code:0};
}
async function prfKEK(prfBytes){
  const base=await crypto.subtle.importKey("raw",prfBytes,"HKDF",false,["deriveKey"]);
  return crypto.subtle.deriveKey({name:"HKDF",hash:"SHA-256",salt:new Uint8Array(16),info:te.encode("localchat-bio-wrap")},
    base,{name:"AES-GCM",length:256},false,["encrypt","decrypt"]);
}
async function enrollBiometric(){
  const sup=await bioSupported();
  if(!sup.ok){
    bioGuide(sup.why);
    if(sup.action==="settings"&&window.AndroidBio&&window.AndroidBio.openSecuritySettings){
      markSystemDialog(180000); // ما نقفل عليك وانت في إعدادات التلفون
      try{ window.AndroidBio.openSecuritySettings(); }catch(e){}
    }
    renderBioState();
    return;
  }
    if(!(await rawGet("meta","verifier"))){ bioGuide("خطوة أخيرة: اكتب كلمة مرور جديدة فوق واضغط «تفعيل / تغيير كلمة السر»، بعدين ارجع فعّل البصمة.","#pinNew"); return; }
  const pin=$("#pinCurrent").value;
  const vr=await attemptVerifyPIN(pin,true);
  if(vr&&vr.wait){ toast("استنى "+Math.ceil(vr.wait/1000)+" ثانية وحاول تاني."); return; }
  if(!vr){ bioGuide(pin?"كلمة السر الحالية غلط — صحّحها في الخانة المظللة فوق، بعدين اضغط «تفعيل فتح البصمة» تاني.":"خطوة أخيرة: اكتب كلمة سرك الحالية في الخانة المظللة فوق، بعدين اضغط «تفعيل فتح البصمة» تاني.","#pinCurrent"); return; }
  if(window.AndroidBio){
    const oldBio=await rawGet("meta","bioWrap");
    try{
      markSystemDialog(120000);
      const res=await new Promise((resolve,reject)=>{
        window.__bioEnrollResult=j=>{ try{resolve(JSON.parse(j));}catch(e){reject(e);} };
        window.AndroidBio.enroll(bytesToB64(vr.raw));
        setTimeout(()=>reject(new Error("timeout")),90000);
      });
      if(res&&res.error!==undefined&&res.error!==null){
        bioGuide(bioErrorWhy(res.error));
        if(res.error===11&&window.AndroidBio.openSecuritySettings){
          markSystemDialog(180000);
          try{ window.AndroidBio.openSecuritySettings(); }catch(e){}
        }
        return;
      }
      if(!res||!res.iv||!res.wrapped) throw new Error("bio");
      await rawPut("meta",{k:"bioWrap",v:{native:true,iv:res.iv,wrapped:res.wrapped,
        alias:res.alias||"bayt_bio",tier:res.tier||sup.tier||"strong",createdAt:Date.now()}});
      const saved=await rawGet("meta","bioWrap");
      if(!saved||!saved.v.native) throw new Error("bio-not-saved");
      if(oldBio&&oldBio.v.native&&(oldBio.v.alias||"bayt_bio")!==saved.v.alias) deleteNativeBioKey(oldBio.v);
      bioGuidance=""; toast(saved.v.tier==="device"
        ?"اتفعّل الفتح بقفل شاشة تلفونك لو نسيت كلمة سرك."
        :"اتفعّل فتح البصمة لو نسيت كلمة سرك، افتح بيها وغيّرها من الإعدادات.");
      await renderBioState();
    }catch(e){ toast("تفعيل البصمة ما تم هسي. حاول تاني، أو اكتفي بكلمة سرك — هي شغالة عادي."); }
    finally{ vr.raw.fill(0); clearSystemDialogSoon(); }
    return;
  }
  try{
    const prfSalt=crypto.getRandomValues(new Uint8Array(32));
    const cred=await navigator.credentials.create({publicKey:{
      challenge:crypto.getRandomValues(new Uint8Array(32)),
      rp:{name:"البيت الكبير"},
      user:{id:te.encode(me.id),name:me.username||me.id,displayName:me.name},
      pubKeyCredParams:[{type:"public-key",alg:-7},{type:"public-key",alg:-257}],
      authenticatorSelection:{authenticatorAttachment:"platform",userVerification:"required",residentKey:"preferred"},
      extensions:{prf:{eval:{first:prfSalt}}},
      timeout:60000
    }});
    const ext=cred.getClientExtensionResults();
    let prfOut=ext&&ext.prf&&ext.prf.results&&ext.prf.results.first;
    if(!prfOut){
      // بعض المتصفحات بتدّي نتيجة PRF عند الاستخدام بس
      const assertion=await navigator.credentials.get({publicKey:{
        challenge:crypto.getRandomValues(new Uint8Array(32)),
        allowCredentials:[{type:"public-key",id:cred.rawId}],
        userVerification:"required",
        extensions:{prf:{eval:{first:prfSalt}}},
        timeout:60000
      }});
      const ext2=assertion.getClientExtensionResults();
      prfOut=ext2&&ext2.prf&&ext2.prf.results&&ext2.prf.results.first;
    }
    if(!prfOut){ toast("جهازك ما بيدعم فتح البصمة من المتصفح ده. كلمة سرك شغالة عادي."); return; }
    const kek=await prfKEK(new Uint8Array(prfOut));
    const iv=crypto.getRandomValues(new Uint8Array(12));
    const wrapped=await crypto.subtle.encrypt({name:"AES-GCM",iv},kek,vr.raw);
    await rawPut("meta",{k:"bioWrap",v:{
      credId:bytesToB64(cred.rawId), prfSalt:bytesToB64(prfSalt),
      iv:bytesToB64(iv), wrapped:bytesToB64(wrapped), createdAt:Date.now()
    }});
    bioGuidance=""; toast("اتفعّل فتح البصمة لو نسيت كلمة سرك، افتح بيها وغيّرها من الإعدادات.");
    renderBioState();
  }catch(e){
    toast(e&&e.name==="NotAllowedError"?"اتلغى تفعيل البصمة أو اترفض — اتأكد إنو قفل الشاشة والبصمة مفعّلين في جهازك. كلمة سرك شغالة عادي.":"تفعيل البصمة ما تم هسي. كلمة سرك شغالة عادي.");
  } finally{ vr.raw.fill(0); }
}
async function biometricUnlock(){
  const rec=await rawGet("meta","bioWrap");
  if(!rec){ toast("فتح البصمة ما مفعّل في الجهاز ده."); return; }
  const sup=await bioSupported();
  if(!sup.ok){
    $("#lockError").textContent=sup.code===11
      ?"ما في بصمة مسجلة في تلفونك هسي — ادخل بكلمة سرك، وسجّل بصمتك من إعدادات التلفون، وبعدين فعّلها من إعدادات التطبيق."
      :sup.why;
    return;
  }
  if(rec.v.native&&window.AndroidBio){
    if((rec.v.tier==="strong"||!rec.v.tier)&&sup.strong!==undefined&&sup.strong!==0&&sup.tier==="weak"){
      $("#lockError").textContent="بصمة جهازك اتغيّرت قوتها — ادخل بكلمة سرك وفعّل البصمة من جديد من الإعدادات.";
      return;
    }
    try{
      markSystemDialog(120000);
      const rawB64=await new Promise((resolve,reject)=>{
        window.__bioUnlockResult=v=>{
          if(v==="invalidated") reject(new Error("invalidated"));
          else if(typeof v==="string"&&v.indexOf("error:")===0) reject(new Error(v));
          else if(v) resolve(v);
          else reject(new Error("error:1"));
        };
        window.AndroidBio.unlock(rec.v.iv,rec.v.wrapped,rec.v.alias||"bayt_bio",rec.v.tier||"strong");
        setTimeout(()=>reject(new Error("timeout")),90000);
      });
      const rawKey=b64ToBytes(rawB64);
      const key=await importDataKey(rawKey);
      const verRec=await rawGet("meta","verifier");
      const v=await decJSON(key,verRec.v);
      if(v.check!=="localchat-ok"){ rawKey.fill(0); throw new Error("verifier mismatch"); }
      cryptoKey=key; bioUnlockedSession=true; bioRawKey=rawKey; pinProtected=true;
      await recordUnlockOk();
      await encryptPlainRecords();
      await loadAll(); await ensureIdentityKey();
      show("viewHome"); renderFriends(); resetLockTimer(); startSignaling(); startLan(); refreshPushRegistration(); checkMirya(); checkForUpdate(); restoreDraftAttach();
      toast(rec.v.tier==="device"?"اتفتح بقفل الشاشة ":"اتفتح بالبصمة ");
    }catch(e){
      if(e&&e.message==="invalidated"){ await dbDel("meta","bioWrap"); await renderBioState();
        $("#lockError").textContent="بصمة الجهاز اتغيّرت — ادخل بكلمة سرك وفعّل البصمة من جديد من الإعدادات.";
      } else if(e&&typeof e.message==="string"&&e.message.indexOf("error:")===0){
        $("#lockError").textContent=bioErrorWhy(parseInt(e.message.slice(6),10));
      } else $("#lockError").textContent="فتح البصمة ما تم — جرّب تاني أو اكتب كلمة سرك.";
      navigator.vibrate&&navigator.vibrate(200);
    } finally{ clearSystemDialogSoon(); }
    return;
  }
  try{
    const assertion=await navigator.credentials.get({publicKey:{
      challenge:crypto.getRandomValues(new Uint8Array(32)),
      allowCredentials:[{type:"public-key",id:b64ToBytes(rec.v.credId)}],
      userVerification:"required",
      extensions:{prf:{eval:{first:b64ToBytes(rec.v.prfSalt)}}},
      timeout:60000
    }});
    const ext=assertion.getClientExtensionResults();
    const prfOut=ext&&ext.prf&&ext.prf.results&&ext.prf.results.first;
    if(!prfOut) throw new Error("PRF غير متاح");
    const kek=await prfKEK(new Uint8Array(prfOut));
    const rawKey=new Uint8Array(await crypto.subtle.decrypt({name:"AES-GCM",iv:b64ToBytes(rec.v.iv)},kek,b64ToBytes(rec.v.wrapped)));
    const key=await importDataKey(rawKey);
    const verRec=await rawGet("meta","verifier");
    const v=await decJSON(key,verRec.v);
    if(v.check!=="localchat-ok"){ rawKey.fill(0); throw new Error("verifier mismatch"); }
    cryptoKey=key; bioUnlockedSession=true; bioRawKey=rawKey; pinProtected=true;
    await recordUnlockOk();
    await encryptPlainRecords();
    await loadAll(); await ensureIdentityKey();
    show("viewHome"); renderFriends(); resetLockTimer(); startSignaling(); startLan(); refreshPushRegistration(); checkMirya(); checkForUpdate(); restoreDraftAttach();
    toast("اتفتح بالبصمة غيّر كلمة سرك هسي من الإعدادات ← الأمان، بدون ما تحتاج القديمة.");
  }catch(e){
    $("#lockError").textContent="فتح البصمة ما تم — جرّب تاني أو اكتب كلمة سرك.";
    navigator.vibrate&&navigator.vibrate(200);
  }
}
async function renderBioState(){
  const el=$("#bioState"); if(!el) return;
  const rec=await rawGet("meta","bioWrap");
  const lockBtnEarly=$("#bioUnlockBtn");
  if(lockBtnEarly){
    lockBtnEarly.style.display=rec?"block":"none";
    lockBtnEarly.textContent=rec&&rec.v.tier==="device"?"فتح بقفل الشاشة":"فتح بالبصمة";
  }
  if(rec) bioGuidance="";
  const sup=await bioSupported();
  if(sup.ok&&bioGuidance===bioCodeWhy(11)) bioGuidance=""; // سجّل بصمته ورجع: الإرشاد القديم انتهى
  el.textContent=rec
    ? (rec.v.tier==="device"?"الفتح بقفل شاشة تلفونك مفعّل ✓":"فتح البصمة مفعّل ✓")
    : bioGuidance
      ? bioGuidance
      : sup.ok
        ? (sup.note||"فتح البصمة ما مفعّل لسه — اضغط «تفعيل فتح البصمة» واكتب كلمة سرك الحالية لو طلبها.")
        : sup.why;
  const eb=$("#bioEnrollBtn");
  eb.disabled=false; // الزر ما بيكون معطّل أبداً: كل ضغطة بتشرح أو بتوديك للإعدادات
  eb.textContent=rec
    ? (rec.v.tier==="device"?"قفل الشاشة مفعّل ✓ إعادة التفعيل":"البصمة مفعّلة ✓ إعادة التفعيل")
    : sup.ok
      ? (sup.tier==="device"?"تفعيل الفتح بقفل الشاشة":"تفعيل فتح البصمة")
      : sup.code===11 ? "سجّل بصمتك في إعدادات التلفون"
      : sup.code===12 ? "البصمة ما متاحة في الجهاز ده"
      : "جرّب تفعيل البصمة تاني";
  const rb=$("#bioRemoveBtn");
  rb.disabled=false;
  rb.style.display=rec?"":"none";
  const lockBtn=$("#bioUnlockBtn");
  if(lockBtn) lockBtn.style.display=rec?"block":"none";
}

/* ============ القفل التلقائي عند الخمول ============ */
// القفل بالمدة بيحصل بعد خمول حقيقي بس: أي استخدام (لمس، تمرير،
// كتابة، عجلة) بيحرّك آخر نشاط، والمؤقّت لما يصل بيتأكد من جديد
// قبل ما يقفل. ما بنقفل وسط مكالمة أو منتقي ملفات أو مسح أو دعوة.
let lockTimer=null, hiddenAt=0, lastActivityAt=Date.now(), lockTimeoutCache=null, lockTimerGen=0;
function noteActivity(){ lastActivityAt=Date.now(); }
async function lockTimeoutMins(){
  if(lockTimeoutCache!==null) return lockTimeoutCache;
  const lt=await rawGet("meta","lockTimeout");
  lockTimeoutCache=lt?lt.v:-1; // الافتراضي: فوراً عند الخروج
  return lockTimeoutCache;
}
function scheduleLockCheck(mins){
  clearTimeout(lockTimer);
  const remain=Math.max(1000,mins*60*1000-(Date.now()-lastActivityAt));
  lockTimer=setTimeout(()=>lockCheck(mins),remain);
}
function lockCheck(mins){
  if(!pinProtected||!cryptoKey) return;
  if(lockDeferred()){ noteActivity(); lockTimer=setTimeout(()=>lockCheck(mins),5000); return; }
  if(Date.now()-lastActivityAt<mins*60*1000){ scheduleLockCheck(mins); return; }
  lockApp(); // خامل المدة كلها، ظاهر أو مخفي
}
async function resetLockTimer(){
  noteActivity();
  const gen=++lockTimerGen;
  clearTimeout(lockTimer);
  if(!pinProtected||!cryptoKey) return; // بدون كلمة سر ما في قفل تلقائي
  const mins=await lockTimeoutMins();
  if(gen!==lockTimerGen) return; // نداء أحدث سبقنا
  if(mins<=0) return; // -1 فوراً عند الخروج، 0 أبداً
  scheduleLockCheck(mins);
}
for(const ev of ["pointerdown","pointermove","touchstart","touchmove","wheel","keydown","input","click"])
  document.addEventListener(ev,noteActivity,{passive:true});
document.addEventListener("scroll",noteActivity,{passive:true,capture:true});
window.addEventListener("resize",noteActivity,{passive:true});
window.addEventListener("focus",noteActivity,{passive:true});
let systemDialogUntil=0;
function markSystemDialog(ms){ systemDialogUntil=Date.now()+(ms||180000); }
function clearSystemDialogSoon(){ setTimeout(()=>{ systemDialogUntil=0; },2000); }
document.addEventListener("click",e=>{ if(e.target&&e.target.matches&&e.target.matches('input[type="file"]')) markSystemDialog(); },true);
document.addEventListener("change",e=>{ noteActivity(); if(e.target&&e.target.matches&&e.target.matches('input[type="file"]')) clearSystemDialogSoon(); },true);
document.addEventListener("cancel",e=>{ noteActivity(); if(e.target&&e.target.matches&&e.target.matches('input[type="file"]')) clearSystemDialogSoon(); },true);
window.addEventListener("focus",()=>{ if(!document.hidden) clearSystemDialogSoon(); });
function lockDeferred(){ // ما نقفل وسط مكالمة/دعوة/مسح/مشاركة/منتقي ملفات أو كاميرا نظام
  if(Date.now()<systemDialogUntil) return true;
  if(typeof call!=="undefined"&&call) return true;
  if(typeof scanStream!=="undefined"&&scanStream) return true;
  const mic=$("#micBtn"); if(mic&&mic.classList.contains("recording")) return true;
  const active=document.querySelector(".view.active")?.id;
  return active==="viewConnect"||active==="viewInviteAccept"||active==="viewEditor"||$("#scanOverlay").style.display==="flex";
}
async function onAppHidden(){
  if(!pinProtected||!cryptoKey||lockDeferred()) return;
  hiddenAt=Date.now();
  const mins=await lockTimeoutMins();
  if(mins===-1) lockApp();
}
async function onAppVisible(){
  noteActivity();
  clearSystemDialogSoon();
  // إصلاح تجمّد الرجوع: نضّف أي طبقة عالقة وحدّث الواجهة والاتصال
  document.body.classList.remove("sheetOpen");
  for(const sel of ["#msgMenu","#attachMenu","#cameraMenu","#listEditor"]) { const el=$(sel); if(el) el.style.display="none"; }
  const aud=$("#audienceSheet"); if(aud) aud.classList.remove("on");
  if(!scanStream) $("#scanOverlay").style.display="none";
  if(cryptoKey&&hiddenAt){
    const mins=await lockTimeoutMins();
    if(mins>0&&Date.now()-hiddenAt>=mins*60*1000&&!lockDeferred()){ hiddenAt=0; lockApp(); return; }
  }
  hiddenAt=0;
  if(me){ renderFriends(); refreshConnUI(); startSignaling(); startLan(); checkMirya(); resetLockTimer(); }
  else if(cryptoKey) resetLockTimer();
}
document.addEventListener("visibilitychange",()=>{ document.hidden?onAppHidden():(noteActivity(),onAppVisible()); });
window.addEventListener("pagehide",()=>{ onAppHidden(); });
window.addEventListener("pageshow",e=>{ if(e.persisted) onAppVisible(); }); // رجوع من ذاكرة المتصفح
function lockApp(){
  if(!pinProtected||!cryptoKey) return;
  if(lockDeferred()){ noteActivity(); return; } // مكالمة/منتقي/مسح: ما نقفل في النص
  clearTimeout(lockTimer); lockTimer=null;
  bioUnlockedSession=false;
  if(bioRawKey){ bioRawKey.fill(0); bioRawKey=null; }
  stopSignaling(); stopScan();
  for(const c of conns.values()){ try{c.dc.close();c.pc.close();}catch(e){} } conns.clear();
  if(pendingPC){ try{pendingPC.close();}catch(e){} pendingPC=null; pendingKind=null; }
  cryptoKey=null; deviceKeyCache=null; me=null; friends.clear(); groups.clear(); statuses.clear(); closeFriends.clear(); currentFriend=null;
  closeStatusViewer();
  $("#lockPin").value=""; $("#lockError").textContent="";
  show("viewLock");
  renderBioState();
  setTimeout(()=>$("#lockPin").focus(),100);
}
async function unlockApp(){
  const pin=$("#lockPin").value;
  const r=await attemptVerifyPIN(pin);
  if(r&&r.wait){ $("#lockError").textContent="استنى "+Math.ceil(r.wait/1000)+" ثانية وحاول تاني."; return; }
  const key=r&&r.key;
  if(!key){ $("#lockError").textContent="كلمة السر غلط — حاول تاني."; navigator.vibrate&&navigator.vibrate(200); return; }
  $("#lockPin").value="";
  cryptoKey=key; pinProtected=true;
  await encryptPlainRecords();
  await loadAll(); await ensureIdentityKey();
  show("viewHome"); renderFriends(); resetLockTimer(); startSignaling(); startLan(); refreshPushRegistration(); checkMirya(); checkForUpdate(); restoreDraftAttach();
  if(pendingLinkCode){ const l=pendingLinkCode; pendingLinkCode=null; location.hash=l.kind+"="+l.code; }
}

/* ============ البداية + خطافات اختبار ============ */
(async()=>{
  if(isNativeApp()) document.documentElement.style.setProperty('--sat','30px');
  document.addEventListener("visibilitychange",()=>{ if(!document.hidden) renderBioState(); });
  window.addEventListener("focus",()=>renderBioState());
  [500,1500,3000,5000].forEach(ms=>setTimeout(()=>renderBioState(),ms));
  await openDB(); bind(); await applyPreUnlockIcon(); registerSW();
  $("#unlockBtn").onclick=unlockApp;
  $("#lockPin").addEventListener("keydown",e=>{ if(e.key==="Enter") unlockApp(); });
  if(await rawGet("meta","verifier")){
    pinProtected=true;
    show("viewLock");
    renderBioState();
  } else {
    cryptoKey=await ensureDeviceKey(); // تشفير تلقائي حتى بدون كلمة سر
    if(cryptoKey) await encryptPlainRecords(); // ترحيل أي سجلات قديمة plain
    else if(deviceKeyFailed) setTimeout(()=>toast("تنبيه: التشفير المحلي ما اشتغل في جهازك. فعّل كلمة مرور من الإعدادات عشان بياناتك تتقفل وتتشفر."),800);
    await loadAll(); await ensureIdentityKey(); cleanupExpiredPartials();
    if(me){ show("viewHome"); renderFriends(); startSignaling(); startLan(); refreshPushRegistration(); checkMirya(); checkForUpdate(); restoreDraftAttach(); } else show("viewWelcome");
  }
  handleLinkFragment().catch(()=>{});
  // رسومات الإيموجي بتتحمّل بس لما لوحة الإيموجي تتفتح أول مرة (أخف على الذاكرة)
  setInterval(async()=>{ const before=statuses.size; await purgeExpiredStatuses(); if(statuses.size!==before){ renderStatusStrip(); renderMyStatusList(); } },60000);
  })();
