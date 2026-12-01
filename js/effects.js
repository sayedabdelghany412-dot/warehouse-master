/* =====================================================================
   WAREHOUSE MASTER — Effects: sounds, celebrations, level themes,
   lucky spin, level-up overlay, installable app (PWA)
   © Sayed Abdelghany | Supply Chain Excellence — All Rights Reserved
   ===================================================================== */
(function () {
  'use strict';
  const WM = window.WM, U = WM.U;
  const AR = WM.lang === 'ar';
  const L = (en, ar) => (AR ? ar : en);
  const S = () => WM.Settings.get();
  const fxOn = () => S().effects && !matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------------- Sounds (generated, no audio files) ---------------- */
  let ctx = null;
  function ac() {
    if (!ctx) { const C = window.AudioContext || window.webkitAudioContext; if (!C) return null; ctx = new C(); }
    if (ctx.state === 'suspended') ctx.resume();
    return ctx;
  }
  function tone(f, dur = 0.12, type = 'sine', vol = 0.12, delay = 0, slide = 0) {
    const c = ac(); if (!c) return;
    const t = c.currentTime + delay; const o = c.createOscillator(); const g = c.createGain();
    o.type = type; o.frequency.setValueAtTime(f, t);
    if (slide) o.frequency.exponentialRampToValueAtTime(Math.max(40, f + slide), t + dur);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.012); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g); g.connect(c.destination); o.start(t); o.stop(t + dur + 0.03);
  }
  const SFX = {
    click() { tone(700, 0.05, 'triangle', 0.05); },
    correct() { [523, 659, 784].forEach((f, i) => tone(f, 0.16, 'triangle', 0.12, i * 0.07)); tone(1047, 0.35, 'sine', 0.1, 0.21); },
    partial() { tone(587, 0.12, 'triangle', 0.1); tone(740, 0.2, 'triangle', 0.09, 0.09); },
    wrong() { tone(233, 0.22, 'sawtooth', 0.05, 0, -90); tone(175, 0.3, 'sawtooth', 0.045, 0.12, -60); },
    tick() { tone(950, 0.05, 'square', 0.04); },
    coin() { tone(988, 0.08, 'square', 0.05); tone(1319, 0.25, 'square', 0.05, 0.08); },
    spin() { tone(1400 + Math.random() * 200, 0.025, 'triangle', 0.04); },
    win() { [523, 659, 784, 1047, 784, 1047, 1319].forEach((f, i) => tone(f, 0.22, 'triangle', 0.11, i * 0.11)); },
    levelup() { [392, 523, 659, 784, 1047, 1319].forEach((f, i) => tone(f, 0.24, 'sine', 0.12, i * 0.09)); },
    badge() { [880, 1175, 1568].forEach((f, i) => tone(f, 0.2, 'sine', 0.09, i * 0.07)); },
    whoosh() { tone(260, 0.3, 'sine', 0.05, 0, 700); },
  };
  WM.sfx = (n) => { if (!S().sound) return; try { if (SFX[n]) SFX[n](); } catch (e) { /* audio unavailable */ } };

  /* ---------------- pointer position (bursts start where you click) ---------------- */
  let lastX = innerWidth / 2, lastY = innerHeight / 2;
  document.addEventListener('pointerdown', (e) => {
    lastX = e.clientX; lastY = e.clientY;
    if (e.target.closest('button, a.btn, .opt, .dec-opt, .hs, .sku, .zone, .rcell, .loc, tr[data-id], .game-card, .cat-card, .chip-btn, .prod')) WM.sfx('click');
  }, true);

  /* ---------------- Confetti ---------------- */
  let cv = null, cx = null, parts = [], raf = null;
  const size = () => { if (cv) { cv.width = innerWidth * devicePixelRatio; cv.height = innerHeight * devicePixelRatio; cx.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0); } };
  function palette() { const cs = getComputedStyle(document.body); return [cs.getPropertyValue('--lv').trim() || '#49647D', cs.getPropertyValue('--lv-dark').trim() || '#172B43', '#D6A64B', '#5E9C76', '#F3E3B8', '#FFFFFF']; }
  function confetti(n = 60, x = lastX, y = lastY, spread = 11, up = 11) {
    if (!fxOn()) return;
    if (!cv) { cv = document.createElement('canvas'); cv.className = 'fx-canvas'; document.body.appendChild(cv); cx = cv.getContext('2d'); addEventListener('resize', size); size(); }
    const col = palette();
    for (let i = 0; i < n; i++) {
      const a = Math.random() * Math.PI * 2; const sp = Math.random() * spread;
      parts.push({ x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - up * Math.random() - 3, r: 4 + Math.random() * 5, c: col[i % col.length], rot: Math.random() * 6, vr: (Math.random() - 0.5) * 0.4, life: 0, max: 70 + Math.random() * 50, sq: Math.random() < 0.6 });
    }
    if (!raf) raf = requestAnimationFrame(loop);
  }
  function loop() {
    cx.clearRect(0, 0, innerWidth, innerHeight);
    parts = parts.filter((p) => p.life < p.max && p.y < innerHeight + 30);
    parts.forEach((p) => {
      p.vy += 0.32; p.vx *= 0.985; p.x += p.vx; p.y += p.vy; p.rot += p.vr; p.life++;
      cx.save(); cx.globalAlpha = Math.max(0, 1 - p.life / p.max); cx.translate(p.x, p.y); cx.rotate(p.rot); cx.fillStyle = p.c;
      if (p.sq) cx.fillRect(-p.r / 2, -p.r / 3, p.r, p.r * 0.66); else { cx.beginPath(); cx.arc(0, 0, p.r / 2, 0, 7); cx.fill(); }
      cx.restore();
    });
    raf = parts.length ? requestAnimationFrame(loop) : null;
    if (!raf) cx.clearRect(0, 0, innerWidth, innerHeight);
  }
  function fireworks() {
    if (!fxOn()) return;
    [[0.25, 0.3], [0.75, 0.3], [0.5, 0.22], [0.35, 0.45], [0.65, 0.45]].forEach(([fx, fy], i) => setTimeout(() => confetti(70, innerWidth * fx, innerHeight * fy, 13, 6), i * 260));
  }
  WM.confetti = confetti; WM.fireworks = fireworks;

  /* ---------------- floating text & flashes ---------------- */
  function floatText(text, cls = '', x = lastX, y = lastY) {
    if (!fxOn()) return;
    const d = document.createElement('div'); d.className = 'fx-float ' + cls; d.textContent = text;
    d.style.left = Math.min(innerWidth - 60, Math.max(60, x)) + 'px'; d.style.top = Math.max(70, y - 20) + 'px';
    document.body.appendChild(d); setTimeout(() => d.remove(), 1400);
  }
  function flash(kind) {
    const st = document.querySelector('.stage'); if (!st || !fxOn()) return;
    st.classList.remove('fx-good', 'fx-bad'); void st.offsetWidth; st.classList.add(kind === 'good' ? 'fx-good' : 'fx-bad');
    setTimeout(() => st.classList.remove('fx-good', 'fx-bad'), 700);
  }
  function bumpScores() { document.querySelectorAll('.score-chip.active .sc, .hud-scores .score-chip:only-child .sc').forEach((el) => { el.classList.remove('bump'); void el.offsetWidth; el.classList.add('bump'); }); }

  /* ---------------- Level colour themes ---------------- */
  function applyTheme(l) { document.body.dataset.lvl = String(Math.max(1, Math.min(5, l || 1))); }
  function themeFromPlayer() { const p = WM.Players.current(); applyTheme(p ? WM.levelOf(p.xp) : 1); }
  WM.applyTheme = applyTheme;

  /* ---------------- Lucky spin ---------------- */
  const SEGS = [5, 10, 0, 15, 25, 10, 50, 20];
  let spinning = false;
  WM.luckySpin = function (o = {}) {
    return new Promise((resolve) => {
      spinning = true;
      const col = palette(); const n = SEGS.length; const R = 150, c = 160, a = (2 * Math.PI) / n;
      const segs = SEGS.map((v, k) => {
        const a0 = k * a - Math.PI / 2, a1 = a0 + a, am = a0 + a / 2;
        const lx = c + R * 0.66 * Math.cos(am), ly = c + R * 0.66 * Math.sin(am);
        return `<path d="M${c} ${c} L${c + R * Math.cos(a0)} ${c + R * Math.sin(a0)} A${R} ${R} 0 0 1 ${c + R * Math.cos(a1)} ${c + R * Math.sin(a1)} Z" fill="${v === 0 ? '#8A96A3' : k % 2 ? col[1] : col[0]}" stroke="#fff" stroke-width="3"/>` +
          `<text x="${lx}" y="${ly}" fill="#fff" font-size="${v === 0 ? 15 : 24}" font-weight="800" text-anchor="middle" dominant-baseline="middle" transform="rotate(${(am * 180) / Math.PI + 90} ${lx} ${ly})">${v === 0 ? L('Try again', 'حظ أوفر') : '+' + v}</text>`;
      }).join('');
      const ov = document.createElement('div'); ov.className = 'fx-overlay';
      ov.innerHTML = `<div class="fx-spin-card">
        <div class="fx-spin-title">🎡 ${o.title || L('Lucky Spin!', 'عجلة الحظ!')}</div>
        <p class="fx-spin-sub">${U.esc(o.sub || L('Spin to win bonus points', 'لف العجلة واكسب نقاط إضافية'))}</p>
        <div class="fx-wheel-wrap"><svg viewBox="0 0 320 320" class="fx-wheel"><g class="fx-wheel-g" style="transform-origin:160px 160px">${segs}<circle cx="160" cy="160" r="26" fill="#fff" stroke="#D6A64B" stroke-width="5"/><text x="160" y="161" text-anchor="middle" dominant-baseline="middle" font-size="20">⭐</text></g><path d="M160 4 l-16 30 h32 z" fill="#D6A64B" stroke="#fff" stroke-width="2"/></svg></div>
        <div class="fx-spin-res" aria-live="polite"></div>
        <button class="btn primary lg fx-spin-btn">${L('Spin!', 'لف العجلة!')}</button>
      </div>`;
      document.body.appendChild(ov); WM.sfx('whoosh');
      const btn = ov.querySelector('.fx-spin-btn'), g = ov.querySelector('.fx-wheel-g'), res = ov.querySelector('.fx-spin-res');
      let state = 0, value = 0;
      btn.onclick = () => {
        if (state === 2) { ov.classList.add('out'); setTimeout(() => ov.remove(), 250); spinning = false; resolve(value); return; }
        if (state === 1) return; state = 1; btn.disabled = true;
        const k = U.rand(0, n - 1); value = SEGS[k]; const seg = 360 / n;
        const rot = 360 * 6 + (360 - (k * seg + seg / 2)) + U.rand(-12, 12);
        g.style.transition = 'transform 3.4s cubic-bezier(.12,.7,.15,1)'; g.style.transform = `rotate(${rot}deg)`;
        let t = 40; const tick = () => { if (state !== 1) return; WM.sfx('spin'); t *= 1.13; if (t < 600) setTimeout(tick, t); }; tick();
        setTimeout(() => {
          state = 2; btn.disabled = false; btn.textContent = L('Continue', 'متابعة');
          if (value > 0) { res.innerHTML = `<b>+${value}</b> ${L('bonus points!', 'نقطة إضافية!')}`; WM.sfx('coin'); const r = ov.querySelector('.fx-wheel').getBoundingClientRect(); confetti(90, r.left + r.width / 2, r.top + r.height / 2, 14, 8); }
          else { res.textContent = L('No luck this time — keep going!', 'حظ أوفر المرة الجاية — كمّل!'); WM.sfx('wrong'); }
          btn.focus();
        }, 3500);
      };
      btn.focus();
    });
  };
  function queueSpin(shell, pi) {
    if (spinning || shell.dead || shell.done) return;
    spinning = true;
    const running = shell.timer.running; if (running) shell.timer.pause();
    setTimeout(() => {
      if (shell.dead) { spinning = false; return; }
      const p = shell.parts[pi];
      WM.luckySpin({ sub: L(`${p.name}: ${p.fxStreak} correct in a row! Spin for bonus points.`, `${p.name}: ${p.fxStreak} إجابات صحيحة متتالية! لف العجلة واكسب نقاط إضافية.`) }).then((v) => {
        if (v > 0) shell.bonus(pi, v, L('lucky spin', 'عجلة الحظ'));
        if (running && !shell.paused && !shell.done && !shell.dead) shell.timer.resume();
      });
    }, 900);
  }

  /* ---------------- Level-up & badge celebrations ---------------- */
  WM.on('levelup', ({ level }) => {
    applyTheme(level); WM.sfx('levelup'); fireworks();
    const Lv = WM.LEVELS[level - 1];
    const ov = document.createElement('div'); ov.className = 'fx-overlay fx-levelup';
    ov.innerHTML = `<div class="fx-lvl-card"><div class="fx-lvl-num">${level}</div><p>${L('LEVEL UP!', 'ترقية!')}</p><h2>${U.esc(Lv.name)}</h2><small>${U.esc(Lv.desc)}</small><button class="btn primary">${L('Great!', 'رائع!')}</button></div>`;
    document.body.appendChild(ov);
    const close = () => { ov.classList.add('out'); setTimeout(() => ov.remove(), 250); };
    ov.querySelector('button').onclick = close; setTimeout(close, 4500);
  });
  WM.on('badge', () => { WM.sfx('badge'); confetti(40, innerWidth - 120, innerHeight - 120, 9, 8); });

  /* ---------------- Hook into the game shell ---------------- */
  const P = WM.Shell.prototype;
  const award0 = P.award, bonus0 = P.bonus, finish0 = P.finish, mount0 = P.mount, setLevel0 = P.setLevel, tick0 = P._tick;
  P.award = function (pi, o) {
    const pts = award0.call(this, pi, o);
    const p = this.parts[pi]; if (!p) return pts;
    const frac = o.fraction == null ? 1 : o.fraction; const ok = frac >= 0.999;
    p.fxStreak = ok ? (p.fxStreak || 0) + 1 : 0;
    if (ok) {
      WM.sfx('correct'); confetti(45); flash('good'); bumpScores();
      if (pts > 0) floatText('+' + pts, 'good');
      if (p.fxStreak >= 3) setTimeout(() => floatText(`🔥 ${p.fxStreak} ${L('in a row!', 'متتالية!')}`, 'streak', lastX, lastY - 40), 250);
      const every = +S().luckyEvery || 0;
      if (every > 0 && p.fxStreak % every === 0) queueSpin(this, pi);
    } else if (frac > 0) { WM.sfx('partial'); if (pts > 0) floatText('+' + pts, 'mid'); bumpScores(); }
    else if (!o.noPenalty) { WM.sfx('wrong'); flash('bad'); if (pts < 0) floatText(String(pts), 'bad'); }
    return pts;
  };
  P.bonus = function (pi, pts, label) { bonus0.call(this, pi, pts, label); if (pts > 0) { floatText('+' + pts + ' ⭐', 'bonus', innerWidth / 2, innerHeight / 3); bumpScores(); } };
  P.finish = function (o) {
    const was = this.done; finish0.call(this, o);
    if (!was && this.parts.some((p) => p.score > 0)) { WM.sfx('win'); fireworks(); }
  };
  P.mount = function () { mount0.call(this); applyTheme(this.level); };
  P.setLevel = function (l) { setLevel0.call(this, l); applyTheme(l); };
  P._tick = function (left, total) {
    tick0.call(this, left, total);
    const s = Math.ceil(left); if (s !== this._fxS) { this._fxS = s; if (s > 0 && s <= 5 && total > 6) WM.sfx('tick'); }
  };

  /* ---------------- Header buttons: sound, install app ---------------- */
  let deferred = null;
  const isIOS = /iphone|ipad|ipod/i.test(navigator.userAgent);
  const standalone = matchMedia('(display-mode: standalone)').matches || navigator.standalone;
  function headerButtons() {
    const box = document.querySelector('.top-actions'); if (!box || document.getElementById('sndBtn')) return;
    const snd = document.createElement('button'); snd.className = 'btn icon'; snd.id = 'sndBtn'; snd.setAttribute('data-notr', '');
    const paint = () => { const on = S().sound; snd.textContent = on ? '🔊' : '🔇'; snd.title = on ? L('Sound on', 'الصوت شغّال') : L('Sound off', 'الصوت مقفول'); };
    snd.onclick = () => { const s = S(); s.sound = !s.sound; WM.Settings.save(s); paint(); WM.sfx('click'); };
    paint(); box.insertBefore(snd, box.querySelector('#projBtn'));
    const ins = document.createElement('button'); ins.className = 'btn install-btn hidden'; ins.id = 'installBtn'; ins.setAttribute('data-notr', '');
    ins.textContent = L('📲 Install app', '📲 تثبيت التطبيق');
    ins.onclick = async () => {
      if (deferred) { deferred.prompt(); await deferred.userChoice; deferred = null; ins.classList.add('hidden'); return; }
      const ov = document.createElement('div'); ov.className = 'fx-overlay';
      ov.innerHTML = `<div class="fx-lvl-card"><p style="font-size:2rem;margin:0">📲</p><h2>${L('Install Warehouse Master', 'تثبيت Warehouse Master')}</h2><p>${isIOS ? L('In Safari tap the Share button, then “Add to Home Screen”.', 'في متصفح Safari اضغط زر المشاركة ثم «إضافة إلى الشاشة الرئيسية».') : L('Open the browser menu (⋮) and choose “Install app” or “Add to Home screen”.', 'افتح قائمة المتصفح (⋮) واختر «تثبيت التطبيق» أو «إضافة إلى الشاشة الرئيسية».')}</p><button class="btn primary">${L('OK', 'تمام')}</button></div>`;
      document.body.appendChild(ov); ov.querySelector('button').onclick = () => ov.remove();
    };
    box.insertBefore(ins, box.firstChild);
    if (!standalone && (isIOS || /android/i.test(navigator.userAgent))) ins.classList.remove('hidden');
  }
  addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); deferred = e; const b = document.getElementById('installBtn'); if (b && !standalone) b.classList.remove('hidden'); });
  addEventListener('appinstalled', () => { const b = document.getElementById('installBtn'); if (b) b.classList.add('hidden'); });

  document.addEventListener('DOMContentLoaded', () => {
    headerButtons(); themeFromPlayer();
    document.body.classList.toggle('no-fx', !S().effects);
    if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) navigator.serviceWorker.register('sw.js').catch(() => { /* offline mode unavailable */ });
  });
  addEventListener('hashchange', () => { if (location.hash !== '#/game') setTimeout(themeFromPlayer, 0); });
  WM.on('player', () => { if (location.hash !== '#/game') themeFromPlayer(); });
  WM.on('settings', (s) => document.body.classList.toggle('no-fx', !s.effects));
})();
