self.addEventListener('notificationclick',event=>{
 event.notification.close()
 event.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(list=>{
 const tab=list.find(c=>new URL(c.url).pathname==='/lara.html')
 return tab?tab.focus():self.clients.openWindow('/lara.html')
 }))
})
self.addEventListener('push',event=>{
 const kind=event.data?.text()
 const messages={shortage:'Lead inventory below 30 Indian phone numbers. Review Find leads.',test:'Your phone is connected to LARA.',morning:'Your morning sales brief is ready to review.',evening:'Review today’s calls, goals and collections.',due:'Follow-ups need attention. Open LARA to review.'}
 event.waitUntil(self.registration.showNotification('LARA · GraphikosX',{body:messages[kind]||'Open your private dashboard.',tag:'lara-cloud-'+kind}))
})

