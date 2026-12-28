const CACHE_PREFIX='diet-planner-static-';
const CACHE=CACHE_PREFIX+'v8-ios-icon';
const ASSETS=['./','./index.html','./icon.svg','./apple-touch-icon.png','./manifest.webmanifest'];

self.addEventListener('install',event=>{
 event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(
  ASSETS.map(asset=>new Request(new URL(asset,self.registration.scope),{cache:'reload'}))
 )).then(()=>self.skipWaiting()));
});

self.addEventListener('activate',event=>{
 event.waitUntil(caches.keys().then(keys=>Promise.all(
  keys.filter(key=>key.startsWith(CACHE_PREFIX)&&key!==CACHE).map(key=>caches.delete(key))
 )).then(()=>self.clients.claim()));
});

self.addEventListener('fetch',event=>{
 if(event.request.method!=='GET'||new URL(event.request.url).origin!==self.location.origin)return;
 event.respondWith(caches.open(CACHE).then(async cache=>{
  const cached=await cache.match(event.request);
  if(cached)return cached;
  try{
   const response=await fetch(event.request);
   if(response.ok)await cache.put(event.request,response.clone()).catch(()=>{});
   return response;
  }catch{
   return Response.error();
  }
 }));
});
