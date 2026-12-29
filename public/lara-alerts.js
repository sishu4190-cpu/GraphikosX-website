self.addEventListener('notificationclick',event=>{
 event.notification.close()
 event.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(list=>{
 const tab=list.find(c=>new URL(c.url).pathname==='/lara.html')
 return tab?tab.focus():self.clients.openWindow('/lara.html')
 }))
})
