/* Scene 5: The 4-lens Combined Humanities enquiry.
   Why Combined Humanities != 4 unrelated mini-essays ->
   SHOWPIECE: Animated 4-Lens Combined Humanities Enquiry Wheel (H-P-G-E -> "To what extent...") ->
   Evidence Classifier matching Singapore evidence to all 4 lenses ->
   Weak vs Strong Question Diagnosis (stamping CLOSED TRIVIA & TOO VAGUE) ->
   Worked Example: Upgrading Changi Airport (1981) & HDB (1960-2000) questions ->
   The 3-Check Rule checklist -> Contemporary Debates & Nuance -> Meera's wrap card. */
scene('enquiry', S => {
  const { at, end, mid } = S;
  const d = hst9Director(S);

  d.add('room', hst9Room(d.bg));
  d.add('stage', hst9StageBg(d.bg));
  d.who('meera'); d.who('mr_hall'); d.who('ledger'); d.who('lens9'); d.who('seal');

  /* 1. Intro: Why 4 Lenses Interlock ('intro') */
  const intP = ep8Panel(d.fg, 710, 444, 'WHAT IS A COMBINED HUMANITIES ENQUIRY?', HST9.gold);
  ep8Box(intP, -318, -138, 294, 186, 'MYTH: 4 MINI-ESSAYS ✗', 'Writing four unrelated\nmini-essays on separate\ntopics — or ONLY a pure\nHistory timeline!', { fill: 'rgba(239,68,68,0.16)', stroke: HST9.bad, tCol: '#FCA5A5', sCol: '#F8FAFC', tSize: 17, sSize: 14 });
  const intArr = arrow(intP, -16, -45, 22, -45, { color: HST9.good, width: 6, head: 13 });
  const intGood = ep8Box(intP, 26, -138, 292, 186, 'REALITY: 4-LENS SYNTHESIS ✓', 'Weaving History, Politics,\nGeography & Economics\naround ONE sharp, debatable\ncentral question!', { fill: 'rgba(86,214,155,0.16)', stroke: HST9.good, tCol: '#56D69B', sCol: '#F8FAFC', tSize: 16.5, sSize: 14 });
  ep8Box(intP, -318, 72, 636, 108, 'REAL-WORLD POLICY ANALYST THINKING', 'Challenges like Changi Terminal 5 or an ageing city cross ALL four subjects at once!', { fill: 'rgba(56,189,248,0.14)', stroke: HST9.sky, tCol: '#38BDF8', sCol: '#FFFFFF', tSize: 17.5, sSize: 14.5 });

  /* 2. SHOWPIECE: Animated 4-Lens Combined Humanities Enquiry Wheel ('wheel') */
  const whP = ep8Panel(d.fg, 710, 444, 'THE 4-LENS COMBINED HUMANITIES MODEL (H–P–G–E)', HST9.sky);
  const w1 = ep8Box(whP, -322, -138, 228, 134, 'HISTORY', '• Causation & turning points\n• Change & continuity\n• Primary sources (NOP)', { fill: 'rgba(56,189,248,0.16)', stroke: HST9.sky, tCol: '#38BDF8', sCol: '#F8FAFC', tSize: 17, sSize: 13 });
  const w2 = ep8Box(whP, 94, -138, 228, 134, 'POLITICS', '• Governance & laws\n• Multiracialism, NS, EIP\n• Stability vs civic voice', { fill: 'rgba(239,68,68,0.16)', stroke: HST9.bad, tCol: '#FCA5A5', sCol: '#F8FAFC', tSize: 17, sSize: 13 });
  const w3 = ep8Box(whP, -322, 46, 228, 134, 'GEOGRAPHY', '• Land scarcity & +25%\n• Four National Taps\n• Green Plan 2030', { fill: 'rgba(86,214,155,0.16)', stroke: HST9.good, tCol: '#56D69B', sCol: '#F8FAFC', tSize: 17, sSize: 13 });
  const w4 = ep8Box(whP, 94, 46, 228, 134, 'ECONOMICS', '• Scarcity & opportunity cost\n• EDB, MNCs, global trade\n• Living standards & CPF', { fill: 'rgba(245,183,49,0.16)', stroke: HST9.gold, tCol: '#FFE45C', sCol: '#F8FAFC', tSize: 17, sSize: 13 });

  const sp1 = arrow(whP, -92, -62, -52, -24, { color: HST9.sky, width: 4, head: 9 });
  const sp2 = arrow(whP, 92, -62, 52, -24, { color: HST9.bad, width: 4, head: 9 });
  const sp3 = arrow(whP, -92, 102, -52, 64, { color: HST9.good, width: 4, head: 9 });
  const sp4 = arrow(whP, 92, 102, 52, 64, { color: HST9.gold, width: 4, head: 9 });

  const hubG = G(whP); tr(hubG, 0, 20);
  const hubRing = E('circle', { r: 78, fill: 'none', stroke: HST9.gold, 'stroke-width': 3, 'stroke-dasharray': '10 6' }, hubG);
  E('circle', { r: 68, fill: '#1C1426', stroke: '#FFFFFF', 'stroke-width': 3 }, hubG);
  T(hubG, 0, -14, 'FOCUSED', { size: 15, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(hubG, 0, 8, 'ENQUIRY', { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(hubG, 0, 30, '“To what extent…”', { size: 12.5, weight: 700, anchor: 'middle', fill: '#56D69B', font: FB });

  /* 3. Evidence Classifier ('classify') */
  const clsP = hst9Steps(d.fg, 'SORTING SINGAPORE EVIDENCE BY HUMANITIES LENS', [
    ['HISTORY', '**1961 Bukit Ho Swee** & **NOP** sources'],
    ['POLITICS', '**1959/65**, **1967 NS** & **1989 EIP**'],
    ['GEOGRAPHY', '**+25% reclamation** & **Four Taps**'],
    ['ECONOMICS', '**EDB/MNCs**, **CPF** & **PSA** throughput'],
  ], { w: 724, stroke: HST9.gold });

  /* 4. Weak Question Diagnosis ('weak') */
  const wkP = ep8Panel(d.fg, 710, 444, 'DIAGNOSING WEAK ENQUIRY QUESTIONS', HST9.bad);
  const wk1 = ep8Box(wkP, -318, -134, 636, 130, '✗  CLOSED FACTUAL TRIVIA', '“When was HDB created?”  ·  “What is Changi Airport and when did it open?”\nAnswerable in two sentences (1960 / 1981) — ZERO debate or multi-lens analysis!', { fill: 'rgba(239,68,68,0.16)', stroke: HST9.bad, tCol: '#FCA5A5', sCol: '#FFFFFF', tSize: 17.5, sSize: 14 });
  const wk2 = ep8Box(wkP, -318, 12, 636, 124, '✗  TOO VAGUE & DESCRIPTIVE', '“Tell me everything about Singapore since 1965.”\nNo argument, no focus, no clear lens — turns into a giant textbook summary!', { fill: 'rgba(245,183,49,0.14)', stroke: HST9.gold, tCol: '#FFE45C', sCol: '#FFFFFF', tSize: 17.5, sSize: 14 });
  const trivStamp = hst9Stamp(wkP, 'NO DEBATE!', '#EF4444'); tr(trivStamp, 0, 174, 0.36);

  /* 5. Worked Example: Upgraded Strong Questions ('upgrade') */
  const upP = ep8Panel(d.fg, 710, 444, 'STRONG EVALUATIVE ENQUIRY QUESTIONS ✓', HST9.good);
  const uq1 = ep8Box(upP, -318, -134, 636, 146, 'WORKED EXAMPLE 1 · CHANGI AIRPORT (SINCE 1981)', '“To what extent has Changi Airport’s development since 1981 balanced\nSingapore’s economic growth with geographical land scarcity\nand environmental sustainability?”', { fill: 'rgba(86,214,155,0.16)', stroke: HST9.good, tCol: '#FFE45C', sCol: '#FFFFFF', tSize: 16, sSize: 15 });
  const uq2 = ep8Box(upP, -318, 32, 636, 146, 'WORKED EXAMPLE 2 · HDB PUBLIC HOUSING (1960–2000)', '“To what extent did HDB public housing policy achieve both\neconomic development and multiracial cohesion in Singapore\nbetween 1960 and 2000?”', { fill: 'rgba(56,189,248,0.16)', stroke: HST9.sky, tCol: '#38BDF8', sCol: '#FFFFFF', tSize: 16, sSize: 15 });

  /* 6. The 3-Check Rule ('threecheck') */
  const chkP = hst9Steps(d.fg, 'THE 3-CHECK RULE FOR YOUR ENQUIRY TITLE', [
    ['1. DEBATABLE', 'Uses **“To what extent…”** to evaluate'],
    ['2. FOCUSED', 'Clear **time period** & **specific theme**'],
    ['3. 3–4 LENSES', 'Weaves **History, Politics, Geo, Econ**'],
  ], { w: 724, stroke: HST9.good });

  /* 7. Contemporary Debates & Nuance ('nuance') */
  const nuaP = ep8Panel(d.fg, 710, 444, 'SHOWING NUANCE: CONTEMPORARY DEBATES OF CHANGE', HST9.violet);
  const nCards = [
    ep8Box(nuaP, -318, -134, 304, 134, 'SUSTAINABILITY', 'Singapore Green Plan 2030 &\n“City in Nature” vs land/carbon', { fill: 'rgba(86,214,155,0.14)', stroke: HST9.good, tCol: '#56D69B', tSize: 16.5, sSize: 14 }),
    ep8Box(nuaP, 14, -134, 304, 134, 'HERITAGE vs GROWTH', 'Preserving kampungs & history\nalongside rapid urban renewal', { fill: 'rgba(245,183,49,0.14)', stroke: HST9.gold, tCol: '#FFE45C', tSize: 16.5, sSize: 14 }),
    ep8Box(nuaP, -318, 24, 304, 146, 'DEMOGRAPHICS & COST', 'Ageing population, housing\naffordability & rising living costs', { fill: 'rgba(56,189,248,0.14)', stroke: HST9.sky, tCol: '#38BDF8', tSize: 16.5, sSize: 14 }),
    ep8Box(nuaP, 14, 24, 304, 146, 'GOVERNANCE & VOICE', 'Technocratic stability alongside\npress & civic-space debates', { fill: 'rgba(167,139,250,0.16)', stroke: HST9.violet, tCol: '#C4B5FD', tSize: 16.5, sSize: 14 }),
  ];

  /* 8. Meera's Wrap Card ('meerawrap') */
  const fixC = hst9Card(d.fg,
    '**MEERA’S TERM 3 ENQUIRY — READY!**\n•  Ditch closed trivia (**“When…?”**) and vague essays (**“All about…”**)\n•  Apply the **3-Check Rule**: **Debatable** + **Focused** + **3–4 Lenses (H–P–G–E)**\n•  Test primary sources with **NOP** and weigh achievements against **trade-offs**!',
    { w: 710, size: 21, stroke: HST9.good, tab: 'ENQUIRY UPGRADED', tabCol: '#15803D', boldFill: '#FFE45C' });

  /* Shots */
  d.shot(0, { set: 'room', cast: { mr_hall: { x: 195, y: 475, s: 0.94, mood: 'happy' } } })
    .shot(at('wheel') - 0.05, { set: 'stage', cast: { lens9: { x: 195, y: 460, s: 0.95, mood: 'happy' } } })
    .shot(at('classify') - 0.05, { set: 'stage', cast: { ledger: { x: 195, y: 460, s: 0.95, mood: 'happy' } } })
    .shot(at('weak') - 0.05, { set: 'stage', cast: { seal: { x: 195, y: 460, s: 0.95, mood: 'annoyed' } } })
    .shot(at('upgrade') - 0.05, { set: 'room', cast: { mr_hall: { x: 195, y: 475, s: 0.94, mood: 'happy' } } })
    .shot(at('threecheck') - 0.05, { set: 'stage', cast: { lens9: { x: 195, y: 460, s: 0.95, mood: 'smug' } } })
    .shot(at('nuance') - 0.05, { set: 'stage', cast: { seal: { x: 195, y: 460, s: 0.95, mood: 'neutral' } } })
    .shot(at('meerawrap') - 0.05, { set: 'room', cast: { meera: { x: 195, y: 475, s: 0.94, mood: 'happy' } } });

  d.pop(intP, at('intro') + 0.05, end('intro') + 0.2, 775, 385);
  d.pop(whP, at('wheel') + 0.05, end('wheel') + 0.2, 775, 385);
  d.pop(clsP, at('classify') + 0.05, end('classify') + 0.2, 775, 385);
  d.pop(wkP, at('weak') + 0.05, end('weak') + 0.2, 775, 385);
  d.pop(upP, at('upgrade') + 0.05, end('upgrade') + 0.2, 775, 385);
  d.pop(chkP, at('threecheck') + 0.05, end('threecheck') + 0.2, 775, 385);
  d.pop(nuaP, at('nuance') + 0.05, end('nuance') + 0.2, 775, 385);
  d.pop(fixC, at('meerawrap') + 0.05, Infinity, 775, 380);

  return t => {
    d.upd(t);
    intArr.set(P(t, mid('intro', 0.42), 0.35, easeOut));
    op(intGood, P(t, mid('intro', 0.52), 0.28, pop));
    // Wheel spokes & spinning center ring
    op(w1, P(t, mid('wheel', 0.08), 0.22, pop)); sp1.set(P(t, mid('wheel', 0.16), 0.25, easeOut));
    op(w2, P(t, mid('wheel', 0.28), 0.22, pop)); sp2.set(P(t, mid('wheel', 0.36), 0.25, easeOut));
    op(w3, P(t, mid('wheel', 0.48), 0.22, pop)); sp3.set(P(t, mid('wheel', 0.56), 0.25, easeOut));
    op(w4, P(t, mid('wheel', 0.68), 0.22, pop)); sp4.set(P(t, mid('wheel', 0.76), 0.25, easeOut));
    tr(hubRing, 0, 0, 1, (t * 18) % 360);
    clsP.step(P(t, mid('classify', 0.06), 0.18, linear) + P(t, mid('classify', 0.24), 0.18, linear) + P(t, mid('classify', 0.42), 0.18, linear) + P(t, mid('classify', 0.60), 0.18, linear));
    op(wk1, P(t, mid('weak', 0.10), 0.25, pop));
    op(wk2, P(t, mid('weak', 0.52), 0.25, pop));
    const stOn = t >= mid('weak', 0.34);
    op(trivStamp, stOn ? 1 : 0);
    if (stOn) trivStamp.set(P(t, mid('weak', 0.34), 0.3, linear));
    op(uq1, P(t, mid('upgrade', 0.14), 0.28, pop));
    op(uq2, P(t, mid('upgrade', 0.64), 0.28, pop));
    chkP.step(P(t, mid('threecheck', 0.08), 0.18, linear) + P(t, mid('threecheck', 0.30), 0.18, linear) + P(t, mid('threecheck', 0.52), 0.18, linear));
    nCards.forEach((c, i) => op(c, P(t, mid('nuance', 0.10 + i * 0.18), 0.24, pop)));
  };
});
