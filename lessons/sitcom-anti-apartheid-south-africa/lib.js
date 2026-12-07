/* Shared episode art primitives for FOOTNOTE FILES Episode 6 (anti-apartheid-south-africa).
   Every top-level name starts with `ep6` so nothing collides with engine/lib.js, kit.js, sitcom.js, or hst9.js. */

function ep6Panel(parent, w, h, title, stroke) {
  const g = G(parent);
  E('rect', { x: -w / 2, y: -h / 2, width: w, height: h, rx: 22, fill: 'rgba(20,16,34,0.96)', stroke: stroke || HST9.accent, 'stroke-width': 4 }, g);
  if (title) {
    T(g, 0, -h / 2 + 40, title, { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    E('line', { x1: -w / 2 + 28, y1: -h / 2 + 56, x2: w / 2 - 28, y2: -h / 2 + 56, stroke: 'rgba(255,255,255,0.16)', 'stroke-width': 2 }, g);
  }
  g.w = w; g.h = h;
  return g;
}

function ep6Box(parent, x, y, w, h, title, sub, o) {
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

/* South African Passbook (dompas, 1952 Pass Laws). g.open(p 0..1) unfolds cover and stamps entry. */
function ep6Dompas(parent, s) {
  const g = G(parent), inner = G(g);
  tr(inner, 0, 0, s || 1);
  // Open right page
  const page = G(inner);
  E('rect', { x: -4, y: -56, width: 82, height: 112, rx: 6, fill: '#FEF3C7', stroke: '#92400E', 'stroke-width': 2.5 }, page);
  E('rect', { x: 8, y: -42, width: 26, height: 30, rx: 3, fill: '#CBD5E1', stroke: '#475569', 'stroke-width': 1.5 }, page);
  E('circle', { cx: 21, cy: -31, r: 6, fill: '#475569' }, page);
  E('path', { d: 'M12,-14 Q21,-23 30,-14', fill: '#475569' }, page);
  for (let i = 0; i < 4; i++) {
    E('line', { x1: 8, y1: 2 + i * 11, x2: 68, y2: 2 + i * 11, stroke: '#94A3B8', 'stroke-width': 2 }, page);
  }
  const stamp = G(page); tr(stamp, 44, 18, 1, -10);
  E('rect', { x: -24, y: -11, width: 48, height: 22, rx: 4, fill: 'rgba(254,243,199,0.9)', stroke: '#DC2626', 'stroke-width': 2.5 }, stamp);
  T(stamp, 0, 4, 'PASS!', { size: 11, weight: 800, anchor: 'middle', fill: '#DC2626' });

  // Cover (left)
  const cover = G(inner);
  E('rect', { x: -78, y: -58, width: 80, height: 116, rx: 8, fill: '#78350F', stroke: '#F5B731', 'stroke-width': 3 }, cover);
  E('rect', { x: -66, y: -44, width: 56, height: 24, rx: 4, fill: 'rgba(245,183,49,0.2)', stroke: '#F5B731', 'stroke-width': 1.5 }, cover);
  T(cover, -38, -28, 'DOMPAS', { size: 11, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(cover, -38, 4, 'REFERENCE', { size: 9, weight: 800, anchor: 'middle', fill: '#FDE68A' });
  T(cover, -38, 17, 'BOOK · 16+', { size: 9, weight: 800, anchor: 'middle', fill: '#FDE68A' });

  g.open = p => {
    p = clamp(p);
    tr(page, lerp(-44, 0, easeOut(p)), 0);
    op(page, clamp(p * 1.8));
    op(stamp, P(p, 0.55, 0.35, pop));
  };
  g.open(1);
  return g;
}

/* 1955 Freedom Charter illuminated parchment scroll. g.unroll(p 0..1) unfurls horizontally. */
function ep6Charter(parent, s) {
  const g = G(parent), inner = G(g);
  tr(inner, 0, 0, s || 1);
  const body = G(inner);
  E('rect', { x: -278, y: -56, width: 556, height: 112, rx: 10, fill: '#FEF3C7', stroke: '#D97706', 'stroke-width': 3.5 }, body);
  E('rect', { x: -266, y: -46, width: 532, height: 92, rx: 6, fill: 'none', stroke: '#B45309', 'stroke-width': 1.5, 'stroke-dasharray': '5 4' }, body);
  T(body, 0, -22, 'THE FREEDOM CHARTER · KLIPTOWN, 26 JUNE 1955', { size: 13.5, weight: 800, anchor: 'middle', fill: '#92400E' });
  T(body, 0, 8, '“South Africa belongs to all who live in it,', { size: 19, weight: 800, anchor: 'middle', fill: '#1E293B' });
  T(body, 0, 34, 'black and white.”', { size: 19, weight: 800, anchor: 'middle', fill: '#B45309' });

  const rollL = E('rect', { x: -292, y: -64, width: 22, height: 128, rx: 11, fill: '#B45309', stroke: '#F5B731', 'stroke-width': 3 }, inner);
  const rollR = E('rect', { x: 270, y: -64, width: 22, height: 128, rx: 11, fill: '#B45309', stroke: '#F5B731', 'stroke-width': 3 }, inner);

  g.unroll = p => {
    p = clamp(p);
    const sx = Math.max(0.08, easeOut(p));
    tr(body, 0, 0, `${sx.toFixed(3)} 1`);
    attr(rollL, 'x', -292 * sx - 11 * (1 - sx));
    attr(rollR, 'x', 270 * sx - 11 * (1 - sx));
  };
  g.unroll(1);
  return g;
}

/* Power pylon icon for MK (Umkhonto we Sizwe) targeted infrastructure sabotage. g.upd(t, zap) pulses spark. */
function ep6Pylon(parent, s) {
  const g = G(parent), inner = G(g);
  tr(inner, 0, 0, s || 1);
  // Steel lattice tower
  E('path', { d: 'M-34,56 L-10,-52 L10,-52 L34,56 M-42,-28 L42,-28 M-36,0 L36,0 M-22,26 L22,26 M-18,-28 L18,0 M18,-28 L-18,0 M-24,0 L26,26 M24,0 L-26,26', fill: 'none', stroke: '#94A3B8', 'stroke-width': 3.2, 'stroke-linejoin': 'round' }, inner);
  // Power lines
  E('path', { d: 'M-82,-18 Q-62,-10 -42,-28 M42,-28 Q62,-10 82,-18', fill: 'none', stroke: '#64748B', 'stroke-width': 2.5 }, inner);
  const sp = spark(inner, 18, { color: '#FFE45C', seed: 5 });
  tr(sp, 0, 28);
  g.upd = (t, zap) => {
    op(sp, clamp(zap === undefined ? 1 : zap));
    sp.upd(t);
  };
  g.upd(0, 1);
  return g;
}

/* 1976 Soweto student protest placard. g.lift(p 0..1) raises placard cleanly. */
function ep6Placard(parent, text, s) {
  const g = G(parent), inner = G(g);
  tr(inner, 0, 0, s || 1);
  // Wooden pole
  E('rect', { x: -6, y: 12, width: 12, height: 64, rx: 4, fill: '#92400E', stroke: '#FDE68A', 'stroke-width': 2 }, inner);
  // Board
  E('rect', { x: -136, y: -56, width: 272, height: 74, rx: 8, fill: '#FEFCE8', stroke: '#1E293B', 'stroke-width': 3.5 }, inner);
  const lines = String(text || 'NO COMPULSORY\nAFRIKAANS!').split('\n');
  lines.forEach((ln, i) => {
    T(inner, 0, -24 + i * 28, ln, { size: 20, weight: 800, anchor: 'middle', fill: '#B91C1C' });
  });
  g.lift = p => {
    p = clamp(p);
    tr(inner, 0, lerp(36, 0, easeOut(p)), s || 1, lerp(-8, -2, easeOut(p)));
  };
  g.lift(1);
  return g;
}

/* 1980s Pincer squeeze diagram with feedback-loop arrow. g.squeeze(p 0..1, t) drives inward pressure. */
function ep6Pincer(parent) {
  const g = G(parent);
  const left = G(g), right = G(g), midBox = G(g);

  // Left: Internal Resistance
  ep6Box(left, -314, -108, 198, 178, 'INTERNAL UNREST', '• Soweto Youth (76)\n• UDF Boycotts (83)\n• COSATU Strikes\n• States of Emergency\n  on global TV!', { fill: 'rgba(56,189,248,0.16)', stroke: HST9.sky, tCol: '#38BDF8', sCol: '#F8FAFC', tSize: 15.5, sSize: 13 });
  // Right: Global Sanctions
  ep6Box(right, 116, -108, 198, 178, 'GLOBAL SANCTIONS', '• Olympics & Gleneagles\n• 1977 Arms Embargo\n• 1985 Bank Freeze\n• 1986 US Act\n• Disinvestment!', { fill: 'rgba(86,214,155,0.16)', stroke: HST9.good, tCol: '#56D69B', sCol: '#F8FAFC', tSize: 15.5, sSize: 13 });

  // Centre: Apartheid State Crisis
  ep6Box(midBox, -78, -82, 156, 128, 'APARTHEID\nSTATE CRISIS', 'Rand plunges!\nCash dries up!\nBusiness panic!', { fill: 'rgba(239,68,68,0.22)', stroke: HST9.bad, tCol: '#FCA5A5', sCol: '#FFFFFF', tSize: 16, sSize: 13 });

  const arrL = arrow(g, -112, -18, -82, -18, { color: HST9.sky, width: 5.5, head: 15 });
  const arrR = arrow(g, 112, -18, 82, -18, { color: HST9.good, width: 5.5, head: 15 });

  // Feedback loop bottom arc
  const fb = G(g);
  E('path', { d: 'M-215,78 Q0,132 215,78', fill: 'none', stroke: '#FFE45C', 'stroke-width': 3.5, 'stroke-dasharray': '8 6' }, fb);
  E('polygon', { points: '204,70 222,76 208,88', fill: '#FFE45C' }, fb);
  E('rect', { x: -306, y: 112, width: 612, height: 50, rx: 12, fill: 'rgba(245,183,49,0.16)', stroke: HST9.gold, 'stroke-width': 2.5 }, fb);
  T(fb, 0, 143, 'FEEDBACK LOOP: Township unrest scared foreign banks into the 1985 freeze!', { size: 13.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  g.squeeze = (p, t) => {
    p = clamp(p);
    const dX = lerp(24, 0, easeOut(p));
    tr(left, -dX, 0);
    tr(right, dX, 0);
    const wob = p > 0.7 ? Math.sin((t || 0) * 18) * 1.8 : 0;
    tr(midBox, wob, 0, lerp(1.06, 0.96, p));
    arrL.set(p);
    arrR.set(p);
    op(fb, P(p, 0.55, 0.4, easeOut));
  };
  g.squeeze(1, 0);
  return g;
}

/* 27 April 1994 Multiracial Election Ballot Box. g.drop(p 0..1) drops ballot cleanly into slot. */
function ep6Ballot(parent, s) {
  const g = G(parent), inner = G(g);
  tr(inner, 0, 0, s || 1);
  // Ballot paper sliding in
  const paper = G(inner);
  E('rect', { x: -26, y: -92, width: 52, height: 42, rx: 4, fill: '#FFFFFF', stroke: '#1E293B', 'stroke-width': 2.5 }, paper);
  T(paper, 0, -66, 'VOTE ✓', { size: 11, weight: 800, anchor: 'middle', fill: '#15803D' });

  // Box lid + slot
  E('rect', { x: -64, y: -22, width: 128, height: 84, rx: 10, fill: '#1E3A8A', stroke: '#F5B731', 'stroke-width': 3.5 }, inner);
  E('rect', { x: -72, y: -32, width: 144, height: 18, rx: 6, fill: '#334155', stroke: '#F5B731', 'stroke-width': 2.5 }, inner);
  E('rect', { x: -32, y: -27, width: 64, height: 7, rx: 3, fill: '#0F172A' }, inner);
  // South African flag accent stripe
  E('rect', { x: -46, y: 6, width: 92, height: 10, rx: 3, fill: '#22C55E' }, inner);
  E('rect', { x: -46, y: 20, width: 92, height: 10, rx: 3, fill: '#F5B731' }, inner);
  T(inner, 0, 50, '27 APRIL 1994', { size: 12, weight: 800, anchor: 'middle', fill: '#FFFFFF' });

  g.drop = p => {
    p = clamp(p);
    tr(paper, 0, lerp(0, 54, ease(p)));
    op(paper, p < 0.85 ? 1 : clamp(1 - (p - 0.85) / 0.15));
  };
  g.drop(0.45);
  return g;
}

/* Historical evaluation balance scale. g.tilt(deg) tilts beam smoothly while keeping pans upright. */
function ep6Scale(parent, leftLbl, rightLbl, leftCol, rightCol) {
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
    T(pan, 0, -14, lbl, { size: 13.5, weight: 800, anchor: 'middle', fill: col });
  });
  g.tilt = deg => {
    tr(beam, 0, 12, 1, deg);
    tr(panL, -108, 0, 1, -deg);
    tr(panR, 108, 0, 1, -deg);
  };
  g.tilt(0);
  return g;
}
