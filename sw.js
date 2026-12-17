const scope=self.registration.scope
const name='chordfolio-shell-v1'
const home=new URL('./',scope).href
const icon=new URL('apple-touch-icon.png',scope).href
async function load(url,request){
 const res=await fetch(request,{cache:'no-store'})
 if(res.ok&&!res.redirected&&(url===icon?res.headers.get('content-type')?.startsWith('image/'): (await res.clone().text()).includes('chordfolio.library.v1'))){
  const cache=await caches.open(name)
  await cache.put(url,res.clone())
 }
 return res
}
self.addEventListener('install',e=>e.waitUntil((async()=>{
 await load(home,home)
 if(!await (await caches.open(name)).match(home))throw Error('App unavailable')
 await load(icon,icon).catch(()=>{})
 await self.skipWaiting()
})()))
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()))
self.addEventListener('fetch',e=>{
 const req=e.request,u=new URL(req.url)
 if(req.method!=='GET')return
 u.search='';u.hash=''
 const key=u.href===icon?icon:req.mode==='navigate'&&[home,home+'index.html'].includes(u.href)?home:null
 if(!key)return
 e.respondWith(load(key,req).catch(async()=>await (await caches.open(name)).match(key)||Response.error()))
})
