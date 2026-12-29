/* Ilha Final - service worker. Mude VER a cada versão nova para o app avisar a atualização. */
const VER='111.0.0';
const CACHE = 'ilha-' + VER;
const ASSETS = ['./', 'index.html', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'icon-maskable.png', 'assets/t_grass_c.jpg.wasm', 'assets/t_grass_n.jpg.wasm', 'assets/t_pave_c.jpg.wasm', 'assets/t_pave_n.jpg.wasm', 'assets/t_pav2_c.jpg.wasm', 'assets/t_pav2_n.jpg.wasm', 'assets/t_asph_c.jpg.wasm', 'assets/t_asph_n.jpg.wasm', 'assets/t_mud_c.jpg.wasm', 'assets/t_mud_n.jpg.wasm', 'assets/t_rga.jpg.wasm', 'assets/t_rgb.jpg.wasm', 'assets/audi.bin.wasm', 'assets/dodge.bin.wasm', 'assets/mx0.glb.wasm', 'assets/mx1.glb.wasm', 'assets/mx2.glb.wasm', 'assets/mx3.glb.wasm', 'assets/mx4.glb.wasm', 'assets/mx5.glb.wasm', 'assets/v_moto_FW.glb.wasm', 'assets/v_moto_RW.glb.wasm', 'assets/v_moto_body.glb.wasm', 'assets/v_plane.glb.wasm', 'assets/v_yam_FW.glb.wasm', 'assets/v_yam_RW.glb.wasm', 'assets/v_yam_body.glb.wasm', 'assets/w_ak.glb.wasm', 'assets/w_arm.glb.wasm', 'assets/w_arma.glb.wasm', 'assets/w_armor.glb.wasm', 'assets/w_awm.glb.wasm', 'assets/w_k98.glb.wasm', 'assets/w_k98s.glb.wasm', 'assets/w_m14.glb.wasm', 'assets/w_mrm.glb.wasm', 'assets/w_p_deagle.glb.wasm', 'assets/w_p_g36.glb.wasm', 'assets/w_p_m1014.glb.wasm', 'assets/w_p_m14.glb.wasm', 'assets/w_p_m24.glb.wasm', 'assets/w_p_m249.glb.wasm', 'assets/w_p_m4.glb.wasm', 'assets/w_p_uzi.glb.wasm', 'assets/w_pst.glb.wasm', 'assets/w_rev.glb.wasm', 'assets/w_sg.glb.wasm', 'assets/w_sks.glb.wasm', 'assets/w_ump.glb.wasm'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => Promise.all(ASSETS.map(u => fetch(u, {cache: 'reload'}).then(r => { if (r.ok) return c.put(u, r); }).catch(() => {})))));
});
self.addEventListener('message', e => { if (e.data === 'SKIP') self.skipWaiting(); });
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('ilha-') && k !== CACHE && k !== 'ilha-ext').map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET') return;
  const u = new URL(r.url);
  if (u.origin === location.origin) {
    e.respondWith(caches.match(r, {ignoreSearch: true}).then(c => c || fetch(r).then(n => { if (n.ok && u.pathname.indexOf('/assets/') >= 0) { const cp = n.clone(); caches.open(CACHE).then(k => k.put(r, cp)); } return n; }).catch(() => r.mode === 'navigate' ? caches.match('index.html') : Response.error())));
  } else if (u.hostname === 'cdnjs.cloudflare.com') {
    e.respondWith(caches.open('ilha-ext').then(c => c.match(r).then(hit => hit || fetch(r).then(n => { c.put(r, n.clone()); return n; }))));
  }
});
