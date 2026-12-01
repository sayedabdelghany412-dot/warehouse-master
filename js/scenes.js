/* =====================================================================
   WAREHOUSE MASTER — Illustrated warehouse scenes (SVG)
   © Sayed Abdelghany | Supply Chain Excellence — All Rights Reserved
   ===================================================================== */
(function () {
  'use strict';
  const WM = window.WM;
  const C = { wall: '#E8EBEF', floor: '#D5DAE0', upright: '#49647D', beam: '#C99A4B', carton: '#C9A97C', cartonD: '#A6865D', wood: '#A78B66', woodD: '#7F6747', skin: '#C9A48A', body: '#2D4560', legs: '#3B4B5C', vest: '#D8C65A', fork: '#D6A64B', dark: '#2B3440', red: '#B5605A', green: '#5E9C76', spill: '#8FA9C2', sign: '#D6B24B', white: '#FFFFFF' };

  const rect = (x, y, w, h, f, extra = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}" ${extra}/>`;
  const txt = (x, y, s, size = 14, f = C.dark, extra = '') => `<text x="${x}" y="${y}" font-size="${size}" fill="${f}" font-family="Segoe UI, Arial, sans-serif" font-weight="600" text-anchor="middle" ${extra}>${s}</text>`;

  function carton(x, y, w, h, label) { // y = bottom
    return rect(x, y - h, w, h, C.carton, `stroke="${C.cartonD}" stroke-width="2" rx="2"`) + rect(x + w / 2 - 6, y - h, 12, h, '#B9976A') + (label ? rect(x + 8, y - h + 10, Math.min(60, w - 16), 20, C.white, 'rx="2"') + txt(x + 8 + Math.min(60, w - 16) / 2, y - h + 25, label, 12) : '');
  }
  function palletBase(x, y, w, broken) {
    let s = rect(x, y - 14, w, 5, C.wood) + rect(x, y - 5, w, 5, C.wood);
    [0, 0.47, 0.94].forEach((p) => (s += rect(x + p * (w - 14), y - 9, 14, 4, C.woodD)));
    if (broken) s += `<path d="M${x + w * 0.3} ${y - 14} l14 9 l-6 5 M${x + w * 0.62} ${y - 5} l18 -9" stroke="${C.dark}" stroke-width="2.5" fill="none"/>` + rect(x + w * 0.38, y - 14, w * 0.18, 5, C.floor);
    return s;
  }
  function palletLoad(o) {
    const { x, y, w, h } = o; let s = palletBase(x, y, w, o.broken);
    const rows = Math.max(1, Math.round(h / 40)), cols = Math.max(1, Math.round(w / 60)); const ch = (h - 2) / rows, cw = w / cols;
    for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) s += rect(x + c * cw, y - 14 - (r + 1) * ch, cw - 2, ch - 2, C.carton, `stroke="${C.cartonD}" stroke-width="1.5"`);
    if (o.wrap) s += rect(x - 2, y - 14 - h, w + 4, h, 'rgba(255,255,255,.28)', 'stroke="rgba(255,255,255,.7)" stroke-width="1.5"') + `<path d="M${x} ${y - 14 - h * 0.7} L${x + w} ${y - 14 - h * 0.6} M${x} ${y - 14 - h * 0.35} L${x + w} ${y - 14 - h * 0.25}" stroke="rgba(255,255,255,.6)" stroke-width="2"/>`;
    if (o.label) s += rect(x + w / 2 - 34, y - 14 - h / 2 - 11, 68, 22, C.white, 'rx="3"') + txt(x + w / 2, y - 14 - h / 2 + 5, o.label, 11);
    return s;
  }
  function person(o) {
    const { x, y } = o; let s = '';
    if (o.pose === 'bend') {
      s += rect(x - 10, y - 58, 8, 58, C.legs) + rect(x + 2, y - 58, 8, 58, C.legs);
      s += `<g transform="rotate(-72 ${x} ${y - 58})">${rect(x - 15, y - 112, 30, 56, C.body, 'rx="6"')}${o.vest ? rect(x - 15, y - 106, 30, 40, C.vest, 'rx="4"') + rect(x - 15, y - 90, 30, 4, '#EEE') : ''}</g>`;
      s += `<circle cx="${x - 62}" cy="${y - 70}" r="13" fill="${C.skin}"/>`;
      s += `<path d="M${x - 40} ${y - 62} L${x - 52} ${y - 22}" stroke="${C.body}" stroke-width="7" stroke-linecap="round"/>`;
      s += carton(x - 78, y, 50, 30);
      return s;
    }
    s += rect(x - 11, y - 56, 9, 56, C.legs, 'rx="2"') + rect(x + 2, y - 56, 9, 56, C.legs, 'rx="2"');
    s += rect(x - 16, y - 112, 32, 58, C.body, 'rx="7"');
    if (o.vest) s += rect(x - 16, y - 108, 32, 44, C.vest, 'rx="5"') + rect(x - 16, y - 92, 32, 4, '#F3F3F3') + rect(x - 16, y - 78, 32, 4, '#F3F3F3');
    s += `<path d="M${x - 16} ${y - 104} L${x - 24} ${y - 64} M${x + 16} ${y - 104} L${x + (o.reach ? 22 : 24)} ${o.reach ? y - 150 : y - 64}" stroke="${C.body}" stroke-width="7" stroke-linecap="round"/>`;
    s += `<circle cx="${x}" cy="${y - 126}" r="13" fill="${C.skin}"/>`;
    if (o.helmet) s += `<path d="M${x - 15} ${y - 128} a15 15 0 0 1 30 0 z" fill="${C.white}" stroke="#bbb"/>`;
    return s;
  }
  function forklift(o) {
    const { x, y } = o; const lift = o.lift || 20; let s = '';
    s += rect(x, y - 70, 112, 50, C.fork, 'rx="6"') + rect(x + 8, y - 86, 34, 18, C.dark, 'rx="3"');
    s += `<path d="M${x + 20} ${y - 70} V${y - 150} H${x + 96} V${y - 70}" stroke="${C.dark}" stroke-width="5" fill="none"/>`;
    s += `<circle cx="${x + 58}" cy="${y - 104}" r="11" fill="${C.skin}"/>` + rect(x + 47, y - 93, 22, 24, C.body, 'rx="4"');
    s += `<circle cx="${x + 24}" cy="${y - 16}" r="16" fill="${C.dark}"/><circle cx="${x + 92}" cy="${y - 16}" r="16" fill="${C.dark}"/><circle cx="${x + 24}" cy="${y - 16}" r="6" fill="#888"/><circle cx="${x + 92}" cy="${y - 16}" r="6" fill="#888"/>`;
    s += rect(x + 114, y - 240, 10, 240, '#3B4B5C') + rect(x + 126, y - 240, 6, 240, '#55677A');
    s += rect(x + 124, y - lift - 8, 82, 7, '#3B4B5C');
    if (o.load) s += palletLoad({ x: x + 128, y: y - lift - 8, w: 78, h: 80, wrap: true });
    if (o.rider) s += person({ x: x + 165, y: y - lift - 8, vest: true });
    return s;
  }
  function rack(o) {
    const { x, y, w, beams } = o; const bottom = Math.max(...beams); let s = '';
    s += rect(x, y, 12, bottom - y, C.upright) + rect(x + w - 12, y, 12, bottom - y, C.upright) + rect(x + w / 2 - 6, y, 12, bottom - y, C.upright);
    beams.forEach((b) => { if (b < bottom) s += rect(x, b, w, 10, C.beam); });
    return s;
  }
  function dock(o) {
    const { x, y, w, h } = o; let s = rect(x - 8, y - 8, w + 16, h + 8, '#B9C1CA', 'rx="3"');
    if (o.truck) { s += rect(x, y, w, h, '#4F5D6B') + rect(x + 10, y + 10, w - 20, h - 20, '#6A7887') + `<path d="M${x + w / 2} ${y + 10} V${y + h - 10}" stroke="#4F5D6B" stroke-width="4"/>`; s += `<path d="M${x + w - 30} ${y + h + 60} l26 0 l-13 -18 z" fill="${C.sign}"/>`; }
    else { s += rect(x, y, w, h, '#9FB6CC') + rect(x, y + h - 60, w, 60, '#7E95A8') + `<path d="M${x} ${y + h} H${x + w}" stroke="${C.sign}" stroke-width="8" stroke-dasharray="16 12"/>`; }
    s += rect(x, y + h, w, 112, '#C3CAD1');
    return s;
  }
  const extinguisher = (x, y) => rect(x - 10, y - 56, 20, 52, C.red, 'rx="8"') + rect(x - 4, y - 66, 8, 12, C.dark) + rect(x - 18, y - 120, 36, 36, C.red, 'rx="3"') + txt(x, y - 96, 'FIRE', 11, C.white);
  function exitDoor(o) {
    const { x, y, w, h } = o; let s = rect(x, y, w, h, '#8E9BA8', 'rx="2"') + rect(x + 6, y + 6, w - 12, h - 6, '#A9B5C1') + rect(x - 4, y - 34, w + 8, 26, C.green, 'rx="3"') + txt(x + w / 2, y - 16, 'EXIT', 14, C.white);
    if (o.blocked) s += palletLoad({ x: x - 4, y: y + h, w: 70, h: 90 });
    return s;
  }
  function spill(o) {
    let s = `<ellipse cx="${o.x}" cy="${o.y}" rx="60" ry="14" fill="${C.spill}" opacity=".75"/><ellipse cx="${o.x + 40}" cy="${o.y + 6}" rx="20" ry="6" fill="${C.spill}" opacity=".6"/>`;
    if (o.sign) s += `<path d="M${o.x - 90} ${o.y + 8} l22 -70 l22 70 z" fill="${C.sign}" stroke="${C.dark}" stroke-width="2"/>` + txt(o.x - 68, o.y - 10, '!', 26) + `<path d="M${o.x + 70} ${o.y + 10} l12 -36 l12 36 z" fill="#D9824B"/>`;
    return s;
  }
  function leaning(o) {
    const { x, y } = o; let inner = '';
    for (let k = 0; k < 3; k++) inner += palletLoad({ x, y: y - k * 96, w: 90, h: 80 });
    return `<g transform="rotate(7 ${x} ${y})">${inner}</g>`;
  }
  function blockstack(o) {
    const { x, y } = o; let s = '';
    for (let k = 0; k < 4; k++) s += palletLoad({ x, y: y - k * 86, w: 100, h: 70 });
    s += `<path d="M${x + 4} ${y - 40} l15 -8 l12 8 l15 -8 l12 8 l15 -8 l12 8 l10 -6" stroke="${C.dark}" stroke-width="2.5" fill="none"/>`;
    return s;
  }
  function table(o) { const { x, y, w } = o; return rect(x, y - 82, w, 10, '#8C7458', 'rx="2"') + rect(x + 10, y - 72, 8, 72, '#6E5A44') + rect(x + w - 18, y - 72, 8, 72, '#6E5A44') + rect(x + w - 80, y - 112, 56, 30, '#5B6977', 'rx="3"') + carton(x + 30, y - 82, 60, 34); }
  const cable = (o) => `<path d="M${o.x1} ${o.y} q25 -14 50 0 t50 0 t50 0" stroke="${C.dark}" stroke-width="5" fill="none"/>` + rect(o.x1 - 14, o.y - 10, 16, 14, '#5B6977', 'rx="2"');
  function climb(o) {
    const { x, y } = o; let s = rect(x + 60, y - 300, 8, 300, C.upright) + rect(x + 160, y - 300, 8, 300, C.upright) + rect(x + 60, y - 240, 108, 8, C.beam);
    s += carton(x + 98, y - 240, 50, 36);
    s += carton(x, y, 60, 40) + carton(x + 4, y - 40, 52, 36) + carton(x + 8, y - 76, 44, 32);
    s += person({ x: x + 30, y: y - 108, vest: true, reach: true });
    return s;
  }
  function sag(o) {
    const { x, y, w } = o; let s = rect(x, y - 120, 8, 372, C.upright) + rect(x + w - 8, y - 120, 8, 372, C.upright);
    s += `<path d="M${x} ${y} Q${x + w / 2} ${y + 34} ${x + w} ${y}" stroke="${C.beam}" stroke-width="10" fill="none"/>`;
    s += carton(x + 10, y + 10, 40, 40) + carton(x + 52, y + 20, 46, 50) + carton(x + 100, y + 12, 40, 44) + carton(x + 30, y - 32, 44, 38) + carton(x + 78, y - 34, 44, 40);
    return s;
  }
  function hazmat(o) {
    const { x, y } = o; let s = '';
    [0, 46].forEach((dx) => { s += rect(x + dx, y - 80, 40, 80, '#6F5B55', 'rx="6"') + rect(x + dx, y - 62, 40, 4, '#5A4945') + rect(x + dx, y - 26, 40, 4, '#5A4945') + `<path d="M${x + dx + 20} ${y - 56} l11 11 l-11 11 l-11 -11 z" fill="#D9824B" stroke="${C.white}" stroke-width="1.5"/>`; });
    s += rect(x + 100, y - 120, 70, 120, '#7C8A98', 'rx="4"') + `<path d="M${x + 140} ${y - 104} l-12 22 h10 l-6 20 l18 -28 h-10 l6 -14 z" fill="${C.sign}"/>` + txt(x + 135, y - 30, 'CHARGE', 11, C.white);
    return s;
  }
  const walkway = (o) => `<path d="M${o.x1} ${o.y} H${o.x2}" stroke="${C.sign}" stroke-width="5" stroke-dasharray="26 16" opacity=".8"/>`;

  /** bounding boxes for click targets */
  function bbox(o) {
    switch (o.k) {
      case 'box': return [o.x - 6, o.y - o.h - 6, o.w + 12, o.h + 12];
      case 'pallet': return [o.x - 6, o.y - o.h - 20, o.w + 12, o.h + 26];
      case 'person': return o.pose === 'bend' ? [o.x - 96, o.y - 100, 116, 104] : [o.x - 30, o.y - 145, 60, 150];
      case 'forklift': return [o.x - 4, o.y - Math.max(245, (o.lift || 0) + (o.rider ? 160 : 100)), 214, Math.max(245, (o.lift || 0) + (o.rider ? 160 : 100)) + 4];
      case 'dock': return [o.x - 8, o.y - 8, o.w + 16, o.h + 16];
      case 'blockedExt': return [o.x - 6, o.y - 180, 140, 186];
      case 'ext': return [o.x - 24, o.y - 128, 48, 132];
      case 'exit': return [o.x - 8, o.y - 40, o.w + 14, o.h + 44];
      case 'spill': return [o.x - (o.sign ? 96 : 66), o.y - (o.sign ? 70 : 20), o.sign ? 196 : 130, o.sign ? 86 : 40];
      case 'leaning': return [o.x - 10, o.y - 310, 150, 315];
      case 'blockstack': return [o.x - 6, o.y - 350, 112, 355];
      case 'cable': return [o.x1 - 18, o.y - 22, o.x2 - o.x1 + 40, 34];
      case 'climb': return [o.x - 6, o.y - 260, 72, 265];
      case 'sag': return [o.x - 6, o.y - 80, o.w + 12, 120];
      case 'hazmat': return [o.x - 6, o.y - 126, 182, 130];
      default: return [o.x || 0, (o.y || 0) - 50, 60, 60];
    }
  }
  function draw(o) {
    switch (o.k) {
      case 'rack': return rack(o);
      case 'walkway': return walkway(o);
      case 'box': return carton(o.x, o.y, o.w, o.h, o.label);
      case 'pallet': return palletLoad(o);
      case 'person': return person(o);
      case 'forklift': return forklift(o);
      case 'dock': return dock(o);
      case 'blockedExt': return extinguisher(o.x + 70, o.y - 60) + carton(o.x, o.y, 64, 56) + carton(o.x + 62, o.y, 64, 56) + carton(o.x + 22, o.y - 56, 70, 50);
      case 'ext': return extinguisher(o.x, o.y);
      case 'exit': return exitDoor(o);
      case 'spill': return spill(o);
      case 'leaning': return leaning(o);
      case 'blockstack': return blockstack(o);
      case 'table': return table(o);
      case 'cable': return cable(o);
      case 'climb': return climb(o);
      case 'sag': return sag(o);
      case 'hazmat': return hazmat(o);
      default: return '';
    }
  }

  /** Render a scene. Clickable objects get class "hs" and data-i. */
  WM.renderScene = function (scene) {
    let s = `<svg class="scene" viewBox="0 0 1000 560" role="img" aria-label="${scene.title}">`;
    s += rect(0, 0, 1000, 430, C.wall) + rect(0, 430, 1000, 130, C.floor) + `<path d="M0 430 H1000" stroke="#C3CAD1" stroke-width="3"/>`;
    scene.objects.forEach((o, i) => {
      if (o.m === undefined) { s += `<g>${draw(o)}</g>`; return; }
      const [bx, by, bw, bh] = bbox(o);
      s += `<g class="hs" data-i="${i}" tabindex="0" role="button" aria-label="Inspect area">${draw(o)}<rect class="hit" x="${bx}" y="${by}" width="${bw}" height="${bh}" rx="10"/><g class="mark" transform="translate(${bx + bw - 6} ${by + 6})"><circle r="15"/><text y="5" text-anchor="middle"></text></g></g>`;
    });
    s += txt(880, 552, '© Sayed Abdelghany · Warehouse Master', 11, '#8A96A3');
    return s + '</svg>';
  };
})();
