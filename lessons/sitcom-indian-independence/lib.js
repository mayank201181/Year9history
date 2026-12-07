/* Shared episode art primitives for FOOTNOTE FILES Episode 4 (indian-independence).
   Every top-level name starts with `ep4` so nothing collides with engine/lib.js, kit.js, sitcom.js, or hst9.js. */

function ep4Panel(parent, w, h, title, stroke) {
  const g = G(parent);
  E('rect', { x: -w / 2, y: -h / 2, width: w, height: h, rx: 22, fill: 'rgba(20,16,34,0.96)', stroke: stroke || HST9.accent, 'stroke-width': 4 }, g);
  if (title) {
    T(g, 0, -h / 2 + 40, title, { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    E('line', { x1: -w / 2 + 28, y1: -h / 2 + 56, x2: w / 2 - 28, y2: -h / 2 + 56, stroke: 'rgba(255,255,255,0.16)', 'stroke-width': 2 }, g);
  }
  g.w = w; g.h = h;
  return g;
}

function ep4Box(parent, x, y, w, h, title, sub, o) {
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
    const lines = String(sub).split('\n');
    const ts = o.tSize || 17, ss = o.sSize || 13.5;
    if (lines.length > 1) {
      const titleY = lines.length >= 4 ? y + Math.max(26, ts + 10) : y + Math.min(h * 0.30, ts + 18);
      T(g, cx, titleY, title, { size: ts, weight: 800, anchor: 'middle', fill: o.tCol || '#FFFFFF' });
      const topGap = titleY + Math.max(18, ss * 1.35);
      const avail = Math.max(20, (y + h - 12) - topGap);
      const lh = Math.min(ss * 1.36, lines.length > 1 ? avail / (lines.length - 1) : ss * 1.36);
      const blockH = lh * (lines.length - 1);
      const startY = topGap + Math.max(0, (avail - blockH) * 0.42);
      lines.forEach((ln, idx) =>
        T(g, cx, startY + idx * lh, ln, { size: ss, weight: 700, anchor: 'middle', fill: o.sCol || '#CBD5E1', font: FB })
      );
    } else {
      T(g, cx, y + h * 0.43, title, { size: ts, weight: 800, anchor: 'middle', fill: o.tCol || '#FFFFFF' });
      T(g, cx, y + h * 0.78, sub, { size: ss, weight: 700, anchor: 'middle', fill: o.sCol || '#CBD5E1', font: FB });
    }
  } else {
    T(g, cx, y + h * 0.5 + (o.tSize || 17) * 0.34, title, { size: o.tSize || 17, weight: 800, anchor: 'middle', fill: o.tCol || '#FFFFFF' });
  }
  return g;
}

/* Spinning Charkha (hand-spinning wheel for khadi cotton) */
function ep4Charkha(parent, s) {
  const g = G(parent), inner = G(g);
  tr(inner, 0, 0, s || 1);
  // Wooden base & uprights
  E('rect', { x: -78, y: 34, width: 156, height: 14, rx: 5, fill: '#92400E', stroke: '#F5B731', 'stroke-width': 2.5 }, inner);
  E('rect', { x: -42, y: -12, width: 10, height: 48, rx: 3, fill: '#B45309', stroke: '#F5B731', 'stroke-width': 2 }, inner);
  E('rect', { x: 46, y: 4, width: 10, height: 32, rx: 3, fill: '#B45309', stroke: '#F5B731', 'stroke-width': 2 }, inner);
  // Drive belt from wheel to spindle
  E('line', { x1: -37, y1: -44, x2: 51, y2: 12, stroke: '#FDE68A', 'stroke-width': 2.2, 'stroke-dasharray': '5 3' }, inner);
  E('line', { x1: -37, y1: 24, x2: 51, y2: 20, stroke: '#FDE68A', 'stroke-width': 2.2, 'stroke-dasharray': '5 3' }, inner);
  // Wheel group (rotates)
  const wheel = G(inner); tr(wheel, -37, -10);
  E('circle', { r: 36, fill: 'none', stroke: '#F5B731', 'stroke-width': 5 }, wheel);
  for (let i = 0; i < 8; i++) {
    const a = (i * Math.PI) / 4;
    E('line', { x1: 0, y1: 0, x2: (Math.cos(a) * 34).toFixed(1), y2: (Math.sin(a) * 34).toFixed(1), stroke: '#FDE68A', 'stroke-width': 2.5 }, wheel);
  }
  E('circle', { r: 7, fill: '#FFE45C', stroke: '#78350F', 'stroke-width': 2.5 }, wheel);
  // Cotton spindle & khadi yarn ball
  E('line', { x1: 38, y1: 16, x2: 72, y2: 16, stroke: '#E2E8F0', 'stroke-width': 3.5, 'stroke-linecap': 'round' }, inner);
  E('ellipse', { cx: 56, cy: 16, rx: 11, ry: 7, fill: '#F8FAFC', stroke: '#CBD5E1', 'stroke-width': 2 }, inner);
  g.upd = t => {
    tr(wheel, -37, -10, 1, (t * 95) % 360);
  };
  g.upd(0);
  return g;
}

/* Sparkling natural sea-salt crystal heap */
function ep4SaltHeap(parent, s) {
  const g = G(parent), inner = G(g);
  tr(inner, 0, 0, s || 1);
  // Sand / coast base
  E('ellipse', { cx: 0, cy: 26, rx: 72, ry: 16, fill: '#B45309', opacity: 0.45 }, inner);
  // White salt mound
  E('path', { d: 'M-56,24 Q-24,-22 0,-26 Q24,-22 56,24 Z', fill: '#F8FAFC', stroke: '#38BDF8', 'stroke-width': 3 }, inner);
  E('path', { d: 'M-34,20 Q-10,-10 4,-12 Q18,-4 36,20 Z', fill: '#E0F2FE', opacity: 0.7 }, inner);
  // Sparkling facets
  const gems = [[-16, -6], [10, -10], [22, 6], [-24, 10], [0, 4]].map(([x, y]) => {
    const p = E('polygon', { points: '0,-6 5,0 0,6 -5,0', fill: '#FFFFFF', stroke: '#38BDF8', 'stroke-width': 1.5 }, inner);
    tr(p, x, y);
    return { p, x, y };
  });
  g.upd = t => {
    gems.forEach(({ p, x, y }, i) => {
      const k = 0.7 + 0.45 * (0.5 + 0.5 * Math.sin(t * 5 + i * 1.4));
      tr(p, x, y, k);
    });
  };
  g.upd(0);
  return g;
}

/* Royal Indian Navy warship (Feb 1946 RIN Mutiny) */
function ep4Ship(parent, s) {
  const g = G(parent), inner = G(g);
  tr(inner, 0, 0, s || 1);
  E('path', { d: 'M-78,10 L-64,28 L66,28 L84,6 L50,6 L42,-4 L-48,-4 L-56,10 Z', fill: '#334155', stroke: '#38BDF8', 'stroke-width': 2.5 }, inner);
  E('rect', { x: -24, y: -22, width: 46, height: 18, rx: 3, fill: '#475569', stroke: '#CBD5E1', 'stroke-width': 2 }, inner);
  E('rect', { x: -12, y: -38, width: 10, height: 18, rx: 2, fill: '#1E293B', stroke: '#94A3B8', 'stroke-width': 2 }, inner);
  E('line', { x1: 6, y1: -22, x2: 6, y2: -46, stroke: '#CBD5E1', 'stroke-width': 2.5 }, inner);
  // Red/gold alert flag
  E('polygon', { points: '6,-46 28,-40 6,-34', fill: '#F5B731', stroke: '#FFE45C', 'stroke-width': 1.5 }, inner);
  const wake = E('path', { d: 'M-76,34 Q-38,28 0,34 Q38,40 76,34', fill: 'none', stroke: '#38BDF8', 'stroke-width': 3, opacity: 0.7 }, inner);
  g.upd = t => {
    tr(inner, 0, Math.sin(t * 2.6) * 3, s || 1, Math.sin(t * 1.9) * 1.6);
    wake.style.opacity = (0.45 + 0.35 * Math.sin(t * 4)).toFixed(3);
  };
  g.upd(0);
  return g;
}

/* Animated balance scale for historical evaluation */
function ep4Scale(parent, leftLbl, rightLbl, leftCol, rightCol) {
  const g = G(parent);
  E('polygon', { points: '-28,68 28,68 0,14', fill: '#475569', stroke: '#CBD5E1', 'stroke-width': 2.5 }, g);
  const beam = G(g); tr(beam, 0, 14);
  E('line', { x1: -96, y1: 0, x2: 96, y2: 0, stroke: HST9.gold, 'stroke-width': 6, 'stroke-linecap': 'round' }, beam);
  E('circle', { cx: 0, cy: 0, r: 8, fill: '#FFE45C', stroke: '#0F172A', 'stroke-width': 2.5 }, beam);
  const panL = G(beam), panR = G(beam);
  tr(panL, -88, 0); tr(panR, 88, 0);
  [[panL, leftCol || '#22C55E', leftLbl || 'SATYAGRAHA'], [panR, rightCol || '#38BDF8', rightLbl || 'WWII + ATTLEE']].forEach(([pan, col, lbl]) => {
    E('line', { x1: 0, y1: 0, x2: -20, y2: 36, stroke: '#CBD5E1', 'stroke-width': 2 }, pan);
    E('line', { x1: 0, y1: 0, x2: 20, y2: 36, stroke: '#CBD5E1', 'stroke-width': 2 }, pan);
    E('path', { d: 'M-30,36 Q0,50 30,36 Z', fill: col, stroke: '#FFFFFF', 'stroke-width': 2 }, pan);
    T(pan, 0, -14, lbl, { size: 12.5, weight: 800, anchor: 'middle', fill: col });
  });
  g.tilt = deg => {
    tr(beam, 0, 14, 1, deg);
    tr(panL, -88, 0, 1, -deg);
    tr(panR, 88, 0, 1, -deg);
  };
  g.tilt(0);
  return g;
}
