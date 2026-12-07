/* Shared episode art primitives for FOOTNOTE FILES Episode 7 (modern-protest-movements).
   Every top-level name starts with `ep7` so nothing collides with engine/lib.js, kit.js, sitcom.js, or hst9.js. */

function ep7Panel(parent, w, h, title, stroke) {
  const g = G(parent);
  E('rect', { x: -w / 2, y: -h / 2, width: w, height: h, rx: 22, fill: 'rgba(20,16,34,0.96)', stroke: stroke || HST9.accent, 'stroke-width': 4 }, g);
  if (title) {
    T(g, 0, -h / 2 + 40, title, { size: 21.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    E('line', { x1: -w / 2 + 28, y1: -h / 2 + 56, x2: w / 2 - 28, y2: -h / 2 + 56, stroke: 'rgba(255,255,255,0.16)', 'stroke-width': 2 }, g);
  }
  g.w = w; g.h = h;
  return g;
}

function ep7Box(parent, x, y, w, h, title, sub, o) {
  o = o || {};
  const g = G(parent);
  E('rect', {
    x, y, width: w, height: h, rx: o.rx || 12,
    fill: o.fill || 'rgba(30,41,59,0.92)',
    stroke: o.stroke || HST9.gold,
    'stroke-width': o.sw || 2.5,
    'stroke-dasharray': o.dash,
  }, g);
  const leftAlign = o.align === 'left';
  const tx = leftAlign ? x + 16 : x + w / 2;
  const anchor = leftAlign ? 'start' : 'middle';
  const tSize = o.tSize || 17;
  const sSize = o.sSize || 14;
  if (sub) {
    const tLines = String(title).split('\n');
    const sLines = String(sub).split('\n');
    const tLh = tSize * 1.18;
    const sLh = sSize * 1.26;
    const totalH = tLines.length * tLh + 6 + sLines.length * sLh;
    const startY = y + Math.max(8, (h - totalH) / 2);
    tLines.forEach((ln, i) => {
      T(g, tx, startY + tSize * 0.85 + i * tLh, ln, { size: tSize, weight: 800, anchor, fill: o.tCol || '#FFFFFF' });
    });
    sLines.forEach((ln, i) => {
      T(g, tx, startY + tLines.length * tLh + 6 + sSize * 0.82 + i * sLh, ln, { size: sSize, weight: 700, anchor, fill: o.sCol || '#CBD5E1', font: FB });
    });
  } else {
    const tLines = String(title).split('\n');
    const tLh = tSize * 1.22;
    const totalH = tLines.length * tLh;
    const startY = y + (h - totalH) / 2;
    tLines.forEach((ln, i) => {
      T(g, tx, startY + tSize * 0.85 + i * tLh, ln, { size: tSize, weight: 800, anchor, fill: o.tCol || '#FFFFFF' });
    });
  }
  return g;
}

/* 21st-century viral smartphone prop with live hashtag feed, signal waves & rising engagement bubbles. */
function ep7Phone(parent, s) {
  const g = G(parent), inner = G(g);
  tr(inner, 0, 0, s || 1);
  // Signal arcs above phone
  const arcs = [0, 1, 2].map(i => {
    const r = 24 + i * 16;
    return E('path', {
      d: `M${-r * 0.7},${-124 - i * 8} Q0,${-124 - r - i * 4} ${r * 0.7},${-124 - i * 8}`,
      fill: 'none', stroke: '#38BDF8', 'stroke-width': 3.5, 'stroke-linecap': 'round',
    }, inner);
  });
  // Phone casing
  E('rect', { x: -64, y: -116, width: 128, height: 224, rx: 20, fill: '#0F172A', stroke: '#CBD5E1', 'stroke-width': 4 }, inner);
  E('rect', { x: -54, y: -96, width: 108, height: 180, rx: 10, fill: '#1E293B', stroke: '#334155', 'stroke-width': 2 }, inner);
  // Notch & home bar
  E('rect', { x: -18, y: -108, width: 36, height: 6, rx: 3, fill: '#475569' }, inner);
  E('rect', { x: -20, y: 94, width: 40, height: 5, rx: 2.5, fill: '#64748B' }, inner);
  // Hashtag feed pills
  const tags = [
    { y: -74, col: '#22C55E', txt: '#FridaysForFuture' },
    { y: -32, col: '#F06A8A', txt: '#MeToo (2006/17)' },
    { y: 10, col: '#F5B731', txt: '#BLM · LIVE VIDEO' },
    { y: 52, col: '#38BDF8', txt: 'ENCRYPTED MAPS' },
  ];
  const pills = tags.map(tg => {
    const pg = G(inner);
    E('rect', { x: -49, y: tg.y, width: 98, height: 30, rx: 8, fill: 'rgba(15,23,42,0.9)', stroke: tg.col, 'stroke-width': 2 }, pg);
    T(pg, 0, tg.y + 19, tg.txt, { size: 8.5, weight: 800, anchor: 'middle', fill: tg.col });
    return pg;
  });
  // Rising viral share/like dots
  const dots = [0, 1, 2, 3].map(i => E('circle', { r: 6, fill: i % 2 ? '#F06A8A' : '#FFE45C', stroke: '#0F172A', 'stroke-width': 1.5 }, inner));
  g.upd = (t, prog) => {
    const p = prog === undefined ? 1 : clamp(prog);
    arcs.forEach((a, i) => op(a, clamp(Math.sin(t * 4 - i * 0.9) * 0.5 + 0.5) * p));
    pills.forEach((pg, i) => op(pg, clamp((p * 4.2) - i * 0.7)));
    dots.forEach((c, i) => {
      const ph = ((t * 0.65 + i * 0.25) % 1);
      attr(c, 'cx', (i % 2 ? 78 : -78) + Math.sin(t * 3 + i) * 7);
      attr(c, 'cy', 70 - ph * 165);
      op(c, Math.sin(ph * Math.PI) * 0.9 * p);
    });
  };
  g.upd(0, 1);
  return g;
}

/* Five Ingredients of Protest Success animated hub (G-M-E-O-T). g.light(n) illuminates 0..5 spokes. */
function ep7Radar(parent) {
  const g = G(parent);
  const nodes = [
    { x: 0, y: -120, col: '#56D69B', tag: '1. GOAL', sub: 'Clear & focused' },
    { x: 205, y: -42, col: '#38BDF8', tag: '2. MORAL', sub: 'Discipline + media' },
    { x: 165, y: 102, col: '#F5B731', tag: '3. ECONOMIC', sub: 'Boycotts & sanctions' },
    { x: -165, y: 102, col: '#A78BFA', tag: '4. ORGANISE', sub: 'Leaders + grassroots' },
    { x: -205, y: -42, col: '#F06A8A', tag: '5. TIMING', sub: 'WWII, Cold War, 1989' },
  ];
  const spokes = nodes.map(n => E('line', { x1: 0, y1: 6, x2: n.x, y2: n.y, stroke: n.col, 'stroke-width': 3.5, 'stroke-dasharray': '6 5' }, g));
  // Central hub
  E('rect', { x: -88, y: -32, width: 176, height: 76, rx: 16, fill: 'rgba(245,183,49,0.20)', stroke: HST9.gold, 'stroke-width': 3.5 }, g);
  T(g, 0, 1, 'LASTING', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(g, 0, 24, 'REFORM', { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  const boxes = nodes.map(n => ep7Box(g, n.x - 94, n.y - 34, 188, 68, n.tag, n.sub, {
    fill: 'rgba(15,23,42,0.95)', stroke: n.col, tCol: n.col, sCol: '#F8FAFC', tSize: 15.5, sSize: 12.5,
  }));
  g.light = count => {
    nodes.forEach((_, i) => {
      const v = clamp(count - i);
      op(spokes[i], 0.18 + 0.82 * v);
      op(boxes[i], 0.22 + 0.78 * v);
    });
  };
  g.light(5);
  return g;
}

/* Animated Historian's NOP Magnifying Lens. g.scan(x, y, deg) moves it over a document. */
function ep7Magnifier(parent, s) {
  const g = G(parent), inner = G(g);
  tr(inner, 0, 0, s || 1);
  // Handle
  E('line', { x1: 30, y1: 30, x2: 72, y2: 72, stroke: '#92400E', 'stroke-width': 13, 'stroke-linecap': 'round' }, inner);
  E('line', { x1: 30, y1: 30, x2: 72, y2: 72, stroke: '#F5B731', 'stroke-width': 4, 'stroke-linecap': 'round' }, inner);
  // Rim & glass
  E('circle', { cx: 0, cy: 0, r: 42, fill: 'rgba(56,189,248,0.18)', stroke: '#FFE45C', 'stroke-width': 7 }, inner);
  E('circle', { cx: 0, cy: 0, r: 35, fill: 'none', stroke: '#38BDF8', 'stroke-width': 2.5, 'stroke-dasharray': '6 5' }, inner);
  E('path', { d: 'M-22,-18 Q-8,-28 8,-22', fill: 'none', stroke: '#FFFFFF', 'stroke-width': 3.5, 'stroke-linecap': 'round', opacity: 0.75 }, inner);
  T(inner, 0, 7, 'NOP', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  g.scan = (x, y, deg) => tr(g, x, y, 1, deg || 0);
  return g;
}

/* Vintage April 1930 British Colonial Telegraph sheet for Viceroy Lord Irwin's verbatim quote. */
function ep7Telegram(parent, w, h) {
  w = w || 626; h = h || 240;
  const g = G(parent);
  E('rect', { x: -w / 2, y: -h / 2, width: w, height: h, rx: 14, fill: '#FEF3C7', stroke: '#B45309', 'stroke-width': 3.5 }, g);
  // Header strip
  E('rect', { x: -w / 2, y: -h / 2, width: w, height: 42, rx: 12, fill: '#92400E' }, g);
  E('rect', { x: -w / 2, y: -h / 2 + 28, width: w, height: 14, fill: '#92400E' }, g);
  T(g, -w / 2 + 18, -h / 2 + 27, 'CONFIDENTIAL TELEGRAM · VICEROY LORD IRWIN', { size: 14.5, weight: 800, fill: '#FEF3C7' });
  T(g, w / 2 - 18, -h / 2 + 27, 'DELHI → LONDON · APRIL 1930', { size: 13.5, weight: 800, anchor: 'end', fill: '#FDE68A' });
  // Highlight strips behind key phrases (initially hidden; lit via g.hl(i, p))
  const hl0 = E('rect', { x: 74, y: -56, width: 148, height: 28, rx: 6, fill: 'rgba(34,197,94,0.34)', stroke: '#15803D', 'stroke-width': 2 }, g);
  const hl1 = E('rect', { x: -232, y: 16, width: 222, height: 28, rx: 6, fill: 'rgba(239,68,68,0.26)', stroke: '#B91C1C', 'stroke-width': 2 }, g);
  const hl2 = E('rect', { x: 52, y: 52, width: 90, height: 28, rx: 6, fill: 'rgba(245,158,11,0.40)', stroke: '#B45309', 'stroke-width': 2 }, g);
  // Verbatim quote lines
  const qLines = [
    '“Gandhi’s march to the sea attracts curious villagers,',
    'though our district officers expect excitement to subside',
    'once monsoon rains arrive. Arresting him prematurely',
    'would risk making him a martyr.”',
  ];
  qLines.forEach((ln, i) => {
    T(g, 0, -36 + i * 36, ln, { size: 18, weight: 700, anchor: 'middle', fill: '#1E293B', font: FB });
  });
  const hls = [hl0, hl1, hl2];
  g.hl = (idx, v) => { if (hls[idx]) op(hls[idx], clamp(v)); };
  hls.forEach(h_ => op(h_, 0));
  return g;
}

/* Two Historical Lenses Pyramid (Top-Down 'Great Man' vs Bottom-Up Grassroots). g.show(top, mid, bot) */
function ep7Pyramid(parent) {
  const g = G(parent);
  // Three pyramid layers (text strictly sized to fit inside slopes!)
  const topG = G(g), midG = G(g), botG = G(g);
  E('polygon', { points: '0,-136 -66,-44 66,-44', fill: 'rgba(56,189,248,0.26)', stroke: HST9.sky, 'stroke-width': 3 }, topG);
  T(topG, 0, -76, 'LEADERS', { size: 13, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(topG, 0, -56, 'Gandhi · MLK', { size: 10.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  E('polygon', { points: '-66,-44 -116,40 116,40 66,-44', fill: 'rgba(245,183,49,0.22)', stroke: HST9.gold, 'stroke-width': 3 }, midG);
  T(midG, 0, -4, 'ORGANISERS', { size: 14, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(midG, 0, 20, 'NAACP · SNCC · UDF', { size: 11.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });

  E('polygon', { points: '-116,40 -164,122 164,122 116,40', fill: 'rgba(86,214,155,0.24)', stroke: HST9.good, 'stroke-width': 3 }, botG);
  T(botG, 0, 76, 'GRASSROOTS PROTESTERS', { size: 14.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(botG, 0, 102, 'Salt-boilers · Carpoolers · Soweto', { size: 11.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  // Side callouts positioned cleanly outside pyramid edges (zero overlap!)
  const leftCall = G(g), rightCall = G(g);
  E('line', { x1: -140, y1: -86, x2: -46, y2: -86, stroke: HST9.sky, 'stroke-width': 2.5 }, leftCall);
  ep7Box(leftCall, -322, -128, 182, 84, 'TOP-DOWN LENS', '“Great Man” history:\nspeeches & talks', { fill: 'rgba(56,189,248,0.16)', stroke: HST9.sky, tCol: '#38BDF8', sCol: '#F8FAFC', tSize: 14.5, sSize: 12.5 });

  E('path', { d: 'M140,-18 L122,-18 L122,68 L140,68', fill: 'none', stroke: HST9.good, 'stroke-width': 2.5 }, rightCall);
  ep7Box(rightCall, 140, -60, 182, 84, 'BOTTOM-UP LENS', 'Grassroots history:\nmass everyday action', { fill: 'rgba(86,214,155,0.16)', stroke: HST9.good, tCol: '#56D69B', sCol: '#F8FAFC', tSize: 14.5, sSize: 12.5 });

  g.show = (pTop, pMid, pBot) => {
    op(topG, clamp(pTop)); op(leftCall, clamp(pTop));
    op(midG, clamp(pMid));
    op(botG, clamp(pBot)); op(rightCall, clamp(pBot));
  };
  g.show(1, 1, 1);
  return g;
}

/* Historian's balance scale. g.tilt(deg) tilts beam smoothly while keeping pans upright. */
function ep7Scale(parent, leftLbl, rightLbl, leftCol, rightCol) {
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
    T(pan, 0, -18, lbl, { size: 13.5, weight: 800, anchor: 'middle', fill: col });
  });
  g.tilt = deg => {
    tr(beam, 0, 12, 1, deg);
    tr(panL, -108, 0, 1, -deg);
    tr(panR, 108, 0, 1, -deg);
  };
  g.tilt(0);
  return g;
}
