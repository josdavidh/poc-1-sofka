'use strict';

/* =========================================================
   Al Revés — todo vive en memoria; nada sale del dispositivo.
   ========================================================= */

const MAX_REC_MS = 60000;   // RNF-08 (RF-11 decía 90 s: se contradice con RNF-08/04/05/10)
const MAX_CHARS = 120;      // RNF-09 (RF-05 decía 150: se contradice con RNF-09/07)
const WIN_THRESHOLD = 80;   // RNF-11 y README: gana con >= 80 %

/* ---------- Textos (RNF-19: botón para cambiar a inglés) ---------- */
const I18N = {
  es: {
    langToggle: 'English',
    tagline: 'Un juego de voz para dos personas y un solo celular.',
    rule1: 'Jugador A escribe en secreto una frase y se graba diciéndola.',
    rule2: 'Jugador B escucha esa grabación al revés e intenta imitar el sonido grabándose.',
    rule3: 'La app pone al revés la imitación de B: si salió bien, se parecerá a la frase original.',
    rule4: 'B escribe qué cree que dijo A. Con un 80 % de parecido o más, B gana.',
    incompatible: 'Este navegador no permite grabar audio. Abre la app en Chrome (Android) o Safari (iPhone) con conexión segura (HTTPS).',
    start: 'Empezar',
    playerA: 'Jugador A',
    aTitle: 'Tu frase secreta',
    aPhraseLabel: 'Escribe la frase (que B no la vea)',
    aPhrasePh: 'Ej.: el gato come pescado',
    aRecordHint: 'Ahora grábate diciendo la frase en voz alta y clara.',
    record: 'Grabar',
    reRecord: 'Grabar de nuevo',
    stop: 'Detener',
    processing: 'Procesando…',
    aListen: 'Escuchar mi grabación',
    aDone: 'Listo, pasar a B',
    stopPlay: 'Detener',
    handTitle: 'Pásale el celular a B',
    handText: 'Jugador A: no digas nada. Jugador B: cuando tengas el celular, empieza.',
    handGo: 'Soy B, empezar',
    b1Step: 'Jugador B · Paso 1 de 2',
    b1Title: 'Imita el sonido',
    b1Hint: 'Escucha la grabación de A al revés todas las veces que quieras e imítala lo mejor posible.',
    b1Listen: 'Escuchar al revés',
    b1Next: 'Siguiente',
    b2Step: 'Jugador B · Paso 2 de 2',
    b2Title: '¿Qué dijo A?',
    b2Hint: 'Escucha tu imitación al revés: de ahí debería salir la frase original.',
    b2Listen: 'Escuchar mi imitación al revés',
    b2Label: 'Tu respuesta',
    b2Ph: 'Escribe la frase que crees que dijo A',
    b2Guess: 'Adivinar',
    b2Back: 'Volver a imitar',
    resSecret: 'Frase secreta',
    resAnswer: 'Respuesta de B',
    resListen: 'Escuchar el original de A',
    resAgain: 'Jugar otra vez',
    win: '¡Ganó B!',
    lose: 'Perdió B',
    errMicDenied: 'No hay permiso para usar el micrófono. Actívalo en la configuración del navegador y vuelve a intentarlo.',
    errNoMic: 'No se encontró un micrófono disponible.',
    errProcess: 'No se pudo procesar la grabación. Inténtalo de nuevo.',
  },
  en: {
    langToggle: 'Español',
    tagline: 'A voice game for two people and one phone.',
    rule1: 'Player A secretly writes a phrase and records themselves saying it.',
    rule2: 'Player B listens to that recording backwards and tries to imitate the sound, recording themselves.',
    rule3: "The app reverses B's imitation: if it went well, it will sound like the original phrase.",
    rule4: 'B types what they think A said. With 80 % similarity or more, B wins.',
    incompatible: "This browser can't record audio. Open the app in Chrome (Android) or Safari (iPhone) over a secure connection (HTTPS).",
    start: 'Start',
    playerA: 'Player A',
    aTitle: 'Your secret phrase',
    aPhraseLabel: "Type the phrase (don't let B see it)",
    aPhrasePh: 'E.g.: the cat eats fish',
    aRecordHint: 'Now record yourself saying the phrase loud and clear.',
    record: 'Record',
    reRecord: 'Record again',
    stop: 'Stop',
    processing: 'Processing…',
    aListen: 'Play my recording',
    aDone: 'Done, pass to B',
    stopPlay: 'Stop',
    handTitle: 'Hand the phone to B',
    handText: "Player A: don't say a word. Player B: start when you have the phone.",
    handGo: "I'm B, start",
    b1Step: 'Player B · Step 1 of 2',
    b1Title: 'Imitate the sound',
    b1Hint: "Listen to A's recording backwards as many times as you like and imitate it as best you can.",
    b1Listen: 'Play backwards',
    b1Next: 'Next',
    b2Step: 'Player B · Step 2 of 2',
    b2Title: 'What did A say?',
    b2Hint: 'Play your imitation backwards: the original phrase should come out.',
    b2Listen: 'Play my imitation backwards',
    b2Label: 'Your answer',
    b2Ph: 'Type the phrase you think A said',
    b2Guess: 'Guess',
    b2Back: 'Back to imitating',
    resSecret: 'Secret phrase',
    resAnswer: "B's answer",
    resListen: "Play A's original",
    resAgain: 'Play again',
    win: 'B wins!',
    lose: 'B loses',
    errMicDenied: 'Microphone permission was denied. Enable it in your browser settings and try again.',
    errNoMic: 'No microphone was found.',
    errProcess: "The recording couldn't be processed. Please try again.",
  },
};

let lang = 'es';
const t = (k) => I18N[lang][k] ?? k;

function applyI18n() {
  document.documentElement.lang = lang;
  document.querySelectorAll('[data-i18n]').forEach((el) => { el.textContent = t(el.dataset.i18n); });
  document.querySelectorAll('[data-i18n-ph]').forEach((el) => { el.placeholder = t(el.dataset.i18nPh); });
  if (lastResult) renderVerdict();
}

/* ---------- Utilidades DOM ---------- */
const $ = (id) => document.getElementById(id);

function setKey(el, key) { el.dataset.i18n = key; el.textContent = t(key); }

function showError(el, key) {
  if (!key) { el.hidden = true; el.textContent = ''; return; }
  el.dataset.i18n = key;
  el.textContent = t(key);
  el.hidden = false;
}

/* ---------- Estado de la partida (solo memoria) ---------- */
const game = {
  secret: '',
  answer: '',
  aBuffer: null,       // grabación de A (orden normal)
  aReversed: null,     // grabación de A al revés
  bReversed: null,     // imitación de B al revés
};
let lastResult = null;

/* ---------- Audio ---------- */
const AC = window.AudioContext || window.webkitAudioContext;
let ctx = null;
function audioCtx() {
  if (!ctx) ctx = new AC();
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}

function supportsRecording() {
  return !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia && window.MediaRecorder && AC);
}

function pickMime() {
  const opts = ['audio/webm;codecs=opus', 'audio/webm', 'audio/mp4', 'audio/aac'];
  for (const m of opts) {
    if (MediaRecorder.isTypeSupported && MediaRecorder.isTypeSupported(m)) return m;
  }
  return '';
}

function decode(arrayBuf) {
  const c = audioCtx();
  return new Promise((resolve, reject) => {
    const p = c.decodeAudioData(arrayBuf, resolve, reject);
    if (p && p.then) p.then(resolve, reject);
  });
}

// RNF-12: invierte todas las muestras sin recortar ni cambiar la velocidad.
function reverseBuffer(buf) {
  const out = audioCtx().createBuffer(buf.numberOfChannels, buf.length, buf.sampleRate);
  for (let ch = 0; ch < buf.numberOfChannels; ch++) {
    const src = buf.getChannelData(ch);
    const dst = out.getChannelData(ch);
    for (let i = 0, n = src.length; i < n; i++) dst[i] = src[n - 1 - i];
  }
  return out;
}

/* ---------- Reproducción (RF-34, RF-35) ---------- */
let playing = null; // { src, btn }

function stopPlayback() {
  if (!playing) return;
  const { src, btn } = playing;
  playing = null;
  src.onended = null;
  try { src.stop(); } catch (_) { /* ya terminó */ }
  btn.classList.remove('playing');
  setKey(btn, btn.dataset.key);
}

function togglePlay(btn, getBuffer) {
  if (playing && playing.btn === btn) { stopPlayback(); return; }
  stopPlayback();
  const buf = getBuffer();
  if (!buf) return;
  const c = audioCtx();
  const src = c.createBufferSource();
  src.buffer = buf;
  src.connect(c.destination);
  src.onended = () => { if (playing && playing.src === src) stopPlayback(); };
  src.start();
  playing = { src, btn };
  btn.dataset.key = btn.dataset.key || btn.dataset.i18n;
  btn.classList.add('playing');
  setKey(btn, 'stopPlay');
}

/* ---------- Grabación (RF-06 a RF-13, RF-21) ---------- */
let rec = null; // { mr, stream, chunks, start, tick, limit, ui }

function fmt(ms) {
  const s = Math.min(Math.floor(ms / 1000), MAX_REC_MS / 1000);
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}

function makeRecorder({ btn, timer, err, onDone }) {
  const ui = { btn, timer, err, onDone, has: false };
  const lbl = btn.querySelector('.lbl');

  btn.addEventListener('click', async () => {
    if (rec && rec.ui === ui) { stopRecording(); return; }   // RF-10
    if (rec) return;                                         // RF-08: no hay otra en curso
    stopPlayback();                                          // RF-35
    showError(err, null);
    audioCtx(); // desbloquea el audio en iOS dentro del gesto

    let stream;
    try {
      stream = await navigator.mediaDevices.getUserMedia({ audio: true }); // RF-06
    } catch (e) {
      const denied = e && (e.name === 'NotAllowedError' || e.name === 'SecurityError');
      showError(err, denied ? 'errMicDenied' : 'errNoMic');  // RF-07
      return;
    }

    const mime = pickMime();
    let mr;
    try {
      mr = mime ? new MediaRecorder(stream, { mimeType: mime }) : new MediaRecorder(stream);
    } catch (_) {
      stream.getTracks().forEach((tr) => tr.stop());
      showError(err, 'errProcess');
      return;
    }

    const chunks = [];
    mr.ondataavailable = (e) => { if (e.data && e.data.size) chunks.push(e.data); };
    mr.onstop = async () => {
      stream.getTracks().forEach((tr) => tr.stop());
      btn.disabled = true;
      setKey(lbl, 'processing');
      try {
        const blob = new Blob(chunks, { type: mr.mimeType || mime || 'audio/webm' });
        const buf = await decode(await blob.arrayBuffer());
        if (!buf || !buf.length) throw new Error('vacío');
        ui.has = true;
        onDone(buf);                                          // RF-12: reemplaza la anterior
      } catch (_) {
        showError(err, 'errProcess');                         // RF-13
      } finally {
        btn.disabled = false;
        setKey(lbl, ui.has ? 'reRecord' : 'record');
      }
    };

    const start = performance.now();
    rec = {
      mr, stream, ui, start,
      tick: setInterval(() => { timer.textContent = `${fmt(performance.now() - start)} / 1:00`; }, 250), // RF-09
      limit: setTimeout(stopRecording, MAX_REC_MS),                                                   // RF-11 / RNF-08
    };
    mr.start();
    btn.classList.add('recording');
    setKey(lbl, 'stop');
    timer.textContent = '0:00 / 1:00';
  });

  ui.reset = () => {
    ui.has = false;
    btn.classList.remove('recording');
    btn.disabled = false;
    setKey(lbl, 'record');
    timer.textContent = '0:00 / 1:00';
    showError(err, null);
  };
  return ui;
}

function stopRecording() {
  if (!rec) return;
  const r = rec;
  rec = null;
  clearInterval(r.tick);
  clearTimeout(r.limit);
  r.ui.btn.classList.remove('recording');
  if (r.mr.state !== 'inactive') r.mr.stop();
  else r.stream.getTracks().forEach((tr) => tr.stop());
}

/* ---------- Comparación (RF-27, RF-28, RNF-07, RNF-11) ---------- */
function normalize(s) {
  return s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')      // tildes
    .replace(/[^\p{L}\p{N}]/gu, '');       // signos y espacios
}

function levenshtein(a, b) {
  if (a === b) return 0;
  if (!a.length) return b.length;
  if (!b.length) return a.length;
  let prev = Array.from({ length: b.length + 1 }, (_, j) => j);
  for (let i = 1; i <= a.length; i++) {
    const cur = [i];
    for (let j = 1; j <= b.length; j++) {
      cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    }
    prev = cur;
  }
  return prev[b.length];
}

function similarity(secret, answer) {
  const a = normalize(secret);
  const b = normalize(answer);
  const max = Math.max(a.length, b.length);
  if (!max) return 100;
  return Math.round((1 - levenshtein(a, b) / max) * 100);
}

/* ---------- Navegación ---------- */
function go(id) {
  stopRecording();
  stopPlayback(); // RF-35
  document.querySelectorAll('.screen').forEach((s) => s.classList.toggle('active', s.id === id));
  window.scrollTo(0, 0);
}

/* ---------- Pantalla de inicio ---------- */
const canRecord = supportsRecording();
if (!canRecord) {
  $('incompat').hidden = false;         // RF-02
  $('btn-empezar').disabled = true;     // RF-03
}
$('btn-empezar').addEventListener('click', () => { if (canRecord) go('s-a'); }); // RF-04
$('btn-lang').addEventListener('click', () => {
  lang = lang === 'es' ? 'en' : 'es';
  applyI18n();
});

/* ---------- Jugador A ---------- */
const frase = $('frase');
const recA = makeRecorder({
  btn: $('rec-a'), timer: $('timer-a'), err: $('err-a'),
  onDone: (buf) => {
    game.aBuffer = buf;
    game.aReversed = reverseBuffer(buf);
    $('play-a').disabled = false;
    updateListo();
  },
});

function updateListo() { // RF-15
  $('btn-listo').disabled = !(frase.value.trim() && game.aBuffer);
}
frase.addEventListener('input', () => {
  $('frase-count').textContent = frase.value.length;
  updateListo();
});
$('play-a').addEventListener('click', (e) => togglePlay(e.currentTarget, () => game.aBuffer)); // RF-14
$('btn-listo').addEventListener('click', () => {
  if (!frase.value.trim() || !game.aBuffer) return;
  game.secret = frase.value.trim().slice(0, MAX_CHARS);
  frase.value = '';                    // RF-16
  $('frase-count').textContent = '0';
  updateListo();
  go('s-traspaso');                    // RF-17
});

/* ---------- Traspaso ---------- */
$('btn-soy-b').addEventListener('click', () => go('s-b1')); // RF-18

/* ---------- Jugador B: imitar ---------- */
const recB = makeRecorder({
  btn: $('rec-b'), timer: $('timer-b'), err: $('err-b'),
  onDone: (buf) => {
    game.bReversed = reverseBuffer(buf);
    $('btn-siguiente').disabled = false; // RF-22
  },
});
$('play-a-rev').addEventListener('click', (e) => togglePlay(e.currentTarget, () => game.aReversed)); // RF-19, RF-20
$('btn-siguiente').addEventListener('click', () => { if (game.bReversed) go('s-b2'); });

/* ---------- Jugador B: adivinar ---------- */
const respuesta = $('respuesta');
$('play-b-rev').addEventListener('click', (e) => togglePlay(e.currentTarget, () => game.bReversed)); // RF-23
$('btn-volver').addEventListener('click', () => go('s-b1')); // RF-24
respuesta.addEventListener('input', () => { $('btn-adivinar').disabled = !respuesta.value.trim(); }); // RF-25
$('form-guess').addEventListener('submit', (e) => { // RF-26 (botón o Enter)
  e.preventDefault();
  if (!respuesta.value.trim()) return;
  game.answer = respuesta.value.trim().slice(0, MAX_CHARS);
  lastResult = { pct: similarity(game.secret, game.answer) };
  renderVerdict();
  go('s-resultado');
});

/* ---------- Resultado ---------- */
function renderVerdict() {
  const win = lastResult.pct >= WIN_THRESHOLD; // RF-29/RF-30 corregidos según RNF-11
  const v = $('verdict');
  v.classList.toggle('win', win);
  v.classList.toggle('lose', !win);
  $('pct').textContent = `${lastResult.pct} %`;
  $('verdict-title').textContent = t(win ? 'win' : 'lose');
  $('res-frase').textContent = game.secret;       // RF-31
  $('res-respuesta').textContent = game.answer;
}
$('play-a-orig').addEventListener('click', (e) => togglePlay(e.currentTarget, () => game.aBuffer)); // RF-32
$('btn-otra').addEventListener('click', () => { // RF-33, RNF-24
  go('s-a');
  game.secret = '';
  game.answer = '';
  game.aBuffer = game.aReversed = game.bReversed = null;
  lastResult = null;
  frase.value = '';
  $('frase-count').textContent = '0';
  respuesta.value = '';
  $('btn-adivinar').disabled = true;
  $('play-a').disabled = true;
  $('btn-siguiente').disabled = true;
  recA.reset();
  recB.reset();
  updateListo();
});

applyI18n();

/* ---------- Instalación y modo sin conexión (RF-36, RF-37, RNF-21, RNF-28) ---------- */
if ('serviceWorker' in navigator) {
  const hadController = !!navigator.serviceWorker.controller;
  let reloaded = false;
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    // Nueva versión activa: recarga solo si no hay partida en curso.
    if (!hadController || reloaded) return;
    if (!$('s-inicio').classList.contains('active')) return;
    reloaded = true;
    location.reload();
  });
  window.addEventListener('load', () => { navigator.serviceWorker.register('sw.js').catch(() => {}); });
}

// Exponer para pruebas manuales en consola.
window.__alreves = { normalize, similarity };
