/* =====================================================================
   WAREHOUSE MASTER — Core Engine
   Storage · Settings · Levels/XP · Players · Teams · Session · Badges
   Timer · Game Shell (HUD, scoring, results)
   © Sayed Abdelghany | Supply Chain Excellence — All Rights Reserved
   ===================================================================== */
(function () {
  'use strict';
  const WM = (window.WM = window.WM || {});

  /* ---------------- Utilities ---------------- */
  const U = (WM.U = {
    $: (s, r = document) => r.querySelector(s),
    $$: (s, r = document) => Array.from(r.querySelectorAll(s)),
    esc: (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])),
    shuffle(a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; },
    sample(a, n) { return U.shuffle(a).slice(0, n); },
    clone: (o) => (o === undefined ? undefined : JSON.parse(JSON.stringify(o))),
    fmt(s) { s = Math.max(0, Math.ceil(s)); const m = Math.floor(s / 60); return m ? m + ':' + String(s % 60).padStart(2, '0') : String(s); },
    uid: () => Math.random().toString(36).slice(2, 10),
    pct: (a, b) => (b ? Math.round((a / b) * 100) : 0),
    rand: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),
    letter: (i) => 'ABCDEFGH'[i],
    /** Items closest to the requested level first (exact, then ±1, then the rest). */
    byLevel(arr, level, n) {
      const exact = U.shuffle(arr.filter((x) => x.l === level));
      const near = U.shuffle(arr.filter((x) => Math.abs(x.l - level) === 1));
      const rest = U.shuffle(arr.filter((x) => Math.abs(x.l - level) > 1));
      return exact.concat(near, rest).slice(0, n);
    },
  });
  const esc = U.esc;

  /* ---------------- Events ---------------- */
  const listeners = {};
  WM.on = (e, f) => (listeners[e] = listeners[e] || []).push(f);
  WM.emit = (e, d) => (listeners[e] || []).forEach((f) => f(d));

  /* ---------------- Storage adapter ----------------
     All persistence goes through these three methods. A future online,
     multi-device version can swap this adapter for a shared-session backend
     (e.g. Firebase / Supabase) without changing any game code.            */
  const Store = (WM.Store = {
    prefix: 'wm_',
    get(k, d) {
      try { const v = localStorage.getItem(this.prefix + k); if (v != null) return JSON.parse(v); } catch (e) { /* ignore */ }
      return typeof d === 'function' ? d() : U.clone(d);
    },
    set(k, v) { try { localStorage.setItem(this.prefix + k, JSON.stringify(v)); } catch (e) { /* storage full / private mode */ } },
    del(k) { try { localStorage.removeItem(this.prefix + k); } catch (e) { /* ignore */ } },
  });

  /* ---------------- Settings ---------------- */
  const DEFAULTS = {
    timers: { basic: 20, intermediate: 30, advanced: 45, decision: 60, simulation: 90, team: 45, classroom: 30, escape: 480 },
    points: [10, 15, 20, 30, 40], // base points per level
    penalty: 0, // points deducted for a wrong answer
    speedBonus: 50, // max % extra for a fast correct answer
    levelXP: [0, 300, 800, 1600, 2800],
    override: false, // trainer unlock of all levels & games
    arabic: true,
    pin: '',
    sound: true, // click & answer sounds
    effects: true, // confetti, animations
    luckyEvery: 3, // lucky spin after this many correct answers in a row (0 = off)
  };
  WM.Settings = {
    defaults: DEFAULTS,
    get() {
      const s = Store.get('settings', {});
      const o = Object.assign(U.clone(DEFAULTS), s);
      o.timers = Object.assign({}, DEFAULTS.timers, s.timers || {});
      return o;
    },
    save(s) { Store.set('settings', s); WM.emit('settings', s); },
    reset() { const pin = this.get().pin; Store.del('settings'); if (pin) this.save(Object.assign(this.get(), { pin })); },
  };

  /* ---------------- Levels ---------------- */
  WM.LEVELS = [
    { n: 1, name: 'Warehouse Trainee', ar: 'متدرب مستودع', desc: 'Basic receiving, storage and inventory concepts.' },
    { n: 2, name: 'Warehouse Operator', ar: 'مشغّل مستودع', desc: 'Picking, packing, FIFO, FEFO and basic discrepancies.' },
    { n: 3, name: 'Warehouse Supervisor', ar: 'مشرف مستودع', desc: 'Team productivity, KPIs, planning and problem solving.' },
    { n: 4, name: 'Warehouse Manager', ar: 'مدير مستودع', desc: 'Cost, space, accuracy and decisions under pressure.' },
    { n: 5, name: 'Warehouse Master', ar: 'خبير المستودعات', desc: 'Simulations, crises, continuity and strategy.' },
  ];
  WM.levelOf = (xp) => { const t = WM.Settings.get().levelXP; let l = 1; t.forEach((v, i) => { if (xp >= v) l = i + 1; }); return l; };
  WM.levelInfo = (xp) => {
    const t = WM.Settings.get().levelXP; const l = WM.levelOf(xp);
    const cur = t[l - 1], next = l < 5 ? t[l] : null;
    return { l, name: WM.LEVELS[l - 1].name, cur, next, toNext: next ? next - xp : 0, pct: next ? Math.max(0, Math.min(100, Math.round(((xp - cur) / (next - cur)) * 100))) : 100 };
  };
  /** Highest level this player may play (trainer override unlocks all). */
  WM.maxLevelFor = (pid) => { if (WM.Settings.get().override) return 5; const p = WM.Players.get(pid); return p ? WM.levelOf(p.xp) : 1; };

  /* ---------------- Players ---------------- */
  const Players = (WM.Players = {
    all() { return Store.get('players', []); },
    saveAll(a) { Store.set('players', a); },
    get(id) { return this.all().find((p) => p.id === id) || null; },
    current() { return this.get(Store.get('currentPlayer', null)); },
    setCurrent(id) { Store.set('currentPlayer', id); WM.emit('player'); },
    create(name) {
      name = String(name || '').trim().slice(0, 30);
      if (!name) return null;
      const ex = this.all().find((p) => p.name.toLowerCase() === name.toLowerCase());
      if (ex) { this.setCurrent(ex.id); return ex; }
      const p = { id: U.uid(), name, xp: 0, correct: 0, wrong: 0, time: 0, answers: 0, streak: 0, bestStreak: 0, fast: 0, badges: [], topics: {}, games: {}, sims: [], created: Date.now() };
      const a = this.all(); a.push(p); this.saveAll(a); this.setCurrent(p.id);
      return p;
    },
    update(p) { const a = this.all(); const i = a.findIndex((x) => x.id === p.id); if (i >= 0) a[i] = p; else a.push(p); this.saveAll(a); },
    remove(id) { this.saveAll(this.all().filter((p) => p.id !== id)); if (Store.get('currentPlayer', null) === id) this.setCurrent(null); },
    resetStats() {
      this.saveAll(this.all().map((p) => Object.assign(p, { xp: 0, correct: 0, wrong: 0, time: 0, answers: 0, streak: 0, bestStreak: 0, fast: 0, badges: [], topics: {}, games: {}, sims: [] })));
      WM.emit('player');
    },
  });

  /* ---------------- Teams ---------------- */
  WM.Teams = {
    get() { return Store.get('teams', ['Team Alpha', 'Team Bravo']); },
    set(names) { const n = names.map((x) => String(x || '').trim().slice(0, 24)).filter(Boolean).slice(0, 4); if (n.length) Store.set('teams', n); },
  };

  /* ---------------- Training session (live stats) ---------------- */
  const newSession = () => ({ started: Date.now(), teams: {}, topics: {}, cats: {}, games: {} });
  WM.Session = {
    get() { return Store.get('session', newSession); },
    reset() { Store.set('session', newSession()); WM.emit('session'); },
    add(r) {
      const s = this.get();
      const bump = (obj, k) => { const o = (obj[k] = obj[k] || { c: 0, w: 0 }); r.ok ? o.c++ : o.w++; };
      if (r.counted) { if (r.topic) bump(s.topics, r.topic); if (r.cat) bump(s.cats, r.cat); if (r.game) bump(s.games, r.game); }
      if (r.team) {
        const t = (s.teams[r.team] = s.teams[r.team] || { score: 0, c: 0, w: 0, time: 0, n: 0, level: 1 });
        t.score += r.pts || 0; t.level = Math.max(t.level || 1, r.level || 1);
        if (r.counted) { r.ok ? t.c++ : t.w++; t.time += r.used || 0; t.n++; }
      }
      Store.set('session', s); WM.emit('session');
    },
  };

  /* ---------------- Results log ---------------- */
  WM.Results = {
    all() { return Store.get('results', []); },
    add(rows) { Store.set('results', this.all().concat(rows).slice(-3000)); },
    clear() { Store.del('results'); },
  };

  /* ---------------- Badges ---------------- */
  WM.BADGES = [
    { id: 'first', name: 'First Step', desc: 'Answer your first question correctly', icon: 'check' },
    { id: 'streak5', name: 'Hot Streak', desc: '5 correct answers in a row', icon: 'fire' },
    { id: 'speed', name: 'Lightning Fast', desc: '10 correct answers in under 5 seconds', icon: 'bolt' },
    { id: 'perfect', name: 'Perfect Round', desc: 'Finish a game (5+ answers) with no mistakes', icon: 'star' },
    { id: 'detective', name: 'Master Detective', desc: 'Score 80%+ in Inventory Detective', icon: 'search' },
    { id: 'hunter', name: 'Eagle Eye', desc: 'Find every mistake in a Mistake Hunter scene', icon: 'eye' },
    { id: 'simall', name: 'Simulation Specialist', desc: 'Complete all 5 warehouse simulations', icon: 'sim' },
    { id: 'century', name: 'Century', desc: '100 correct answers in total', icon: 'trophy' },
    { id: 'lvl2', name: 'Operator Rank', desc: 'Reach Level 2 — Warehouse Operator', icon: 'medal' },
    { id: 'lvl3', name: 'Supervisor Rank', desc: 'Reach Level 3 — Warehouse Supervisor', icon: 'medal' },
    { id: 'lvl4', name: 'Manager Rank', desc: 'Reach Level 4 — Warehouse Manager', icon: 'medal' },
    { id: 'lvl5', name: 'Warehouse Master', desc: 'Reach Level 5 — Warehouse Master', icon: 'crown' },
  ];
  WM.giveBadge = (p, id) => {
    if (!p || p.badges.includes(id)) return false;
    p.badges.push(id);
    const b = WM.BADGES.find((x) => x.id === id);
    if (b) { WM.toast(`Badge earned: <b>${esc(b.name)}</b>`, 'badge'); WM.emit('badge', b); }
    return true;
  };

  function applyToPlayer(pid, r) {
    const p = Players.get(pid); if (!p) return;
    const before = WM.levelOf(p.xp);
    p.xp = Math.max(0, p.xp + (r.pts || 0) * (r.pts > 0 ? 1 : 0));
    if (r.counted) {
      p.answers++; p.time += r.used || 0;
      if (r.ok) { p.correct++; p.streak++; p.bestStreak = Math.max(p.bestStreak, p.streak); if (r.total && r.used < 5) p.fast++; }
      else { p.wrong++; p.streak = 0; }
      if (r.topic) { const t = (p.topics[r.topic] = p.topics[r.topic] || { c: 0, w: 0 }); r.ok ? t.c++ : t.w++; }
      if (r.ok) WM.giveBadge(p, 'first');
      if (p.streak >= 5) WM.giveBadge(p, 'streak5');
      if (p.fast >= 10) WM.giveBadge(p, 'speed');
      if (p.correct >= 100) WM.giveBadge(p, 'century');
    }
    const after = WM.levelOf(p.xp);
    if (after > before) {
      WM.toast(`Level up! You are now <b>${esc(WM.LEVELS[after - 1].name)}</b>`, 'level');
      for (let l = 2; l <= after; l++) WM.giveBadge(p, 'lvl' + l);
      setTimeout(() => WM.emit('levelup', { p, level: after }), 400);
    }
    Players.update(p); WM.emit('player');
  }

  /** Bonus XP outside a game (e.g. daily lucky spin). */
  WM.addXP = (pid, pts) => applyToPlayer(pid, { pts, counted: false });

  /* ---------------- UI helpers ---------------- */
  const ICONS = {
    warehouse: 'M3 21V9l9-5 9 5v12M7 21v-7h10v7M7 17.5h10',
    user: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21a8 8 0 0 1 16 0',
    team: 'M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM2 20a7 7 0 0 1 14 0M16 4.3a3.5 3.5 0 0 1 0 6.4M18.5 13.5A6.5 6.5 0 0 1 22 20',
    screen: 'M3 4h18v12H3zM8 20h8M12 16v4',
    sim: 'M12 2l9 5v10l-9 5-9-5V7zM12 12l9-5M12 12v10M12 12L3 7',
    quiz: 'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zM9.2 9a2.9 2.9 0 1 1 4 2.7c-.7.3-1.2 1-1.2 1.8v.5M12 17.2v.3',
    search: 'M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM21 21l-5-5',
    clock: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 7v5l3 2',
    alert: 'M12 3l10 18H2zM12 10v4M12 17.2v.3',
    chart: 'M4 20V11M10 20V5M16 20v-7M22 20H2',
    box: 'M3 7l9-4 9 4-9 4zM3 7v10l9 4 9-4V7M12 11v10',
    truck: 'M1 6h13v10H1zM14 10h4l3 3v3h-7zM5.5 19.5a1.8 1.8 0 1 0 0-.1M17.5 19.5a1.8 1.8 0 1 0 0-.1',
    grid: 'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
    wheel: 'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zM12 2v20M2 12h20M4.9 4.9l14.2 14.2M19.1 4.9L4.9 19.1',
    trophy: 'M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0zM17 6h3v2a3 3 0 0 1-3 3M7 6H4v2a3 3 0 0 0 3 3',
    lock: 'M5 11h14v10H5zM8 11V7a4 4 0 0 1 8 0v4',
    unlock: 'M5 11h14v10H5zM8 11V7a4 4 0 0 1 7.5-2',
    check: 'M5 12.5l4.5 4.5L19 7.5',
    x: 'M6 6l12 12M18 6L6 18',
    pause: 'M8 5v14M16 5v14',
    play: 'M7 5l12 7-12 7z',
    restart: 'M3 12a9 9 0 1 0 2.6-6.4L3 8M3 3v5h5',
    eye: 'M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12zM12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z',
    expand: 'M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5',
    exit: 'M10 17l-5-5 5-5M5 12h11M14 4h6v16h-6',
    sliders: 'M4 6h9M17 6h3M4 12h3M11 12h9M4 18h11M19 18h1M15 4v4M9 10v4M17 16v4',
    download: 'M12 3v12M7 10l5 5 5-5M4 21h16',
    star: 'M12 3l2.8 5.7 6.2.9-4.5 4.4 1 6.2L12 17.3l-5.5 2.9 1-6.2L3 9.6l6.2-.9z',
    fire: 'M12 2c1.5 3.5 6 5.5 6 11a6 6 0 0 1-12 0c0-2.8 1.6-4.6 3-6.5.6 1.6 1.4 2.6 2.6 3 .2-2.6-.4-4.7.4-7.5z',
    bolt: 'M13 2L4 14h7l-1 8 9-12h-7z',
    door: 'M5 21V3h11v18M16 21h4M12.5 12v.3M2 21h3',
    home: 'M3 11l9-8 9 8M5 9.5V21h14V9.5',
    list: 'M8 6h13M8 12h13M8 18h13M3.5 6v.2M3.5 12v.2M3.5 18v.2',
    medal: 'M8 2l4 6 4-6M12 22a6 6 0 1 0 0-12 6 6 0 0 0 0 12zM12 13.5v5',
    crown: 'M3 8l4 4 5-7 5 7 4-4-2 11H5zM5 21h14',
    tag: 'M3 12V3h9l9 9-9 9zM7.5 7.5v.2',
    menu: 'M3 6h18M3 12h18M3 18h18',
    plus: 'M12 5v14M5 12h14',
    minus: 'M5 12h14',
    key: 'M15 7a4 4 0 1 1-3.9 4.9L3 20v1h3v-2h2v-2h2l1.1-1.1A4 4 0 0 1 15 7zM16.5 9.5v.2',
    print: 'M6 9V3h12v6M6 18H4v-7h16v7h-2M7 14h10v7H7z',
    hint: 'M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z',
    flag: 'M5 21V4M5 4h12l-2 4 2 4H5',
  };
  WM.icon = (n, size = 20) => `<svg class="ico i-${n}" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${ICONS[n] || ICONS.box}"/></svg>`;

  WM.toast = (html, type = 'info') => {
    const box = U.$('#toasts'); if (!box) return;
    const t = document.createElement('div');
    t.className = 'toast ' + type;
    t.innerHTML = html;
    box.appendChild(t);
    setTimeout(() => t.classList.add('out'), 3200);
    setTimeout(() => t.remove(), 3700);
  };
  WM.topicName = (t) => (WM.TOPICS[t] ? WM.TOPICS[t].en : t || '');
  WM.arabic = (t) => (t && WM.Settings.get().arabic ? `<p class="ar" dir="rtl" lang="ar">${esc(t)}</p>` : '');
  WM.feedback = (ok, title, pts, e, ar, extra = '') => `
    <div class="fb ${ok === true ? 'ok' : ok === 'mid' ? 'mid' : 'bad'}">
      <div class="fb-head">${WM.icon(ok === true ? 'check' : ok === 'mid' ? 'alert' : 'x', 18)}<strong>${esc(title)}</strong>${pts != null ? `<span class="pts">${pts > 0 ? '+' : ''}${pts} pts</span>` : ''}</div>
      ${extra}${e ? `<p>${esc(e)}</p>` : ''}${WM.arabic(ar)}
    </div>`;
  WM.table = (t, cls = '') => `<div class="table-wrap"><table class="tbl ${cls}"><thead><tr>${t.head.map((h) => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${t.rows.map((r) => `<tr>${r.map((c) => `<td>${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
  WM.toggleFullscreen = () => {
    const d = document, el = d.documentElement;
    if (!(d.fullscreenElement || d.webkitFullscreenElement)) { const f = el.requestFullscreen || el.webkitRequestFullscreen; if (f) f.call(el); else WM.toast('Full screen is not supported on this browser.', 'warn'); }
    else { const f = d.exitFullscreen || d.webkitExitFullscreen; if (f) f.call(d); }
  };
  document.addEventListener('fullscreenchange', () => document.body.classList.toggle('fs', !!document.fullscreenElement));

  /* ---------------- Timer ---------------- */
  class Timer {
    constructor(onTick, onEnd) { this.onTick = onTick; this.onEnd = onEnd; this.iv = null; this.total = 0; this.left = 0; this.running = false; }
    start(sec) {
      this.stop(); this.total = sec; this.left = sec; this.running = true; this.last = performance.now();
      this.iv = setInterval(() => this._t(), 100); this.onTick(this.left, this.total);
    }
    _t() {
      if (!this.running) return;
      const now = performance.now(); this.left -= (now - this.last) / 1000; this.last = now;
      if (this.left <= 0) { this.left = 0; this.stop(); this.onTick(0, this.total); this.onEnd(); return; }
      this.onTick(this.left, this.total);
    }
    pause() { this.running = false; }
    resume() { if (this.iv && this.left > 0) { this.last = performance.now(); this.running = true; } }
    stop() { clearInterval(this.iv); this.iv = null; this.running = false; }
    get active() { return !!this.iv; }
    get used() { return Math.max(0, this.total - this.left); }
  }
  WM.Timer = Timer;

  /* ---------------- Categories & registry ---------------- */
  WM.CATS = {
    individual: { title: 'Individual Games', code: 'A', icon: 'user', desc: 'Each trainee plays independently and earns personal XP, levels and badges.' },
    team: { title: 'Team Competition', code: 'B', icon: 'team', desc: '2–4 teams take turns on one shared trainer screen with a live leaderboard.' },
    classroom: { title: 'Classroom Games', code: 'C', icon: 'screen', desc: 'Projector-ready games the trainer runs while the whole class takes part.' },
    sim: { title: 'Simulation Lab', code: 'D', icon: 'sim', desc: 'Hands-on simulations: receiving, cycle counting, picking, storage and dispatch.' },
  };
  WM.GAMES = {}; WM.GAME_ORDER = [];
  WM.register = (def) => { WM.GAMES[def.id] = def; WM.GAME_ORDER.push(def.id); };
  WM.gamesIn = (cat) => WM.GAME_ORDER.map((id) => WM.GAMES[id]).filter((g) => g.cat === cat);

  WM.timerFor = (cfg, game, lvl) => {
    if (cfg.timer > 0) return cfg.timer;
    const t = WM.Settings.get().timers; const k = game.timerKey || 'auto';
    if (k === 'auto') { const l = lvl || cfg.level; return l <= 2 ? t.basic : l === 3 ? t.intermediate : t.advanced; }
    return t[k] || 30;
  };
  WM.timerLabel = (game) => {
    const t = WM.Settings.get().timers; const k = game.timerKey || 'auto';
    return k === 'auto' ? `Auto by difficulty (${t.basic}/${t.intermediate}/${t.advanced}s)` : `${t[k]}s`;
  };

  /* ---------------- Game Shell ---------------- */
  class Shell {
    constructor(game, cfg, parts) {
      this.game = game; this.cfg = cfg; this.level = cfg.level || 1;
      this.parts = parts.map((p) => Object.assign({ score: 0, correct: 0, wrong: 0, times: [], topicMiss: {} }, p));
      this.turn = 0; this.paused = false; this.done = false; this.dead = false; this.onReveal = null;
      this.timer = new Timer((l, t) => this._tick(l, t), () => { const f = this._onEnd; this._onEnd = null; if (f && !this.dead) f(); });
      this.mount();
    }
    get modeLabel() { return { individual: 'Individual', team: this.parts.length > 1 ? `${this.parts.length} Teams` : 'Team' }[this.cfg.mode] || 'Class'; }
    levelText() { if (this.game.noLevel) return 'Progressive difficulty'; const L = WM.LEVELS[this.level - 1]; return `Level ${L.n} · ${L.name}`; }
    mount() {
      const g = this.game; const app = U.$('#app');
      app.innerHTML = `
      <section class="game cat-${g.cat}">
        <div class="hud card">
          <div class="hud-info">
            <div class="hud-icon">${WM.icon(g.icon, 26)}</div>
            <div><h2>${esc(g.title)}</h2><div class="hud-meta"><span id="hudMode">${esc(this.modeLabel)}</span> · <span id="hudLevel">${esc(this.levelText())}</span></div></div>
          </div>
          <div class="hud-timer idle" id="hudTimer" title="Remaining time">
            <svg viewBox="0 0 44 44"><circle class="trk" cx="22" cy="22" r="19"/><circle class="val" cx="22" cy="22" r="19"/></svg><span>–</span>
          </div>
          <div class="hud-ctrl">
            <button class="btn icon" data-hud="pause" title="Pause / resume (P)">${WM.icon('pause')}</button>
            <button class="btn icon" data-hud="reveal" title="Reveal answer (trainer)" disabled>${WM.icon('eye')}</button>
            <button class="btn icon" data-hud="restart" title="Restart game">${WM.icon('restart')}</button>
            <button class="btn icon" data-hud="fs" title="Full screen (F)">${WM.icon('expand')}</button>
            <button class="btn icon" data-hud="exit" title="Exit game">${WM.icon('exit')}</button>
          </div>
        </div>
        <div class="hud-scores" id="hudScores"></div>
        <div class="progress"><div class="progress-bar"><i id="hudBar"></i></div><span id="hudProg"></span></div>
        <div class="stage" id="stage"></div>
        <div class="pause-ov hidden" id="pauseOv"><div class="card"><h2>${WM.icon('pause', 28)} Game paused</h2><p class="muted">The timer is stopped.</p><button class="btn primary" data-hud="pause">${WM.icon('play')} Resume</button></div></div>
      </section>`;
      this.root = U.$('.game', app); this.stage = U.$('#stage', app);
      this.root.addEventListener('click', (e) => { const b = e.target.closest('[data-hud]'); if (b && !b.disabled) this.action(b.dataset.hud); });
      this.renderScores();
    }
    action(a) {
      if (a === 'pause') return this.togglePause();
      if (a === 'reveal') { if (this.onReveal && !this.paused) this.onReveal(); return; }
      if (a === 'fs') return WM.toggleFullscreen();
      if (a === 'restart') { if (confirm('Restart this game? Current progress in this game will be lost.')) WM.launch(this.cfg); return; }
      if (a === 'exit') { if (this.done || confirm('Exit this game? Points already earned are kept.')) location.hash = '#/cat/' + this.game.cat; }
    }
    togglePause() {
      if (this.done) return;
      this.paused = !this.paused;
      U.$('#pauseOv').classList.toggle('hidden', !this.paused);
      if (this.paused) this.timer.pause(); else this.timer.resume();
    }
    set onReveal(f) { this._rev = f; const b = this.root && U.$('[data-hud="reveal"]', this.root); if (b) b.disabled = !f; }
    get onReveal() { return this._rev; }
    setLevel(l) { this.level = l; const el = U.$('#hudLevel'); if (el) el.textContent = this.levelText(); }
    _tick(left, total) {
      const el = U.$('#hudTimer'); if (!el) return;
      el.classList.remove('idle');
      U.$('span', el).textContent = U.fmt(left);
      const c = 2 * Math.PI * 19; const v = U.$('.val', el);
      v.style.strokeDasharray = c; v.style.strokeDashoffset = c * (1 - (total ? left / total : 0));
      el.classList.toggle('warn', left <= Math.min(10, total * 0.25) && left > 0);
      el.classList.toggle('over', left <= 0);
    }
    startTimer(sec, onEnd) { this._onEnd = onEnd; this.timer.start(sec); if (this.paused) this.timer.pause(); }
    stopTimer() { const u = this.timer.active ? this.timer.used : this.timer.total; this.timer.stop(); this._onEnd = null; return Math.round(u * 10) / 10; }
    setProgress(i, n, label) {
      const bar = U.$('#hudBar'); if (bar) bar.style.width = U.pct(i, n) + '%';
      const p = U.$('#hudProg'); if (p) p.textContent = label || `Round ${i + 1} of ${n}`;
    }
    setTurn(i) { this.turn = i; this.renderScores(); }
    renderScores() {
      const box = U.$('#hudScores'); if (!box) return;
      box.innerHTML = this.parts.map((p, i) => {
        let sub = `${p.correct} ✓ · ${p.wrong} ✗`;
        if (p.playerId) { const pl = Players.get(p.playerId); if (pl) { const li = WM.levelInfo(pl.xp); sub = `L${li.l} ${li.name} · ${pl.xp} XP`; } }
        return `<div class="score-chip ${i === this.turn && this.parts.length > 1 ? 'active' : ''}"><span class="nm">${esc(p.name)}</span><span class="sc">${p.score}</span><span class="sub">${esc(sub)}</span></div>`;
      }).join('');
    }
    /** Award (or deduct) points.  fraction: 1 = fully correct, 0 = wrong, between = partial credit. */
    award(pi, o) {
      const s = WM.Settings.get(); const p = this.parts[pi]; if (!p) return 0;
      const level = o.level || this.level; const base = s.points[level - 1] || 10;
      const frac = Math.max(0, Math.min(1, o.fraction == null ? 1 : o.fraction));
      const ok = frac >= 0.999; const used = o.used || 0; const total = o.total || 0;
      let pts;
      if (o.pts != null) pts = o.pts;
      else if (frac > 0) { pts = base * frac; if (ok && total > 0 && s.speedBonus > 0) pts += base * (s.speedBonus / 100) * Math.max(0, (total - used) / total); }
      else pts = o.noPenalty ? 0 : -s.penalty;
      pts = Math.round(pts);
      p.score += pts; ok ? p.correct++ : p.wrong++; p.times.push(used);
      if (!ok && o.topic) p.topicMiss[o.topic] = (p.topicMiss[o.topic] || 0) + 1;
      const rec = { pts, ok, used, total, topic: o.topic, level, counted: true, cat: this.game.cat, game: this.game.id };
      if (p.playerId) applyToPlayer(p.playerId, rec);
      WM.Session.add(Object.assign({ team: this.teamKey(p) }, rec));
      this.renderScores();
      return pts;
    }
    /** Extra points that are not an answer (bonuses, hint costs). */
    bonus(pi, pts, label) {
      const p = this.parts[pi]; if (!p || !pts) return;
      p.score += pts;
      if (p.playerId) applyToPlayer(p.playerId, { pts, counted: false });
      WM.Session.add({ team: this.teamKey(p), pts, counted: false, level: this.level });
      this.renderScores();
      if (label) WM.toast(`${esc(p.name)}: ${pts > 0 ? '+' : ''}${pts} pts — ${esc(label)}`, pts > 0 ? 'good' : 'warn');
    }
    teamKey(p) { return this.cfg.mode === 'individual' || p.whole ? null : p.name; }
    destroy() { this.dead = true; this.timer.stop(); }
    finish(o = {}) {
      if (this.done) return; this.done = true; this.timer.stop(); this.onReveal = null;
      const g = this.game, cfg = this.cfg;
      const rows = this.parts.map((p) => {
        const n = p.correct + p.wrong;
        const avg = p.times.length ? p.times.reduce((a, b) => a + b, 0) / p.times.length : 0;
        const repeats = Object.values(p.topicMiss).reduce((a, v) => a + Math.max(0, v - 1), 0);
        const perf = n ? Math.max(0, U.pct(p.correct, n) - Math.min(20, repeats * 5)) : 0;
        return { p, n, avg, perf, repeats };
      });
      const date = new Date().toISOString();
      WM.Results.add(rows.map((r) => ({ date, game: g.title, category: WM.CATS[g.cat].title, mode: cfg.mode, level: g.noLevel ? 'Mixed' : this.level, name: r.p.name, score: r.p.score, correct: r.p.correct, wrong: r.p.wrong, avgTime: +r.avg.toFixed(1), performance: r.perf })));
      let xpLine = '';
      if (cfg.mode === 'individual' && this.parts[0].playerId) {
        const pl = Players.get(this.parts[0].playerId);
        if (pl) {
          const r = rows[0];
          if (r.n >= 5 && r.p.wrong === 0) WM.giveBadge(pl, 'perfect');
          (o.badges || []).forEach((b) => WM.giveBadge(pl, b));
          pl.games[g.id] = Math.max(pl.games[g.id] || 0, r.p.score);
          if (g.cat === 'sim' && !pl.sims.includes(g.id)) pl.sims.push(g.id);
          if (pl.sims.length >= 5) WM.giveBadge(pl, 'simall');
          Players.update(pl);
          const li = WM.levelInfo(pl.xp);
          xpLine = `<div class="xp-line"><span>${esc(pl.name)} · Level ${li.l} — ${esc(li.name)} · ${pl.xp} XP</span><div class="progress-bar"><i style="width:${li.pct}%"></i></div><small>${li.next ? `${li.toNext} XP to ${esc(WM.LEVELS[li.l].name)}` : 'Maximum level reached'}</small></div>`;
        }
      }
      const sorted = rows.slice().sort((a, b) => b.p.score - a.p.score);
      let headline, sub;
      if (rows.length > 1) {
        const top = sorted[0]; const tie = sorted.filter((r) => r.p.score === top.p.score);
        headline = tie.length > 1 ? `It’s a tie: ${tie.map((r) => esc(r.p.name)).join(' & ')}` : `${esc(top.p.name)} wins!`;
        sub = `Winning score: ${top.p.score} points`;
      } else {
        const r = rows[0];
        headline = o.headline || `${esc(r.p.name)}: ${r.p.score} points`;
        sub = o.sub || `Performance ${r.perf}% · ${rating(r.perf)}`;
      }
      const miss = {};
      this.parts.forEach((p) => Object.entries(p.topicMiss).forEach(([t, v]) => (miss[t] = (miss[t] || 0) + v)));
      const missList = Object.entries(miss).sort((a, b) => b[1] - a[1]).slice(0, 4);
      U.$('#app').innerHTML = `
      <section class="results">
        <div class="card results-hero">
          <div class="hero-badge">${WM.icon(rows.length > 1 ? 'trophy' : 'medal', 34)}</div>
          <p class="eyebrow">${esc(g.title)} · ${esc(this.levelText())}</p>
          <h1>${headline}</h1>
          <p class="muted">${esc(sub)}</p>
          ${xpLine}
        </div>
        ${o.extraHtml || ''}
        <div class="card">
          <h3>${WM.icon('list')} Results summary</h3>
          <div class="table-wrap"><table class="tbl">
            <thead><tr><th>#</th><th>${cfg.mode === 'individual' ? 'Player' : 'Team'}</th><th>Points</th><th>Correct</th><th>Incorrect</th><th>Avg. time</th><th>Performance</th><th>Rating</th></tr></thead>
            <tbody>${sorted.map((r, i) => `<tr class="${i === 0 && rows.length > 1 ? 'win' : ''}"><td>${i + 1}</td><td><b>${esc(r.p.name)}</b></td><td><b>${r.p.score}</b></td><td>${r.p.correct}</td><td>${r.p.wrong}</td><td>${r.avg.toFixed(1)}s</td><td>${r.perf}%</td><td><span class="pill ${pillCls(r.perf)}">${rating(r.perf)}</span></td></tr>`).join('')}</tbody>
          </table></div>
          <p class="small muted">Performance = accuracy, reduced by 5% for each repeated mistake in the same subject (max −20%).</p>
        </div>
        ${missList.length ? `<div class="card"><h3>${WM.icon('flag')} Subjects to review</h3><ul class="review">${missList.map(([t, v]) => `<li><span>${esc(WM.topicName(t))}</span><span class="ar-inline" dir="rtl" lang="ar">${esc(WM.TOPICS[t] ? WM.TOPICS[t].ar : '')}</span><b>${v} mistake${v > 1 ? 's' : ''}</b></li>`).join('')}</ul></div>` : ''}
        <div class="actions center">
          <button class="btn primary" id="rAgain">${WM.icon('restart')} Play again</button>
          <a class="btn" href="#/leaderboard">${WM.icon('trophy')} Leaderboard</a>
          <a class="btn" href="#/cat/${g.cat}">${WM.icon('grid')} More games</a>
        </div>
      </section>`;
      U.$('#rAgain').onclick = () => WM.launch(cfg);
      window.scrollTo(0, 0);
    }
  }
  const rating = (p) => (p >= 90 ? 'Excellent' : p >= 75 ? 'Good' : p >= 50 ? 'Needs practice' : 'Needs retraining');
  const pillCls = (p) => (p >= 90 ? 'good' : p >= 75 ? 'info' : p >= 50 ? 'warn' : 'bad');
  WM.rating = rating; WM.pillCls = pillCls;
  WM.Shell = Shell;

  /* ---------------- Launch ---------------- */
  WM.launch = (cfg) => {
    const game = WM.GAMES[cfg.game]; if (!game) return;
    let parts;
    if (cfg.mode === 'individual') {
      const p = Players.get(cfg.playerId);
      if (!p) { WM.toast('Please choose or create a player first.', 'warn'); location.hash = '#/play/' + cfg.game; return; }
      parts = [{ name: p.name, playerId: p.id }];
    } else if (game.contestant) {
      parts = [{ name: cfg.contestant || 'Whole Class', whole: !cfg.contestant || cfg.contestant === 'Whole Class' }];
    } else {
      parts = (cfg.teams && cfg.teams.length ? cfg.teams : WM.Teams.get()).map((n) => ({ name: n }));
    }
    if (WM.activeShell) WM.activeShell.destroy();
    const shell = new Shell(game, cfg, parts);
    WM.activeShell = shell; WM.lastCfg = cfg;
    if (location.hash !== '#/game') location.hash = '#/game';
    window.scrollTo(0, 0);
    try { game.start(shell, cfg); } catch (err) { console.error(err); shell.stage.innerHTML = `<div class="card"><h3>Something went wrong</h3><p>${esc(err.message)}</p></div>`; }
  };

  document.addEventListener('keydown', (e) => {
    const s = WM.activeShell; if (!s || s.dead || s.done) return;
    if (/input|select|textarea/i.test(e.target.tagName)) return;
    if (e.key === 'p' || e.key === 'P') s.togglePause();
    if (e.key === 'f' || e.key === 'F') WM.toggleFullscreen();
  });
})();
