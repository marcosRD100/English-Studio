const CACHE_NAME='english-studio-shell-v6';
const SHELL=['/','/manifest.webmanifest','/icon.svg'];
self.addEventListener('install',e=>{e.waitUntil((async()=>{const c=await caches.open(CACHE_NAME);await c.addAll(SHELL);const html=await (await c.match('/')).text();await c.addAll([...html.matchAll(/(?:src|href)="(\/assets\/[^"]+)"/g)].map(m=>m[1]));await self.skipWaiting();})());});
self.addEventListener('activate',e=>{e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith('english-studio-shell-')&&k!==CACHE_NAME)await caches.delete(k);await self.clients.claim();})());});
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET'||u.origin!==self.location.origin)return;
if(r.mode==='navigate'){e.respondWith((async()=>{try{const res=await fetch(r);if(res.ok){const c=await caches.open(CACHE_NAME);await c.put('/',res.clone());}return res;}catch{return (await caches.match('/'))||Response.error();}})());return;}
if(!['/manifest.webmanifest','/icon.svg'].includes(u.pathname)&&!u.pathname.startsWith('/assets/'))return;
e.respondWith((async()=>{const c=await caches.open(CACHE_NAME),old=await c.match(r);if(old)return old;try{const res=await fetch(r);if(res.ok&&res.type==='basic')await c.put(r,res.clone());return res;}catch{return Response.error();}})());});
