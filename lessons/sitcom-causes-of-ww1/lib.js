/* Shared episode art primitives for FOOTNOTE FILES Episode 1 (causes-of-ww1).
   Every top-level name starts with `ep1` so nothing collides with engine/lib.js, kit.js, sitcom.js, or hst9.js. */

function ep1Panel(parent, w, h, title, stroke) {
  const g = G(parent);
  E('rect', { x: -w / 2, y: -h / 2, width: w, height: h, rx: 22, fill: 'rgba(20,16,34,0.96)', stroke: stroke || HST9.accent, 'stroke-width': 4 }, g);
  if (title) {
    T(g, 0, -h / 2 + 40, title, { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    E('line', { x1: -w / 2 + 28, y1: -h / 2 + 56, x2: w / 2 - 28, y2: -h / 2 + 56, stroke: 'rgba(255,255,255,0.16)', 'stroke-width': 2 }, g);
  }
  g.w = w; g.h = h;
  return g;
}

function ep1Box(parent, x, y, w, h, title, sub, o) {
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
  if (sub) {
    const nLines = String(sub).split('\n').length;
    const tSize = o.tSize || 17, sSize = o.sSize || 13.5;
    if (nLines > 1) {
      const tY = y + Math.max(tSize + 10, h * 0.25);
      const sY = tY + Math.max(22, sSize * 1.48);
      T(g, cx, tY, title, { size: tSize, weight: 800, anchor: 'middle', fill: o.tCol || '#FFFFFF' });
      T(g, cx, sY, sub, { size: sSize, weight: 700, anchor: 'middle', fill: o.sCol || '#CBD5E1', font: FB, lh: sSize * 1.24 });
    } else {
      T(g, cx, y + h * 0.43, title, { size: tSize, weight: 800, anchor: 'middle', fill: o.tCol || '#FFFFFF' });
      T(g, cx, y + h * 0.78, sub, { size: sSize, weight: 700, anchor: 'middle', fill: o.sCol || '#CBD5E1', font: FB });
    }
  } else {
    T(g, cx, y + h * 0.5 + (o.tSize || 17) * 0.34, title, { size: o.tSize || 17, weight: 800, anchor: 'middle', fill: o.tCol || '#FFFFFF' });
  }
  return g;
}

function ep1Ship(parent, kind, s) {
  const g = G(parent), inner = G(g);
  tr(inner, 0, 0, s || 1);
  const smoke = G(inner);
  const puffs = [0, 1, 2].map(i =>
    E('circle', { cx: -10 - i * 16, cy: -38 - i * 8, r: 8 + i * 3, fill: '#94A3B8', opacity: 0.55 }, smoke)
  );
  if (kind === 'gunboat') {
    // German gunboat SMS Panther
    E('path', { d: 'M-58,12 L-46,28 L48,28 L64,8 L34,8 L28,0 L-36,0 L-42,12 Z', fill: '#475569', stroke: '#CBD5E1', 'stroke-width': 2.2 }, inner);
    E('rect', { x: -16, y: -22, width: 12, height: 22, rx: 2, fill: '#334155', stroke: '#94A3B8', 'stroke-width': 2 }, inner);
    E('rect', { x: 4, y: -16, width: 18, height: 16, rx: 2, fill: '#64748B', stroke: '#CBD5E1', 'stroke-width': 1.8 }, inner);
    E('line', { x1: 22, y1: -6, x2: 46, y2: -10, stroke: '#FFE45C', 'stroke-width': 3.5, 'stroke-linecap': 'round' }, inner);
  } else {
    // HMS Dreadnought all-big-gun battleship
    E('path', { d: 'M-96,12 L-82,32 L82,32 L102,8 L68,8 L56,-4 L-62,-4 L-72,12 Z', fill: '#334155', stroke: '#38BDF8', 'stroke-width': 2.5 }, inner);
    // Superstructure & twin funnels
    E('rect', { x: -34, y: -24, width: 62, height: 20, rx: 3, fill: '#475569', stroke: '#CBD5E1', 'stroke-width': 2 }, inner);
    E('rect', { x: -24, y: -44, width: 12, height: 22, rx: 2, fill: '#1E293B', stroke: '#94A3B8', 'stroke-width': 2 }, inner);
    E('rect', { x: 2, y: -44, width: 12, height: 22, rx: 2, fill: '#1E293B', stroke: '#94A3B8', 'stroke-width': 2 }, inner);
    // All-big-gun turrets fore & aft
    E('rect', { x: -72, y: -12, width: 22, height: 10, rx: 3, fill: '#64748B', stroke: '#FFE45C', 'stroke-width': 1.8 }, inner);
    E('line', { x1: -72, y1: -8, x2: -98, y2: -13, stroke: '#FFE45C', 'stroke-width': 4, 'stroke-linecap': 'round' }, inner);
    E('rect', { x: 46, y: -12, width: 22, height: 10, rx: 3, fill: '#64748B', stroke: '#FFE45C', 'stroke-width': 1.8 }, inner);
    E('line', { x1: 68, y1: -8, x2: 96, y2: -13, stroke: '#FFE45C', 'stroke-width': 4, 'stroke-linecap': 'round' }, inner);
    E('line', { x1: -10, y1: -24, x2: -10, y2: -54, stroke: '#CBD5E1', 'stroke-width': 2.5 }, inner);
  }
  const wake = E('path', { d: 'M-88,36 Q-44,30 0,36 Q44,42 88,36', fill: 'none', stroke: '#38BDF8', 'stroke-width': 3, opacity: 0.7 }, inner);
  g.upd = t => {
    tr(inner, 0, Math.sin(t * 2.4) * 3, s || 1, Math.sin(t * 1.8) * 1.5);
    puffs.forEach((p, i) => {
      const f = ((t * 0.55) + i / 3) % 1;
      attr(p, 'cx', -14 - f * 48);
      attr(p, 'cy', -44 - f * 24);
      attr(p, 'r', 7 + f * 10);
      p.style.opacity = ((1 - f) * 0.55).toFixed(3);
    });
    wake.style.opacity = (0.5 + 0.3 * Math.sin(t * 4)).toFixed(3);
  };
  g.upd(0);
  return g;
}

function ep1Barrel(parent, label, col, s) {
  const g = G(parent), inner = G(g);
  tr(inner, 0, 0, s || 1);
  E('path', { d: 'M-32,-38 Q-44,0 -32,38 L32,38 Q44,0 32,-38 Z', fill: '#78350F', stroke: '#F59E0B', 'stroke-width': 2.8 }, inner);
  E('ellipse', { cx: 0, cy: -38, rx: 32, ry: 8, fill: '#92400E', stroke: '#F59E0B', 'stroke-width': 2.2 }, inner);
  E('path', { d: 'M-37,-16 L37,-16 M-37,16 L37,16', stroke: '#334155', 'stroke-width': 5 }, inner);
  if (label) T(inner, 0, 6, label, { size: 15, weight: 800, anchor: 'middle', fill: col || '#FFE45C' });
  return g;
}

function ep1Spark(parent, r, col) {
  const g = G(parent);
  const rr = r || 22, c = col || '#FF6B35';
  const halo = E('circle', { r: rr * 2.1, fill: glow(c) }, g);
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

function ep1Scale(parent) {
  const g = G(parent);
  E('polygon', { points: '-28,68 28,68 0,14', fill: '#475569', stroke: '#CBD5E1', 'stroke-width': 2.5 }, g);
  const beam = G(g); tr(beam, 0, 14);
  E('line', { x1: -110, y1: 0, x2: 110, y2: 0, stroke: HST9.gold, 'stroke-width': 6, 'stroke-linecap': 'round' }, beam);
  E('circle', { cx: 0, cy: 0, r: 8, fill: '#FFE45C', stroke: '#0F172A', 'stroke-width': 2.5 }, beam);
  const panL = G(beam), panR = G(beam);
  tr(panL, -104, 0); tr(panR, 104, 0);
  [[panL, '#EF4444', 'FISCHER'], [panR, '#22C55E', 'CLARK']].forEach(([pan, col, lbl]) => {
    E('line', { x1: 0, y1: 0, x2: -22, y2: 38, stroke: '#CBD5E1', 'stroke-width': 2 }, pan);
    E('line', { x1: 0, y1: 0, x2: 22, y2: 38, stroke: '#CBD5E1', 'stroke-width': 2 }, pan);
    E('path', { d: 'M-30,38 Q0,52 30,38 Z', fill: col, stroke: '#FFFFFF', 'stroke-width': 2 }, pan);
    T(pan, 0, -14, lbl, { size: 15, weight: 800, anchor: 'middle', fill: col });
  });
  g.tilt = deg => {
    tr(beam, 0, 14, 1, deg);
    tr(panL, -104, 0, 1, -deg);
    tr(panR, 104, 0, 1, -deg);
  };
  g.tilt(0);
  return g;
}
