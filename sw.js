const CACHE='emeg-shell-v86-offline';
const FIREBASE_CACHE='emeg-firebase-sdk-v86';
const ASSETS=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./john-deere-logo.png','./emeg-logo.png','./emeg-mascota.png','./emeg-mascota-animada.gif'];
const FIREBASE_HOSTS=['www.gstatic.com'];
self.addEventListener('install',event=>{event.waitUntil((async()=>{const cache=await caches.open(CACHE);await cache.addAll(ASSETS);self.skipWaiting()})())});
self.addEventListener('activate',event=>{event.waitUntil((async()=>{const keys=await caches.keys();await Promise.all(keys.filter(key=>key.startsWith('emeg-shell-')&&key!==CACHE).map(key=>caches.delete(key)));await self.clients.claim()})())});
self.addEventListener('fetch',event=>{
 if(event.request.method!=='GET')return;
 const url=new URL(event.request.url);
 if(url.origin!==self.location.origin){
  if(FIREBASE_HOSTS.includes(url.hostname))event.respondWith((async()=>{const cache=await caches.open(FIREBASE_CACHE);const cached=await cache.match(event.request);if(cached)return cached;try{const response=await fetch(event.request);if(response&&response.ok)cache.put(event.request,response.clone());return response}catch(error){return cached||Response.error()}})());
  return;
 }
 if(event.request.mode==='navigate'||url.pathname.endsWith('/index.html')||url.pathname.endsWith('/')){
  event.respondWith(fetch(event.request,{cache:'no-store'}).then(response=>{if(response&&response.ok){const copy=response.clone();caches.open(CACHE).then(cache=>cache.put('./index.html',copy))}return response}).catch(()=>caches.match('./index.html')));return;
 }
 event.respondWith(caches.match(event.request).then(cached=>cached||fetch(event.request).then(response=>{if(response&&response.ok){const copy=response.clone();caches.open(CACHE).then(cache=>cache.put(event.request,copy))}return response})));
});
self.addEventListener('push',event=>{let payload={title:'EMEG · Recordatorio',body:'Tienes una tarea programada.',url:'./'};try{if(event.data)payload={...payload,...event.data.json()}}catch{}event.waitUntil(self.registration.showNotification(payload.title||'EMEG · Recordatorio',{body:payload.body||'Tienes una tarea pendiente.',icon:'./icon-192.png',badge:'./icon-192.png',data:{url:payload.url||'./'},tag:payload.tag||'emeg-task'}))});
self.addEventListener('notificationclick',event=>{event.notification.close();event.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(list=>{for(const client of list){if('focus'in client)return client.focus()}return self.clients.openWindow(event.notification.data?.url||'./')}))});
