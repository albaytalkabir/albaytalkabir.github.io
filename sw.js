// البيت الكبير — تنبيه عام والتطبيق مقفول + فتح بدون شبكة.
// الدفع بدون حمولة: ما في نص رسالة ولا اسم مرسل بيصل هنا، التنبيه ثابت دايماً.
const VAPID_PUBLIC="BMcm2Lv8JsPGp76176EQ_XssyfWPZzSVHT-uhFPL3-8ai92b-y89fqI1N8cwbxZoxq-DPMC2VE0VHYmYwlsUCwk";
const CACHE="bayt-29002944d4a2";
const CORE=["./","index.html","assets/app.js","assets/qrcode.js","assets/jsqr.js","assets/fonts.css"];
self.addEventListener("install",e=>{
  e.waitUntil((async()=>{
    const c=await caches.open(CACHE);
    await Promise.allSettled(CORE.map(u=>c.add(u)));
    await self.skipWaiting();
  })());
});
self.addEventListener("activate",e=>{
  e.waitUntil((async()=>{
    for(const k of await caches.keys()) if(k!==CACHE) await caches.delete(k);
    await self.clients.claim();
  })());
});
self.addEventListener("fetch",e=>{
  const req=e.request;
  if(req.method!=="GET") return;
  const url=new URL(req.url);
  if(url.origin!==self.location.origin) return;
  if(req.mode==="navigate"){
    e.respondWith((async()=>{
      try{
        const r=await fetch(req);
        const c=await caches.open(CACHE); c.put("index.html",r.clone());
        return r;
      }catch(err){
        const c=await caches.open(CACHE);
        return (await c.match("index.html"))||(await c.match("./"))||Response.error();
      }
    })());
    return;
  }
  e.respondWith((async()=>{
    const c=await caches.open(CACHE);
    const hit=await c.match(req);
    const net=fetch(req).then(r=>{ if(r&&r.ok) c.put(req,r.clone()); return r; }).catch(()=>null);
    return hit||(await net)||Response.error();
  })());
});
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
  const key=e.oldSubscription&&e.oldSubscription.options&&e.oldSubscription.options.applicationServerKey;
  e.waitUntil(self.registration.pushManager.subscribe({
    userVisibleOnly:true,
    applicationServerKey:key||VAPID_PUBLIC
  }).catch(()=>{}));
});
