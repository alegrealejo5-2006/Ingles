{
/* ============ utilidades ============ */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
const pick = (a, n) => shuffle(a).slice(0, n);
const uniq = a => [...new Set(a)];
const dk = (d = new Date()) => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
const dayNum = (d = new Date()) => Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5);

const IC = {
 learn:'<path d="M4 19V6a2 2 0 0 1 2-2h12v15H6a2 2 0 0 0-2 2Zm0 0a2 2 0 0 1 2-2h12"/><path d="M9 8h6"/>',
 review:'<rect x="3" y="6" width="14" height="14" rx="2"/><path d="M7 3h12a2 2 0 0 1 2 2v12"/>',
 tutor:'<path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12Z"/><path d="M8.5 11h.01M12 11h.01M15.5 11h.01"/>',
 dict:'<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
 profile:'<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
 fire:'<path d="M12 22c4 0 7-2.7 7-7 0-3.6-2.4-6.2-4.3-8.3-.5 2.1-1.6 3.4-2.9 3.9C12.2 7 10.9 4.3 8.5 2.5 8.6 6 5 8.6 5 14.2 5 19 8 22 12 22Z" fill="currentColor" stroke="none"/>',
 bolt:'<path d="M13 2 4 14h7l-1 8 9-12h-7l1-8Z" fill="currentColor" stroke="none"/>',
 speaker:'<path d="M4 9v6h4l5 4V5L8 9H4Z" fill="currentColor"/><path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12"/>',
 mic:'<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>',
 check:'<path d="m5 12.5 4.5 4.5L19 7.5"/>',
 lock:'<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
 x:'<path d="M6 6l12 12M18 6 6 18"/>',
 back:'<path d="M15 5l-7 7 7 7"/>',
 send:'<path d="M5 12h14M13 6l6 6-6 6"/>',
 star:'<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9L12 3Z" fill="currentColor" stroke="none"/>',
 spark:'<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M6 18l2.5-2.5M15.5 8.5 18 6"/>',
 play:'<path d="M8 5v14l11-7L8 5Z" fill="currentColor" stroke="none"/>',
 trophy:'<path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0V4Z"/><path d="M17 5h3v2a3 3 0 0 1-3 3M7 5H4v2a3 3 0 0 0 3 3"/>',
 trash:'<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>'
};
const ic = (n, s = 22) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${IC[n]}</svg>`;

/* ============ curso ============ */
const L = window.LEVELS;
L.forEach((lv, li) => {
 lv.li = li;
 lv.units.forEach((u, ui) => {
  u.id = lv.id + '-' + (ui + 1); u.lv = lv; u.ui = ui; u.c = lv.color;
  u.vocab = u.v.split('|').map(p => { const i = p.indexOf('='); return { en: p.slice(0, i).trim(), es: p.slice(i + 1).trim(), u }; });
  u.sent = u.s.split('|').map(p => { const i = p.indexOf('='); return { en: p.slice(0, i).trim(), es: p.slice(i + 1).trim() }; });
  u.gram = u.x.map(p => { const o = p.split('|'); return { q: o[0], a: o[1], o: o.slice(1) }; });
  u.rd = { t: u.r.t, q: u.r.q.map(p => { const o = p.split('|'); return { q: o[0], a: o[1], o: o.slice(1) }; }) };
 });
});
const UNITS = L.flatMap(l => l.units);
UNITS.forEach((u, i) => u.n = i);
const VOC = {}; UNITS.forEach(u => u.vocab.forEach(w => { if (!VOC[w.en]) VOC[w.en] = w; }));
const ALLV = Object.values(VOC);
const IRR = window.IRREG.split(';').map(r => { const [b, p, pp, es] = r.split('|'); return { b, p, pp, es }; });
/* diccionario rápido para lecturas */
const LOOK = {};
const addLook = (k, v) => { k = k.toLowerCase(); if (!LOOK[k]) LOOK[k] = v; };
ALLV.forEach(w => { addLook(w.en.replace(/[?!.]/g, ''), w.es); });
IRR.forEach(v => { addLook(v.b, v.es); v.p.split(' / ').forEach(x => addLook(x, v.es + ' (pasado de ' + v.b + ')')); v.pp.split(' / ').forEach(x => addLook(x, v.es + ' (participio de ' + v.b + ')')); });
Object.entries({the:'el, la, los, las',a:'un, una',an:'un, una',and:'y',or:'o',but:'pero',to:'a, hacia, para',of:'de',in:'en',on:'en, sobre',at:'en, a',with:'con',for:'para, por, durante',from:'de, desde',is:'es, está',are:'son, están',am:'soy, estoy',i:'yo',you:'vos, usted, ustedes',he:'él',she:'ella',it:'eso, lo',we:'nosotros',they:'ellos',my:'mi',your:'tu, su',his:'su (de él)',her:'su (de ella), la',our:'nuestro',their:'su (de ellos)',this:'este, esto',that:'ese, que',these:'estos',those:'esos',very:'muy',not:'no',no:'no, ningún',so:'así que, tan',because:'porque',when:'cuando',where:'dónde',what:'qué',who:'quién',how:'cómo',all:'todo',some:'algo, algunos',many:'muchos',much:'mucho',more:'más',most:'la mayoría, el más',now:'ahora',then:'entonces',there:'allí',here:'aquí',also:'también',too:'también, demasiado',only:'solo',just:'recién, solo',after:'después',before:'antes',every:'cada, todos',new:'nuevo',good:'bueno',great:'genial, gran',big:'grande',small:'pequeño',day:'día',time:'tiempo, vez, hora',people:'gente',man:'hombre',woman:'mujer',work:'trabajo, trabajar',home:'casa, hogar',school:'escuela',first:'primero',last:'último, pasado',next:'próximo, siguiente',again:'otra vez',was:'era, estaba, fue',were:'eran, estaban',been:'sido, estado',has:'tiene, ha',have:'tener, haber',had:'tenía, había',did:'hizo (auxiliar de pasado)',do:'hacer (auxiliar)',does:'hace (auxiliar)',will:'auxiliar de futuro',would:'auxiliar condicional (-ría)',can:'poder',could:'podría, pudo',should:'debería',must:'deber',might:'podría (posibilidad)',about:'sobre, acerca de',out:'afuera',up:'arriba',down:'abajo',into:'dentro de',over:'sobre, encima',than:'que (comparación)',like:'como, gustar',me:'me, mí',him:'lo, a él',them:'los, a ellos',us:'nos',one:'uno',which:'cual, que',whose:'cuyo',if:'si',while:'mientras',still:'todavía',even:'incluso',such:'tal',other:'otro',each:'cada',both:'ambos',never:'nunca',always:'siempre'}).forEach(([k, v]) => addLook(k, v));
function lookup(raw) {
 let w = raw.toLowerCase().replace(/[’]/g, "'").replace(/^[^a-z']+|[^a-z']+$/g, '');
 if (!w) return null;
 const tries = [w, w.replace(/'s$/, ''), w.replace(/s$/, ''), w.replace(/es$/, ''), w.replace(/ies$/, 'y'), w.replace(/ed$/, ''), w.replace(/ed$/, 'e'), w.replace(/d$/, ''), w.replace(/ing$/, ''), w.replace(/ing$/, 'e'), w.replace(/([a-z])\1ing$/, '$1'), w.replace(/([a-z])\1ed$/, '$1'), w.replace(/ied$/, 'y'), w.replace(/ly$/, ''), w.replace(/er$/, ''), w.replace(/est$/, '')];
 for (const t of tries) if (LOOK[t]) return { w, es: LOOK[t] };
 return { w, es: null };
}

/* ============ estado y guardado ============ */
const CLAUDE_URL = 'https://claude.ai/artifact/43jzAkQSVNa9gmywVWfb2C';
const KEY = 'ingles-total-v1', CHATKEY = 'ingles-total-chat-v1';
const DEF = () => ({ v: 1, upd: 0, xp: 0, days: {}, best: 0, goal: 30, done: {}, skip: {}, read: {}, srs: {}, ans: 0, ok: 0, set: { voice: 'auto', accent: 'US', rate: 1, sfx: true, autoread: true }, onb: false, goalDay: '', aiDone: 0 });
function fix(s) { const d = DEF(); s = Object.assign(d, s || {}); s.set = Object.assign(DEF().set, s.set || {}); return s; }
let S = (() => { try { return fix(JSON.parse(localStorage.getItem(KEY))); } catch (e) { return DEF(); } })();
let CHAT = (() => { try { return JSON.parse(localStorage.getItem(CHATKEY)) || {}; } catch (e) { return {}; } })();
function saveLocal() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} }
function saveChat() { try { localStorage.setItem(CHATKEY, JSON.stringify(CHAT)); } catch (e) {} }
function save() { S.upd = Date.now(); saveLocal(); queueRemote(); }
function merge(a, b) { // une dos progresos sin perder nada
 const n = fix(JSON.parse(JSON.stringify(a.upd >= b.upd ? a : b))), o = a.upd >= b.upd ? b : a;
 n.xp = Math.max(a.xp || 0, b.xp || 0); n.best = Math.max(a.best || 0, b.best || 0);
 n.ans = Math.max(a.ans || 0, b.ans || 0); n.ok = Math.max(a.ok || 0, b.ok || 0);
 n.onb = !!(a.onb || b.onb); n.aiDone = Math.max(a.aiDone || 0, b.aiDone || 0);
 for (const k in o.days || {}) n.days[k] = Math.max(n.days[k] || 0, o.days[k]);
 for (const k of ['done', 'skip', 'read']) for (const x in o[k] || {}) if (!n[k][x]) n[k][x] = o[k][x];
 for (const w in o.srs || {}) { const x = n.srs[w], y = o.srs[w]; if (!x || y[0] > x[0]) n.srs[w] = y; }
 n.upd = Math.max(a.upd, b.upd); return n;
}
/* sincronización con la cuenta (db de Claude) */
let DB = null, DOC = null, writing = false, again = false, tmr = 0;
function setSync(t) { const e = $('#sync'); if (e) e.textContent = t; }
function queueRemote() { if (!DOC) return; clearTimeout(tmr); tmr = setTimeout(pushRemote, 1500); }
async function pushRemote() {
 if (!DOC) return; if (writing) { again = true; return; }
 writing = true;
 try { await DOC.set({ upd: S.upd, json: JSON.stringify(S) }); setSync('Progreso guardado en tu cuenta'); }
 catch (e) { setSync('Guardado en este dispositivo'); }
 writing = false; if (again) { again = false; pushRemote(); }
}
async function pullRemote() {
 if (!DOC) return;
 try {
  const snap = await DOC.get();
  if (snap.exists) { const r = snap.data(); if (r && r.json) { const remote = fix(JSON.parse(r.json)); if (remote.upd !== S.upd) { const before = S.upd; S = merge(S, remote); saveLocal(); render(); if (S.upd > (r.upd || 0) || before > (r.upd || 0)) queueRemote(); } } }
  else if (S.upd > 0 && !(snap.metadata && snap.metadata.fromCache)) queueRemote();
  setSync('Progreso guardado en tu cuenta');
 } catch (e) { setSync('Guardado en este dispositivo'); }
}

/* ============ capacidades de Claude ============ */
let TTS = null, DICT = null, SAMPLE = null;
const waitClaude = () => new Promise(res => { let n = 0; const t = setInterval(() => { if (window.claude && window.claude.use) { clearInterval(t); res(window.claude); } else if (++n > 50) { clearInterval(t); res(null); } }, 100); });
waitClaude().then(c => {
 if (!c) return;
 c.use('tts').then(t => { TTS = t; }).catch(() => {});
 c.use('sample').then(s => { SAMPLE = s; if (view === 'tutor') render(); }).catch(() => {});
 c.use('dictation').then(d => {
  if (!d) return; DICT = d;
  try {
   d.onPartial(({ text }) => LST && LST.partial && LST.partial(text));
   d.onFinal(({ text }) => LST && LST.fin && LST.fin(text));
   d.onState(({ state, reason }) => LST && LST.state && LST.state(state, reason));
  } catch (e) {}
 }).catch(() => {});
 Promise.all([c.use('db'), c.use('user')]).then(async ([db, user]) => {
  if (!db || !user) return;
  const id = await user.id(); if (!id) return;
  DB = db; DOC = db.doc('data/users/' + id + '/progress');
  await pullRemote();
 }).catch(() => {});
});
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') pullRemote(); else if (DOC && S.upd) pushRemote(); });

/* ============ audio ============ */
// Orden: 1) MP3 pregrabado (versión web, voz natural)  2) voz en línea  3) voz del dispositivo / Claude
const synth = window.speechSynthesis;
let voices = [];
const loadVoices = () => { try { voices = synth ? synth.getVoices() : []; } catch (e) { voices = []; } };
loadVoices(); if (synth) try { synth.onvoiceschanged = loadVoices; } catch (e) {}
function enVoice() {
 const want = S.set.accent === 'UK' ? 'en-GB' : 'en-US';
 const vs = voices.filter(v => /^en/i.test(v.lang));
 const m = v => v.lang.replace('_', '-').toLowerCase() === want.toLowerCase();
 return vs.find(v => m(v) && /natural|google|samantha|daniel|premium|enhanced|neural/i.test(v.name)) || vs.find(m) || vs[0] || null;
}
const chunks = t => { const out = []; (t.match(/[^.!?]+[.!?]*\s*/g) || [t]).forEach(x => { x = x.trim(); if (!x) return; while (x.length > 180) { let k = x.lastIndexOf(' ', 180); if (k < 40) k = 180; out.push(x.slice(0, k)); x = x.slice(k).trim(); } if (x) out.push(x); }); return out; };
const audKey = t => { let x = 0x811c9dc5; const s = t.trim().replace(/\s+/g, ' ').toLowerCase(); for (let i = 0; i < s.length; i++) { x ^= s.charCodeAt(i); x = Math.imul(x, 0x01000193) >>> 0; } return x.toString(36); };
const AUD = new Set(String(window.AUD_KEYS || '').split(',').filter(Boolean));
const SILENT = 'data:audio/mpeg;base64,SUQzBAAAAAAAI1RTU0UAAAAPAAADTGF2ZjYwLjE2LjEwMAAAAAAAAAAAAAAA//OEwAAAAAAAAAAAAEluZm8AAAAPAAAABwAAA2AAVVVVVVVVVVVVVVVVVVVxcXFxcXFxcXFxcXFxcY6Ojo6Ojo6Ojo6Ojo6Oqqqqqqqqqqqqqqqqqqqqx8fHx8fHx8fHx8fHx8fj4+Pj4+Pj4+Pj4+Pj4///////////////////AAAAAExhdmM2MC4zMQAAAAAAAAAAAAAAACQEIAAAAAAAAANgmVBi7QAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//NExAAAAANIAAAAAExBTUUzLjEwMFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVTEFNRTMu//NExFMAAANIAAAAADEwMFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVTEFNRTMu//NExKYAAANIAAAAADEwMFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVTEFNRTMu//NExKwAAANIAAAAADEwMFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVTEFNRTMu//NExKwAAANIAAAAADEwMFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//NExKwAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//NExKwAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV';
const player = new Audio(); player.preload = 'auto'; try { player.setAttribute('playsinline', ''); } catch (e) {}
let unlocked = false, playId = 0;
function unlockAudio() { // iPhone/Android: el primer toque habilita el reproductor para siempre
 if (unlocked) return; unlocked = true;
 try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch (e) {} // iPhone: suena aunque esté en silencio
 try { player.src = SILENT; player.muted = false; const p = player.play(); if (p) p.catch(e => { if (e && e.name === 'NotAllowedError') unlocked = false; }); } catch (e) { unlocked = false; }
 try { if (synth) { const u = new SpeechSynthesisUtterance(' '); u.volume = 0; synth.speak(u); } } catch (e) {}
}
['pointerdown', 'touchstart', 'touchend', 'click', 'keydown'].forEach(ev => document.addEventListener(ev, unlockAudio, { capture: true, passive: true }));
function audioFail(msg) { if (!say.warned) { say.warned = 1; toast(msg); } }
function playQueue(urls, rate, onFail) { // reproduce una lista de URLs con un único reproductor
 const id = ++playId; let i = 0;
 try { if (synth && (synth.speaking || synth.pending)) synth.cancel(); } catch (e) {}
 const next = () => {
  if (id !== playId || i >= urls.length) return;
  player.onended = next;
  player.onerror = () => { if (id === playId) { playId++; onFail && onFail(); } };
  player.src = urls[i++];
  player.playbackRate = rate; player.defaultPlaybackRate = rate;
  try { player.preservesPitch = true; player.webkitPreservesPitch = true; } catch (e) {}
  const p = player.play();
  if (p) p.catch(err => { if (id !== playId) return; if (err && err.name === 'NotAllowedError') { playId++; audioFail('Tocá la pantalla una vez y volvé a tocar el parlante 🔊'); } else if (err && err.name !== 'AbortError') { playId++; onFail && onFail(); } });
 };
 next();
}
const onlineUrl = part => 'https://translate.google.com/translate_tts?ie=UTF-8&client=tw-ob&tl=' + (S.set.accent === 'UK' ? 'en-GB' : 'en-US') + '&q=' + encodeURIComponent(part);
function deviceSay(text, rate) {
 if (!voices.length) loadVoices();
 const v = enVoice();
 if (TTS && (S.set.voice === 'claude' || (S.set.voice === 'auto' && !v))) { try { TTS.speak(Array.isArray(text) ? text.map(s => s.t).join(' ') : cleanSpeech(text), { language: 'en', rate: Math.max(0.7, Math.min(1.5, rate)) }).catch(() => {}); } catch (e) {} return true; }
 if (!synth) return false;
 try {
  playId++; try { player.pause(); } catch (e) {}
  const go = () => {
   const list = Array.isArray(text) ? text : [{ t: cleanSpeech(text), lang: 'en' }];
   const esV = voices.find(x => /^es[-_](419|AR|MX|US)/i.test(x.lang)) || voices.find(x => /^es/i.test(x.lang)) || null;
   list.forEach(seg => chunks(seg.t).forEach(part => {
    const u = new SpeechSynthesisUtterance(part);
    const es = seg.lang === 'es';
    if (es ? esV : v) u.voice = es ? esV : v;
    u.lang = es ? (esV ? esV.lang : 'es-419') : v ? v.lang : (S.set.accent === 'UK' ? 'en-GB' : 'en-US');
    u.rate = rate * 0.95;
    u.onerror = e => { if (e && (e.error === 'interrupted' || e.error === 'canceled')) return; audioFail('Tu celular no tiene voz en inglés. Revisá que tengas internet para escuchar la voz natural.'); };
    synth.speak(u);
   }));
   try { synth.resume(); } catch (e) {}
  };
  if (synth.speaking || synth.pending) { synth.cancel(); setTimeout(go, 60); } else go();
  return true;
 } catch (e) { return false; }
}
// textos del tutor: mezclan explicación en español con ejemplos en inglés → cada parte con su voz
const ES_W = new Set('que de la el los las es en un una unos unas para por con se lo le les su sus del al como cuando porque también pero muy más menos esto esta este eso esa ese usá usás usar significa quiere decir oración frase ejemplo ejemplos palabra verbo pasado presente futuro sí y o ni cuál qué cómo hoy mañana bien mal hay tiene tenés podés va van son está están acá así sin sobre entre otro otra otros siempre nunca ya todavía después antes forma ver vos tu tus te mi mis nos yo'.split(' '));
const EN_W = new Set('the is are was were you i to of and a an in on it have has do does did what this that these those my your he she we they be been will would can could should with for at from not don\'t i\'m it\'s how why where when'.split(' '));
function cleanSpeech(t) {
 return String(t).replace(/```[\s\S]*?```/g, ' ').replace(/[`#>_~|]/g, ' ').replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
  .replace(/[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{2B00}-\u{2BFF}\u{FE0F}\u{200D}]/gu, ' ').replace(/^\s*[-•*]\s+/gm, '').replace(/[ \t]+/g, ' ').trim();
}
function langOf(s) {
 if (/[áéíóúñ¿¡]/i.test(s)) return 'es';
 const ws = s.toLowerCase().match(/[a-z']+/g) || []; let es = 0, en = 0;
 ws.forEach(w => { if (ES_W.has(w)) es++; if (EN_W.has(w)) en++; });
 return es > en ? 'es' : en > es ? 'en' : null;
}
function segments(raw) { // [{t, lang}]
 const parts = cleanSpeech(raw).split(/(\*\*[^*]+\*\*|"[^"]+"|“[^”]+”|«[^»]+»|\n+|[.!?:;]\s+|\(|\)|\s[-–—]\s)/).filter(x => x && x.trim());
 const out = [];
 parts.forEach(p => {
  const quoted = /^(\*\*|"|“|«)/.test(p);
  const t = p.replace(/\*+/g, '').replace(/^["“«]|["”»]$/g, '').trim();
  if (!t || /^[.!?:;()\-–—]+$/.test(t)) { if (out.length && /[.!?:;]/.test(t)) out[out.length - 1].t += t[0]; return; }
  const lang = langOf(t) || (quoted ? 'en' : null);
  const last = out[out.length - 1];
  if (last && (lang === null || lang === last.lang)) last.t += ' ' + t; else out.push({ t, lang: lang || 'en' });
 });
 return out.filter(s => /[a-z0-9áéíóúñ]/i.test(s.t));
}
const onlineUrlL = (part, lang) => 'https://translate.google.com/translate_tts?ie=UTF-8&client=tw-ob&tl=' + (lang === 'es' ? 'es-419' : S.set.accent === 'UK' ? 'en-GB' : 'en-US') + '&q=' + encodeURIComponent(part);
function say(text, slow) {
 text = String(text || '').trim(); if (!text) return;
 const rate = (slow ? 0.72 : 1) * (S.set.rate || 1);
 const k = audKey(text);
 if (window.STANDALONE && S.set.voice !== 'device' && S.set.accent !== 'UK' && AUD.has(k)) {
  return playQueue([(window.AUD_BASE || 'audio/') + k + '.mp3'], rate, () => playQueue(chunks(text).map(t => onlineUrlL(t, 'en')), rate, () => deviceSay(text, rate)));
 }
 const segs = segments(text); if (!segs.length) return;
 const mixed = segs.some(s => s.lang === 'es');
 const devFallback = () => { if (!deviceSay(segs, rate)) audioFail('No se pudo reproducir el audio. Revisá el volumen y que tengas internet.'); };
 if (!window.STANDALONE || S.set.voice === 'device') { if (!deviceSay(mixed ? segs : segs.map(s => s.t).join(' '), rate)) audioFail('Este navegador no tiene voz en inglés. Probá con Chrome o Safari.'); return; }
 const urls = []; segs.forEach(s => chunks(s.t).forEach(c => urls.push(onlineUrlL(c, s.lang))));
 playQueue(urls, rate, devFallback);
}
window.__aud = { say, player, AUD, audKey, unlocked: () => unlocked };
let AC = null;
function sfx(ok) {
 if (!S.set.sfx) return;
 try {
  AC = AC || new (window.AudioContext || window.webkitAudioContext)();
  const notes = ok ? [660, 880] : [220, 180];
  notes.forEach((f, i) => { const o = AC.createOscillator(), g = AC.createGain(); o.type = ok ? 'sine' : 'square'; o.frequency.value = f; g.gain.setValueAtTime(.0001, AC.currentTime + i * .09); g.gain.exponentialRampToValueAtTime(ok ? .18 : .06, AC.currentTime + i * .09 + .02); g.gain.exponentialRampToValueAtTime(.0001, AC.currentTime + i * .09 + .16); o.connect(g).connect(AC.destination); o.start(AC.currentTime + i * .09); o.stop(AC.currentTime + i * .09 + .18); });
 } catch (e) {}
}
/* dictado */
let LST = null;
function startListen(h) { // llamar directo desde el click
 if (!DICT) return false;
 LST = h;
 try { DICT.start().catch(e => { LST = null; h.fail && h.fail(e && e.code); }); } catch (e) { LST = null; return false; }
 return true;
}
function stopListen() { if (DICT) try { DICT.stop().catch(() => {}); } catch (e) {} }

/* ============ progreso ============ */
const today = () => dk();
const GRACE = 5; // días seguidos sin practicar que hacen perder la racha
const act = d => S.days[dk(d)] > 0;
function missedDays() { const d = new Date(); if (act(d)) return 0; let m = 0; d.setDate(d.getDate() - 1); while (!act(d) && m < 400) { m++; d.setDate(d.getDate() - 1); } return m; }
function streak() { // cuenta los días practicados; solo se corta si pasan 5 días seguidos sin practicar
 const d = new Date(); let n = 0, gap = 0, k = 0;
 if (act(d)) n = 1;
 d.setDate(d.getDate() - 1);
 while (gap < GRACE && k++ < 3650) { if (act(d)) { n++; gap = 0; } else gap++; d.setDate(d.getDate() - 1); }
 return n;
}
const fireTxt = n => '🔥 ' + n + (n === 1 ? ' día' : ' días');
function streakNote() { const n = streak(), m = missedDays(); if (!n || act(new Date())) return ''; const left = GRACE - m; return left <= 1 ? '¡Practicá hoy o perdés tu racha!' : 'Te quedan ' + left + ' días para no perder tu racha'; }
function addXP(n) {
 if (!n) return;
 S.xp += n; S.days[today()] = (S.days[today()] || 0) + n;
 S.best = Math.max(S.best, streak());
 if (S.days[today()] >= S.goal && S.goalDay !== today()) { S.goalDay = today(); setTimeout(() => toast('¡Meta diaria cumplida! Racha: ' + fireTxt(streak())), 600); }
 save(); top();
 if (window.onPractice) try { window.onPractice(today(), streak()); } catch (e) {}
}
const isDone = u => !!(S.done[u.id] || S.skip[u.lv.id]);
const isOpen = u => u.n === 0 || isDone(u) || isDone(UNITS[u.n - 1]);
const curUnit = () => UNITS.find(u => !isDone(u)) || UNITS[UNITS.length - 1];
const lvPct = lv => Math.round(lv.units.filter(isDone).length / lv.units.length * 100);
const doneCount = () => UNITS.filter(isDone).length;
const INT = [1, 2, 4, 8, 16, 32, 64, 120];
function learnWords(ws, box = 0) { const t = dayNum(); ws.forEach(w => { if (!S.srs[w.en]) S.srs[w.en] = [box, t + INT[box] + (box ? Math.floor(Math.random() * 25) : 0)]; }); }
const dueWords = () => { const t = dayNum(); return Object.entries(S.srs).filter(([w, v]) => v[1] <= t && VOC[w]).map(([w]) => VOC[w]); };
const learnedCount = () => Object.keys(S.srs).length;
function curLevelName() { const u = curUnit(); return u.lv.id + ' (' + u.lv.name + ')'; }

/* ============ UI base ============ */
function toast(t) { const d = document.createElement('div'); d.textContent = t; $('#toast').appendChild(d); setTimeout(() => d.remove(), 3200); }
const layers = [];
function openLayer(cls = '', c) {
 const el = document.createElement('div'); el.className = 'layer ' + cls; if (c) el.style.setProperty('--c', c);
 el.innerHTML = '<div class="panel" role="dialog" aria-modal="true"></div>';
 document.body.appendChild(el); layers.push(el); document.body.style.overflow = 'hidden';
 el.addEventListener('click', e => { if (e.target === el && !el.classList.contains('run')) closeLayer(el); });
 return el.firstChild;
}
function closeLayer(el) { const i = layers.indexOf(el); if (i >= 0) layers.splice(i, 1); el.remove(); if (!layers.length) document.body.style.overflow = ''; if (el._onclose) el._onclose(); }
const topLayer = () => layers[layers.length - 1];
document.addEventListener('keydown', e => { if (e.key === 'Escape' && layers.length) { const t = topLayer(); if (t.classList.contains('run')) { const b = $('.closeRun', t); b && b.click(); } else closeLayer(t); } });

function top() {
 const st = streak(), td = S.days[today()] || 0, p = Math.min(100, Math.round(td / S.goal * 100));
 $('#tStreak').textContent = fireTxt(st);
 $('#tXp').innerHTML = ic('bolt', 20) + S.xp;
 $('#tGoal').innerHTML = `<div class="ring" style="--p:${p}"></div><span>${Math.min(td, S.goal)}/${S.goal} XP hoy</span>`;
}
const NAV = { learn: 'Aprender', review: 'Repaso', tutor: 'Tutor IA', dict: 'Diccionario', profile: 'Perfil' };
$$('#nav a').forEach(a => { a.innerHTML = ic(a.dataset.v) + '<span>' + NAV[a.dataset.v] + '</span>'; });
let view = 'learn';
function route() { layers.slice().forEach(closeLayer); const h = location.hash.slice(1); view = NAV[h] ? h : 'learn'; render(); window.scrollTo(0, 0); }
window.addEventListener('hashchange', route);
function render() {
 $$('#nav a').forEach(a => a.classList.toggle('on', a.dataset.v === view));
 top();
 const m = $('#main');
 ({ learn: vLearn, review: vReview, tutor: vTutor, dict: vDict, profile: vProfile })[view](m);
}

/* ============ vista: aprender ============ */
const XS = [0, 70, 110, 70, 0, -70, -110, -70];
function vLearn(m) {
 const u = curUnit(), all = doneCount(), due = dueWords().length;
 let h = `<section class="hero"><div class="pad"><div>
  <h1>Del cero al inglés avanzado, un paso por día.</h1>
  <p>50 unidades de A1 a C2 con gramática explicada en español, vocabulario con audio, lecturas, práctica de pronunciación y un tutor con IA para tus dudas.</p>
  <div class="heroStats"><span class="chip">${fireTxt(streak())} de racha</span>${streakNote() ? `<span class="chip" style="background:var(--acc);color:var(--accInk)">${streakNote()}</span>` : ''}<span class="chip">${ic('star', 18)} ${all}/50 unidades</span><span class="chip">${ic('review', 18)} ${learnedCount()} palabras</span></div>
 </div><div class="cont">
  ${all === 50 ? '<div class="lbl" style="color:#0ca678">¡Curso completo! Repasá cuando quieras</div>' : ''}<div class="lbl">${esc(u.lv.id)} · Unidad ${u.ui + 1} de ${u.lv.units.length}</div>
  <h2>${esc(u.t)}</h2><div class="mut" style="color:#5b5f78">${esc(u.g)}</div>
  <div class="bar" style="margin-top:14px"><i style="width:${all / 50 * 100}%"></i></div>
  <div class="row"><button class="btn acc" id="goCur">${ic('play', 18)} ${isDone(u) ? 'Repasar' : 'Continuar'}</button>${due ? `<a class="btn ghost" href="#review" style="text-decoration:none">Repasar ${due} palabras</a>` : ''}</div>
 </div></div></section>`;
 L.forEach(lv => {
  const pct = lvPct(lv);
  h += `<section class="lvl" style="background:${lv.color};--c:${lv.color}" id="lv-${lv.id}"><div class="pad">
   <div class="lvhead"><div><h2><span class="code">${lv.id}</span>${esc(lv.name)}</h2><p>${esc(lv.desc)}</p></div>
   <div class="lvmeta"><div class="small" style="font-weight:600">${pct}% completado</div><div class="bar"><i style="width:${pct}%"></i></div>
   ${pct < 100 ? `<button class="btn sm" data-exam="${lv.id}">Examen para saltar el nivel</button>` : `<span class="small" style="font-weight:700">Nivel completo</span>`}</div></div>
   <div class="path">${lv.units.map((x, i) => {
    const d = isDone(x), o = isOpen(x), c = !d && o && x === u;
    return `<div class="node ${d ? 'done' : ''} ${!o ? 'lock' : ''} ${c ? 'cur' : ''}" style="--x:${XS[i % 8]}px">
     ${c ? '<span class="tag">EMPEZAR</span>' : ''}
     <button class="dot" data-u="${x.n}" aria-label="Unidad ${i + 1}: ${esc(x.t)}">${d ? ic('check', 34) : !o ? ic('lock', 28) : i + 1}</button>
     <div class="nt">${esc(x.t)}</div></div>`;
   }).join('')}</div></div></section>`;
 });
 m.innerHTML = h;
 $('#goCur').onclick = () => openUnit(u);
 $$('[data-u]', m).forEach(b => b.onclick = () => { const x = UNITS[+b.dataset.u]; if (!isOpen(x)) { toast('Completá la unidad anterior o rendí el examen del nivel para desbloquearla.'); return; } openUnit(x); });
 $$('[data-exam]', m).forEach(b => b.onclick = () => levelExam(L.find(l => l.id === b.dataset.exam)));
 if (!S.onb) onboarding();
}

/* ============ unidad ============ */
function openUnit(u, tab = 'learn') {
 const p = openLayer('', u.c), el = p.parentNode;
 const tabs = { learn: 'Aprender', practice: 'Practicar', read: 'Leer y escuchar', ai: 'Más práctica (IA)' };
 p.innerHTML = `<div class="ubanner"><div class="top"><button class="ico" id="uClose" aria-label="Cerrar">${ic('back')}</button><span style="font-weight:700">${u.lv.id} · Unidad ${u.ui + 1}</span>${isDone(u) ? `<span class="chip" style="background:var(--acc);color:var(--accInk);margin-left:auto">${ic('check', 16)} Completada</span>` : ''}</div>
  <h2>${esc(u.t)}</h2><p>${esc(u.g)}</p></div>
  <div class="tabs">${Object.entries(tabs).map(([k, v]) => `<button data-t="${k}">${v}</button>`).join('')}</div>
  <div class="pbody" id="uBody"></div>`;
 $('#uClose', p).onclick = () => closeLayer(el);
 el._onclose = () => { if (view === 'learn') render(); };
 const show = t => {
  $$('.tabs button', p).forEach(b => b.classList.toggle('on', b.dataset.t === t));
  const b = $('#uBody', p); b.scrollTop = 0;
  ({ learn: uLearn, practice: uPractice, read: uRead, ai: uAI })[t](u, b, show, el);
 };
 $$('.tabs button', p).forEach(b => b.onclick = () => show(b.dataset.t));
 show(tab);
}
function spk(t) { return `<button class="ico" data-say="${esc(t)}" aria-label="Escuchar">${ic('speaker', 20)}</button>`; }
document.addEventListener('click', e => { const b = e.target.closest('[data-say]'); if (b) { e.stopPropagation(); say(b.dataset.say, b.dataset.slow === '1'); } });
function uLearn(u, b, show) {
 b.innerHTML = `<div class="theory"><h3 class="sec" style="margin-top:4px">${esc(u.g)}</h3>${u.e}</div>
 <div class="box"><h4>Pronunciación</h4><div>${u.p}</div></div>
 <h3 class="sec">Vocabulario (${u.vocab.length})</h3>
 <div class="vgrid">${u.vocab.map(w => `<div class="vrow">${spk(w.en)}<div><b>${esc(w.en)}</b><span>${esc(w.es)}</span></div></div>`).join('')}</div>
 <h3 class="sec">Frases modelo</h3>
 ${u.sent.map(s => `<div class="srow">${spk(s.en)}<div><b>${esc(s.en)}</b><div class="mut">${esc(s.es)}</div></div></div>`).join('')}
 <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:24px"><button class="btn acc" id="toP">${ic('play', 18)} Practicar esta unidad</button><button class="btn ghost" id="askT">Tengo una duda</button></div>`;
 $('#toP', b).onclick = () => show('practice');
 $('#askT', b).onclick = () => askTutor('Tengo una duda sobre "' + u.g + '" (' + u.lv.id + '): ');
}
function uPractice(u, b) {
 const best = S.done[u.id];
 b.innerHTML = `<div class="box" style="text-align:center;padding:28px 18px">
  <div class="trophy">${ic('trophy', 56)}</div>
  <h3 style="font-size:24px">Lección: ${esc(u.t)}</h3>
  <p class="mut">13 ejercicios mezclados: vocabulario, gramática, armar frases, escucha${DICT ? ' y pronunciación' : ''}. Aprobás con 70 % y se desbloquea la siguiente unidad.</p>
  ${best ? `<p><b>Tu mejor resultado: ${best.s} %</b></p>` : ''}
  <button class="btn acc" id="go">${ic('play', 18)} ${best ? 'Repetir lección' : 'Empezar lección'}</button></div>
  <div class="cards">
   <button class="box" id="gV" style="text-align:left;margin:0"><h4>Solo vocabulario</h4><span class="mut small">10 preguntas rápidas con las palabras de la unidad</span></button>
   <button class="box" id="gG" style="text-align:left;margin:0"><h4>Solo gramática</h4><span class="mut small">Todas las oraciones de ${esc(u.g)}</span></button>
   <button class="box" id="gL" style="text-align:left;margin:0"><h4>Escucha y escritura</h4><span class="mut small">Escuchá frases y escribilas</span></button>
  </div>`;
 $('#go', b).onclick = () => runSession({ items: lessonItems(u), title: u.t, c: u.c, kind: 'lesson', unit: u });
 $('#gV', b).onclick = () => runSession({ items: shuffle(u.vocab).slice(0, 10).map((w, i) => i % 3 === 0 ? itVEsEn(w, u.vocab) : i % 3 === 1 ? itVEnEs(w, u.vocab) : itVListen(w, u.vocab)), title: 'Vocabulario', c: u.c, kind: 'drill' });
 $('#gG', b).onclick = () => runSession({ items: shuffle(u.gram).map(itGram), title: 'Gramática', c: u.c, kind: 'drill' });
 $('#gL', b).onclick = () => runSession({ items: shuffle(u.sent).map(itType), title: 'Escucha', c: u.c, kind: 'drill' });
}
function wordsHTML(t) { return t.split(/(\s+)/).map(w => /\s/.test(w) ? w : `<span class="w">${esc(w)}</span>`).join(''); }
function uRead(u, b) {
 b.innerHTML = `<p class="mut">Tocá cualquier palabra para ver su traducción. Escuchá el texto y después respondé.</p>
 <div style="display:flex;gap:10px;flex-wrap:wrap;margin-bottom:14px"><button class="btn sm" data-say="${esc(u.rd.t)}">${ic('speaker', 18)} Escuchar</button><button class="btn sm ghost" data-say="${esc(u.rd.t)}" data-slow="1">Escuchar lento</button></div>
 <div class="reading">${wordsHTML(u.rd.t)}</div>
 <h3 class="sec">Comprensión</h3>
 ${u.rd.q.map((q, i) => `<div class="rq" data-q="${i}"><p>${i + 1}. ${esc(q.q)}</p><div class="opts">${shuffle(q.o).map(o => `<button class="opt" data-o="${esc(o)}">${esc(o)}</button>`).join('')}</div></div>`).join('')}
 <div id="rdRes"></div>`;
 let right = 0, answered = 0;
 $$('.rq', b).forEach(r => {
  const q = u.rd.q[+r.dataset.q];
  $$('.opt', r).forEach(o => o.onclick = () => {
   if (r.dataset.done) return; r.dataset.done = 1; answered++;
   const ok = o.dataset.o === q.a; if (ok) right++; sfx(ok);
   o.classList.add(ok ? 'good' : 'wrong'); if (!ok) $$('.opt', r).find(x => x.dataset.o === q.a).classList.add('good');
   if (answered === u.rd.q.length) {
    const first = !S.read[u.id]; S.read[u.id] = right;
    if (first) addXP(5 * right + 5); else save();
    $('#rdRes', b).innerHTML = `<div class="box"><b>${right}/${u.rd.q.length} correctas.</b> ${first ? '+' + (5 * right + 5) + ' XP' : ''}</div>`;
   }
  });
 });
 bindWordPop(b);
}
function bindWordPop(root) {
 root.addEventListener('click', e => {
  const w = e.target.closest('.w'); if (!w) return;
  const r = lookup(w.textContent); if (!r) return;
  $$('.pop').forEach(p => p.remove());
  const p = document.createElement('div'); p.className = 'pop';
  p.innerHTML = `<button class="ico" aria-label="Escuchar">${ic('speaker', 18)}</button><div><b></b><div></div></div>`;
  $('b', p).textContent = r.w; $('div div', p).textContent = r.es || 'Sin traducción guardada: preguntale al tutor.';
  $('button', p).onclick = ev => { ev.stopPropagation(); say(r.w); };
  document.body.appendChild(p);
  const bb = w.getBoundingClientRect(); p.style.left = Math.max(8, Math.min(innerWidth - p.offsetWidth - 8, bb.left)) + 'px'; p.style.top = (bb.bottom + 8 + p.offsetHeight > innerHeight ? bb.top - p.offsetHeight - 8 : bb.bottom + 8) + 'px';
  say(r.w);
  setTimeout(() => document.addEventListener('click', function f(ev) { if (!p.contains(ev.target)) { p.remove(); document.removeEventListener('click', f); } }), 0);
 });
}
function uAI(u, b) {
 if (!SAMPLE) { b.innerHTML = `<div class="empty"><h3>Activá el tutor IA</h3><p>Para generar ejercicios nuevos ilimitados, activá el tutor IA (es gratis) desde la sección Tutor IA.</p><a class="btn" href="#tutor" style="text-decoration:none">Ir a Tutor IA</a></div>`; return; }
 b.innerHTML = `<div class="box"><h4>Ejercicios nuevos e ilimitados</h4><p class="mut">La IA crea ejercicios distintos cada vez sobre <b>${esc(u.g)}</b> y el vocabulario de esta unidad, a tu nivel.</p><button class="btn acc" id="gen">${ic('spark', 18)} Generar 8 ejercicios</button></div>
 <div class="box"><h4>Escribí y recibí corrección</h4><p class="mut">Escribí 2 o 3 oraciones en inglés usando ${esc(u.g)}. El tutor te las corrige y explica.</p><textarea class="inp" id="wr" rows="4" placeholder="Escribí acá en inglés..."></textarea><div style="margin-top:10px"><button class="btn" id="cor">Corregir</button></div><div id="corOut"></div></div>`;
 $('#gen', b).onclick = async () => {
  const btn = $('#gen', b); btn.disabled = true; btn.innerHTML = 'Generando…';
  try {
   const items = await aiExercises(u);
   btn.disabled = false; btn.innerHTML = ic('spark', 18) + ' Generar 8 ejercicios';
   runSession({ items, title: 'Práctica IA', c: u.c, kind: 'ai' });
  } catch (e) { btn.disabled = false; btn.innerHTML = ic('spark', 18) + ' Reintentar'; toast(aiErr(e)); }
 };
 $('#cor', b).onclick = async () => {
  const t = $('#wr', b).value.trim(); if (!t) return;
  const out = $('#corOut', b); out.innerHTML = '<div class="spin"></div>';
  try {
   const r = await SAMPLE(`Sos un profesor de inglés para hispanohablantes argentinos (usá voseo). El alumno (nivel ${u.lv.id}) practica "${u.g}". Corregí su texto. Formato: primero "**Versión corregida:**" con el texto corregido en inglés; después "**Errores:**" con una lista corta en español explicando cada error (si no hay errores, felicitalo); por último un consejo breve. Texto del alumno:\n"""${t}"""`, { cache: false });
   out.innerHTML = `<div class="msg ai" style="max-width:100%;margin-top:12px">${md(r.text)}</div>`;
   addXP(5);
  } catch (e) { out.innerHTML = ''; toast(aiErr(e)); }
 };
}
const aiErr = e => e && e.msg ? e.msg : e && e.code === 'rate_limited' ? 'Muchas consultas seguidas. Esperá un minuto.' : e && e.code === 'not_granted' ? 'No se otorgó permiso para usar la IA.' : 'No se pudo conectar con la IA. Probá de nuevo.';
async function aiJSON(prompt) {
 if (typeof SAMPLE.json === 'function') return await SAMPLE.json(prompt, { cache: false });
 const r = await SAMPLE(prompt, { cache: false }); const m = r.text.match(/[\[{][\s\S]*[\]}]/); return JSON.parse(m[0]);
}
async function aiExercises(u) {
 const words = u.vocab.map(w => w.en).join(', ');
 const data = await aiJSON(`Generá 8 ejercicios NUEVOS de opción múltiple para un alumno hispanohablante de inglés nivel ${u.lv.id}. Tema gramatical: "${u.g}". Vocabulario sugerido: ${words}. Mezclá: completar huecos (usá ___ en la oración), elegir la traducción correcta y detectar la oración correcta. Cada ejercicio con exactamente 3 opciones y una sola correcta, sin ambigüedad. Devolvé SOLO un array JSON: [{"q":"enunciado (en inglés, o en español si es traducción)","hint":"pista breve en español o cadena vacía","options":["...","...","..."],"answer":0,"explain":"explicación de 1 frase en español"}]`);
 const arr = Array.isArray(data) ? data : (data.items || data.exercises || []);
 const items = arr.filter(x => x && x.q && Array.isArray(x.options) && x.options.length >= 2 && x.options[x.answer] != null).slice(0, 8).map(x => {
  const a = String(x.options[x.answer]);
  return { kind: 'mc', prompt: 'Elegí la opción correcta', big: String(x.q), hint: x.hint ? String(x.hint) : '', a, opts: shuffle(x.options.map(String)), explain: x.explain ? String(x.explain) : '', sayAfter: String(x.q).includes('___') ? String(x.q).replace('___', a) : '' };
 });
 if (!items.length) throw new Error('vacío');
 return items;
}

/* ============ generadores de ejercicios ============ */
const others = (w, pool, n, f) => pick(uniq(pool.filter(x => x !== w && x[f] !== w[f]).map(x => x[f])), n);
const itVEnEs = (w, pool) => ({ kind: 'mc', prompt: '¿Qué significa?', big: w.en, sayBig: w.en, auto: 1, a: w.es, opts: shuffle([w.es, ...others(w, pool, 3, 'es')]) });
const itVEsEn = (w, pool) => ({ kind: 'mc', prompt: '¿Cómo se dice en inglés?', big: w.es, a: w.en, opts: shuffle([w.en, ...others(w, pool, 3, 'en')]), sayAfter: w.en });
const itVListen = (w, pool) => ({ kind: 'mc', prompt: 'Escuchá y elegí lo que oíste', listen: w.en, a: w.en, opts: shuffle([w.en, ...others(w, pool, 3, 'en')]) });
const cleanQ = q => q.replace(/\s*\([^)]*[áéíóúñ][^)]*\)\s*$/i, '').replace(/\s*\((de ella|de él|tuyo|cerca|lejos|debajo|asistir|sensato|librería|éxito|al final|actualmente|entendí mal|kind|wide|use|legal, en negativo|possible, en negativo)\)\s*$/i, '');
const itGram = g => ({ kind: 'mc', prompt: g.q.includes('___') ? 'Completá la oración' : 'Elegí la opción correcta', big: g.q, a: g.a, opts: shuffle(g.o), sayAfter: g.q.includes('___') && !/means|Formal|Informal|→/.test(g.q) ? cleanQ(g.q).replace('___', g.a.replace(/^'/, '')) : '', gram: 1 });
const tok = s => s.split(/\s+/).filter(Boolean);
function itTiles(s, u) {
 const ans = tok(s.en);
 const low = new Set(ans.map(w => w.toLowerCase().replace(/[^a-z']/g, '')));
 const pool = uniq(UNITS.filter(x => x.lv === u.lv).flatMap(x => x.sent).flatMap(x => tok(x.en))).filter(w => !low.has(w.toLowerCase().replace(/[^a-z']/g, '')));
 return { kind: 'tiles', prompt: 'Traducí al inglés', big: s.es, a: s.en, bank: shuffle([...ans, ...pick(pool, 3)]) };
}
const itType = s => ({ kind: 'type', prompt: 'Escuchá y escribí la frase en inglés', a: s.en, es: s.es });
const itSpeak = s => ({ kind: 'speak', prompt: 'Leé la frase en voz alta', a: s.en, es: s.es });
function lessonItems(u) {
 const V = shuffle(u.vocab), G = shuffle(u.gram), Sx = shuffle(u.sent), P = u.vocab;
 return [itVEnEs(V[0], P), itGram(G[0]), itVEsEn(V[1], P), itTiles(Sx[0], u), itGram(G[1]), itVListen(V[2], P), itVEnEs(V[3], P), itGram(G[2]), itType(Sx[1]), itVEsEn(V[4], P), itGram(G[3]), itTiles(Sx[2], u), DICT ? itSpeak(Sx[3]) : itTiles(Sx[3], u)];
}

/* ============ comparación de respuestas ============ */
const CONTR = {"i'm":"i am","you're":"you are","he's":"he is","she's":"she is","it's":"it is","we're":"we are","they're":"they are","isn't":"is not","aren't":"are not","wasn't":"was not","weren't":"were not","don't":"do not","doesn't":"does not","didn't":"did not","can't":"cannot","won't":"will not","i'll":"i will","you'll":"you will","he'll":"he will","she'll":"she will","we'll":"we will","they'll":"they will","it'll":"it will","i've":"i have","you've":"you have","we've":"we have","they've":"they have","haven't":"have not","hasn't":"has not","hadn't":"had not","i'd":"i would","you'd":"you would","he'd":"he would","she'd":"she would","we'd":"we would","they'd":"they would","let's":"let us","what's":"what is","that's":"that is","there's":"there is","where's":"where is","who's":"who is","shouldn't":"should not","wouldn't":"would not","couldn't":"could not","mustn't":"must not","gonna":"going to","wanna":"want to","ok":"okay"};
const norm = s => s.toLowerCase().replace(/[’‘`]/g, "'").replace(/can not/g, 'cannot').split(/\s+/).map(w => w.replace(/^[^a-z0-9']+|[^a-z0-9']+$/g, '')).map(w => CONTR[w] || w).join(' ').replace(/[^a-z0-9 ]/g, '').replace(/\s+/g, ' ').trim();
function lev(a, b) { const m = a.length, n = b.length; let p = Array.from({ length: n + 1 }, (_, j) => j); for (let i = 1; i <= m; i++) { const c = [i]; for (let j = 1; j <= n; j++) c[j] = Math.min(p[j] + 1, c[j - 1] + 1, p[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); p = c; } return p[n]; }
function lcsRatio(a, b) { const x = a.split(' '), y = b.split(' '); const d = Array.from({ length: x.length + 1 }, () => new Array(y.length + 1).fill(0)); for (let i = 1; i <= x.length; i++) for (let j = 1; j <= y.length; j++) d[i][j] = x[i - 1] === y[j - 1] ? d[i - 1][j - 1] + 1 : Math.max(d[i - 1][j], d[i][j - 1]); return d[x.length][y.length] / x.length; }

/* ============ motor de lecciones ============ */
function runSession({ items, title, c, kind, unit, onEnd, onAnswer }) {
 const p = openLayer('run', c || 'var(--brand)'), el = p.parentNode;
 const q = items.map(x => Object.assign({}, x)); const total = q.length;
 let i = 0, okFirst = 0, xp = 0, combo = 0, maxCombo = 0, doneN = 0, val = null, state = 'ask', retryOk = 0;
 const requeue = kind === 'lesson' || kind === 'drill' || kind === 'ai';
 p.innerHTML = `<div class="phead"><button class="ico closeRun" aria-label="Salir">${ic('x')}</button><div class="prog"><i style="width:0"></i></div><span class="chip" id="cmb" style="visibility:hidden"></span></div><div class="pbody"><div class="qwrap" id="qa"></div></div><div class="foot" id="ft"><div class="in"></div></div>`;
 let quitArmed = false;
 $('.closeRun', p).onclick = () => {
  if (state === 'end' || doneN === 0 || quitArmed) { stopListen(); closeLayer(el); return; }
  quitArmed = true; toast('Tocá la X otra vez para salir. Vas a perder el progreso de esta lección.'); setTimeout(() => quitArmed = false, 3000);
 };
 const qa = $('#qa', p), ft = $('#ft', p);
 const setProg = () => { $('.prog i', p).style.width = (doneN / total * 100) + '%'; const cb = $('#cmb', p); cb.style.visibility = combo >= 3 ? 'visible' : 'hidden'; cb.innerHTML = ic('fire', 16) + ' ' + combo + ' seguidas'; };
 function foot(html, cls = '') { ft.className = 'foot ' + cls; ft.firstChild.innerHTML = html; }
 function askFoot() {
  const it = q[i];
  foot(`${it.kind === 'speak' || it.kind === 'type' ? '<button class="btn ghost" id="skip">No puedo ahora</button>' : ''}<div style="flex:1"></div><button class="btn acc" id="chk" ${val == null || val === '' ? 'disabled' : ''}>Comprobar</button>`);
  $('#chk', ft).onclick = check;
  const sk = $('#skip', ft); if (sk) sk.onclick = () => { stopListen(); q.splice(i, 1); i--; next(true); };
 }
 const setVal = v => { val = v; const b = $('#chk', ft); if (b) b.disabled = v == null || v === ''; };
 function show() {
  const it = q[i]; val = null; state = 'ask'; setProg();
  let h = `<div class="kick">${esc(it.prompt)}</div>`;
  if (it.kind === 'mc') {
   if (it.listen) h += `<div class="playrow"><button class="bigplay" data-say="${esc(it.listen)}" aria-label="Escuchar">${ic('speaker', 54)}</button><button class="slowb" data-say="${esc(it.listen)}" data-slow="1">Lento</button></div>`;
   else h += `<div class="big">${it.sayBig ? spk(it.sayBig) : ''}<span>${esc(it.big).replace('___', '<span class="gap">&nbsp;</span>')}</span></div>`;
   if (it.hint) h += `<div class="hint">${esc(it.hint)}</div>`;
   h += `<div class="opts">${it.opts.map((o, k) => `<button class="opt" data-k="${k}"><span class="k">${k + 1}</span><span>${esc(o)}</span></button>`).join('')}</div>`;
  } else if (it.kind === 'tiles') {
   h += `<div class="big" style="font-size:24px">${esc(it.big)}</div><div class="ans" id="ans"></div><div class="bank">${it.bank.map((w, k) => `<button class="tile" data-k="${k}">${esc(w)}</button>`).join('')}</div>`;
  } else if (it.kind === 'type') {
   h += `<div class="playrow"><button class="bigplay" data-say="${esc(it.a)}" aria-label="Escuchar">${ic('speaker', 54)}</button><button class="slowb" data-say="${esc(it.a)}" data-slow="1">Lento</button></div><textarea class="inp" id="tin" rows="2" placeholder="Escribí en inglés lo que escuchás" autocomplete="off" autocapitalize="off" spellcheck="false"></textarea>`;
  } else if (it.kind === 'speak') {
   h += `<div class="big">${spk(it.a)}<span>${esc(it.a)}</span></div><div class="hint">${esc(it.es)}</div><button class="mic" id="mic" aria-label="Hablar">${ic('mic', 48)}</button><div class="heard" id="heard">Tocá el micrófono y leé la frase</div>`;
  }
  qa.innerHTML = h; askFoot();
  if (it.kind === 'mc') {
   $$('.opt', qa).forEach(b => b.onclick = () => { if (state !== 'ask') return; $$('.opt', qa).forEach(x => x.classList.remove('sel')); b.classList.add('sel'); setVal(it.opts[+b.dataset.k]); if (it.listen) {} });
   if (it.auto && it.sayBig) setTimeout(() => say(it.sayBig), 250);
   if (it.listen) setTimeout(() => say(it.listen), 250);
  } else if (it.kind === 'tiles') {
   const ans = $('#ans', qa), picked = [];
   const upd = () => { ans.innerHTML = picked.map((k, j) => `<button class="tile" data-j="${j}">${esc(it.bank[k])}</button>`).join(''); $$('.bank .tile', qa).forEach(t => t.classList.toggle('used', picked.includes(+t.dataset.k))); setVal(picked.length ? picked.map(k => it.bank[k]).join(' ') : null); $$('#ans .tile', qa).forEach(t => t.onclick = () => { if (state !== 'ask') return; picked.splice(+t.dataset.j, 1); upd(); }); };
   $$('.bank .tile', qa).forEach(t => t.onclick = () => { if (state !== 'ask') return; picked.push(+t.dataset.k); upd(); });
  } else if (it.kind === 'type') {
   const t = $('#tin', qa); t.oninput = () => setVal(t.value.trim()); setTimeout(() => { say(it.a); }, 300);
   t.onkeydown = e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); if (val) check(); } };
  } else if (it.kind === 'speak') {
   const mic = $('#mic', qa), heard = $('#heard', qa); let on = false, finalT = '';
   mic.onclick = () => {
    if (on) { stopListen(); return; }
    finalT = '';
    const okStart = startListen({
     partial: t => { heard.textContent = (finalT + ' ' + t).trim(); },
     fin: t => { finalT = (finalT + ' ' + t).trim(); heard.textContent = finalT; },
     state: (s, r) => { if (s === 'listening') { on = true; mic.classList.add('on'); heard.textContent = 'Escuchando… hablá ahora'; } else if (s === 'idle') { on = false; mic.classList.remove('on'); LST = null; if (finalT) { setVal(finalT); check(); } else if (r !== 'stopped') heard.textContent = 'No te escuché. Probá otra vez.'; } },
     fail: code => { on = false; mic.classList.remove('on'); heard.textContent = code === 'not_granted' ? 'Sin permiso de micrófono. Tocá "No puedo ahora".' : 'No se pudo usar el micrófono. Probá otra vez.'; }
    });
    if (!okStart) heard.textContent = 'El micrófono no está disponible en este navegador.';
   };
  }
 }
 function check() {
  if (state !== 'ask' || val == null) return;
  const it = q[i]; state = 'fb';
  let ok = false, note = '';
  if (it.kind === 'mc') ok = val === it.a;
  else if (it.kind === 'tiles') ok = norm(val) === norm(it.a);
  else if (it.kind === 'type') { const a = norm(val), b = norm(it.a); ok = a === b; if (!ok && lev(a, b) <= Math.max(1, Math.round(b.length * 0.06))) { ok = true; note = 'Casi perfecto: revisá la ortografía.'; } }
  else if (it.kind === 'speak') { const r = lcsRatio(norm(it.a), norm(val)); ok = r >= 0.7; note = ok ? (r < 1 ? 'Muy bien. Se entendió casi todo.' : '¡Pronunciación clara!') : 'Te entendí: "' + val + '"'; }
  S.ans++; if (ok) S.ok++; if (onAnswer) onAnswer(it, ok);
  if (it.kind === 'mc') $$('.opt', qa).forEach(b => { const o = it.opts[+b.dataset.k]; if (o === it.a) b.classList.add('good'); else if (o === val && !ok) b.classList.add('wrong'); });
  sfx(ok);
  if (ok) { combo++; maxCombo = Math.max(maxCombo, combo); if (!it.retry) { okFirst++; xp += 10; } else { retryOk++; xp += 5; } doneN++; }
  else { combo = 0; if (requeue && !it.retry) { q.push(Object.assign({}, it, { retry: 1, opts: it.opts ? shuffle(it.opts) : it.opts, bank: it.bank ? shuffle(it.bank) : it.bank })); } else doneN++; }
  setProg();
  const sayT = it.sayAfter || (it.kind !== 'mc' ? it.a : it.listen || '');
  const correctTxt = it.kind === 'mc' ? it.a : it.a;
  foot(`<div class="fb"><b>${ok ? ['¡Excelente!', '¡Correcto!', '¡Muy bien!', '¡Perfecto!'][Math.random() * 4 | 0] : 'Respuesta correcta:'}</b>${!ok ? `<div style="font-weight:600">${esc(correctTxt)}</div>` : ''}${note ? `<div class="small">${esc(note)}</div>` : ''}${it.explain && !ok ? `<div class="why">${esc(it.explain)}</div>` : ''}<div class="why" id="why"></div></div>
   ${sayT ? `<button class="ico" data-say="${esc(sayT)}" aria-label="Escuchar">${ic('speaker', 20)}</button>` : ''}
   ${!ok && SAMPLE && !it.explain ? '<button class="btn sm ghost" id="whyB">¿Por qué?</button>' : ''}
   <button class="btn ${ok ? 'ok' : 'bad'}" id="nx">Continuar</button>`, ok ? 'ok' : 'bad');
  if (sayT && ok) setTimeout(() => say(sayT), 150);
  $('#nx', ft).onclick = () => next();
  $('#nx', ft).focus();
  const wb = $('#whyB', ft);
  if (wb) wb.onclick = async () => {
   wb.disabled = true; wb.textContent = 'Pensando…';
   try {
    const r = await SAMPLE(`Sos un profesor de inglés para hispanohablantes argentinos (voseo). Ejercicio: "${it.prompt}: ${it.big || it.listen || ''}". El alumno respondió "${val}" y la respuesta correcta es "${it.a}". Explicá en español, en máximo 3 frases cortas y sin saludar, por qué la correcta es esa y por qué la del alumno no.`, { modelTier: 'quick', cache: false });
    $('#why', ft).innerHTML = md(r.text); wb.remove();
   } catch (e) { wb.disabled = false; wb.textContent = '¿Por qué?'; toast(aiErr(e)); }
  };
 }
 function next(skipped) {
  if (skipped) doneN = Math.min(doneN, total);
  i++;
  if (i >= q.length) return finish();
  show();
 }
 function finish() {
  state = 'end'; $('.prog i', p).style.width = '100%';
  const graded = q.filter(x => !x.retry).length || 1;
  const acc = Math.round(okFirst / graded * 100);
  let bonus = 0, msg = '', passed = false;
  if (kind === 'lesson') {
   passed = acc >= 70;
   const prev = S.done[unit.id];
   if (passed) { bonus = prev ? 5 : 20; S.done[unit.id] = { s: Math.max(acc, prev ? prev.s : 0), at: Date.now() }; learnWords(unit.vocab); msg = prev ? 'Lección repetida. ¡Bien ahí!' : '¡Unidad completada! Sumaste ' + unit.vocab.length + ' palabras a tu repaso.'; }
   else msg = 'Necesitás 70 % para aprobar. ¡Repetila, cada intento suma!';
  }
  if (kind === 'ai') S.aiDone++;
  let totalXP = xp + bonus, head = '';
  if (onEnd) { const r = onEnd({ acc, okFirst, graded, xp: totalXP }) || {}; if (r.msg) msg = r.msg; if (r.head) head = r.head; if (r.xp != null) totalXP = r.xp; }
  addXP(totalXP); $('#cmb', p).style.visibility = 'hidden';
  const nextU = kind === 'lesson' && passed && UNITS[unit.n + 1];
  qa.innerHTML = `<div class="res"><div class="trophy">${ic(acc >= 70 ? 'trophy' : 'star', 60)}</div><h2>${esc(head || (acc >= 90 ? '¡Impecable!' : acc >= 70 ? '¡Muy bien!' : 'Seguí practicando'))}</h2><p class="mut">${esc(msg)}</p>
  <div class="nums"><div><b>${acc}%</b><span class="small mut">precisión</span></div><div><b>+${totalXP}</b><span class="small mut">XP</span></div><div><b>${maxCombo}</b><span class="small mut">mejor racha</span></div></div></div>`;
  foot(`<div style="flex:1"></div>${nextU ? `<button class="btn ghost" id="fin">Volver</button><button class="btn acc" id="nxu">Siguiente unidad</button>` : '<button class="btn acc" id="fin">Continuar</button>'}`);
  $('#fin', ft).onclick = () => { closeLayer(el); refreshUnitLayers(); };
  const nu = $('#nxu', ft); if (nu) nu.onclick = () => { closeLayer(el); layers.slice().forEach(closeLayer); openUnit(nextU); };
  if (acc >= 70) sfx(true);
 }
 el.addEventListener('keydown', e => {
  if (e.target.tagName === 'TEXTAREA' || e.target.tagName === 'INPUT') return;
  const it = q[i];
  if (state === 'ask' && it && it.kind === 'mc' && /^[1-4]$/.test(e.key)) { const b = $$('.opt', qa)[+e.key - 1]; b && b.click(); }
  if (e.key === 'Enter') { e.preventDefault(); if (state === 'ask') check(); else if (state === 'fb') next(); }
 });
 el.tabIndex = -1; el.focus();
 show();
}
function refreshUnitLayers() { // re-render pestañas de la unidad abierta
 const t = topLayer(); if (!t) { render(); return; }
 const on = $('.tabs button.on', t); if (on) on.click();
 render();
}

/* ============ exámenes ============ */
function levelExam(lv) {
 const pool = lv.units.flatMap(u => u.gram), vp = lv.units.flatMap(u => u.vocab);
 const items = [...pick(pool, 10).map(itGram), ...pick(vp, 6).map(w => itVEnEs(w, vp))];
 const p = openLayer('modal'), el = p.parentNode;
 p.innerHTML = `<div class="pbody"><h2 style="font-size:28px">Examen del nivel ${lv.id}</h2><p class="mut">16 preguntas de gramática y vocabulario de ${esc(lv.name)}. Si sacás 80 % o más, se marcan las ${lv.units.length} unidades como completas y sus palabras entran a tu repaso.</p><div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:18px"><button class="btn acc" id="go">Empezar examen</button><button class="btn ghost" id="no">Ahora no</button></div></div>`;
 $('#no', p).onclick = () => closeLayer(el);
 $('#go', p).onclick = () => { closeLayer(el); runSession({ items: shuffle(items), title: 'Examen', c: lv.color, kind: 'exam', onEnd: ({ acc, okFirst }) => {
  if (acc >= 80) { S.skip[lv.id] = 1; lv.units.forEach(u => learnWords(u.vocab, 2)); return { msg: '¡Aprobaste el nivel ' + lv.id + '! Ya podés seguir con el próximo.', xp: 50 + okFirst * 5 }; }
  return { msg: 'Sacaste ' + acc + ' %. Te conviene hacer las unidades de ' + lv.id + ' (o intentarlo de nuevo).', xp: okFirst * 3 };
 } }); };
}
function placement() {
 const items = [];
 L.forEach(lv => pick(lv.units.flatMap(u => u.gram), 4).forEach(g => items.push(Object.assign(itGram(g), { lvl: lv.id, prompt: (g.q.includes('___') ? 'Completá la oración' : 'Elegí la opción correcta') + ' · ' + lv.id }))));
 items.forEach(it => it.opts = [...it.opts, 'No lo sé']);
 const res = {};
 const p0 = openLayer('modal'), el0 = p0.parentNode;
 p0.innerHTML = `<div class="pbody"><h2 style="font-size:28px">Test de nivel</h2><p class="mut">24 preguntas que van de A1 a C2 y se ponen más difíciles. Si no sabés una, elegí "No lo sé": no adivines. Al final te ubicamos en tu nivel.</p><div style="display:flex;gap:10px;margin-top:18px;flex-wrap:wrap"><button class="btn acc" id="go">Empezar test</button><button class="btn ghost" id="no">Cancelar</button></div></div>`;
 $('#no', p0).onclick = () => closeLayer(el0);
 $('#go', p0).onclick = () => {
  closeLayer(el0);
  runSession({ items, title: 'Test de nivel', kind: 'placement',
   onAnswer: (it, ok) => { res[it.lvl] = res[it.lvl] || [0, 0]; res[it.lvl][1]++; if (ok) res[it.lvl][0]++; },
   onEnd: () => {
    let n = 0; for (const lv of L) { const r = res[lv.id] || [0, 4]; if (r[0] >= 3) n++; else break; }
    L.slice(0, n).forEach(lv => { S.skip[lv.id] = 1; lv.units.forEach(u => learnWords(u.vocab, 2)); });
    S.placed = n;
    const nx = L[n];
    return { xp: 20, head: n === 0 ? 'Empezás en A1' : 'Nivel ' + L[n - 1].id + ' superado',
     msg: n === 0 ? 'Te recomendamos arrancar desde A1: vas a avanzar rápido y sin huecos.' : n >= L.length ? '¡Dominás hasta C2! Igual podés repasar cualquier unidad.' : 'Desbloqueamos ' + L.slice(0, n).map(l => l.id).join(', ') + ' y sus palabras entraron a tu repaso. Seguís en ' + nx.id + ' (' + nx.name + ').' };
   } });
 };
}
function onboarding() {
 if ($('.layer.onb')) return;
 const p = openLayer('modal onb'), el = p.parentNode; let goal = 30;
 p.innerHTML = `<div class="pbody"><div class="logo" style="width:64px;height:64px;border-radius:18px">${document.querySelector('.logo').innerHTML}</div>
 <h2 style="font-size:30px;margin-top:14px">¡Bienvenido a Chispa English!</h2>
 <p class="mut">Prendé la chispa 🔥: tu curso completo de inglés, desde decir "hello" hasta debatir en nivel C2. Tu progreso se guarda solo.</p>
 <h3 style="margin-top:18px">¿Cuánto inglés sabés?</h3>
 <div class="choice"><button id="z"><b>Empiezo de cero</b><span class="mut">Arranco por la unidad 1 de A1</span></button><button id="t"><b>Ya sé algo</b><span class="mut">Hago un test de nivel de 5 minutos</span></button></div>
 <h3 style="margin-top:20px">Meta diaria</h3>
 <div class="seg" id="gseg">${[[10, 'Relajada'], [20, 'Normal'], [30, 'Seria'], [50, 'Intensa']].map(([v, n]) => `<button data-g="${v}" class="${v === goal ? 'on' : ''}">${n} · ${v} XP</button>`).join('')}</div>
 <p class="small mut" style="margin-top:8px">Una lección completa da unos 130 XP. Con 10 a 20 minutos por día vas a progresar muchísimo.</p></div>`;
 $$('#gseg button', p).forEach(b => b.onclick = () => { goal = +b.dataset.g; $$('#gseg button', p).forEach(x => x.classList.toggle('on', x === b)); });
 $('#z', p).onclick = () => { S.onb = true; S.goal = goal; save(); closeLayer(el); render(); openUnit(UNITS[0]); };
 $('#t', p).onclick = () => { S.onb = true; S.goal = goal; save(); closeLayer(el); placement(); };
 el.addEventListener('click', e => { if (e.target === el) { S.onb = true; save(); } });
}

/* ============ vista: repaso ============ */
function vReview(m) {
 const due = dueWords(), n = learnedCount();
 const boxes = [0, 0, 0, 0, 0, 0, 0, 0]; Object.values(S.srs).forEach(v => boxes[Math.min(7, v[0])]++);
 const mx = Math.max(1, ...boxes);
 const t = dayNum(), soon = Object.values(S.srs).filter(v => v[1] > t && v[1] <= t + 7).length;
 m.innerHTML = `<section class="band"><div class="pad"><div class="secHead"><div><h1>Repaso espaciado</h1><p style="opacity:.9;max-width:60ch;margin:6px 0 0">Cada palabra vuelve justo antes de que la olvides: al día, a los 2, 4, 8, 16 días… Así queda en tu memoria de largo plazo.</p></div>
 ${due.length ? `<button class="btn acc" id="rv">${ic('play', 18)} Repasar ${Math.min(due.length, 25)} palabras</button>` : ''}</div></div></section>
 <div class="pad">
 ${n ? '' : '<div class="empty"><h3>Todavía no tenés palabras para repasar</h3><p>Completá tu primera lección y sus palabras aparecen acá.</p><a class="btn" href="#learn" style="text-decoration:none">Ir a aprender</a></div>'}
 ${n ? `<div class="cards"><div class="kpi"><b>${due.length}</b><span>para repasar hoy</span></div><div class="kpi"><b>${n}</b><span>palabras aprendidas</span></div><div class="kpi"><b>${soon}</b><span>vuelven esta semana</span></div><div class="kpi"><b>${Object.values(S.srs).filter(v => v[0] >= 4).length}</b><span>dominadas (16+ días)</span></div></div>
 <h3 class="sec">Fuerza de tu memoria</h3><div class="boxes">${boxes.map((b, k) => `<div><span>${b}</span><i style="height:${b / mx * 80}%"></i><span>${INT[k]}d</span></div>`).join('')}</div>
 <p class="small mut">Cada barra es un nivel de memoria: cuantas más palabras a la derecha, mejor.</p>
 <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:18px">${!due.length ? '<div class="box" style="margin:0;flex:1 1 260px"><b>¡Al día!</b> No tenés palabras pendientes. Podés practicar igual:</div>' : ''}<button class="btn ghost" id="free">Práctica libre (15 palabras al azar)</button><button class="btn ghost" id="lis">Práctica de escucha</button></div>` : ''}
 </div>`;
 const rv = $('#rv', m); if (rv) rv.onclick = () => flash(shuffle(due).slice(0, 25));
 const fr = $('#free', m); if (fr) fr.onclick = () => { const ws = pick(Object.keys(S.srs).map(w => VOC[w]).filter(Boolean), 15); runSession({ items: ws.map((w, k) => k % 2 ? itVEsEn(w, ALLV.filter(x => x.u.lv === w.u.lv)) : itVEnEs(w, ALLV.filter(x => x.u.lv === w.u.lv))), title: 'Práctica libre', kind: 'drill' }); };
 const li = $('#lis', m); if (li) li.onclick = () => { const ws = pick(Object.keys(S.srs).map(w => VOC[w]).filter(Boolean), 12); runSession({ items: ws.map(w => itVListen(w, ALLV.filter(x => x.u.lv === w.u.lv))), title: 'Escucha', kind: 'drill' }); };
}
function flash(words) {
 const p = openLayer('run'), el = p.parentNode; const qd = words.slice(); let i = 0, seen = 0, xp = 0;
 p.innerHTML = `<div class="phead"><button class="ico closeRun" aria-label="Salir">${ic('x')}</button><div class="prog"><i style="width:0"></i></div><span class="chip" id="cnt"></span></div><div class="pbody"><div class="flash" id="fl"></div></div>`;
 $('.closeRun', p).onclick = () => { closeLayer(el); if (xp) addXP(xp); render(); };
 const fl = $('#fl', p);
 function card() {
  if (i >= qd.length) { addXP(xp); xp = 0; fl.innerHTML = `<div class="res"><div class="trophy">${ic('trophy', 60)}</div><h2>¡Repaso terminado!</h2><p class="mut">Repasaste ${seen} tarjetas. Las palabras vuelven cuando las necesites.</p><button class="btn acc" id="ok">Listo</button></div>`; $('#ok', fl).onclick = () => { closeLayer(el); render(); }; $('.prog i', p).style.width = '100%'; return; }
  const w = qd[i], dir = Math.random() < .5;
  $('#cnt', p).textContent = (qd.length - i) + ' restantes'; $('.prog i', p).style.width = (i / qd.length * 100) + '%';
  fl.innerHTML = `<div class="fcard"><span class="small mut">${dir ? '¿Qué significa?' : '¿Cómo se dice en inglés?'}</span><div class="fw">${esc(dir ? w.en : w.es)}</div>${dir ? spk(w.en) : ''}<div id="back" style="display:none"><div class="bk">${esc(dir ? w.es : w.en)}</div></div></div>
  <div id="ctl" style="margin-top:18px"><button class="btn wide acc" id="show">Mostrar respuesta</button></div>`;
  if (dir) say(w.en);
  $('#show', fl).onclick = () => {
   $('#back', fl).style.display = 'block'; if (!dir) say(w.en);
   $('#ctl', fl).innerHTML = `<div class="grade"><button class="btn bad" data-g="0">Otra vez</button><button class="btn" data-g="1">Bien</button><button class="btn ok" data-g="2">Fácil</button></div><p class="small mut" style="margin-top:10px">Sé honesto: así el repaso se adapta a vos.</p>`;
   $$('[data-g]', fl).forEach(b => b.onclick = () => {
    const g = +b.dataset.g, r = S.srs[w.en] || [0, 0], t = dayNum();
    if (g === 0) { r[0] = 0; r[1] = t; qd.push(w); }
    else { r[0] = Math.min(7, r[0] + g); r[1] = t + INT[r[0]]; xp += 2; }
    S.srs[w.en] = r; seen++; i++; save(); card();
   });
  };
 }
 el.addEventListener('keydown', e => { if (e.key === ' ' || e.key === 'Enter') { const s = $('#show', fl); if (s) { e.preventDefault(); s.click(); } } if (/^[1-3]$/.test(e.key)) { const b = $$('[data-g]', fl)[+e.key - 1]; b && b.click(); } });
 el.tabIndex = -1; el.focus(); card();
}

/* ============ vista: diccionario ============ */
let dTab = 'words', dQ = '';
function vDict(m) {
 m.innerHTML = `<section class="band"><div class="pad"><div class="secHead"><div><h1>Diccionario y referencia</h1><p style="opacity:.9;margin:6px 0 0">${ALLV.length} palabras y expresiones del curso, toda la gramática y ${IRR.length} verbos irregulares.</p></div></div></div></section>
 <div class="tabs">${[['words', 'Buscar palabras'], ['gram', 'Gramática'], ['irr', 'Verbos irregulares']].map(([k, v]) => `<button data-t="${k}" class="${dTab === k ? 'on' : ''}">${v}</button>`).join('')}</div>
 <div class="pad" id="dB"></div>`;
 $$('.tabs button', m).forEach(b => b.onclick = () => { dTab = b.dataset.t; vDict(m); });
 const B = $('#dB', m);
 if (dTab === 'words') {
  B.innerHTML = `<div class="search">${ic('dict', 20)}<input id="q" placeholder="Buscá en inglés o en español…" value="${esc(dQ)}" autocomplete="off"></div><div id="rl" class="res-list"></div>`;
  const inp = $('#q', B), rl = $('#rl', B);
  const draw = () => {
   dQ = inp.value; const s = dQ.trim().toLowerCase();
   const res = (s ? ALLV.filter(w => w.en.toLowerCase().includes(s) || w.es.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').includes(s.normalize('NFD').replace(/[̀-ͯ]/g, ''))) : ALLV.filter(w => S.srs[w.en])).slice(0, 80);
   rl.innerHTML = res.length ? res.map(w => `<div class="vrow">${spk(w.en)}<div><b>${esc(w.en)}</b><span>${esc(w.es)}</span></div><button class="lk" style="background:${w.u.c}" data-u="${w.u.n}">${w.u.lv.id} · U${w.u.ui + 1}</button></div>`).join('') : `<div class="empty" style="grid-column:1/-1">${s ? 'No está en el curso. Preguntale al tutor IA.' : 'Escribí una palabra. Acá también aparecen las palabras que ya aprendiste.'}</div>`;
   $$('[data-u]', rl).forEach(b => b.onclick = () => openUnit(UNITS[+b.dataset.u]));
  };
  inp.oninput = draw; draw();
 } else if (dTab === 'gram') {
  B.innerHTML = L.map(lv => `<h3 class="sec"><span class="lk" style="background:${lv.color};font-size:15px;margin:0 8px 0 0">${lv.id}</span>${esc(lv.name)}</h3><div class="res-list">${lv.units.map(u => `<button class="vrow" data-u="${u.n}" style="text-align:left"><div><b>${esc(u.g)}</b><span>Unidad ${u.ui + 1}: ${esc(u.t)}</span></div></button>`).join('')}</div>`).join('');
  $$('[data-u]', B).forEach(b => b.onclick = () => openUnit(UNITS[+b.dataset.u]));
 } else {
  B.innerHTML = `<div class="search">${ic('dict', 20)}<input id="qi" placeholder="Filtrar verbos…" autocomplete="off"></div><div class="scroll"><table class="irr"><thead><tr><th></th><th>Base</th><th>Pasado</th><th>Participio</th><th>Español</th></tr></thead><tbody id="ib"></tbody></table></div>`;
  const draw = s => { $('#ib', B).innerHTML = IRR.filter(v => !s || (v.b + ' ' + v.p + ' ' + v.pp + ' ' + v.es).toLowerCase().includes(s)).map(v => `<tr><td style="width:46px">${spk(v.b + ', ' + v.p.replace(' / ', ', ') + ', ' + v.pp.replace(' / ', ', '))}</td><td>${esc(v.b)}</td><td>${esc(v.p)}</td><td>${esc(v.pp)}</td><td class="mut">${esc(v.es)}</td></tr>`).join(''); };
  $('#qi', B).oninput = e => draw(e.target.value.trim().toLowerCase()); draw('');
 }
}

/* ============ vista: tutor IA ============ */
let tMode = 'doubts', tTopic = 'Charla libre', pendingAsk = '';
const MODES = { doubts: 'Dudas', talk: 'Conversar en inglés', fix: 'Corregir mi texto' };
const TOPICS = ['Charla libre', 'Presentarme', 'En un restaurante', 'En el aeropuerto', 'Entrevista de trabajo', 'Hablar de mi día', 'Viajes', 'Películas y series', 'Debate de opinión'];
const SUGG = { doubts: ['¿Cuál es la diferencia entre since y for?', '¿Cuándo uso el present perfect?', '¿Cómo se pronuncia la th?', 'Explicame los phrasal verbs con get', '¿Cuál es la diferencia entre make y do?', 'Dame 10 frases útiles para viajar'], fix: ['Yesterday I go to the cinema with my friends and we watch a very good film.', 'I am living in Buenos Aires since 2015 and I work like a engineer.'] };
function askTutor(text) { pendingAsk = text; tMode = 'doubts'; layers.slice().forEach(closeLayer); location.hash = '#tutor'; if (view === 'tutor') render(); }
function md(s) {
 let h = esc(s || '');
 h = h.replace(/^### (.*)$/gm, '<h4>$1</h4>').replace(/^## (.*)$/gm, '<h4>$1</h4>').replace(/^# (.*)$/gm, '<h4>$1</h4>');
 h = h.replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/(^|[^*])\*(?!\s)(.+?)\*/g, '$1<i>$2</i>').replace(/`([^`]+)`/g, '<code>$1</code>');
 h = h.replace(/(?:^|\n)((?:\s*[-•*] .*(?:\n|$))+)/g, (m0, blk) => '\n<ul>' + blk.trim().split(/\n/).map(l => '<li>' + l.replace(/^\s*[-•*] /, '') + '</li>').join('') + '</ul>\n');
 h = h.replace(/(?:^|\n)((?:\s*\d+[.)] .*(?:\n|$))+)/g, (m0, blk) => '\n<ol>' + blk.trim().split(/\n/).map(l => '<li>' + l.replace(/^\s*\d+[.)] /, '') + '</li>').join('') + '</ol>\n');
 return h.replace(/\n{2,}/g, '<br><br>').replace(/\n/g, '<br>').replace(/<br>(<\/?(ul|ol|h4))/g, '$1').replace(/(<\/(ul|ol|h4)>)<br>/g, '$1');
}
const chatOf = k => (CHAT[k] = CHAT[k] || []);
function vTutor(m) {
 m.innerHTML = `<div class="tutor"><div class="modes">${Object.entries(MODES).map(([k, v]) => `<button data-m="${k}" class="${tMode === k ? 'on' : ''}">${v}</button>`).join('')}<button id="clr" style="margin-left:auto;background:none" class="ico" aria-label="Borrar conversación" title="Borrar conversación">${ic('trash', 20)}</button></div>
 <div class="msgs" id="msgs"></div><div class="sugg" id="sg"></div>
 <div class="composer">${DICT ? `<button class="ico" id="tmic" aria-label="Dictar">${ic('mic')}</button>` : ''}<textarea id="tin" rows="1" placeholder="${tMode === 'doubts' ? 'Escribí tu duda en español o inglés…' : tMode === 'talk' ? 'Respondé en inglés…' : 'Pegá tu texto en inglés…'}"></textarea><button class="ico send" id="tsend" aria-label="Enviar">${ic('send')}</button></div></div>`;
 $$('[data-m]', m).forEach(b => b.onclick = () => { tMode = b.dataset.m; vTutor(m); });
 const box = $('#msgs', m), inp = $('#tin', m), sg = $('#sg', m);
 $('#clr', m).onclick = () => { CHAT[tMode === 'talk' ? 'talk' : tMode] = []; saveChat(); vTutor(m); };
 if (!SAMPLE) {
  const F = window.FAQ || [];
  box.innerHTML = `<div class="msg ai" style="max-width:100%"><b>Dudas frecuentes.</b> Tocá una pregunta para ver la respuesta. ${window.STANDALONE ? 'Para preguntarle cualquier cosa a la IA, conversar en inglés o corregir textos, activá el tutor IA (abajo).' : 'Para preguntarle cualquier cosa a la IA, abrí la app dentro de Claude.'}</div>` + F.map((f, k) => `<details class="msg ai" style="max-width:100%"><summary style="cursor:pointer;font-weight:700">${esc(f[0])}</summary><div style="margin-top:8px">${md(f[1])}</div></details>`).join('');
  $('.composer', m).style.display = 'none'; $('.modes', m).style.display = 'none';
  if (window.setupTutor) window.setupTutor(box);
 }
 const key = tMode; const hist = chatOf(key);
 const drawMsgs = () => {
  if (!SAMPLE) return;
  let h = '';
  if (!hist.length) {
   h += `<div class="msg ai">${tMode === 'doubts' ? '¡Hola! Soy tu profe de inglés. Preguntame lo que quieras: gramática, pronunciación, cómo se dice algo, diferencias entre palabras… Te respondo en español con ejemplos.' : tMode === 'talk' ? 'Elegí un tema y escribime en inglés. Te respondo como en una charla real y te corrijo los errores con amabilidad. Tu nivel actual: <b>' + esc(curLevelName()) + '</b>.' : 'Pegá un texto en inglés (un mail, un mensaje, una redacción) y te lo devuelvo corregido con la explicación de cada error.'}</div>`;
  }
  h += hist.map((x, k) => x.r === 'u' ? `<div class="msg me">${esc(x.t)}</div>` : `<div class="msg ai">${md(x.t)}${x.fix ? `<div class="fix ${x.ok ? '' : 'err'}">${x.ok ? '' : '<b>Corrección:</b> '}${md(x.fix)}</div>` : ''}<div class="tools"><button class="ico" data-say="${esc(x.say || x.t.replace(/[*#`]/g, ''))}" aria-label="Escuchar">${ic('speaker', 18)}</button></div></div>`).join('');
  box.innerHTML = h; box.scrollTop = box.scrollHeight;
 };
 drawMsgs();
 if (SAMPLE) {
  if (tMode === 'talk') sg.innerHTML = TOPICS.map(t => `<button data-tp="${esc(t)}" style="${t === tTopic ? 'border-color:var(--brand);color:var(--brand);font-weight:700' : ''}">${esc(t)}</button>`).join('');
  else if (!hist.length) sg.innerHTML = (SUGG[tMode] || []).map(t => `<button data-sg="${esc(t)}">${esc(t)}</button>`).join('');
  $$('[data-tp]', sg).forEach(b => b.onclick = () => { tTopic = b.dataset.tp; CHAT.talk = []; saveChat(); vTutor(m); startTalk(); });
  $$('[data-sg]', sg).forEach(b => b.onclick = () => { inp.value = b.dataset.sg; send(); });
 }
 const grow = () => { inp.style.height = 'auto'; inp.style.height = Math.min(160, inp.scrollHeight) + 'px'; };
 inp.oninput = grow;
 inp.onkeydown = e => { if (e.key === 'Enter' && !e.shiftKey && innerWidth > 700) { e.preventDefault(); send(); } };
 $('#tsend', m).onclick = send;
 const mic = $('#tmic', m);
 if (mic) { let on = false, base = ''; mic.onclick = () => { if (on) { stopListen(); return; } base = inp.value ? inp.value + ' ' : ''; startListen({ partial: t => { inp.value = base + t; grow(); }, fin: t => { base = base + t + ' '; inp.value = base; grow(); }, state: s => { on = s === 'listening'; mic.classList.toggle('on', on); if (s === 'idle') LST = null; }, fail: () => { on = false; mic.classList.remove('on'); toast('No se pudo usar el micrófono.'); } }); }; }
 if (pendingAsk) { inp.value = pendingAsk; pendingAsk = ''; setTimeout(() => { inp.focus(); inp.setSelectionRange(inp.value.length, inp.value.length); grow(); }, 50); }
 async function startTalk() {
  const h2 = chatOf('talk'); if (h2.length || !SAMPLE) return;
  const ld = document.createElement('div'); ld.className = 'msg ai'; ld.innerHTML = '<span class="typing"><i></i><i></i><i></i></span>'; $('#msgs').appendChild(ld);
  try {
   const r = await SAMPLE(`You are a friendly English conversation partner for a Spanish-speaking learner at CEFR level ${curUnit().lv.id}. Topic/scenario: "${tTopic}". Start the conversation with one short, natural message (1-3 sentences) and a question, using vocabulary suited to that level. Reply with the message only.`, { cache: false });
   h2.push({ r: 'a', t: r.text.trim(), say: r.text.trim() }); saveChat(); if (view === 'tutor') { vTutor($('#main')); if (S.set.autoread) say(r.text.trim()); }
  } catch (e) { ld.remove(); toast(aiErr(e)); }
 }
 if (tMode === 'talk' && !hist.length && SAMPLE) startTalk();
 async function send() {
  const t = inp.value.trim(); if (!t || !SAMPLE) return;
  if (LST) stopListen();
  const hs = chatOf(tMode); hs.push({ r: 'u', t }); inp.value = ''; grow(); sg.innerHTML = ''; drawMsgs();
  const ld = document.createElement('div'); ld.className = 'msg ai'; ld.innerHTML = '<span class="typing"><i></i><i></i><i></i></span>'; box.appendChild(ld); box.scrollTop = box.scrollHeight;
  $('#tsend', m).disabled = true;
  const lvl = curLevelName();
  try {
   if (tMode === 'doubts') {
    const sys = `Sos "Profe", un tutor de inglés experto, cálido y paciente para un hispanohablante de Argentina (usá voseo). Nivel actual del alumno: ${lvl}. Respondé en español claro y conciso. Dá ejemplos en inglés en **negrita** con su traducción. Usá listas cortas si ayudan; no uses tablas. Si piden algo ajeno al inglés, redirigí amablemente al aprendizaje del idioma. Si el alumno escribe en inglés con errores, corregilos brevemente al final.\n\n`;
    const msgs = hs.slice(-16).map(x => ({ role: x.r === 'u' ? 'user' : 'assistant', content: x.t }));
    while (msgs.length && msgs[0].role !== 'user') msgs.shift();
    msgs[0] = { role: 'user', content: sys + msgs[0].content };
    const r = await SAMPLE(msgs, { cache: false, onText: ({ text }) => { ld.innerHTML = md(text); box.scrollTop = box.scrollHeight; } });
    hs.push({ r: 'a', t: r.text.trim() });
   } else if (tMode === 'talk') {
    const tr = hs.slice(-14).map(x => (x.r === 'u' ? 'Student: ' : 'You: ') + x.t).join('\n');
    const data = await aiJSON(`You are a friendly English conversation partner for a Spanish-speaking (Argentina) learner at CEFR level ${lvl}. Scenario: "${tTopic}". Conversation so far:\n${tr}\n\nReturn ONLY a JSON object: {"reply":"your natural reply in English (1-3 sentences, adapted to the level, ending with a question to keep the chat going)","ok":true if the student's last message has no errors else false,"correction":"if there are errors: the corrected version of the student's last message in English, then a brief explanation in Spanish (voseo) of each error; if no errors, a short compliment in Spanish or a more natural alternative phrasing"}`);
    hs.push({ r: 'a', t: String(data.reply || ''), say: String(data.reply || ''), fix: String(data.correction || ''), ok: !!data.ok });
    if (S.set.autoread && data.reply) say(String(data.reply));
    addXP(3);
   } else {
    const r = await SAMPLE(`Sos un profesor de inglés para hispanohablantes argentinos (voseo). Corregí el siguiente texto en inglés. Formato: "**Versión corregida:**" con el texto corregido; después "**Errores:**" con una lista en español (error → corrección → por qué); después "**Versión más natural:**" con una reescritura como la diría un nativo; al final, "**Nivel estimado:**" (A1 a C2) con una frase. Texto:\n"""${t}"""`, { cache: false, onText: ({ text }) => { ld.innerHTML = md(text); box.scrollTop = box.scrollHeight; } });
    hs.push({ r: 'a', t: r.text.trim() }); addXP(5);
   }
   if (hs.length > 60) hs.splice(0, hs.length - 60);
   saveChat();
  } catch (e) { hs.pop(); inp.value = t; toast(aiErr(e)); }
  $('#tsend', m) && ($('#tsend', m).disabled = false);
  if (view === 'tutor') drawMsgs();
 }
}

/* ============ vista: perfil ============ */
let resetArmed = false;
const ACH = [['Primera lección', () => doneCount() >= 1], ['Racha de 3 días', () => S.best >= 3], ['Racha de 7 días', () => S.best >= 7], ['Racha de 30 días', () => S.best >= 30], ['100 XP', () => S.xp >= 100], ['1.000 XP', () => S.xp >= 1000], ['5.000 XP', () => S.xp >= 5000], ['100 palabras', () => learnedCount() >= 100], ['500 palabras', () => learnedCount() >= 500], ['Práctica con IA', () => S.aiDone >= 1], ...L.map(lv => ['Nivel ' + lv.id + ' completo', () => lvPct(lv) === 100])];
function vProfile(m) {
 const days = [...Array(7)].map((_, k) => { const d = new Date(); d.setDate(d.getDate() - 6 + k); return { d, x: S.days[dk(d)] || 0 }; });
 const mx = Math.max(S.goal, ...days.map(d => d.x));
 const acc = S.ans ? Math.round(S.ok / S.ans * 100) : 0;
 const DN = ['D', 'L', 'M', 'M', 'J', 'V', 'S'];
 const seg = (k, opts) => `<div class="seg" data-k="${k}">${opts.map(([v, n]) => `<button data-v="${v}" class="${String(k === 'goal' ? S.goal : S.set[k]) === String(v) ? 'on' : ''}">${n}</button>`).join('')}</div>`;
 m.innerHTML = `<section class="band"><div class="pad"><div class="secHead"><div><h1>Tu progreso</h1><p style="opacity:.9;margin:6px 0 0">Nivel actual: <b>${esc(curLevelName())}</b> · ${doneCount()} de 50 unidades</p></div></div></div></section>
 <div class="pad">
 <div class="cards"><div class="kpi"><b>${S.xp}</b><span>XP totales</span></div><div class="kpi"><b>${fireTxt(streak())}</b><span>racha actual${streakNote() ? ' · ' + streakNote() : ''}</span></div><div class="kpi"><b>${S.best}</b><span>mejor racha</span></div><div class="kpi"><b>${learnedCount()}</b><span>palabras aprendidas</span></div><div class="kpi"><b>${acc}%</b><span>precisión (${S.ans} respuestas)</span></div></div>
 <h3 class="sec">Últimos 7 días</h3>
 <div class="week">${days.map(d => `<div><span>${d.x}</span><i class="${d.x >= S.goal ? 'hit' : ''}" style="height:${d.x / mx * 75}%"></i><span>${DN[d.d.getDay()]}</span></div>`).join('')}</div>
 <p class="small mut">Verde: días en los que cumpliste tu meta de ${S.goal} XP. Cada día que practicás suma 1 a tu racha 🔥. Si pasás 5 días seguidos sin hacer ejercicios, la racha vuelve a 0, pero tu nivel, tus unidades y tus palabras se mantienen: seguís exactamente donde quedaste.</p>
 <h3 class="sec">Niveles</h3>
 ${L.map(lv => `<div class="lvrow"><span class="code" style="background:${lv.color}">${lv.id}</span><div class="bar"><i style="width:${lvPct(lv)}%;background:${lv.color}"></i></div><b>${lvPct(lv)}%</b></div>`).join('')}
 <h3 class="sec">Logros</h3>
 <div class="ach">${ACH.map(([n, f]) => `<span class="chip ${f() ? 'got' : ''}">${ic(f() ? 'star' : 'lock', 16)} ${esc(n)}</span>`).join('')}</div>
 <h3 class="sec">Ajustes</h3>
 <div class="set"><div><b>Meta diaria</b><div class="small mut">XP por día para mantener la racha verde</div></div>${seg('goal', [[10, '10'], [20, '20'], [30, '30'], [50, '50'], [100, '100']])}</div>
 <div class="set"><div><b>Voz</b><div class="small mut">${window.STANDALONE ? 'Natural: voz grabada de alta calidad (recomendada)' : 'Automática usa la del navegador y, si no hay, la de Claude'}</div></div>${seg('voice', window.STANDALONE ? [['auto', 'Natural'], ['device', 'Del dispositivo']] : [['auto', 'Automática'], ['browser', 'Navegador'], ['claude', 'Claude']])}</div>
 <div class="set"><div><b>Acento</b></div>${seg('accent', [['US', 'Estados Unidos'], ['UK', 'Reino Unido']])}</div>
 <div class="set"><div><b>Velocidad de audio</b></div>${seg('rate', [[0.8, 'Lenta'], [1, 'Normal'], [1.2, 'Rápida']])}</div>
 <div class="set"><div><b>Sonidos</b></div>${seg('sfx', [[true, 'Sí'], [false, 'No']])}</div>
 <div class="set"><div><b>Leer en voz alta al tutor</b><div class="small mut">En el modo conversación</div></div>${seg('autoread', [[true, 'Sí'], [false, 'No']])}</div>
 <div class="set"><div><b>Probar la voz</b></div><button class="btn sm ghost" data-say="Hello! Welcome to your English course. Let's learn together.">${ic('speaker', 18)} Escuchar</button></div>
 ${window.setupReminder ? '<div id="remind"></div>' : ''}
 ${window.STANDALONE && window.clearTutorKey ? `<div class="set"><div><b>Tutor IA</b><div class="small mut">${localStorage.getItem('chispa-gemini-key') ? 'Activado con tu clave de Gemini' : 'Sin activar: activalo gratis en la sección Tutor IA'}</div></div>${localStorage.getItem('chispa-gemini-key') ? '<button class="btn sm ghost" id="rmk">Quitar clave</button>' : '<a class="btn sm ghost" href="#tutor" style="text-decoration:none">Activar</a>'}</div>` : ''}
 <div class="set"><div><b>Test de nivel</b><div class="small mut">Te ubica en tu nivel y desbloquea lo que ya sabés</div></div><button class="btn sm ghost" id="plc">Hacer test</button></div>
 <h3 class="sec">Copia de seguridad</h3>
 <p class="mut small" id="syncInfo">${DOC ? 'Tu progreso se guarda automáticamente en tu cuenta de Claude, así lo ves en la compu y en el celular.' : 'Tu progreso se guarda en este dispositivo. Abrí la app con tu cuenta de Claude para sincronizarlo entre dispositivos.'} También podés copiar un código de respaldo.</p>
 <div style="display:flex;gap:10px;flex-wrap:wrap"><button class="btn sm ghost" id="cp">Copiar código de respaldo</button><button class="btn sm ghost" id="rs">Restaurar desde código</button></div>
 <div id="rsBox" style="display:none;margin-top:10px"><textarea class="inp" id="rsT" rows="3" placeholder="Pegá acá tu código de respaldo"></textarea><button class="btn sm" id="rsGo" style="margin-top:8px">Restaurar</button></div>
 <div class="set" style="border:0;margin-top:20px"><div><b>Borrar todo el progreso</b><div class="small mut">No se puede deshacer</div></div><button class="btn sm bad" id="rst">${resetArmed ? 'Tocá otra vez para confirmar' : 'Borrar progreso'}</button></div>
 </div>`;
 $$('.seg', m).forEach(sg => $$('button', sg).forEach(b => b.onclick = () => {
  const k = sg.dataset.k; let v = b.dataset.v; v = v === 'true' ? true : v === 'false' ? false : isNaN(+v) ? v : +v;
  if (k === 'goal') S.goal = v; else S.set[k] = v; save(); vProfile(m); top();
 }));
 $('#plc', m).onclick = placement;
 if (window.setupReminder) window.setupReminder($('#remind', m), { day: () => (S.days[today()] > 0 ? today() : null), streak });
 const rmk = $('#rmk', m); if (rmk) rmk.onclick = () => { window.clearTutorKey(); location.reload(); };
 $('#cp', m).onclick = () => { const code = btoa(unescape(encodeURIComponent(JSON.stringify(S)))); navigator.clipboard.writeText(code).then(() => toast('Código copiado. Guardalo en un lugar seguro.')).catch(() => { $('#rsBox', m).style.display = 'block'; $('#rsT', m).value = code; toast('Copialo manualmente del recuadro.'); }); };
 $('#rs', m).onclick = () => { $('#rsBox', m).style.display = 'block'; $('#rsT', m).value = ''; };
 $('#rsGo', m).onclick = () => { try { const o = fix(JSON.parse(decodeURIComponent(escape(atob($('#rsT', m).value.trim()))))); S = merge(S, o); S.upd = Date.now(); save(); toast('Progreso restaurado.'); render(); } catch (e) { toast('El código no es válido.'); } };
 $('#rst', m).onclick = () => { if (!resetArmed) { resetArmed = true; vProfile(m); setTimeout(() => { resetArmed = false; }, 4000); return; } resetArmed = false; const g = S.goal; S = DEF(); S.goal = g; S.onb = true; save(); toast('Progreso borrado.'); render(); };
}

route();
setTimeout(() => { if (window.onPractice && S.days[today()] > 0) try { window.onPractice(today(), streak()); } catch (e) {} }, 4000);
}
