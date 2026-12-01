/* =====================================================================
   WAREHOUSE MASTER — Question, Decision, Team & Classroom Games
   © Sayed Abdelghany | Supply Chain Excellence — All Rights Reserved
   ===================================================================== */
(function () {
  'use strict';
  const WM = window.WM, U = WM.U, D = WM.DATA, esc = U.esc, icon = WM.icon;

  /* ---------- item builders ---------- */
  function mcqItem(r) { const [l, t, q, o, e, ar] = r; const order = U.shuffle(o.map((_, i) => i)); return { l, t, q, o: order.map((i) => o[i]), correct: [order.indexOf(0)], e, ar }; }
  function tfItem(r) { const [l, t, q, a, e, ar] = r; return { l, t, q, o: ['True', 'False'], correct: [a ? 0 : 1], e, ar, tf: true }; }
  WM.mcqItem = mcqItem;
  function caseContext(c) {
    return `<div class="case">
      <div class="case-head">${icon('search', 22)}<div><strong>${esc(c.title)}</strong><p>${esc(c.story)}</p></div></div>
      ${WM.table(c.table)}
      ${c.log ? `<div class="case-log"><strong>Transaction log &amp; notes</strong><ul>${c.log.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div>` : ''}
    </div>`;
  }
  function casesToItems(cases, noun = 'Report') {
    const items = [];
    cases.forEach((c, ci) => c.qs.forEach((r, qi) => {
      const it = mcqItem([c.l, c.t, r[0], r[1], r[2], r[3]]);
      it.context = caseContext(c); it.label = `${noun} ${ci + 1} of ${cases.length} · Step ${qi + 1} of ${c.qs.length}`;
      items.push(it);
    }));
    return items;
  }
  const turnBanner = (shell, pi) => (shell.parts.length > 1 ? `<div class="turn-banner">${icon('team', 18)} <b>${esc(shell.parts[pi].name)}</b>, it’s your turn</div>` : '');
  const TOPIC_ICON = { intro: 'warehouse', receiving: 'truck', putaway: 'box', layout: 'grid', inventory: 'list', counting: 'list', fifo: 'clock', picking: 'tag', dispatch: 'truck', returns: 'restart', kpi: 'chart', safety: 'alert', docs: 'list', wms: 'screen', team: 'team', cost: 'chart', rca: 'search', ecom: 'box' };
  const metaTags = (it) => `<div class="q-meta"><span class="topic-ico">${icon(TOPIC_ICON[it.t] || 'box', 18)}</span><span class="tag">${esc(WM.topicName(it.t))}</span><span class="tag lvl">Level ${it.l}</span>${it.tf ? '<span class="tag">True / False</span>' : ''}</div>`;

  /* =================================================================
     GENERIC QUESTION RUNNER
     items: array or function(i) → {l,t,q,o,correct[],multi,context,e,ar,label}
     ================================================================= */
  WM.runQuestions = function (shell, items, opts = {}) {
    const cfg = shell.cfg, game = shell.game;
    const get = typeof items === 'function' ? items : (k) => items[k];
    const n = opts.count || items.length;
    const team = cfg.mode !== 'individual' && shell.parts.length > 1;
    let i = 0;
    show();
    function show() {
      if (shell.dead) return;
      if (i >= n) return shell.finish(opts.finish ? opts.finish() : {});
      const it = get(i);
      const pi = team ? i % shell.parts.length : 0;
      shell.setTurn(pi);
      shell.setProgress(i, n, it.label || `Question ${i + 1} of ${n}`);
      const sel = new Set(); let locked = false;
      shell.stage.innerHTML = `
        <div class="qcard card ${it.context ? 'with-context' : ''}">
          ${turnBanner(shell, pi)}
          ${metaTags(it)}
          ${it.context ? `<div class="q-context">${it.context}</div>` : ''}
          <h3 class="q-text">${esc(it.q)}</h3>
          ${it.multi ? '<p class="hint">Select all that apply, then submit.</p>' : ''}
          <div class="options ${it.o.length === 2 ? 'two' : ''}">${it.o.map((o, k) => `<button class="opt" data-k="${k}"><b>${U.letter(k)}</b><span>${esc(o)}</span></button>`).join('')}</div>
          ${it.multi ? '<div class="q-actions"><button class="btn primary" id="qSubmit">Submit answer</button></div>' : ''}
          <div id="fb"></div>
        </div>`;
      const sec = opts.timer ? opts.timer(it) : WM.timerFor(cfg, game, it.l);
      shell.startTimer(sec, () => resolve(null, 'timeout'));
      shell.onReveal = () => resolve(null, 'reveal');
      U.$$('.opt', shell.stage).forEach((b) => (b.onclick = () => {
        if (locked) return; const k = +b.dataset.k;
        if (it.multi) { sel.has(k) ? sel.delete(k) : sel.add(k); b.classList.toggle('sel'); } else resolve([k]);
      }));
      const sb = U.$('#qSubmit'); if (sb) sb.onclick = () => (sel.size ? resolve([...sel]) : WM.toast('Select at least one option.', 'warn'));
      function resolve(choice, why) {
        if (locked || shell.dead) return; locked = true; shell.onReveal = null;
        const used = shell.stopTimer();
        const ok = !!choice && choice.length === it.correct.length && choice.every((k) => it.correct.includes(k));
        U.$$('.opt', shell.stage).forEach((b) => {
          const k = +b.dataset.k; b.disabled = true;
          if (it.correct.includes(k)) b.classList.add('right'); else if (choice && choice.includes(k)) b.classList.add('wrong');
        });
        const pts = shell.award(pi, { fraction: ok ? 1 : 0, level: it.l, topic: it.t, used, total: sec, noPenalty: why === 'reveal' });
        if (opts.onResult) opts.onResult(ok, it, pi);
        const title = why === 'timeout' ? 'Time is up!' : why === 'reveal' ? 'Answer revealed by the trainer' : ok ? 'Correct!' : 'Not quite.';
        U.$('#fb').innerHTML = WM.feedback(ok, title, pts, it.e, it.ar) + `<div class="q-actions"><button class="btn primary" id="qNext">${i + 1 >= n ? 'See results' : 'Next'} ${icon('play', 16)}</button></div>`;
        U.$('#qNext').onclick = () => { i++; show(); };
        U.$('#qNext').focus({ preventScroll: true });
      }
    }
  };

  /* =================================================================
     DECISION ENGINE (Manager Challenge, Crisis Management)
     ================================================================= */
  const METRICS = { svc: 'Customer Service', acc: 'Inventory Accuracy', cost: 'Cost Control', staff: 'Team Morale', safety: 'Safety' };
  const metricBars = (m, name) => `<h4>${icon('chart', 18)} ${esc(name)}’s warehouse</h4>${Object.entries(METRICS).map(([k, lab]) => `<div class="metric"><span>${lab}</span><div class="mbar"><i class="${m[k] < 50 ? 'low' : m[k] >= 80 ? 'high' : ''}" style="width:${m[k]}%"></i></div><b>${m[k]}</b></div>`).join('')}`;
  const rateOpt = (p) => (p >= 100 ? ['best', 'Best decision'] : p >= 40 ? ['okay', 'Acceptable'] : ['poor', 'Poor decision']);

  WM.runDecisions = function (shell, items, opt = {}) {
    const cfg = shell.cfg; const n = items.length;
    const metrics = shell.parts.map(() => ({ svc: 70, acc: 70, cost: 70, staff: 70, safety: 70 }));
    let i = 0;
    show();
    function show() {
      if (shell.dead) return;
      if (i >= n) return end();
      const it = items[i]; const pi = i % shell.parts.length;
      shell.setTurn(pi);
      shell.setProgress(i, n, `${opt.crisis ? 'Crisis' : 'Situation'} ${i + 1} of ${n}`);
      const order = U.shuffle(it.o.map((_, k) => k)); let locked = false;
      shell.stage.innerHTML = `
        <div class="dec-grid">
          <div class="card dec-main ${opt.crisis ? 'crisis' : ''}">
            ${turnBanner(shell, pi)}
            ${metaTags(it)}
            ${opt.crisis ? `<div class="crisis-tag">${icon('alert', 18)} ${esc(it.title)}</div>` : `<h3 class="dec-title">${esc(it.title)}</h3>`}
            <p class="situation">${esc(it.s)}</p>
            <p class="hint">What is your decision?</p>
            <div class="dec-opts">${order.map((k, j) => `<button class="dec-opt" data-k="${k}"><b>${U.letter(j)}</b><span>${esc(it.o[k][0])}</span></button>`).join('')}</div>
            <div id="fb"></div>
          </div>
          <aside class="card metrics" id="mPanel">${metricBars(metrics[pi], shell.parts[pi].name)}</aside>
        </div>`;
      const sec = WM.timerFor(cfg, shell.game, it.l);
      shell.startTimer(sec, () => choose(null, 'timeout'));
      shell.onReveal = () => choose(null, 'reveal');
      U.$$('.dec-opt', shell.stage).forEach((b) => (b.onclick = () => choose(+b.dataset.k)));
      function choose(k, why) {
        if (locked || shell.dead) return; locked = true; shell.onReveal = null;
        const used = shell.stopTimer(); const m = metrics[pi];
        let pts, delta = {};
        if (k == null) { delta = why === 'timeout' ? { svc: -5 } : {}; pts = shell.award(pi, { fraction: 0, level: it.l, topic: it.t, used, total: sec, noPenalty: why === 'reveal' }); }
        else { delta = it.o[k][2] || {}; pts = shell.award(pi, { fraction: it.o[k][1] / 100, level: it.l, topic: it.t, used, total: sec }); }
        Object.entries(delta).forEach(([mk, v]) => (m[mk] = Math.max(0, Math.min(100, m[mk] + v))));
        U.$$('.dec-opt', shell.stage).forEach((b) => {
          const kk = +b.dataset.k; const [cls, lab] = rateOpt(it.o[kk][1]); b.disabled = true; b.classList.add(cls);
          if (kk === k) b.classList.add('chosen');
          b.insertAdjacentHTML('beforeend', `<em class="rate"><b>${lab}</b> — ${esc(it.o[kk][3])}</em>`);
        });
        U.$('#mPanel').innerHTML = metricBars(m, shell.parts[pi].name);
        const deltas = Object.entries(delta).map(([mk, v]) => `<span class="delta ${v >= 0 ? 'up' : 'down'}">${METRICS[mk]} ${v > 0 ? '+' : ''}${v}</span>`).join('');
        const p = k == null ? -1 : it.o[k][1];
        const title = why === 'timeout' ? 'No decision in time — customers waited.' : why === 'reveal' ? 'Best decision revealed' : rateOpt(p)[1];
        U.$('#fb').innerHTML = WM.feedback(p >= 100 ? true : p >= 40 ? 'mid' : false, title, pts, it.e, it.ar, deltas ? `<div class="deltas">${deltas}</div>` : '') +
          `<div class="q-actions"><button class="btn primary" id="qNext">${i + 1 >= n ? 'See results' : 'Next situation'} ${icon('play', 16)}</button></div>`;
        U.$('#qNext').onclick = () => { i++; show(); };
      }
    }
    function end() {
      const rows = shell.parts.map((p, k) => {
        const m = metrics[k]; const avg = Math.round(Object.values(m).reduce((a, b) => a + b, 0) / 5);
        const bonus = Math.max(0, Math.round((avg - 50) / 2));
        shell.bonus(k, bonus, `warehouse health ${avg}%`);
        return `<tr><td><b>${esc(p.name)}</b></td>${Object.keys(METRICS).map((mk) => `<td>${m[mk]}</td>`).join('')}<td><b>${avg}%</b></td><td>+${bonus}</td></tr>`;
      }).join('');
      shell.finish({ extraHtml: `<div class="card"><h3>${icon('chart')} Final warehouse health</h3><div class="table-wrap"><table class="tbl"><thead><tr><th>Team</th>${Object.values(METRICS).map((x) => `<th>${x}</th>`).join('')}<th>Health</th><th>Bonus</th></tr></thead><tbody>${rows}</tbody></table></div><p class="small muted">Every decision changed the team’s warehouse. Health bonus = (average − 50) ÷ 2.</p></div>` });
    }
  };

  const perTeam = (shell, cfg, pool) => { const t = shell.parts.length; const per = Math.max(1, cfg.rounds || 3); return Math.max(t, Math.min(pool, t * per) - (Math.min(pool, t * per) % t)); };

  /* =================================================================
     A — INDIVIDUAL
     ================================================================= */
  WM.register({
    id: 'quiz', cat: 'individual', icon: 'quiz', minLevel: 1, modes: ['individual', 'team'], timerKey: 'auto', rounds: 10, roundsLabel: 'Questions',
    title: 'Warehouse Knowledge Quiz', desc: 'Multiple-choice, true/false and correct-procedure questions across all 18 subjects. Difficulty climbs as you score.',
    how: ['Answer before the timer runs out — faster correct answers earn a speed bonus.', 'Every 3 correct answers moves you up one difficulty level (up to your unlocked level).', 'Read the explanation after each question.'],
    start(shell, cfg) {
      const pool = D.mcq.map((r, i) => ({ r, k: 'm' + i, l: r[0], tf: false })).concat(D.tf.map((r, i) => ({ r, k: 't' + i, l: r[0], tf: true })));
      const used = new Set(); let correct = 0;
      const maxL = cfg.mode === 'individual' ? Math.max(cfg.level, WM.maxLevelFor(cfg.playerId)) : 5;
      const pick = (arr) => U.shuffle(arr)[0];
      WM.runQuestions(shell, (i) => {
        const lvl = Math.min(maxL, cfg.level + Math.floor(correct / 3));
        shell.setLevel(lvl);
        const wantTF = i % 4 === 3; const c0 = pool.filter((x) => !used.has(x.k));
        const c = pick(c0.filter((x) => x.l === lvl && x.tf === wantTF)) || pick(c0.filter((x) => x.l === lvl)) || pick(c0.filter((x) => Math.abs(x.l - lvl) === 1)) || pick(c0) || pick(pool);
        used.add(c.k);
        return c.tf ? tfItem(c.r) : mcqItem(c.r);
      }, { count: cfg.rounds || 10, onResult: (ok) => { if (ok) correct++; } });
    },
  });

  WM.register({
    id: 'detective', cat: 'individual', icon: 'search', minLevel: 2, modes: ['individual'], timerKey: 'advanced', rounds: 3, roundsLabel: 'Cases', maxRounds: D.detective.length,
    title: 'Inventory Detective', desc: 'Investigate stock differences: find the discrepancy, identify the root cause and choose the corrective action.',
    how: ['Each case gives you system vs physical stock and a transaction log.', 'Step 1: find the discrepancy. Step 2: the root cause. Step 3: the corrective action.', 'Score 80% or more to earn the Master Detective badge.'],
    start(shell, cfg) {
      const cases = U.byLevel(D.detective, cfg.level, Math.min(cfg.rounds || 3, D.detective.length));
      WM.runQuestions(shell, casesToItems(cases, 'Case'), { finish: () => { const p = shell.parts[0]; const n = p.correct + p.wrong; return { badges: n && p.correct / n >= 0.8 ? ['detective'] : [] }; } });
    },
  });

  WM.register({
    id: 'kpi', cat: 'individual', icon: 'chart', minLevel: 3, modes: ['individual'], timerKey: 'advanced', rounds: 3, roundsLabel: 'Reports', maxRounds: D.kpi.length,
    title: 'Warehouse KPI Challenge', desc: 'Analyse real-style KPI reports, calculate indicators, find weaknesses and recommend corrective actions.',
    how: ['Read the KPI report carefully — some values must be calculated.', 'Identify the weakest area against its target.', 'Choose the action that fixes the cause, not the symptom.'],
    start(shell, cfg) { WM.runQuestions(shell, casesToItems(U.byLevel(D.kpi, cfg.level, Math.min(cfg.rounds || 3, D.kpi.length)))); },
  });

  /* =================================================================
     B — TEAM COMPETITION
     ================================================================= */
  WM.register({
    id: 'manager', cat: 'team', icon: 'warehouse', minLevel: 1, modes: ['team'], timerKey: 'decision', rounds: 3, roundsLabel: 'Situations per team',
    title: 'Warehouse Manager Challenge', desc: 'Each team runs its own simulated warehouse. Every decision changes service, accuracy, cost, morale and safety.',
    how: ['Teams take turns facing a management situation.', 'Each option has consequences on five warehouse metrics.', 'Points for decision quality + a final warehouse-health bonus.'],
    start(shell, cfg) { WM.runDecisions(shell, U.byLevel(D.manager, cfg.level, perTeam(shell, cfg, D.manager.length))); },
  });

  WM.register({
    id: 'crisis', cat: 'team', icon: 'alert', minLevel: 1, modes: ['team'], timerKey: 'decision', rounds: 2, roundsLabel: 'Crises per team',
    title: 'Warehouse Crisis Management', desc: 'System failures, power cuts, delayed deliveries, discrepancies, staff shortages and urgent orders — decide under pressure.',
    how: ['A crisis hits the team’s warehouse — react before time runs out.', 'Think: people → product → process → customer.', 'No decision in time also has consequences.'],
    start(shell, cfg) { WM.runDecisions(shell, U.byLevel(D.crisis, cfg.level, perTeam(shell, cfg, D.crisis.length)), { crisis: true }); },
  });

  WM.register({
    id: 'kpibattle', cat: 'team', icon: 'chart', minLevel: 1, modes: ['team'], timerKey: 'team', rounds: 3, roundsLabel: 'Reports',
    title: 'The Warehouse KPI Battle', desc: 'Teams receive operational reports, calculate KPIs, diagnose problems and propose solutions — turn by turn.',
    how: ['Each question goes to the next team in turn.', 'Calculations and diagnosis questions use the same report.', 'Correct answers and explanations are shown after each turn.'],
    start(shell, cfg) { WM.runQuestions(shell, casesToItems(U.byLevel(D.kpiBattle, cfg.level, Math.min(cfg.rounds || 3, D.kpiBattle.length)))); },
  });

  /* =================================================================
     C — CLASSROOM
     ================================================================= */
  WM.register({
    id: 'wwyd', cat: 'classroom', icon: 'hint', minLevel: 1, modes: ['team'], timerKey: 'classroom', rounds: 6, roundsLabel: 'Situations',
    title: 'What Would You Do?', desc: 'A realistic warehouse situation on screen. Every team votes, then the trainer reveals the best decision and why.',
    how: ['Read the situation aloud and let teams discuss.', 'Record each team’s vote (A–D) on screen.', 'Press “Reveal” — every team scores according to the quality of its choice.'],
    start(shell, cfg) {
      const items = U.byLevel(D.wwyd, cfg.level, Math.min(cfg.rounds || 6, D.wwyd.length)); let i = 0;
      show();
      function show() {
        if (shell.dead) return;
        if (i >= items.length) return shell.finish();
        const it = items[i]; const order = U.shuffle(it.o.map((_, k) => k)); const votes = {}; let locked = false;
        shell.setTurn(-1); shell.setProgress(i, items.length, `Situation ${i + 1} of ${items.length}`);
        shell.stage.innerHTML = `
          <div class="card qcard big">
            ${metaTags(it)}
            <h3 class="dec-title">${esc(it.title)}</h3>
            <p class="situation">${esc(it.s)}</p>
            <div class="dec-opts">${order.map((k, j) => `<div class="dec-opt static" data-k="${k}"><b>${U.letter(j)}</b><span>${esc(it.o[k][0])}</span></div>`).join('')}</div>
            <div class="votes"><p class="hint">Record each team’s vote:</p>${shell.parts.map((p, pi) => `<div class="vote-row" data-p="${pi}"><span>${esc(p.name)}</span>${order.map((k, j) => `<button class="chip-btn" data-v="${k}">${U.letter(j)}</button>`).join('')}</div>`).join('')}</div>
            <div class="q-actions"><button class="btn primary" id="wReveal">${icon('eye', 16)} Reveal best decision</button></div>
            <div id="fb"></div>
          </div>`;
        const sec = WM.timerFor(cfg, shell.game);
        shell.startTimer(sec, () => WM.toast('Time is up — record votes and reveal.', 'warn'));
        shell.onReveal = reveal; U.$('#wReveal').onclick = reveal;
        U.$$('.vote-row', shell.stage).forEach((row) => U.$$('button', row).forEach((b) => (b.onclick = () => {
          if (locked) return; votes[row.dataset.p] = +b.dataset.v; U.$$('button', row).forEach((x) => x.classList.toggle('on', x === b));
        })));
        function reveal() {
          if (locked || shell.dead) return; locked = true; shell.onReveal = null; const used = shell.stopTimer();
          U.$('#wReveal').remove();
          U.$$('.dec-opt', shell.stage).forEach((b) => { const k = +b.dataset.k; const [cls, lab] = rateOpt(it.o[k][1]); b.classList.add(cls); b.insertAdjacentHTML('beforeend', `<em class="rate"><b>${lab}</b> — ${esc(it.o[k][3])}</em>`); });
          const res = shell.parts.map((p, pi) => {
            if (votes[pi] == null) return `<span class="delta">${esc(p.name)}: no vote</span>`;
            const pts = shell.award(pi, { fraction: it.o[votes[pi]][1] / 100, level: it.l, topic: it.t, used, total: sec });
            return `<span class="delta ${pts > 0 ? 'up' : 'down'}">${esc(p.name)}: ${pts > 0 ? '+' : ''}${pts}</span>`;
          }).join('');
          U.$('#fb').innerHTML = WM.feedback(true, 'Best decision revealed', null, it.e, it.ar, `<div class="deltas">${res}</div>`) +
            `<div class="q-actions"><button class="btn primary" id="qNext">${i + 1 >= items.length ? 'See results' : 'Next situation'} ${icon('play', 16)}</button></div>`;
          U.$('#qNext').onclick = () => { i++; show(); };
        }
      }
    },
  });

  WM.register({
    id: 'fastest', cat: 'classroom', icon: 'bolt', minLevel: 1, modes: ['team'], timerKey: 'classroom', rounds: 10, roundsLabel: 'Questions', maxRounds: D.fastest.length,
    title: 'Fastest Answer Wins', desc: 'One question on screen, all teams race. The trainer records who answered first — a wrong answer passes the chance to the others.',
    how: ['Teams shout or raise a hand to answer.', 'Trainer: click the team that answered first, then the option they gave.', 'Wrong answer = that team is locked out for this question; faster = more points.'],
    start(shell, cfg) {
      const qs = U.sample(D.fastest, Math.min(cfg.rounds || 10, D.fastest.length)).map((r) => mcqItem([cfg.level, r[0], r[1], r[2], '', '']));
      let i = 0; show();
      function show() {
        if (shell.dead) return;
        if (i >= qs.length) return shell.finish();
        const it = qs[i]; let active = null; const out = new Set(); let locked = false;
        shell.setTurn(-1); shell.setProgress(i, qs.length, `Question ${i + 1} of ${qs.length}`);
        shell.stage.innerHTML = `
          <div class="card qcard big">
            ${metaTags(it)}
            <h3 class="q-text xl">${esc(it.q)}</h3>
            <div class="options">${it.o.map((o, k) => `<button class="opt" data-k="${k}"><b>${U.letter(k)}</b><span>${esc(o)}</span></button>`).join('')}</div>
            <div class="buzz"><p class="hint">1 — Who answered first?  2 — Click the option they gave.</p>
              <div class="buzz-row">${shell.parts.map((p, k) => `<button class="chip-btn team" data-t="${k}">${icon('team', 16)} ${esc(p.name)}</button>`).join('')}</div></div>
            <div id="fb"></div>
          </div>`;
        const sec = WM.timerFor(cfg, shell.game);
        shell.startTimer(sec, () => end(null, 'timeout'));
        shell.onReveal = () => end(null, 'reveal');
        U.$$('[data-t]', shell.stage).forEach((b) => (b.onclick = () => {
          const k = +b.dataset.t; if (locked || out.has(k)) return; active = k; shell.setTurn(k);
          U.$$('[data-t]', shell.stage).forEach((x) => x.classList.toggle('on', x === b));
        }));
        U.$$('.opt', shell.stage).forEach((b) => (b.onclick = () => {
          if (locked) return; if (active == null) return WM.toast('First select the team that answered.', 'warn');
          const k = +b.dataset.k; const used = shell.timer.used;
          if (it.correct.includes(k)) { shell.stopTimer(); const pts = shell.award(active, { fraction: 1, topic: it.t, used, total: sec }); end(active, 'win', pts); }
          else {
            shell.award(active, { fraction: 0, topic: it.t, used, total: sec }); b.classList.add('wrong'); b.disabled = true; out.add(active);
            const tb = U.$(`[data-t="${active}"]`, shell.stage); tb.classList.remove('on'); tb.classList.add('out'); tb.disabled = true;
            WM.toast(`${esc(shell.parts[active].name)} is wrong — another team can answer!`, 'warn'); active = null;
            if (out.size >= shell.parts.length) end(null, 'none');
          }
        }));
        function end(winner, why, pts) {
          if (locked || shell.dead) return; locked = true; shell.onReveal = null; shell.stopTimer();
          U.$$('.opt', shell.stage).forEach((b) => { b.disabled = true; if (it.correct.includes(+b.dataset.k)) b.classList.add('right'); });
          const title = why === 'win' ? `${shell.parts[winner].name} got it first!` : why === 'timeout' ? 'Time is up — nobody scores.' : why === 'none' ? 'No team found the answer.' : 'Answer revealed';
          U.$('#fb').innerHTML = WM.feedback(why === 'win', title, why === 'win' ? pts : null, `Correct answer: ${it.o[it.correct[0]]}`, '') +
            `<div class="q-actions"><button class="btn primary" id="qNext">${i + 1 >= qs.length ? 'See results' : 'Next question'} ${icon('play', 16)}</button></div>`;
          U.$('#qNext').onclick = () => { i++; show(); };
        }
      }
    },
  });

  const LADDER = [5, 10, 15, 20, 30, 40, 50, 60, 75, 90, 110, 130, 150, 175, 200]; const SAFE = [4, 9];
  WM.register({
    id: 'millionaire', cat: 'classroom', icon: 'crown', minLevel: 1, modes: ['team'], timerKey: 'auto', contestant: true, noLevel: true,
    title: 'Who Wants to Be a Warehouse Master?', desc: '15 questions from Trainee to Master on a points ladder, with safe havens and three lifelines.',
    how: ['Choose a contestant team (or the whole class).', 'Safe havens at question 5 and 10. A wrong answer drops you to the last safe haven.', 'Lifelines: 50:50, Ask the Audience, Ask the Trainer (+30 s). You may walk away at any time.'],
    start(shell, cfg) {
      const qs = D.millionaire.map((r) => mcqItem([r[0], r[1], r[2], r[3], r[4], '']));
      const life = { fifty: true, aud: true, trainer: true }; let i = 0; let won = 0;
      show();
      function ladderHtml() { return LADDER.map((v, k) => `<li class="${k === i ? 'cur' : k < i ? 'done' : ''} ${SAFE.includes(k) ? 'safe' : ''}"><span>${k + 1}</span><b>${v}</b></li>`).reverse().join(''); }
      function show() {
        if (shell.dead) return;
        const it = qs[i]; let locked = false; shell.setLevel(it.l);
        shell.setProgress(i, qs.length, `Question ${i + 1} of 15 · for ${LADDER[i]} points`);
        shell.stage.innerHTML = `
          <div class="mill">
            <div class="card qcard big">
              ${metaTags(it)}
              <h3 class="q-text xl">${esc(it.q)}</h3>
              <div class="options">${it.o.map((o, k) => `<button class="opt" data-k="${k}"><b>${U.letter(k)}</b><span>${esc(o)}</span></button>`).join('')}</div>
              <div class="lifelines">
                <button class="btn" id="lf50" ${life.fifty ? '' : 'disabled'}>50 : 50</button>
                <button class="btn" id="lfAud" ${life.aud ? '' : 'disabled'}>${icon('team', 16)} Ask the Audience</button>
                <button class="btn" id="lfTr" ${life.trainer ? '' : 'disabled'}>${icon('user', 16)} Ask the Trainer</button>
                <button class="btn ghost" id="walk">${icon('exit', 16)} Walk away with ${won}</button>
              </div>
              <div id="aud"></div><div id="fb"></div>
            </div>
            <ol class="card ladder">${ladderHtml()}</ol>
          </div>`;
        const sec = WM.timerFor(cfg, shell.game, it.l);
        shell.startTimer(sec, () => answer(null, 'timeout'));
        shell.onReveal = () => answer(null, 'reveal');
        U.$$('.opt', shell.stage).forEach((b) => (b.onclick = () => answer(+b.dataset.k)));
        U.$('#lf50').onclick = () => {
          if (locked || !life.fifty) return; life.fifty = false; U.$('#lf50').disabled = true;
          U.shuffle([0, 1, 2, 3].filter((k) => k !== it.correct[0])).slice(0, 2).forEach((k) => { const b = U.$(`.opt[data-k="${k}"]`, shell.stage); b.disabled = true; b.classList.add('gone'); });
        };
        U.$('#lfAud').onclick = () => {
          if (locked || !life.aud) return; life.aud = false; U.$('#lfAud').disabled = true;
          const c = it.correct[0]; const right = U.rand(Math.max(30, 78 - it.l * 8), Math.max(45, 90 - it.l * 8));
          const others = [0, 1, 2, 3].filter((k) => k !== c); let rest = 100 - right; const vals = {};
          others.forEach((k, j) => { const v = j === others.length - 1 ? rest : U.rand(0, rest); vals[k] = v; rest -= v; }); vals[c] = right;
          U.$('#aud').innerHTML = `<div class="poll">${[0, 1, 2, 3].map((k) => `<div><i style="height:${vals[k]}%"></i><b>${vals[k]}%</b><span>${U.letter(k)}</span></div>`).join('')}</div>`;
        };
        U.$('#lfTr').onclick = () => {
          if (locked || !life.trainer) return; life.trainer = false; U.$('#lfTr').disabled = true;
          shell.timer.left += 30; shell.timer.total += 30; WM.toast('Ask the Trainer: +30 seconds for a hint from your trainer.', 'info');
        };
        U.$('#walk').onclick = () => { if (locked) return; if (confirm(`Walk away with ${won} points?`)) { locked = true; shell.stopTimer(); finish(`Walked away with ${won} points`); } };
        function answer(k, why) {
          if (locked || shell.dead) return; locked = true; shell.onReveal = null; const used = shell.stopTimer();
          const ok = k != null && it.correct.includes(k);
          U.$$('.opt', shell.stage).forEach((b) => { b.disabled = true; const kk = +b.dataset.k; if (it.correct.includes(kk)) b.classList.add('right'); else if (kk === k) b.classList.add('wrong'); });
          shell.award(0, { fraction: ok ? 1 : 0, level: it.l, topic: it.t, used, total: sec, pts: 0 });
          if (ok) {
            won = LADDER[i];
            const last = i === qs.length - 1;
            U.$('#fb').innerHTML = WM.feedback(true, last ? 'WAREHOUSE MASTER!' : `Correct! You now have ${won} points.`, null, it.e, '') + `<div class="q-actions"><button class="btn primary" id="qNext">${last ? 'See results' : `Next: ${LADDER[i + 1]} points`} ${icon('play', 16)}</button></div>`;
            U.$('#qNext').onclick = () => { if (last) finish('Answered all 15 questions — Warehouse Master!'); else { i++; show(); } };
          } else {
            const safe = SAFE.filter((s) => s < i).pop(); won = safe != null ? LADDER[safe] : 0;
            U.$('#fb').innerHTML = WM.feedback(false, why === 'timeout' ? 'Time is up!' : why === 'reveal' ? 'Answer revealed' : 'Wrong answer', null, it.e, '') + `<p class="center"><b>You leave with ${won} points (safe haven).</b></p><div class="q-actions"><button class="btn primary" id="qNext">See results</button></div>`;
            U.$('#qNext').onclick = () => finish(`Reached question ${i + 1} · leaves with ${won} points`);
          }
        }
      }
      function finish(sub) { shell.bonus(0, won, 'ladder winnings'); shell.finish({ headline: `${esc(shell.parts[0].name)} wins ${won} points`, sub }); }
    },
  });

  WM.register({
    id: 'escape', cat: 'classroom', icon: 'door', minLevel: 1, modes: ['team'], timerKey: 'escape', contestant: true, noLevel: true,
    title: 'Warehouse Escape Challenge', desc: 'Solve seven warehouse puzzles in sequence. Each correct answer unlocks the next room. Ship the critical order before time runs out!',
    how: ['One mission clock for all rooms (default 8 minutes).', 'Wrong answers cost points; hints cost 5 points.', 'Unlock all rooms to complete the mission and earn a time bonus.'],
    start(shell, cfg) {
      const M = D.escape; const rooms = M.rooms.map((r) => { if (r.type !== 'choice') return r; const order = U.shuffle(r.o.map((_, k) => k)); return Object.assign({}, r, { o: order.map((k) => r.o[k]), answer: order.indexOf(0) }); });
      let i = 0; let failed = false;
      const sec = WM.timerFor(cfg, shell.game);
      shell.startTimer(sec, () => { failed = true; done(); });
      shell.onReveal = () => {
        if (!confirm('Reveal and skip this room? No points are awarded.')) return;
        const r = rooms[i]; if (!r || r.solved) return;
        r.solved = true; shell.award(0, { fraction: 0, level: r.l, topic: r.t, noPenalty: true });
        WM.toast(`Answer: ${r.type === 'choice' ? r.o[r.answer] : r.answer}`, 'info'); i++; i >= rooms.length ? done() : show();
      };
      show();
      function show() {
        if (shell.dead) return;
        const r = rooms[i]; shell.setLevel(r.l); let hinted = false;
        shell.setProgress(i, rooms.length, `Room ${i + 1} of ${rooms.length}`);
        shell.stage.innerHTML = `
          <div class="card escape">
            <div class="rooms">${rooms.map((x, k) => `<div class="room ${k < i ? 'open' : k === i ? 'cur' : ''}">${icon(k < i ? 'unlock' : 'lock', 18)}<span>${k + 1}</span></div>`).join('')}</div>
            ${i === 0 ? `<div class="mission"><b>${esc(M.title)}</b><p>${esc(M.story)}</p></div>` : ''}
            <p class="eyebrow">Room ${i + 1} — ${esc(r.title)}</p>
            <h3 class="q-text">${esc(r.q)}</h3>
            ${r.type === 'choice' ? `<div class="options">${r.o.map((o, k) => `<button class="opt" data-k="${k}"><b>${U.letter(k)}</b><span>${esc(o)}</span></button>`).join('')}</div>`
              : `<form class="code-form" id="codeF"><input type="number" step="any" inputmode="decimal" id="code" placeholder="Enter the unlock code" required><button class="btn primary">${icon('key', 16)} Unlock</button></form>`}
            <div class="q-actions"><button class="btn ghost" id="hintB">${icon('hint', 16)} Hint (−5 pts)</button></div>
            <div id="hint"></div><div id="fb"></div>
          </div>`;
        const t0 = shell.timer.used;
        const attempt = (val, btn) => {
          if (shell.dead || shell.done) return;
          const ok = r.type === 'choice' ? val === r.answer : Math.abs(Number(val) - r.answer) < 0.01;
          if (r.solved) return;
          if (ok) {
            r.solved = true;
            const pts = shell.award(0, { fraction: 1, level: r.l, topic: r.t, used: shell.timer.used - t0 });
            U.$('#fb').innerHTML = WM.feedback(true, `Room unlocked!`, pts, r.e, '') + `<div class="q-actions"><button class="btn primary" id="qNext">${i + 1 >= rooms.length ? 'Complete mission' : 'Enter next room'} ${icon('play', 16)}</button></div>`;
            U.$$('.opt, #codeF button, #hintB', shell.stage).forEach((b) => (b.disabled = true));
            U.$('#qNext').onclick = () => { i++; i >= rooms.length ? done() : show(); };
          } else {
            shell.award(0, { fraction: 0, level: r.l, topic: r.t, used: shell.timer.used - t0 });
            if (btn) { btn.classList.add('wrong'); btn.disabled = true; }
            const card = U.$('.escape', shell.stage); card.classList.remove('shake'); void card.offsetWidth; card.classList.add('shake');
            WM.toast('Wrong code — the door stays locked.', 'warn');
          }
        };
        U.$$('.opt', shell.stage).forEach((b) => (b.onclick = () => attempt(+b.dataset.k, b)));
        const f = U.$('#codeF'); if (f) { f.onsubmit = (e) => { e.preventDefault(); attempt(U.$('#code').value); }; U.$('#code').focus(); }
        U.$('#hintB').onclick = () => { if (hinted) return; hinted = true; U.$('#hintB').disabled = true; U.$('#hint').innerHTML = `<div class="fb mid"><div class="fb-head">${icon('hint', 18)}<strong>Hint</strong></div><p>${esc(r.hint)}</p></div>`; shell.bonus(0, -5, 'hint used'); };
      }
      function done() {
        if (shell.done) return; const left = Math.round(shell.timer.left); shell.stopTimer();
        const solved = Math.min(i, rooms.length);
        if (!failed && solved >= rooms.length) { const b = Math.round(left / 6); shell.bonus(0, b, 'time bonus'); shell.finish({ headline: 'Mission accomplished!', sub: `All ${rooms.length} rooms unlocked with ${U.fmt(left)} left · time bonus +${b}` }); }
        else shell.finish({ headline: 'Mission failed — time ran out', sub: `${solved} of ${rooms.length} rooms unlocked. Try again!` });
      }
    },
  });
})();
