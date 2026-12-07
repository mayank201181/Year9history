/* Shared episode art primitives for FOOTNOTE FILES Episode 8 (singapore-and-change).
   Every top-level name starts with `ep8` so nothing collides with engine/lib.js, kit.js, sitcom.js, or hst9.js. */

function ep8Panel(parent, w, h, title, stroke) {
  const g = G(parent);
  E('rect', { x: -w / 2, y: -h / 2, width: w, height: h, rx: 22, fill: 'rgba(20,16,34,0.96)', stroke: stroke || HST9.accent, 'stroke-width': 4 }, g);
  if (title) {
    T(g, 0, -h / 2 + 40, title, { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    E('line', { x1: -w / 2 + 28, y1: -h / 2 + 56, x2: w / 2 - 28, y2: -h / 2 + 56, stroke: 'rgba(255,255,255,0.16)', 'stroke-width': 2 }, g);
  }
  g.w = w; g.h = h;
  return g;
}

function ep8Box(parent, x, y, w, h, title, sub, o) {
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
      T(g, cx, sY, sub, { size: sSize, weight: 700, anchor: 'middle', fill: o.sCol || '#CBD5E1', font: FB, lh: sSize * 1.26 });
    } else {
      T(g, cx, y + h * 0.43, title, { size: tSize, weight: 800, anchor: 'middle', fill: o.tCol || '#FFFFFF' });
      T(g, cx, y + h * 0.78, sub, { size: sSize, weight: 700, anchor: 'middle', fill: o.sCol || '#CBD5E1', font: FB });
    }
  } else {
    T(g, cx, y + h * 0.5 + (o.tSize || 17) * 0.34, title, { size: o.tSize || 17, weight: 800, anchor: 'middle', fill: o.tCol || '#FFFFFF' });
  }
  return g;
}

/* Animated Singapore diamond-island silhouette expanding from ~581 km2 (1965) to ~735 km2 (+25% reclaimed). */
function ep8Island(parent, s) {
  const g = G(parent), inner = G(g);
  tr(inner, 0, 0, s || 1);
  // Subtle sea grid rings
  E('ellipse', { cx: 0, cy: 4, rx: 145, ry: 82, fill: 'rgba(56,189,248,0.10)', stroke: 'rgba(56,189,248,0.30)', 'stroke-width': 2, 'stroke-dasharray': '6 5' }, inner);
  // Expanded reclaimed shoreline (Tuas west, Marina/East Coast south-east, Changi east)
  const reclaim = E('path', {
    d: 'M-116,6 L-90,-34 L-12,-62 L58,-44 L122,-12 L106,36 L44,58 L-24,62 L-96,46 Z',
    fill: 'rgba(86,214,155,0.34)', stroke: '#56D69B', 'stroke-width': 3, 'stroke-dasharray': '7 4',
  }, inner);
  // Original 1965 core island (~581 km2)
  E('path', {
    d: 'M-92,4 L-68,-28 L-8,-50 L48,-36 L94,-10 L80,26 L32,42 L-18,46 L-74,34 Z',
    fill: '#1E3A5F', stroke: '#FFE45C', 'stroke-width': 3,
  }, inner);
  T(inner, 0, 6, 'SINGAPORE', { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Port & Changi markers
  const mTuas = G(inner); tr(mTuas, -104, 24);
  E('circle', { r: 6, fill: '#F5B731', stroke: '#0F172A', 'stroke-width': 2 }, mTuas);
  const mChangi = G(inner); tr(mChangi, 108, -6);
  E('circle', { r: 6, fill: '#38BDF8', stroke: '#0F172A', 'stroke-width': 2 }, mChangi);
  g.set = p => {
    p = clamp(p);
    const sc = lerp(0.84, 1.0, p);
    tr(reclaim, 0, 0, sc);
    op(reclaim, p);
  };
  g.set(1);
  return g;
}

/* Animated PSA Container Crane for Tanjong Pagar (1972) / Tuas Mega Port. */
function ep8Crane(parent, s) {
  const g = G(parent), inner = G(g);
  tr(inner, 0, 0, s || 1);
  E('rect', { x: -46, y: 42, width: 92, height: 10, rx: 3, fill: '#475569' }, inner);
  E('path', { d: 'M-26,42 L-14,-44 L8,-44 L20,42 M-20,6 L14,6', fill: 'none', stroke: '#F5B731', 'stroke-width': 5, 'stroke-linejoin': 'round' }, inner);
  E('line', { x1: -48, y1: -44, x2: 64, y2: -44, stroke: '#F5B731', 'stroke-width': 6, 'stroke-linecap': 'round' }, inner);
  E('line', { x1: -14, y1: -62, x2: 58, y2: -44, stroke: '#CBD5E1', 'stroke-width': 2.5 }, inner);
  E('line', { x1: -14, y1: -62, x2: -44, y2: -44, stroke: '#CBD5E1', 'stroke-width': 2.5 }, inner);
  const trolley = G(inner);
  E('rect', { x: -8, y: -40, width: 16, height: 8, rx: 2, fill: '#38BDF8' }, trolley);
  E('line', { x1: -4, y1: -32, x2: -4, y2: 2, stroke: '#CBD5E1', 'stroke-width': 2 }, trolley);
  E('line', { x1: 4, y1: -32, x2: 4, y2: 2, stroke: '#CBD5E1', 'stroke-width': 2 }, trolley);
  E('rect', { x: -16, y: 2, width: 32, height: 18, rx: 3, fill: '#EF4444', stroke: '#FFE45C', 'stroke-width': 2 }, trolley);
  g.upd = t => tr(trolley, 16 + Math.sin(t * 2.0) * 26, Math.cos(t * 2.0) * 4);
  g.upd(0);
  return g;
}

/* Changi Airport jet icon. */
function ep8Plane(parent, s) {
  const g = G(parent), inner = G(g);
  tr(inner, 0, 0, s || 1);
  E('path', {
    d: 'M-44,4 L-12,-4 L8,-36 L20,-34 L8,-4 L38,-8 L48,-20 L54,-18 L46,0 L54,18 L48,20 L38,8 L8,4 L20,34 L8,36 L-12,4 L-44,-4 Z',
    fill: '#38BDF8', stroke: '#FFFFFF', 'stroke-width': 2.2, 'stroke-linejoin': 'round',
  }, inner);
  return g;
}

/* Iconic Singapore HDB apartment block; optional eip=true mixes colourful ethnic-integration windows. */
function ep8Block(parent, o) {
  o = o || {};
  const w = o.w || 136, h = o.h || 176;
  const g = G(parent), inner = G(g);
  E('rect', { x: -w / 2, y: -h, width: w, height: h, rx: 8, fill: o.fill || '#334155', stroke: o.stroke || '#38BDF8', 'stroke-width': 3 }, inner);
  E('rect', { x: -w / 2 - 6, y: -h - 8, width: w + 12, height: 12, rx: 4, fill: '#475569', stroke: o.stroke || '#38BDF8', 'stroke-width': 2 }, inner);
  // Void deck archway
  E('rect', { x: -w * 0.32, y: -22, width: w * 0.64, height: 22, rx: 3, fill: '#0F172A' }, inner);
  const cols = o.cols || 4, rows = o.rows || 5;
  const palette = ['#F5B731', '#38BDF8', '#56D69B', '#F06A8A'];
  const winW = (w - 28) / cols - 6, winH = (h - 46) / rows - 7;
  const wins = [];
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const wx = -w / 2 + 17 + c * (winW + 6);
      const wy = -h + 14 + r * (winH + 7);
      const col = o.eip ? palette[(r + c) % palette.length] : '#FFE45C';
      const el = E('rect', { x: wx, y: wy, width: winW, height: winH, rx: 2.5, fill: col, opacity: o.eip ? 0.92 : 0.85 }, inner);
      wins.push({ el, r, c });
    }
  }
  g.set = p => {
    p = clamp(p);
    tr(inner, 0, lerp(24, 0, p), 1);
    op(inner, p);
  };
  g.wins = wins;
  return g;
}

/* Flickering fire icon for 25 May 1961 Bukit Ho Swee fire. */
function ep8Flame(parent, s) {
  const g = G(parent), inner = G(g);
  tr(inner, 0, 0, s || 1);
  const outer = E('path', { d: 'M0,-44 C22,-22 30,4 22,26 C14,42 -14,42 -22,26 C-30,4 -20,-18 -4,-34 C-10,-16 -2,-20 0,-44 Z', fill: '#EF4444', stroke: '#FF8A3D', 'stroke-width': 2.5 }, inner);
  const core = E('path', { d: 'M0,-20 C12,-4 14,12 8,24 C4,32 -4,32 -8,24 C-14,12 -10,-4 0,-20 Z', fill: '#FFE45C' }, inner);
  g.upd = t => {
    const k = 1 + 0.08 * Math.sin(t * 11);
    tr(outer, 0, 0, k, Math.sin(t * 7) * 4);
    tr(core, 0, 2, 0.94 + 0.1 * Math.cos(t * 13));
  };
  g.upd(0);
  return g;
}

/* Animated water tap card for the Four National Taps. */
function ep8WaterTap(parent, x, y, w, h, num, title, sub, col) {
  const g = G(parent);
  E('rect', { x, y, width: w, height: h, rx: 14, fill: 'rgba(15,23,42,0.92)', stroke: col, 'stroke-width': 2.8 }, g);
  // Water droplet badge
  const dx = x + 32, dy = y + h / 2;
  const drop = E('path', { d: 'M0,-16 C10,-2 14,6 12,14 C10,20 -10,20 -12,14 C-14,6 -10,-2 0,-16 Z', fill: col, stroke: '#FFFFFF', 'stroke-width': 1.8 }, g);
  tr(drop, dx, dy);
  T(g, dx, dy + 8, String(num), { size: 15, weight: 800, anchor: 'middle', fill: '#0F172A' });
  T(g, x + 60, y + h * 0.42, title, { size: 17, weight: 800, fill: col });
  T(g, x + 60, y + h * 0.78, sub, { size: 14, weight: 700, fill: '#E2E8F0', font: FB });
  g.upd = (t, i) => tr(drop, dx, dy + Math.sin(t * 4 + (i || 0) * 1.4) * 3);
  return g;
}

/* Retro 1965 TV frame for Lee Kuan Yew's 9 August 1965 announcement. */
function ep8TV(parent, w, h) {
  const g = G(parent);
  // Antennae
  E('line', { x1: -12, y1: -h / 2, x2: -46, y2: -h / 2 - 34, stroke: '#CBD5E1', 'stroke-width': 3.5, 'stroke-linecap': 'round' }, g);
  E('line', { x1: 12, y1: -h / 2, x2: 46, y2: -h / 2 - 34, stroke: '#CBD5E1', 'stroke-width': 3.5, 'stroke-linecap': 'round' }, g);
  E('circle', { cx: -46, cy: -h / 2 - 34, r: 4.5, fill: '#FFE45C' }, g);
  E('circle', { cx: 46, cy: -h / 2 - 34, r: 4.5, fill: '#FFE45C' }, g);
  // Casing
  E('rect', { x: -w / 2, y: -h / 2, width: w, height: h, rx: 18, fill: '#475569', stroke: '#CBD5E1', 'stroke-width': 3.5 }, g);
  // Screen
  E('rect', { x: -w / 2 + 16, y: -h / 2 + 16, width: w - 64, height: h - 32, rx: 12, fill: '#0F172A', stroke: '#38BDF8', 'stroke-width': 2.5 }, g);
  // Dials
  E('circle', { cx: w / 2 - 24, cy: -22, r: 10, fill: '#1E293B', stroke: '#FFE45C', 'stroke-width': 2 }, g);
  E('circle', { cx: w / 2 - 24, cy: 10, r: 10, fill: '#1E293B', stroke: '#CBD5E1', 'stroke-width': 2 }, g);
  return g;
}
