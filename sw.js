const V='st-v8';
const CDN=['https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.45.4/dist/umd/supabase.js','https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js'];
const LOCAL=['./manager.html','./associate.html','./supervisor.html','./manager.webmanifest','./associate.webmanifest','./supervisor.webmanifest','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil((async()=>{
  const c=await caches.open(V);
  await Promise.all([...LOCAL.map(u=>c.add(u).catch(()=>{})),...CDN.map(u=>fetch(u,{mode:'no-cors'}).then(r=>c.put(u,r)).catch(()=>{}))]);
  self.skipWaiting();
})())});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
const net=r=>new Promise((res,rej)=>{const t=setTimeout(()=>rej('timeout'),4000);fetch(r).then(x=>{clearTimeout(t);res(x)},err=>{clearTimeout(t);rej(err)})});
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET')return;
  const u=new URL(r.url);
  if(u.hostname.endsWith('supabase.co')||u.hostname.endsWith('supabase.in'))return;
  if(CDN.includes(r.url)){e.respondWith(caches.match(r).then(m=>m||fetch(r)));return;}
  if(u.origin===location.origin){
    e.respondWith(net(r).then(res=>{if(res.ok){const cp=res.clone();caches.open(V).then(c=>c.put(r,cp));}return res;})
      .catch(()=>caches.match(r,{ignoreSearch:true}).then(m=>m||caches.match(u.pathname.includes('associate')?'./associate.html':'./manager.html'))));
  }
});
