// Bei jedem Update die Versionsnummer erhöhen (v1 -> v2 ...), damit das Handy die neuen Dateien lädt.
const CACHE = 'hangpull-v18';
const META = 'hangpull-meta';   // Erinnerungs-Einstellungen, wird bei Updates NICHT gelöscht
const FILES = ['./', './index.html', './manifest.webmanifest', './ansage-2.ogg', './icon.svg', './icon-192.png', './icon-512.png'];

self.addEventListener('install', e => {
  // Einzeln cachen: eine fehlende Datei (z. B. Icon) verhindert nicht die Installation
  e.waitUntil(caches.open(CACHE).then(c => Promise.all(FILES.map(f => c.add(f).catch(() => {})))).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE && k !== META).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// Cache zuerst (offline), im Hintergrund aktualisieren
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    caches.match(e.request, { ignoreSearch: true }).then(hit => {
      const net = fetch(e.request).then(res => {
        if (res.ok && new URL(e.request.url).origin === location.origin) {
          const copy = res.clone();
          caches.open(CACHE).then(c => c.put(e.request, copy));
        }
        return res;
      }).catch(() => hit);
      return hit || net;
    })
  );
});

/* ---------- Trainingserinnerungen ---------- */
const dayKey = ts => { const d = new Date(ts); return d.getFullYear() + '-' + String(d.getMonth()+1).padStart(2,'0') + '-' + String(d.getDate()).padStart(2,'0'); };

function readEntries(){
  return new Promise(res => {
    const r = indexedDB.open('hangpull', 1);
    r.onupgradeneeded = () => { r.transaction.abort(); res([]); };   // noch keine Daten
    r.onerror = () => res([]);
    r.onsuccess = () => {
      try{
        const q = r.result.transaction('entries').objectStore('entries').getAll();
        q.onsuccess = () => { res(q.result); r.result.close(); };
        q.onerror = () => res([]);
      }catch(_){ res([]); }
    };
  });
}
async function readMeta(){
  const hit = await (await caches.open(META)).match('./__reminder');
  return hit ? hit.json() : null;
}
async function writeMeta(m){
  await (await caches.open(META)).put('./__reminder', new Response(JSON.stringify(m), {headers:{'Content-Type':'application/json'}}));
}

// Liefert {title, body} oder null, wenn gerade nichts zu erinnern ist
function decide(meta, entries, now){
  const today = dayKey(now), days = [...new Set(entries.map(e => dayKey(e.ts)))].sort();
  if (days.includes(today)) return null;                          // heute schon trainiert
  const last = days.at(-1);
  const since = last ? Math.round((new Date(today) - new Date(last)) / 864e5) : null;
  const planDay = meta.days && meta.days.includes(new Date(now).getDay());
  if (planDay){
    const list = meta.planEx.map(x => `${x.name} ${x.goal || x.sets + "×" + x.target} ${x.unit}`).join(', ');
    return { title: 'Heute ist Trainingstag 💪', body: (since && since > 1 ? `Letztes Training vor ${since} Tagen. ` : '') + (list || 'Zeit für ein paar Sätze.') };
  }
  if (since !== null && since >= meta.inactiveDays)
    return { title: `Seit ${since} Tagen kein Training`, body: 'Schon 2 kurze Sätze halten dich dran – z. B. Dead Hang und Deep Squat.' };
  return null;
}

async function checkReminder(test){
  const meta = await readMeta();
  if (!meta || (!meta.enabled && !test)) return test ? 'Erinnerungen sind ausgeschaltet.' : null;
  const now = Date.now(), hour = new Date(now).getHours(), today = dayKey(now);
  const msg = decide(meta, await readEntries(), now);
  if (!test){
    if (!msg || hour < 8 || hour >= 21 || meta.lastNotified === today) return null;
    meta.lastNotified = today; await writeMeta(meta);
  }
  if (Notification.permission !== 'granted') return 'Benachrichtigungen sind nicht erlaubt.';
  const m = msg || { title: 'Test: Erinnerung funktioniert', body: 'Heute steht nichts an – du bist im Plan. 👍' };
  await self.registration.showNotification(m.title, { body: m.body, icon: 'icon-192.png', badge: 'icon-192.png', tag: 'training-reminder', renotify: true });
  return msg ? 'Erinnerung gesendet.' : 'Test gesendet – aktuell gäbe es keine Erinnerung.';
}

self.addEventListener('periodicsync', e => {
  if (e.tag === 'training-reminder') e.waitUntil(checkReminder(false));
});
self.addEventListener('message', e => {
  if (e.data && e.data.type === 'check-reminder')
    e.waitUntil(checkReminder(!!e.data.test).then(r => e.ports[0] && e.ports[0].postMessage(r || 'Nichts zu erinnern.')));
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil(clients.matchAll({ type: 'window', includeUncontrolled: true }).then(list => {
    const w = list.find(c => 'focus' in c);
    return w ? w.focus() : clients.openWindow('./');
  }));
});
