/* Scene 5: Why historians disagree: evaluating interpretations.
   Apartheid 1994 Two Historians puzzle -> Primary Source vs Historical Interpretation ->
   SHOWPIECE: Animated ep7Pyramid (Top-Down 'Great Man' vs Bottom-Up Grassroots) ->
   FECP 4-pillar explanation (Focus & Evidence; Context & Purpose) ->
   Worked example: 1958 Gandhi biography verbatim quote + ep7Scale balanced judgement -> Meera fix card. */
scene('interpret', S => {
  const { at, end, mid } = S;
  const d = hst9Director(S);

  d.add('room', hst9Room(d.bg));
  d.add('stage', hst9StageBg(d.bg));
  d.who('meera'); d.who('mr_hall'); d.who('ledger'); d.who('lens9'); d.who('seal');

  // 1. Discovery Puzzle ('puzzle') — Two historians on apartheid ending in 1994
  const puzP = ep7Panel(d.fg, 710, 444, 'DISCOVERY: SAME EVENT (1994), TWO STORIES!', HST9.gold);
  const hA = ep7Box(puzP, -318, -140, 304, 214, 'HISTORIAN A', 'Spotlights:\n• Nelson Mandela’s\n  statesmanship\n• F.W. de Klerk’s dramatic\n  Feb 1990 speech', { fill: 'rgba(56,189,248,0.14)', stroke: HST9.sky, tCol: '#38BDF8', sCol: '#F8FAFC', tSize: 17.5, sSize: 14.5, align: 'left' });
  const hB = ep7Box(puzP, 14, -140, 304, 214, 'HISTORIAN B', 'Focuses on:\n• Township rent boycotts\n• COSATU factory strikes\n• Global bank sanctions\n  forcing de Klerk’s hand', { fill: 'rgba(86,214,155,0.14)', stroke: HST9.good, tCol: '#56D69B', sCol: '#F8FAFC', tSize: 17.5, sSize: 14.5, align: 'left' });
  ep7Box(puzP, -318, 96, 636, 92, 'NEITHER HISTORIAN LIED ABOUT A SINGLE DATE!', 'History is an ARGUMENT built from evidence — not one fixed list!', { fill: 'rgba(245,183,49,0.16)', stroke: HST9.gold, tCol: '#FFE45C', sCol: '#FFFFFF', tSize: 17, sSize: 15 });

  // 2. Primary Source vs Historical Interpretation ('primvsint')
  const pvG = hst9Compare(d.fg,
    { title: 'PRIMARY SOURCE', col: HST9.sky,
      body: '**Contemporary evidence from the era:**\n• Rosa Parks’s 1955 arrest record\n• 1963 newsreel footage\n• 1976 Soweto student flyer\n• Immediate, yet narrow view' },
    { title: 'HISTORICAL INTERPRETATION', col: HST9.gold,
      body: '**Later argument built from evidence:**\n• Historian’s book or textbook\n• Museum exhibition\n• 2019 documentary on 1965 Selma\n• Has hindsight & wider archives' },
    { w: 720 });

  // 3 & 4. SHOWPIECE: Animated Two Historical Lenses Pyramid ('greatman' + 'grassroots')
  const pyrP = ep7Panel(d.fg, 710, 444, 'SAME PROTEST MOVEMENT, TWO HISTORICAL LENSES', HST9.good);
  const pyr = ep7Pyramid(pyrP); tr(pyr, 0, -6);
  const pyrFoot1 = ep7Box(pyrP, -318, 134, 636, 66, 'GREAT MAN LIMIT: Risks erasing Jo Ann Robinson, Ella Baker & marchers!', '', { fill: 'rgba(56,189,248,0.16)', stroke: HST9.sky, tCol: '#38BDF8', tSize: 15 });
  const pyrFoot2 = ep7Box(pyrP, -318, 134, 636, 66, 'BEST EVALUATION: Weigh BOTH layers using verified evidence!', '', { fill: 'rgba(86,214,155,0.18)', stroke: HST9.good, tCol: '#56D69B', tSize: 15.5 });

  // 5. FECP Part 1: Focus & Evidence ('fecp1')
  const f1P = ep7Panel(d.fg, 710, 444, 'WHY HISTORIANS DISAGREE · F-E-C-P (PART 1)', HST9.sky);
  const fBox = ep7Box(f1P, -318, -140, 636, 156, 'F — FOCUS / LENS', '• Political historians zoom in on parliaments & national leaders\n• Social historians zoom in on families, workers & youths\n• Economic historians track trade, boycotts & GDP!', { fill: 'rgba(56,189,248,0.14)', stroke: HST9.sky, tCol: '#38BDF8', sCol: '#F8FAFC', tSize: 17.5, sSize: 14.5, align: 'left' });
  const eBox = ep7Box(f1P, -318, 34, 636, 156, 'E — EVIDENCE SELECTED & WEIGHTED', '• Reading cabinet archives spotlights elite government decisions\n• Using oral-history interviews spotlights ordinary activists!\n• Different evidence naturally builds a different emphasis.', { fill: 'rgba(245,183,49,0.14)', stroke: HST9.gold, tCol: '#FFE45C', sCol: '#F8FAFC', tSize: 17.5, sSize: 14.5, align: 'left' });

  // 6. FECP Part 2: Context & Purpose ('fecp2')
  const f2P = ep7Panel(d.fg, 710, 444, 'WHY HISTORIANS DISAGREE · F-E-C-P (PART 2)', HST9.violet);
  const cBox = ep7Box(f2P, -318, -140, 636, 156, 'C — CONTEXT OF THE HISTORIAN’S ERA', '• Earlier histories centred famous male leaders\n• Since the 1970s: scholars recovered women’s, youth & worker voices\n• Newly declassified archives constantly revise old conclusions!', { fill: 'rgba(86,214,155,0.14)', stroke: HST9.good, tCol: '#56D69B', sCol: '#F8FAFC', tSize: 17.5, sSize: 14.5, align: 'left' });
  const pBox = ep7Box(f2P, -318, 34, 636, 156, 'P — PURPOSE & AUDIENCE', '• A gripping popular biography focuses closely on one hero\n• An academic study weighs complex structural causes\n• Museum curators also choose voices & artefacts for their audience!', { fill: 'rgba(167,139,250,0.16)', stroke: HST9.violet, tCol: '#C4B5FD', sCol: '#F8FAFC', tSize: 17.5, sSize: 14.5, align: 'left' });

  // 7. Worked Example Quote: 1958 Gandhi Biography ('gandhiq')
  const gqP = ep7Panel(d.fg, 710, 444, 'WORKED EXAMPLE: JUDGING A “GREAT MAN” VIEW', HST9.gold);
  E('rect', { x: -316, y: -136, width: 632, height: 184, rx: 14, fill: '#FEF3C7', stroke: '#B45309', 'stroke-width': 3 }, gqP);
  T(gqP, 0, -104, 'INTERPRETATION A · FROM A 1958 BIOGRAPHY', { size: 15, weight: 800, anchor: 'middle', fill: '#92400E' });
  T(gqP, 0, -60, '“Without Mahatma Gandhi’s spiritual genius and', { size: 19.5, weight: 700, anchor: 'middle', fill: '#1E293B', font: FB });
  T(gqP, 0, -28, 'non-violent campaigns, the British Raj would never', { size: 19.5, weight: 700, anchor: 'middle', fill: '#1E293B', font: FB });
  T(gqP, 0, 4, 'have surrendered India in 1947.”', { size: 19.5, weight: 700, anchor: 'middle', fill: '#1E293B', font: FB });
  ep7Box(gqP, -316, 70, 632, 118, 'HOW CONVINCING IS INTERPRETATION A?', 'Test BOTH sides using verified Own Knowledge — never agree 100%!', { fill: 'rgba(56,189,248,0.14)', stroke: HST9.sky, tCol: '#38BDF8', sCol: '#FFFFFF', tSize: 17.5, sSize: 15 });

  // 8. Testing Interpretation A on ep7Scale ('gandhitest')
  const gtP = ep7Panel(d.fg, 710, 444, 'WEIGHING INTERPRETATION A WITH EVIDENCE', HST9.good);
  const gScale = ep7Scale(gtP, 'SUPPORT', 'CHALLENGE', HST9.good, HST9.gold); tr(gScale, 0, -96);
  const gSup = ep7Box(gtP, -318, -2, 304, 134, '✓  WHERE CONVINCING', '• Turned INC into mass movement\n• 1930 Salt March & cloth boycotts\n  shattered Britain’s moral grip', { fill: 'rgba(86,214,155,0.14)', stroke: HST9.good, tCol: '#56D69B', sCol: '#F8FAFC', tSize: 15.5, sSize: 13.5, align: 'left' });
  const gCha = ep7Box(gtP, 14, -2, 304, 134, '✗  WHAT IT LEAVES OUT', '• Post-WWII bankruptcy & Attlee (1945)\n• Nehru, Jinnah & Subhas Chandra Bose\n• Millions of ordinary Indian protesters', { fill: 'rgba(245,183,49,0.14)', stroke: HST9.gold, tCol: '#FFE45C', sCol: '#F8FAFC', tSize: 15.5, sSize: 13.5, align: 'left' });
  ep7Box(gtP, -318, 146, 636, 52, 'VERDICT: PARTIALLY CONVINCING — WEIGH BOTH LAYERS!', '', { fill: 'rgba(86,214,155,0.20)', stroke: HST9.good, tCol: '#56D69B', tSize: 16.5 });

  // 9. Meera fix card ('meerafix')
  const fixC = hst9Card(d.fg,
    '**INTERPRETATIONS LOCKED IN (F–E–C–P):**\n•  Primary Source (contemporary) ≠ Historical Interpretation (later argument)\n•  Explain disagreement via **Focus, Evidence, Context & Purpose**\n•  Balance **Top-Down** & **Grassroots** evidence → **Partially convincing**!',
    { w: 706, size: 21, stroke: HST9.good, tab: 'INTERPRETATIONS LOCKED', tabCol: '#15803D', boldFill: '#FFE45C' });

  /* Shots */
  d.shot(0, { set: 'room', cast: { mr_hall: { x: 195, y: 475, s: 0.94, mood: 'happy' } } })
    .shot(at('primvsint') - 0.05, { set: 'stage', cast: { lens9: { x: 195, y: 460, s: 0.95, mood: 'happy' } } })
    .shot(at('greatman') - 0.05, { set: 'stage', cast: { seal: { x: 195, y: 460, s: 0.95, mood: 'neutral' } } })
    .shot(at('grassroots') - 0.05, { set: 'stage', cast: { ledger: { x: 195, y: 460, s: 0.95, mood: 'happy' } } })
    .shot(at('fecp1') - 0.05, { set: 'stage', cast: { lens9: { x: 195, y: 460, s: 0.95, mood: 'happy' } } })
    .shot(at('fecp2') - 0.05, { set: 'room', cast: { mr_hall: { x: 195, y: 475, s: 0.94, mood: 'happy' } } })
    .shot(at('gandhiq') - 0.05, { set: 'stage', cast: { ledger: { x: 195, y: 460, s: 0.95, mood: 'neutral' } } })
    .shot(at('gandhitest') - 0.05, { set: 'stage', cast: { seal: { x: 195, y: 460, s: 0.95, mood: 'happy' } } })
    .shot(at('meerafix') - 0.05, { set: 'room', cast: { meera: { x: 195, y: 475, s: 0.94, mood: 'happy' } } });

  d.pop(puzP, at('puzzle') + 0.05, end('puzzle') + 0.2, 775, 385);
  d.pop(pvG, at('primvsint') + 0.05, end('primvsint') + 0.2, 775, 385);
  d.pop(pyrP, at('greatman') + 0.05, end('grassroots') + 0.2, 775, 385);
  d.pop(f1P, at('fecp1') + 0.05, end('fecp1') + 0.2, 775, 385);
  d.pop(f2P, at('fecp2') + 0.05, end('fecp2') + 0.2, 775, 385);
  d.pop(gqP, at('gandhiq') + 0.05, end('gandhiq') + 0.2, 775, 385);
  d.pop(gtP, at('gandhitest') + 0.05, end('gandhitest') + 0.2, 775, 385);
  d.pop(fixC, at('meerafix') + 0.05, Infinity, 775, 380);

  return t => {
    d.upd(t);
    op(hA, P(t, mid('puzzle', 0.14), 0.25, pop));
    op(hB, P(t, mid('puzzle', 0.44), 0.25, pop));
    const onGrass = t >= at('grassroots') - 0.05;
    pyr.show(
      P(t, mid('greatman', 0.08), 0.35, easeOut),
      onGrass ? P(t, mid('grassroots', 0.06), 0.35, easeOut) : 0.22,
      onGrass ? P(t, mid('grassroots', 0.16), 0.35, easeOut) : 0.22
    );
    op(pyrFoot1, onGrass ? 0 : P(t, mid('greatman', 0.50), 0.3, linear));
    op(pyrFoot2, onGrass ? P(t, mid('grassroots', 0.56), 0.3, linear) : 0);
    op(fBox, P(t, mid('fecp1', 0.12), 0.28, pop));
    op(eBox, P(t, mid('fecp1', 0.54), 0.28, pop));
    op(cBox, P(t, mid('fecp2', 0.12), 0.28, pop));
    op(pBox, P(t, mid('fecp2', 0.54), 0.28, pop));
    op(gSup, P(t, mid('gandhitest', 0.08), 0.25, pop));
    op(gCha, P(t, mid('gandhitest', 0.46), 0.25, pop));
    const pTilt = P(t, mid('gandhitest', 0.10), 1.6, linear);
    gScale.tilt(Math.sin(pTilt * Math.PI) * -10);
  };
});
