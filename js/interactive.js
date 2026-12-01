/* =====================================================================
   WAREHOUSE MASTER — Interactive Games
   FIFO vs FEFO · Mistake Hunter · Spot the Mistake · Pick & Pack
   Space Optimization · Spin the Wheel
   © Sayed Abdelghany | Supply Chain Excellence — All Rights Reserved
   ===================================================================== */
(function () {
  'use strict';
  const WM = window.WM, U = WM.U, D = WM.DATA, esc = U.esc, icon = WM.icon;
  const dt = (s) => { const [y, m, d] = s.split('-').map(Number); return Date.UTC(y, m - 1, d); };
  const days = (a, b) => Math.round((dt(a) - dt(b)) / 864e5);
  const fdate = (s) => (s ? new Date(dt(s)).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric', timeZone: 'UTC' }) : '—');
  const turnBanner = (shell, pi) => (shell.parts.length > 1 ? `<div class="turn-banner">${icon('team', 18)} <b>${esc(shell.parts[pi].name)}</b>, it’s your turn</div>` : '');
  const nextBtn = (last, label = 'Next') => `<div class="q-actions"><button class="btn primary" id="qNext">${last ? 'See results' : label} ${icon('play', 16)}</button></div>`;

  /* =================================================================
     FIFO vs FEFO CHALLENGE
     ================================================================= */
  function solveLots(c) {
    const why = {};
    const elig = c.lots.filter((L) => {
      if (L.status && L.status !== 'OK') { why[L.id] = 'Quality hold — cannot be picked'; return false; }
      if (L.exp) {
        const d = days(L.exp, c.today);
        if (d <= 0) { why[L.id] = 'Expired — must be blocked'; return false; }
        if (c.minLife && d < c.minLife) { why[L.id] = `Only ${d} days left (customer needs ${c.minLife})`; return false; }
      }
      return true;
    });
    elig.sort((a, b) => (c.rule === 'FEFO' ? dt(a.exp) - dt(b.exp) || dt(a.rec) - dt(b.rec) : dt(a.rec) - dt(b.rec)));
    const pick = []; let sum = 0;
    for (const L of elig) { if (sum >= c.qty) { why[L.id] = why[L.id] || 'Not needed — order already covered'; continue; } pick.push(L.id); sum += L.qty; }
    return { pick, why };
  }
  WM.register({
    id: 'fifo', cat: 'individual', icon: 'clock', minLevel: 1, modes: ['individual'], timerKey: 'auto', rounds: 5, roundsLabel: 'Orders', maxRounds: D.fifo.length,
    title: 'FIFO vs FEFO Challenge', desc: 'Pick the correct lots for dispatch using receiving dates, expiry dates, shelf-life rules and quality holds.',
    how: ['Read the rule (FIFO or FEFO), today’s date and any customer shelf-life requirement.', 'Click the lots you would pick until the order quantity is covered.', 'Expired lots and lots on quality hold must never be picked.'],
    start(shell, cfg) {
      const cases = U.byLevel(D.fifo, cfg.level, Math.min(cfg.rounds || 5, D.fifo.length)); let i = 0;
      show();
      function show() {
        if (shell.dead) return;
        if (i >= cases.length) return shell.finish();
        const c = cases[i]; const sel = new Set(); let locked = false; const sol = solveLots(c);
        shell.setProgress(i, cases.length, `Order ${i + 1} of ${cases.length}`); shell.setLevel(c.l);
        shell.stage.innerHTML = `
          <div class="card qcard">
            <div class="q-meta"><span class="tag">${esc(WM.topicName('fifo'))}</span><span class="tag lvl">Level ${c.l}</span></div>
            <div class="fifo-head">
              <div class="rule-badge ${c.rule.toLowerCase()}">${c.rule}</div>
              <div><h3>${esc(c.product)}</h3><p class="muted">${c.rule === 'FIFO' ? 'First In, First Out — oldest receipt first' : 'First Expired, First Out — earliest expiry first'}</p></div>
              <div class="fifo-facts"><span>Today <b>${fdate(c.today)}</b></span><span>Order <b>${c.qty} units</b></span>${c.minLife ? `<span>Customer rule <b>≥ ${c.minLife} days shelf life</b></span>` : ''}</div>
            </div>
            <p class="hint">Click the lots you will pick (in any order) until the order is covered, then confirm.</p>
            <div class="table-wrap"><table class="tbl lots">
              <thead><tr><th></th><th>Lot</th><th>Location</th><th>Received</th><th>Expiry</th><th>Days left</th><th>Qty</th><th>Status</th></tr></thead>
              <tbody>${c.lots.map((L) => { const d = L.exp ? days(L.exp, c.today) : null; return `<tr data-id="${L.id}" tabindex="0"><td><span class="cbox"></span></td><td><b>${L.id}</b></td><td>${L.loc}</td><td>${fdate(L.rec)}</td><td>${fdate(L.exp)}</td><td>${d == null ? '—' : d <= 0 ? '<span class="pill bad">Expired</span>' : d}</td><td>${L.qty}</td><td>${L.status === 'HOLD' ? '<span class="pill warn">QC hold</span>' : '<span class="pill good">Available</span>'}</td></tr>`; }).join('')}</tbody>
            </table></div>
            <div class="alloc"><span>Selected: <b id="aSum">0</b> / ${c.qty} units</span><div class="progress-bar"><i id="aBar"></i></div><button class="btn primary" id="fConfirm">${icon('check', 16)} Confirm pick</button></div>
            <div id="fb"></div>
          </div>`;
        const sec = WM.timerFor(cfg, shell.game, c.l) + 15;
        shell.startTimer(sec, () => submit('timeout'));
        shell.onReveal = () => submit('reveal');
        const upd = () => { const s = c.lots.filter((L) => sel.has(L.id)).reduce((a, L) => a + L.qty, 0); U.$('#aSum').textContent = s; U.$('#aBar').style.width = Math.min(100, U.pct(s, c.qty)) + '%'; };
        U.$$('tr[data-id]', shell.stage).forEach((tr) => {
          const tog = () => { if (locked) return; const id = tr.dataset.id; sel.has(id) ? sel.delete(id) : sel.add(id); tr.classList.toggle('sel', sel.has(id)); upd(); };
          tr.onclick = tog; tr.onkeydown = (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); tog(); } };
        });
        U.$('#fConfirm').onclick = () => (sel.size ? submit() : WM.toast('Select at least one lot.', 'warn'));
        function submit(why) {
          if (locked || shell.dead) return; locked = true; shell.onReveal = null; const used = shell.stopTimer();
          const ok = !why && sel.size === sol.pick.length && sol.pick.every((id) => sel.has(id));
          U.$('#fConfirm').disabled = true;
          U.$$('tr[data-id]', shell.stage).forEach((tr) => { const id = tr.dataset.id; tr.classList.add(sol.pick.includes(id) ? 'right' : sel.has(id) ? 'wrong' : 'muted-row'); });
          const pts = shell.award(0, { fraction: ok ? 1 : 0, level: c.l, topic: 'fifo', used, total: sec, noPenalty: why === 'reveal' });
          const seq = sol.pick.map((id, k) => `<li><b>${k + 1}.</b> ${id}</li>`).join('');
          const excl = Object.entries(sol.why).map(([id, w]) => `<li><b>${id}</b> — ${esc(w)}</li>`).join('');
          const extra = `<div class="two-col"><div><strong>Correct pick sequence</strong><ol class="plain">${seq}</ol></div>${excl ? `<div><strong>Not picked</strong><ul class="plain">${excl}</ul></div>` : ''}</div>`;
          U.$('#fb').innerHTML = WM.feedback(ok, why === 'timeout' ? 'Time is up!' : why === 'reveal' ? 'Answer revealed' : ok ? 'Correct allocation!' : 'Not the right lots.', pts, c.e, '', extra) + nextBtn(i + 1 >= cases.length, 'Next order');
          U.$('#qNext').onclick = () => { i++; show(); };
        }
      }
    },
  });

  /* =================================================================
     SCENE GAMES — Mistake Hunter (individual) & Spot the Mistake (class)
     ================================================================= */
  function runScenes(shell, cfg, scenes, classroom) {
    let si = 0; show();
    function show() {
      if (shell.dead) return;
      if (si >= scenes.length) return shell.finish();
      const sc = scenes[si]; const mistakes = sc.objects.map((o, k) => (o.m ? k : -1)).filter((k) => k >= 0);
      const found = new Set(); const flagged = new Set(); let over = false; let revealed = false; let award = 0;
      shell.setProgress(si, scenes.length, `Scene ${si + 1} of ${scenes.length} — ${sc.title}`); shell.setTurn(classroom ? award : 0);
      shell.stage.innerHTML = `
        <div class="scene-grid">
          <div class="card scene-card">
            <div class="scene-top"><div><h3>${esc(sc.title)}</h3><p class="muted">${esc(sc.intro)}</p></div><div class="found-count"><b id="fc">0</b> / ${mistakes.length} found</div></div>
            ${classroom ? `<div class="buzz-row award-to"><span class="hint">Award points to:</span>${shell.parts.map((p, k) => `<button class="chip-btn ${k === 0 ? 'on' : ''}" data-t="${k}">${esc(p.name)}</button>`).join('')}</div>` : ''}
            <div class="scene-wrap">${WM.renderScene(sc)}</div>
            <p class="small muted">Click (or tap) every place where you see an operational or safety mistake. Clicking correct practice costs points.</p>
          </div>
          <aside class="card found-list"><h4>${icon('search', 18)} Findings</h4><ol id="fl"></ol><div id="fb"></div></aside>
        </div>`;
      const sec = WM.timerFor(cfg, shell.game);
      shell.startTimer(sec, () => end('timeout'));
      shell.onReveal = () => end('reveal');
      U.$$('[data-t]', shell.stage).forEach((b) => (b.onclick = () => { award = +b.dataset.t; shell.setTurn(award); U.$$('[data-t]', shell.stage).forEach((x) => x.classList.toggle('on', x === b)); }));
      U.$$('.hs', shell.stage).forEach((g) => {
        const act = () => {
          if (over || shell.paused) return; const k = +g.dataset.i; const o = sc.objects[k];
          if (o.m) {
            if (found.has(k)) return; found.add(k); g.classList.add('found'); U.$('.mark text', g).textContent = found.size;
            const pts = shell.award(classroom ? award : 0, { fraction: 1, topic: o.t || 'safety', used: shell.timer.used, total: 0 });
            U.$('#fl').insertAdjacentHTML('beforeend', `<li class="ok"><b>${esc(o.name)}</b>${classroom ? ` <span class="who">${esc(shell.parts[award].name)} +${pts}</span>` : ` <span class="who">+${pts}</span>`}<p>${esc(o.e)}</p></li>`);
            U.$('#fc').textContent = found.size;
            if (found.size === mistakes.length) end('all');
          } else {
            if (flagged.has(k)) return; flagged.add(k); g.classList.add('okitem');
            const pts = shell.award(classroom ? award : 0, { fraction: 0, topic: 'safety', used: shell.timer.used, total: 0 });
            U.$('#fl').insertAdjacentHTML('beforeend', `<li class="no"><b>Not a mistake: ${esc(o.name)}</b> <span class="who">${pts ? pts : '0'}</span><p>${esc(o.e)}</p></li>`);
          }
        };
        g.addEventListener('click', act); g.addEventListener('keydown', (e) => { if (e.key === 'Enter') act(); });
      });
      function end(why) {
        if (over || shell.dead) return; over = true; shell.onReveal = null; shell.stopTimer(); revealed = why === 'reveal';
        const missed = mistakes.filter((k) => !found.has(k));
        missed.forEach((k) => { const g = U.$(`.hs[data-i="${k}"]`, shell.stage); g.classList.add('missed'); U.$('#fl').insertAdjacentHTML('beforeend', `<li class="miss"><b>Missed: ${esc(sc.objects[k].name)}</b><p>${esc(sc.objects[k].e)}</p></li>`); });
        if (!classroom) missed.forEach((k) => shell.award(0, { fraction: 0, topic: sc.objects[k].t || 'safety', noPenalty: true }));
        if (!classroom && !missed.length && !revealed) { const pl = WM.Players.get(shell.parts[0].playerId); if (pl) { WM.giveBadge(pl, 'hunter'); WM.Players.update(pl); } }
        U.$('#fb').innerHTML = WM.feedback(!missed.length, why === 'all' ? 'All mistakes found!' : why === 'timeout' ? `Time is up — ${missed.length} missed` : `Revealed — ${missed.length} not found`, null, '', '') + nextBtn(si + 1 >= scenes.length, 'Next scene');
        U.$('#qNext').onclick = () => { si++; show(); };
      }
    }
  }
  WM.register({
    id: 'mistake', cat: 'individual', icon: 'eye', minLevel: 1, modes: ['individual'], timerKey: 'simulation',
    title: 'Warehouse Mistake Hunter', desc: 'Inspect illustrated warehouse scenes and click every operational and safety mistake before time runs out.',
    how: ['Each scene hides several mistakes — and some correct practices.', 'Every mistake found = points. Clicking correct practice = penalty.', 'Find all mistakes in a scene to earn the Eagle Eye badge.'],
    start(shell, cfg) { runScenes(shell, cfg, D.scenes.filter((s) => s.use === 'hunter'), false); },
  });
  WM.register({
    id: 'spot', cat: 'classroom', icon: 'eye', minLevel: 1, modes: ['team'], timerKey: 'simulation',
    title: 'Spot the Mistake', desc: 'Project a warehouse scene. Teams call out mistakes; the trainer clicks each one and awards the team that found it.',
    how: ['Select which team is answering, then click the mistake they named.', 'Clicking a correct practice gives that team a penalty.', 'Reveal shows any mistakes the class missed.'],
    start(shell, cfg) { runScenes(shell, cfg, D.scenes.filter((s) => s.use === 'spot'), true); },
  });

  /* =================================================================
     PICK & PACK CHALLENGE (team)
     ================================================================= */
  const SKUS = [];
  D.catalog.forEach((p, pi) => p.colors.forEach(([cn, hex]) => p.sizes.forEach((sz) => SKUS.push({ sku: `${p.code}-${cn.slice(0, 3).toUpperCase()}-${sz}`, p: pi, name: p.name, color: cn, hex, size: sz }))));
  SKUS.forEach((s, k) => (s.loc = `${'ABCDEF'[s.p]}-${String(1 + (k % 6)).padStart(2, '0')}-${1 + (k % 3)}`));
  WM.register({
    id: 'pickpack', cat: 'team', icon: 'box', minLevel: 1, modes: ['team'], timerKey: 'team', rounds: 2, roundsLabel: 'Orders per team',
    title: 'Pick & Pack Challenge', desc: 'Teams receive customer orders and must pick the exact product, colour, size and quantity. Wrong picks are penalised.',
    how: ['Read the customer order carefully — colour and size matter.', 'Click products on the shelf to add them to the tote; use − / + to adjust.', 'Exact lines score full points; wrong quantity half; wrong SKUs cost points.'],
    start(shell, cfg) {
      const n = shell.parts.length * Math.max(1, cfg.rounds || 2); let i = 0;
      show();
      function show() {
        if (shell.dead) return;
        if (i >= n) return shell.finish();
        const pi = i % shell.parts.length; shell.setTurn(pi); shell.setProgress(i, n, `Order ${i + 1} of ${n}`);
        const lv = cfg.level; const lines = Math.min(5, 1 + Math.ceil(lv / 1.5)); const maxQ = lv <= 2 ? 3 : 5;
        const order = U.sample(SKUS, lines).map((s) => ({ s, q: U.rand(1, maxQ) }));
        const prods = new Set(order.map((o) => o.s.p)); prods.add(U.rand(0, D.catalog.length - 1)); if (lv >= 3) prods.add(U.rand(0, D.catalog.length - 1));
        const shelf = U.shuffle(SKUS.filter((s) => prods.has(s.p)));
        const tote = {}; let locked = false; const oid = 'EC-' + U.rand(10000, 99999);
        shell.stage.innerHTML = `
          <div class="pp-grid">
            <div class="card order-card">
              ${turnBanner(shell, pi)}
              <p class="eyebrow">Customer order ${oid}</p><h3>${esc(U.sample(D.customers, 1)[0])}</h3>
              <ul class="order-lines">${order.map((o) => `<li><span class="sw" style="background:${o.s.hex}"></span><span><b>${esc(o.s.name)}</b> — ${esc(o.s.color)} · Size ${esc(o.s.size)}</span><b class="qty">× ${o.q}</b></li>`).join('')}</ul>
              <h4>${icon('box', 18)} Your tote</h4><ul class="tote" id="tote"><li class="muted">Empty — click products on the shelf.</li></ul>
              <div class="q-actions"><button class="btn primary" id="ppPack">${icon('check', 16)} Pack &amp; ship</button></div>
            </div>
            <div class="card shelf-card"><h4>${icon('grid', 18)} Pick shelf</h4><div class="shelf">${shelf.map((s) => `<button class="sku" data-s="${s.sku}"><span class="sw big" style="background:${s.hex}"></span><b>${esc(s.name)}</b><span>${esc(s.color)} · ${esc(s.size)}</span><code>${s.sku}</code><small>${s.loc}</small></button>`).join('')}</div></div>
          </div>
          <div id="fb"></div>`;
        const sec = WM.timerFor(cfg, shell.game) + lines * 10;
        shell.startTimer(sec, () => pack('timeout'));
        shell.onReveal = () => pack('reveal');
        const renderTote = () => {
          const ks = Object.keys(tote).filter((k) => tote[k] > 0);
          U.$('#tote').innerHTML = ks.length ? ks.map((k) => { const s = SKUS.find((x) => x.sku === k); return `<li><span class="sw" style="background:${s.hex}"></span><span>${esc(s.name)} ${esc(s.color)} ${esc(s.size)}</span><span class="stepper"><button data-m="${k}">−</button><b>${tote[k]}</b><button data-p="${k}">+</button></span></li>`; }).join('') : '<li class="muted">Empty — click products on the shelf.</li>';
          U.$$('[data-m]', shell.stage).forEach((b) => (b.onclick = () => { if (!locked) { tote[b.dataset.m]--; renderTote(); } }));
          U.$$('[data-p]', shell.stage).forEach((b) => (b.onclick = () => { if (!locked) { tote[b.dataset.p]++; renderTote(); } }));
        };
        U.$$('.sku', shell.stage).forEach((b) => (b.onclick = () => { if (locked) return; tote[b.dataset.s] = (tote[b.dataset.s] || 0) + 1; b.classList.add('bump'); setTimeout(() => b.classList.remove('bump'), 250); renderTote(); }));
        U.$('#ppPack').onclick = () => pack();
        function pack(why) {
          if (locked || shell.dead) return; locked = true; shell.onReveal = null; const used = shell.stopTimer(); U.$('#ppPack').disabled = true;
          let earned = 0; const rows = order.map((o) => {
            const got = tote[o.s.sku] || 0; const st = got === o.q ? ['good', 'Correct'] : got > 0 ? ['warn', 'Wrong quantity'] : ['bad', 'Missing'];
            earned += got === o.q ? 1 : got > 0 ? 0.5 : 0;
            return `<tr><td>${esc(o.s.name)} ${esc(o.s.color)} ${esc(o.s.size)}</td><td>${o.q}</td><td>${got}</td><td><span class="pill ${st[0]}">${st[1]}</span></td></tr>`;
          });
          const extras = Object.keys(tote).filter((k) => tote[k] > 0 && !order.some((o) => o.s.sku === k));
          extras.forEach((k) => { const s = SKUS.find((x) => x.sku === k); earned -= 0.5; rows.push(`<tr><td>${esc(s.name)} ${esc(s.color)} ${esc(s.size)}</td><td>0</td><td>${tote[k]}</td><td><span class="pill bad">Wrong item</span></td></tr>`); });
          const frac = why === 'reveal' ? 0 : Math.max(0, earned / order.length);
          const pts = shell.award(pi, { fraction: frac, level: cfg.level, topic: 'picking', used, total: sec, noPenalty: why === 'reveal' });
          const ok = frac >= 0.999;
          U.$('#fb').innerHTML = `<div class="card">${WM.feedback(ok ? true : frac > 0 ? 'mid' : false, why === 'timeout' ? 'Time is up — the order shipped as packed.' : why === 'reveal' ? 'Order revealed' : ok ? 'Perfect order!' : 'Order has errors', pts, 'Pick by SKU code, not by look: colour and size variants are different SKUs. Count quantities before you pack.', 'كل لون ومقاس يعتبر صنفاً مختلفاً؛ تأكد من الكود والكمية قبل التعبئة.', `<div class="table-wrap"><table class="tbl"><thead><tr><th>Line</th><th>Ordered</th><th>Packed</th><th>Result</th></tr></thead><tbody>${rows.join('')}</tbody></table></div>`)}${nextBtn(i + 1 >= n, 'Next order')}</div>`;
          U.$('#qNext').onclick = () => { i++; show(); };
          U.$('#fb').scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }
    },
  });

  /* =================================================================
     WAREHOUSE SPACE OPTIMIZATION (team)
     ================================================================= */
  WM.register({
    id: 'space', cat: 'team', icon: 'grid', minLevel: 1, modes: ['team'], timerKey: 'simulation', rounds: 2, roundsLabel: 'Rounds per team',
    title: 'Warehouse Space Optimization', desc: 'Slot products into the right warehouse zones considering movement, weight, value, hazards, temperature and capacity.',
    how: ['Select a product, then click a zone on the floor plan (or use the drop-down).', 'Each zone holds at most 2 products per round.', 'Best zone = full points, acceptable zone = half points.'],
    start(shell, cfg) {
      const Z = D.space.zones; const n = shell.parts.length * Math.max(1, cfg.rounds || 2); let i = 0; const usedP = new Set();
      show();
      function show() {
        if (shell.dead) return;
        if (i >= n) return shell.finish();
        const pi = i % shell.parts.length; shell.setTurn(pi); shell.setProgress(i, n, `Round ${i + 1} of ${n}`);
        let pool = D.space.products.filter((p) => !usedP.has(p.n)); if (pool.length < 4) { usedP.clear(); pool = D.space.products.slice(); }
        const prods = U.byLevel(pool, cfg.level, cfg.level >= 4 ? 5 : 4); prods.forEach((p) => usedP.add(p.n));
        const asg = {}; let selP = 0; let locked = false;
        shell.stage.innerHTML = `
          <div class="space-grid">
            <div class="card">
              ${turnBanner(shell, pi)}
              <h4>${icon('box', 18)} Products to slot</h4>
              <div class="prod-list">${prods.map((p, k) => `<div class="prod ${k === 0 ? 'on' : ''}" data-k="${k}"><div><b>${esc(p.n)}</b><small>${esc(p.d)}</small></div><select data-k="${k}"><option value="">Choose zone…</option>${Z.map((z) => `<option value="${z.id}">${esc(z.name)}</option>`).join('')}</select></div>`).join('')}</div>
              <div class="q-actions"><button class="btn primary" id="spSubmit">${icon('check', 16)} Submit layout</button></div>
            </div>
            <div class="card"><h4>${icon('grid', 18)} Warehouse floor plan</h4>
              <div class="floorplan"><div class="dockbar in">${icon('truck', 16)} Receiving docks</div>
                <div class="zones">${Z.map((z) => `<button class="zone z-${z.id}" data-z="${z.id}"><b>${esc(z.name)}</b><small>${esc(z.desc)}</small><span class="cap" id="cap-${z.id}">0 / 2</span><span class="zitems" id="zi-${z.id}"></span></button>`).join('')}</div>
                <div class="dockbar out">${icon('truck', 16)} Dispatch docks</div></div>
            </div>
          </div><div id="fb"></div>`;
        const sec = WM.timerFor(cfg, shell.game);
        shell.startTimer(sec, () => submit('timeout'));
        shell.onReveal = () => submit('reveal');
        const count = (z) => Object.values(asg).filter((v) => v === z).length;
        const render = () => {
          Z.forEach((z) => { U.$('#cap-' + z.id).textContent = `${count(z.id)} / 2`; U.$('#zi-' + z.id).innerHTML = Object.keys(asg).filter((k) => asg[k] === z.id).map((k) => `<em>${esc(prods[k].n)}</em>`).join(''); });
          U.$$('.prod', shell.stage).forEach((el) => { const k = el.dataset.k; U.$('select', el).value = asg[k] || ''; el.classList.toggle('done', !!asg[k]); el.classList.toggle('on', +k === selP); });
        };
        const assign = (k, z) => {
          if (locked) return;
          if (z && asg[k] !== z && count(z) >= 2) { WM.toast('That zone is full (2 per round).', 'warn'); render(); return; }
          if (z) asg[k] = z; else delete asg[k];
          const nxt = prods.findIndex((_, j) => !asg[j]); if (nxt >= 0) selP = nxt; render();
        };
        U.$$('.prod', shell.stage).forEach((el) => (el.onclick = (e) => { if (e.target.tagName !== 'SELECT') { selP = +el.dataset.k; render(); } }));
        U.$$('.prod select', shell.stage).forEach((s) => (s.onchange = () => assign(s.dataset.k, s.value)));
        U.$$('.zone', shell.stage).forEach((b) => (b.onclick = () => assign(String(selP), b.dataset.z)));
        U.$('#spSubmit').onclick = () => (Object.keys(asg).length < prods.length && !confirm('Some products are not slotted. Submit anyway?') ? null : submit());
        function submit(why) {
          if (locked || shell.dead) return; locked = true; shell.onReveal = null; const used = shell.stopTimer(); U.$('#spSubmit').disabled = true;
          let tot = 0;
          const rows = prods.map((p, k) => {
            const z = asg[k]; const f = why === 'reveal' ? 0 : p.best.includes(z) ? 1 : p.ok.includes(z) ? 0.5 : 0; tot += f;
            const zn = (id) => (Z.find((x) => x.id === id) || {}).name || '—';
            return `<tr><td><b>${esc(p.n)}</b></td><td>${esc(zn(z))}</td><td>${esc(p.best.map(zn).join(' / '))}</td><td><span class="pill ${f === 1 ? 'good' : f ? 'warn' : 'bad'}">${f === 1 ? 'Best' : f ? 'Acceptable' : 'Wrong'}</span></td><td class="small">${esc(p.e)}</td></tr>`;
          });
          const frac = tot / prods.length;
          const pts = shell.award(pi, { fraction: frac, level: cfg.level, topic: 'layout', used, total: sec, noPenalty: why === 'reveal' });
          U.$('#fb').innerHTML = `<div class="card">${WM.feedback(frac >= 0.999 ? true : frac >= 0.5 ? 'mid' : false, why === 'timeout' ? 'Time is up' : why === 'reveal' ? 'Best layout revealed' : `Layout score ${Math.round(frac * 100)}%`, pts, 'Slot by velocity (fast near dispatch), weight (heavy low), value (secure), hazard (segregated) and temperature (controlled).', 'وزّع المنتجات حسب سرعة الحركة والوزن والقيمة والخطورة ودرجة الحرارة.', `<div class="table-wrap"><table class="tbl"><thead><tr><th>Product</th><th>Your zone</th><th>Best zone</th><th>Result</th><th>Why</th></tr></thead><tbody>${rows.join('')}</tbody></table></div>`)}${nextBtn(i + 1 >= n, 'Next round')}</div>`;
          U.$('#qNext').onclick = () => { i++; show(); };
          U.$('#fb').scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
        render();
      }
    },
  });

  /* =================================================================
     SPIN THE WHEEL (classroom)
     ================================================================= */
  WM.register({
    id: 'wheel', cat: 'classroom', icon: 'wheel', minLevel: 1, modes: ['team'], timerKey: 'classroom', rounds: 8, roundsLabel: 'Spins', noLevel: true,
    title: 'Spin the Wheel', desc: 'Spin to pick a random warehouse topic and discussion challenge. The trainer scores each team’s answer.',
    how: ['Spin the wheel — it lands on a topic and shows a challenge.', 'The team on turn answers within the discussion time.', 'Trainer awards full, half or no points.'],
    start(shell, cfg) {
      const segs = D.wheel; const n = Math.max(1, cfg.rounds || 8); const usedPr = {}; let i = 0; let rot = 0;
      const R = 200, cx = 210, cy = 210, a = (2 * Math.PI) / segs.length;
      const colors = ['#172B43', '#49647D', '#2E4A66', '#6B8299'];
      const wheelSvg = () => `<svg viewBox="0 0 420 420" class="wheel-svg"><g id="wheelG" style="transform-origin:210px 210px">${segs.map((s, k) => {
        const a0 = k * a - Math.PI / 2, a1 = a0 + a; const x0 = cx + R * Math.cos(a0), y0 = cy + R * Math.sin(a0), x1 = cx + R * Math.cos(a1), y1 = cy + R * Math.sin(a1); const am = a0 + a / 2;
        return `<path d="M${cx} ${cy} L${x0} ${y0} A${R} ${R} 0 0 1 ${x1} ${y1} Z" fill="${colors[k % 4]}" stroke="#F3F4F6" stroke-width="2"/><text x="${cx + R * 0.62 * Math.cos(am)}" y="${cy + R * 0.62 * Math.sin(am)}" fill="#fff" font-size="15" font-weight="600" text-anchor="middle" dominant-baseline="middle" transform="rotate(${(am * 180) / Math.PI + 90} ${cx + R * 0.62 * Math.cos(am)} ${cy + R * 0.62 * Math.sin(am)})">${esc(s.label)}</text>`;
      }).join('')}<circle cx="210" cy="210" r="34" fill="#F3F4F6" stroke="#D6A64B" stroke-width="4"/></g><path d="M210 4 l-14 26 h28 z" fill="#D6A64B"/></svg>`;
      show();
      function show() {
        if (shell.dead) return;
        if (i >= n) return shell.finish();
        const pi = i % shell.parts.length; shell.setTurn(pi); shell.setProgress(i, n, `Spin ${i + 1} of ${n}`);
        shell.stage.innerHTML = `
          <div class="wheel-grid">
            <div class="card wheel-card">${turnBanner(shell, pi)}<div class="wheel-wrap">${wheelSvg()}</div><div class="q-actions center"><button class="btn primary lg" id="spin">${icon('wheel', 18)} Spin the wheel</button></div></div>
            <div class="card" id="chal"><h4>${icon('hint', 18)} Challenge</h4><p class="muted">Spin to reveal the topic and challenge.</p></div>
          </div>`;
        const g = U.$('#wheelG'); g.style.transform = `rotate(${rot}deg)`;
        shell.onReveal = null;
        U.$('#spin').onclick = () => {
          U.$('#spin').disabled = true;
          const k = U.rand(0, segs.length - 1); const segDeg = 360 / segs.length;
          const target = 360 - (k * segDeg + segDeg / 2) + U.rand(-Math.floor(segDeg / 3), Math.floor(segDeg / 3));
          rot = rot - (rot % 360) + 360 * 5 + target;
          g.style.transition = 'transform 3.6s cubic-bezier(.17,.67,.2,1)'; g.style.transform = `rotate(${rot}deg)`;
          setTimeout(() => challenge(k), 3700);
        };
        function challenge(k) {
          if (shell.dead) return;
          const s = segs[k]; usedPr[k] = usedPr[k] || []; let opts = s.prompts.map((_, j) => j).filter((j) => !usedPr[k].includes(j)); if (!opts.length) { usedPr[k] = []; opts = s.prompts.map((_, j) => j); }
          const j = U.sample(opts, 1)[0]; usedPr[k].push(j); let locked = false;
          U.$('#chal').innerHTML = `<p class="eyebrow">${esc(WM.topicName(s.t))}</p><h3 class="q-text xl">${esc(s.prompts[j])}</h3><p class="muted">${esc(shell.parts[pi].name)} answers. Trainer, score the answer:</p>
            <div class="q-actions"><button class="btn good" data-f="1">${icon('check', 16)} Full points</button><button class="btn" data-f="0.5">Half points</button><button class="btn bad" data-f="0">${icon('x', 16)} No points</button></div><div id="fb"></div>`;
          const sec = WM.timerFor(cfg, shell.game);
          shell.startTimer(sec, () => WM.toast('Discussion time is up — please score the answer.', 'warn'));
          U.$$('[data-f]', U.$('#chal')).forEach((b) => (b.onclick = () => {
            if (locked) return; locked = true; const used = shell.stopTimer(); const f = +b.dataset.f;
            const pts = shell.award(pi, { fraction: f, topic: s.t, used, total: 0, noPenalty: true });
            U.$$('[data-f]', U.$('#chal')).forEach((x) => (x.disabled = true));
            U.$('#fb').innerHTML = WM.feedback(f === 1 ? true : f ? 'mid' : false, `${shell.parts[pi].name}: ${pts > 0 ? '+' : ''}${pts} points`, null, '', '') + nextBtn(i + 1 >= n, 'Next spin');
            U.$('#qNext').onclick = () => { i++; show(); };
          }));
        }
      }
    },
  });
})();
