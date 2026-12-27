const ROOT=new URL('./',self.location.href);
const url=p=>new URL(p,ROOT).href;
const PREFIX='english-studio-shell-'+ROOT.pathname+'-';
const CACHE=PREFIX+'v7';
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const c=await caches.open(CACHE);
 await c.addAll([url('./'),url('manifest.webmanifest'),url('icon.svg')]);
 const html=await (await c.match(url('./'))).text();
 const assets=[...html.matchAll(/(?:src|href)="([^"]+)"/g)].map(m=>new URL(m[1],ROOT)).filter(u=>u.origin===ROOT.origin&&u.pathname.startsWith(ROOT.pathname+'assets/')).map(u=>u.href);
 await c.addAll(assets);await self.skipWaiting();
})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 for(const k of await caches.keys())if(k.startsWith(PREFIX)&&k!==CACHE)await caches.delete(k);
 await self.clients.claim();
})()));
self.addEventListener('fetch',e=>{
 const r=e.request,u=new URL(r.url);
 if(r.method!=='GET'||u.origin!==ROOT.origin||!u.pathname.startsWith(ROOT.pathname))return;
 if(r.mode==='navigate'){e.respondWith((async()=>{try{const res=await fetch(r);if(res.ok){const c=await caches.open(CACHE);await c.put(url('./'),res.clone());}return res;}catch{return (await (await caches.open(CACHE)).match(url('./')))||Response.error();}})());return;}
 if(!u.pathname.startsWith(ROOT.pathname+'assets/')&&!['manifest.webmanifest','icon.svg'].includes(u.pathname.slice(ROOT.pathname.length)))return;
 e.respondWith((async()=>{const c=await caches.open(CACHE),old=await c.match(r);if(old)return old;try{const res=await fetch(r);if(res.ok&&res.type==='basic')await c.put(r,res.clone());return res;}catch{return Response.error();}})());
});
