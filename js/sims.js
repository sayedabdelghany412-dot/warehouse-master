/* =====================================================================
   WAREHOUSE MASTER — Simulation Lab
   Receiving · Cycle Count · Picking · Storage (slotting) · Dispatch
   © Sayed Abdelghany | Supply Chain Excellence — All Rights Reserved
   ===================================================================== */
(function () {
  'use strict';
  const WM = window.WM, U = WM.U, D = WM.DATA, esc = U.esc, icon = WM.icon;
  const nextBtn = (last, label = 'Next') => `<div class="q-actions"><button class="btn primary" id="qNext">${last ? 'See results' : label} ${icon('play', 16)}</button></div>`;
  const pill = (f) => `<span class="pill ${f >= 1 ? 'good' : f > 0 ? 'warn' : 'bad'}">${f >= 1 ? 'Correct' : f > 0 ? 'Partly right' : 'Incorrect'}</span>`;

  /* =================================================================
     A. RECEIVING SIMULATION
     ================================================================= */
  const DEC = { accept: 'Accept', report: 'Accept + report discrepancy', hold: 'Hold (quarantine)', reject: 'Reject' };
  WM.register({
    id: 'simReceiving', cat: 'sim', icon: 'truck', minLevel: 1, modes: ['individual'], timerKey: 'simulation', rounds: 2, roundsLabel: 'Deliveries', maxRounds: D.receiving.length,
    title: 'Receiving Simulation', desc: 'A supplier truck is at your dock. Compare the PO with what arrived, inspect every line and decide: accept, report, hold or reject.',
    how: ['Click “Inspect” on each line to see the inspection result.', 'Choose a decision for every line, then post the GRN.', 'Think: quantity vs PO, condition, labels, temperature, shelf life, traceability.'],
    start(shell, cfg) {
      const dels = U.byLevel(D.receiving, cfg.level, Math.min(cfg.rounds || 2, D.receiving.length)); let i = 0;
      show();
      function show() {
        if (shell.dead) return;
        if (i >= dels.length) return shell.finish();
        const d = dels[i]; const dec = {}; const insp = new Set(); let locked = false; shell.setLevel(d.l);
        shell.setProgress(i, dels.length, `Delivery ${i + 1} of ${dels.length}`);
        shell.stage.innerHTML = `
          <div class="card">
            <div class="sim-head">${icon('truck', 26)}<div><h3>${esc(d.supplier)}</h3><p class="muted">${esc(d.po)} · ${esc(d.asn)} · ${esc(d.info)}</p></div></div>
            <div class="table-wrap"><table class="tbl recv">
              <thead><tr><th>SKU</th><th>Description</th><th>PO qty</th><th>Counted</th><th>Diff.</th><th>Inspection</th><th>Decision</th></tr></thead>
              <tbody>${d.lines.map((L, k) => { const df = L.qty - L.po; return `<tr data-k="${k}"><td><code>${esc(L.sku)}</code></td><td>${esc(L.desc)}</td><td>${L.po || '<span class="pill bad">Not on PO</span>'}</td><td>${L.qty}</td><td class="${df < 0 ? 'neg' : df > 0 ? 'posv' : ''}">${df > 0 ? '+' : ''}${df}</td><td class="insp"><button class="btn sm" data-i="${k}">${icon('search', 14)} Inspect</button></td><td><select data-d="${k}" disabled><option value="">Inspect first…</option>${Object.entries(DEC).map(([v, t]) => `<option value="${v}">${t}</option>`).join('')}</select></td></tr>`; }).join('')}</tbody>
            </table></div>
            <div class="q-actions"><span class="muted" id="rProg">0 / ${d.lines.length} decided</span><button class="btn primary" id="rPost">${icon('check', 16)} Post GRN</button></div>
          </div><div id="fb"></div>`;
        const sec = WM.timerFor(cfg, shell.game) + d.lines.length * 10;
        shell.startTimer(sec, () => post('timeout'));
        shell.onReveal = () => post('reveal');
        U.$$('[data-i]', shell.stage).forEach((b) => (b.onclick = () => {
          const k = +b.dataset.i; insp.add(k); const L = d.lines[k];
          b.parentElement.innerHTML = `<span class="note">${esc(L.note)}</span>`;
          const s = U.$(`[data-d="${k}"]`, shell.stage); s.disabled = false; s.options[0].textContent = 'Choose…';
        }));
        U.$$('[data-d]', shell.stage).forEach((s) => (s.onchange = () => { if (s.value) dec[s.dataset.d] = s.value; else delete dec[s.dataset.d]; U.$('#rProg').textContent = `${Object.keys(dec).length} / ${d.lines.length} decided`; }));
        U.$('#rPost').onclick = () => (Object.keys(dec).length < d.lines.length ? WM.toast('Decide every line before posting the GRN.', 'warn') : post());
        function post(why) {
          if (locked || shell.dead) return; locked = true; shell.onReveal = null; const used = shell.stopTimer(); U.$('#rPost').disabled = true;
          const per = used / d.lines.length;
          const rows = d.lines.map((L, k) => {
            const c = dec[k]; const f = why === 'reveal' ? 0 : c === L.best ? 1 : L.ok.includes(c) ? 0.5 : 0;
            shell.award(0, { fraction: f, level: d.l, topic: 'receiving', used: per, total: sec / d.lines.length, noPenalty: why === 'reveal' });
            U.$(`[data-d="${k}"]`, shell.stage).disabled = true;
            return `<tr><td><code>${esc(L.sku)}</code></td><td>${c ? DEC[c] : '—'}</td><td><b>${DEC[L.best]}</b></td><td>${pill(f)}</td><td class="small">${esc(L.e)}</td></tr>`;
          }).join('');
          U.$('#fb').innerHTML = `<div class="card">${WM.feedback(true, 'GRN review', null, 'Receive what you physically count and verify; record every discrepancy with evidence; quarantine what you cannot verify; reject what is unsafe or not ordered.', 'استلم ما عددته فعلياً، ووثّق كل فرق، واعزل ما لا يمكن التحقق منه، وارفض غير الآمن أو غير المطلوب.', `<div class="table-wrap"><table class="tbl"><thead><tr><th>SKU</th><th>Your decision</th><th>Best decision</th><th>Result</th><th>Why</th></tr></thead><tbody>${rows}</tbody></table></div>`)}${nextBtn(i + 1 >= dels.length, 'Next delivery')}</div>`;
          U.$('#qNext').onclick = () => { i++; show(); };
          U.$('#fb').scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }
    },
  });

  /* =================================================================
     B. INVENTORY (CYCLE COUNT) SIMULATION
     ================================================================= */
  const TOL = 2;
  WM.register({
    id: 'simCount', cat: 'sim', icon: 'list', minLevel: 2, modes: ['individual'], timerKey: 'simulation',
    title: 'Inventory Cycle Count Simulation', desc: 'Count the stock in each bin (only the right SKU!), compare with the system and decide: no action, post adjustment, or recount & investigate.',
    how: ['Step 1 — blind count: count only the target SKU in each bin (other SKUs are mixed in).', `Step 2 — compare with the system and decide. Tolerance: ±${TOL} units.`, 'Within tolerance → post adjustment. Outside → recount & investigate. Zero variance → no action.'],
    start(shell, cfg) {
      const lv = cfg.level; const nb = Math.min(6, 3 + Math.ceil(lv / 2));
      const targets = [['POL-NAV-M', 'Polo Navy M', '#2E4057'], ['SNK-WHT-42', 'Sneaker White 42', '#E9E6DF'], ['CAP-BEI-OS', 'Cap Beige', '#CDBB94'], ['HOD-OLI-L', 'Hoodie Olive L', '#7A7F5A'], ['JNS-BLU-32', 'Jeans Blue 32', '#4A6A8A'], ['DRS-SAG-S', 'Dress Sage S', '#9DAF94']];
      const varPool = U.shuffle([0, 1, -1, 2, -2, 4, -5, 7, -3, 0, -8]);
      const bins = U.sample(targets, nb).map((t, k) => {
        const contrast = { 'POL-NAV-M': 'CAP-BEI-OS', 'SNK-WHT-42': 'HOD-OLI-L', 'CAP-BEI-OS': 'JNS-BLU-32', 'HOD-OLI-L': 'SNK-WHT-42', 'JNS-BLU-32': 'DRS-SAG-S', 'DRS-SAG-S': 'POL-NAV-M' };
        const phys = U.rand(6, 10 + lv * 4); const other = targets.find((x) => x[0] === contrast[t[0]]);
        const dist = lv >= 2 ? U.rand(2, 2 + lv * 2) : 0; const v = varPool[k % varPool.length];
        return { loc: `C-${String(k + 1).padStart(2, '0')}-${U.rand(1, 4)}`, sku: t[0], name: t[1], hex: t[2], phys, other, dist, sys: Math.max(0, phys - v) };
      });
      let step = 1;
      shell.setProgress(0, 2, 'Step 1 of 2 — Blind count');
      renderCount();
      function cells(b) { const arr = U.shuffle(Array(b.phys).fill(0).concat(Array(b.dist).fill(1))); return arr.map((x) => `<i class="${x ? 'oth' : 'tgt'}" style="background:${x ? b.other[2] : b.hex}" title="${x ? b.other[0] : b.sku}"></i>`).join(''); }
      function renderCount() {
        shell.stage.innerHTML = `
          <div class="card"><div class="sim-head">${icon('list', 24)}<div><h3>Step 1 — Blind count</h3><p class="muted">Count ONLY the target SKU in each bin. The system quantity is hidden (blind count).</p></div></div>
            <div class="bins">${bins.map((b, k) => `<div class="bin"><div class="bin-h"><b>${b.loc}</b><span><span class="sw" style="background:${b.hex}"></span> ${esc(b.sku)}</span></div><div class="bin-items">${cells(b)}</div>${b.dist ? `<small class="muted">Also in this bin: <span class="sw" style="background:${b.other[2]}"></span> ${esc(b.other[0])} (do not count)</small>` : ''}<label>Counted qty <input type="number" min="0" inputmode="numeric" data-k="${k}"></label></div>`).join('')}</div>
            <div class="q-actions"><button class="btn primary" id="cSub">${icon('check', 16)} Submit counts</button></div></div><div id="fb"></div>`;
        const sec = WM.timerFor(cfg, shell.game) + nb * 10;
        shell.startTimer(sec, () => submitCounts('timeout', sec));
        shell.onReveal = () => submitCounts('reveal', sec);
        U.$('#cSub').onclick = () => (U.$$('[data-k]', shell.stage).some((x) => x.value === '') ? WM.toast('Enter a count for every bin.', 'warn') : submitCounts(null, sec));
      }
      function submitCounts(why, sec) {
        if (step !== 1 || shell.dead) return; step = 2; shell.onReveal = null; const used = shell.stopTimer();
        const res = bins.map((b, k) => { const v = U.$(`[data-k="${k}"]`, shell.stage).value; const c = v === '' ? null : +v; const ok = c === b.phys && why !== 'reveal'; shell.award(0, { fraction: ok ? 1 : 0, topic: 'counting', used: used / nb, total: sec / nb, noPenalty: why === 'reveal' }); return { c, ok }; });
        shell.setProgress(1, 2, 'Step 2 of 2 — Variance decision');
        shell.stage.innerHTML = `
          <div class="card"><div class="sim-head">${icon('chart', 24)}<div><h3>Step 2 — Compare &amp; decide</h3><p class="muted">Verified physical counts vs system. Tolerance ±${TOL} units.</p></div></div>
            <div class="table-wrap"><table class="tbl"><thead><tr><th>Location</th><th>SKU</th><th>Your count</th><th>Verified physical</th><th>System</th><th>Variance</th><th>Decision</th></tr></thead>
            <tbody>${bins.map((b, k) => { const v = b.phys - b.sys; return `<tr><td>${b.loc}</td><td><code>${esc(b.sku)}</code></td><td>${res[k].c == null ? '—' : res[k].c} ${res[k].ok ? '<span class="pill good">✓</span>' : '<span class="pill bad">✗</span>'}</td><td><b>${b.phys}</b></td><td>${b.sys}</td><td class="${v < 0 ? 'neg' : v > 0 ? 'posv' : ''}">${v > 0 ? '+' : ''}${v}</td><td><select data-v="${k}"><option value="">Choose…</option><option value="none">No action (matches)</option><option value="adjust">Post adjustment (within tolerance)</option><option value="recount">Recount &amp; investigate</option></select></td></tr>`; }).join('')}</tbody></table></div>
            <div class="q-actions"><button class="btn primary" id="vSub">${icon('check', 16)} Confirm decisions</button></div></div><div id="fb"></div>`;
        const sec2 = WM.timerFor(cfg, shell.game);
        shell.startTimer(sec2, () => decide('timeout', sec2));
        shell.onReveal = () => decide('reveal', sec2);
        U.$('#vSub').onclick = () => (U.$$('[data-v]', shell.stage).some((x) => !x.value) ? WM.toast('Choose a decision for every line.', 'warn') : decide(null, sec2));
      }
      function decide(why, sec) {
        if (step !== 2 || shell.dead) return; step = 3; shell.onReveal = null; const used = shell.stopTimer(); U.$('#vSub').disabled = true;
        const rows = bins.map((b, k) => {
          const v = b.phys - b.sys; const best = v === 0 ? 'none' : Math.abs(v) <= TOL ? 'adjust' : 'recount'; const c = U.$(`[data-v="${k}"]`, shell.stage).value;
          const f = why === 'reveal' ? 0 : c === best ? 1 : 0; shell.award(0, { fraction: f, topic: 'counting', used: used / nb, total: sec / nb, noPenalty: why === 'reveal' });
          const lab = { none: 'No action', adjust: 'Post adjustment', recount: 'Recount & investigate' };
          return `<tr><td>${b.loc}</td><td>${v > 0 ? '+' : ''}${v}</td><td>${c ? lab[c] : '—'}</td><td><b>${lab[best]}</b></td><td>${pill(f)}</td></tr>`;
        }).join('');
        U.$('#fb').innerHTML = `<div class="card">${WM.feedback(true, 'Cycle count review', null, `Small variances within tolerance (±${TOL}) can be adjusted with approval. Larger variances must be recounted and investigated (unposted receipts, wrong-location putaway, picking errors, damage, theft) BEFORE any adjustment.`, 'الفروقات الصغيرة ضمن الحد المسموح تُسوّى بموافقة، والكبيرة يجب إعادة عدها والتحقيق في أسبابها قبل أي تسوية.', `<div class="table-wrap"><table class="tbl"><thead><tr><th>Location</th><th>Variance</th><th>Your decision</th><th>Correct</th><th>Result</th></tr></thead><tbody>${rows}</tbody></table></div>`)}${nextBtn(true)}</div>`;
        U.$('#qNext').onclick = () => shell.finish();
      }
    },
  });

  /* =================================================================
     C. PICKING SIMULATION
     ================================================================= */
  const AISLES = 'ABCDEF'; const BAYS = 8;
  const dist = (p, q) => (p.a === q.a ? Math.abs(p.b - q.b) : Math.abs(p.a - q.a) * 3 + Math.min(p.b + q.b, 2 * (BAYS + 1) - p.b - q.b));
  const routeLen = (pts) => { const depot = { a: 0, b: 0 }; let s = 0, cur = depot; pts.forEach((p) => { s += dist(cur, p); cur = p; }); return s + dist(cur, depot); };
  function bestRoute(pts) {
    let best = Infinity;
    const perm = (arr, l) => { if (l === arr.length) { best = Math.min(best, routeLen(arr)); return; } for (let k = l; k < arr.length; k++) { [arr[l], arr[k]] = [arr[k], arr[l]]; perm(arr, l + 1); [arr[l], arr[k]] = [arr[k], arr[l]]; } };
    perm(pts.slice(), 0); return best;
  }
  WM.register({
    id: 'simPicking', cat: 'sim', icon: 'tag', minLevel: 2, modes: ['individual'], timerKey: 'simulation',
    title: 'Picking Simulation', desc: 'Pick a customer order in a warehouse layout. Accuracy, completion time and route efficiency are tracked.',
    how: ['Find each order line’s location on the map and click it.', 'Wrong locations are picking errors (penalty).', 'Plan a short route from START and back — efficiency is scored against the optimal route.'],
    start(shell, cfg) {
      const n = Math.min(7, 3 + cfg.level); const all = []; for (let a = 0; a < AISLES.length; a++) for (let b = 1; b <= BAYS; b++) all.push({ a, b, code: `${AISLES[a]}-${String(b).padStart(2, '0')}` });
      const lines = U.sample(all, n).map((p, k) => Object.assign({}, p, { item: D.pickItems[k % D.pickItems.length], q: U.rand(1, 4) }));
      const items = U.shuffle(D.pickItems).slice(0, n); lines.forEach((l, k) => (l.item = items[k]));
      const picked = []; let errors = 0; let over = false;
      shell.setProgress(0, n, `0 of ${n} lines picked`);
      shell.stage.innerHTML = `
        <div class="pick-grid">
          <div class="card"><h4>${icon('list', 18)} Pick list — Order ${'SO-' + U.rand(3000, 3999)}</h4>
            <ul class="picklist">${lines.map((l, k) => `<li data-k="${k}"><code>${l.code}</code><span>${esc(l.item)}</span><b>× ${l.q}</b></li>`).join('')}</ul>
            <p class="small muted">Tip: walk each aisle once, in sequence, and return to START.</p>
            <div class="stats"><span>Errors: <b id="pErr">0</b></span><span>Distance: <b id="pDist">0</b> m</span></div>
          </div>
          <div class="card"><h4>${icon('grid', 18)} Warehouse map</h4>
            <div class="wmap">${Array.from({ length: BAYS }, (_, r) => BAYS - r).map((b) => `<div class="wrow">${AISLES.split('').map((A, a) => `<button class="loc" data-a="${a}" data-b="${b}">${A}-${String(b).padStart(2, '0')}</button>`).join('')}</div>`).join('')}
              <div class="depot">${icon('flag', 16)} START / PACK STATION</div></div>
          </div>
        </div><div id="fb"></div>`;
      const sec = WM.timerFor(cfg, shell.game);
      shell.startTimer(sec, () => end('timeout'));
      shell.onReveal = () => end('reveal');
      let last = 0;
      U.$$('.loc', shell.stage).forEach((b) => (b.onclick = () => {
        if (over || shell.paused) return; const a = +b.dataset.a, bb = +b.dataset.b;
        const k = lines.findIndex((l) => l.a === a && l.b === bb);
        const now = shell.timer.used; const used = now - last; last = now;
        if (k >= 0 && !picked.includes(k)) {
          picked.push(k); b.classList.add('picked'); b.dataset.n = picked.length; U.$(`.picklist [data-k="${k}"]`, shell.stage).classList.add('done');
          shell.award(0, { fraction: 1, topic: 'picking', used, total: 0 });
          U.$('#pDist').textContent = routeLen(picked.map((j) => lines[j])) * 2; shell.setProgress(picked.length, n, `${picked.length} of ${n} lines picked`);
          if (picked.length === n) end('done');
        } else if (k < 0) {
          errors++; U.$('#pErr').textContent = errors; b.classList.add('err'); setTimeout(() => b.classList.remove('err'), 600);
          shell.award(0, { fraction: 0, topic: 'picking', used, total: 0 });
        }
      }));
      function end(why) {
        if (over || shell.dead) return; over = true; shell.onReveal = null; const left = shell.timer.left; const total = shell.timer.total; shell.stopTimer();
        lines.forEach((l, k) => { if (!picked.includes(k)) { U.$(`.loc[data-a="${l.a}"][data-b="${l.b}"]`, shell.stage).classList.add('missed'); shell.award(0, { fraction: 0, topic: 'picking', noPenalty: true }); } });
        const userD = routeLen(picked.map((j) => lines[j])); const optD = bestRoute(lines);
        const complete = picked.length === n; const eff = complete ? Math.min(1, optD / userD) : 0;
        const base = WM.Settings.get().points[cfg.level - 1];
        if (complete) { const b = Math.round(base * n * 0.5 * eff + base * 0.5 * n * (left / total)); shell.bonus(0, b, `route ${Math.round(eff * 100)}% efficient`); }
        U.$('#fb').innerHTML = `<div class="card">${WM.feedback(complete && errors === 0, why === 'timeout' ? 'Time is up!' : why === 'reveal' ? 'Simulation stopped' : complete ? 'Order complete!' : 'Order incomplete', null, `Route efficiency ${Math.round(eff * 100)}% (your route ${userD * 2} m vs optimal ${optD * 2} m). Picking errors: ${errors}. Travel is the largest part of picking time — sequence picks by aisle and avoid walking back.`, 'المشي هو أكبر جزء من وقت التجهيز؛ رتّب الالتقاط حسب الممرات وتجنب الرجوع للخلف.')}${nextBtn(true)}</div>`;
        U.$('#qNext').onclick = () => shell.finish();
        U.$('#fb').scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    },
  });

  /* =================================================================
     D. STORAGE (SLOTTING) SIMULATION
     ================================================================= */
  function slotScore(p, lvl, bay) {
    let L, B = 1;
    if (p.kg >= 25) L = lvl === 1 ? 1 : lvl === 2 ? 0.5 : 0;
    else if (p.v === 'A') L = lvl === 2 ? 1 : lvl === 1 || lvl === 3 ? 0.6 : 0;
    else if (p.v === 'B') L = lvl === 2 || lvl === 3 ? 1 : lvl === 1 ? 0.6 : 0.4;
    else L = lvl >= 3 ? 1 : lvl === 2 ? 0.4 : 0.3;
    if (p.v === 'A') B = bay <= 2 ? 1 : bay === 3 ? 0.5 : 0;
    if (p.v === 'C') B = bay >= 3 ? 1 : 0.5;
    return Math.round((0.6 * L + 0.4 * B) * 20) / 20;
  }
  function slotAdvice(p) {
    const lv = p.kg >= 25 ? 'level 1 (floor) — heavy' : p.v === 'A' ? 'level 2 (golden zone)' : p.v === 'B' ? 'level 2–3' : 'level 3–4 (top)';
    const by = p.v === 'A' ? 'bay 1–2 near dispatch' : p.v === 'C' ? 'bay 3–4, away from dispatch' : 'any bay';
    return `${lv}, ${by}`;
  }
  WM.register({
    id: 'simStorage', cat: 'sim', icon: 'grid', minLevel: 3, modes: ['individual'], timerKey: 'simulation',
    title: 'Storage Simulation', desc: 'Slot incoming products into a 4-bay, 4-level rack. Weight, movement speed and distance to dispatch decide the best location.',
    how: ['Select a product, then click a free rack position (or use the drop-down).', 'Heavy (≥25 kg) → floor level. Fast movers (A) → golden zone near dispatch. Slow (C) → high and far.', 'Each placement is scored on level and bay.'],
    start(shell, cfg) {
      const prods = U.sample(D.storage, cfg.level <= 3 ? 6 : 8); const asg = {}; let sel = 0; let locked = false;
      shell.setProgress(0, 1, 'Slot all products');
      const cellOpts = []; for (let l = 4; l >= 1; l--) for (let b = 1; b <= 4; b++) cellOpts.push(`${b}-${l}`);
      shell.stage.innerHTML = `
        <div class="space-grid">
          <div class="card"><h4>${icon('box', 18)} Inbound products</h4>
            <div class="prod-list">${prods.map((p, k) => `<div class="prod ${k === 0 ? 'on' : ''}" data-k="${k}"><div><b>${esc(p.n)}</b><small>${p.kg} kg · Class ${p.v} ${p.v === 'A' ? '(fast)' : p.v === 'B' ? '(medium)' : '(slow)'}</small></div><select data-k="${k}"><option value="">Choose…</option>${cellOpts.map((c) => `<option value="${c}">Bay ${c.split('-')[0]} · Level ${c.split('-')[1]}</option>`).join('')}</select></div>`).join('')}</div>
            <div class="q-actions"><button class="btn primary" id="stSub">${icon('check', 16)} Confirm putaway</button></div></div>
          <div class="card"><h4>${icon('grid', 18)} Rack elevation</h4>
            <div class="rackview">${[4, 3, 2, 1].map((l) => `<div class="rlevel"><span class="rl">L${l}${l === 2 ? ' ★' : ''}</span>${[1, 2, 3, 4].map((b) => `<button class="rcell" data-c="${b}-${l}"><small>B${b}-L${l}</small><em></em></button>`).join('')}</div>`).join('')}
              <div class="rfloor"><span>${icon('truck', 16)} Dispatch ←</span><span>Bay 1</span><span>Bay 2</span><span>Bay 3</span><span>Bay 4</span></div></div>
            <p class="small muted">★ Level 2 = golden zone (waist-to-shoulder height). Bay 1 is closest to dispatch.</p></div>
        </div><div id="fb"></div>`;
      const sec = WM.timerFor(cfg, shell.game);
      shell.startTimer(sec, () => submit('timeout'));
      shell.onReveal = () => submit('reveal');
      const render = () => {
        U.$$('.rcell', shell.stage).forEach((c) => { const k = Object.keys(asg).find((x) => asg[x] === c.dataset.c); U.$('em', c).textContent = k != null ? prods[k].n : ''; c.classList.toggle('full', k != null); });
        U.$$('.prod', shell.stage).forEach((el) => { const k = el.dataset.k; U.$('select', el).value = asg[k] || ''; el.classList.toggle('done', !!asg[k]); el.classList.toggle('on', +k === sel); });
      };
      const assign = (k, c) => {
        if (locked) return; const occ = Object.keys(asg).find((x) => asg[x] === c && x !== String(k));
        if (c && occ != null) { WM.toast('That position is already occupied.', 'warn'); render(); return; }
        if (c) asg[k] = c; else delete asg[k]; const nx = prods.findIndex((_, j) => !asg[j]); if (nx >= 0) sel = nx; render();
      };
      U.$$('.prod', shell.stage).forEach((el) => (el.onclick = (e) => { if (e.target.tagName !== 'SELECT') { sel = +el.dataset.k; render(); } }));
      U.$$('.prod select', shell.stage).forEach((s) => (s.onchange = () => assign(s.dataset.k, s.value)));
      U.$$('.rcell', shell.stage).forEach((c) => (c.onclick = () => assign(String(sel), c.dataset.c)));
      U.$('#stSub').onclick = () => (Object.keys(asg).length < prods.length ? WM.toast('Slot every product first.', 'warn') : submit());
      function submit(why) {
        if (locked || shell.dead) return; locked = true; shell.onReveal = null; const used = shell.stopTimer(); U.$('#stSub').disabled = true;
        const rows = prods.map((p, k) => {
          const c = asg[k]; const [b, l] = c ? c.split('-').map(Number) : [0, 0]; const f = why === 'reveal' || !c ? 0 : slotScore(p, l, b);
          shell.award(0, { fraction: f, topic: 'putaway', used: used / prods.length, total: sec / prods.length, noPenalty: why === 'reveal' });
          return `<tr><td><b>${esc(p.n)}</b><br><small>${p.kg} kg · ${p.v}</small></td><td>${c ? `Bay ${b} · L${l}` : '—'}</td><td>${slotAdvice(p)}</td><td>${Math.round(f * 100)}%</td><td>${pill(f)}</td></tr>`;
        }).join('');
        U.$('#fb').innerHTML = `<div class="card">${WM.feedback(true, 'Putaway review', null, 'Heavy goods low (safety and beam load), fast movers in the golden zone close to dispatch (travel and ergonomics), slow and light items high and far away.', 'الثقيل في الأسفل، وسريع الحركة في المنطقة الذهبية قرب الشحن، وبطيء الحركة الخفيف في الأعلى والأبعد.', `<div class="table-wrap"><table class="tbl"><thead><tr><th>Product</th><th>Your slot</th><th>Ideal</th><th>Score</th><th>Result</th></tr></thead><tbody>${rows}</tbody></table></div>`)}${nextBtn(true)}</div>`;
        U.$('#qNext').onclick = () => shell.finish();
        U.$('#fb').scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    },
  });

  /* =================================================================
     E. DISPATCH SIMULATION
     ================================================================= */
  const hh = (h) => (h >= 24 ? `Tomorrow ${String(h - 24).padStart(2, '0')}:00` : `Today ${String(h).padStart(2, '0')}:00`);
  WM.register({
    id: 'simDispatch', cat: 'sim', icon: 'truck', minLevel: 4, modes: ['individual'], timerKey: 'simulation',
    title: 'Dispatch Simulation', desc: 'Assign pending orders to trucks: match routes, respect capacity, meet delivery deadlines and prioritise urgent customers.',
    how: ['Assign each order to a truck on the same route — or hold it for tomorrow.', 'Arrival = departure + transit time. It must be before the delivery deadline.', 'Trucks cannot be overloaded. Orders due today must not be left behind.'],
    start(shell, cfg) {
      const sc = U.byLevel(D.dispatch, cfg.level, 1)[0]; const asg = {}; let locked = false; shell.setLevel(Math.max(cfg.level, sc.l));
      shell.setProgress(0, 1, sc.title);
      const load = (tid) => sc.orders.filter((o) => asg[o.id] === tid).reduce((a, o) => a + o.pal, 0);
      shell.stage.innerHTML = `
        <div class="card"><div class="sim-head">${icon('truck', 26)}<div><h3>${esc(sc.title)}</h3><p class="muted">Current time: ${hh(sc.now)}. Plan today’s loads.</p></div></div>
          <div class="trucks">${sc.trucks.map((t) => `<div class="truck"><div class="t-h"><b>${t.id}</b><span class="tag">${t.route}</span></div><small>Departs ${hh(t.dep)} · transit ${t.transit} h · arrives ${hh(t.dep + t.transit)}</small><div class="progress-bar"><i id="tb-${t.id}"></i></div><small><b id="tl-${t.id}">0</b> / ${t.cap} pallets</small></div>`).join('')}</div>
          <div class="table-wrap"><table class="tbl"><thead><tr><th>Order</th><th>Customer</th><th>Route</th><th>Pallets</th><th>Deliver by</th><th>Priority</th><th>Assign to</th></tr></thead>
          <tbody>${sc.orders.map((o) => `<tr><td><b>${o.id}</b></td><td>${esc(o.cust)}</td><td>${o.route}</td><td>${o.pal}</td><td>${hh(o.due)}</td><td><span class="pill ${o.pri === 'VIP' ? 'bad' : o.pri === 'Express' ? 'warn' : 'info'}">${o.pri}</span></td><td><select data-o="${o.id}"><option value="">Hold for tomorrow</option>${sc.trucks.map((t) => `<option value="${t.id}">${t.id} (${t.route}, dep ${String(t.dep).padStart(2, '0')}:00)</option>`).join('')}</select></td></tr>`).join('')}</tbody></table></div>
          <div class="q-actions"><button class="btn primary" id="dSub">${icon('check', 16)} Release loads</button></div></div><div id="fb"></div>`;
      const render = () => sc.trucks.forEach((t) => { const l = load(t.id); U.$('#tl-' + t.id).textContent = l; const bar = U.$('#tb-' + t.id); bar.style.width = Math.min(100, U.pct(l, t.cap)) + '%'; bar.classList.toggle('full', l >= t.cap); });
      U.$$('[data-o]', shell.stage).forEach((s) => (s.onchange = () => {
        if (locked) return; const o = sc.orders.find((x) => x.id === s.dataset.o); const prev = asg[o.id];
        if (s.value) { const t = sc.trucks.find((x) => x.id === s.value); if (load(t.id) - (prev === t.id ? o.pal : 0) + o.pal > t.cap) { WM.toast(`${t.id} does not have space for ${o.pal} pallets.`, 'warn'); s.value = prev || ''; return; } asg[o.id] = s.value; }
        else delete asg[o.id];
        render();
      }));
      const sec = WM.timerFor(cfg, shell.game) + 30;
      shell.startTimer(sec, () => submit('timeout'));
      shell.onReveal = () => submit('reveal');
      U.$('#dSub').onclick = () => submit();
      render();
      function submit(why) {
        if (locked || shell.dead) return; locked = true; shell.onReveal = null; const used = shell.stopTimer(); U.$('#dSub').disabled = true; U.$$('[data-o]', shell.stage).forEach((s) => (s.disabled = true));
        const rows = sc.orders.map((o) => {
          const t = sc.trucks.find((x) => x.id === asg[o.id]); let f, why2;
          if (!t) { f = o.due >= 24 ? 1 : 0; why2 = o.due >= 24 ? 'Correct — not due today, can wait.' : 'Missed: due today but left behind.'; }
          else if (t.route !== o.route) { f = 0; why2 = `Wrong route (${t.route} truck for a ${o.route} customer).`; }
          else if (t.dep + t.transit > o.due) { f = 0; why2 = `Arrives ${hh(t.dep + t.transit)} — too late for ${hh(o.due)}.`; }
          else { f = 1; why2 = `On time — arrives ${hh(t.dep + t.transit)}.`; }
          if (why === 'reveal') f = 0;
          shell.award(0, { fraction: f, topic: 'dispatch', used: used / sc.orders.length, total: sec / sc.orders.length, noPenalty: why === 'reveal' });
          return `<tr><td><b>${o.id}</b> <span class="pill ${o.pri === 'VIP' ? 'bad' : o.pri === 'Express' ? 'warn' : 'info'}">${o.pri}</span></td><td>${t ? t.id : 'Held'}</td><td>${pill(f)}</td><td class="small">${esc(why2)}</td></tr>`;
        }).join('');
        U.$('#fb').innerHTML = `<div class="card">${WM.feedback(true, 'Dispatch review', null, 'Plan backwards from the customer deadline: route first, then departure + transit time, then capacity. Use spare capacity for orders due tomorrow only after all orders due today are secured.', 'خطط من موعد التسليم للخلف: المسار ثم وقت المغادرة والنقل ثم السعة، وأمّن طلبات اليوم أولاً.', `<div class="table-wrap"><table class="tbl"><thead><tr><th>Order</th><th>Assigned</th><th>Result</th><th>Why</th></tr></thead><tbody>${rows}</tbody></table></div>`)}${nextBtn(true)}</div>`;
        U.$('#qNext').onclick = () => shell.finish();
        U.$('#fb').scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    },
  });
})();
