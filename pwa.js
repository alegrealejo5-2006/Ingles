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
 const MODELS = ['gemini-flash-latest', 'gemini-flash-lite-latest', 'gemini-2.5-flash'];
 async function gemini(input, json, key) {
  key = key || getKey();
  const msgs = typeof input === 'string' ? [{ role: 'user', content: input }] : input;
  const body = { contents: msgs.map(m => ({ role: m.role === 'assistant' ? 'model' : 'user', parts: [{ text: m.content }] })), generationConfig: json ? { responseMimeType: 'application/json' } : {} };
  let last = null;
  for (const model of MODELS) {
   let r;
   try { r = await fetch('https://generativelanguage.googleapis.com/v1beta/models/' + model + ':generateContent', { method: 'POST', headers: { 'Content-Type': 'application/json', 'x-goog-api-key': key }, body: JSON.stringify(body) }); }
   catch (e) { throw { msg: 'Sin conexión a internet. El tutor IA necesita internet.' }; }
   if (r.status === 404) { last = r; continue; }
   if (r.status === 429) throw { code: 'rate_limited', msg: 'Hiciste muchas consultas seguidas. Esperá un minuto y probá de nuevo.' };
   if (r.status === 400 || r.status === 401 || r.status === 403) throw { code: 'bad_key', msg: 'La clave de Gemini no es válida. Revisala en la sección Tutor IA.' };
   if (!r.ok) throw { msg: 'El servicio de IA no respondió (' + r.status + '). Probá de nuevo.' };
   const d = await r.json();
   const text = ((d.candidates && d.candidates[0] && d.candidates[0].content && d.candidates[0].content.parts) || []).map(p => p.text || '').join('');
   if (!text) throw { msg: 'La IA no devolvió respuesta. Probá reformular la pregunta.' };
   return text;
  }
  throw { msg: 'No se encontró un modelo disponible (' + (last && last.status) + ').' };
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
})();
