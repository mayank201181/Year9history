/* Shared episode art primitives for FOOTNOTE FILES Episode 5 (us-civil-rights).
   Every top-level name starts with `ep5` so nothing collides with engine/lib.js, kit.js, sitcom.js, or hst9.js. */

function ep5Panel(parent, w, h, title, stroke) {
  const g = G(parent);
  E('rect', { x: -w / 2, y: -h / 2, width: w, height: h, rx: 22, fill: 'rgba(20,16,34,0.96)', stroke: stroke || HST9.accent, 'stroke-width': 4 }, g);
  if (title) {
    T(g, 0, -h / 2 + 40, title, { size: 21.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    E('line', { x1: -w / 2 + 28, y1: -h / 2 + 56, x2: w / 2 - 28, y2: -h / 2 + 56, stroke: 'rgba(255,255,255,0.16)', 'stroke-width': 2 }, g);
  }
  g.w = w; g.h = h;
  return g;
}

function ep5Box(parent, x, y, w, h, title, sub, o) {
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
  if (sub) {
    const tLines = String(title).split('\n');
    const sLines = String(sub).split('\n');
    const tLh = tSize * 1.18;
    const sLh = sSize * 1.24;
    const totalH = tLines.length * tLh + 6 + sLines.length * sLh;
    const startY = y + Math.max(8, (h - totalH) / 2);
    tLines.forEach((ln, i) => {
      T(g, cx, startY + tSize * 0.85 + i * tLh, ln, { size: tSize, weight: 800, anchor: 'middle', fill: o.tCol || '#FFFFFF' });
    });
    sLines.forEach((ln, i) => {
      T(g, cx, startY + tLines.length * tLh + 6 + sSize * 0.82 + i * sLh, ln, { size: sSize, weight: 700, anchor: 'middle', fill: o.sCol || '#CBD5E1', font: FB });
    });
  } else {
    const tLines = String(title).split('\n');
    const tLh = tSize * 1.22;
    const totalH = tLines.length * tLh;
    const startY = y + (h - totalH) / 2;
    tLines.forEach((ln, i) => {
      T(g, cx, startY + tSize * 0.85 + i * tLh, ln, { size: tSize, weight: 800, anchor: 'middle', fill: o.tCol || '#FFFFFF' });
    });
  }
  return g;
}

/* Supreme Court gavel & sounding block; g.strike(p 0..1) swings the gavel down onto the block. */
function ep5Gavel(parent, s) {
  const g = G(parent), inner = G(g);
  tr(inner, 0, 0, s || 1);
  // Sounding block
  E('rect', { x: -42, y: 26, width: 84, height: 18, rx: 6, fill: '#92400E', stroke: '#F5B731', 'stroke-width': 2.5 }, inner);
  E('rect', { x: -50, y: 40, width: 100, height: 10, rx: 4, fill: '#78350F', stroke: '#F5B731', 'stroke-width': 2 }, inner);
  // Impact ring
  const ringEl = E('ellipse', { cx: 0, cy: 26, rx: 14, ry: 5, fill: 'none', stroke: '#FFE45C', 'stroke-width': 3 }, inner);
  // Arm pivot at right-bottom
  const arm = G(inner);
  tr(arm, 58, 12);
  E('rect', { x: -64, y: -6, width: 72, height: 12, rx: 5, fill: '#B45309', stroke: '#FDE68A', 'stroke-width': 2 }, arm);
  E('rect', { x: -78, y: -24, width: 32, height: 48, rx: 7, fill: '#78350F', stroke: '#F5B731', 'stroke-width': 3 }, arm);
  E('rect', { x: -82, y: -20, width: 40, height: 8, rx: 3, fill: '#F5B731' }, arm);
  E('rect', { x: -82, y: 12, width: 40, height: 8, rx: 3, fill: '#F5B731' }, arm);
  g.strike = p => {
    p = clamp(p);
    // Raise slightly then strike down crisply
    const ang = p < 0.25 ? lerp(32, 46, p / 0.25) : p < 0.65 ? lerp(46, 0, ease((p - 0.25) / 0.4)) : lerp(0, 6 * Math.sin((p - 0.65) * 14) * (1 - p), 1);
    tr(arm, 58, 12, 1, ang);
    const hit = p >= 0.62 ? clamp(1 - (p - 0.62) / 0.35) : 0;
    op(ringEl, hit);
    if (hit > 0) {
      attr(ringEl, 'rx', 16 + (1 - hit) * 44);
      attr(ringEl, 'ry', 5 + (1 - hit) * 12);
    }
  };
  g.strike(1);
  return g;
}

/* Vintage 1950s/60s transit bus (Montgomery boycott / Freedom Rides). g.upd(t, speed) rolls wheels. */
function ep5Bus(parent, o) {
  o = o || {};
  const g = G(parent), inner = G(g);
  tr(inner, 0, 0, o.s || 1);
  const body = G(inner);
  const col = o.col || '#F59E0B', stripe = o.stripe || '#0F172A';
  E('rect', { x: -96, y: -40, width: 192, height: 74, rx: 14, fill: col, stroke: '#F8FAFC', 'stroke-width': 2.8 }, body);
  E('rect', { x: -96, y: 4, width: 192, height: 14, fill: stripe }, body);
  // Roof destination sign
  E('rect', { x: -38, y: -50, width: 76, height: 14, rx: 5, fill: '#0F172A', stroke: '#FFE45C', 'stroke-width': 2 }, body);
  T(body, 0, -40, o.sign || 'MONTGOMERY', { size: 9.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Windows (empty seats look pale blue)
  const winFill = o.empty ? '#1E293B' : '#38BDF8';
  for (let i = 0; i < 5; i++) {
    E('rect', { x: -82 + i * 33, y: -28, width: 26, height: 24, rx: 4, fill: winFill, stroke: '#CBD5E1', 'stroke-width': 1.8 }, body);
  }
  if (o.empty) {
    T(body, 0, -11, 'EMPTY SEATS · BOYCOTT', { size: 11, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  }
  // Headlight
  E('circle', { cx: 92, cy: 20, r: 5, fill: '#FFE45C' }, body);
  // Wheels
  const wL = G(inner), wR = G(inner);
  tr(wL, -54, 34); tr(wR, 54, 34);
  [wL, wR].forEach(w => {
    E('circle', { r: 15, fill: '#0F172A', stroke: '#CBD5E1', 'stroke-width': 3 }, w);
    E('circle', { r: 6, fill: '#94A3B8' }, w);
    E('line', { x1: -10, y1: 0, x2: 10, y2: 0, stroke: '#CBD5E1', 'stroke-width': 2 }, w);
  });
  g.upd = (t, spd) => {
    const s = spd === undefined ? 1 : spd;
    tr(body, 0, Math.sin(t * 7) * 1.4 * Math.min(1, s));
    const rot = (t * 140 * s) % 360;
    tr(wL, -54, 34, 1, rot);
    tr(wR, 54, 34, 1, rot);
  };
  g.upd(0, 0);
  return g;
}

/* 1960s Network Television set with rabbit ears & screen group g.screen. */
function ep5TV(parent, w, h, label) {
  w = w || 270; h = h || 190;
  const g = G(parent);
  // Rabbit-ear antennas
  E('line', { x1: -14, y1: -h / 2, x2: -64, y2: -h / 2 - 42, stroke: '#CBD5E1', 'stroke-width': 4, 'stroke-linecap': 'round' }, g);
  E('line', { x1: 14, y1: -h / 2, x2: 64, y2: -h / 2 - 42, stroke: '#CBD5E1', 'stroke-width': 4, 'stroke-linecap': 'round' }, g);
  E('circle', { cx: -64, cy: -h / 2 - 42, r: 5, fill: '#FFE45C' }, g);
  E('circle', { cx: 64, cy: -h / 2 - 42, r: 5, fill: '#FFE45C' }, g);
  // Wooden cabinet
  E('rect', { x: -w / 2, y: -h / 2, width: w, height: h, rx: 18, fill: '#451A03', stroke: '#D97706', 'stroke-width': 4 }, g);
  // Screen bezel
  const sw = w - 68, sh = h - 32;
  const sx = -w / 2 + 16, sy = -h / 2 + 16;
  E('rect', { x: sx, y: sy, width: sw, height: sh, rx: 14, fill: '#0F172A', stroke: '#94A3B8', 'stroke-width': 3 }, g);
  g.screen = G(g);
  tr(g.screen, sx + sw / 2, sy + sh / 2);
  // Control knobs on right panel
  const kx = w / 2 - 24;
  E('circle', { cx: kx, cy: -h / 2 + 44, r: 11, fill: '#CBD5E1', stroke: '#1E293B', 'stroke-width': 2.5 }, g);
  E('circle', { cx: kx, cy: -h / 2 + 80, r: 11, fill: '#CBD5E1', stroke: '#1E293B', 'stroke-width': 2.5 }, g);
  // Speaker grille lines
  for (let i = 0; i < 4; i++) {
    E('line', { x1: kx - 12, y1: h / 2 - 54 + i * 10, x2: kx + 12, y2: h / 2 - 54 + i * 10, stroke: '#92400E', 'stroke-width': 3, 'stroke-linecap': 'round' }, g);
  }
  // ON AIR indicator
  const dot = E('circle', { cx: kx, cy: -h / 2 + 110, r: 5.5, fill: '#EF4444' }, g);
  if (label) T(g, 0, h / 2 + 24, label, { size: 15, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  g.upd = t => { op(dot, Math.sin(t * 5) > 0 ? 1 : 0.25); };
  g.upd(0);
  return g;
}

/* Iconic steel-arch Edmund Pettus Bridge (Selma, 1965) with animated marcher dots. */
function ep5Bridge(parent, w) {
  w = w || 580;
  const g = G(parent);
  // River below
  E('rect', { x: -w / 2, y: 24, width: w, height: 22, rx: 6, fill: 'rgba(56,189,248,0.22)' }, g);
  // Roadway deck
  E('line', { x1: -w / 2, y1: 16, x2: w / 2, y2: 16, stroke: '#CBD5E1', 'stroke-width': 5 }, g);
  // Steel arch
  E('path', { d: `M${-w * 0.42},16 Q0,-92 ${w * 0.42},16`, fill: 'none', stroke: '#94A3B8', 'stroke-width': 7 }, g);
  // Vertical truss struts
  for (let i = -3; i <= 3; i++) {
    const x = i * (w * 0.11);
    const u = x / (w * 0.42);
    const ay = 16 - (1 - u * u) * 54;
    E('line', { x1: x, y1: 16, x2: x, y2: ay, stroke: '#64748B', 'stroke-width': 3 }, g);
  }
  // Animated marchers crossing left -> centre
  const dots = [];
  for (let i = 0; i < 8; i++) {
    dots.push(E('circle', { cx: -w * 0.4, cy: 7, r: 5, fill: '#FFE45C', stroke: '#0F172A', 'stroke-width': 1.5 }, g));
  }
  g.upd = (t, p) => {
    const prog = clamp(p === undefined ? 1 : p);
    dots.forEach((c, i) => {
      const x = lerp(-w * 0.44, w * 0.04, clamp(prog - i * 0.06)) - i * 13;
      attr(c, 'cx', Math.max(-w * 0.44, x));
      attr(c, 'cy', 7 + Math.sin(t * 8 + i) * 1.5);
    });
  };
  g.upd(0, 1);
  return g;
}

/* Historical judgement balance scale. g.tilt(deg) tilts beam smoothly while keeping pans upright. */
function ep5Scale(parent, leftLbl, rightLbl, leftCol, rightCol) {
  const g = G(parent);
  E('polygon', { points: '-26,64 26,64 0,12', fill: '#475569', stroke: '#CBD5E1', 'stroke-width': 2.5 }, g);
  const beam = G(g); tr(beam, 0, 12);
  E('line', { x1: -116, y1: 0, x2: 116, y2: 0, stroke: HST9.gold, 'stroke-width': 6, 'stroke-linecap': 'round' }, beam);
  E('circle', { cx: 0, cy: 0, r: 8, fill: '#FFE45C', stroke: '#0F172A', 'stroke-width': 2.5 }, beam);
  const panL = G(beam), panR = G(beam);
  tr(panL, -108, 0); tr(panR, 108, 0);
  [[panL, leftCol || '#38BDF8', leftLbl || 'LEFT'], [panR, rightCol || '#56D69B', rightLbl || 'RIGHT']].forEach(([pan, col, lbl]) => {
    E('line', { x1: 0, y1: 0, x2: -22, y2: 36, stroke: '#CBD5E1', 'stroke-width': 2 }, pan);
    E('line', { x1: 0, y1: 0, x2: 22, y2: 36, stroke: '#CBD5E1', 'stroke-width': 2 }, pan);
    E('path', { d: 'M-32,36 Q0,50 32,36 Z', fill: col, stroke: '#FFFFFF', 'stroke-width': 2 }, pan);
    T(pan, 0, -14, lbl, { size: 14, weight: 800, anchor: 'middle', fill: col });
  });
  g.tilt = deg => {
    tr(beam, 0, 12, 1, deg);
    tr(panL, -108, 0, 1, -deg);
    tr(panR, 108, 0, 1, -deg);
  };
  g.tilt(0);
  return g;
}

/* Symbolic 1968 Mexico City Olympics podium with rising gloved fist salute. */
function ep5Podium(parent) {
  const g = G(parent);
  // Podium blocks 2 - 1 - 3
  E('rect', { x: -78, y: 12, width: 48, height: 34, rx: 4, fill: '#334155', stroke: '#CBD5E1', 'stroke-width': 2 }, g);
  E('rect', { x: -28, y: -4, width: 56, height: 50, rx: 4, fill: '#475569', stroke: '#F5B731', 'stroke-width': 2.5 }, g);
  E('rect', { x: 30, y: 20, width: 48, height: 26, rx: 4, fill: '#334155', stroke: '#CBD5E1', 'stroke-width': 2 }, g);
  T(g, -54, 35, '2', { size: 15, weight: 800, anchor: 'middle', fill: '#CBD5E1' });
  T(g, 0, 26, '1', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(g, 54, 39, '3', { size: 15, weight: 800, anchor: 'middle', fill: '#CBD5E1' });
  // Symbolic silhouettes on 1 (Smith) and 3 (Carlos) with raised arms
  const arm1 = G(g), arm3 = G(g);
  E('circle', { cx: 0, cy: -34, r: 9, fill: '#F8FAFC' }, g);
  E('rect', { x: -10, y: -23, width: 20, height: 19, rx: 5, fill: '#1E293B', stroke: '#F8FAFC', 'stroke-width': 1.8 }, g);
  tr(arm1, 9, -20);
  E('line', { x1: 0, y1: 0, x2: 0, y2: -34, stroke: '#F8FAFC', 'stroke-width': 5, 'stroke-linecap': 'round' }, arm1);
  E('circle', { cx: 0, cy: -38, r: 6.5, fill: '#0F172A', stroke: '#FFE45C', 'stroke-width': 2 }, arm1);

  E('circle', { cx: 54, cy: -10, r: 8.5, fill: '#F8FAFC' }, g);
  E('rect', { x: 45, y: 0, width: 18, height: 20, rx: 5, fill: '#1E293B', stroke: '#F8FAFC', 'stroke-width': 1.8 }, g);
  tr(arm3, 45, 2);
  E('line', { x1: 0, y1: 0, x2: 0, y2: -32, stroke: '#F8FAFC', 'stroke-width': 5, 'stroke-linecap': 'round' }, arm3);
  E('circle', { cx: 0, cy: -36, r: 6, fill: '#0F172A', stroke: '#FFE45C', 'stroke-width': 2 }, arm3);

  g.raise = p => {
    p = clamp(p);
    tr(arm1, 9, -20, 1, lerp(65, 0, easeOut(p)));
    tr(arm3, 45, 2, 1, lerp(-65, 0, easeOut(p)));
  };
  g.raise(1);
  return g;
}
