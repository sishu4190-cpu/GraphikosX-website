// Only team navigations. Never store CRM data, tokens or offline writes.
self.addEventListener('fetch',event=>{
 const r=event.request,u=new URL(r.url)
 if(r.mode!=='navigate'||u.origin!==self.location.origin||u.pathname!=='/lara-team.html')return
 event.respondWith(fetch(r,{cache:'no-store'}).catch(()=>new Response('<!doctype html><meta name=viewport content="width=device-width,initial-scale=1"><title>LARA offline</title><main style="font:18px system-ui;padding:8%"><h1>LARA</h1><p>Reconnect to the internet and refresh this page. Changes cannot be saved offline.</p></main>',{status:503,headers:{'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-store'}})))
})
