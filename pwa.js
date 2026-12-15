/* Versión independiente (sin Claude): micrófono del navegador, instalación y modo offline */
(function () {
 const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
 function makeDictation() {
  if (!SR) return null;
  const h = { p: [], f: [], s: [] }; let rec = null, gotFinal = false;
  const emit = (k, v) => h[k].forEach(fn => { try { fn(v); } catch (e) {} });
  return {
   onPartial: fn => h.p.push(fn), onFinal: fn => h.f.push(fn), onState: fn => h.s.push(fn),
   start() {
    return new Promise((res, rej) => {
     try {
      rec = new SR(); rec.lang = 'en-US'; rec.interimResults = true; rec.continuous = false; gotFinal = false;
      rec.onstart = () => { emit('s', { state: 'listening' }); res(); };
      rec.onresult = e => { let interim = ''; for (let i = e.resultIndex; i < e.results.length; i++) { const t = e.results[i][0].transcript; if (e.results[i].isFinal) { gotFinal = true; emit('f', { text: t }); } else interim += t; } if (interim) emit('p', { text: interim }); };
      rec.onerror = e => { const c = e.error === 'not-allowed' || e.error === 'service-not-allowed' ? 'not_granted' : e.error; if (c === 'not_granted') rej({ code: c }); };
      rec.onend = () => emit('s', { state: 'idle', reason: 'stopped' });
      rec.start();
     } catch (e) { rej({ code: 'failed' }); }
    });
   },
   stop() { try { rec && rec.stop(); } catch (e) {} return Promise.resolve(); }
  };
 }
 const dict = makeDictation();
 window.STANDALONE = true;
 /* Tutor IA con Gemini (clave gratuita del usuario, guardada solo en su dispositivo) */
 const KEYN = 'chispa-gemini-key';
 const getKey = () => { try { return localStorage.getItem(KEYN) || ''; } catch (e) { return ''; } };
 const BASE = 'https://generativelanguage.googleapis.com/v1beta/';
 const PREF = ['gemini-flash-latest', 'gemini-flash-lite-latest', 'gemini-2.5-flash', 'gemini-2.5-flash-lite'];
 const ver = n => parseFloat((n.match(/gemini-(\d+(?:\.\d+)?)/) || [0, 0])[1]);
 async function modelList(key) { // modelos con cuota gratis según la clave del usuario (se actualiza solo cada día)
  try { const c = JSON.parse(localStorage.getItem('chispa-gem-models') || 'null'); if (c && c.k === key.slice(-6) && Date.now() - c.t < 864e5 && c.m.length) return c.m; } catch (e) {}
  let names = [];
  try {
   const r = await fetch(BASE + 'models?pageSize=200', { headers: { 'x-goog-api-key': key } });
   if (r.ok) names = ((await r.json()).models || []).filter(m => (m.supportedGenerationMethods || []).includes('generateContent')).map(m => m.name.replace('models/', ''));
  } catch (e) {}
  const ok = n => /^gemini-[\d.]+-flash(-lite)?(-preview[\w-]*)?$|^gemini-flash(-lite)?-latest$/.test(n) && !/image|tts|audio|live|omni/.test(n);
  let gem = names.filter(ok).sort((a, b) => (/preview/.test(a) - /preview/.test(b)) || (ver(b) - ver(a)) || (/lite/.test(a) - /lite/.test(b)));
  const gemma = names.filter(n => /^gemma-\d.*-it$/.test(n)).sort((a, b) => (parseInt((b.match(/(\d+)b/) || [0, 0])[1]) - parseInt((a.match(/(\d+)b/) || [0, 0])[1]))).slice(0, 2);
  let m = [...PREF.filter(p => !names.length || names.includes(p)), ...gem.filter(n => !PREF.includes(n))].slice(0, 6).concat(gemma);
  if (!m.length) m = PREF.slice();
  try { localStorage.setItem('chispa-gem-models', JSON.stringify({ k: key.slice(-6), t: Date.now(), m })); } catch (e) {}
  return m;
 }
 const busy = {}; // modelo → hora hasta la que no tiene cuota
 async function gemini(input, json, key) {
  key = (key || getKey()).trim();
  const msgs = typeof input === 'string' ? [{ role: 'user', content: input }] : input;
  const contents = msgs.map(m => ({ role: m.role === 'assistant' ? 'model' : 'user', parts: [{ text: m.content }] }));
  const models = await modelList(key);
  let perDay = false, wait = 0, other = null;
  for (const model of models) {
   if (busy[model] && busy[model] > Date.now()) continue;
   const gemma = /^gemma/.test(model);
   const body = { contents, generationConfig: json && !gemma ? { responseMimeType: 'application/json' } : {} };
   let r, d = {};
   try { r = await fetch(BASE + 'models/' + model + ':generateContent', { method: 'POST', headers: { 'Content-Type': 'application/json', 'x-goog-api-key': key }, body: JSON.stringify(body) }); }
   catch (e) { throw { msg: 'Sin conexión a internet. El tutor IA necesita internet.' }; }
   try { d = await r.json(); } catch (e) {}
   const err = d.error || {}, det = JSON.stringify(err.details || []) + ' ' + (err.message || '');
   if (r.ok) {
    const text = ((d.candidates && d.candidates[0] && d.candidates[0].content && d.candidates[0].content.parts) || []).filter(p => !p.thought).map(p => p.text || '').join('');
    if (text) return text;
    other = { msg: 'La IA no devolvió respuesta. Probá reformular la pregunta.' }; continue;
   }
   if (/API_KEY_INVALID|API key not valid|API_KEY_SERVICE_BLOCKED/i.test(det) || r.status === 401) throw { code: 'bad_key', msg: 'La clave de Gemini no es válida. En Perfil tocá "Quitar clave" y pegala de nuevo.' };
   if (r.status === 429) {
    const day = /PerDay/i.test(det), zero = /limit: 0\b/.test(det);
    const s = parseFloat((det.match(/"retryDelay":"(\d+(?:\.\d+)?)s"/) || [0, 0])[1]) || 0;
    if (day || zero) perDay = perDay || day; else wait = Math.max(wait, s || 30);
    busy[model] = Date.now() + (day || zero ? 6 * 36e5 : (s || 30) * 1000);
    continue; // probar el siguiente modelo
   }
   if (r.status === 404 || r.status === 400 || r.status === 403 || r.status >= 500) { if (r.status !== 404) other = { msg: 'La IA respondió con un error (' + r.status + '). Probá de nuevo.' }; busy[model] = Date.now() + (r.status >= 500 ? 6e4 : 36e5); continue; }
   other = { msg: 'El servicio de IA no respondió (' + r.status + '). Probá de nuevo.' };
  }
  try { localStorage.removeItem('chispa-gem-models'); } catch (e) {}
  if (perDay) throw { code: 'rate_limited', msg: 'Se terminó la cuota gratis de hoy de tu clave de Gemini. Se renueva sola mañana. Mientras tanto podés usar las Dudas frecuentes y seguir con las lecciones.' };
  if (wait) throw { code: 'rate_limited', msg: 'Google pide esperar ' + Math.ceil(wait) + ' segundos antes de otra consulta. Probá de nuevo en un ratito.' };
  if (Object.keys(busy).length && !other) throw { code: 'rate_limited', msg: 'Los modelos gratis están ocupados ahora. Probá de nuevo en un minuto.' };
  throw other || { msg: 'No se encontró un modelo de IA disponible para tu clave.' };
 }
 function makeSample() {
  const f = async (input, opts = {}) => { const text = await gemini(input, false); if (opts.onText) try { opts.onText({ text, delta: text }); } catch (e) {} return { text, truncated: false }; };
  f.json = async input => { const t = await gemini(input, true); try { return JSON.parse(t); } catch (e) { const m = t.match(/[\[{][\s\S]*[\]}]/); if (m) return JSON.parse(m[0]); throw { msg: 'La IA devolvió un formato inesperado. Probá de nuevo.' }; } };
  f.limits = async () => ({ images: false });
  return f;
 }
 window.claude = { use: name => Promise.resolve(name === 'dictation' ? dict : name === 'sample' ? (getKey() ? makeSample() : null) : null) };
 window.setupTutor = box => {
  const d = document.createElement('div'); d.className = 'msg ai'; d.style.maxWidth = '100%';
  d.innerHTML = '<h4 style="margin:0 0 6px;font-size:18px">Activá el tutor IA gratis (2 minutos)</h4>' +
   '<ol style="margin:6px 0 10px;padding-left:20px"><li>Entrá a <a href="https://aistudio.google.com/apikey" target="_blank" rel="noopener"><b>aistudio.google.com/apikey</b></a> con tu cuenta de Google.</li><li>Tocá <b>Create API key</b> (crear clave) y copiala.</li><li>Pegala acá abajo y tocá <b>Activar</b>.</li></ol>' +
   '<div style="display:flex;gap:8px;flex-wrap:wrap"><input class="inp" id="gk" placeholder="Pegá tu clave acá" autocomplete="off" style="flex:1 1 220px"><button class="btn" id="gkb">Activar</button></div>' +
   '<p class="small mut" style="margin:8px 0 0">Es gratis. La clave queda guardada solo en este dispositivo; en otro celular o compu la pegás de nuevo.</p><div id="gkm" class="small" style="margin-top:6px"></div>';
  box.prepend(d);
  const b = d.querySelector('#gkb'), inp = d.querySelector('#gk'), msg = d.querySelector('#gkm');
  b.onclick = async () => {
   const k = inp.value.trim(); if (!k) return;
   b.disabled = true; b.textContent = 'Probando…'; msg.textContent = '';
   try { await gemini('Reply only: OK', false, k); localStorage.setItem(KEYN, k); msg.textContent = '¡Listo! Activando el tutor…'; setTimeout(() => location.reload(), 600); }
   catch (e) { b.disabled = false; b.textContent = 'Activar'; msg.textContent = (e && e.msg) || 'No funcionó. Revisá la clave.'; }
  };
 };
 window.clearTutorKey = () => { try { localStorage.removeItem(KEYN); } catch (e) {} };

 window.FAQ = [
  ["¿Cuál es la diferencia entre since y for?", "**for** + cantidad de tiempo: **for three years** (durante tres años).\n**since** + momento de inicio: **since 2020**, **since Monday** (desde).\nLos dos suelen ir con presente perfecto: **I have lived here for 5 years / since 2019.**"],
  ["¿Cuándo uso el present perfect y cuándo el pasado simple?", "**Pasado simple** cuando decís o se sabe **cuándo** pasó: **I went to Paris in 2019.**\n**Present perfect** para experiencias sin fecha o cosas que siguen: **I have been to Paris.** / **I have lived here since 2020.**\nPalabras típicas del perfecto: ever, never, already, yet, just, since, for."],
  ["¿Cuál es la diferencia entre make y do?", "**make** = crear o producir: make a cake, make a decision, make a mistake, make money.\n**do** = realizar una tarea o actividad: do homework, do the dishes, do exercise, do your best.\nMuchas son fijas y se aprenden de memoria (Unidad C1-6)."],
  ["¿Cuándo va -s en el verbo?", "Solo en **presente simple** con **he, she, it** (o un nombre en singular): **She works**, **My dad cooks**.\nCon I, you, we, they no va: **I work**. En negativas y preguntas la -s pasa a **does** y el verbo queda sin -s: **She doesn't work. Does he play?**"],
  ["¿Cómo se pronuncia la th?", "Poné la punta de la lengua entre los dientes y soplá.\n- Sonido suave (vibra), como una d suave: **the, this, that, mother**.\n- Sonido sordo, como la z de España: **think, three, thank you**.\nNo la digas como t ni como d fuerte."],
  ["¿Cuál es la diferencia entre some y any?", "**some** en oraciones afirmativas y para ofrecer o pedir: **I have some money. Would you like some tea?**\n**any** en negativas y preguntas: **I don't have any money. Do you have any questions?**"],
  ["¿Cuál es la diferencia entre much y many?", "**many** con cosas que se cuentan: **many books, How many?**\n**much** con cosas incontables: **much water, How much?**\nEn oraciones afirmativas se usa más **a lot of** para las dos: **a lot of books, a lot of water**."],
  ["¿Cuándo uso a, an y the?", "**a / an** = un, una (cualquiera, primera mención). **an** antes de sonido de vocal: **an apple, an hour**.\n**the** = el, la, los, las (algo específico o ya mencionado): **I saw a dog. The dog was big.**\nCon cosas en general no va artículo: **I like music. Dogs are friendly.**"],
  ["¿Cuál es la diferencia entre in, on y at?", "Tiempo: **at** hora (at 5 pm), **on** días y fechas (on Monday), **in** meses, años, estaciones (in May, in 2025).\nLugar: **at** un punto (at the door, at school), **on** superficie (on the table), **in** dentro (in the box, in Argentina)."],
  ["¿Qué son los phrasal verbs?", "Un verbo + una partícula que cambian el significado: **look** (mirar) → **look for** (buscar), **look after** (cuidar), **give up** (rendirse, dejar).\nSe aprenden como vocabulario nuevo. Con pronombre, la partícula va al final: **turn it off** (no turn off it). Ver unidad B2-7."],
  ["¿Cómo funcionan los condicionales?", "**0:** If + presente, presente → verdades: **If you heat ice, it melts.**\n**1:** If + presente, will → posible: **If it rains, I'll stay home.**\n**2:** If + pasado, would → imaginario: **If I were rich, I would travel.**\n**3:** If + had + participio, would have + participio → pasado imposible: **If I had studied, I would have passed.**"],
  ["¿Cuál es la diferencia entre say y tell?", "**tell** lleva la persona: **She told me the truth.**\n**say** no lleva persona (o lleva **to**): **She said that she was tired. She said hello to me.**"],
  ["¿Cuál es la diferencia entre gonna, wanna y gotta?", "Son formas habladas e informales:\n- **gonna** = going to\n- **wanna** = want to\n- **gotta** = have got to (tener que)\nEntendelas al escuchar, pero en textos escritos formales usá la forma completa."],
  ["¿Cómo mejoro mi listening?", "- Escuchá todos los días aunque sean 10 minutos: series con subtítulos en inglés, podcasts para estudiantes, canciones con la letra.\n- Usá el botón **Lento** y después la velocidad normal.\n- Repetí en voz alta lo que escuchás (shadowing).\n- Hacé la **Práctica de escucha** en la sección Repaso."],
  ["¿Cuánto tiempo tardo en llegar a un nivel avanzado?", "Con 20 a 30 minutos por día, la mayoría llega a un B1 en unos 8 a 12 meses y a un C1 en unos 2 a 3 años. Lo más importante es la constancia: mantené tu racha 🔥 y hacé el repaso de palabras todos los días."]
 ];

 if ('serviceWorker' in navigator && location.protocol === 'https:') addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));

 /* botón de instalación */
 let deferred = null;
 const standalone = matchMedia('(display-mode: standalone)').matches || navigator.standalone;
 const ios = /iphone|ipad|ipod/i.test(navigator.userAgent);
 addEventListener('beforeinstallprompt', e => { e.preventDefault(); deferred = e; showBtn(); });
 function showBtn() {
  if (standalone || document.getElementById('instBtn')) return;
  const b = document.createElement('button'); b.id = 'instBtn'; b.className = 'btn acc sm';
  b.textContent = 'Instalar app'; b.style.cssText = 'margin-right:6px;white-space:nowrap';
  b.onclick = async () => {
   if (deferred) { deferred.prompt(); try { await deferred.userChoice; } catch (e) {} deferred = null; b.remove(); return; }
   const t = document.getElementById('toast'); const d = document.createElement('div');
   d.textContent = ios ? 'En Safari tocá el botón Compartir y después "Agregar a pantalla de inicio".' : 'Abrí el menú del navegador (⋮) y elegí "Instalar app" o "Agregar a pantalla principal".';
   t.appendChild(d); setTimeout(() => d.remove(), 6000);
  };
  const top = document.getElementById('top'); top && top.insertBefore(b, top.querySelector('.sp').nextSibling);
 }
 addEventListener('load', () => { if (ios && !standalone) showBtn(); });

 /* ===== recordatorio diario 21:00 (notificaciones push) ===== */
 const PUSH_URL = 'https://zqynwfectjrhbhetmmzp.supabase.co/functions/v1/chispa-push';
 const VAPID = 'BNdS_N5RFjAKv3GR2ZiDX7mYJ6LJ59Qh2A0Cs4ffCkir8jzE6udSCht96QEmqmBL7vmA2g1dyCycddcg6exdTn4';
 const pushOK = () => 'serviceWorker' in navigator && 'PushManager' in window && 'Notification' in window;
 const b64 = s => { const p = '='.repeat((4 - s.length % 4) % 4), r = atob((s + p).replace(/-/g, '+').replace(/_/g, '/')); return Uint8Array.from(r, c => c.charCodeAt(0)); };
 const api = body => fetch(PUSH_URL, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) }).then(r => r.json());
 const getSub = async () => { if (!pushOK()) return null; const reg = await navigator.serviceWorker.ready; return reg.pushManager.getSubscription(); };
 // guarda el último día practicado para que el service worker elija el mensaje correcto
 function idbSet(k, v) { try { const o = indexedDB.open('chispa', 1); o.onupgradeneeded = () => o.result.createObjectStore('kv'); o.onsuccess = () => { const tx = o.result.transaction('kv', 'readwrite'); tx.objectStore('kv').put(v, k); }; } catch (e) {} }
 window.onPractice = async (day, streak) => {
  idbSet('lastDay', day); idbSet('streak', streak);
  const key = day + ':' + streak; if (localStorage.getItem('chispa-push-rep') === key) return;
  try { const s = await getSub(); if (!s) return; await api({ action: 'practice', endpoint: s.endpoint, day, streak }); localStorage.setItem('chispa-push-rep', key); } catch (e) {}
 };
 async function enable(day, streak) {
  if (Notification.permission === 'denied') throw new Error('denied');
  const perm = await Notification.requestPermission();
  if (perm !== 'granted') throw new Error('denied');
  const reg = await navigator.serviceWorker.ready;
  let s = await reg.pushManager.getSubscription();
  if (!s) s = await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: b64(VAPID) });
  const r = await api({ action: 'subscribe', sub: s.toJSON(), day, streak });
  if (!r.ok) throw new Error('server');
  localStorage.removeItem('chispa-push-rep');
  return s;
 }
 window.setupReminder = async (el, info) => {
  if (!el) return;
  const row = (sub, btns) => { el.innerHTML = `<div class="set"><div><b>Recordatorio diario 21:00</b><div class="small mut">${sub}</div></div><div style="display:flex;gap:6px;flex-wrap:wrap;justify-content:flex-end">${btns}</div></div>`; };
  const msg = t => { const box = document.getElementById('toast'); if (!box) return; const d = document.createElement('div'); d.textContent = t; box.appendChild(d); setTimeout(() => d.remove(), 6000); };
  if (ios && !standalone) return row('En iPhone primero instalá la app: en Safari tocá Compartir → "Agregar a pantalla de inicio" y abrila desde el ícono.', '');
  if (!pushOK()) return row('Este navegador no permite notificaciones. Probá con Chrome (Android) o instalando la app.', '');
  if (Notification.permission === 'denied') return row('Bloqueaste las notificaciones. Habilitalas en los ajustes del navegador o del celular para esta app.', '');
  let s = null; try { s = await getSub(); } catch (e) {}
  if (s) {
   row('Activado: a las 21:00 te aviso si te falta practicar, o te felicito si ya practicaste.', '<button class="btn sm ghost" id="rmTest">Probar</button><button class="btn sm ghost" id="rmOff">Desactivar</button>');
   el.querySelector('#rmTest').onclick = async () => { try { const r = await api({ action: 'test', endpoint: s.endpoint }); if (r.result === 'sent') msg('Listo, te llega una notificación de prueba en unos segundos.'); else if (r.error === 'nosub') { await enable(info.day(), info.streak()); msg('Reactivado. Tocá Probar de nuevo.'); } else msg('No se pudo enviar la prueba. Intentá de nuevo.'); } catch (e) { msg('Sin conexión. Probá de nuevo con internet.'); } };
   el.querySelector('#rmOff').onclick = async () => { try { await api({ action: 'unsubscribe', endpoint: s.endpoint }); } catch (e) {} try { await s.unsubscribe(); } catch (e) {} msg('Recordatorio desactivado.'); window.setupReminder(el, info); };
  } else {
   row('Te aviso todos los días a las 21:00 (hora de Argentina) si todavía no practicaste.', '<button class="btn sm" id="rmOn">Activar</button>');
   el.querySelector('#rmOn').onclick = async () => {
    try { await enable(info.day(), info.streak()); msg('¡Listo! Todos los días a las 21:00 te llega el aviso. 🔔'); window.setupReminder(el, info); }
    catch (e) { msg(e.message === 'denied' ? 'Necesito tu permiso para mandarte notificaciones. Tocá Activar y elegí Permitir.' : 'No se pudo activar. Revisá tu conexión e intentá de nuevo.'); window.setupReminder(el, info); }
   };
  }
 };
 // si ya está activado, renueva la suscripción en el servidor una vez por día (por si el celular la cambió)
 addEventListener('load', () => setTimeout(async () => { try { const s = await getSub(); const d = new Date().toDateString(); if (s && localStorage.getItem('chispa-push-sync') !== d) { await api({ action: 'subscribe', sub: s.toJSON() }); localStorage.setItem('chispa-push-sync', d); } } catch (e) {} }, 3000));
})();
