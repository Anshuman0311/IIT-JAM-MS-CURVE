const VERSION='jam-ms-2b283ea15b38', CORE=VERSION+'-f80b82f0ab-app', PACK=VERSION+'-practice'
const root=new URL('./',self.location.href)
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const storage=await caches.open(CORE)
 await storage.addAll(['./','./site.webmanifest','./icon-192.png','./icon-512.png'].map(u=>new Request(new URL(u,root),{cache:'reload'})))
 await self.skipWaiting()
})()))
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 for(const name of await caches.keys())if(name.startsWith('jam-ms-')&&name!==CORE&&name!==PACK)await caches.delete(name)
 await self.clients.claim()
})()))
self.addEventListener('fetch',event=>{
 const req=event.request,u=new URL(req.url)
 if(req.method!=='GET'||u.origin!==root.origin||!u.pathname.startsWith(root.pathname))return
 const page=(u.pathname===root.pathname||u.pathname===root.pathname+'index.html')
 if(!page&&!/\.(pdf|webp|csv|png|webmanifest)$/.test(u.pathname))return
 event.respondWith((async()=>{
 const key=page?root.href:req
 const found=await caches.match(key)
 if(found)return found
 const response=await fetch(req)
 return response
 })())
})