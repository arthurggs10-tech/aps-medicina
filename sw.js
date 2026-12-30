// Guarda o app no aparelho para abrir sem internet. Os estudos não passam por aqui:
// ficam no armazenamento do navegador.
const version='ac191aa4d2f6',files=["index.html", "icone-180.png", "icone-192.png", "icone-512.png", "icone-recorte-512.png", "manifest.webmanifest"];
const prefix='aps-medicina:'+self.registration.scope+':',current=prefix+version;
self.addEventListener('install',event=>event.waitUntil(
 caches.open(current).then(cache=>cache.addAll(files.map(file=>new Request(file,{cache:'reload'}))))
));
self.addEventListener('activate',event=>event.waitUntil(
 caches.keys().then(keys=>Promise.all(keys.filter(key=>key.startsWith(prefix)&&key!==current).map(key=>caches.delete(key)))).then(()=>self.clients.claim())
));
// A versão nova espera o toque em “Atualizar” para não trocar o app no meio do estudo.
self.addEventListener('message',event=>{if(event.data==='atualizar')self.skipWaiting()});
self.addEventListener('fetch',event=>{
 const {request}=event,url=new URL(request.url);
 if(request.method!=='GET'||!request.url.startsWith(self.registration.scope))return;
 const page=request.mode==='navigate';
 const wanted=page?new URL('index.html',self.registration.scope).href:url.origin+url.pathname;
 event.respondWith(caches.open(current).then(cache=>cache.match(wanted)).then(found=>found||fetch(request)));
});
