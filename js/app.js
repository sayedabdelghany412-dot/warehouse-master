/* =====================================================================
   WAREHOUSE MASTER — Application: routing, pages, trainer dashboard,
   leaderboard, session report, CSV export
   © Sayed Abdelghany | Supply Chain Excellence — All Rights Reserved
   ===================================================================== */
(function () {
  'use strict';
  const WM = window.WM, U = WM.U, esc = U.esc, icon = WM.icon;
  const app = () => U.$('#app');

  /* ---------------- shared components ---------------- */
  function playerCard(p, compact) {
    if (!p) return `
      <div class="card player-card">
        <h3>${icon('user')} Who is playing?</h3>
        <p class="muted">Create your player profile to save XP, levels and badges on this device.</p>
        <form class="inline-form" id="newPlayerF"><input id="newPlayerN" maxlength="30" placeholder="Your name" required><button class="btn primary">Start</button></form>
        ${WM.Players.all().length ? `<p class="small"><a href="#/profile">Or choose an existing player →</a></p>` : ''}
      </div>`;
    const li = WM.levelInfo(p.xp); const acc = U.pct(p.correct, p.correct + p.wrong);
    return `
      <div class="card player-card">
        <div class="pc-top"><div class="avatar">${esc(p.name.slice(0, 1).toUpperCase())}</div><div><h3>${esc(p.name)}</h3><p class="muted">Level ${li.l} · ${esc(li.name)}</p></div></div>
        <div class="xp"><div class="progress-bar"><i style="width:${li.pct}%"></i></div><div class="xp-row"><span><b>${p.xp}</b> XP</span><span>${li.next ? `${li.toNext} XP to Level ${li.l + 1}` : 'Max level'}</span></div></div>
        ${compact ? '' : `<div class="mini-stats"><div><b>${p.correct}</b><span>Correct</span></div><div><b>${acc}%</b><span>Accuracy</span></div><div><b>${p.badges.length}</b><span>Badges</span></div></div>`}
        <div class="pc-actions">${p.lastSpin !== new Date().toDateString() ? `<button class="btn sm lucky-btn" id="dailySpin">🎡 Daily lucky spin</button>` : ''}<a class="btn sm" href="#/profile">${icon('medal', 16)} Profile & badges</a><a class="btn sm ghost" href="#/profile" id="switchP">Switch player</a></div>
      </div>`;
  }
  function bindDailySpin(after) {
    const b = U.$('#dailySpin'); if (!b) return;
    b.onclick = () => {
      const p = WM.Players.current(); if (!p || p.lastSpin === new Date().toDateString()) return;
      p.lastSpin = new Date().toDateString(); WM.Players.update(p); b.remove();
      WM.luckySpin({ sub: 'One free spin every day — win bonus XP!' }).then((v) => { if (v > 0) WM.addXP(p.id, v); after ? after() : route(); });
    };
  }
  function bindPlayerForm(after) {
    const f = U.$('#newPlayerF'); if (!f) return;
    f.onsubmit = (e) => { e.preventDefault(); const p = WM.Players.create(U.$('#newPlayerN').value); if (p) { WM.toast(`Welcome, <b>${esc(p.name)}</b>!`, 'good'); after ? after(p) : route(); } };
  }
  const isLocked = (g) => g.cat === 'individual' || g.cat === 'sim' ? (() => { const p = WM.Players.current(); return !WM.Settings.get().override && (!p ? g.minLevel > 1 : WM.levelOf(p.xp) < g.minLevel); })() : false;
  const modeTag = (g) => (g.modes.includes('individual') ? `<span class="tag">${icon('user', 14)} Individual</span>` : '') + (g.modes.includes('team') ? `<span class="tag">${icon('team', 14)} ${g.cat === 'classroom' ? 'Class / Teams' : 'Teams'}</span>` : '');
  function gameCard(g) {
    const locked = isLocked(g); const xp = WM.Settings.get().levelXP[g.minLevel - 1];
    return `<a class="card game-card ${locked ? 'locked' : ''}" href="#/play/${g.id}">
      <div class="gc-icon">${icon(g.icon, 26)}</div>
      <div class="gc-body"><h3>${esc(g.title)}</h3><p>${esc(g.desc)}</p><div class="tags">${modeTag(g)}${g.cat === 'individual' || g.cat === 'sim' ? `<span class="tag lvl">From Level ${g.minLevel}</span>` : ''}<span class="tag">${icon('clock', 14)} ${esc(WM.timerLabel(g))}</span></div></div>
      ${locked ? `<div class="lock-ov">${icon('lock', 22)}<span>Unlocks at Level ${g.minLevel} · ${xp} XP</span></div>` : `<span class="gc-go">Play ${icon('play', 14)}</span>`}
    </a>`;
  }

  /* ---------------- pages ---------------- */
  function pageHome() {
    const p = WM.Players.current();
    app().innerHTML = `
      <section class="hero">
        <div class="hero-text">
          <span class="eyebrow light">Professional Training Edition</span>
          <h1>Warehouse Master</h1>
          <p class="lead">Can You Run a Warehouse?</p>
          <p>Practical games, team competitions, classroom challenges and real warehouse simulations — from Warehouse Trainee to Warehouse Master.</p>
          <div class="hero-actions"><a class="btn primary lg" href="#/cat/individual">${icon('play')} Start playing</a><a class="btn ghost-light lg" href="#/trainer">${icon('sliders')} Trainer dashboard</a></div>
        </div>
        <div class="hero-side">${playerCard(p)}</div>
      </section>
      <h2 class="section-title">Choose a game category</h2>
      <div class="grid cats">${Object.entries(WM.CATS).map(([k, c]) => `
        <a class="card cat-card" href="#/cat/${k}"><div class="cat-code">${c.code}</div><div class="gc-icon">${icon(c.icon, 28)}</div><h3>${esc(c.title)}</h3><p>${esc(c.desc)}</p><span class="muted small">${WM.gamesIn(k).length} games</span></a>`).join('')}</div>
      <h2 class="section-title">Five levels of mastery</h2>
      <div class="levels">${WM.LEVELS.map((L, i) => `<div class="level-step ${p && WM.levelOf(p.xp) >= L.n ? 'reached' : ''}"><span class="ln">${L.n}</span><b>${esc(L.name)}</b><small class="ar-inline" dir="rtl" lang="ar">${esc(L.ar)}</small><small>${esc(L.desc)}</small><small class="xpreq">${WM.Settings.get().levelXP[i]} XP</small></div>`).join('')}</div>
      <h2 class="section-title">18 warehouse subjects</h2>
      <div class="chips">${Object.values(WM.TOPICS).map((t) => `<span class="chip">${esc(t.en)}</span>`).join('')}</div>`;
    bindPlayerForm(); bindDailySpin();
  }

  function pageCategory(cat) {
    const c = WM.CATS[cat]; if (!c) return pageHome();
    const p = WM.Players.current();
    app().innerHTML = `
      <div class="page-head"><div class="gc-icon big">${icon(c.icon, 30)}</div><div><p class="eyebrow">Category ${c.code}</p><h1>${esc(c.title)}</h1><p class="muted">${esc(c.desc)}</p></div></div>
      ${(cat === 'individual' || cat === 'sim') && !p ? `<div class="notice">${icon('user')} Create or choose a player to save your progress and unlock advanced games. <a href="#/profile">Choose player →</a></div>` : ''}
      ${cat === 'team' || cat === 'classroom' ? `<div class="notice">${icon('team')} Teams: <b>${WM.Teams.get().map(esc).join(' · ')}</b> — change them when you launch a game or in the <a href="#/trainer">Trainer dashboard</a>.</div>` : ''}
      <div class="grid games">${WM.gamesIn(cat).map(gameCard).join('')}</div>`;
  }

  function pageLaunch(id, host) {
    const g = WM.GAMES[id]; if (!g) return pageHome();
    const s = WM.Settings.get(); const root = host || app();
    let mode = g.modes[0];
    root.innerHTML = `
      ${host ? '' : `<a class="back" href="#/cat/${g.cat}">← ${esc(WM.CATS[g.cat].title)}</a>`}
      <div class="launch-grid">
        <div class="card">
          <div class="pc-top"><div class="gc-icon big">${icon(g.icon, 30)}</div><div><p class="eyebrow">${esc(WM.CATS[g.cat].title)}</p><h2>${esc(g.title)}</h2></div></div>
          <p>${esc(g.desc)}</p>
          <h4>How to play</h4><ul class="how">${g.how.map((h) => `<li>${esc(h)}</li>`).join('')}</ul>
          <h4>Scoring</h4><p class="small muted">Base points per level: ${s.points.join(' / ')} · speed bonus up to ${s.speedBonus}% · wrong answer ${s.penalty ? '−' + s.penalty : '0'} pts. Timer: ${esc(WM.timerLabel(g))}.</p>
        </div>
        <form class="card form" id="lf">
          <h3>${icon('sliders')} Game setup</h3>
          ${g.modes.length > 1 ? `<label>Mode<div class="seg" id="modeSeg">${g.modes.map((m) => `<button type="button" data-m="${m}" class="${m === mode ? 'on' : ''}">${m === 'individual' ? 'Individual' : 'Teams'}</button>`).join('')}</div></label>` : ''}
          <div id="whoBox"></div>
          ${g.noLevel ? '' : `<label>Difficulty level<select id="lfLevel"></select></label><p class="small muted" id="lvlNote"></p>`}
          ${g.rounds ? `<label>${esc(g.roundsLabel || 'Rounds')}<input type="number" id="lfRounds" min="1" max="${g.maxRounds || 20}" value="${Math.min(g.rounds, g.maxRounds || 99)}"></label>` : ''}
          <label>Timer (seconds) <span class="muted small">— leave empty for default</span><input type="number" id="lfTimer" min="5" max="1800" placeholder="${esc(WM.timerLabel(g))}"></label>
          <div id="lockMsg"></div>
          <button class="btn primary lg block" id="lfStart">${icon('play')} Start game</button>
        </form>
      </div>`;
    const seg = U.$('#modeSeg', root);
    if (seg) U.$$('button', seg).forEach((b) => (b.onclick = () => { mode = b.dataset.m; U.$$('button', seg).forEach((x) => x.classList.toggle('on', x === b)); renderWho(); }));
    function renderWho() {
      const box = U.$('#whoBox', root);
      if (mode === 'individual') {
        const all = WM.Players.all(); const cur = WM.Players.current();
        box.innerHTML = `<label>Player<select id="lfPlayer">${all.map((p) => `<option value="${p.id}" ${cur && cur.id === p.id ? 'selected' : ''}>${esc(p.name)} — L${WM.levelOf(p.xp)} · ${p.xp} XP</option>`).join('')}<option value="__new" ${all.length ? '' : 'selected'}>+ New player…</option></select></label><label id="newNameL" class="${all.length ? 'hidden' : ''}">New player name<input id="lfNewName" maxlength="30" placeholder="Enter name"></label>`;
        U.$('#lfPlayer', root).onchange = (e) => { U.$('#newNameL', root).classList.toggle('hidden', e.target.value !== '__new'); if (e.target.value !== '__new') WM.Players.setCurrent(e.target.value); renderLevels(); };
      } else if (g.contestant) {
        box.innerHTML = `<label>Contestant<select id="lfCont"><option>Whole Class</option>${WM.Teams.get().map((t) => `<option>${esc(t)}</option>`).join('')}</select></label>`;
      } else {
        const teams = WM.Teams.get(); const min = g.cat === 'team' ? 2 : 1;
        box.innerHTML = `<label>Number of teams<select id="lfN">${[1, 2, 3, 4].filter((x) => x >= min).map((x) => `<option ${x === Math.max(min, teams.length) ? 'selected' : ''}>${x}</option>`).join('')}</select></label><div id="teamNames" class="team-names"></div>`;
        const names = () => { const n = +U.$('#lfN', root).value; const cur = U.$$('#teamNames input', root).map((x) => x.value); U.$('#teamNames', root).innerHTML = Array.from({ length: n }, (_, k) => `<input maxlength="24" value="${esc(cur[k] || teams[k] || ['Team Alpha', 'Team Bravo', 'Team Charlie', 'Team Delta'][k])}" placeholder="Team ${k + 1} name">`).join(''); };
        U.$('#lfN', root).onchange = names; names();
      }
      renderLevels();
    }
    function renderLevels() {
      const sel = U.$('#lfLevel', root); const lock = U.$('#lockMsg', root); const start = U.$('#lfStart', root);
      let max = 5; let pl = null;
      if (mode === 'individual') { const v = U.$('#lfPlayer', root) && U.$('#lfPlayer', root).value; pl = v && v !== '__new' ? WM.Players.get(v) : null; max = s.override ? 5 : pl ? WM.levelOf(pl.xp) : 1; }
      if (sel) {
        const prev = +sel.value || 0;
        sel.innerHTML = WM.LEVELS.map((L) => `<option value="${L.n}" ${L.n > max ? 'disabled' : ''}>${L.n > max ? '🔒 ' : ''}Level ${L.n} — ${esc(L.name)}</option>`).join('');
        sel.value = String(Math.min(max, prev || max));
        U.$('#lvlNote', root).textContent = mode === 'individual' ? (s.override ? 'Trainer override is ON — all levels unlocked.' : `Levels unlock with XP: ${s.levelXP.map((x, i) => `L${i + 1} ${x}`).join(' · ')}`) : 'Team & classroom levels are chosen by the trainer.';
      }
      const needs = mode === 'individual' && !s.override && g.minLevel > max;
      lock.innerHTML = needs ? `<div class="notice warn">${icon('lock')} This game unlocks at <b>Level ${g.minLevel}</b> (${s.levelXP[g.minLevel - 1]} XP). Keep playing other games to earn XP — or ask the trainer to enable the override.</div>` : '';
      start.disabled = needs;
    }
    renderWho();
    U.$('#lf', root).onsubmit = (e) => {
      e.preventDefault();
      const cfg = { game: g.id, mode, level: g.noLevel ? 1 : +U.$('#lfLevel', root).value || 1 };
      const r = U.$('#lfRounds', root); if (r) cfg.rounds = Math.max(1, Math.min(+r.max, +r.value || g.rounds));
      const t = +U.$('#lfTimer', root).value; if (t >= 5) cfg.timer = t;
      if (mode === 'individual') {
        let v = U.$('#lfPlayer', root).value;
        if (v === '__new') { const p = WM.Players.create(U.$('#lfNewName', root).value); if (!p) return WM.toast('Please enter a player name.', 'warn'); v = p.id; }
        cfg.playerId = v; WM.Players.setCurrent(v);
        const max = WM.maxLevelFor(v); if (g.minLevel > max) return WM.toast('This game is still locked for this player.', 'warn'); if (cfg.level > max) cfg.level = max;
      } else if (g.contestant) cfg.contestant = U.$('#lfCont', root).value;
      else { const names = U.$$('#teamNames input', root).map((x, k) => x.value.trim() || `Team ${k + 1}`); WM.Teams.set(names); cfg.teams = WM.Teams.get().slice(0, names.length); }
      WM.launch(cfg);
    };
  }

  function pageProfile() {
    const p = WM.Players.current(); const all = WM.Players.all(); const s = WM.Settings.get();
    app().innerHTML = `
      <div class="page-head"><div class="gc-icon big">${icon('user', 30)}</div><div><p class="eyebrow">Player profile</p><h1>${p ? esc(p.name) : 'Choose a player'}</h1><p class="muted">Progress is saved in this browser on this device.</p></div></div>
      <div class="launch-grid">
        <div>${playerCard(p)}
          <div class="card"><h3>${icon('team')} Players on this device</h3>
            ${all.length ? `<ul class="plist">${all.map((x) => `<li class="${p && p.id === x.id ? 'on' : ''}"><span><b>${esc(x.name)}</b><small>L${WM.levelOf(x.xp)} · ${x.xp} XP</small></span><span><button class="btn sm" data-use="${x.id}">Play as</button></span></li>`).join('')}</ul>` : '<p class="muted">No players yet.</p>'}
            ${p ? `<form class="inline-form" id="newPlayerF"><input id="newPlayerN" maxlength="30" placeholder="Add another player" required><button class="btn">Add</button></form>` : ''}
          </div></div>
        <div>
          <div class="card"><h3>${icon('medal')} Achievement badges</h3><div class="badges">${WM.BADGES.map((b) => `<div class="badge ${p && p.badges.includes(b.id) ? 'got' : ''}">${icon(b.icon, 26)}<b>${esc(b.name)}</b><small>${esc(b.desc)}</small></div>`).join('')}</div></div>
          <div class="card"><h3>${icon('unlock')} Unlockable challenges</h3><ul class="unlocks">${WM.GAME_ORDER.map((id) => WM.GAMES[id]).filter((g) => g.cat === 'individual' || g.cat === 'sim').map((g) => `<li class="${isLocked(g) ? 'locked' : ''}">${icon(isLocked(g) ? 'lock' : 'unlock', 16)} <a href="#/play/${g.id}">${esc(g.title)}</a><span>Level ${g.minLevel} · ${s.levelXP[g.minLevel - 1]} XP</span></li>`).join('')}</ul></div>
          ${p ? `<div class="card"><h3>${icon('chart')} Performance by subject</h3>${topicTable(p.topics)}</div>` : ''}
        </div>
      </div>`;
    bindPlayerForm(() => pageProfile()); bindDailySpin(() => pageProfile());
    U.$$('[data-use]').forEach((b) => (b.onclick = () => { WM.Players.setCurrent(b.dataset.use); pageProfile(); WM.toast('Player selected.', 'good'); }));
  }
  function topicTable(topics) {
    const rows = Object.entries(topics || {}).map(([t, v]) => ({ t, ...v, a: U.pct(v.c, v.c + v.w) })).sort((a, b) => a.a - b.a);
    if (!rows.length) return '<p class="muted">Play some games to see your strengths and weaknesses.</p>';
    return `<div class="table-wrap"><table class="tbl"><thead><tr><th>Subject</th><th>Correct</th><th>Wrong</th><th>Accuracy</th></tr></thead><tbody>${rows.map((r) => `<tr><td>${esc(WM.topicName(r.t))}</td><td>${r.c}</td><td>${r.w}</td><td><span class="pill ${WM.pillCls(r.a)}">${r.a}%</span></td></tr>`).join('')}</tbody></table></div>`;
  }

  function teamRows() {
    const T = WM.Session.get().teams;
    return Object.entries(T).map(([name, t]) => ({ name, ...t, perf: U.pct(t.c, t.c + t.w), avg: t.n ? t.time / t.n : 0 })).sort((a, b) => b.score - a.score);
  }
  function playerRows() {
    return WM.Players.all().map((p) => ({ p, perf: U.pct(p.correct, p.correct + p.wrong), avg: p.answers ? p.time / p.answers : 0 })).sort((a, b) => b.p.xp - a.p.xp);
  }
  function pageLeaderboard(tab = 'players') {
    const pr = playerRows(); const tr = teamRows();
    app().innerHTML = `
      <div class="page-head"><div class="gc-icon big">${icon('trophy', 30)}</div><div><p class="eyebrow">Live rankings</p><h1>Leaderboard</h1><p class="muted">Individual XP across all games · team points in the current training session.</p></div></div>
      <div class="seg tabs" id="lbTabs"><button data-t="players" class="${tab === 'players' ? 'on' : ''}">${icon('user', 16)} Individuals</button><button data-t="teams" class="${tab === 'teams' ? 'on' : ''}">${icon('team', 16)} Teams</button></div>
      <div class="card">${tab === 'players' ? (pr.length ? `
        ${podium(pr.slice(0, 3).map((r) => ({ name: r.p.name, score: r.p.xp, sub: WM.levelInfo(r.p.xp).name })))}
        <div class="table-wrap"><table class="tbl lb"><thead><tr><th>#</th><th>Player</th><th>Points (XP)</th><th>Level</th><th>Correct</th><th>Incorrect</th><th>Avg. time</th><th>Performance</th><th>Badges</th></tr></thead>
        <tbody>${pr.map((r, i) => `<tr><td>${i + 1}</td><td><b>${esc(r.p.name)}</b></td><td><b>${r.p.xp}</b></td><td>L${WM.levelOf(r.p.xp)} ${esc(WM.levelInfo(r.p.xp).name)}</td><td>${r.p.correct}</td><td>${r.p.wrong}</td><td>${r.avg.toFixed(1)}s</td><td><span class="pill ${WM.pillCls(r.perf)}">${r.perf}%</span></td><td>${r.p.badges.length}</td></tr>`).join('')}</tbody></table></div>` : '<p class="muted">No players yet.</p>')
        : (tr.length ? `
        ${podium(tr.slice(0, 3).map((r) => ({ name: r.name, score: r.score, sub: `${r.perf}% accuracy` })))}
        <div class="table-wrap"><table class="tbl lb"><thead><tr><th>#</th><th>Team</th><th>Points</th><th>Highest level</th><th>Correct</th><th>Incorrect</th><th>Avg. time</th><th>Performance</th></tr></thead>
        <tbody>${tr.map((r, i) => `<tr><td>${i + 1}</td><td><b>${esc(r.name)}</b></td><td><b>${r.score}</b></td><td>L${r.level || 1}</td><td>${r.c}</td><td>${r.w}</td><td>${r.avg.toFixed(1)}s</td><td><span class="pill ${WM.pillCls(r.perf)}">${r.perf}%</span></td></tr>`).join('')}</tbody></table></div>` : '<p class="muted">No team scores in this session yet. Launch a Team or Classroom game.</p>')}
      </div>
      <div class="actions"><button class="btn" id="csv">${icon('download')} Download results (CSV)</button><a class="btn" href="#/summary">${icon('list')} Session report</a></div>`;
    U.$$('#lbTabs button').forEach((b) => (b.onclick = () => pageLeaderboard(b.dataset.t)));
    U.$('#csv').onclick = exportCSV;
  }
  function podium(list) {
    if (!list.length) return '';
    const order = [1, 0, 2].filter((k) => list[k]);
    return `<div class="podium">${order.map((k) => `<div class="pod p${k + 1}"><span class="medal">${k + 1}</span><b>${esc(list[k].name)}</b><small>${esc(list[k].sub)}</small><div class="pod-bar">${list[k].score}</div></div>`).join('')}</div>`;
  }

  function sessionReport() {
    const S = WM.Session.get(); const tr = teamRows();
    const res = WM.Results.all().filter((r) => new Date(r.date).getTime() >= S.started);
    const ind = {}; res.filter((r) => r.mode === 'individual').forEach((r) => (ind[r.name] = (ind[r.name] || 0) + r.score));
    const topInd = Object.entries(ind).sort((a, b) => b[1] - a[1])[0];
    const acc = (o) => Object.entries(o).map(([k, v]) => ({ k, a: U.pct(v.c, v.c + v.w), n: v.c + v.w })).filter((x) => x.n >= 2);
    const cats = acc(S.cats).sort((a, b) => b.a - a.a); const games = acc(S.games).sort((a, b) => b.a - a.a);
    const topics = acc(S.topics).sort((a, b) => a.a - b.a);
    const weak = topics.filter((t) => t.a < 75).slice(0, 5); const strong = topics.filter((t) => t.a >= 85).sort((a, b) => b.a - a.a).slice(0, 5);
    return { S, tr, res, topInd, cats, games, weak, strong };
  }
  function pageSummary() {
    const R = sessionReport();
    const win = R.tr[0];
    app().innerHTML = `
      <div class="page-head"><div class="gc-icon big">${icon('list', 30)}</div><div><p class="eyebrow">Training session report</p><h1>Session Summary</h1><p class="muted">Since ${new Date(R.S.started).toLocaleString()} · ${R.res.length} result records</p></div></div>
      <div class="grid stats4">
        <div class="card stat"><span>${icon('trophy')} Winning team</span><b>${win ? esc(win.name) : '—'}</b><small>${win ? win.score + ' points' : 'No team games yet'}</small></div>
        <div class="card stat"><span>${icon('medal')} Top individual</span><b>${R.topInd ? esc(R.topInd[0]) : '—'}</b><small>${R.topInd ? R.topInd[1] + ' points this session' : 'No individual games yet'}</small></div>
        <div class="card stat"><span>${icon('chart')} Best category</span><b>${R.cats[0] ? esc(WM.CATS[R.cats[0].k].title) : '—'}</b><small>${R.cats[0] ? R.cats[0].a + '% accuracy' : 'Not enough data'}</small></div>
        <div class="card stat"><span>${icon('star')} Best game</span><b>${R.games[0] ? esc(WM.GAMES[R.games[0].k].title) : '—'}</b><small>${R.games[0] ? R.games[0].a + '% accuracy' : 'Not enough data'}</small></div>
      </div>
      <div class="launch-grid">
        <div class="card"><h3>${icon('flag')} Areas needing improvement</h3>${R.weak.length ? `<ul class="review">${R.weak.map((t) => `<li><span>${esc(WM.topicName(t.k))}</span><span class="ar-inline" dir="rtl" lang="ar">${esc(WM.TOPICS[t.k] ? WM.TOPICS[t.k].ar : '')}</span><b class="neg">${t.a}%</b></li>`).join('')}</ul>` : '<p class="muted">No weak subjects detected yet (below 75% with at least 2 answers).</p>'}</div>
        <div class="card"><h3>${icon('check')} Strongest subjects</h3>${R.strong.length ? `<ul class="review">${R.strong.map((t) => `<li><span>${esc(WM.topicName(t.k))}</span><span class="ar-inline" dir="rtl" lang="ar">${esc(WM.TOPICS[t.k] ? WM.TOPICS[t.k].ar : '')}</span><b class="posv">${t.a}%</b></li>`).join('')}</ul>` : '<p class="muted">Not enough data yet.</p>'}</div>
      </div>
      <div class="card"><h3>${icon('team')} Team standings</h3>${R.tr.length ? `<div class="table-wrap"><table class="tbl"><thead><tr><th>#</th><th>Team</th><th>Points</th><th>Correct</th><th>Incorrect</th><th>Performance</th></tr></thead><tbody>${R.tr.map((r, i) => `<tr class="${i === 0 ? 'win' : ''}"><td>${i + 1}</td><td><b>${esc(r.name)}</b></td><td><b>${r.score}</b></td><td>${r.c}</td><td>${r.w}</td><td>${r.perf}%</td></tr>`).join('')}</tbody></table></div>` : '<p class="muted">No team results yet.</p>'}</div>
      <div class="card"><h3>${icon('list')} Game results this session</h3>${R.res.length ? `<div class="table-wrap"><table class="tbl"><thead><tr><th>Time</th><th>Game</th><th>Name</th><th>Level</th><th>Score</th><th>✓</th><th>✗</th><th>Perf.</th></tr></thead><tbody>${R.res.slice().reverse().slice(0, 40).map((r) => `<tr><td>${new Date(r.date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</td><td>${esc(r.game)}</td><td>${esc(r.name)}</td><td>${esc(r.level)}</td><td><b>${r.score}</b></td><td>${r.correct}</td><td>${r.wrong}</td><td>${r.performance}%</td></tr>`).join('')}</tbody></table></div>` : '<p class="muted">No games played in this session yet.</p>'}</div>
      <div class="actions"><button class="btn" id="csv">${icon('download')} Download CSV</button><button class="btn" onclick="window.print()">${icon('print')} Print / save as PDF</button><a class="btn" href="#/leaderboard">${icon('trophy')} Leaderboard</a></div>`;
    U.$('#csv').onclick = exportCSV;
  }

  function exportCSV() {
    const q = (v) => `"${String(v == null ? '' : v).replace(/"/g, '""')}"`;
    const lines = ['Warehouse Master — Training Results', 'Sayed Abdelghany | Supply Chain Excellence — © All Rights Reserved | Warehouse Master Training Edition', ''];
    lines.push('GAME RESULTS'); lines.push(['Date', 'Game', 'Category', 'Mode', 'Level', 'Name', 'Score', 'Correct', 'Incorrect', 'Avg time (s)', 'Performance %'].map(q).join(','));
    WM.Results.all().forEach((r) => lines.push([new Date(r.date).toLocaleString(), r.game, r.category, r.mode, r.level, r.name, r.score, r.correct, r.wrong, r.avgTime, r.performance].map(q).join(',')));
    lines.push(''); lines.push('INDIVIDUAL LEADERBOARD'); lines.push(['Rank', 'Player', 'XP', 'Level', 'Correct', 'Incorrect', 'Avg time (s)', 'Performance %', 'Badges'].map(q).join(','));
    playerRows().forEach((r, i) => lines.push([i + 1, r.p.name, r.p.xp, WM.levelInfo(r.p.xp).name, r.p.correct, r.p.wrong, r.avg.toFixed(1), r.perf, r.p.badges.length].map(q).join(',')));
    lines.push(''); lines.push('TEAM LEADERBOARD (current session)'); lines.push(['Rank', 'Team', 'Points', 'Correct', 'Incorrect', 'Avg time (s)', 'Performance %'].map(q).join(','));
    teamRows().forEach((r, i) => lines.push([i + 1, r.name, r.score, r.c, r.w, r.avg.toFixed(1), r.perf].map(q).join(',')));
    const blob = new Blob(['﻿' + lines.join('\r\n')], { type: 'text/csv;charset=utf-8' });
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = `warehouse-master-results-${new Date().toISOString().slice(0, 10)}.csv`;
    document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 500);
    WM.toast('CSV downloaded.', 'good');
  }

  /* ---------------- trainer dashboard ---------------- */
  function pageTrainer() {
    const s = WM.Settings.get();
    if (s.pin && sessionStorage.getItem('wm_trainer') !== '1') {
      app().innerHTML = `<div class="card narrow"><h2>${icon('lock')} Trainer access</h2><p class="muted">Enter the trainer PIN.</p><form class="inline-form" id="pinF"><input type="password" id="pinI" inputmode="numeric" autocomplete="off" required><button class="btn primary">Open</button></form></div>`;
      U.$('#pinF').onsubmit = (e) => { e.preventDefault(); if (U.$('#pinI').value === s.pin) { sessionStorage.setItem('wm_trainer', '1'); pageTrainer(); } else WM.toast('Wrong PIN.', 'warn'); };
      return;
    }
    const tr = teamRows(); const teams = WM.Teams.get();
    const T = s.timers; const tLab = { basic: 'Basic quiz', intermediate: 'Intermediate quiz', advanced: 'Advanced challenge', decision: 'Simulation decision', simulation: 'Simulation / scene', team: 'Team challenge', classroom: 'Classroom game', escape: 'Escape mission' };
    app().innerHTML = `
      <div class="page-head"><div class="gc-icon big">${icon('sliders', 30)}</div><div><p class="eyebrow">Trainer control panel</p><h1>Trainer Dashboard</h1><p class="muted">Launch games, manage teams, configure timers & scoring, and review results.</p></div>
        <div class="head-actions"><button class="btn" id="tProj">${icon('screen')} ${document.body.classList.contains('projector') ? 'Exit' : 'Enter'} projector mode</button><button class="btn" id="tFs">${icon('expand')} Full screen</button></div></div>
      <div class="trainer-grid">
        <div class="card"><h3>${icon('play')} Quick launch</h3>
          <label>Category<select id="qCat">${Object.entries(WM.CATS).map(([k, c]) => `<option value="${k}">${c.code} — ${esc(c.title)}</option>`).join('')}</select></label>
          <label>Game<select id="qGame"></select></label>
          <div id="qSetup" class="embed-launch"></div>
        </div>
        <div>
          <div class="card"><h3>${icon('trophy')} Live team scores</h3>
            ${tr.length ? `<div class="table-wrap"><table class="tbl"><thead><tr><th>Team</th><th>Points</th><th>✓</th><th>✗</th><th>Perf.</th></tr></thead><tbody>${tr.map((r, i) => `<tr class="${i === 0 ? 'win' : ''}"><td><b>${esc(r.name)}</b></td><td><b>${r.score}</b></td><td>${r.c}</td><td>${r.w}</td><td>${r.perf}%</td></tr>`).join('')}</tbody></table></div>` : '<p class="muted">No team points yet in this session.</p>'}
            <div class="actions"><a class="btn sm" href="#/leaderboard">Leaderboard</a><a class="btn sm" href="#/summary">Final results</a><button class="btn sm" id="tCsv">${icon('download', 16)} CSV</button></div></div>
          <div class="card"><h3>${icon('team')} Teams</h3>
            <form id="teamF"><label>Number of teams<select id="tN">${[1, 2, 3, 4].map((n) => `<option ${n === teams.length ? 'selected' : ''}>${n}</option>`).join('')}</select></label><div class="team-names" id="tNames"></div><button class="btn primary sm">Save teams</button></form></div>
        </div>
      </div>
      <form class="card" id="setF"><h3>${icon('clock')} Timers & scoring</h3>
        <div class="set-grid">${Object.keys(T).map((k) => `<label>${tLab[k] || k} (s)<input type="number" min="5" max="1800" data-timer="${k}" value="${T[k]}"></label>`).join('')}</div>
        <div class="set-grid">${s.points.map((v, i) => `<label>Points — Level ${i + 1}<input type="number" min="1" max="500" data-pts="${i}" value="${v}"></label>`).join('')}
          <label>Wrong-answer penalty<input type="number" min="0" max="100" id="sPen" value="${s.penalty}"></label>
          <label>Max speed bonus (%)<input type="number" min="0" max="200" id="sSpeed" value="${s.speedBonus}"></label></div>
        <h3>${icon('medal')} Progression</h3>
        <div class="set-grid">${s.levelXP.map((v, i) => `<label>Level ${i + 1} — ${esc(WM.LEVELS[i].name)} (XP)<input type="number" min="0" data-xp="${i}" value="${v}" ${i === 0 ? 'readonly' : ''}></label>`).join('')}</div>
        <label class="check"><input type="checkbox" id="sOverride" ${s.override ? 'checked' : ''}> <span><b>Trainer override</b> — unlock all levels and games for every player</span></label>
        <label class="check"><input type="checkbox" id="sArabic" ${s.arabic ? 'checked' : ''}> <span><b>Show Arabic explanations</b> (right-to-left)</span></label>
        <h3>${icon('star')} Sounds & effects</h3>
        <label class="check"><input type="checkbox" id="sSound" ${s.sound ? 'checked' : ''}> <span><b>Sounds</b> — clicks, correct / wrong answers, timer, celebrations</span></label>
        <label class="check"><input type="checkbox" id="sFx" ${s.effects ? 'checked' : ''}> <span><b>Visual effects</b> — confetti, animations, flying points</span></label>
        <label>Lucky spin after this many correct answers in a row (0 = off)<input type="number" min="0" max="20" id="sLucky" value="${s.luckyEvery}"></label>
        <label>Trainer PIN (optional — protects this dashboard on this device)<input type="password" id="sPin" maxlength="12" value="${esc(s.pin)}" autocomplete="new-password" placeholder="No PIN"></label>
        <div class="actions"><button class="btn primary">${icon('check')} Save settings</button><button type="button" class="btn ghost" id="sReset">Restore defaults</button></div>
      </form>
      <div class="card"><h3>${icon('alert')} Data management</h3>
        <p class="muted small">All data is stored in this browser only (localStorage).</p>
        <div class="actions"><button class="btn" id="dSession">${icon('restart')} New training session</button><button class="btn" id="dLb">${icon('trophy')} Reset leaderboard</button><button class="btn bad" id="dAll">${icon('x')} Delete all players & data</button></div>
        <p class="small muted">New session = clears team scores and session statistics. Reset leaderboard = sets every player’s XP, badges and stats to zero and clears the results log.</p>
      </div>`;
    const qCat = U.$('#qCat'), qGame = U.$('#qGame');
    const fillGames = () => { qGame.innerHTML = WM.gamesIn(qCat.value).map((g) => `<option value="${g.id}">${esc(g.title)}</option>`).join(''); pageLaunch(qGame.value, U.$('#qSetup')); };
    qCat.onchange = fillGames; qGame.onchange = () => pageLaunch(qGame.value, U.$('#qSetup')); fillGames();
    const names = () => { const n = +U.$('#tN').value; const cur = U.$$('#tNames input').map((x) => x.value); U.$('#tNames').innerHTML = Array.from({ length: n }, (_, k) => `<input maxlength="24" value="${esc(cur[k] || teams[k] || ['Team Alpha', 'Team Bravo', 'Team Charlie', 'Team Delta'][k])}">`).join(''); };
    U.$('#tN').onchange = names; names();
    U.$('#teamF').onsubmit = (e) => { e.preventDefault(); WM.Teams.set(U.$$('#tNames input').map((x, k) => x.value.trim() || `Team ${k + 1}`)); WM.toast('Teams saved.', 'good'); pageTrainer(); };
    U.$('#setF').onsubmit = (e) => {
      e.preventDefault(); const n = WM.Settings.get();
      U.$$('[data-timer]').forEach((x) => (n.timers[x.dataset.timer] = Math.max(5, +x.value || n.timers[x.dataset.timer])));
      n.points = U.$$('[data-pts]').map((x) => Math.max(1, +x.value || 10));
      const xp = U.$$('[data-xp]').map((x) => Math.max(0, +x.value || 0)); xp[0] = 0;
      for (let i = 1; i < xp.length; i++) if (xp[i] <= xp[i - 1]) return WM.toast('Each level must need more XP than the previous one.', 'warn');
      n.levelXP = xp; n.penalty = Math.max(0, +U.$('#sPen').value || 0); n.speedBonus = Math.max(0, +U.$('#sSpeed').value || 0);
      n.override = U.$('#sOverride').checked; n.arabic = U.$('#sArabic').checked;
      n.sound = U.$('#sSound').checked; n.effects = U.$('#sFx').checked; n.luckyEvery = Math.max(0, Math.min(20, +U.$('#sLucky').value || 0)); n.pin = U.$('#sPin').value.trim();
      WM.Settings.save(n); if (n.pin) sessionStorage.setItem('wm_trainer', '1'); WM.toast('Settings saved.', 'good'); pageTrainer();
    };
    U.$('#sReset').onclick = () => { if (confirm('Restore default timers, scoring and progression?')) { WM.Settings.reset(); pageTrainer(); WM.toast('Defaults restored.', 'good'); } };
    U.$('#dSession').onclick = () => { if (confirm('Start a new training session? Team scores and session statistics will be cleared.')) { WM.Session.reset(); pageTrainer(); WM.toast('New session started.', 'good'); } };
    U.$('#dLb').onclick = () => { if (confirm('Reset the leaderboard? All player XP, levels, badges and the results log will be cleared.')) { WM.Players.resetStats(); WM.Results.clear(); WM.Session.reset(); pageTrainer(); WM.toast('Leaderboard reset.', 'good'); } };
    U.$('#dAll').onclick = () => { if (confirm('Delete ALL players, results and session data on this device? This cannot be undone.')) { ['players', 'currentPlayer', 'results', 'session'].forEach((k) => WM.Store.del(k)); pageTrainer(); WM.toast('All data deleted.', 'good'); } };
    U.$('#tCsv').onclick = exportCSV;
    U.$('#tProj').onclick = () => { toggleProjector(); pageTrainer(); };
    U.$('#tFs').onclick = WM.toggleFullscreen;
  }

  /* ---------------- header, projector, router ---------------- */
  function toggleProjector() { const on = !document.body.classList.contains('projector'); document.body.classList.toggle('projector', on); WM.Store.set('projector', on); WM.toast(on ? 'Projector mode ON — larger text for classroom screens.' : 'Projector mode OFF', 'info'); }
  function renderChip() {
    const p = WM.Players.current(); const c = U.$('#playerChip');
    c.innerHTML = p ? `<span class="avatar sm">${esc(p.name.slice(0, 1).toUpperCase())}</span><span class="pc-txt"><b>${esc(p.name)}</b><small>L${WM.levelOf(p.xp)} · ${p.xp} XP</small></span>` : `${icon('user', 18)}<span class="pc-txt"><b>Guest</b><small>Choose player</small></span>`;
  }
  function route() {
    const h = location.hash.replace(/^#\/?/, ''); const [r, arg] = h.split('/');
    if (r !== 'game' && WM.activeShell) { WM.activeShell.destroy(); WM.activeShell = null; }
    document.body.classList.toggle('in-game', r === 'game');
    U.$('#nav').classList.remove('open');
    U.$$('#nav a').forEach((a) => a.classList.toggle('active', a.dataset.r === (arg ? r + '/' + arg : r) || (r === 'play' && WM.GAMES[arg] && a.dataset.r === 'cat/' + WM.GAMES[arg].cat)));
    if (r === 'game') { if (!WM.activeShell) location.hash = '#/'; return; }
    ({ cat: () => pageCategory(arg), play: () => pageLaunch(arg), trainer: pageTrainer, leaderboard: () => pageLeaderboard(), summary: pageSummary, profile: pageProfile }[r] || pageHome)();
    window.scrollTo(0, 0); renderChip();
  }
  WM.on('player', renderChip);
  window.addEventListener('hashchange', route);
  document.addEventListener('DOMContentLoaded', () => {
    if (WM.Store.get('projector', false)) document.body.classList.add('projector');
    U.$('#projBtn').onclick = toggleProjector;
    U.$('#navToggle').onclick = () => U.$('#nav').classList.toggle('open');
    if (!WM.Store.get('session', null)) WM.Session.reset();
    route();
  });
})();
