// STL Come-back : application (état local, écrans, chrono des ateliers, exports)
(function () {
  const KEY = 'stl-comeback-v2';
  const OLD_KEY = 'stl-comeback-v1'; // cycle 1 (musculation + vélo) : conservé tel quel sur l'appareil
  const P = PROGRAM;
  const $ = (sel, root = document) => root.querySelector(sel);
  const view = $('#view');

  // ---------- État ----------
  const blank = () => ({ cycle: 2, settings: { name: '', age: 52, p20: '' }, logs: {}, tests: { initial: {}, final: {} } });
  let state;
  try { state = JSON.parse(localStorage.getItem(KEY)); } catch (e) { state = null; }
  if (!state) {
    state = blank();
    try { const old = JSON.parse(localStorage.getItem(OLD_KEY)); if (old && old.settings) state.settings = Object.assign(state.settings, old.settings); } catch (e) {}
  }
  state.settings = Object.assign(blank().settings, state.settings);
  state.tests = Object.assign({ initial: {}, final: {} }, state.tests);
  state.logs = state.logs || {};
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { toast('Sauvegarde impossible sur cet appareil'); } };
  const newLog = () => ({ status: 'draft', warm: {}, ex: {}, cardio: {}, after: {}, rpe: null, circuitSec: 0, finisherSec: 0, cardioSec: 0 });
  const getLog = (key) => { const L = (state.logs[key] = state.logs[key] || newLog()); L.cardio = L.cardio || {}; return L; };
  const hasOld = () => { try { return !!localStorage.getItem(OLD_KEY); } catch (e) { return false; } };

  // ---------- Utilitaires ----------
  const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const num = (v) => (v === '' || v == null || isNaN(+v) ? null : +v);
  const today = () => new Date().toISOString().slice(0, 10);
  const frDate = (d) => (d ? new Date(d + 'T12:00:00').toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' }) : '');
  const fmt = (n, d = 1) => (n == null ? '–' : (+n).toLocaleString('fr-FR', { maximumFractionDigits: d }));
  const mmss = (s) => { s = Math.max(0, Math.ceil(s)); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; };
  const mins = (s) => `${Math.round(s / 60)} min`;
  const sessLabel = (key) => { const [w, s] = key.split('-'); return `Semaine ${w} · Séance ${s}`; };
  const shortKey = (k) => `S${k.split('-')[0]}·${k.split('-')[1]}`;
  const isDone = (key) => state.logs[key]?.status === 'done';
  const tSec = (s) => (s < 60 ? `${s}"` : s % 60 ? `${Math.floor(s / 60)}'${String(s % 60).padStart(2, '0')}` : `${s / 60}'`);
  function toast(msg) { const t = document.createElement('div'); t.className = 'toast'; t.textContent = msg; document.body.appendChild(t); setTimeout(() => t.remove(), 2200); }

  // Puissance de référence : test de 20 min (réglage, sinon bilan de départ). Base des zones = 95 % de cette moyenne.
  const p20 = () => num(state.settings.p20) || num(state.tests.initial.p20);
  const watts = (z) => {
    const Z = P.zones[z - 1], m = p20();
    if (Z.lo == null) return 'effort max';
    if (!m) return Z.lo ? `${Math.round(Z.lo * 100)}–${Math.round(Z.hi * 100)} % (test 20 min à faire)` : `< ${Math.round(Z.hi * 100)} % (test 20 min à faire)`;
    const b = m * 0.95; return Z.lo ? `${Math.round(Z.lo * b)}–${Math.round(Z.hi * b)} W` : `0–${Math.round(Z.hi * b)} W`;
  };
  const zonesTable = () => `<table class="cmp" style="margin-top:6px">${P.zones.map((z) => `<tr><td><span class="zone z${z.z}"></span>Z${z.z} · ${z.name}</td><td>${watts(z.z)}</td></tr>`).join('')}</table>`;
  const testCard = () => `<div class="card" style="border-color:var(--accent)"><h3>Test vélo de 20 min</h3><p class="muted small" style="margin:4px 0 8px">À faire une fois avant la première séance, un jour sans atelier. Il règle toutes les zones de puissance du cardio.</p>
      <ol class="plain small"><li>Échauffement 10 min progressif, avec 2 accélérations de 30 s.</li><li><b>20 min à la plus forte puissance que tu peux tenir de façon régulière</b> jusqu’au bout (ne pas partir trop vite).</li><li>Noter la <b>puissance moyenne</b> affichée par le vélo, puis 5 à 10 min de pédalage très facile.</li></ol>
      <label class="f">Puissance moyenne sur 20 min (W)</label><input type="number" inputmode="numeric" data-setting="p20" value="${esc(state.settings.p20 || state.tests.initial.p20 || '')}" placeholder="ex. 95"></div>`;
  const shoulderTag = (ex) => (ex.shoulder === 'repos' ? '<span class="pill grey">Épaule au repos</span>' : '<span class="pill warnp">Épaule : deux bras</span>');

  // ---------- Son, voix, écran allumé ----------
  let ac = null, wake = null;
  function audio() { try { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); if (ac.state !== 'running') ac.resume(); } catch (e) { ac = null; } return ac; }
  ['touchstart', 'click'].forEach((ev) => document.addEventListener(ev, () => { if (ac) try { ac.resume(); } catch (e) {} }, { passive: true }));
  function beep(f, dur, delay = 0) {
    try { if (!audio()) return; const t = ac.currentTime + delay, o = ac.createOscillator(), g = ac.createGain(); o.type = 'square'; o.frequency.value = f; g.gain.setValueAtTime(1, t); g.gain.setValueAtTime(1, t + dur - 0.02); g.gain.linearRampToValueAtTime(0.0001, t + dur); o.connect(g).connect(ac.destination); o.start(t); o.stop(t + dur); } catch (e) {}
  }
  function say(txt) { try { if (!T || !T.voice || !window.speechSynthesis) return; speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(txt); u.lang = 'fr-FR'; u.rate = 1.05; speechSynthesis.speak(u); } catch (e) {} }
  async function lock(on) {
    try {
      if (on && 'wakeLock' in navigator) { if (!wake || wake.released) { wake = await navigator.wakeLock.request('screen'); wake.addEventListener('release', () => { if (T && T.running && !T.finished && document.visibilityState === 'visible') lock(true); }); } }
      else if (on) wake = null;
      if (!on && wake) { await wake.release(); wake = null; }
    } catch (e) { wake = null; }
    if (on && T && !T.finished && T.noWake !== !wake) { T.noWake = !wake; drawTimer(true); }
  }
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible' && T && T.running) lock(true); });

  // ---------- Chrono plein écran des ateliers ----------
  // Tous les bips (mi-parcours, 5-4-3-2-1, changement de phase) sont programmés à l'avance sur l'horloge audio :
  // ils sonnent à l'heure même si le téléphone ralentit l'affichage.
  const ft = $('#ft');
  let T = null, tick = null, cueNodes = [];
  const HORIZON = 600;
  function cue(f, dur, at) { try { if (!ac || at < 0) return; const t = ac.currentTime + at, o = ac.createOscillator(), g = ac.createGain(); o.type = 'square'; o.frequency.value = f; g.gain.setValueAtTime(1, t); g.gain.setValueAtTime(1, t + dur - 0.02); g.gain.linearRampToValueAtTime(0.0001, t + dur); o.connect(g).connect(ac.destination); o.start(t); o.stop(t + dur); cueNodes.push({ o, t }); } catch (e) {} }
  function clearCues() { const now = ac ? ac.currentTime : 0; cueNodes.forEach((n) => { if (n.t > now + 0.05) try { n.o.stop(0); } catch (e) {} }); cueNodes = []; }
  function scheduleCues() {
    clearCues(); if (!T || !T.running || !T.sound || !audio()) return;
    const now = Date.now(), at = (ms) => (ms - now) / 1000;
    T.acRef = ac.currentTime; T.dRef = now; T.reAt = now + HORIZON * 500;
    let end = T.endAt;
    for (let j = T.i; j < T.P.length; j++) {
      const p = T.P[j]; if (j > T.i) end += p.d * 1000;
      const start = end - p.d * 1000; if (start - now > HORIZON * 1000) break;
      if (p.k !== 'prep') { const m = start + p.d * 500; if (m > now + 50 && end - m > 5400) { cue(2093, 0.14, at(m)); cue(2093, 0.14, at(m) + 0.2); } }
      for (let c = Math.min(5, p.d - 1); c >= 1; c--) { const t = end - c * 1000; if (t > now + 50) cue(1568, 0.18, at(t)); }
      if (end > now + 50) { if (j < T.P.length - 1) cue(T.P[j + 1].k === 'work' ? 1760 : 880, 0.6, at(end)); else { cue(1760, 0.25, at(end)); cue(2349, 0.5, at(end) + 0.26); } }
    }
  }
  function checkCues() { if (!T || !T.running || !T.sound || !ac) return; try { if (ac.state !== 'running') ac.resume(); } catch (e) {} const now = Date.now(); if (T.acRef == null || now > T.reAt || Math.abs(ac.currentTime - T.acRef - (now - T.dRef) / 1000) > 0.25) scheduleCues(); }

  function startTimer(kind, key) {
    const phases = kind === 'circuit' ? P.circuit(key) : kind === 'cardio' ? P.cardioPhases(key, watts) : P.finisher(key); if (!phases) return;
    audio();
    T = { kind, key, s: key.split('-')[1], P: phases, i: 0, running: true, endAt: Date.now() + phases[0].d * 1000, left: phases[0].d, elapsed: 0, last: Date.now(), voice: T ? T.voice : true, sound: T ? T.sound : true, total: phases.reduce((a, p) => a + p.d, 0), finished: false };
    getLog(key); ft.hidden = false; document.body.style.overflow = 'hidden';
    drawTimer(true); announce(); lock(true); scheduleCues();
    clearInterval(tick); tick = setInterval(step, 200); step();
  }
  const spoken = (d) => (d < 60 ? `${d} secondes` : `${Math.floor(d / 60)} minute${d >= 120 ? 's' : ''}${d % 60 ? ' ' + (d % 60) : ''}`);
  // Consigne clé du prochain atelier (lue pendant la récup qui le précède)
  function nextTip() { const n = T.P.slice(T.i + 1).find((q) => q.k === 'work'); const ex = n && n.ex && P.exercises[n.ex]; return ex && ex.tip ? ex.tip : ''; }
  function announce() {
    const p = T.P[T.i];
    if (T.kind === 'cardio') { if (p.k === 'prep') say('Prépare-toi. Vélo.'); else say(`${p.t}, zone ${p.z}, ${spoken(p.d)}${p.sub && /W/.test(p.sub) ? ', ' + p.sub.split(' · ')[1].replace('–', ' à ').replace('W', 'watts') : ''}`); return; }
    if (p.k === 'prep') say('Prépare-toi. Premier atelier : ' + (p.sub || ''));
    else if (p.k === 'work') say(T.kind === 'circuit' ? `${p.t}, ${p.d} secondes. Go !` : p.t);
    else if (p.k === 'round') say(`Tour terminé. Récupération, ${spoken(p.d)}. Ensuite : ${p.next || ''}. ${nextTip()}`);
    else if (p.k === 'rest') say(p.next ? `Récupération. Ensuite : ${p.next}. ${nextTip()}` : 'Récupération');
  }
  function step() {
    if (!T) return;
    const now = Date.now();
    if (T.running) {
      if (T.P[T.i].k !== 'prep') T.elapsed += (now - T.last) / 1000;
      let rem = (T.endAt - now) / 1000;
      while (rem <= 0 && T.running) {
        if (T.i >= T.P.length - 1) { finishTimer(); return; }
        T.i++; T.endAt += T.P[T.i].d * 1000; rem = (T.endAt - now) / 1000;
        announce(); drawTimer(true);
      }
      T.left = rem; checkCues();
    }
    T.last = now; drawTimer(false);
  }
  function drawTimer(full) {
    const p = T.P[T.i];
    if (full) {
      ft.className = 'ft ' + p.k + (p.z ? ' z' + p.z : '');
      const kind = p.z ? 'Zone ' + p.z : { prep: 'Départ', work: 'Effort', rest: 'Récup', round: 'Récup entre tours' }[p.k];
      const ex = p.ex ? P.exercises[p.ex] : null;
      ft.innerHTML = `<div class="ft-top"><button class="ft-x" data-tc="close">Fermer</button><span class="ft-pos">${KIND[T.kind]} · ${esc(sessLabel(T.key))}</span><span style="width:64px"></span></div>
        <div class="ft-mid"><div class="ft-kind">${kind}</div><div class="ft-clock" id="ftc">${mmss(T.left)}</div>
        <div class="ft-what">${esc(p.t)}${p.sub ? `<small>${esc(p.sub)}</small>` : ''}${ex && ex.tip ? `<small class="ft-tip">${esc(ex.tip)}</small>` : !ex && (p.k === 'rest' || p.k === 'round') && T.kind === 'circuit' && nextTip() ? `<small class="ft-tip">Consigne : ${esc(nextTip())}</small>` : ''}${ex && ex.shoulder === 'deux bras' ? '<small>Épaule : à deux bras, sous la hauteur des épaules</small>' : ''}</div>
        ${p.pos ? `<div class="ft-pos">${esc(p.pos)}</div>` : ''}${p.next && p.k !== 'work' ? `<div class="ft-next">Ensuite : ${esc(p.next)}</div>` : p.next ? `<div class="ft-next">Puis : ${esc(p.next)}</div>` : ''}</div>
        <div class="ft-bar"><i id="ftb"></i></div>
        <div class="ft-ctl"><button data-tc="prev">‹ Préc.</button><button class="main" data-tc="pp"><span id="ftp">${T.running ? 'Pause' : 'Reprendre'}</span></button><button data-tc="next">Suiv. ›</button></div>
        <div class="ft-opts"><label><input type="checkbox" data-tc="sound" ${T.sound ? 'checked' : ''}> Bips</label><label><input type="checkbox" data-tc="voice" ${T.voice ? 'checked' : ''}> Voix</label></div>
        ${T.noWake ? '<p class="ft-warn">Garde l’écran allumé (mise en veille sur « Jamais ») pour ne manquer aucun bip.</p>' : ''}`;
    }
    const c = $('#ftc'); if (c) c.textContent = mmss(T.left);
    const done = T.P.slice(0, T.i).reduce((a, q) => a + q.d, 0) + (p.d - Math.max(0, T.left));
    const b = $('#ftb'); if (b) b.style.width = ((100 * done) / T.total).toFixed(2) + '%';
  }
  const KIND = { circuit: 'Ateliers', finisher: 'Finisher', cardio: 'Cardio vélo' }, SEC = { circuit: 'circuitSec', finisher: 'finisherSec', cardio: 'cardioSec' };
  function finishTimer() {
    const early = Date.now() < T.endAt - 300, L = getLog(T.key);
    L[SEC[T.kind]] = Math.round(T.elapsed); save();
    T.running = false; T.finished = true; clearInterval(tick);
    if (early || !T.sound) { clearCues(); if (T.sound) { beep(1760, 0.25); beep(2349, 0.5, 0.26); } }
    say(`${KIND[T.kind]} terminé${T.kind === 'circuit' ? 's' : ''}. Bravo.`);
    ft.className = 'ft done';
    ft.innerHTML = `<div class="ft-mid"><div class="ft-kind">${KIND[T.kind]} terminé${T.kind === 'circuit' ? 's' : ''}</div><div class="ft-clock" style="font-size:clamp(70px,24vw,140px)">${mmss(T.elapsed)}</div><p>Temps enregistré dans la séance.</p></div><button class="btn block" data-tc="close">${{ circuit: 'Noter mes charges', finisher: 'Continuer', cardio: 'Noter le vélo' }[T.kind]}</button>`;
    lock(false);
  }
  function closeTimer() {
    if (T && !T.finished && T.elapsed > 20) { const L = getLog(T.key), k = SEC[T.kind]; L[k] = Math.max(L[k] || 0, Math.round(T.elapsed)); save(); }
    clearInterval(tick); clearCues(); try { speechSynthesis.cancel(); } catch (e) {} lock(false);
    T = null; ft.hidden = true; ft.innerHTML = ''; document.body.style.overflow = ''; route();
  }
  ft.addEventListener('click', (e) => {
    const b = e.target.closest('[data-tc]'); if (!b || !T) return; const a = b.dataset.tc;
    if (a === 'close') return closeTimer();
    if (a === 'pp') {
      if (T.running) { T.running = false; T.left = (T.endAt - Date.now()) / 1000; clearCues(); }
      else { T.running = true; T.endAt = Date.now() + T.left * 1000; T.last = Date.now(); audio(); scheduleCues(); }
      $('#ftp').textContent = T.running ? 'Pause' : 'Reprendre'; return;
    }
    if (a === 'next' || a === 'prev') {
      if (a === 'next' && T.i === T.P.length - 1) return finishTimer();
      T.i = a === 'next' ? T.i + 1 : Math.max(0, T.i - 1);
      T.left = T.P[T.i].d; T.endAt = Date.now() + T.left * 1000; announce(); drawTimer(true); scheduleCues();
    }
  });
  ft.addEventListener('change', (e) => {
    const b = e.target; if (!T || !b.dataset.tc) return;
    if (b.dataset.tc === 'sound') { T.sound = b.checked; if (b.checked) scheduleCues(); else clearCues(); }
    if (b.dataset.tc === 'voice') { T.voice = b.checked; if (!b.checked) try { speechSynthesis.cancel(); } catch (x) {} }
  });

  // ---------- Dernière valeur notée sur un atelier ----------
  function lastNote(exId, key) {
    for (let i = P.order.indexOf(key) - 1; i >= 0; i--) { const k = P.order[i], v = state.logs[k]?.ex?.[exId]; if (v) return { key: k, v }; }
    return null;
  }

  // ---------- Navigation ----------
  const titleEl = $('#title'), backBtn = $('#backBtn');
  backBtn.onclick = () => history.back();
  document.querySelectorAll('.tabs button').forEach((b) => (b.onclick = () => (location.hash = b.dataset.tab)));
  window.addEventListener('hashchange', route);
  function route() {
    if (T) return;
    const h = location.hash.slice(1) || 'home';
    const [page, arg] = h.split('/');
    const tab = page === 's' ? 'home' : page;
    document.querySelectorAll('.tabs button').forEach((b) => b.classList.toggle('active', b.dataset.tab === tab));
    backBtn.hidden = page !== 's';
    view.onclick = view.oninput = view.onchange = null;
    ({ home: renderHome, s: () => renderSession(arg), history: renderHistory, tests: renderTests, infos: renderInfos }[page] || renderHome)();
  }
  window.addEventListener('hashchange', () => window.scrollTo(0, 0));

  // ---------- Écran : programme ----------
  function renderHome() {
    titleEl.textContent = P.title;
    const N = P.order.length, doneN = P.order.filter(isDone).length;
    const next = P.order.find((k) => !isDone(k));
    const name = state.settings.name ? `, ${esc(state.settings.name)}` : '';
    let html = `<div class="card hero">
      <div class="small" style="opacity:.85">${P.cycle}</div>
      <h2 style="margin:2px 0 0">${doneN === 0 ? `Bienvenue${name} !` : doneN === N ? `Cycle terminé${name} !` : `Bravo${name}, continue !`}</h2>
      <div class="progress"><div style="width:${(doneN / N) * 100}%"></div></div>
      <div class="small muted">${doneN} / ${N} séances · ${P.nWeeks} semaines · ≈ 90 à 100 min par séance</div>
      ${next ? `<div style="margin-top:12px"><button class="btn white block" data-go="s/${next}">${state.logs[next] ? 'Reprendre' : 'Commencer'} : ${sessLabel(next)}</button></div>`
             : `<div style="margin-top:12px"><button class="btn white block" data-go="tests">Voir et exporter le bilan</button></div>`}
    </div>`;
    if (!doneN) html += `<div class="card"><h3>Nouveau format : ateliers de cross-training</h3><p class="muted" style="margin:4px 0 10px">6 ateliers qui s’enchaînent avec un temps de travail et un temps de récup, sur plusieurs tours. L’épaule reste au repos, ou travaille seulement à deux bras. Fais valider ce format par le kiné, puis remplis le bilan de départ à la séance 1·A.</p><button class="btn light sm" data-go="infos">Lire les consignes de sécurité</button></div>`;
    if (!p20()) html += testCard();
    view.oninput = (ev) => { const t = ev.target; if (t.dataset.setting) { state.settings[t.dataset.setting] = t.value; save(); } };
    for (const wk of P.weeks) {
      html += `<div class="card week"><h2>Semaine ${wk.n} <span class="tag">${wk.name}</span></h2><div class="dose"><span class="pill">${wk.work}" / ${wk.rest}"</span><span class="pill">${wk.rounds} tours</span><span class="pill grey">Effort ${wk.rpe}/10</span>${wk.finisher ? '<span class="pill grey">+ finisher</span>' : ''}</div><p class="muted" style="margin:0 0 6px">${wk.goal}</p>`;
      for (const s of ['A', 'B']) {
        const key = `${wk.n}-${s}`, lg = state.logs[key];
        const status = isDone(key) ? `Faite le ${frDate(lg.date)}` : lg ? 'En cours' : `≈ ${mins(P.duration(P.circuit(key)))} d’ateliers`;
        html += `<div class="sess ${isDone(key) ? 'done' : ''}" data-go="s/${key}"><div class="badge">${isDone(key) ? '✓' : s}</div><div class="meta"><div><b>${P.sessions[s].name}</b></div><div class="muted small">${esc(status)}</div></div><div class="chev">›</div></div>`;
      }
      html += `</div>`;
    }
    view.innerHTML = html;
  }

  // ---------- Écran : séance ----------
  function renderSession(key) {
    if (!P.order.includes(key)) return renderHome();
    const [w, s] = key.split('-').map((x, i) => (i ? x : +x));
    const S = P.sessions[s], W = P.weeks[w - 1];
    titleEl.textContent = `S${w} · ${S.short}`;
    const log = state.logs[key] || newLog();
    const C = P.circuit(key), F = P.finisher(key), B = P.bike[s][w - 1], caMin = Math.round(P.duration(P.cardioPhases(key, watts)) / 60);
    let sec = 1; const nx = () => ++sec;
    let html = `<div class="card"><div class="muted small">Semaine ${w} · ${W.name}</div><h2>Séance ${s} · ${S.name}</h2><p class="muted" style="margin:0">${W.goal}</p>
      <div class="dose" style="margin-top:10px"><span class="pill">${W.work}" travail / ${W.rest}" récup</span><span class="pill">${W.rounds} tours</span><span class="pill grey">${tSec(W.br)} entre les tours</span><span class="pill grey">Effort ${W.rpe}/10</span></div>
      <div class="muted small">Échauffement 12 min · ateliers ${mins(P.duration(C))}${F ? ` · finisher ${mins(P.duration(F))}` : ''} · cardio ${caMin} min · retour au calme 8 min</div></div>`;

    if (key === P.testKeys.initial || key === P.testKeys.final) {
      const which = key === P.testKeys.initial ? 'de départ' : 'final';
      html += `<div class="card" style="border-color:var(--accent)"><h3>Bilan ${which}</h3><p class="muted" style="margin:4px 0 10px">Aujourd’hui, après l’échauffement et avant les ateliers : lever de chaise, gainage et squats sur box en 1 min. Le test vélo de 20 min se fait un autre jour (voir Infos). Mesures et FC de repos de préférence le matin.</p><button class="btn light sm" data-go="tests">Ouvrir le bilan ${which}</button></div>`;
    }

    // Échauffement
    const warm = [...P.warmup.common, ...P.warmup[s]];
    html += `<div class="section-title">1 · Échauffement (≈ 12 min)</div><div class="card">`;
    for (const it of warm) html += `<div class="warm"><button class="check ${log.warm[it.id] ? 'on' : ''}" data-warm="${it.id}">${log.warm[it.id] ? '✓' : ''}</button><div class="txt"><div><b>${esc(it.name)}</b></div><div class="muted small">${esc(it.dose)}</div></div>${it.video ? `<a class="video" href="${it.video}" target="_blank" rel="noopener">▶ Vidéo</a>` : ''}</div>`;
    html += `<p class="muted small" style="margin:8px 0 0">Même échauffement que le programme de Jallal, avec la version adaptée à l’épaule quand c’est indiqué.</p></div>`;

    // Ateliers
    html += `<div class="section-title">${nx()} · Les ${S.list.length} ateliers · ${W.rounds} tours</div>
      <div class="card"><p class="small" style="margin:0 0 10px">Enchaîne les ateliers dans l’ordre : <b>${W.work}" de travail</b>, <b>${W.rest}" de récup</b> (le temps de passer à l’atelier suivant), puis <b>${tSec(W.br)}</b> de récup à la fin de chaque tour. Le chrono annonce chaque atelier et bipe à mi-parcours et sur les 5 dernières secondes.</p>
      <div class="small" style="margin:0 0 6px"><b>Avant de commencer, regarde les ${S.list.length} vidéos :</b></div>
      <div class="vids">${S.list.map((id, i) => { const ex = P.exercises[id], v = ex.video || ex.videoAlt; return v ? `<a class="video" href="${v}" target="_blank" rel="noopener">▶ ${i + 1}. ${esc(ex.name.replace(/\s*\(.*\)/, ''))}</a>` : `<span class="pill grey">${i + 1}. ${esc(ex.name)} : pas de vidéo</span>`; }).join('')}</div>
      <button class="btn block" data-timer="circuit">▶ Lancer le chrono des ateliers · ${mins(P.duration(C))}</button>${log.circuitSec ? `<div class="muted small" style="margin-top:6px">Ateliers chronométrés : ${mmss(log.circuitSec)}</div>` : ''}</div>`;
    S.list.forEach((id, i) => {
      const ex = P.exercises[id], last = lastNote(id, key);
      const vid = ex.video || ex.videoAlt;
      html += `<div class="card ex"><div class="head"><span class="num">${i + 1}</span><h3>${esc(ex.name)}</h3>${vid ? `<a class="video" href="${vid}" target="_blank" rel="noopener">▶ Vidéo</a>` : ''}</div>
        <div class="muted small">${esc(ex.muscles)}</div>
        <div class="dose">${shoulderTag(ex)}<span class="pill grey">${ex.kind === 'cardio' ? 'Cardio' : ex.kind === 'gainage' ? 'Gainage' : 'Renfo'}</span></div>
        ${ex.caution ? `<div class="caution">⚠︎ ${esc(ex.caution)}</div>` : ''}
        <details><summary>Consignes et alternative</summary><ul>${ex.cues.map((c) => `<li>${esc(c)}</li>`).join('')}<li><i>Variante plus facile ou si le matériel est pris : ${esc(ex.alt)}</i></li></ul>${ex.video && ex.videoAlt ? `<div style="margin-top:6px"><a href="${ex.videoAlt}" target="_blank" rel="noopener" class="small">Autre vidéo de démonstration</a></div>` : ''}</details>
        ${last ? `<div class="suggest">Dernière fois (${shortKey(last.key)}) : ${esc(last.v)}</div>` : ''}
        <input type="text" data-exnote="${id}" value="${esc(log.ex[id] ?? '')}" placeholder="${ex.kind === 'cardio' ? 'Calories, distance, niveau…' : ex.kind === 'gainage' ? 'Variante, ressenti…' : 'Charge, variante, nombre de répétitions…'}" autocomplete="off"></div>`;
    });

    // Finisher
    if (F) {
      const fin = S.finisher;
      html += `<div class="section-title">${nx()} · Finisher</div><div class="card"><h3>${esc(fin.name)} · ${mins(P.duration(F))}</h3><p class="muted" style="margin:4px 0 10px">${esc(fin.how)}</p>
        <button class="btn block light" data-timer="finisher">▶ Lancer le chrono du finisher</button>${log.finisherSec ? `<div class="muted small" style="margin-top:6px">Finisher chronométré : ${mmss(log.finisherSec)}</div>` : ''}</div>`;
    }

    // Cardio à part
    const cl = log.cardio || {};
    html += `<div class="section-title">${nx()} · Cardio vélo · ${esc(B.title)}</div>${p20() ? '' : testCard()}<div class="card">
      <div class="muted small">Semaine ${w} : ${esc(P.bikeAim[w - 1])}. ${p20() ? `Zones réglées sur ton test de 20 min : <b>${p20()} W</b>.` : 'Fais d’abord le test de 20 min pour connaître tes watts.'}</div>
      <ul class="plain">${P.bikeLines(B).map((l) => `<li>${esc(l)}</li>`).join('')}</ul>
      <details><summary>Tes zones de puissance</summary>${zonesTable()}</details>
      <button class="btn block" data-timer="cardio">▶ Lancer le chrono vélo · ${caMin} min</button>${log.cardioSec ? `<div class="muted small" style="margin-top:6px">Vélo chronométré : ${mmss(log.cardioSec)}</div>` : ''}
      <label class="f">Watts moyens sur le cardio</label><input type="number" inputmode="numeric" data-cardio="watts" value="${esc(cl.watts ?? '')}" placeholder="ex. 90" style="font-size:22px;font-weight:700">
      <div class="grid2">
        <div><label class="f">Distance (km)</label><input type="number" inputmode="decimal" step="0.1" data-cardio="distance" value="${esc(cl.distance ?? '')}"></div>
        <div><label class="f">Calories</label><input type="number" inputmode="numeric" data-cardio="kcal" value="${esc(cl.kcal ?? '')}"></div>
        <div><label class="f">FC moyenne (bpm)</label><input type="number" inputmode="numeric" data-cardio="hrAvg" value="${esc(cl.hrAvg ?? '')}" placeholder="facultatif"></div>
      </div></div>`;

    // Retour au calme
    html += `<div class="section-title">${nx()} · Retour au calme</div><div class="card"><ul class="plain">${S.cooldown.map((x) => `<li>${esc(x)}</li>`).join('')}</ul><div class="muted small">Étirements doux, sans douleur, en respirant lentement.</div></div>`;

    // Bilan de séance
    const a = log.after || {};
    const scale = (field, val, from = 0) => `<div class="rpe">${Array.from({ length: 11 - from }, (_, i) => i + from).map((n) => `<button data-after="${field}|${n}" class="${val === n ? 'on' : ''}">${n}</button>`).join('')}</div>`;
    html += `<div class="section-title">${nx()} · Comment ça s’est passé ?</div><div class="card">
      <label class="f">Effort ressenti sur la séance (1 = très facile, 10 = maximal) · visé : ${W.rpe}/10</label>${scale('rpe', a.rpe, 1)}
      <label class="f">Douleur au dos (0 = aucune)</label>${scale('back', a.back)}
      <label class="f">Douleur à l’épaule (0 = aucune)</label>${scale('shoulder', a.shoulder)}
      <label class="f">Forme / énergie (10 = au top)</label>${scale('energy', a.energy)}
      <label class="f">Notes (ateliers difficiles, variantes, ressentis…)</label><textarea data-after-notes>${esc(a.notes ?? '')}</textarea>
      <div id="painWarn"></div>
      <label class="f">Date de la séance</label><input type="date" data-date value="${esc(log.date || today())}">
      <div style="margin-top:14px"><button class="btn block" data-finish>${isDone(key) ? 'Mettre à jour la séance' : 'Terminer la séance ✓'}</button></div>
    </div>`;

    view.innerHTML = html;
    painWarn(key);

    view.oninput = (ev) => {
      const t = ev.target, L = getLog(key);
      if (t.dataset.exnote) L.ex[t.dataset.exnote] = t.value;
      else if (t.dataset.cardio) L.cardio[t.dataset.cardio] = t.value;
      else if (t.dataset.setting) { state.settings[t.dataset.setting] = t.value; save(); return; }
      else if ('afterNotes' in t.dataset) L.after.notes = t.value;
      else if ('date' in t.dataset) L.date = t.value;
      else return;
      save();
    };
    view.onclick = (ev) => {
      const b = ev.target.closest('button'); if (!b) return;
      const L = () => getLog(key);
      if (b.dataset.warm) { const Wm = L().warm; Wm[b.dataset.warm] = !Wm[b.dataset.warm]; b.classList.toggle('on'); b.textContent = Wm[b.dataset.warm] ? '✓' : ''; save(); }
      else if (b.dataset.timer) startTimer(b.dataset.timer, key);
      else if (b.dataset.after) { const [f, n] = b.dataset.after.split('|'); const A = L().after; A[f] = A[f] === +n ? null : +n; b.parentElement.querySelectorAll('button').forEach((x) => x.classList.toggle('on', x === b && A[f] != null)); save(); painWarn(key); }
      else if ('finish' in b.dataset) { const Lg = L(); Lg.status = 'done'; Lg.date = Lg.date || today(); save(); toast('Séance enregistrée 👏'); location.hash = 'home'; }
    };
  }
  function painWarn(key) {
    const a = state.logs[key]?.after || {}, el = $('#painWarn'); if (!el) return;
    const high = Math.max(a.back ?? 0, a.shoulder ?? 0);
    el.innerHTML = high > 3 ? `<div class="caution" style="margin-top:10px">Douleur supérieure à 3/10 : à la prochaine séance, prendre la variante plus facile de l’atelier en cause et ne pas augmenter les charges. Si la douleur persiste le lendemain ou s’aggrave, en parler au kiné ou au médecin.</div>` : '';
  }

  // ---------- Écran : historique ----------
  function renderHistory() {
    titleEl.textContent = 'Historique';
    const done = P.order.filter(isDone);
    let html = `<div class="card"><h2>${done.length} séance${done.length > 1 ? 's' : ''} terminée${done.length > 1 ? 's' : ''}</h2><div class="muted small">Touchez une séance pour la revoir ou la corriger.</div></div>`;
    if (done.length > 1) html += `<div class="card chart"><h3>Effort ressenti par séance (1-10)</h3>${lineSvg([{ name: 'Effort', color: '#0f766e', pts: done.map((k) => [P.order.indexOf(k), state.logs[k].after?.rpe]).filter((p) => p[1] != null) }], 10)}</div>
      <div class="card chart"><h3>Vélo : watts moyens par séance</h3>${lineSvg([{ name: 'Watts', color: '#d97706', pts: done.map((k) => [P.order.indexOf(k), num(state.logs[k].cardio?.watts)]).filter((p) => p[1] != null) }], niceMax(Math.max(10, ...done.map((k) => num(state.logs[k].cardio?.watts) || 0)) * 1.15))}</div>
      <div class="card chart"><h3>Douleurs et forme (0-10)</h3>${lineSvg([{ name: 'Dos', color: '#dc2626', pts: done.map((k) => [P.order.indexOf(k), state.logs[k].after?.back]).filter((p) => p[1] != null) }, { name: 'Épaule', color: '#7c3aed', pts: done.map((k) => [P.order.indexOf(k), state.logs[k].after?.shoulder]).filter((p) => p[1] != null) }, { name: 'Forme', color: '#059669', pts: done.map((k) => [P.order.indexOf(k), state.logs[k].after?.energy]).filter((p) => p[1] != null) }], 10)}</div>`;
    for (const k of done.slice().reverse()) {
      const L = state.logs[k], a = L.after || {};
      html += `<div class="card sess done" data-go="s/${k}" style="padding:12px 14px"><div class="badge">✓</div><div class="meta"><div><b>${sessLabel(k)}</b> · ${frDate(L.date)}</div><div class="muted small">effort ${a.rpe ?? '–'}/10${L.circuitSec ? ` · ateliers ${mmss(L.circuitSec)}` : ''}${L.cardio?.watts ? ` · vélo ${L.cardio.watts} W` : ''}${L.cardio?.distance ? ` · ${fmt(num(L.cardio.distance))} km` : ''} · dos ${a.back ?? '–'}/10 · épaule ${a.shoulder ?? '–'}/10</div></div><div class="chev">›</div></div>`;
    }
    if (!done.length) html += `<div class="card muted">Aucune séance terminée pour l’instant.</div>`;
    view.innerHTML = html;
  }
  function niceMax(v) { if (!(v > 0)) return 1; const p = 10 ** Math.floor(Math.log10(v)); return (Math.ceil((v / p) * 2) / 2) * p; }
  // Petit graphique SVG (x = numéro de séance)
  function lineSvg(series, yMax) {
    const W = 340, H = 170, l = 34, r = 10, t = 10, b = 26, n = P.order.length;
    if (!series.some((s) => s.pts.length)) return '<div class="muted small">Pas encore de données.</div>';
    const X = (i) => l + (i / (n - 1)) * (W - l - r), Y = (v) => H - b - (v / yMax) * (H - t - b);
    let g = '';
    for (let k = 0; k <= 4; k++) { const v = (yMax * k) / 4; g += `<line x1="${l}" x2="${W - r}" y1="${Y(v)}" y2="${Y(v)}" stroke="currentColor" opacity=".12"/><text x="${l - 4}" y="${Y(v) + 4}" font-size="10" text-anchor="end" fill="currentColor" opacity=".6">${Math.round(v)}</text>`; }
    for (let i = 0; i < n; i++) g += `<text x="${X(i)}" y="${H - 8}" font-size="8" text-anchor="middle" fill="currentColor" opacity=".6">${P.order[i].replace('-', '')}</text>`;
    for (const s of series) {
      if (!s.pts.length) continue;
      g += `<polyline fill="none" stroke="${s.color}" stroke-width="2.5" points="${s.pts.map((p) => `${X(p[0])},${Y(p[1])}`).join(' ')}"/>`;
      g += s.pts.map((p) => `<circle cx="${X(p[0])}" cy="${Y(p[1])}" r="3.5" fill="${s.color}"/>`).join('');
    }
    const legend = series.map((s) => `<span style="margin-right:12px"><span class="zone" style="background:${s.color}"></span>${s.name}</span>`).join('');
    return `<svg viewBox="0 0 ${W} ${H}" role="img">${g}</svg><div class="small muted">${legend}</div>`;
  }

  // ---------- Écran : bilan ----------
  let testTab = 'initial';
  function renderTests() {
    titleEl.textContent = 'Bilan';
    const Tt = state.tests[testTab];
    let html = `<div class="card"><h2>Bilan de départ et bilan final</h2><p class="muted" style="margin:4px 0 10px">Mêmes conditions les deux fois : même heure, même box, même vélo. Tests musculaires pendant les séances ${P.testKeys.initial.replace('-', '·')} et ${P.testKeys.final.replace('-', '·')}, après l’échauffement.</p>
      <div class="row"><button class="btn sm ${testTab === 'initial' ? '' : 'ghost'}" data-tt="initial">Départ (S1)</button><button class="btn sm ${testTab === 'final' ? '' : 'ghost'}" data-tt="final">Final (S${P.nWeeks})</button></div></div><div class="card">`;
    for (const f of P.tests) html += `<label class="f">${esc(f.label)}${f.unit ? ` (${f.unit})` : ''}</label><input type="${f.type === 'date' ? 'date' : 'number'}" ${f.type === 'date' ? '' : 'inputmode="decimal" step="any"'} data-test="${f.id}" value="${esc(Tt[f.id] ?? '')}">${f.help ? `<div class="muted small" style="margin-top:3px">${esc(f.help)}</div>` : ''}`;
    html += `</div><div class="card"><h3>Comparaison</h3>${compareTable()}</div>`;
    html += `<div class="card"><h3>Exporter</h3><p class="muted" style="margin:4px 0 10px">Le bilan PDF contient les tests avant/après, l’évolution de l’effort et des douleurs, les charges notées sur chaque atelier et la proposition de suite.</p>
      <button class="btn block" data-export="pdf">Exporter le bilan PDF</button>
      <div class="row" style="margin-top:8px"><button class="btn light sm" data-export="csv">Tableau CSV (Excel)</button><button class="btn light sm" data-export="json">Sauvegarde complète</button></div></div>`;
    view.innerHTML = html;
    view.oninput = (ev) => { const t = ev.target; if (t.dataset.test) { state.tests[testTab][t.dataset.test] = t.value; save(); const c = view.querySelector('.cmp-wrap'); if (c) c.outerHTML = compareTable(); } };
    view.onclick = (ev) => { const b = ev.target.closest('button'); if (!b) return; if (b.dataset.tt) { testTab = b.dataset.tt; renderTests(); } if (b.dataset.export) exportData(b.dataset.export); };
  }
  function compareTable() {
    const I = state.tests.initial, Fi = state.tests.final;
    let rows = '';
    for (const f of P.tests) {
      if (f.type === 'date') continue;
      const a = num(I[f.id]), b = num(Fi[f.id]);
      let ev = '–', cls = '';
      if (a != null && b != null) { const d = b - a; ev = `${d > 0 ? '+' : ''}${fmt(d)}${a ? ` (${d > 0 ? '+' : ''}${fmt((d / a) * 100, 0)} %)` : ''}`; if (f.better === 'up') cls = d > 0 ? 'up' : d < 0 ? 'down' : ''; if (f.better === 'down') cls = d < 0 ? 'up' : d > 0 ? 'down' : ''; }
      rows += `<tr><td>${esc(f.label)}</td><td>${fmt(a)}</td><td>${fmt(b)}</td><td class="${cls}">${ev}</td></tr>`;
    }
    return `<div class="cmp-wrap"><table class="cmp"><tr><th></th><th>Départ</th><th>Final</th><th>Évolution</th></tr>${rows}</table></div>`;
  }

  // ---------- Exports ----------
  function deliver(blob, filename, title) {
    const file = new File([blob], filename, { type: blob.type });
    if (navigator.canShare && navigator.canShare({ files: [file] })) { navigator.share({ files: [file], title }).catch(() => {}); return; }
    const url = URL.createObjectURL(blob), a = document.createElement('a');
    a.href = url; a.download = filename; document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 30000);
  }
  function csv() {
    const rows = [['Séance', 'Date', 'Atelier', 'Charge / variante / résultat', 'Temps ateliers', 'Temps finisher', 'Vélo watts moyens', 'Vélo distance (km)', 'Vélo calories', 'FC moyenne', 'Effort séance', 'Douleur dos', 'Douleur épaule', 'Forme', 'Notes']];
    for (const k of P.order) {
      const L = state.logs[k]; if (!L) continue;
      const a = L.after || {}, s = k.split('-')[1];
      const c = L.cardio || {};
      const tail = [L.circuitSec ? mmss(L.circuitSec) : '', L.finisherSec ? mmss(L.finisherSec) : '', c.watts ?? '', c.distance ?? '', c.kcal ?? '', c.hrAvg ?? '', a.rpe ?? '', a.back ?? '', a.shoulder ?? '', a.energy ?? ''];
      P.sessions[s].list.forEach((id, i) => rows.push([shortKey(k), L.date || '', P.exercises[id].name, L.ex[id] || '', ...tail, i === 0 ? a.notes || '' : '']));
    }
    rows.push([]); rows.push(['Puissance test 20 min (W)', p20() || '']); rows.push(['Test', 'Départ', 'Final']);
    for (const f of P.tests) rows.push([f.label + (f.unit ? ` (${f.unit})` : ''), state.tests.initial[f.id] || '', state.tests.final[f.id] || '']);
    return '﻿' + rows.map((r) => r.map((v) => { v = String(v ?? ''); if (/^-?\d+\.\d+$/.test(v)) v = v.replace('.', ','); return /[;"\n]/.test(v) ? `"${v.replace(/"/g, '""')}"` : v; }).join(';')).join('\n');
  }
  function exportData(kind) {
    const stamp = today();
    if (kind === 'csv') return deliver(new Blob([csv()], { type: 'text/csv' }), `STL-Comeback-cycle2-${stamp}.csv`, 'STL Come-back – données');
    if (kind === 'json') return deliver(new Blob([JSON.stringify(state, null, 1)], { type: 'application/json' }), `STL-Comeback-cycle2-sauvegarde-${stamp}.json`, 'STL Come-back – sauvegarde');
    if (kind === 'old') { try { return deliver(new Blob([localStorage.getItem(OLD_KEY)], { type: 'application/json' }), `STL-Comeback-cycle1-sauvegarde.json`, 'STL Come-back – cycle 1'); } catch (e) { return toast('Ancien cycle introuvable'); } }
    if (kind === 'pdf') {
      if (!window.jspdf) return toast('Connexion nécessaire une première fois pour le PDF');
      try { deliver(buildReport(state, { p20: p20(), watts }), `STL-Comeback-bilan-cycle2-${stamp}.pdf`, 'STL Come-back – bilan'); }
      catch (e) { console.error(e); toast('Erreur pendant la création du PDF'); }
    }
  }

  // ---------- Écran : infos & réglages ----------
  function renderInfos() {
    titleEl.textContent = 'Infos';
    const Se = state.settings;
    let html = `<div class="card"><h2>Réglages</h2>
      <label class="f">Prénom (affiché dans l’app et le bilan)</label><input type="text" data-setting="name" value="${esc(Se.name)}" placeholder="Prénom">
</div>`;
    html += testCard().replace('<h3>Test vélo de 20 min</h3>', '<h3>Test vélo de 20 min et zones de puissance</h3>') + `<div class="card"><h2>Zones de puissance vélo</h2><div class="muted small">Mêmes règles que le programme cardio de Jallal : base = 95 % de la puissance moyenne du test de 20 min.</div><div id="zt">${zonesTable()}</div></div>`;
    html += `<div class="card"><h2>Sécurité</h2><ul class="plain">${P.safety.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div>`;
    html += `<div class="card"><h2>Pourquoi cette organisation ?</h2><ul class="plain">${P.why.map(([t, x]) => `<li><b>${esc(t)}</b> : ${esc(x)}</li>`).join('')}</ul></div>`;
    for (const n of P.next) html += `<div class="card"><h2>Et après ? ${esc(n.title)}</h2><ul class="plain">${n.points.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div>`;
    html += `<div class="card"><h2>Sources</h2><ul class="plain">${P.sources.map((s) => `<li><a href="${s.u}" target="_blank" rel="noopener">${esc(s.t)}</a></li>`).join('')}</ul><div class="muted small">Ce programme ne remplace pas un avis médical.</div></div>`;
    html += `<div class="card"><h2>Données</h2><p class="muted small" style="margin:0 0 10px">Les données restent sur ce téléphone. Fais une sauvegarde de temps en temps.</p>
      <div class="row wrap"><button class="btn light sm" data-x="json">Sauvegarder</button><label class="btn light sm" style="margin:0">Restaurer<input type="file" accept="application/json,.json" data-restore hidden></label><button class="btn ghost sm" data-x="reset" style="color:var(--danger)">Tout effacer</button></div>
      ${hasOld() ? `<p class="muted small" style="margin:12px 0 6px">Le cycle 1 (musculation + vélo) est conservé sur ce téléphone.</p><button class="btn ghost sm" data-x="old">Exporter le cycle 1</button>` : ''}</div>`;
    view.innerHTML = html;
    view.oninput = (ev) => { const t = ev.target; if (t.dataset.setting) { state.settings[t.dataset.setting] = t.value; save(); const z = $('#zt'); if (z) z.innerHTML = zonesTable(); } };
    view.onclick = (ev) => {
      const b = ev.target.closest('button'); if (!b) return;
      if (b.dataset.x === 'json') exportData('json');
      if (b.dataset.x === 'old') exportData('old');
      if (b.dataset.x === 'reset' && confirm('Effacer toutes les séances et tous les tests du cycle 2 ? (fais une sauvegarde avant)')) { const keep = state.settings; state = blank(); state.settings = keep; save(); renderInfos(); toast('Données effacées'); }
    };
    view.onchange = (ev) => {
      const t = ev.target; if (!('restore' in t.dataset) || !t.files[0]) return;
      t.files[0].text().then((txt) => { const d = JSON.parse(txt); if (!d.logs || !d.tests || d.cycle !== 2) throw new Error(); state = d; save(); toast('Sauvegarde restaurée'); renderInfos(); }).catch(() => toast('Fichier non reconnu (sauvegarde du cycle 2 attendue)'));
    };
  }

  // Liens internes (data-go)
  document.addEventListener('click', (ev) => { const g = ev.target.closest('[data-go]'); if (g && !ev.target.closest('button:not([data-go])')) location.hash = g.dataset.go; });

  if ('serviceWorker' in navigator && location.protocol !== 'file:') navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' }).then((r) => r.update()).catch(() => {});
  route();
})();
