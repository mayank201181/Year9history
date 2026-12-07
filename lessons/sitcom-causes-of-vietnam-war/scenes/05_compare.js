/* Scene 5: Comparing wars: WWI vs Vietnam.
   Sarajevo (28 Jun 1914) vs Gulf of Tonkin (2-4 Aug 1964) discovery ->
   SHOWPIECE Part 1: I-T-F-S Comparative Matrix (Ideology & Territory) ->
   SHOWPIECE Part 2: I-T-F-S Comparative Matrix (Flashpoint & Speed: 37 days vs 20 years bar race!) ->
   Worked Example: Similarity & Difference (Sarajevo vs Tonkin) ->
   Top-band Comparative Essay Blueprint (by theme, NOT half-and-half) ->
   Think Deeper Scale: Cold War Ideology vs Local South Vietnamese Failures -> Meera's synthesis wrap. */
scene('compare', S => {
  const { at, end, mid } = S;
  const d = hst9Director(S);

  d.add('room', hst9Room(d.bg));
  d.add('stage', hst9StageBg(d.bg));
  d.who('meera'); d.who('mr_hall'); d.who('ledger'); d.who('lens9'); d.who('seal');

  /* 1. Discovery Puzzle: Two Summer Flashpoints 50 Years Apart ('puzzle') */
  const puzP = ep2Panel(d.fg, 710, 440, 'DISCOVERY: TWO SUMMER FLASHPOINTS, 50 YEARS APART', HST9.gold);
  ep2Box(puzP, -314, -132, 300, 152, '28 JUNE 1914 · SARAJEVO', 'Royal heir Archduke Franz\nFerdinand murdered in broad\ndaylight before hundreds\nof witnesses!', { fill: 'rgba(239,68,68,0.16)', stroke: HST9.bad, tCol: '#FCA5A5', sCol: '#FFFFFF', tSize: 16.5, sSize: 13.5 });
  ep2Box(puzP, 14, -132, 300, 152, '2–4 AUG 1964 · TONKIN', 'ZERO American sailors killed!\nAnd the 4 August second\nattack almost certainly\nNEVER happened!', { fill: 'rgba(56,189,248,0.16)', stroke: HST9.sky, tCol: '#38BDF8', sCol: '#FFFFFF', tSize: 16.5, sSize: 13.5 });
  const puzAns = ep2Box(puzP, -314, 44, 628, 140, 'WHY DID BOTH TRIGGER MASSIVE WARS?', 'A flashpoint does NOT need to be huge on its own —\nit only needs to give leaders ALREADY PRIMED by ideology, territory & fear\nthe political excuse to escalate!', { fill: 'rgba(245,183,49,0.16)', stroke: HST9.gold, tCol: '#FFE45C', sCol: '#FFFFFF', tSize: 18, sSize: 14.5 });

  /* 2. SHOWPIECE Part 1: I-T-F-S Matrix — Ideology & Territory ('matrix1') */
  const m1P = ep2Panel(d.fg, 710, 444, 'COMPARING WARS (I–T–F–S): IDEOLOGY & TERRITORY', HST9.sky);
  // Column headers
  ep2Box(m1P, -318, -140, 120, 40, 'LENS', null, { fill: 'rgba(255,255,255,0.08)', stroke: '#64748B', tCol: '#FFE45C', tSize: 15 });
  ep2Box(m1P, -188, -140, 248, 40, 'WWI (1914)', null, { fill: 'rgba(239,68,68,0.22)', stroke: HST9.bad, tCol: '#FCA5A5', tSize: 15.5 });
  ep2Box(m1P, 70, -140, 248, 40, 'VIETNAM (1954–65)', null, { fill: 'rgba(56,189,248,0.22)', stroke: HST9.sky, tCol: '#38BDF8', tSize: 15.5 });

  // Row 1: Ideology
  const rowI = G(m1P);
  ep2Box(rowI, -318, -86, 120, 122, 'I\nIDEOLOGY', null, { fill: 'rgba(167,139,250,0.18)', stroke: HST9.violet, tCol: '#FFE45C', tSize: 15.5 });
  ep2Box(rowI, -188, -86, 248, 122, 'Imperialism & Honour', 'Weltpolitik, aggressive &\nSlavic nationalism,\nGreat Power prestige', { stroke: HST9.bad, tCol: '#FCA5A5', sCol: '#FFFFFF', tSize: 15.5, sSize: 13 });
  ep2Box(rowI, 70, -86, 248, 122, 'Cold War Systems', 'Capitalist Containment &\nDomino Theory vs\nanti-colonial Communism', { stroke: HST9.sky, tCol: '#38BDF8', sCol: '#FFFFFF', tSize: 15.5, sSize: 13 });

  // Row 2: Territory
  const rowT = G(m1P);
  ep2Box(rowT, -318, 52, 120, 132, 'T\nTERRITORY', null, { fill: 'rgba(245,183,49,0.18)', stroke: HST9.gold, tCol: '#FFE45C', tSize: 15 });
  ep2Box(rowT, -188, 52, 248, 132, 'Empires Fighting FOR', 'Alsace-Lorraine, Bosnia,\nMorocco, neutral Belgium\n(rival empire dominance)', { stroke: HST9.bad, tCol: '#FCA5A5', sCol: '#FFFFFF', tSize: 15.5, sSize: 13 });
  ep2Box(rowT, 70, 52, 248, 132, 'Colony Fighting AGAINST', 'Decolonisation of Indochina,\n17th parallel & SE Asian\n“dominoes” to Singapore!', { stroke: HST9.sky, tCol: '#38BDF8', sCol: '#FFFFFF', tSize: 15, sSize: 13 });

  /* 3. SHOWPIECE Part 2: I-T-F-S Matrix — Flashpoint & Speed ('matrix2') */
  const m2P = ep2Panel(d.fg, 710, 444, 'COMPARING WARS (I–T–F–S): FLASHPOINT & SPEED', HST9.gold);
  // Row 3: Flashpoint
  ep2Box(m2P, -318, -138, 120, 124, 'F\nFLASHPOINT', null, { fill: 'rgba(239,68,68,0.18)', stroke: HST9.bad, tCol: '#FFE45C', tSize: 14 });
  ep2Box(m2P, -188, -138, 248, 124, 'Sarajevo (28 Jun 1914)', '+ Germany’s 5 July\n“Blank Cheque”\n(undeniable murder)', { stroke: HST9.bad, tCol: '#FCA5A5', sCol: '#FFFFFF', tSize: 15.5, sSize: 13.5 });
  ep2Box(m2P, 70, -138, 248, 124, 'Tonkin (Aug 1964)', '+ Congress’s 7 August\nResolution “Blank Cheque”\n(2nd attack disputed!)', { stroke: HST9.sky, tCol: '#38BDF8', sCol: '#FFFFFF', tSize: 15.5, sSize: 13.5 });

  // Row 4: Speed bar comparison (37 days vs 20 years!)
  E('rect', { x: -318, y: 8, width: 636, height: 178, rx: 14, fill: 'rgba(15,23,42,0.92)', stroke: HST9.gold, 'stroke-width': 2.5 }, m2P);
  T(m2P, 0, 38, 'S · BIGGEST STRUCTURAL CONTRAST: SPEED OF ESCALATION!', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Bar 1: WWI 37 days
  T(m2P, -296, 82, 'WWI (1914):', { size: 15.5, weight: 800, fill: '#FCA5A5' });
  const barWWI = E('rect', { x: -168, y: 62, width: 0, height: 28, rx: 8, fill: '#EF4444' }, m2P);
  const lblWWI = T(m2P, -56, 82, '37 DAYS! (Rigid alliances & rail timetables)', { size: 14.5, weight: 800, fill: '#FFFFFF', font: FB });
  // Bar 2: Vietnam 20 years
  T(m2P, -296, 134, 'VIETNAM:', { size: 15.5, weight: 800, fill: '#38BDF8' });
  const barVN = E('rect', { x: -168, y: 114, width: 0, height: 28, rx: 8, fill: '#38BDF8' }, m2P);
  const lblVN = T(m2P, -158, 134, '20 YEARS OF CREEPING ESCALATION (1945–65)!', { size: 14, weight: 800, fill: '#0F172A', font: FB });
  T(m2P, 0, 170, 'WWI snapped shut in 5 weeks; Vietnam escalated step by step over two decades!', { size: 14, weight: 700, anchor: 'middle', fill: '#56D69B', font: FB });

  /* 4. Worked Example: Sarajevo vs Gulf of Tonkin ('worked') */
  const wrkP = hst9Compare(d.fg,
    { title: 'ONE MAJOR SIMILARITY', col: HST9.good,
      body: '• Both acted as **pretexts** for leaders already primed to escalate\n• Both unlocked a **“blank cheque”**: Germany’s **5 July** pledge vs Congress’s **7 Aug** Tonkin Resolution!' },
    { title: 'ONE MAJOR DIFFERENCE', col: HST9.gold,
      body: '• **Sarajevo**: undeniable double murder snapping alliances shut in **37 days**\n• **Tonkin**: disputed 2nd attack capping **20 years** of gradual US build-up!' },
    { w: 720 });

  /* 5. Top-Band Comparative Essay Blueprint ('essay') */
  const essP = ep2Panel(d.fg, 710, 440, 'HOW TO WRITE A TOP-BAND COMPARISON ESSAY', HST9.good);
  ep2Box(essP, -314, -134, 300, 140, '✗  AVOID HALF-AND-HALF!', 'Writing 2 paragraphs on WWI\nthen 2 separate paragraphs\non Vietnam = NO direct\ncomparison marks!', { fill: 'rgba(239,68,68,0.16)', stroke: HST9.bad, tCol: '#FCA5A5', sCol: '#FFFFFF', tSize: 16.5, sSize: 13.5 });
  ep2Box(essP, 14, -134, 300, 140, '✓  ORGANISE BY THEME!', 'Paragraph 1: Ideology\nParagraph 2: Territory\nParagraph 3: Flashpoint\nParagraph 4: Speed (37d vs 20y)!', { fill: 'rgba(86,214,155,0.16)', stroke: HST9.good, tCol: '#56D69B', sCol: '#FFFFFF', tSize: 16.5, sSize: 13.5 });
  ep2Box(essP, -314, 32, 628, 150, 'USE DIRECT COMPARISON SIGNPOSTS THROUGHOUT:', '•  “Similarly, both 1914 and 1964 relied on a blank cheque…”\n•  “Whereas in 1914 rigid rail timetables triggered war in 37 days…”\n•  “A crucial contrast lies in anti-colonialism versus imperial rivalry…”', { fill: 'rgba(245,183,49,0.14)', stroke: HST9.gold, tCol: '#FFE45C', sCol: '#FFFFFF', tSize: 17, sSize: 14.5 });

  /* 6. Think Deeper: Ideology vs Local Failures Scale ('weigh') */
  const wghP = ep2Panel(d.fg, 710, 444, 'THINK DEEPER: IDEOLOGY VS LOCAL FAILURES', HST9.violet);
  ep2Box(wghP, -316, -134, 298, 120, 'COLD WAR IDEOLOGY', 'Containment & Domino Theory\nPULLED Washington into\nIndochina & South Vietnam!', { fill: 'rgba(56,189,248,0.16)', stroke: HST9.sky, tCol: '#38BDF8', sCol: '#FFFFFF', tSize: 16.5, sSize: 13.5 });
  ep2Box(wghP, 18, -134, 298, 120, 'LOCAL SOUTH VIETNAM', 'Diem’s unpopularity (E–C–S–B)\n& Viet Cong strength FORCED\ndeeper US escalation!', { fill: 'rgba(245,183,49,0.16)', stroke: HST9.gold, tCol: '#FFE45C', sCol: '#FFFFFF', tSize: 16.5, sSize: 13.5 });
  const scale = ep2Scale(wghP, 'IDEOLOGY', 'LOCAL'); tr(scale, 0, 12);
  ep2Box(wghP, -316, 100, 632, 88, 'TOP-LEVEL JUDGEMENT: THEY INTERLOCKED!', 'Ideology made Washington refuse to lose —\nlocal failures made winning impossible without troops!', { fill: 'rgba(167,139,250,0.18)', stroke: HST9.violet, tCol: '#56D69B', sCol: '#FFFFFF', tSize: 16.5, sSize: 13.5 });

  /* 7. Meera's Synthesis Wrap ('meerawrap') */
  const wrapC = hst9Card(d.fg,
    '**MEERA’S BIG-PICTURE SYNTHESIS — LOCKED IN!**\n•  **I–T–F–S**: **Ideology**, **Territory**, **Flashpoint**, **Speed**\n•  **WWI (1914)**: sudden **37-day** alliance chain reaction\n•  **Vietnam (1945–65)**: **20 years** of Cold War Domino Theory meeting local nationalism!',
    { w: 704, size: 21.5, stroke: HST9.good, tab: 'COMPARISON MASTERED', tabCol: '#15803D', boldFill: '#FFE45C' });

  /* Shots */
  d.shot(0, { set: 'room', cast: { mr_hall: { x: 195, y: 475, s: 0.94, mood: 'happy' } } })
    .shot(at('matrix1') - 0.05, { set: 'stage', cast: { seal: { x: 195, y: 460, s: 0.95, mood: 'happy' } } })
    .shot(at('matrix2') - 0.05, { set: 'stage', cast: { ledger: { x: 195, y: 460, s: 0.95, mood: 'shock' } } })
    .shot(at('worked') - 0.05, { set: 'stage', cast: { lens9: { x: 195, y: 460, s: 0.95, mood: 'happy' } } })
    .shot(at('essay') - 0.05, { set: 'room', cast: { mr_hall: { x: 195, y: 475, s: 0.94, mood: 'happy' } } })
    .shot(at('weigh') - 0.05, { set: 'stage', cast: { seal: { x: 195, y: 460, s: 0.95, mood: 'neutral' } } })
    .shot(at('meerawrap') - 0.05, { set: 'room', cast: { meera: { x: 195, y: 475, s: 0.94, mood: 'happy' } } });

  d.pop(puzP, at('puzzle') + 0.05, end('puzzle') + 0.2, 775, 385);
  d.pop(m1P, at('matrix1') + 0.05, end('matrix1') + 0.2, 775, 385);
  d.pop(m2P, at('matrix2') + 0.05, end('matrix2') + 0.2, 775, 385);
  d.pop(wrkP, at('worked') + 0.05, end('worked') + 0.2, 775, 385);
  d.pop(essP, at('essay') + 0.05, end('essay') + 0.2, 775, 385);
  d.pop(wghP, at('weigh') + 0.05, end('weigh') + 0.2, 775, 385);
  d.pop(wrapC, at('meerawrap') + 0.05, Infinity, 775, 380);

  return t => {
    d.upd(t);
    op(puzAns, P(t, mid('puzzle', 0.56), 0.28, pop));
    op(rowI, P(t, mid('matrix1', 0.12), 0.26, pop));
    op(rowT, P(t, mid('matrix1', 0.52), 0.26, pop));
    const p1 = P(t, mid('matrix2', 0.34), 0.38, easeOut);
    const p2 = P(t, mid('matrix2', 0.44), 0.45, easeOut);
    attr(barWWI, 'width', 96 * p1);
    op(lblWWI, P(t, mid('matrix2', 0.42), 0.22, pop));
    attr(barVN, 'width', 462 * p2);
    op(lblVN, P(t, mid('matrix2', 0.56), 0.22, pop));
    scale.tilt(Math.sin(t * 2.1) * 7);
  };
});
