// البيت الكبير — تنبيه عام والتطبيق مقفول. الدفع بدون حمولة:
// ما في نص رسالة ولا اسم مرسل بيصل هنا، التنبيه ثابت دايماً.
const VAPID_PUBLIC="BMcm2Lv8JsPGp76176EQ_XssyfWPZzSVHT-uhFPL3-8ai92b-y89fqI1N8cwbxZoxq-DPMC2VE0VHYmYwlsUCwk";
self.addEventListener("install",e=>{ self.skipWaiting(); });
self.addEventListener("activate",e=>{ e.waitUntil(self.clients.claim()); });
self.addEventListener("push",e=>{
  e.waitUntil(self.registration.showNotification("البيت الكبير",{
    body:"في زول رسل ليك رسالة تعال التطبيق",
    dir:"rtl", lang:"ar",
    tag:"bayt-msg", renotify:true
  }));
});
self.addEventListener("notificationclick",e=>{
  e.notification.close();
  e.waitUntil((async()=>{
    const wins=await self.clients.matchAll({type:"window",includeUncontrolled:true});
    for(const w of wins){ if("focus" in w) return w.focus(); }
    return self.clients.openWindow(self.registration.scope);
  })());
});
self.addEventListener("pushsubscriptionchange",e=>{
  // الاشتراك اتغير: نعيد الاشتراك، والتسجيل عند الخادم بيتم أول ما التطبيق يفتح.
  const key=e.oldSubscription&&e.oldSubscription.options&&e.oldSubscription.options.applicationServerKey;
  e.waitUntil(self.registration.pushManager.subscribe({
    userVisibleOnly:true,
    applicationServerKey:key||VAPID_PUBLIC
  }).catch(()=>{}));
});
