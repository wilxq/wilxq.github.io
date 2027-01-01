
const prefix='cq-'+self.registration.scope+'-'
const name=prefix+'6150a508e5abd574a173'
const assets=["./192.png","./512.png","./JetBrainsMono-LICENSE.txt","./JetBrainsMono.ttf","./Lucide-LICENSE.txt","./Manrope-LICENSE.txt","./Monaco-LICENSE.txt","./React-LICENSE.txt","./Tailwind-LICENSE.txt","./assets/Editor-DjpsE8to.css","./assets/Editor-Sv6KM7HQ.js","./assets/editor.worker-BqFfeyER.js","./assets/index-9SmRtFpj.css","./assets/index-Ce3pVm54.js","./assets/manrope-cyrillic-wght-normal-DfGDO6bq.woff2","./assets/manrope-greek-wght-normal-DYTlBpHj.woff2","./assets/manrope-latin-ext-wght-normal-C-cYlMBm.woff2","./assets/manrope-latin-wght-normal-B6Sd7_ZV.woff2","./assets/manrope-vietnamese-wght-normal-CYN2vEce.woff2","./index.html","./manifest.webmanifest","./pyodide/NOTICE.txt","./pyodide/pyodide-lock.json","./pyodide/pyodide.asm.js","./pyodide/pyodide.asm.wasm","./pyodide/pyodide.js","./pyodide/python_stdlib.zip","./python.js","./valley.png"]
self.oninstall=e=>e.waitUntil(caches.open(name).then(c=>c.addAll(['./',...assets])))
self.onactivate=e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith(prefix)&&k!==name).map(k=>caches.delete(k)))).then(()=>clients.claim()))
self.onfetch=e=>{
 if(e.request.method!=='GET'||!e.request.url.startsWith(self.registration.scope))return
 e.respondWith((async()=>{
 const cache=await caches.open(name)
 const hit=await cache.match(e.request,{ignoreVary:true,ignoreSearch:e.request.mode==='navigate'})
 return hit||fetch(e.request)
 })())
}
