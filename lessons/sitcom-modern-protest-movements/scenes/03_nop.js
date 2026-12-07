/* Scene 3: Source skills: NOP & own knowledge.
   1963 Birmingham editorial puzzle -> SHOWPIECE 1: BIAS = USELESS flipped to BIAS IS EVIDENCE! ->
   3-pillar C + NOP + OK Golden Formula with animated ep7Magnifier ->
   Nature (format/genre, NOT natural vs man-made) -> Origin -> Purpose -> Own Knowledge ->
   SHOWPIECE 2: Reliability vs Utility dual gauge + Cross-referencing -> Modern 15-sec clip & photo NOP! */
scene('nop', S => {
  const { at, end, mid } = S;
  const d = hst9Director(S);

  d.add('room', hst9Room(d.bg));
  d.add('stage', hst9StageBg(d.bg));
  d.who('meera'); d.who('mr_hall'); d.who('ledger'); d.who('lens9'); d.who('seal');

  // 1. Discovery Puzzle ('puzzle') — 1963 Alabama segregationist editorial
  const puzP = ep7Panel(d.fg, 710, 444, 'DISCOVERY: THE 1963 BIRMINGHAM EDITORIAL', HST9.gold);
  // Newspaper clipping look
  E('rect', { x: -316, y: -140, width: 632, height: 158, rx: 12, fill: '#FEF3C7', stroke: '#B45309', 'stroke-width': 3 }, puzP);
  T(puzP, 0, -110, 'ALABAMA FRONT-PAGE EDITORIAL · 1963', { size: 15, weight: 800, anchor: 'middle', fill: '#92400E' });
  T(puzP, 0, -70, '“Birmingham marchers are outside troublemakers', { size: 20, weight: 800, anchor: 'middle', fill: '#1E293B', font: FB });
  T(puzP, 0, -38, 'threatening public order!”', { size: 20, weight: 800, anchor: 'middle', fill: '#1E293B', font: FB });
  T(puzP, 0, -2, 'Segregationist local newspaper', { size: 14, weight: 700, anchor: 'middle', fill: '#78350F', font: FB });
  const puzBad = ep7Box(puzP, -316, 40, 632, 148, 'CLASSMATE’S ANSWER: “THIS SOURCE IS BIASED, SO IT IS USELESS.”', 'EXAMINER SCORE: ALMOST ZERO MARKS!  WHY?!', { fill: 'rgba(239,68,68,0.18)', stroke: HST9.bad, tCol: '#FCA5A5', sCol: '#FFE45C', tSize: 16.5, sSize: 17 });

  // 2. SHOWPIECE 1: Bias IS Evidence ('biasevid')
  const biasP = ep7Panel(d.fg, 710, 444, 'GOLDEN RULE: BIAS IS EVIDENCE!', HST9.good);
  const bWrong = ep7Box(biasP, -316, -138, 632, 86, '✗  “BIASED = THROW IT IN THE BIN!”', 'Never dismiss a source just because its author has a viewpoint!', { fill: 'rgba(239,68,68,0.16)', stroke: HST9.bad, tCol: '#FCA5A5', sCol: '#FECACA', tSize: 17.5, sSize: 14.5 });
  const bStrike = strike(biasP, -286, -110, 286, '#EF4444');
  const bLeft = ep7Box(biasP, -316, -28, 304, 214, 'UNRELIABLE FOR…', '• Neutral facts about\n  local Black opinion\n• Objective headcount\n  of Birmingham marchers', { fill: 'rgba(239,68,68,0.12)', stroke: HST9.bad, tCol: '#FCA5A5', sCol: '#F8FAFC', tSize: 17, sSize: 14.5, align: 'left' });
  const bRight = ep7Box(biasP, 12, -28, 304, 214, 'HUGELY USEFUL FOR…', '• Showing HOW segregationist\n  elites justified resistance\n• Persuasion tactics aimed at\n  turning white readers away!', { fill: 'rgba(86,214,155,0.16)', stroke: HST9.good, tCol: '#56D69B', sCol: '#F8FAFC', tSize: 17, sSize: 14.5, align: 'left' });

  // 3. Three-Pillar Formula: C + NOP + OK ('formula')
  const frmP = ep7Panel(d.fg, 710, 444, 'THE GOLDEN FORMULA: C + NOP + OK', HST9.sky);
  const c1 = ep7Box(frmP, -320, -138, 200, 194, '1. CONTENT', '• Quote exact claim\n• Note tone & detail\n• Spot OMISSIONS\n  (what is left out?)', { fill: 'rgba(56,189,248,0.14)', stroke: HST9.sky, tCol: '#38BDF8', sCol: '#F8FAFC', tSize: 16.5, sSize: 13.5, align: 'left' });
  const c2 = ep7Box(frmP, -100, -138, 200, 194, '2. NOP', '• N: Nature (format)\n• O: Origin (who/when)\n• P: Purpose (why)\n• Link to content!', { fill: 'rgba(245,183,49,0.18)', stroke: HST9.gold, tCol: '#FFE45C', sCol: '#FFFFFF', tSize: 16.5, sSize: 13.5, align: 'left' });
  const c3 = ep7Box(frmP, 120, -138, 200, 194, '3. OWN\nKNOWLEDGE', '• Test accuracy\n• Add context\n• Cross-reference', { fill: 'rgba(86,214,155,0.14)', stroke: HST9.good, tCol: '#56D69B', sCol: '#F8FAFC', tSize: 16.5, sSize: 13.5, align: 'left' });
  const cVer = ep7Box(frmP, -320, 80, 540, 108, '→ BALANCED UTILITY JUDGEMENT: “USEFUL FOR WHAT?”', 'State what the source reveals AND its contextual limitations!', { fill: 'rgba(86,214,155,0.18)', stroke: HST9.good, tCol: '#56D69B', sCol: '#FFFFFF', tSize: 16.5, sSize: 14.5 });
  const fMag = ep7Magnifier(frmP, 0.74); tr(fMag, 272, 128);

  // 4. N — Nature ('nature')
  const natP = ep7Panel(d.fg, 710, 444, 'PROVENANCE · N = NATURE (FORMAT OR GENRE)', HST9.gold);
  ep7Box(natP, -316, -140, 632, 80, '✗  NEVER WRITE: “Whether a source is natural or man-made!”', 'Nature = the TYPE / FORMAT of document!', { fill: 'rgba(239,68,68,0.16)', stroke: HST9.bad, tCol: '#FCA5A5', sCol: '#FFE45C', tSize: 16.5, sSize: 15 });
  const nPriv = ep7Box(natP, -316, -40, 304, 226, 'PRIVATE FORMATS', '• Secret government telegram\n• Private diary or letter\n\nOften MORE CANDID — admits\ndoubts public speeches hide!', { fill: 'rgba(86,214,155,0.14)', stroke: HST9.good, tCol: '#56D69B', sCol: '#F8FAFC', tSize: 17, sSize: 14, align: 'left' });
  const nPub = ep7Box(natP, 12, -40, 304, 226, 'PUBLIC FORMATS', '• Public rally speech / poster\n• Political cartoon / staged photo\n• Memoir written 30 yrs later\n\nDesigned to PERSUADE or\nshape memory!', { fill: 'rgba(56,189,248,0.14)', stroke: HST9.sky, tCol: '#38BDF8', sCol: '#F8FAFC', tSize: 17, sSize: 14, align: 'left' });

  // 5. O — Origin ('origin')
  const oriP = hst9Steps(d.fg, 'PROVENANCE · O = ORIGIN (WHO · WHEN · WHERE)', [
    ['WHO?', 'Eyewitness or second-hand? Official, activist, or foreign press?'],
    ['WHEN?', 'Written in the **heat of the moment** or decades later with **hindsight**?'],
    ['WHERE?', 'Inside the movement, inside government, or observing from abroad?'],
    ['IMPACT', 'Origin tells you what the creator could **know** — and what they missed!'],
  ], { w: 720, stroke: HST9.sky });

  // 6. P — Purpose ('purpose')
  const purP = ep7Panel(d.fg, 710, 444, 'PROVENANCE · P = PURPOSE (WHY & AUDIENCE)', HST9.violet);
  ep7Box(purP, -316, -138, 632, 132, 'ASK: WHY WAS IT MADE — AND FOR WHOM?', '• To win votes or reassure anxious superiors?\n• To raise donations or persuade foreign governments?\n• To record honest private doubts?', { fill: 'rgba(167,139,250,0.16)', stroke: HST9.violet, tCol: '#C4B5FD', sCol: '#F8FAFC', tSize: 17, sSize: 15, align: 'left' });
  const pRule = ep7Box(purP, -316, 16, 632, 172, 'EXAM TRAP: NEVER LIST N–O–P MECHANICALLY!', '✗ “It is a speech by X in 1963.”  (Low marks!)\n✓ Explain HOW Nature, Origin & Purpose shape tone,\n   emphasis & deliberate omissions!', { fill: 'rgba(245,183,49,0.14)', stroke: HST9.gold, tCol: '#FFE45C', sCol: '#F8FAFC', tSize: 17, sSize: 15, align: 'left' });

  // 7. Own Knowledge ('ownknow')
  const okP = ep7Panel(d.fg, 710, 444, 'PILLAR 3: OWN KNOWLEDGE (CONTEXTUAL TESTING)', HST9.good);
  const ok1 = ep7Box(okP, -316, -136, 198, 224, 'CORROBORATE', 'Verified historical\nfacts BACK UP what\nthe source claims!', { fill: 'rgba(86,214,155,0.16)', stroke: HST9.good, tCol: '#56D69B', sCol: '#F8FAFC', tSize: 16.5, sSize: 14 });
  const ok2 = ep7Box(okP, -99, -136, 198, 224, 'CONTRADICT', 'Verified context\nproves the source\nis wrong or partial!', { fill: 'rgba(239,68,68,0.16)', stroke: HST9.bad, tCol: '#FCA5A5', sCol: '#F8FAFC', tSize: 16.5, sSize: 14 });
  const ok3 = ep7Box(okP, 118, -136, 198, 224, 'SPOT\nOMISSIONS', 'Your knowledge\nspots key facts the\nauthor left out!', { fill: 'rgba(245,183,49,0.16)', stroke: HST9.gold, tCol: '#FFE45C', sCol: '#F8FAFC', tSize: 16.5, sSize: 14 });
  ep7Box(okP, -316, 108, 632, 78, 'OWN KNOWLEDGE TURNS GUESSING INTO EVIDENCE-BASED EVALUATION!', '', { fill: 'rgba(56,189,248,0.14)', stroke: HST9.sky, tCol: '#38BDF8', tSize: 16 });

  // 8. SHOWPIECE 2: Reliability vs Utility + Cross-Referencing ('relvsutil')
  const ruP = ep7Panel(d.fg, 710, 444, 'RELIABILITY vs UTILITY (+ CROSS-REFERENCING)', HST9.gold);
  ep7Box(ruP, -316, -140, 304, 116, 'RELIABILITY', 'Can we trust the\nFACTUAL ACCURACY\nof what it claims?', { fill: 'rgba(56,189,248,0.14)', stroke: HST9.sky, tCol: '#38BDF8', sCol: '#F8FAFC', tSize: 17, sSize: 14 });
  ep7Box(ruP, 12, -140, 304, 116, 'UTILITY (USEFULNESS)', 'How valuable is it for a\nSPECIFIC ENQUIRY?\n(“Useful FOR what?”)', { fill: 'rgba(86,214,155,0.14)', stroke: HST9.good, tCol: '#56D69B', sCol: '#F8FAFC', tSize: 17, sSize: 14 });
  // Example: Nazi / Apartheid propaganda bars
  E('rect', { x: -316, y: -6, width: 632, height: 118, rx: 12, fill: 'rgba(15,23,42,0.9)', stroke: HST9.gold, 'stroke-width': 2.5 }, ruP);
  T(ruP, 0, 20, 'EXAMPLE: NAZI OR APARTHEID PROPAGANDA POSTER', { size: 15, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(ruP, -298, 52, 'Reliability (objective facts):', { size: 14, weight: 700, fill: '#FCA5A5', font: FB });
  E('rect', { x: -74, y: 36, width: 370, height: 20, rx: 10, fill: '#1E293B' }, ruP);
  const relBar = E('rect', { x: -74, y: 36, width: 0, height: 20, rx: 10, fill: '#EF4444' }, ruP);
  T(ruP, -298, 88, 'Utility (regime fears & ideology):', { size: 14, weight: 700, fill: '#56D69B', font: FB });
  E('rect', { x: -74, y: 72, width: 370, height: 20, rx: 10, fill: '#1E293B' }, ruP);
  const utilBar = E('rect', { x: -74, y: 72, width: 0, height: 20, rx: 10, fill: '#22C55E' }, ruP);
  ep7Box(ruP, -316, 124, 632, 66, 'CROSS-REFERENCING: Compare 2+ contrasting sources', 'Spot where accounts agree — and let provenance explain clashes!', { fill: 'rgba(167,139,250,0.16)', stroke: HST9.violet, tCol: '#C4B5FD', sCol: '#FFFFFF', tSize: 15.5, sSize: 13.5 });

  // 9. Modern Real-World NOP ('modern')
  const modC = hst9Card(d.fg,
    '**REAL-WORLD NOP: FACT-CHECKING VIRAL CLIPS & PHOTOS!**\n•  15-second online video: **Who** uploaded it? **When** was it filmed?\n•  What happened **before** the clip started? **Why** was it posted?\n•  Photographs too: check **framing**, what is **outside the lens**, and the **caption**!',
    { w: 706, size: 21, stroke: HST9.good, tab: 'REAL-WORLD SKILL', tabCol: '#15803D', boldFill: '#FFE45C' });

  /* Shots */
  d.shot(0, { set: 'room', cast: { mr_hall: { x: 195, y: 475, s: 0.94, mood: 'happy' } } })
    .shot(at('biasevid') - 0.05, { set: 'stage', cast: { lens9: { x: 195, y: 460, s: 0.95, mood: 'shock' } } })
    .shot(at('formula') - 0.05, { set: 'stage', cast: { lens9: { x: 195, y: 460, s: 0.95, mood: 'happy' } } })
    .shot(at('nature') - 0.05, { set: 'stage', cast: { ledger: { x: 195, y: 460, s: 0.95, mood: 'happy' } } })
    .shot(at('origin') - 0.05, { set: 'stage', cast: { seal: { x: 195, y: 460, s: 0.95, mood: 'happy' } } })
    .shot(at('purpose') - 0.05, { set: 'stage', cast: { lens9: { x: 195, y: 460, s: 0.95, mood: 'annoyed' } } })
    .shot(at('ownknow') - 0.05, { set: 'room', cast: { mr_hall: { x: 195, y: 475, s: 0.94, mood: 'happy' } } })
    .shot(at('relvsutil') - 0.05, { set: 'stage', cast: { lens9: { x: 195, y: 460, s: 0.95, mood: 'happy' } } })
    .shot(at('modern') - 0.05, { set: 'room', cast: { meera: { x: 195, y: 475, s: 0.94, mood: 'happy' } } });

  d.pop(puzP, at('puzzle') + 0.05, end('puzzle') + 0.2, 775, 385);
  d.pop(biasP, at('biasevid') + 0.05, end('biasevid') + 0.2, 775, 385);
  d.pop(frmP, at('formula') + 0.05, end('formula') + 0.2, 775, 385);
  d.pop(natP, at('nature') + 0.05, end('nature') + 0.2, 775, 385);
  d.pop(oriP, at('origin') + 0.05, end('origin') + 0.2, 775, 385);
  d.pop(purP, at('purpose') + 0.05, end('purpose') + 0.2, 775, 385);
  d.pop(okP, at('ownknow') + 0.05, end('ownknow') + 0.2, 775, 385);
  d.pop(ruP, at('relvsutil') + 0.05, end('relvsutil') + 0.2, 775, 385);
  d.pop(modC, at('modern') + 0.05, Infinity, 775, 380);

  return t => {
    d.upd(t);
    op(puzBad, P(t, mid('puzzle', 0.45), 0.3, pop));
    bStrike.set(P(t, mid('biasevid', 0.14), 0.35, easeOut));
    op(bLeft, P(t, mid('biasevid', 0.36), 0.25, pop));
    op(bRight, P(t, mid('biasevid', 0.58), 0.25, pop));
    op(c1, P(t, mid('formula', 0.18), 0.25, pop));
    op(c2, P(t, mid('formula', 0.45), 0.25, pop));
    op(c3, P(t, mid('formula', 0.65), 0.25, pop));
    op(cVer, P(t, mid('formula', 0.65), 0.25, pop));
    const mp = P(t, at('formula'), Math.max(1, end('formula') - at('formula')), linear);
    fMag.scan(272, 128 + Math.sin(mp * TAU * 1.5) * 6, Math.sin(mp * TAU) * 8);
    op(nPriv, P(t, mid('nature', 0.30), 0.25, pop));
    op(nPub, P(t, mid('nature', 0.56), 0.25, pop));
    oriP.step(P(t, mid('origin', 0.06), 0.2, linear) + P(t, mid('origin', 0.30), 0.2, linear) + P(t, mid('origin', 0.54), 0.2, linear) + P(t, mid('origin', 0.76), 0.2, linear));
    op(pRule, P(t, mid('purpose', 0.52), 0.3, pop));
    op(ok1, P(t, mid('ownknow', 0.20), 0.25, pop));
    op(ok2, P(t, mid('ownknow', 0.48), 0.25, pop));
    op(ok3, P(t, mid('ownknow', 0.70), 0.25, pop));
    attr(relBar, 'width', 68 * P(t, mid('relvsutil', 0.42), 0.5, easeOut));
    attr(utilBar, 'width', 330 * P(t, mid('relvsutil', 0.56), 0.5, easeOut));
  };
});
