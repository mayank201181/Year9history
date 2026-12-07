/* Shared episode art primitives for FOOTNOTE FILES Episode 2 (causes-of-vietnam-war).
   Every top-level name starts with `ep2` so nothing collides with engine/lib.js, kit.js, sitcom.js, or hst9.js. */

function ep2Panel(parent, w, h, title, stroke) {
  const g = G(parent);
  E('rect', { x: -w / 2, y: -h / 2, width: w, height: h, rx: 22, fill: 'rgba(20,16,34,0.96)', stroke: stroke || HST9.accent, 'stroke-width': 4 }, g);
  if (title) {
    T(g, 0, -h / 2 + 40, title, { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    E('line', { x1: -w / 2 + 28, y1: -h / 2 + 56, x2: w / 2 - 28, y2: -h / 2 + 56, stroke: 'rgba(255,255,255,0.16)', 'stroke-width': 2 }, g);
  }
  g.w = w; g.h = h;
  return g;
}

function ep2Box(parent, x, y, w, h, title, sub, o) {
  o = o || {};
  const g = G(parent);
  E('rect', {
    x, y, width: w, height: h, rx: o.rx || 12,
    fill: o.fill || 'rgba(30,41,59,0.92)',
    stroke: o.stroke || HST9.gold,
    'stroke-width': o.sw || 2.5,
    'stroke-dasharray': o.dash,
  }, g);
  const cx = x + w / 2;
  const tSize = o.tSize || 17;
  const sSize = o.sSize || 14;
  const tLines = String(title).split('\n');
  const tLh = tSize * 1.18;
  const tH = tLines.length * tLh;
  if (sub) {
    const sLines = String(sub).split('\n');
    const lh = sSize * 1.24;
    const gap = 6;
    const totalH = tH + gap + sLines.length * lh;
    const startY = y + Math.max(8, (h - totalH) / 2);
    tLines.forEach((ln, i) => {
      T(g, cx, startY + tSize * 0.85 + i * tLh, ln, { size: tSize, weight: 800, anchor: 'middle', fill: o.tCol || '#FFFFFF' });
    });
    sLines.forEach((ln, i) => {
      T(g, cx, startY + tH + gap + sSize * 0.82 + i * lh, ln, { size: sSize, weight: 700, anchor: 'middle', fill: o.sCol || '#CBD5E1', font: FB });
    });
  } else {
    const totalH = tH;
    const startY = y + (h - totalH) / 2;
    tLines.forEach((ln, i) => {
      T(g, cx, startY + tSize * 0.85 + i * tLh, ln, { size: tSize, weight: 800, anchor: 'middle', fill: o.tCol || '#FFFFFF' });
    });
  }
  return g;
}

/* Falling domino tile with pivot at its bottom-right corner (x=w/2, y=0) so g.fall(deg) tips right naturally. */
function ep2Domino(parent, label, sub, o) {
  o = o || {};
  const w = o.w || 92, h = o.h || 168;
  const g = G(parent), piv = G(g), tile = G(piv);
  tr(piv, w / 2, 0);
  tr(tile, -w / 2, 0);
  E('rect', { x: -w / 2, y: -h, width: w, height: h, rx: 10, fill: o.fill || '#1E293B', stroke: o.stroke || HST9.gold, 'stroke-width': 3 }, tile);
  E('line', { x1: -w / 2 + 12, y1: -h * 0.44, x2: w / 2 - 12, y2: -h * 0.44, stroke: 'rgba(255,255,255,0.28)', 'stroke-width': 2 }, tile);
  // Decorative top pips
  [-14, 14].forEach(px => E('circle', { cx: px, cy: -h + 22, r: 4.5, fill: o.pip || '#FFE45C' }, tile));
  const lines = String(label).split('\n');
  lines.forEach((ln, i) => {
    T(tile, 0, -h * 0.65 + i * 20, ln, { size: o.tSize || 15.5, weight: 800, anchor: 'middle', fill: o.tCol || '#FFFFFF' });
  });
  if (sub) {
    String(sub).split('\n').forEach((ln, i) => {
      T(tile, 0, -h * 0.25 + i * 16, ln, { size: o.sSize || 12, weight: 700, anchor: 'middle', fill: o.sCol || '#CBD5E1', font: FB });
    });
  }
  g.fall = deg => tr(piv, w / 2, 0, 1, deg);
  g.fall(0);
  return g;
}

function ep2Ship(parent, kind, s) {
  const g = G(parent), inner = G(g);
  tr(inner, 0, 0, s || 1);
  if (kind === 'patrol') {
    // North Vietnamese torpedo boat
    E('path', { d: 'M-46,8 L-34,20 L38,20 L52,4 L20,4 L12,-6 L-28,-6 L-34,8 Z', fill: '#991B1B', stroke: '#FCA5A5', 'stroke-width': 2.2 }, inner);
    E('rect', { x: -12, y: -16, width: 18, height: 10, rx: 2, fill: '#7F1D1D', stroke: '#FCA5A5', 'stroke-width': 1.8 }, inner);
    E('line', { x1: 18, y1: -2, x2: 42, y2: -5, stroke: '#FFE45C', 'stroke-width': 3.5, 'stroke-linecap': 'round' }, inner);
  } else {
    // US Destroyer (USS Maddox / USS Turner Joy)
    E('path', { d: 'M-92,10 L-78,28 L78,28 L98,4 L64,4 L54,-6 L-58,-6 L-68,10 Z', fill: '#334155', stroke: '#38BDF8', 'stroke-width': 2.5 }, inner);
    E('rect', { x: -34, y: -24, width: 58, height: 18, rx: 3, fill: '#475569', stroke: '#CBD5E1', 'stroke-width': 2 }, inner);
    E('rect', { x: -18, y: -42, width: 12, height: 18, rx: 2, fill: '#1E293B', stroke: '#94A3B8', 'stroke-width': 2 }, inner);
    E('line', { x1: 8, y1: -24, x2: 8, y2: -52, stroke: '#38BDF8', 'stroke-width': 2.5 }, inner);
    E('line', { x1: -2, y1: -44, x2: 18, y2: -44, stroke: '#38BDF8', 'stroke-width': 2.5 }, inner);
    // Bow turret
    E('rect', { x: 46, y: -14, width: 20, height: 10, rx: 3, fill: '#64748B', stroke: '#FFE45C', 'stroke-width': 1.8 }, inner);
    E('line', { x1: 66, y1: -10, x2: 90, y2: -14, stroke: '#FFE45C', 'stroke-width': 3.5, 'stroke-linecap': 'round' }, inner);
    T(inner, -44, 21, 'DD-731', { size: 12, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  }
  const wake = E('path', { d: 'M-82,32 Q-40,26 0,32 Q40,38 82,32', fill: 'none', stroke: '#38BDF8', 'stroke-width': 3, opacity: 0.7 }, inner);
  g.upd = t => {
    tr(inner, 0, Math.sin(t * 2.5) * 3, s || 1, Math.sin(t * 1.9) * 1.6);
    wake.style.opacity = (0.45 + 0.35 * Math.sin(t * 4.2)).toFixed(3);
  };
  g.upd(0);
  return g;
}

function ep2Radar(parent, r) {
  r = r || 74;
  const g = G(parent);
  E('circle', { r, fill: '#052E16', stroke: '#22C55E', 'stroke-width': 3.5 }, g);
  E('circle', { r: r * 0.66, fill: 'none', stroke: 'rgba(34,197,94,0.35)', 'stroke-width': 1.5 }, g);
  E('circle', { r: r * 0.33, fill: 'none', stroke: 'rgba(34,197,94,0.35)', 'stroke-width': 1.5 }, g);
  E('line', { x1: -r, y1: 0, x2: r, y2: 0, stroke: 'rgba(34,197,94,0.35)', 'stroke-width': 1.5 }, g);
  E('line', { x1: 0, y1: -r, x2: 0, y2: r, stroke: 'rgba(34,197,94,0.35)', 'stroke-width': 1.5 }, g);
  const sweep = G(g);
  E('path', { d: `M0,0 L0,${-r} A${r},${r} 0 0,1 ${(r * 0.55).toFixed(1)},${(-r * 0.83).toFixed(1)} Z`, fill: 'rgba(34,197,94,0.32)' }, sweep);
  E('line', { x1: 0, y1: 0, x2: 0, y2: -r, stroke: '#86EFAC', 'stroke-width': 2.5 }, sweep);
  const blips = [
    E('circle', { cx: r * 0.35, cy: -r * 0.28, r: 5, fill: '#FFE45C' }, g),
    E('circle', { cx: -r * 0.42, cy: r * 0.25, r: 4.5, fill: '#FF6B6B' }, g),
  ];
  const qMark = T(g, r * 0.38, -r * 0.42, '?', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  g.upd = t => {
    tr(sweep, 0, 0, 1, (t * 95) % 360);
    blips.forEach((b, i) => { b.style.opacity = (0.25 + 0.75 * Math.abs(Math.sin(t * 2.8 + i * 2))).toFixed(3); });
    qMark.style.opacity = (0.4 + 0.6 * Math.abs(Math.sin(t * 3.1))).toFixed(3);
  };
  g.upd(0);
  return g;
}

function ep2Heli(parent, s) {
  const g = G(parent), inner = G(g);
  tr(inner, 0, 0, s || 1);
  // Tail boom
  E('path', { d: 'M-18,-2 L-82,-12 L-82,-4 L-18,10 Z', fill: '#365314', stroke: '#BEF264', 'stroke-width': 2 }, inner);
  E('path', { d: 'M-82,-10 L-92,-28 L-82,-26 L-76,-10 Z', fill: '#365314', stroke: '#BEF264', 'stroke-width': 1.8 }, inner);
  // Fuselage
  E('path', { d: 'M-24,-14 Q16,-20 42,-2 Q48,14 26,18 L-24,18 Q-34,6 -24,-14 Z', fill: '#4D7C0F', stroke: '#BEF264', 'stroke-width': 2.4 }, inner);
  // Cockpit glass
  E('path', { d: 'M12,-12 Q34,-12 40,2 L12,4 Z', fill: '#38BDF8', opacity: 0.82 }, inner);
  // Skids
  E('path', { d: 'M-16,18 L-16,28 M18,18 L18,28 M-30,28 L34,28 Q42,28 46,22', fill: 'none', stroke: '#CBD5E1', 'stroke-width': 3.2, 'stroke-linecap': 'round' }, inner);
  // Rotor mast
  E('line', { x1: 2, y1: -16, x2: 2, y2: -30, stroke: '#CBD5E1', 'stroke-width': 4 }, inner);
  const rotor = E('line', { x1: -66, y1: -30, x2: 70, y2: -30, stroke: '#F8FAFC', 'stroke-width': 4, 'stroke-linecap': 'round' }, inner);
  const tailR = E('circle', { cx: -86, cy: -22, r: 9, fill: 'none', stroke: '#E2E8F0', 'stroke-width': 2.2, 'stroke-dasharray': '5 4' }, inner);
  g.upd = t => {
    tr(inner, 0, Math.sin(t * 3.4) * 4, s || 1, 2 + Math.sin(t * 2) * 2);
    const rw = 26 + 44 * Math.abs(Math.cos(t * 24));
    attr(rotor, 'x1', 2 - rw); attr(rotor, 'x2', 2 + rw);
    tr(tailR, -86, -22, 1, (t * 420) % 360);
  };
  g.upd(0);
  return g;
}

function ep2Spark(parent, r, col) {
  const g = G(parent);
  const rr = r || 20, c = col || '#FF6B35';
  const halo = E('circle', { r: rr * 2.0, fill: glow(c) }, g);
  let d = '';
  for (let i = 0; i < 12; i++) {
    const a = i * TAU / 12, rad = i % 2 ? rr * 0.42 : rr;
    d += (i ? 'L' : 'M') + (Math.cos(a) * rad).toFixed(1) + ',' + (Math.sin(a) * rad).toFixed(1);
  }
  const star = E('path', { d: d + 'Z', fill: '#FFE45C', stroke: c, 'stroke-width': 2 }, g);
  g.upd = t => {
    tr(star, 0, 0, 0.88 + 0.22 * Math.sin(t * 9), (t * 45) % 360);
    tr(halo, 0, 0, 0.85 + 0.25 * Math.cos(t * 7));
  };
  g.upd(0);
  return g;
}

function ep2Scale(parent, leftLbl, rightLbl) {
  const g = G(parent);
  E('polygon', { points: '-26,64 26,64 0,12', fill: '#475569', stroke: '#CBD5E1', 'stroke-width': 2.5 }, g);
  const beam = G(g); tr(beam, 0, 12);
  E('line', { x1: -112, y1: 0, x2: 112, y2: 0, stroke: HST9.gold, 'stroke-width': 6, 'stroke-linecap': 'round' }, beam);
  E('circle', { cx: 0, cy: 0, r: 8, fill: '#FFE45C', stroke: '#0F172A', 'stroke-width': 2.5 }, beam);
  const panL = G(beam), panR = G(beam);
  tr(panL, -104, 0); tr(panR, 104, 0);
  [[panL, '#38BDF8', leftLbl || 'IDEOLOGY'], [panR, '#F59E0B', rightLbl || 'LOCAL']].forEach(([pan, col, lbl]) => {
    E('line', { x1: 0, y1: 0, x2: -22, y2: 36, stroke: '#CBD5E1', 'stroke-width': 2 }, pan);
    E('line', { x1: 0, y1: 0, x2: 22, y2: 36, stroke: '#CBD5E1', 'stroke-width': 2 }, pan);
    E('path', { d: 'M-30,36 Q0,50 30,36 Z', fill: col, stroke: '#FFFFFF', 'stroke-width': 2 }, pan);
    T(pan, 0, -14, lbl, { size: 14, weight: 800, anchor: 'middle', fill: col });
  });
  g.tilt = deg => {
    tr(beam, 0, 12, 1, deg);
    tr(panL, -104, 0, 1, -deg);
    tr(panR, 104, 0, 1, -deg);
  };
  g.tilt(0);
  return g;
}
