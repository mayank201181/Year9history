/* Scene 5: Weighing causes & the blame debate.
   SHOWPIECE Gunpowder Warehouse vs Match metaphor -> Interlocking 3-tier causation web ->
   Worked Example linking Alliances vs Militarism -> Historiography Side 1 (Versailles 231 & Fritz Fischer 1961) ->
   Historiography Side 2 (Christopher Clark The Sleepwalkers 2012) -> SHOWPIECE Historiography Spectrum & Scale ->
   PEEL + Link essay craft -> Meera's revelation card. */
scene('debate', S => {
  const { at, end, mid } = S;
  const d = hst9Director(S);

  d.add('room', hst9Room(d.bg));
  d.add('stage', hst9StageBg(d.bg));
  d.who('meera'); d.who('mr_hall'); d.who('ledger'); d.who('lens9'); d.who('seal');

  /* 1. SHOWPIECE: Gunpowder Warehouse vs Match ('metaphor') */
  const metP = ep1Panel(d.fg, 710, 444, 'THE GUNPOWDER WAREHOUSE & THE MATCH', HST9.gold);
  // Left: Warehouse of barrels (WHY)
  E('rect', { x: -318, y: -134, width: 392, height: 222, rx: 14, fill: 'rgba(120,53,15,0.22)', stroke: HST9.gold, 'stroke-width': 2.5 }, metP);
  T(metP, -122, -104, 'GUNPOWDER & LEAKING GAS = WHY!', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const b1 = ep1Barrel(metP, 'MAIN', '#FFE45C', 0.92); tr(b1, -242, -16);
  const b2 = ep1Barrel(metP, 'TERRITORY', '#38BDF8', 0.92); tr(b2, -122, -16);
  const b3 = ep1Barrel(metP, 'IDEOLOGY', '#FCA5A5', 0.92); tr(b3, -2, -16);
  T(metP, -122, 66, 'Long-term conditions (1871–1914) + 1905–13 crises', { size: 14.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });

  // Right: Struck Match (WHEN)
  E('rect', { x: 92, y: -134, width: 226, height: 222, rx: 14, fill: 'rgba(239,68,68,0.16)', stroke: HST9.bad, 'stroke-width': 2.5 }, metP);
  T(metP, 205, -104, 'MATCH = WHEN!', { size: 18, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  E('rect', { x: 199, y: -42, width: 12, height: 84, rx: 4, fill: '#D97706', stroke: '#FEF3C7', 'stroke-width': 1.5 }, metP);
  const mSpark = ep1Spark(metP, 22, '#FF6B35'); tr(mSpark, 205, -52);
  T(metP, 205, 68, 'Sarajevo (28 June 1914)', { size: 15, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  ep1Box(metP, -318, 106, 636, 78, 'BOTH MATTER — BUT DO DIFFERENT JOBS!', 'Match (flashpoint) = WHEN it blew up · Gunpowder (long-term) = WHY Europe exploded!', { fill: 'rgba(86,214,155,0.14)', stroke: HST9.good, tCol: '#56D69B', sCol: '#FFFFFF', tSize: 17.5, sSize: 14.5 });

  /* 2. Interlocking Causes ('interlock') */
  const intP = ep1Panel(d.fg, 710, 444, 'HOW 1914 CAUSES INTERLOCKED (NOT A GROCERY LIST!)', HST9.violet);
  const c1 = ep1Box(intP, -312, -130, 294, 90, 'N · NATIONALISM', 'Drove Gavrilo Princip & Slavs', { fill: 'rgba(167,139,250,0.18)', stroke: HST9.violet, tCol: '#DDD6FE', sCol: '#FFFFFF', tSize: 17, sSize: 14 });
  const c2 = ep1Box(intP, 18, -130, 294, 90, 'I · IMPERIALISM', 'Drove Vienna to crush Serbia', { fill: 'rgba(245,183,49,0.16)', stroke: HST9.gold, tCol: '#FFE45C', sCol: '#FFFFFF', tSize: 17, sSize: 14 });
  const c3 = ep1Box(intP, -312, -4, 294, 90, 'A · ALLIANCES', 'Pulled Russia & Germany in', { fill: 'rgba(56,189,248,0.16)', stroke: HST9.sky, tCol: '#38BDF8', sCol: '#FFFFFF', tSize: 17, sSize: 14 });
  const c4 = ep1Box(intP, 18, -4, 294, 90, 'M · MILITARISM', 'Schlieffen → Belgium → Britain!', { fill: 'rgba(239,68,68,0.18)', stroke: HST9.bad, tCol: '#FCA5A5', sCol: '#FFFFFF', tSize: 17, sSize: 14 });
  const arr12 = arrow(intP, -14, -85, 14, -85, { color: HST9.gold, width: 4.5, head: 10 });
  const arr23 = arrow(intP, 165, -36, -165, -8, { color: HST9.sky, width: 4, head: 10 });
  const arr34 = arrow(intP, -14, 42, 14, 42, { color: HST9.bad, width: 4.5, head: 10 });
  ep1Box(intP, -312, 108, 624, 76, 'EXAM RULE: ALWAYS LINK ONE CAUSE TO ANOTHER!', 'Never write four disconnected M, A, I, N paragraphs!', { fill: 'rgba(86,214,155,0.14)', stroke: HST9.good, tCol: '#56D69B', sCol: '#FFFFFF', tSize: 17.5, sSize: 15 });

  /* 3. Worked Example: Alliances vs Militarism ('linkex') */
  const lxP = hst9Steps(d.fg, 'WORKED EXAMPLE: LINKING ALLIANCES & MILITARISM', [
    ['CLAIM', 'Alliances built the **diplomatic wiring**, not automatic gunfire'],
    ['TEST', 'Both blocs existed in **1908** & **1911** without world war!'],
    ['LINK', '**Militarism** (rigid **Schlieffen Plan**) equated mobilisation with war'],
    ['VERDICT', 'Militarism was the **accelerator** making the alliance trap inescapable!'],
  ], { w: 720, stroke: HST9.gold });

  /* 4. Historiography Side 1: Fischer Thesis ('fischer') */
  const fisP = ep1Panel(d.fg, 710, 440, 'HISTORIOGRAPHY SIDE 1: GERMAN PRIMARY BLAME', HST9.bad);
  ep1Box(fisP, -314, -130, 628, 86, 'VERSAILLES ART. 231 (1919) & FRITZ FISCHER (1961)', 'Book: Germany’s Aims in the First World War', { fill: 'rgba(239,68,68,0.18)', stroke: HST9.bad, tCol: '#FFE45C', sCol: '#FECACA', tSize: 18, sSize: 15 });
  ep1Box(fisP, -314, -26, 628, 76, 'CORE ARGUMENT: DELIBERATE PREVENTIVE WAR', 'Germany pursued Weltpolitik dominance & struck before Russia finished rearming!', { fill: 'rgba(15,23,42,0.88)', stroke: HST9.gold, tCol: '#FCA5A5', sCol: '#FFFFFF', tSize: 17, sSize: 14.5 });
  const fEv1 = ep1Box(fisP, -314, 70, 198, 108, '1912 WAR COUNCIL', 'German military\nplanning talks', { fill: 'rgba(239,68,68,0.14)', stroke: HST9.bad, tCol: '#FFE45C', sCol: '#FFFFFF', tSize: 15.5, sSize: 14 });
  const fEv2 = ep1Box(fisP, -99, 70, 198, 108, '5 JULY CHEQUE', 'Urged Vienna to\nstrike Serbia', { fill: 'rgba(239,68,68,0.14)', stroke: HST9.bad, tCol: '#FFE45C', sCol: '#FFFFFF', tSize: 15.5, sSize: 14 });
  const fEv3 = ep1Box(fisP, 116, 70, 198, 108, 'BELGIUM INVADED', 'Schlieffen Plan\nagainst France', { fill: 'rgba(239,68,68,0.14)', stroke: HST9.bad, tCol: '#FFE45C', sCol: '#FFFFFF', tSize: 15.5, sSize: 14 });

  /* 5. Historiography Side 2: Clark's Sleepwalkers ('clark') */
  const clkP = ep1Panel(d.fg, 710, 440, 'HISTORIOGRAPHY SIDE 2: SHARED MISCALCULATION', HST9.good);
  ep1Box(clkP, -314, -130, 628, 86, 'CHRISTOPHER CLARK — THE SLEEPWALKERS (2012)', 'Also Sidney Fay & Margaret MacMillan: NO single cartoon villain!', { fill: 'rgba(86,214,155,0.16)', stroke: HST9.good, tCol: '#56D69B', sCol: '#FFFFFF', tSize: 18, sSize: 15 });
  ep1Box(clkP, -314, -26, 628, 76, 'CORE ARGUMENT: “WATCHFUL BUT UNSEEING”', 'All Great Powers gambled recklessly, trapped by fear & mobilisation timetables!', { fill: 'rgba(15,23,42,0.88)', stroke: HST9.sky, tCol: '#FFE45C', sCol: '#FFFFFF', tSize: 17.5, sSize: 14.5 });
  const cEv1 = ep1Box(clkP, -314, 70, 198, 108, 'SERBIA & AUSTRIA', 'Black Hand terror +\nharsh ultimatum', { fill: 'rgba(86,214,155,0.12)', stroke: HST9.good, tCol: '#56D69B', sCol: '#FFFFFF', tSize: 15.5, sSize: 14 });
  const cEv2 = ep1Box(clkP, -99, 70, 198, 108, 'RUSSIA (30 JUL)', 'First Great Power\nfull mobilisation', { fill: 'rgba(86,214,155,0.12)', stroke: HST9.good, tCol: '#56D69B', sCol: '#FFFFFF', tSize: 15.5, sSize: 14 });
  const cEv3 = ep1Box(clkP, 116, 70, 198, 108, 'FRANCE & BRITAIN', 'French backing +\nunclear UK signals', { fill: 'rgba(86,214,155,0.12)', stroke: HST9.good, tCol: '#56D69B', sCol: '#FFFFFF', tSize: 15.5, sSize: 14 });

  /* 6. SHOWPIECE: Time Horizons + Historiography Spectrum ('spectrum') */
  const spP = ep1Panel(d.fg, 710, 444, 'THREE TIME HORIZONS & THE BLAME SPECTRUM', HST9.sky);
  // Left: 3 time tiers
  E('rect', { x: -322, y: -134, width: 326, height: 320, rx: 14, fill: 'rgba(15,23,42,0.85)', stroke: HST9.sky, 'stroke-width': 2.5 }, spP);
  T(spP, -159, -104, 'THREE TIME HORIZONS', { size: 17, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  ep1Box(spP, -304, -84, 290, 72, 'Long-Term (1871–1914)', 'MAIN · Weltpolitik · Alsace', { fill: 'rgba(56,189,248,0.14)', stroke: HST9.sky, tCol: '#FFE45C', sCol: '#FFFFFF', tSize: 16, sSize: 13.5 });
  ep1Box(spP, -304, 10, 290, 72, 'Medium-Term (1905–13)', 'Morocco · Bosnia · Balkans', { fill: 'rgba(245,183,49,0.14)', stroke: HST9.gold, tCol: '#FFE45C', sCol: '#FFFFFF', tSize: 16, sSize: 13.5 });
  ep1Box(spP, -304, 104, 290, 72, 'Short-Term (Summer 1914)', 'Sarajevo + July Crisis → War', { fill: 'rgba(239,68,68,0.18)', stroke: HST9.bad, tCol: '#FCA5A5', sCol: '#FFFFFF', tSize: 16, sSize: 13.5 });

  // Right: Spectrum + Scale
  E('rect', { x: 20, y: -134, width: 302, height: 320, rx: 14, fill: 'rgba(167,139,250,0.12)', stroke: HST9.violet, 'stroke-width': 2.5 }, spP);
  T(spP, 171, -104, 'WEIGH BOTH SIDES!', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const spScale = ep1Scale(spP); tr(spScale, 171, -8);
  E('line', { x1: 52, y1: 112, x2: 290, y2: 112, stroke: HST9.sky, 'stroke-width': 5, 'stroke-linecap': 'round' }, spP);
  E('circle', { cx: 64, cy: 112, r: 9, fill: HST9.bad }, spP);
  E('circle', { cx: 278, cy: 112, r: 9, fill: HST9.good }, spP);
  T(spP, 76, 146, 'Fischer (1961)', { size: 14, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(spP, 266, 146, 'Clark (2012)', { size: 14, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(spP, 171, 174, 'Test counter-evidence honestly!', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  /* 7. PEEL + Link Essay Craft ('peel') */
  const plP = ep1Panel(d.fg, 710, 444, 'TOP-BAND ESSAY CRAFT: PEEL + LINK', HST9.good);
  const pRows = [
    ['P · POINT', 'Name the specific cause clearly'],
    ['E · EVIDENCE', 'Cite exact dates, treaties, leaders & numbers'],
    ['E · EXPLAIN', 'Show WHY it made war more likely'],
    ['L · LINK', 'Connect to another cause & weigh relative importance!'],
  ];
  const plBoxes = pRows.map(([k, v], i) => {
    const y = -138 + i * 58;
    const g = G(plP);
    E('rect', { x: -314, y, width: 628, height: 48, rx: 10, fill: 'rgba(86,214,155,0.12)', stroke: HST9.good, 'stroke-width': 2 }, g);
    T(g, -296, y + 30, k, { size: 17, weight: 800, fill: '#FFE45C' });
    T(g, -138, y + 30, v, { size: 16.5, weight: 700, fill: '#FFFFFF', font: FB });
    return g;
  });
  T(plP, 0, 120, 'POWER CONNECTIVES FOR WEIGHING CAUSES:', { size: 15.5, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  ep1Box(plP, -314, 134, 148, 44, 'Precondition', null, { stroke: HST9.sky, tCol: '#FFE45C', tSize: 14 });
  ep1Box(plP, -158, 134, 142, 44, 'Catalyst', null, { stroke: HST9.gold, tCol: '#FFE45C', tSize: 14 });
  ep1Box(plP, -8, 134, 148, 44, 'Accelerator', null, { stroke: HST9.bad, tCol: '#FCA5A5', tSize: 14 });
  ep1Box(plP, 148, 134, 166, 44, 'Immediate Trigger', null, { stroke: HST9.good, tCol: '#56D69B', tSize: 13.5 });

  /* 8. Meera's Realisation ('meerawrap') */
  const wrC = hst9Card(d.fg,
    '**SINGLE-VILLAIN STICKER REMOVED!**\n•  Distinguish **long-term gunpowder** from the **Sarajevo match**\n•  **Link causes** with **PEEL + Link** & exact dates, treaties, leaders\n•  Weigh **Fischer (1961)** against **Clark’s Sleepwalkers (2012)**!',
    { w: 704, size: 22.5, stroke: HST9.good, tab: 'HISTORIAN UPGRADE', tabCol: '#15803D', boldFill: '#FFE45C' });

  /* Shots */
  d.shot(0, { set: 'room', cast: { mr_hall: { x: 195, y: 475, s: 0.94, mood: 'happy' } } })
    .shot(at('interlock') - 0.05, { set: 'stage', cast: { seal: { x: 195, y: 460, s: 0.95, mood: 'happy' } } })
    .shot(at('linkex') - 0.05, { set: 'room', cast: { mr_hall: { x: 195, y: 475, s: 0.94, mood: 'happy' } } })
    .shot(at('fischer') - 0.05, { set: 'stage', cast: { lens9: { x: 195, y: 460, s: 0.95, mood: 'neutral' } } })
    .shot(at('clark') - 0.05, { set: 'stage', cast: { lens9: { x: 195, y: 460, s: 0.95, mood: 'smug' } } })
    .shot(at('spectrum') - 0.05, { set: 'stage', cast: { ledger: { x: 195, y: 460, s: 0.95, mood: 'happy' } } })
    .shot(at('peel') - 0.05, { set: 'room', cast: { mr_hall: { x: 195, y: 475, s: 0.94, mood: 'happy' } } })
    .shot(at('meerawrap') - 0.05, { set: 'room', cast: { meera: { x: 195, y: 475, s: 0.94, mood: 'happy' } } });

  d.pop(metP, at('metaphor') + 0.05, end('metaphor') + 0.2, 775, 385);
  d.pop(intP, at('interlock') + 0.05, end('interlock') + 0.2, 775, 385);
  d.pop(lxP, at('linkex') + 0.05, end('linkex') + 0.2, 775, 385);
  d.pop(fisP, at('fischer') + 0.05, end('fischer') + 0.2, 775, 385);
  d.pop(clkP, at('clark') + 0.05, end('clark') + 0.2, 775, 385);
  d.pop(spP, at('spectrum') + 0.05, end('spectrum') + 0.2, 775, 385);
  d.pop(plP, at('peel') + 0.05, end('peel') + 0.2, 775, 385);
  d.pop(wrC, at('meerawrap') + 0.05, Infinity, 775, 380);

  return t => {
    d.upd(t);
    mSpark.upd(t);
    op(c1, P(t, mid('interlock', 0.14), 0.22, pop));
    op(c2, P(t, mid('interlock', 0.30), 0.22, pop));
    op(c3, P(t, mid('interlock', 0.48), 0.22, pop));
    op(c4, P(t, mid('interlock', 0.66), 0.22, pop));
    arr12.set(P(t, mid('interlock', 0.28), 0.25, easeOut));
    arr23.set(P(t, mid('interlock', 0.44), 0.25, easeOut));
    arr34.set(P(t, mid('interlock', 0.62), 0.25, easeOut));
    lxP.step(P(t, mid('linkex', 0.06), 0.2, linear) + P(t, mid('linkex', 0.28), 0.2, linear) + P(t, mid('linkex', 0.50), 0.2, linear) + P(t, mid('linkex', 0.72), 0.2, linear));
    [fEv1, fEv2, fEv3].forEach((b, i) => op(b, P(t, mid('fischer', 0.36 + i * 0.12), 0.22, pop)));
    [cEv1, cEv2, cEv3].forEach((b, i) => op(b, P(t, mid('clark', 0.36 + i * 0.12), 0.22, pop)));
    spScale.tilt(Math.sin(t * 2.0) * 9);
    plBoxes.forEach((b, i) => op(b, P(t, mid('peel', 0.08 + i * 0.14), 0.22, pop)));
  };
});
