// Chordy: primeira versão.
// Teclado pelo cabo (Web MIDI), tempo tocado, meta diária, streak com congelamento e o Tono.
(() => {
'use strict';

// ---------- dados salvos no celular ----------
const KEY = 'chordy-v1';
const PHASES = [
  { min: 0, name: 'Semibreve' }, { min: 7, name: 'Semínima' }, { min: 30, name: 'Colcheia' },
  { min: 60, name: 'Semicolcheia' }, { min: 100, name: 'Maestro' }
];
const fresh = () => ({
  v: 1,
  settings: { goalMin: 15, names: 'latin' },
  days: {},          // 'AAAA-MM-DD': { sec, done, frozen }
  freezes: 0,
  earned: [],        // sequências em que já ganhou congelamento
  record: 0,
  lastPhase: 0,
  notes: 0,
  seenConnect: false,
  lessons: {},       // 'id-da-aula': { best, plays, done }
  hits: 0,           // notas certas e erradas nas lições (pro acerto do Progresso)
  misses: 0
});
let db;
try { db = Object.assign(fresh(), JSON.parse(localStorage.getItem(KEY) || 'null') || {}); }
catch (e) { db = fresh(); }
let saveT = 0;
function save(now) {
  clearTimeout(saveT);
  const go = () => { try { localStorage.setItem(KEY, JSON.stringify(db)); } catch (e) {} };
  if (now) go(); else saveT = setTimeout(go, 800);
}
if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {});

// ---------- datas (sempre no horário local) ----------
const pad = (n) => String(n).padStart(2, '0');
const keyOf = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const parse = (k) => { const [y, m, d] = k.split('-').map(Number); return new Date(y, m - 1, d); };
const addDays = (k, n) => { const d = parse(k); d.setDate(d.getDate() + n); return keyOf(d); };
const today = () => keyOf(new Date());
const day = (k) => db.days[k] || (db.days[k] = { sec: 0, done: false, frozen: false });
const ok = (k) => !!(db.days[k] && (db.days[k].done || db.days[k].frozen));

function streak() {
  let k = today(), n = 0;
  if (!ok(k)) k = addDays(k, -1);
  while (ok(k)) { n++; k = addDays(k, -1); }
  return n;
}
const phaseOf = (n) => PHASES.reduce((p, ph, i) => (n >= ph.min ? i : p), 0);

// Se faltou um ou dois dias e tem congelamento guardado, ele é usado sozinho.
function autoFreeze() {
  const t = today();
  let gap = [], k = addDays(t, -1);
  while (!ok(k) && gap.length < 3) { gap.push(k); k = addDays(k, -1); }
  if (!gap.length || !ok(k) || gap.length > db.freezes) return;
  gap.forEach((g) => { day(g).frozen = true; });
  db.freezes -= gap.length;
  save(true);
  setTimeout(() => toast(gap.length === 1 ? 'Um congelamento salvou tua streak ontem' : 'Congelamentos salvaram tua streak'), 900);
}

// ---------- nomes das notas ----------
const PT = ['Dó', 'Dó♯', 'Ré', 'Ré♯', 'Mi', 'Fá', 'Fá♯', 'Sol', 'Sol♯', 'Lá', 'Lá♯', 'Si'];
const EN = ['C', 'C♯', 'D', 'D♯', 'E', 'F', 'F♯', 'G', 'G♯', 'A', 'A♯', 'B'];
const nm = (n) => (db.settings.names === 'latin' ? PT : EN)[n % 12];
const sci = (n) => EN[n % 12].replace('♯', '#') + (Math.floor(n / 12) - 1);
// [intervalos, nome, nome curto]
const CHORDS = [[[0, 4, 7], 'maior', ''], [[0, 3, 7], 'menor', 'm'], [[0, 4, 7, 10], '7', '7'], [[0, 4, 7, 11], '7M', '7M'], [[0, 3, 7, 10], 'm7', 'm7'], [[0, 3, 6], 'diminuto', '°'], [[0, 5, 7], 'sus4', 'sus4'], [[0, 2, 7], 'sus2', 'sus2']];
function chordInfo(ns) {
  const pcs = [...new Set(ns.map((n) => n % 12))];
  if (pcs.length < 3) return null;
  for (const r of pcs) {
    const iv = pcs.map((p) => (p - r + 12) % 12).sort((a, b) => a - b).join();
    for (const c of CHORDS) if (c[0].join() === iv) return { root: r, name: c[1], short: c[2] };
  }
  return null;
}
function chordName(ns) { const c = chordInfo(ns); return c ? `${nm(c.root)} ${c.name}` : ''; }
const uniq = (ns) => [...new Set(ns.map(nm))].join(' ');
function chordShort(ns) { const c = chordInfo(ns); return c ? nm(c.root) + c.short : uniq(ns); }
function chordSym(ns) { const c = chordInfo(ns); return c ? EN[c.root] + c.short : ''; }

// ---------- teclado (MIDI) ----------
const held = new Set();
let midi = null, connected = false, kbName = '', lastNote = 0, onScreen = false;
async function connect() {
  if (!navigator.requestMIDIAccess) { setConn(false); return false; }
  try {
    midi = await navigator.requestMIDIAccess();
    midi.onstatechange = hook;
    hook();
    return connected;
  } catch (e) { setConn(false); return false; }
}
function hook() {
  if (!midi) return;
  let name = '';
  midi.inputs.forEach((inp) => { inp.onmidimessage = onMsg; if (inp.state !== 'disconnected' && !name) name = inp.name; });
  kbName = name;
  setConn(!!name);
}
function onMsg(m) {
  const [s, a, b] = m.data, hi = s & 0xf0;
  if ((s & 0x0f) === 15) return; // canal 16 é o do som de erro que o app manda pro teclado: ignora se voltar
  if (hi === 0x90 && b > 0) noteOn(a, false);
  else if (hi === 0x80 || (hi === 0x90 && b === 0)) noteOff(a, false);
}
// Saída MIDI: o "Ouvir" das lições toca no próprio teclado quando ele está ligado.
function midiOut() {
  if (!midi || !connected) return null;
  let o = null;
  midi.outputs.forEach((x) => { if (x.state !== 'disconnected' && (!o || x.name === kbName)) o = x; });
  return o;
}
function setConn(v) {
  const was = connected;
  connected = v;
  wake();
  const el = $('#kbdStatus');
  el.classList.toggle('on', v);
  el.setAttribute('aria-label', v ? 'Teclado conectado' : 'Teclado desconectado');
  if (v && !was) { el.classList.remove('pulse'); void el.offsetWidth; el.classList.add('pulse'); toast('Teclado conectado'); if ($('.full.connect')) closeLayer(); }
  if (current === 'notas') renderNotas();
  if (layerKind === 'ajustes') renderAjustes();
}

// ---------- som pro teclado da tela ----------
let ac = null; const voices = {};
function audio() { if (!ac) { try { ac = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) {} } if (ac && ac.state === 'suspended') ac.resume(); return ac; }
function synOn(n) {
  const a = audio(); if (!a) return; synOff(n);
  const f = 440 * 2 ** ((n - 69) / 12), g = a.createGain(), o = a.createOscillator();
  o.type = 'triangle'; o.frequency.value = f; o.connect(g); g.connect(a.destination);
  const t = a.currentTime; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(0.2, t + 0.01); g.gain.exponentialRampToValueAtTime(0.05, t + 1.2);
  o.start(); voices[n] = { g, o };
}
function synOff(n) {
  const v = voices[n]; if (!v || !ac) return;
  const t = ac.currentTime; v.g.gain.cancelScheduledValues(t); v.g.gain.setValueAtTime(v.g.gain.value, t); v.g.gain.exponentialRampToValueAtTime(0.0001, t + 0.2); v.o.stop(t + 0.25); delete voices[n];
}

function noteOn(n, screen) {
  held.add(n); lastNote = Date.now(); db.notes++;
  if (screen) synOn(n);
  if (L) lessonNote(n);
  else if (current === 'notas') renderNotas(true);
}
function noteOff(n, screen) {
  held.delete(n);
  if (screen) synOff(n);
  if (L) keyClass(n, 'on', false);
  else if (current === 'notas') renderNotas(true);
}

// Tela acesa enquanto o teclado tá ligado ou numa lição: tocando, ninguém encosta no celular.
let wl = null;
async function wake() {
  const want = (connected || !!L) && !document.hidden;
  try {
    if (want && !wl && navigator.wakeLock) {
      wl = await navigator.wakeLock.request('screen');
      wl.addEventListener('release', () => { wl = null; });
    } else if (!want && wl) { const w = wl; wl = null; await w.release(); }
  } catch (e) { wl = null; }
}

// ---------- tempo tocado ----------
// Conta 1 segundo de cada vez enquanto tu tá tocando. Depois de 60 s sem nenhuma nota, pausa.
setInterval(() => {
  if (!lastNote || Date.now() - lastNote > 60000) return;
  if (!connected && !onScreen) return;
  const t = today(), d = day(t);
  d.sec++;
  if (!d.done && d.sec >= db.settings.goalMin * 60) completeDay(t);
  save();
  if (current === 'inicio' && d.sec % 5 === 0) renderInicio(true);
}, 1000);

function completeDay(t) {
  const d = day(t); d.done = true; d.frozen = false;
  const s = streak();
  db.record = Math.max(db.record, s);
  if (s > 0 && s % 7 === 0 && !db.earned.includes(s)) {
    db.earned.push(s);
    if (db.freezes < 2) db.freezes++;
  }
  save(true);
  const ph = phaseOf(s);
  if (ph > db.lastPhase) { db.lastPhase = ph; save(true); setTimeout(() => showEvolution(ph), 600); }
  else toast(`Dia fechado! ${s} ${s === 1 ? 'dia' : 'dias'} de streak`);
  renderInicio();
}

// ---------- telas ----------
const $ = (s, r = document) => r.querySelector(s);
const ORDER = ['progresso', 'notas', 'inicio', 'licoes', 'musicas'];
let current = 'inicio';
const CHECK = '<svg viewBox="0 0 24 24"><path d="M5 12l5 5 9-10"/></svg>';
const SNOW = '<svg width="100%" height="100%" viewBox="0 0 24 24" fill="none" stroke-linecap="round"><path d="M12 2v20M3.3 7l17.4 10M3.3 17L20.7 7M9 4l3 3 3-3M9 20l3-3 3 3"/></svg>';
const CHEV = '<svg class="chev" viewBox="0 0 24 24"><path d="M9 5l7 7-7 7"/></svg>';
const PLAY = '<svg class="play" viewBox="0 0 24 24"><path d="M7 4v16l13-8z"/></svg>';
const METRO = '<svg class="mi" viewBox="0 0 24 24"><path d="M9 3h6l4 18H5z"/><path d="M7 16h10"/><path d="M12 16l5-10"/></svg>';
// Mão vista de cima, dedos pra frente (1 = polegar). A esquerda é a mesma, espelhada.
function handSvg(on, esq) {
  const F = ['<rect x="9" y="31" width="9" height="24" rx="4.5"', '<rect x="13" y="8" width="8" height="26" rx="4"',
    '<rect x="21.5" y="3" width="8" height="31" rx="4"', '<rect x="30" y="7" width="8" height="27" rx="4"', '<rect x="38.5" y="15" width="7" height="20" rx="3.5"'];
  const fs = F.map((r, i) => `${r} class="f${on.has(i + 1) ? ' on' : ''}"/>`);
  fs[0] = `<g transform="rotate(-34 13.5 55)">${fs[0]}</g>`; // o polegar fica inclinado (num grupo, pra animação não desfazer)
  return `<svg class="hand${esq ? ' esq' : ''}" viewBox="-2 0 50 64" aria-hidden="true">${fs.join('')}<path class="p" d="M12 30H46V48Q46 62 32 62H22Q12 62 12 50Z"/></svg>`;
}
const STOP = '<svg class="play" viewBox="0 0 24 24"><rect x="6" y="6" width="12" height="12" rx="1.5"/></svg>';
const LOCK = '<svg class="lk" viewBox="0 0 24 24"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>';
const tono = (i, size) => `<span class="tile" style="width:${size}px;height:${size}px"><img src="tono/${i}.svg" alt="Tono, ${PHASES[i].name}"></span>`;

function go(name, dir) {
  if (!ORDER.includes(name)) return;
  const prev = current; current = name;
  layout();
  document.querySelectorAll('[data-go]').forEach((b) => b.classList.toggle('sel', b.dataset.go === name));
  const el = $(`[data-screen="${name}"]`);
  render(name);
  if (prev !== name) { el.classList.remove('enter'); void el.offsetWidth; el.classList.add('enter'); el.scrollTop = 0; }
}
function layout() {
  const i = ORDER.indexOf(current);
  document.querySelectorAll('.screen').forEach((s, j) => { s.style.transform = `translateX(${(j - i) * 100}%)`; s.setAttribute('aria-hidden', j !== i); });
}
function render(name) {
  ({ inicio: renderInicio, notas: renderNotas, progresso: renderProgresso, licoes: renderLicoes, musicas: renderSoon })[name](false, name);
}

function weekHtml() {
  const t = today(), d = parse(t), dow = (d.getDay() + 6) % 7; // segunda = 0
  const mon = addDays(t, -dow), labels = ['S', 'T', 'Q', 'Q', 'S', 'S', 'D'];
  let done = 0, out = '';
  for (let i = 0; i < 7; i++) {
    const k = addDays(mon, i), x = db.days[k], isT = k === t;
    let cls = '', inner = '';
    if (x && x.done) { cls = 'done'; inner = CHECK; done++; }
    else if (x && x.frozen) { cls = 'frozen'; inner = SNOW; done++; }
    else if (isT) {
      cls = 'today';
      const p = Math.min(100, Math.round(((x ? x.sec : 0) / (db.settings.goalMin * 60)) * 100));
      inner = `<span class="today-fill" style="background:conic-gradient(var(--lb) ${p}%, transparent 0)"></span>`;
    }
    out += `<div class="day${isT ? ' is-today' : ''}"><span class="dot ${cls}">${inner}</span>${labels[i]}</div>`;
  }
  return { html: out, done };
}

function renderInicio(soft) {
  const el = $('[data-screen="inicio"]'), s = streak(), ph = phaseOf(s), w = weekHtml();
  const t = day(today()), goal = db.settings.goalMin * 60;
  const left = Math.max(0, Math.ceil((goal - t.sec) / 60));
  if (soft && el.dataset.ready) {
    $('.wk', el).innerHTML = w.html; $('.wkc', el).textContent = `${w.done} de 7 dias`;
    $('.goaltxt', el).textContent = t.done ? 'Meta de hoje feita' : `Faltam ${left} min hoje`;
    $('.goalbar i', el).style.width = Math.min(100, (t.sec / goal) * 100) + '%';
    return;
  }
  el.dataset.ready = 1;
  const nx = nextAula();
  el.innerHTML = `
    <h1>Olá, Eduardo</h1>
    <button class="card lift streak" data-act="streak">
      ${tono(ph, 104)}
      <span class="txt"><span class="num">${s}</span>${s === 1 ? 'dia' : 'dias'} de streak</span>
      ${CHEV}
    </button>
    <div class="card" style="display:flex;flex-direction:column;gap:12px">
      <div style="display:flex;justify-content:space-between;align-items:baseline"><b style="font-size:16px">Esta semana</b><span class="label wkc">${w.done} de 7 dias</span></div>
      <div class="week wk">${w.html}</div>
      <div class="goalbar"><i style="width:${Math.min(100, (t.sec / goal) * 100)}%"></i></div>
      <span class="label goaltxt">${t.done ? 'Meta de hoje feita' : `Faltam ${left} min hoje`}</span>
    </div>
    ${nx ? `<button class="card dark lift go-on" data-act="continuar">
      <span><b>Continuar</b><span class="sub">${nx.nome}</span></span>
      <span class="playc">${PLAY}</span>
    </button>` : ''}
    <button class="card lift" data-act="livre" style="display:flex;align-items:center;gap:14px">
      <span class="tile" style="width:48px;height:48px;border-radius:6px;background:#fff;position:relative;display:flex">
        <span style="flex:1;border-right:1px solid var(--ink)"></span><span style="flex:1;border-right:1px solid var(--ink)"></span><span style="flex:1"></span>
        <i style="position:absolute;left:10px;top:0;width:7px;height:22px;background:var(--ink)"></i><i style="position:absolute;left:25px;top:0;width:7px;height:22px;background:var(--ink)"></i>
      </span>
      <b style="flex:1;font-size:18px">Tocar livre</b>${CHEV}
    </button>
    <button class="row" data-act="ajustes" style="border:0;justify-content:center;color:var(--pencil);font-weight:700">Ajustes</button>`;
}

let pianoLo = 48;
function renderNotas(soft) {
  const el = $('[data-screen="notas"]');
  const ns = [...held].sort((a, b) => a - b);
  const ch = chordName(ns);
  if (ns.length) {
    const lo = ns[0], hi = ns[ns.length - 1];
    if (lo < pianoLo || hi > pianoLo + 23) pianoLo = Math.max(36, Math.min(84 - 24, Math.floor(lo / 12) * 12));
  }
  const big = ch || (ns.length ? ns.map(nm).join(' ') : '–');
  const sub = ch ? ns.map(nm).join(', ') : (ns.length ? ns.map(sci).join(' · ') : (connected || onScreen ? 'Toca qualquer tecla' : 'Liga o teclado pra começar'));
  const three = [0, 1, 2].map((i) => ns[i] != null
    ? `<div class="card"><b>${nm(ns[i])}</b><span class="label">${sci(ns[i])}</span></div>`
    : `<div class="card" style="border-color:var(--off)"><b style="color:var(--off)">·</b></div>`).join('');
  if (soft && el.dataset.ready) {
    $('.chord', el).textContent = big; $('.chsub', el).textContent = sub; $('.lbl', el).textContent = ch ? 'ACORDE' : 'NOTA';
    $('.notes3', el).innerHTML = three;
    $('.piano', el).outerHTML = pianoHtml();
    return;
  }
  el.dataset.ready = 1;
  el.innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:center"><h2>Tocando agora</h2><span class="live ${connected ? '' : 'off'}"><i></i>${connected ? 'ao vivo' : (onScreen ? 'teclado na tela' : 'desligado')}</span></div>
    <div class="card" style="display:flex;flex-direction:column;gap:4px;padding:18px 16px">
      <span class="label lbl">${ch ? 'ACORDE' : 'NOTA'}</span>
      <span class="chord">${big}</span>
      <span class="muted chsub">${sub}</span>
    </div>
    ${pianoHtml()}
    <div class="notes3">${three}</div>
    ${connected ? '' : `<button class="btn ghost" data-act="${onScreen ? 'conectar' : 'conectar'}">${onScreen ? 'Conectar o teclado' : 'Como ligar o teclado'}</button>`}`;
}
function pianoHtml() {
  const whites = [], blacks = [];
  for (let n = pianoLo; n < pianoLo + 24; n++) { if ([1, 3, 6, 8, 10].includes(n % 12)) blacks.push(n); else whites.push(n); }
  const ww = 100 / whites.length;
  let w = '', b = '';
  whites.forEach((n) => { w += `<span class="w${held.has(n) ? ' on' : ''}" data-n="${n}">${n % 12 === 0 ? nm(n) + (Math.floor(n / 12) - 1) : ''}</span>`; });
  blacks.forEach((n) => { const idx = whites.indexOf(n - 1) + 1; b += `<span class="b${held.has(n) ? ' on' : ''}" data-n="${n}" style="left:calc(${idx * ww}% - 3.2%);width:6.4%"></span>`; });
  return `<div class="piano" id="piano">${w}${b}</div>`;
}

// ---------- progresso ----------
// Horas da semana, quatro números e as fases do Tono já alcançadas. Anima toda vez que a tela abre.
const fmtMin = (sec) => { const m = Math.round(sec / 60); return m < 60 ? `${m} min` : `${Math.floor(m / 60)}h${m % 60 ? ' ' + (m % 60) + 'min' : ''}`; };
function renderProgresso() {
  const el = $('[data-screen="progresso"]');
  const t = today(), dow = (parse(t).getDay() + 6) % 7, mon = addDays(t, -dow);
  const nomes = ['segunda', 'terça', 'quarta', 'quinta', 'sexta', 'sábado', 'domingo'], letras = ['S', 'T', 'Q', 'Q', 'S', 'S', 'D'];
  const secs = nomes.map((_, i) => { const x = db.days[addDays(mon, i)]; return x ? x.sec : 0; });
  const total = secs.reduce((a, b) => a + b, 0), topo = Math.max(...secs, db.settings.goalMin * 60);
  const feitas = AULAS.filter(isDone).length, tent = db.hits + db.misses;
  const sei = 0; // a Estante ainda não existe: quando existir, conta as músicas da prateleira "Já sei tocar"
  el.innerHTML = `
    <h2>Progresso</h2>
    <div class="card">
      <div class="wk-head"><b style="font-size:16px">Esta semana</b><span class="wk-total">${fmtMin(total)}</span></div>
      <div class="bars">${secs.map((v, i) => `<button class="${i === dow ? 'today' : ''}" data-act="bar" data-dia="${nomes[i]}" data-sec="${v}" style="--i:${i}" aria-label="${nomes[i]}: ${fmtMin(v)}"><i class="${v ? '' : 'zero'}" style="height:${v ? Math.max(6, (v / topo) * 100) : 5}%"></i></button>`).join('')}</div>
      <div class="bars-lab">${letras.map((l, i) => `<span class="${i === dow ? 'today' : ''}">${l}</span>`).join('')}</div>
    </div>
    <div class="nums">
      <div class="card"><b data-n="${db.notes}">0</b><span>notas tocadas</span></div>
      <div class="card"><b data-n="${tent ? Math.round((db.hits / tent) * 100) : -1}" data-suf="%">0</b><span>de acerto</span></div>
      <div class="card"><b data-n="${feitas}">0</b><span>${feitas === 1 ? 'lição feita' : 'lições feitas'}</span></div>
      <div class="card"><b data-n="${sei}">0</b><span>músicas que já sei</span></div>
    </div>
    <div class="card">
      <b style="font-size:16px">Fases do Tono</b>
      <div class="fases">${PHASES.slice(0, db.lastPhase + 1).map((ph, i) => `<div class="fase" style="--i:${i}">${tono(i, 62)}<b>${ph.name}</b><span>dia ${ph.min || 1}</span></div>`).join('')}</div>
    </div>`;
  // os números sobem de zero até o valor
  const t0 = performance.now() + 250;
  const nums = [...el.querySelectorAll('[data-n]')];
  nums.forEach((b) => { if (Number(b.dataset.n) < 0) b.textContent = '–'; });
  const step = (now) => {
    const p = Math.max(0, Math.min(1, (now - t0) / 700)), e = 1 - (1 - p) ** 3;
    nums.forEach((b) => { const n = Number(b.dataset.n); if (n >= 0) b.textContent = Math.round(n * e).toLocaleString('pt-BR') + (b.dataset.suf || ''); });
    if (p < 1 && el.isConnected) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

function renderSoon(_, name) {
  const el = $(`[data-screen="${name}"]`);
  const t = { progresso: 'Progresso', licoes: 'Lições', musicas: 'Minha estante' }[name];
  const d = { progresso: 'Horas da semana, números e as fases do Tono.', licoes: 'A trilha de aulas, do Dó central até ler partitura.', musicas: 'Tuas músicas com capa do álbum e importação de MIDI.' }[name];
  el.innerHTML = `<h2>${t}</h2><div class="card" style="border-style:dashed;display:flex;flex-direction:column;gap:6px"><b style="font-size:17px">Chega na próxima versão</b><span class="muted">${d}</span></div>`;
}

// ---------- lições: a trilha ----------
// As aulas ficam em licoes.js. A trilha é em ordem: cada aula abre quando a anterior é feita.
const TRILHA = window.CHORDY_TRILHA || [];
const AULAS = [];
TRILHA.forEach((u, ui) => u.aulas.forEach((a, ai) => { a.u = ui; a.i = ai; AULAS.push(a); }));
const isDone = (a) => !!(db.lessons[a.id] && db.lessons[a.id].done);
const nextAula = () => AULAS.find((a) => !isDone(a)) || null;
const unlocked = (a) => isDone(a) || a === nextAula();
const unitDone = (u) => u.aulas.length > 0 && u.aulas.every(isDone);
function curUnit() {
  const a = nextAula(); if (a) return a.u;
  const i = TRILHA.findIndex((u) => !u.aulas.length);
  return i < 0 ? TRILHA.length - 1 : i;
}

// "C#4" vira 61. Ver o formato dos passos em licoes.js.
const PCN = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
function midiOf(s) {
  const m = /^([A-G])([#b]?)(\d)$/.exec(s);
  if (!m) throw new Error('Nota inválida: ' + s);
  return (Number(m[3]) + 1) * 12 + PCN[m[1]] + (m[2] === '#' ? 1 : m[2] === 'b' ? -1 : 0);
}
function parseSteps(str) {
  const out = []; let t = 0, ph = true; // ph: começo de frase (aulas de ouvido)
  str.trim().split(/\s+/).forEach((tok) => {
    if (tok === '|') { ph = true; return; }
    const [body, d] = tok.split('~'), dur = d ? Number(d) : 1;
    if (body !== 'R') {
      const ps = body.split('+').map((p) => {
        const [x, f = ''] = p.split(':'), m = /^(\d?)([ed]?)$/.exec(f) || [];
        return { n: midiOf(x), f: Number(m[1]) || 0, h: m[2] || '' };
      }).sort((a, b) => a.n - b.n);
      out.push({ n: ps.map((p) => p.n), f: ps.map((p) => p.f), h: ps.map((p) => p.h), t, d: dur, ph });
      ph = false;
    }
    t += dur;
  });
  return out;
}

let openU = null, selA = null, animU = -1, pick = false, justDone = null;
function renderLicoes() {
  const el = $('[data-screen="licoes"]');
  el.classList.remove('enter'); // só anima a entrada quando vem do go()
  const cu = curUnit(), nx = nextAula();
  if (openU == null) openU = cu;
  let h = `<div class="lhead"><h2>Lições</h2><span class="label">Unidade ${cu + 1} de ${TRILHA.length}</span></div>`;
  TRILHA.forEach((u, ui) => {
    const st = ui < cu ? 'done' : ui === cu ? 'cur' : 'lock';
    const open = ui === openU && st !== 'lock';
    const cls = ['card', 'unit', 'st-' + st, open && 'open', open && animU === ui && 'opening',
      justDone && justDone.unit === ui && 'fresh', justDone && justDone.unlock === ui && 'unlock'].filter(Boolean).join(' ');
    h += `<div class="${cls}">
      <button class="uhead" data-act="unit" data-u="${ui}" ${st === 'lock' ? 'aria-disabled="true"' : `aria-expanded="${open}"`}>
        <span class="ubadge">${st === 'done' ? CHECK : ui + 1}</span><b>${u.nome}</b>
        ${st === 'lock' ? LOCK : open && u.aulas.length ? `<span class="label">${u.aulas.filter(isDone).length} de ${u.aulas.length}</span>` : ''}
      </button>`;
    if (open && !u.aulas.length) h += '<div class="aulas"><span class="muted soon">Chega na próxima versão</span></div>';
    else if (open) {
      let sel = u.aulas.find((a) => a.id === selA && unlocked(a));
      if (!sel) sel = u.aulas.includes(nx) ? nx : u.aulas[0];
      h += '<div class="aulas">' + u.aulas.map((a, i) => {
        const done = isDone(a), lk = !unlocked(a), on = a === sel;
        const ic = on ? `<span class="ic pl">${PLAY}</span>` : done ? `<span class="ic ck">${CHECK}</span>` : lk ? `<span class="ic">${LOCK}</span>` : `<span class="ic pl ghost">${PLAY}</span>`;
        const c = ['aula', on && 'sel', on && pick && 'pick', done && 'done', lk && 'lock', justDone && justDone.id === a.id && 'fresh'].filter(Boolean).join(' ');
        return `<button class="${c}" data-act="aula" data-a="${a.id}" style="--i:${i}"${lk ? ' aria-disabled="true"' : ''}>${ic}<span class="nm">${a.nome}</span></button>`;
      }).join('') + '</div>' +
        `<button class="btn" data-act="lstart" data-a="${sel.id}" style="--i:${u.aulas.length}">Começar: ${sel.nome}</button>`;
    }
    h += '</div>';
  });
  el.innerHTML = h;
  animU = -1; pick = false; justDone = null;
}
function nope(el) { if (!el) return; el.classList.remove('nope'); void el.offsetWidth; el.classList.add('nope'); }
function toggleUnit(ui, btn) {
  if (ui > curUnit()) { nope(btn.closest('.unit')); return; }
  if (openU === ui) openU = -1; else { openU = ui; animU = ui; }
  selA = null;
  renderLicoes();
}
function pickAula(id, btn) {
  const a = AULAS.find((x) => x.id === id);
  if (!a || !unlocked(a)) { nope(btn); return; }
  if (btn.classList.contains('sel')) { openAula(a); return; } // tocar de novo na selecionada já começa
  selA = id; pick = true;
  renderLicoes();
}

// ---------- lição tocando (modo espera) ----------
// A música só anda quando a nota certa é tocada. Acorde: as notas podem vir juntas ou uma de cada vez.
let L = null, demoT = [], kbOff = -1;
const KLO = 36, KHI = 96, VIS = 10; // as 61 teclas do CTK-3500; 10 brancas cabem na tela (mais, se as duas mãos tocam longe)
const isBlack = (n) => [1, 3, 6, 8, 10].includes(n % 12);
const WHITES = [];
for (let n = KLO; n <= KHI; n++) if (!isBlack(n)) WHITES.push(n);
const wIdx = (n) => WHITES.indexOf(isBlack(n) ? n - 1 : n);
const fmtT = (s) => `${Math.floor(s / 60)}:${pad(s % 60)}`;
const spanOf = (ns) => [Math.min(...ns.map(wIdx)), Math.max(...ns.map((n) => wIdx(n) + (isBlack(n) ? 1 : 0)))];
function visOf(steps) {
  let need = 0;
  const hs = new Set(steps.flatMap((s) => s.h).filter(Boolean));
  if (hs.size > 1) { const [a, b] = spanOf(steps.flatMap((s) => s.n)); need = b - a + 2; } // as duas mãos: mostra a região toda
  steps.forEach((s) => { const [a, b] = spanOf(s.n); need = Math.max(need, b - a + 3); });
  return Math.max(VIS, Math.min(22, need));
}
const hidden = () => (L.a.quiz || L.a.ouvido) && !L.miss; // tecla escondida até errar
const XICON = '<svg class="xi" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg>';

function kbHtml() {
  const kw = 100 / WHITES.length;
  let h = '';
  WHITES.forEach((n, i) => { h += `<span class="w${n === 60 ? ' mid' : ''}" data-n="${n}" style="left:${i * kw}%;width:${kw}%"><em></em></span>`; });
  for (let n = KLO; n <= KHI; n++) {
    if (isBlack(n)) h += `<span class="b" data-n="${n}" style="left:${(wIdx(n) + 1 - 0.31) * kw}%;width:${0.62 * kw}%"><em></em></span>`;
  }
  return h;
}
// O teclado inteiro em miniatura, em cima das teclas grandes: mostra onde fica a nota no teclado de verdade.
function mapHtml() {
  const kw = 100 / WHITES.length;
  let h = '';
  WHITES.forEach((n, i) => { h += `<span class="mw${n === 60 ? ' mid' : ''}" data-m="${n}" style="left:${i * kw}%;width:${kw}%"></span>`; });
  for (let n = KLO; n <= KHI; n++) {
    if (isBlack(n)) h += `<span class="mb" data-m="${n}" style="left:${(wIdx(n) + 1 - 0.3) * kw}%;width:${0.6 * kw}%"></span>`;
  }
  return h + `<span class="lwin" style="width:${L.vis * kw}%"></span>`;
}

function openAula(a, mode) { // mode: 'again' (Recomeçar/Repetir) ou 'next' (Continuar)
  if (!a || !unlocked(a)) return;
  stopDemo(); metroStop();
  if (L) { clearInterval(L.tick); clearTimeout(L.autoT); }
  audio();
  const u = TRILHA[a.u], steps = parseSteps(a.passos);
  L = { a, steps, vis: visOf(steps), idx: 0, got: new Set(), ok: 0, bad: 0, t0: 0, tick: 0, miss: false, demo: false, done: false, keys: {}, map: {}, heard: new Set(), autoT: 0 };
  const box = $('#lesson');
  box.hidden = false;
  box.className = 'lesson' + (mode ? ' ' + mode : '');
  $('#app').classList.add('in-lesson');
  box.innerHTML = `
    <header class="ltop">
      <button class="x" data-act="lclose" aria-label="Sair da lição">${XICON}</button>
      <span class="lbar"><i></i></span><span class="lcount"></span>
    </header>
    <div class="lbody">
      <div class="lhd"><span class="label">Unidade ${a.u + 1} · ${u.nome}</span><h2>${a.nome}</h2>${a.dica ? `<p class="ltip">${a.dica}</p>` : ''}</div>
      <div class="lrow"><span class="lhand e"></span><div class="lcard"><span class="label llab"></span><span class="lbig"></span><span class="lsub"></span></div><span class="lhand d"></span></div>
      <div class="lq"></div>
      <div class="lstats">
        <div class="card"><b class="sok">0</b><span>certas</span></div>
        <div class="card"><b class="sbad">0</b><span>erros</span></div>
        <div class="card"><b class="stime">0:00</b><span>tempo</span></div>
      </div>
      <div class="lacts"><button class="btn ghost" data-act="louvir">${PLAY}<span>Ouvir</span></button><button class="btn ghost" data-act="lrestart">Recomeçar</button><button class="btn ghost mbtn" data-act="lmetro" aria-label="Metrônomo" aria-pressed="false">${METRO}</button></div>
    </div>
    <div class="lkb${L.vis > 13 ? ' dense' : ''}" id="lkb"><div class="lmap" aria-hidden="true">${mapHtml()}</div><div class="lkeys"><div class="ltrack" style="width:${(WHITES.length / L.vis) * 100}%">${kbHtml()}</div></div></div>`;
  box.querySelectorAll('.ltrack [data-n]').forEach((k) => { L.keys[k.dataset.n] = k; });
  box.querySelectorAll('.lmap [data-m]').forEach((k) => { L.map[k.dataset.m] = k; });
  kbOff = -1;
  renderStep();
  if (!(history.state && history.state.aula)) history.pushState({ aula: 1 }, '');
  wake();
  if (!mode && !connected) toast('Teclado desligado: dá pra tocar na tela');
}

function closeAula(viaBack) {
  if (!L) return;
  stopDemo(); metroStop(); clearInterval(L.tick); clearTimeout(L.autoT);
  L = null;
  const box = $('#lesson');
  box.classList.add('out');
  setTimeout(() => { if (!L) { box.hidden = true; box.innerHTML = ''; box.className = 'lesson'; } }, 260);
  $('#app').classList.remove('in-lesson');
  held.clear();
  wake();
  renderLicoes(); renderInicio();
  if (!viaBack && history.state && history.state.aula) history.back();
}

function keyLabel(n) {
  const k = L.keys[n];
  return k.classList.contains('t') || k.classList.contains('dm') ? nm(n) : (n % 12 === 0 ? nm(n) : '');
}
function keyClass(n, c, on) {
  const k = L && L.keys[n]; if (!k) return;
  k.classList.toggle(c, on);
  k.firstChild.textContent = keyLabel(n);
  if (c !== 'bad') L.map[n].classList.toggle(c, on);
}
function paintKeys(clear) {
  const s = clear ? null : L.steps[L.idx], nx = clear ? null : L.steps[L.idx + 1];
  const show = s && !hidden(), hint = !(L.a.quiz || L.a.ouvido);
  Object.entries(L.keys).forEach(([key, k]) => {
    const n = Number(key), t = !!(show && s.n.includes(n));
    k.classList.toggle('t', t);
    k.classList.toggle('got', t && L.got.has(n));
    k.classList.toggle('nx', !t && hint && !!nx && nx.n.includes(n));
    k.classList.toggle('on', held.has(n));
    k.firstChild.textContent = keyLabel(n);
    L.map[n].classList.toggle('t', t);
    L.map[n].classList.toggle('on', held.has(n));
  });
}

// Desliza o teclado pra região das próximas notas (só quando elas saem da tela).
function follow(list) {
  const steps = list || L.steps.slice(L.idx, L.idx + 6).map((x) => x.n);
  if (!steps.length) return;
  const V = L.vis;
  let [a, b] = spanOf(steps[0]);
  for (let i = 1; i < steps.length; i++) {
    const [c, d] = spanOf(steps[i]);
    if (Math.max(b, d) - Math.min(a, c) + 1 > V - 1) break;
    a = Math.min(a, c); b = Math.max(b, d);
  }
  if (kbOff >= 0 && a >= kbOff && b <= kbOff + V - 1) return;
  const W = WHITES.length, off = Math.max(0, Math.min(W - V, Math.round((a + b + 1) / 2 - V / 2)));
  const tr = $('#lesson .ltrack'), win = $('#lesson .lwin');
  const first = kbOff < 0;
  if (first) { tr.style.transition = 'none'; win.style.transition = 'none'; }
  tr.style.transform = `translateX(${(-off / W) * 100}%)`;
  win.style.left = (off / W) * 100 + '%';
  if (first) { void tr.offsetWidth; tr.style.transition = ''; win.style.transition = ''; }
  kbOff = off;
}

function renderStep() {
  const box = $('#lesson'), N = L.steps.length, s = L.steps[L.idx];
  $('.lbar i', box).style.width = (L.idx / N) * 100 + '%';
  $('.lcount', box).textContent = `${L.idx}/${N}`;
  if (!s) { paintKeys(true); return; }
  const chord = s.n.length > 1, hid = hidden(), mystery = L.a.ouvido && hid;
  const sym = L.a.cifra && chord ? chordSym(s.n) : '';
  const auto = L.a.ouvido && s.ph && !L.demo && !L.heard.has(L.idx); // frase nova: o app toca sozinho
  if (auto) L.pend = true;
  $('.llab', box).textContent = L.a.ouvido ? (L.demo || L.pend ? 'Escutando…' : 'Tua vez')
    : chord ? (chordInfo(s.n) ? 'Próximo acorde' : 'Próximas notas') : 'Próxima nota';
  const big = $('.lbig', box);
  big.textContent = mystery ? '?' : sym || (chord ? chordName(s.n) || uniq(s.n) : nm(s.n[0]));
  big.classList.toggle('ch', chord && !sym && !mystery);
  big.classList.toggle('listen', L.a.ouvido && L.demo);
  $('.lsub', box).textContent = hid ? '\u00a0' : subText(s);
  // Qual mão e qual dedo: a esquerda aparece à esquerda do card, a direita à direita.
  const hs = s.n.map((_, i) => s.h[i] || L.a.mao || 'd');
  ['e', 'd'].forEach((h) => {
    const el = $('.lhand.' + h, box), use = hs.includes(h);
    el.classList.toggle('off', !use);
    if (!use) return;
    const on = new Set(hid ? [] : s.f.filter((f, i) => f && hs[i] === h));
    el.innerHTML = handSvg(on, h === 'e') + `<small>${h === 'e' ? 'esquerda' : 'direita'}</small>`;
  });
  const chipOf = (x) => (x.n.length > 1 ? (L.a.cifra && chordSym(x.n)) || chordShort(x.n) : nm(x.n[0]));
  let q = '';
  for (let i = L.idx - 1; i <= L.idx + 3; i++) {
    const x = L.steps[i];
    q += x ? `<span class="chip${i < L.idx ? ' past' : i === L.idx ? ' cur' : ''}">${L.a.ouvido && i >= L.idx ? '?' : chipOf(x)}</span>` : '<span class="chip ph"></span>';
  }
  $('.lq', box).innerHTML = q;
  paintKeys();
  if (!mystery) follow();
  // De ouvido: no começo de cada frase, o app toca a frase sozinho.
  if (auto) {
    L.heard.add(L.idx);
    clearTimeout(L.autoT);
    L.autoT = setTimeout(() => { if (L && !L.done && !L.demo) ouvir(); }, L.idx ? 700 : 900);
  }
}
// Linha de baixo do card: oitava, dedo e mão.
function subText(s) {
  const hands = new Set(s.h.filter(Boolean)), fin = (i) => (s.f[i] ? ` (${s.f[i]})` : '');
  if (L.a.cifra && s.n.length > 2) {
    const e = s.n.filter((_, i) => s.h[i] === 'e');
    return chordName(s.n) + (e.length ? ` · baixo ${nm(e[0])}` : '');
  }
  if (hands.size > 1) {
    const part = (h) => s.n.map((n, i) => (s.h[i] === h ? nm(n) + fin(i) : '')).filter(Boolean).join(' ');
    return `esq. ${part('e')} · dir. ${part('d')}`;
  }
  if (s.n.length > 1) return s.n.map(nm).join(' · ') + (s.f.every(Boolean) ? ` · dedos ${s.f.join('-')}` : '');
  const n = s.n[0];
  return (n === 60 ? `${nm(60)} central` : sci(n)) + (s.f[0] ? ` · dedo ${s.f[0]}` : '') + (s.h[0] === 'e' ? ' · esquerda' : s.h[0] === 'd' ? ' · direita' : '');
}

function anim(sel, c) {
  const e = $('#lesson ' + sel); if (!e) return;
  e.classList.remove('hit', 'miss', c); void e.offsetWidth; e.classList.add(c);
}
function setNum(sel, v) { const e = $('#lesson ' + sel); if (e) { e.textContent = v; anim(sel, 'bump'); } }

function lessonNote(n) {
  keyClass(n, 'on', true);
  if (L.done || L.demo) return;
  const s = L.steps[L.idx]; if (!s) return;
  if (!L.t0) {
    L.t0 = Date.now();
    L.tick = setInterval(() => { const e = $('#lesson .stime'); if (e && L && L.t0) e.textContent = fmtT(Math.floor((Date.now() - L.t0) / 1000)); }, 500);
    const tip = $('#lesson .ltip'); if (tip) tip.classList.add('gone');
    if (L.a.metro && !L.metroOff) metroStart();
  }
  if (s.n.includes(n)) {
    L.got.add(n);
    if (!s.n.every((x) => L.got.has(x))) { paintKeys(); return; }
    L.ok += s.n.length; L.idx++; L.got = new Set(); L.miss = false;
    setNum('.sok', L.ok);
    anim('.lcard', 'hit');
    if (L.idx >= L.steps.length) { finishAula(); return; }
    renderStep(); anim('.lbig', 'swap'); anim('.lq', 'shift');
  } else {
    L.bad++; L.miss = true;
    errSound();
    setNum('.sbad', L.bad);
    anim('.lcard', 'miss');
    const k = L.keys[n];
    if (k) { k.classList.remove('bad'); void k.offsetWidth; k.classList.add('bad'); setTimeout(() => k.classList.remove('bad'), 380); }
    if (L.a.quiz || L.a.ouvido) renderStep();
  }
}

// Ouvir: toca o resto da aula no ritmo, no próprio teclado se ele estiver ligado.
function sound(n, on, out) {
  if (out) { try { out.send(on ? [0x90, n, 90] : [0x80, n, 0]); return; } catch (e) {} }
  if (on) synOn(n); else synOff(n);
}
function ouvir() {
  if (!L || L.done) return;
  if (L.demo) { stopDemo(); return; }
  let from = L.idx, to = L.steps.length;
  if (L.a.ouvido) { // a frase inteira em que tu tá
    while (from > 0 && !L.steps[from].ph) from--;
    to = L.steps.findIndex((x, i) => i > L.idx && x.ph); if (to < 0) to = L.steps.length;
  }
  const st = L.steps.slice(from, to); if (!st.length) return;
  audio(); L.demo = true; L.pend = false; L.metroWas = !!met; metroStop();
  $('#lesson [data-act="louvir"]').innerHTML = STOP + '<span>Parar</span>';
  const show = !hidden();
  if (show) paintKeys(true); else renderStep();
  const spb = 60000 / (L.a.bpm || 90), base = st[0].t, out = midiOut();
  st.forEach((s) => {
    const at = (s.t - base) * spb, dur = Math.max(120, s.d * spb * 0.9);
    demoT.push(setTimeout(() => { s.n.forEach((n) => { sound(n, true, out); if (show) keyClass(n, 'dm', true); }); if (show) follow([s.n]); }, at));
    demoT.push(setTimeout(() => s.n.forEach((n) => { sound(n, false, out); keyClass(n, 'dm', false); }), at + dur));
  });
  const last = st[st.length - 1];
  demoT.push(setTimeout(stopDemo, (last.t - base + last.d) * spb + 250));
}
function stopDemo() {
  demoT.forEach(clearTimeout); demoT = [];
  if (!L || !L.demo) return;
  L.demo = false;
  Object.keys(voices).forEach((n) => synOff(Number(n)));
  const out = midiOut();
  if (out) { try { new Set(L.steps.flatMap((s) => s.n)).forEach((n) => out.send([0x80, n, 0])); out.send([0xB0, 123, 0]); } catch (e) {} }
  Object.values(L.keys).forEach((k) => k.classList.remove('dm'));
  const b = $('#lesson [data-act="louvir"]'); if (b) b.innerHTML = PLAY + '<span>Ouvir</span>';
  if (!L.done) { renderStep(); if (L.metroWas) metroStart(); }
  L.metroWas = false;
}

// ---------- metrônomo ----------
// Tique-taque no tempo da aula, com o "um" do compasso mais forte. Agendado no relógio do áudio pra não atrasar.
let met = null;
function metroStart() {
  const a = audio(); if (!a || met || !L || L.done) return;
  met = { next: a.currentTime + 0.1, beat: 0, spb: 60 / (L.a.bpm || 90), per: L.a.compasso || 4 };
  met.timer = setInterval(() => {
    while (met && met.next < a.currentTime + 0.12) {
      const accent = met.beat % met.per === 0, t = met.next;
      const o = a.createOscillator(), g = a.createGain();
      o.frequency.value = accent ? 1760 : 1175;
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(accent ? 0.35 : 0.2, t + 0.003);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.06);
      o.connect(g); g.connect(a.destination); o.start(t); o.stop(t + 0.07);
      setTimeout(() => anim('[data-act="lmetro"]', 'beat'), Math.max(0, (t - a.currentTime) * 1000));
      met.next += met.spb; met.beat++;
    }
  }, 25);
  metroBtn();
}
function metroStop() { if (!met) return; clearInterval(met.timer); met = null; metroBtn(); }
function metroBtn() { const b = $('#lesson [data-act="lmetro"]'); if (b) { b.classList.toggle('on', !!met); b.setAttribute('aria-pressed', String(!!met)); } }

function finishAula() {
  const a = L.a, u = TRILHA[a.u], secs = L.t0 ? Math.round((Date.now() - L.t0) / 1000) : 0;
  L.done = true; clearInterval(L.tick); clearTimeout(L.autoT); stopDemo(); metroStop();
  renderStep();
  const acc = Math.round((L.ok / Math.max(1, L.ok + L.bad)) * 100);
  const prev = db.lessons[a.id], wasUnit = unitDone(u);
  db.lessons[a.id] = { best: Math.max(prev ? prev.best : 0, acc), plays: (prev ? prev.plays : 0) + 1, done: (prev && prev.done) || today() };
  db.hits += L.ok; db.misses += L.bad;
  save(true);
  const unitNow = !wasUnit && unitDone(u);
  // Primeira vez: a lista volta na aula seguinte. Repetição: fica onde estava.
  if (!prev) { justDone = { id: a.id, unit: unitNow ? a.u : -1, unlock: unitNow ? a.u + 1 : -1 }; openU = curUnit(); selA = null; }
  const r = { a, acc, secs, bad: L.bad, rec: !!prev && acc > prev.best, unitNow, n: L.steps.length };
  setTimeout(() => { if (L && L.done && L.a === a) showResult(r); }, 450);
}

function showResult(r) {
  const box = $('#lesson');
  const rays = `<svg class="rays" viewBox="-210 -210 420 420" aria-hidden="true">${Array.from({ length: 12 }, (_, i) => `<path d="M0 0L-18 -210L18 -210Z" transform="rotate(${i * 30})" fill="#D9DDFF"/>`).join('')}</svg>`;
  const note = (c) => `<svg width="18" height="22" viewBox="0 0 18 22"><ellipse cx="6" cy="17" rx="6" ry="4.5" transform="rotate(-20 6 17)" fill="${c}"/><rect x="10" y="1" width="2.6" height="16" fill="${c}"/></svg>`;
  const conf = Array.from({ length: 12 }, (_, k) => `<span class="conf" style="left:${8 + k * 8}%;animation-delay:${(0.5 + (k % 5) * 0.18).toFixed(2)}s;animation-duration:${1.8 + (k % 3) * 0.4}s">${note(k % 2 ? '#2F3FD0' : '#A3262A')}</span>`).join('');
  box.classList.remove('again');
  box.innerHTML = `
    <header class="ltop">
      <button class="x" data-act="lclose" aria-label="Fechar">${XICON}</button>
      <span class="lbar"><i style="width:100%"></i></span><span class="lcount">${r.n}/${r.n}</span>
    </header>
    <div class="lres">
      <div class="rstage">${rays}<span class="rbig">${CHECK}</span>${conf}</div>
      <h1 class="t" style="--d:.45s">${r.unitNow ? 'Unidade completa!' : 'Lição feita!'}</h1>
      <span class="muted t" style="--d:.55s">${r.unitNow ? TRILHA[r.a.u].nome : r.a.nome}</span>
      <div class="lstats t" style="--d:.7s">
        <div class="card"><b class="racc sok">0%</b><span>acerto</span></div>
        <div class="card"><b class="sbad">${r.bad}</b><span>erros</span></div>
        <div class="card"><b>${fmtT(r.secs)}</b><span>tempo</span></div>
      </div>
      ${r.rec ? '<span class="pill t" style="--d:1.5s">Novo recorde</span>' : ''}
      <div style="flex:1"></div>
      <div class="racts t" style="--d:.9s"><button class="btn" data-act="lcont">Continuar</button><button class="btn ghost" data-act="lagain">Repetir</button></div>
    </div>`;
  const el = $('.racc', box), t0 = performance.now() + 750;
  const step = (now) => {
    if (!el.isConnected) return;
    const p = Math.max(0, Math.min(1, (now - t0) / 700)), e = 1 - (1 - p) ** 3;
    el.textContent = Math.round(r.acc * e) + '%';
    if (p < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
  fanfare();
}
// Som curto de erro quando a nota tocada não é a certa: no teclado (pelo cabo) ou no celular.
// No teclado vai pelo canal 16 com o som "Square Lead" (General MIDI 81), as mesmas duas notas do celular.
function errSound() {
  const modo = db.settings.erro; // false = desligado, 'celular', ou teclado (padrão; dados antigos têm true)
  if (modo === false) return;
  const out = modo !== 'celular' ? midiOut() : null;
  if (out) {
    try {
      out.send([0xCF, 80]);
      out.send([0x9F, 63, 90]); setTimeout(() => out.send([0x8F, 63, 0]), 100);
      setTimeout(() => { out.send([0x9F, 58, 90]); setTimeout(() => out.send([0x8F, 58, 0]), 130); }, 90);
      return;
    } catch (e) {}
  }
  const a = audio(); if (!a) return;
  const t = a.currentTime;
  [[311, 0], [233, 0.09]].forEach(([f, dt]) => {
    const o = a.createOscillator(), g = a.createGain();
    o.type = 'square'; o.frequency.value = f;
    g.gain.setValueAtTime(0.0001, t + dt);
    g.gain.exponentialRampToValueAtTime(0.07, t + dt + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dt + 0.13);
    o.connect(g); g.connect(a.destination); o.start(t + dt); o.stop(t + dt + 0.15);
  });
}
// Arpejo curtinho no som do celular ao terminar.
function fanfare() {
  [72, 76, 79, 84].forEach((n, i) => {
    setTimeout(() => synOn(n), 150 + i * 110);
    setTimeout(() => synOff(n), 150 + i * 110 + (i === 3 ? 600 : 160));
  });
}

// ---------- folhas e telas por cima ----------
let layerKind = '';
function openLayer(kind, html, full) {
  const l = $('#layer'); layerKind = kind;
  l.innerHTML = html; l.hidden = false;
  l.style.background = full ? 'transparent' : '';
}
function closeLayer() { const l = $('#layer'); l.hidden = true; l.innerHTML = ''; layerKind = ''; }

function openStreak() {
  const s = streak(), ph = phaseOf(s), next = PHASES[ph + 1];
  const t = today(), d = parse(t), first = new Date(d.getFullYear(), d.getMonth(), 1);
  const lead = (first.getDay() + 6) % 7, days = new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate();
  const month = d.toLocaleDateString('pt-BR', { month: 'long' });
  let cal = ['S', 'T', 'Q', 'Q', 'S', 'S', 'D'].map((x) => `<span class="h">${x}</span>`).join('') + '<span></span>'.repeat(lead);
  let played = 0;
  for (let i = 1; i <= days; i++) {
    const k = keyOf(new Date(d.getFullYear(), d.getMonth(), i)), x = db.days[k];
    let c = '';
    if (x && x.done) { c = 'ok'; played++; } else if (x && x.frozen) { c = 'fz'; played++; } else if (k === t) c = 'td';
    cal += `<span class="c ${c}">${i}</span>`;
  }
  const prog = next ? Math.round(((s - PHASES[ph].min) / (next.min - PHASES[ph].min)) * 100) : 100;
  const canUse = db.freezes > 0 && !ok(t);
  openLayer('streak', `
    <div class="sheet" role="dialog" aria-label="Tua streak">
      <span class="grip"></span>
      <div style="display:flex;justify-content:space-between;align-items:center"><h2>Tua streak</h2><button class="x" data-act="close" aria-label="Fechar">×</button></div>
      <div class="card" style="display:flex;align-items:center;gap:14px">
        ${tono(ph, 120)}
        <div style="flex:1;display:flex;flex-direction:column;gap:6px">
          <span class="label">FASE ${ph + 1} DE 5</span>
          <b style="font-size:20px">Tono ${PHASES[ph].name}</b>
          <span class="label" style="font-weight:500">${next ? `Faltam ${next.min - s} dias pra virar ${next.name}` : 'Forma final. A história continua no dia 125.'}</span>
          <div class="goalbar"><i style="width:${prog}%"></i></div>
        </div>
      </div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px">
        <div class="card"><b style="font-size:26px;color:var(--blue)">${s} ${s === 1 ? 'dia' : 'dias'}</b><div class="label" style="font-weight:500">sequência atual</div></div>
        <div class="card"><b style="font-size:26px">${Math.max(db.record, s)} ${Math.max(db.record, s) === 1 ? 'dia' : 'dias'}</b><div class="label" style="font-weight:500">recorde</div></div>
      </div>
      <div class="card" style="display:flex;flex-direction:column;gap:6px">
        <div style="display:flex;justify-content:space-between"><b style="text-transform:capitalize">${month}</b><span class="label" style="font-weight:500">${played} ${played === 1 ? 'dia tocado' : 'dias tocados'}</span></div>
        <div class="cal">${cal}</div>
      </div>
      <div class="card" style="display:flex;align-items:center;gap:12px">
        <span style="display:flex;gap:6px">${[0, 1].map((i) => `<span style="width:40px;height:40px;border:2px solid ${i < db.freezes ? 'var(--blue)' : 'var(--off)'};border-radius:8px;background:${i < db.freezes ? 'var(--lb)' : 'var(--paper)'};display:flex;align-items:center;justify-content:center"><span style="width:22px;height:22px;display:flex;stroke:${i < db.freezes ? 'var(--blue)' : 'var(--off)'};stroke-width:2">${SNOW}</span></span>`).join('')}</span>
        <span style="flex:1;display:flex;flex-direction:column"><b>${db.freezes} ${db.freezes === 1 ? 'congelamento' : 'congelamentos'}</b><span class="label" style="font-weight:500">Ganha 1 a cada 7 dias seguidos</span></span>
        <button class="btn" data-act="freeze" style="width:auto;height:44px;padding:0 14px;font-size:14px" ${canUse ? '' : 'disabled'}>Usar</button>
      </div>
    </div>`);
}

function openConnect() {
  openLayer('connect', `
    <div class="full connect">
      <header class="top"><span class="logo">CHORDY.</span><button class="x" data-act="close" aria-label="Fechar">×</button></header>
      <div style="flex:1;overflow-y:auto;padding:22px 20px 24px;display:flex;flex-direction:column;gap:14px">
        <div style="display:flex;flex-direction:column;gap:6px"><h1>Liga o teclado</h1><span class="muted">O Chordy só escuta o que tu toca com o cabo ligado.</span></div>
        ${[['Cabo no teclado', 'Usa o cabo de impressora (USB-B) na porta quadrada atrás do teclado.'], ['Adaptador no celular', 'O outro lado vai no adaptador OTG, ligado no USB-C do celular.'], ['Liga o teclado', 'Liga o CTK-3500. Se o celular perguntar, deixa o Chordy usar o MIDI.']]
          .map(([t, d], i) => `<div class="card" style="display:flex;gap:14px;align-items:center"><span style="width:40px;height:40px;flex:none;border:2px solid var(--ink);border-radius:8px;background:var(--lb);display:flex;align-items:center;justify-content:center;font-weight:800;font-size:18px">${i + 1}</span><span><b>${t}</b><br><span class="label" style="font-weight:500">${d}</span></span></div>`).join('')}
        <div class="card" style="border-style:dashed;display:flex;align-items:center;gap:10px"><span class="live"><i></i></span><b class="cstat">${navigator.requestMIDIAccess ? 'Procurando teclado…' : 'Este navegador não lê teclados. Usa o Chrome.'}</b></div>
        <div style="flex:1"></div>
        <button class="btn" data-act="retry">Tentar de novo</button>
        <button class="btn ghost" data-act="screenkb">Usar sem teclado (teclado na tela)</button>
      </div>
    </div>`, true);
}

function openAjustes() {
  openLayer('ajustes', `
    <div class="full">
      <header class="top" style="justify-content:flex-start;gap:6px;padding-left:6px"><button class="x" data-act="close" aria-label="Voltar">‹</button><h2>Ajustes</h2></header>
      <div class="ajustes" style="flex:1;overflow-y:auto;padding:18px 20px 30px;display:flex;flex-direction:column;gap:12px"></div>
    </div>`, true);
  renderAjustes();
}
const erroModo = () => (db.settings.erro === false ? 'off' : db.settings.erro === 'celular' ? 'celular' : 'teclado');
function renderAjustes() {
  const box = $('.ajustes'); if (!box) return;
  const g = db.settings.goalMin, p = ((g - 5) / 115) * 100;
  const fmt = (m) => (m < 60 ? `${m} min` : `${Math.floor(m / 60)} h${m % 60 ? ' ' + (m % 60) + ' min' : ''}`);
  box.innerHTML = `
    <div class="card" style="display:flex;flex-direction:column;gap:8px">
      <div style="display:flex;justify-content:space-between;align-items:baseline"><b style="font-size:16px">Meta diária</b><span class="label" style="font-weight:500">conta pra streak</span></div>
      <span><b class="gval" style="font-size:30px;color:var(--blue)">${fmt(g)}</b> <span class="muted">por dia</span></span>
      <input class="range" type="range" min="5" max="120" step="5" value="${g}" style="--p:${p}%" aria-label="Meta diária em minutos">
    </div>
    <div class="card">
      <b style="font-size:16px">Teclado</b>
      <div class="row" style="cursor:default"><span style="flex:1;font-weight:600">${connected ? kbName : 'Nenhum teclado'}</span><b style="font-size:13px;color:${connected ? 'var(--blue)' : 'var(--muted)'}">${connected ? 'conectado' : 'desligado'}</b></div>
      <div style="display:flex;flex-direction:column;gap:8px;padding:4px 0 2px"><span style="font-weight:600">Nome das notas</span>
        <div class="seg"><button data-names="latin" class="${db.settings.names === 'latin' ? 'sel' : ''}">Dó Ré Mi</button><button data-names="en" class="${db.settings.names === 'en' ? 'sel' : ''}">C D E</button></div></div>
      <div style="display:flex;flex-direction:column;gap:8px;padding:12px 0 2px"><span style="font-weight:600">Som quando erro</span>
        <div class="seg">${[['teclado', 'Teclado'], ['celular', 'Celular'], ['off', 'Desligado']].map(([v, t]) => `<button data-erro="${v}" class="${erroModo() === v ? 'sel' : ''}">${t}</button>`).join('')}</div></div>
    </div>
    <div class="card" style="padding-bottom:4px">
      <b style="font-size:16px">Meus dados</b>
      <button class="row" data-act="export"><span style="flex:1"><b style="font-weight:600">Exportar backup</b><br><span class="label" style="font-weight:500">salva um arquivo com tudo</span></span>${CHEV}</button>
      <label class="row" style="cursor:pointer"><span style="flex:1;font-weight:600">Importar backup</span>${CHEV}<input type="file" accept="application/json,.json" data-act="import" hidden></label>
    </div>
    <span class="label" style="text-align:center;font-weight:500">Chordy · versão 3</span>`;
}

// ---------- pop-up de evolução do Tono ----------
const EVO = {
  1: ['O Tono acordou!', '7 dias', '<span class="sun"></span><span class="zz" style="left:196px;top:150px;font-size:26px">z</span><span class="zz" style="left:214px;top:126px;font-size:18px;animation-delay:.3s">z</span>'],
  2: ['Primeira bandeirinha!', '30 dias', [60, 110, 170, 220].map((t, i) => `<span class="wind" style="top:${t}px;animation-delay:${1.2 + i * 0.1}s"></span>`).join('')],
  3: ['Duas bandeirinhas!', '60 dias', [0, 1, 2, 3, 4].map((i) => `<span class="staff" style="top:${80 + i * 22}px;animation-delay:${1.1 + i * 0.07}s"></span>`).join('')],
  4: ['Tono virou Maestro!', '100 dias', '<span class="spot"></span><span class="cur curL"></span><span class="cur curR"></span>']
};
function showEvolution(ph) {
  const [title, sub, acc] = EVO[ph];
  const rays = ph === 1 ? '' : `<svg class="rays" viewBox="-210 -210 420 420" aria-hidden="true">${Array.from({ length: 12 }, (_, i) => `<path d="M0 0L-18 -210L18 -210Z" transform="rotate(${i * 30})" fill="#D9DDFF"/>`).join('')}</svg>`;
  const note = (c) => `<svg width="18" height="22" viewBox="0 0 18 22"><ellipse cx="6" cy="17" rx="6" ry="4.5" transform="rotate(-20 6 17)" fill="${c}"/><rect x="10" y="1" width="2.6" height="16" fill="${c}"/></svg>`;
  const conf = Array.from({ length: 12 }, (_, k) => `<span class="conf" style="left:${10 + k * 25}px;animation-delay:${(1.3 + (k % 5) * 0.18).toFixed(2)}s;animation-duration:${1.8 + (k % 3) * 0.4}s">${note(k % 2 ? '#2F3FD0' : '#A3262A')}</span>`).join('');
  openLayer('evo', `
    <div style="flex:1;display:flex;align-items:center">
      <div class="modal ev" role="dialog" aria-label="${title}" style="width:100%">
        <div class="stage">${rays}${acc}<span class="flash"></span>
          <div class="who"><img class="old" src="tono/${ph - 1}.svg" alt=""></div>
          <div class="who"><img class="new" src="tono/${ph}.svg" alt="Tono, ${PHASES[ph].name}"></div>${conf}</div>
        <b class="t" style="font-size:28px;text-align:center;animation-delay:1.7s">${title}</b>
        <span class="t muted" style="animation-delay:1.9s">${sub}</span>
        <div class="t" style="width:310px;max-width:calc(100% - 28px);animation-delay:2.3s"><button class="btn" data-act="close">Continuar</button></div>
      </div>
    </div>`);
  renderInicio();
}

// ---------- avisos ----------
let toastT = 0;
function toast(msg) {
  const t = $('#toast'); t.textContent = msg; t.hidden = false;
  t.style.animation = 'none'; void t.offsetWidth; t.style.animation = '';
  clearTimeout(toastT); toastT = setTimeout(() => { t.hidden = true; }, 2600);
}

// ---------- backup ----------
function exportBackup() {
  const blob = new Blob([JSON.stringify(db, null, 2)], { type: 'application/json' });
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = `chordy-backup-${today()}.json`;
  document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 2000);
  toast('Backup salvo nos downloads');
}
function importBackup(file) {
  const r = new FileReader();
  r.onload = () => {
    try {
      const data = JSON.parse(r.result);
      if (!data || typeof data.days !== 'object') throw new Error('formato');
      db = Object.assign(fresh(), data); save(true); toast('Backup importado');
      openU = null; renderAjustes(); ORDER.forEach((n) => render(n));
    } catch (e) { toast('Esse arquivo não é um backup do Chordy'); }
  };
  r.readAsText(file);
}

// ---------- toques ----------
document.addEventListener('click', (e) => {
  const g = e.target.closest('[data-go]');
  if (g) { if (layerKind && layerKind !== 'evo') closeLayer(); go(g.dataset.go); return; }
  const a = e.target.closest('[data-act]');
  if (e.target.id === 'layer' && layerKind === 'streak') { closeLayer(); return; }
  if (!a) {
    const nb = e.target.closest('[data-names]');
    if (nb) { db.settings.names = nb.dataset.names; save(true); renderAjustes(); render(current); }
    const eb = e.target.closest('[data-erro]');
    if (eb) { const v = eb.dataset.erro; db.settings.erro = v === 'off' ? false : v; save(true); renderAjustes(); if (v !== 'off') errSound(); }
    return;
  }
  const act = a.dataset.act;
  if (act === 'streak') openStreak();
  else if (act === 'close') closeLayer();
  else if (act === 'livre') go('notas');
  else if (act === 'ajustes') openAjustes();
  else if (act === 'conectar') openConnect();
  else if (act === 'export') exportBackup();
  else if (act === 'retry') { const s = $('.cstat'); if (s) s.textContent = 'Procurando teclado…'; connect().then((v) => { if (!v && $('.cstat')) $('.cstat').textContent = 'Ainda não achei. Confere o cabo e se o teclado tá ligado.'; }); }
  else if (act === 'screenkb') { onScreen = true; closeLayer(); go('notas'); toast('Toca nas teclas da tela'); }
  else if (act === 'freeze') {
    const t = today();
    if (db.freezes > 0 && !ok(t)) { db.freezes--; day(t).frozen = true; save(true); toast('Hoje tá protegido'); openStreak(); renderInicio(); }
  }
  else if (act === 'unit') toggleUnit(Number(a.dataset.u), a);
  else if (act === 'aula') pickAula(a.dataset.a, a);
  else if (act === 'lstart') openAula(AULAS.find((x) => x.id === a.dataset.a));
  else if (act === 'continuar') openAula(nextAula());
  else if (act === 'lclose') closeAula();
  else if (act === 'louvir') ouvir();
  else if (act === 'bar') toast(`${a.dataset.dia[0].toUpperCase() + a.dataset.dia.slice(1)}: ${fmtMin(Number(a.dataset.sec))}`);
  else if (act === 'lmetro') { if (met) { metroStop(); if (L) L.metroOff = true; } else { if (L) L.metroOff = false; metroStart(); } }
  else if (act === 'lrestart' || act === 'lagain') { if (L) openAula(L.a, 'again'); }
  else if (act === 'lcont') { // segue a trilha: abre a próxima aula direto
    const nx = nextAula();
    if (nx) { renderLicoes(); renderInicio(); openAula(nx, 'next'); } else closeAula();
  }
});
document.addEventListener('change', (e) => {
  if (e.target.matches('[data-act="import"]') && e.target.files[0]) importBackup(e.target.files[0]);
});
document.addEventListener('input', (e) => {
  if (!e.target.matches('.range')) return;
  const v = Number(e.target.value); db.settings.goalMin = v; save();
  e.target.style.setProperty('--p', ((v - 5) / 115) * 100 + '%');
  const lab = $('.gval'); if (lab) lab.textContent = v < 60 ? `${v} min` : `${Math.floor(v / 60)} h${v % 60 ? ' ' + (v % 60) + ' min' : ''}`;
  const t = day(today()); if (!t.done && t.sec >= v * 60) completeDay(today());
  renderInicio(true);
});
$('#kbdStatus').addEventListener('click', () => { if (connected) toast(`Conectado: ${kbName}`); else openConnect(); });

// teclado da tela (Notas e lição)
const pointers = {};
document.addEventListener('pointerdown', (e) => {
  const k = e.target.closest('#piano [data-n], #lkb [data-n]'); if (!k) return;
  e.preventDefault(); onScreen = true; const n = Number(k.dataset.n); pointers[e.pointerId] = n; noteOn(n, true);
});
const up = (e) => { const n = pointers[e.pointerId]; if (n != null) { delete pointers[e.pointerId]; noteOff(n, true); } };
document.addEventListener('pointerup', up); document.addEventListener('pointercancel', up);

// deslizar pro lado troca de tela
let sx = 0, sy = 0, st = 0;
const main = $('#main');
main.addEventListener('touchstart', (e) => { if (e.target.closest('#piano, .range')) { sx = null; return; } sx = e.touches[0].clientX; sy = e.touches[0].clientY; st = Date.now(); }, { passive: true });
main.addEventListener('touchend', (e) => {
  if (sx == null) return;
  const dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy;
  if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.5 && Date.now() - st < 600) {
    const i = ORDER.indexOf(current) + (dx < 0 ? 1 : -1);
    if (i >= 0 && i < ORDER.length) go(ORDER[i]);
  }
}, { passive: true });

// ---------- início ----------
autoFreeze();
db.lastPhase = Math.max(db.lastPhase, phaseOf(streak()));
ORDER.forEach((n) => render(n));
go('inicio');
connect().then((v) => { if (!v && !db.seenConnect) { db.seenConnect = true; save(true); openConnect(); } });
document.addEventListener('visibilitychange', () => { wake(); if (!document.hidden) { autoFreeze(); renderInicio(); } });
window.addEventListener('popstate', () => { if (L) closeAula(true); }); // voltar do Android fecha a lição
if ('serviceWorker' in navigator) window.addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));

// pra testar no computador: window.chordy.simular(dias) cria dias tocados de exemplo
window.chordy = {
  simular(n) { for (let i = n; i >= 1; i--) { const k = addDays(today(), -i); day(k).sec = db.settings.goalMin * 60; day(k).done = true; } db.record = Math.max(db.record, streak()); save(true); renderInicio(); },
  evoluir(ph) { showEvolution(ph); },
  aulas(n) { AULAS.slice(0, n).forEach((a) => { if (!isDone(a)) db.lessons[a.id] = { best: 100, plays: 1, done: today() }; }); save(true); openU = null; renderLicoes(); renderInicio(); },
  zerar() { localStorage.removeItem(KEY); location.reload(); },
  get dados() { return db; }
};
})();
