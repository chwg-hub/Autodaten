self.addEventListener('fetch',e=>{const r=e.request;if(r.method!='GET'||new URL(r.url).origin!=location.origin)return;
e.respondWith(caches.open('v1').then(c=>fetch(r,{cache:'no-cache'}).then(a=>{if(a.ok)c.put(r,a.clone());return a}).catch(()=>c.match(r))))});
