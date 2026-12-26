// Service worker: menyimpan halaman dan tekstur agar bumi bisa dibuka tanpa internet.
// Naikkan angka versi bila mengganti gambar tekstur.
const CACHE='bumi-shell-v1';
const THREE='https://raw.githubusercontent.com/mrdoob/three.js/r149/examples/textures/planets/';
// Tiap baris: daftar alamat cadangan, yang pertama berhasil disimpan
const REQUIRED=[
 ['./'],
 ['textures/blue-marble.jpg','blue-marble.jpg'],
 ['textures/black-marble.jpg','black-marble.jpg'],
 ['textures/earth_specular_2048.jpg','earth_specular_2048.jpg',THREE+'earth_specular_2048.jpg']];
const OPTIONAL=[
 ['textures/earth_clouds.jpg','earth_clouds.jpg'],
 ['textures/earth_normal_2048.jpg','earth_normal_2048.jpg',THREE+'earth_normal_2048.jpg']];
async function save(cache,list){
 for(const u of list){try{await cache.add(new Request(u,{cache:'no-cache'}));return}catch(e){}}
 throw new Error('Gagal menyimpan '+list[0]);
}
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const cache=await caches.open(CACHE);
 await Promise.all(REQUIRED.map(l=>save(cache,l)));
 await Promise.all(OPTIONAL.map(l=>save(cache,l).catch(()=>{})));
 await self.skipWaiting();
})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 for(const k of await caches.keys())if(k.startsWith('bumi-shell-')&&k!==CACHE)await caches.delete(k);
 await self.clients.claim();
})()));
self.addEventListener('fetch',e=>{
 const req=e.request;
 if(req.method!=='GET')return;
 const url=new URL(req.url),root=new URL('./',self.registration.scope);
 const isPage=req.mode==='navigate'&&url.origin===root.origin&&(url.pathname===root.pathname||url.pathname===root.pathname+'index.html');
 if(isPage){
  // tampilkan simpanan seketika, perbarui diam-diam untuk pembukaan berikutnya
  const update=caches.open(CACHE).then(async c=>{
   const r=await fetch(root.href,{cache:'no-cache'});
   if(r.ok)await c.put(root.href,r.clone());
   return r;
  });
  e.waitUntil(update.catch(()=>{}));
  e.respondWith(caches.match(root.href,{cacheName:CACHE}).then(hit=>hit||update));
  return;
 }
 // awan live dan Himawari diurus halaman, tidak lewat service worker
 if(url.hostname==='clouds.matteason.co.uk'||url.hostname==='gibs.earthdata.nasa.gov')return;
 // tekstur: simpanan dulu, jaringan bila belum ada
 e.respondWith(caches.match(req,{cacheName:CACHE}).then(hit=>hit||fetch(req)));
});
