// Primero la red; sin conexión, la última copia guardada
const C='finanzas-1';
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!='GET'||u.origin!=location.origin)return;
  e.respondWith(fetch(e.request).then(r=>{if(r.ok){const c=r.clone();e.waitUntil(caches.open(C).then(k=>k.put(e.request,c)))}return r}).catch(async()=>await caches.match(e.request)||(e.request.mode=='navigate'?await caches.match('./'):undefined)||Response.error()))});

// Vencimientos: index.html deja la lista en la caché 'avisos'. Cada uno avisa una vez cuando faltan 2 días o menos, y otra el mismo día
const dia=n=>{const d=new Date();d.setDate(d.getDate()+n);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
async function revisar(){const k=await caches.open('avisos'),lee=async(c,v)=>{const r=await k.match(c);return r?r.json():v},h=dia(0),T=await lee('textos',['vence hoy','vence mañana','vence pasado mañana','Tocá para ver el detalle en Finanzas.']),cuando={[h]:T[0],[dia(1)]:T[1],[dia(2)]:T[2]};
  const hora=new Date().getHours(),silent=hora<8||hora>=22; // de noche, sin sonido, según la hora de este celular
  const vistos=(await lee('vistos',[])).filter(x=>x.slice(0,10)>=h);
  for(const{d,n}of await lee('agenda',[])){const c=d+(d==h?'|hoy|':'|antes|')+n;if(!cuando[d]||vistos.includes(c))continue;
    await self.registration.showNotification(`${n} ${cuando[d]}`,{body:T[3],icon:'icono-192.png',tag:d+n,silent});vistos.push(c)}
  await k.put('vistos',new Response(JSON.stringify(vistos)))}
self.addEventListener('periodicsync',e=>{if(e.tag=='vencimientos')e.waitUntil(revisar())});
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(self.clients.matchAll({type:'window'}).then(l=>l[0]?l[0].focus():self.clients.openWindow('./')))});
