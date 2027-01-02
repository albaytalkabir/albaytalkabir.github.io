// البيت الكبير — تنبيه عام والتطبيق مقفول + فتح بدون شبكة.
// الدفع بدون حمولة: ما في نص رسالة ولا اسم مرسل بيصل هنا، التنبيه ثابت دايماً.
const VAPID_PUBLIC="BMcm2Lv8JsPGp76176EQ_XssyfWPZzSVHT-uhFPL3-8ai92b-y89fqI1N8cwbxZoxq-DPMC2VE0VHYmYwlsUCwk";
const CACHE="bayt-47e16bdc8722";
const CORE=["./","index.html","assets/app.js","assets/qrcode.js","assets/jsqr.js","assets/fonts.css"];
self.addEventListener("install",e=>{
  e.waitUntil((async()=>{
    const c=await caches.open(CACHE);
    await Promise.allSettled(CORE.map(async u=>{
      const r=await fetch(u,{cache:"reload"}); if(r&&r.ok) await c.put(u,r);
    }));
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
  // ملفات التطبيق الأساسية: شبكة أولاً مع إعادة تحقق (ETag) عشان النسخة
  // الجديدة توصل طوالي وما تفضل نسخة قديمة، والكاش بديل بدون شبكة بس.
  const core=/\/(index\.html|sw\.js)?$/.test(url.pathname)||
    /\/assets\/(app|qrcode|jsqr)\.js$/.test(url.pathname)||
    /\/assets\/fonts\.css$/.test(url.pathname);
  if(req.mode==="navigate"||core){
    e.respondWith((async()=>{
      const c=await caches.open(CACHE);
      try{
        const r=await fetch(req,{cache:"no-cache"});
        if(r&&r.ok) c.put(req.mode==="navigate"?"index.html":req,r.clone());
        return r;
      }catch(err){
        return (await c.match(req))||(await c.match("index.html"))||
          (await c.match("./"))||Response.error();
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
