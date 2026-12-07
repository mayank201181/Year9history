/* Scene 0: Cold open (no card).
   Room H4 establishing shot with 4 Singapore Blunders alert ->
   Meera unveils her chaotic Term 3 Combined Humanities poster ->
   SHOWPIECE: Ledger flips 1959 Full Independence to 1959 Internal Self-Gov & 9 Aug 1965 Separation with red stamp ->
   Seal zeroes out oil/minerals & shifts HDB EIP from 1960 to 1989 ->
   Lens strikes out closed trivia & spins up the 4-lens H-P-G-E hub ->
   Mr Hall sets the 4-lens roadmap -> FOOTNOTE FILES Episode 8 title card with full cast. */
scene('cold', S => {
  const { at, end, mid } = S;
  const d = hst9Director(S);

  d.add('room', hst9Room(d.bg));
  d.add('title', hst9Title(d.bg, 'Episode 8: From Swamps to Skyline'), (t, g) => g.set(clamp((t - at('title')) / 1.3)));

  d.who('meera'); d.who('mr_hall'); d.who('ledger'); d.who('lens9'); d.who('seal');

  // 1. Establishing shot ('open')
  const cAlert = hst9Card(d.fg,
    '**ARCHIVE AUDIT — FOUR SINGAPORE MYTHS:**\n1.  Dating full independence to **1959** & inventing a **1965** war   ✗\n2.  Claiming Singapore got rich from **oil and minerals**   ✗\n3.  Dating **HDB ethnic quotas (EIP)** right away to **1960**   ✗\n4.  Submitting a **closed trivia** question instead of a 4-lens enquiry   ✗',
    { w: 710, size: 22, stroke: HST9.bad, tab: 'ROOM H4 · ARCHIVE ALERT', tabCol: '#DC2626', boldFill: '#FFE45C' });
  const loc = chip(d.fg, 'Room H4 · Year 9 History Archive Studio · Singapore', { size: 21, fill: 'rgba(28,20,38,0.94)', stroke: HST9.gold, sw: 3, color: '#FFFFFF' });

  // 2. Meera's chaotic Term 3 poster ('meera1')
  const meeraG = ep8Panel(d.fg, 696, 376, 'MEERA’S DRAFT TERM 3 SINGAPORE POSTER', HST9.gold);
  E('rect', { x: -318, y: -112, width: 636, height: 268, rx: 14, fill: 'rgba(146,64,14,0.20)', stroke: '#B45309', 'stroke-width': 2.5 }, meeraG);
  ep8Box(meeraG, -298, -94, 286, 108, '“INDEPENDENT IN 1959!” ✗', 'Then fought Malaysia in 1965?!', { fill: 'rgba(239,68,68,0.20)', stroke: HST9.bad, tCol: '#FCA5A5', sCol: '#FECACA', tSize: 17.5, sSize: 14 });
  ep8Box(meeraG, 12, -94, 286, 108, '“RICH FROM OIL!” ✗', 'Natural minerals everywhere?!', { fill: 'rgba(239,68,68,0.20)', stroke: HST9.bad, tCol: '#FCA5A5', sCol: '#FECACA', tSize: 17.5, sSize: 14 });
  ep8Box(meeraG, -298, 30, 286, 108, '“1960 HDB QUOTAS!” ✗', 'EIP started on day one?!', { fill: 'rgba(239,68,68,0.20)', stroke: HST9.bad, tCol: '#FCA5A5', sCol: '#FECACA', tSize: 17.5, sSize: 14 });
  ep8Box(meeraG, 12, 30, 286, 108, '“WHEN DID CHANGI OPEN?” ✗', 'One-word closed trivia title!', { fill: 'rgba(239,68,68,0.20)', stroke: HST9.bad, tCol: '#FCA5A5', sCol: '#FECACA', tSize: 16.5, sSize: 14 });
  E('line', { x1: -12, y1: -40, x2: 12, y2: 84, stroke: '#EF4444', 'stroke-width': 3, 'stroke-dasharray': '6 5' }, meeraG);
  E('line', { x1: -12, y1: 84, x2: 12, y2: -40, stroke: '#EF4444', 'stroke-width': 3, 'stroke-dasharray': '6 5' }, meeraG);

  // 3. SHOWPIECE: Ledger confessional ('ledger1') — 1959 Internal Self-Gov vs 9 Aug 1965 Independence
  const ledG = ep8Panel(d.fg, 696, 376, 'LEDGER’S TIMELINE EMERGENCY!', HST9.bad);
  E('rect', { x: -314, y: -108, width: 294, height: 112, rx: 14, fill: 'rgba(239,68,68,0.16)', stroke: HST9.bad, 'stroke-width': 2.5 }, ledG);
  T(ledG, -167, -64, '1959 = FULL FREEDOM?', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  const strike59 = strike(ledG, -288, -72, -46, '#FF6B6B');
  T(ledG, -167, -26, 'Internal self-gov (UK kept defence!)', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FECACA', font: FB });

  E('rect', { x: 20, y: -108, width: 294, height: 112, rx: 14, fill: 'rgba(86,214,155,0.16)', stroke: HST9.good, 'stroke-width': 2.5 }, ledG);
  T(ledG, 167, -64, '9 AUGUST 1965!', { size: 22, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(ledG, 167, -26, 'Sudden sovereign independence', { size: 15, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });

  E('rect', { x: -314, y: 20, width: 628, height: 138, rx: 14, fill: 'rgba(245,183,49,0.12)', stroke: HST9.gold, 'stroke-width': 2.5 }, ledG);
  ep8Box(ledG, -296, 36, 152, 74, '16 SEPT 1963', 'Merger with Malaysia', { fill: 'rgba(15,23,42,0.9)', stroke: HST9.sky, tCol: '#38BDF8', tSize: 16, sSize: 13 });
  const monthsArr = arrow(ledG, -134, 74, 134, 74, { color: HST9.gold, width: 6, head: 14 });
  T(ledG, 0, 56, '23 TURBULENT MONTHS', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(ledG, 0, 140, 'Political Separation Agreement — NOT a war of liberation!', { size: 15, weight: 800, anchor: 'middle', fill: '#F8FAFC', font: FB });
  ep8Box(ledG, 144, 36, 152, 74, '9 AUG 1965', 'Abrupt Separation', { fill: 'rgba(15,23,42,0.9)', stroke: HST9.bad, tCol: '#FCA5A5', tSize: 16, sSize: 13 });

  const dateStamp = hst9Stamp(d.fg, '1965 NOT 1959!', '#EF4444');

  // 4. Seal confessional ('seal1') — Zero Oil/Minerals + EIP 1989 (not 1960!)
  const sealG = ep8Panel(d.fg, 696, 376, 'SEAL’S RESOURCE & POLICY CHECK', HST9.violet);
  E('rect', { x: -316, y: -108, width: 298, height: 262, rx: 14, fill: 'rgba(239,68,68,0.12)', stroke: HST9.bad, 'stroke-width': 2.5 }, sealG);
  T(sealG, -167, -74, 'NATURAL RESOURCES', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  ep8Box(sealG, -294, -50, 254, 58, 'OIL RESERVES: ZERO!', 'No natural minerals either', { fill: 'rgba(15,23,42,0.9)', stroke: HST9.bad, tCol: '#FCA5A5', tSize: 16.5, sSize: 13.5 });
  ep8Box(sealG, -294, 24, 254, 68, 'REAL DRIVERS:', 'Location · EDB/MNCs · Skills', { fill: 'rgba(86,214,155,0.16)', stroke: HST9.good, tCol: '#56D69B', sCol: '#FFFFFF', tSize: 16, sSize: 14 });
  T(sealG, -167, 128, 'Zero oil — human capital won!', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

  E('rect', { x: 18, y: -108, width: 298, height: 262, rx: 14, fill: 'rgba(56,189,248,0.12)', stroke: HST9.sky, 'stroke-width': 2.5 }, sealG);
  T(sealG, 167, -74, 'HDB vs EIP TIMELINE', { size: 17.5, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  ep8Box(sealG, 40, -50, 254, 58, '1960: HDB FOUNDED', 'Cleared wooden squatter slums', { fill: 'rgba(15,23,42,0.9)', stroke: HST9.sky, tCol: '#38BDF8', tSize: 16, sSize: 13.5 });
  const eipArr = arrow(sealG, 167, 14, 167, 50, { color: HST9.gold, width: 5, head: 11 });
  T(sealG, 232, 37, '+29 yrs', { size: 14, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const eipBox = ep8Box(sealG, 40, 56, 254, 72, '1989: HDB EIP QUOTAS!', 'NOT 1960 — stopped enclaves!', { fill: 'rgba(245,183,49,0.18)', stroke: HST9.gold, tCol: '#FFE45C', sCol: '#FFFFFF', tSize: 16, sSize: 13.5 });

  // 5. Lens confessional ('lens1') — Closed trivia crossed out + 4-lens wheel
  const lensG = ep8Panel(d.fg, 696, 376, 'LENS: COMBINED HUMANITIES UPGRADE', HST9.sky);
  E('rect', { x: -316, y: -108, width: 282, height: 262, rx: 14, fill: 'rgba(239,68,68,0.12)', stroke: HST9.bad, 'stroke-width': 2.5 }, lensG);
  T(lensG, -175, -74, 'CLOSED TRIVIA ✗', { size: 18, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  ep8Box(lensG, -296, -48, 242, 74, '“When did Changi open?”', null, { fill: 'rgba(15,23,42,0.9)', stroke: HST9.bad, tCol: '#FFFFFF', tSize: 16 });
  const strikeTriv = strike(lensG, -280, -11, -70, '#FF6B6B');
  ep8Box(lensG, -296, 48, 242, 76, 'ANSWER: “1981.”', 'One word — ZERO debate!', { fill: 'rgba(239,68,68,0.20)', stroke: HST9.bad, tCol: '#FFE45C', sCol: '#FECACA', tSize: 17, sSize: 14 });

  E('rect', { x: -16, y: -108, width: 332, height: 262, rx: 14, fill: 'rgba(86,214,155,0.10)', stroke: HST9.good, 'stroke-width': 2.5 }, lensG);
  T(lensG, 150, -74, '4 LENSES · ONE ENQUIRY ✓', { size: 17.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const lCards = [
    ep8Box(lensG, 4, -48, 138, 56, 'HISTORY', 'Change & NOP', { stroke: HST9.sky, tCol: '#38BDF8', tSize: 15, sSize: 12.5 }),
    ep8Box(lensG, 158, -48, 138, 56, 'POLITICS', 'Laws & NS/EIP', { stroke: HST9.bad, tCol: '#FCA5A5', tSize: 15, sSize: 12.5 }),
    ep8Box(lensG, 4, 24, 138, 56, 'GEOGRAPHY', 'Land & Water', { stroke: HST9.good, tCol: '#56D69B', tSize: 14.5, sSize: 12.5 }),
    ep8Box(lensG, 158, 24, 138, 56, 'ECONOMICS', 'EDB & CPF', { stroke: HST9.gold, tCol: '#FFE45C', tSize: 14.5, sSize: 12.5 }),
  ];
  ep8Box(lensG, 24, 96, 252, 44, '“To what extent…”', null, { fill: 'rgba(245,183,49,0.20)', stroke: HST9.gold, tCol: '#FFE45C', tSize: 16.5 });

  // 6. Mr Hall roadmap ('hall1')
  const cHall = hst9Card(d.fg,
    '**REBUILDING MEERA’S SINGAPORE POSTER:**\n•  **History (1942–1965)**: Fall of Singapore → Rendel → 1959 → Merger → 1965\n•  **Economics & Geography**: EDB, Jurong, MNCs, PSA, Changi, +25% Land & 4 Taps\n•  **Housing & Politics**: Bukit Ho Swee, HDB/CPF (~80%) & **M–B–N–E** Cohesion\n•  **4-Lens Enquiry**: Upgrading trivia into a sharp **“To what extent…”** debate!',
    { w: 676, size: 20.5, stroke: HST9.good, tab: 'ROOM H4 MISSION', tabCol: '#0F766E', boldFill: '#56D69B' });

  /* Shots */
  d.shot(0, { set: 'room', cam: [1, 1.03, 660, 320] })
    .shot(at('meera1') - 0.05, { set: 'room', cast: { meera: { x: 200, y: 455, s: 0.94, mood: 'smug' } } })
    .shot(at('ledger1') - 0.05, { conf: 'ledger', cast: { ledger: { x: 245, y: 425, s: 0.98, mood: 'shock' } } })
    .shot(at('seal1') - 0.05, { conf: 'seal', cast: { seal: { x: 245, y: 425, s: 0.98, mood: 'annoyed' } } })
    .shot(at('lens1') - 0.05, { conf: 'lens9', cast: { lens9: { x: 245, y: 425, s: 0.98, mood: 'deadpan' } } })
    .shot(at('hall1') - 0.05, { set: 'room', cast: { mr_hall: { x: 195, y: 465, s: 0.92, mood: 'happy' }, meera: { x: 1068, y: 475, s: 0.74, mood: 'neutral' } } })
    .shot(at('title') - 0.05, { set: 'title', cast: {
      meera: { x: 200, y: 615, s: 0.44, mood: 'happy' },
      mr_hall: { x: 400, y: 615, s: 0.44, mood: 'happy' },
      ledger: { x: 600, y: 610, s: 0.44, mood: 'happy' },
      lens9: { x: 800, y: 610, s: 0.44, mood: 'happy' },
      seal: { x: 1000, y: 610, s: 0.44, mood: 'happy' } } });

  d.lower('meera', at('meera1') + 0.08, 2.7);
  d.lower('ledger', at('ledger1') + 0.08, 2.7);
  d.lower('seal', at('seal1') + 0.08, 2.7);
  d.lower('lens9', at('lens1') + 0.08, 2.7);
  d.lower('mr_hall', at('hall1') + 0.08, 2.7);
  d.shake(at('ledger1') + 0.08, 7);

  d.pop(cAlert, at('open') + 0.08, end('open') + 0.15, 650, 290);
  d.pop(loc, at('open') + 0.15, end('open') + 0.18, 650, 515);
  d.pop(meeraG, at('meera1') + 0.08, end('meera1') + 0.15, 765, 352);
  d.pop(ledG, at('ledger1') + 0.06, end('ledger1') + 0.15, 770, 352);
  d.pop(sealG, at('seal1') + 0.06, end('seal1') + 0.15, 770, 352);
  d.pop(lensG, at('lens1') + 0.06, end('lens1') + 0.15, 770, 352);
  d.pop(cHall, at('hall1') + 0.08, end('hall1') + 0.15, 635, 345);

  const blackout = E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: '#000000' }, d.hud);
  return t => {
    d.upd(t);
    op(blackout, 1 - P(t, 0, 0.4, linear));
    strike59.set(P(t, mid('ledger1', 0.10), 0.28, easeOut));
    monthsArr.set(P(t, mid('ledger1', 0.42), 0.50, easeOut));
    const stOn = t >= mid('ledger1', 0.56) && t < end('ledger1') + 0.15;
    op(dateStamp, stOn ? 1 : 0);
    if (stOn) { tr(dateStamp, 1020, 194, 0.34); dateStamp.set(P(t, mid('ledger1', 0.56), 0.32, linear)); }
    eipArr.set(P(t, mid('seal1', 0.35), 0.38, easeOut));
    op(eipBox, P(t, mid('seal1', 0.50), 0.25, pop));
    strikeTriv.set(P(t, mid('lens1', 0.14), 0.30, easeOut));
    lCards.forEach((c, i) => op(c, P(t, mid('lens1', 0.30 + i * 0.10), 0.22, pop)));
  };
});
