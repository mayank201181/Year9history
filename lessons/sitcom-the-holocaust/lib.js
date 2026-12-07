/* Shared episode art primitives for FOOTNOTE FILES Episode 3 (the-holocaust).
   Every top-level name starts with `ep3` so nothing collides with engine/lib.js, kit.js, sitcom.js, or hst9.js. */

function ep3Panel(parent, w, h, title, stroke) {
  const g = G(parent);
  E('rect', {
    x: -w / 2, y: -h / 2, width: w, height: h, rx: 22,
    fill: 'rgba(18,16,30,0.96)', stroke: stroke || HST9.accent, 'stroke-width': 4,
  }, g);
  if (title) {
    T(g, 0, -h / 2 + 40, title, { size: 21.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    E('line', {
      x1: -w / 2 + 28, y1: -h / 2 + 56, x2: w / 2 - 28, y2: -h / 2 + 56,
      stroke: 'rgba(255,255,255,0.16)', 'stroke-width': 2,
    }, g);
  }
  g.w = w; g.h = h;
  return g;
}

function ep3Box(parent, x, y, w, h, title, sub, o) {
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
  const sSize = o.sSize || 13.5;
  const tLines = String(title).split('\n');
  const tLh = tSize * 1.18;
  const titleBlockH = (tLines.length - 1) * tLh + tSize;
  if (sub) {
    const sLines = String(sub).split('\n');
    const sLh = sSize * 1.24;
    const subBlockH = (sLines.length - 1) * sLh + sSize;
    const gap = 10;
    const totalH = titleBlockH + gap + subBlockH;
    const topY = y + Math.max(6, (h - totalH) / 2);
    const titleY = topY + tSize * 0.85;
    const subY = titleY + (tLines.length - 1) * tLh + gap + sSize * 0.92;
    T(g, cx, titleY, title, { size: tSize, weight: 800, anchor: 'middle', fill: o.tCol || '#FFFFFF', lh: tLh });
    T(g, cx, subY, sub, { size: sSize, weight: 700, anchor: 'middle', fill: o.sCol || '#CBD5E1', font: FB, lh: sLh });
  } else {
    const topY = y + Math.max(6, (h - titleBlockH) / 2);
    T(g, cx, topY + tSize * 0.85, title, { size: tSize, weight: 800, anchor: 'middle', fill: o.tCol || '#FFFFFF', lh: tLh });
  }
  return g;
}

function ep3Candle(parent, s) {
  const g = G(parent), inner = G(g);
  tr(inner, 0, 0, s || 1);
  const halo = E('circle', { cx: 0, cy: -52, r: 54, fill: glow('#FFE45C') }, inner);
  // Base saucer & wax pillar
  E('ellipse', { cx: 0, cy: 52, rx: 32, ry: 8, fill: '#475569', stroke: '#94A3B8', 'stroke-width': 2 }, inner);
  E('rect', { x: -16, y: -20, width: 32, height: 70, rx: 5, fill: '#F8FAFC', stroke: '#CBD5E1', 'stroke-width': 2.5 }, inner);
  E('path', { d: 'M-16,-14 Q-6,-6 0,-12 Q8,-4 16,-14', fill: 'none', stroke: '#E2E8F0', 'stroke-width': 3 }, inner);
  E('line', { x1: 0, y1: -20, x2: 0, y2: -32, stroke: '#1E293B', 'stroke-width': 3, 'stroke-linecap': 'round' }, inner);
  const flame = G(inner); tr(flame, 0, -34);
  E('path', { d: 'M0,-32 C12,-14 14,-2 0,4 C-14,-2 -12,-14 0,-32 Z', fill: '#F59E0B', stroke: '#FEF08A', 'stroke-width': 1.5 }, flame);
  E('path', { d: 'M0,-20 C6,-10 6,-2 0,2 C-6,-2 -6,-10 0,-20 Z', fill: '#FEF9C3' }, flame);
  g.upd = t => {
    const sw = Math.sin(t * 4.2) * 2.5;
    const sc = 0.94 + 0.08 * Math.sin(t * 6.5);
    tr(flame, 0, -34, sc, sw);
    tr(halo, 0, -52, 0.92 + 0.12 * Math.sin(t * 3.1));
  };
  g.upd(0);
  return g;
}

function ep3MilkCan(parent, s) {
  const g = G(parent), inner = G(g);
  tr(inner, 0, 0, s || 1);
  // Metal milk can body (Oyneg Shabes archive)
  E('rect', { x: -34, y: -12, width: 68, height: 78, rx: 8, fill: '#64748B', stroke: '#CBD5E1', 'stroke-width': 3 }, inner);
  E('path', { d: 'M-34,-12 L-22,-36 L22,-36 L34,-12 Z', fill: '#94A3B8', stroke: '#E2E8F0', 'stroke-width': 2.5 }, inner);
  E('rect', { x: -24, y: -46, width: 48, height: 12, rx: 4, fill: '#475569', stroke: '#E2E8F0', 'stroke-width': 2.5 }, inner);
  // Side handles
  E('path', { d: 'M-34,-2 Q-46,4 -34,14 M34,-2 Q46,4 34,14', fill: 'none', stroke: '#CBD5E1', 'stroke-width': 3.5, 'stroke-linecap': 'round' }, inner);
  // Label & archive papers
  E('rect', { x: -22, y: 12, width: 44, height: 34, rx: 4, fill: '#FEF3C7', stroke: '#F59E0B', 'stroke-width': 2 }, inner);
  E('line', { x1: -14, y1: 22, x2: 14, y2: 22, stroke: '#92400E', 'stroke-width': 2.5 }, inner);
  E('line', { x1: -14, y1: 30, x2: 14, y2: 30, stroke: '#92400E', 'stroke-width': 2.5 }, inner);
  E('line', { x1: -14, y1: 38, x2: 6, y2: 38, stroke: '#92400E', 'stroke-width': 2.5 }, inner);
  return g;
}

function ep3Scales(parent, s) {
  const g = G(parent), inner = G(g);
  tr(inner, 0, 0, s || 1);
  // Central pillar & base
  E('rect', { x: -42, y: 60, width: 84, height: 12, rx: 5, fill: '#F5B731', stroke: '#92400E', 'stroke-width': 2 }, inner);
  E('rect', { x: -6, y: -38, width: 12, height: 100, rx: 4, fill: '#F5B731', stroke: '#92400E', 'stroke-width': 2 }, inner);
  const beam = G(inner); tr(beam, 0, -34);
  E('line', { x1: -96, y1: 0, x2: 96, y2: 0, stroke: '#FFE45C', 'stroke-width': 6, 'stroke-linecap': 'round' }, beam);
  E('circle', { cx: 0, cy: 0, r: 8, fill: '#FEF3C7', stroke: '#92400E', 'stroke-width': 2.5 }, beam);
  const panL = G(beam), panR = G(beam);
  tr(panL, -90, 0); tr(panR, 90, 0);
  [[panL, '#38BDF8', 'LAW'], [panR, '#56D69B', 'DUTY']].forEach(([pan, col, lbl]) => {
    E('line', { x1: 0, y1: 0, x2: -22, y2: 46, stroke: '#CBD5E1', 'stroke-width': 2 }, pan);
    E('line', { x1: 0, y1: 0, x2: 22, y2: 46, stroke: '#CBD5E1', 'stroke-width': 2 }, pan);
    E('path', { d: 'M-28,46 Q0,62 28,46 Z', fill: col, stroke: '#FFFFFF', 'stroke-width': 2 }, pan);
    T(pan, 0, -14, lbl, { size: 13.5, weight: 800, anchor: 'middle', fill: col });
  });
  g.tilt = deg => {
    tr(beam, 0, -34, 1, deg);
    tr(panL, -90, 0, 1, -deg);
    tr(panR, 90, 0, 1, -deg);
  };
  g.tilt(0);
  return g;
}

function ep3Boat(parent, s) {
  const g = G(parent), inner = G(g);
  tr(inner, 0, 0, s || 1);
  E('path', { d: 'M-48,4 L-36,24 L38,24 L54,2 Z', fill: '#92400E', stroke: '#FDE68A', 'stroke-width': 2.5 }, inner);
  E('rect', { x: -16, y: -16, width: 26, height: 20, rx: 3, fill: '#F8FAFC', stroke: '#94A3B8', 'stroke-width': 2 }, inner);
  E('line', { x1: 12, y1: 4, x2: 12, y2: -32, stroke: '#CBD5E1', 'stroke-width': 3 }, inner);
  E('path', { d: 'M12,-30 L34,-18 L12,-8 Z', fill: '#38BDF8', stroke: '#FFFFFF', 'stroke-width': 1.5 }, inner);
  E('path', { d: 'M-56,28 Q-28,22 0,28 Q28,34 56,28', fill: 'none', stroke: '#38BDF8', 'stroke-width': 3, opacity: 0.75 }, inner);
  return g;
}
