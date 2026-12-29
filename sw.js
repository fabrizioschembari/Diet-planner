const CACHE_PREFIX='diet-planner-static-';
const CACHE=CACHE_PREFIX+'v10-shopping-layout';
const ASSETS=['./','./index.html','./icon.svg','./apple-touch-icon.png?v=9','./manifest.webmanifest?v=9','./icon-192.png','./icon-512.png'];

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

async function serveAppPage(request,cache,fallbackUrl){
 const controller=new AbortController();
 const timeout=setTimeout(()=>controller.abort(),4000);
 try{
  const fresh=await fetch(request,{cache:'no-cache',signal:controller.signal});
  if(fresh.ok){
   await cache.put(fallbackUrl,fresh.clone()).catch(()=>{});
   return fresh;
  }
 }catch{
  // Fall back to the last available app shell when offline or the network times out.
 }finally{
  clearTimeout(timeout);
 }
 return await cache.match(fallbackUrl)||Response.error();
}

self.addEventListener('fetch',event=>{
 const {request}=event;
 const url=new URL(request.url);
 if(request.method!=='GET'||url.origin!==self.location.origin)return;
 const scope=new URL(self.registration.scope);
 const entry=new URL('./index.html',scope);
 event.respondWith(caches.open(CACHE).then(async cache=>{
  if(request.mode==='navigate'&&(url.pathname===scope.pathname||url.pathname===entry.pathname)){
   return serveAppPage(request,cache,entry.href);
  }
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
