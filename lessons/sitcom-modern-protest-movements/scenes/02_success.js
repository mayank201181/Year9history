/* Scene 2: Why do some protest movements succeed?
   Duration puzzle (381 days vs ~3 decades vs 46 years) ->
   SHOWPIECE: Animated 5-spoke ep7Radar (Go Make Every Organisation Thrive) ->
   4-movement cross-comparison matrix (India & US Civil Rights; Anti-Apartheid & Climate Strikes) ->
   Worked example: Montgomery vs South Africa leverage speed ->
   Erica Chenoweth 300+ campaigns 2x bar chart -> Thematic essay blueprint -> Meera fix card. */
scene('success', S => {
  const { at, end, mid } = S;
  const d = hst9Director(S);

  d.add('room', hst9Room(d.bg));
  d.add('stage', hst9StageBg(d.bg));
  d.who('meera'); d.who('mr_hall'); d.who('ledger'); d.who('lens9'); d.who('seal');

  // 1. Discovery Puzzle ('puzzle') — Duration race
  const puzP = ep7Panel(d.fg, 710, 444, 'DISCOVERY: WHY DO SOME STRUGGLES TAKE DECADES?', HST9.gold);
  const bars = [
    { y: -114, lbl: 'MONTGOMERY BUS BOYCOTT (1955–56)', val: '381 DAYS', w: 120, col: HST9.good },
    { y: -16, lbl: 'INDIAN INDEPENDENCE (AMRITSAR 1919–1947)', val: '~3 DECADES', w: 340, col: HST9.sky },
    { y: 82, lbl: 'SOUTH AFRICA ANTI-APARTHEID (1948–1994)', val: '46 YEARS', w: 500, col: HST9.gold },
  ];
  const barEls = bars.map(b => {
    T(puzP, -314, b.y - 12, b.lbl, { size: 15, weight: 800, fill: '#F8FAFC' });
    E('rect', { x: -314, y: b.y, width: 628, height: 34, rx: 10, fill: '#0F172A', stroke: '#475569', 'stroke-width': 2 }, puzP);
    const r = E('rect', { x: -314, y: b.y, width: 0, height: 34, rx: 10, fill: b.col }, puzP);
    T(puzP, 304, b.y + 23, b.val, { size: 15, weight: 800, anchor: 'end', fill: '#FFE45C' });
    return { r, w: b.w };
  });
  ep7Box(puzP, -314, 140, 628, 54, 'WHAT FIVE SHARED INGREDIENTS PUSHED ALL THREE TO VICTORY?', '', { fill: 'rgba(245,183,49,0.16)', stroke: HST9.gold, tCol: '#FFE45C', tSize: 16 });

  // 2 & 3. SHOWPIECE: Animated 5-Spoke Hub ('gmeot1' + 'gmeot2')
  const hubP = ep7Panel(d.fg, 710, 444, 'FIVE INGREDIENTS: GO MAKE EVERY ORGANISATION THRIVE', HST9.good);
  const radar = ep7Radar(hubP); tr(radar, 0, 12);
  const gmeotFoot = T(hubP, 0, 198, 'Internal tactics (1–4) must intersect with external timing (5)!', { size: 15, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  // 4. Cross-Movement Matrix Part 1 ('matrix1')
  const m1P = ep7Panel(d.fg, 710, 444, 'CROSS-MOVEMENT COMPARISON (PART 1)', HST9.sky);
  const mInd = ep7Box(m1P, -318, -140, 636, 156, 'INDIAN INDEPENDENCE (1919–1947)', '• Moral / Media Shock: Amritsar (1919) & Salt March (1930)\n• Economic Leverage: Khadi boycott of British textiles & admin\n• External Timing: Britain exhausted by WWII; Attlee elected (1945)', { fill: 'rgba(245,183,49,0.14)', stroke: HST9.gold, tCol: '#FFE45C', sCol: '#F8FAFC', tSize: 17, sSize: 14.5, align: 'left' });
  const mUS = ep7Box(m1P, -318, 34, 636, 156, 'US CIVIL RIGHTS MOVEMENT (1954–1968)', '• Moral / Media Shock: Televised Birmingham (1963) & Selma (1965)\n• Economic / Political: Montgomery Bus Boycott, Black voter blocs & LBJ\n• External Timing: Cold War rivalry embarrassed US global image', { fill: 'rgba(56,189,248,0.14)', stroke: HST9.sky, tCol: '#38BDF8', sCol: '#F8FAFC', tSize: 17, sSize: 14.5, align: 'left' });

  // 5. Cross-Movement Matrix Part 2 ('matrix2')
  const m2P = ep7Panel(d.fg, 710, 444, 'CROSS-MOVEMENT COMPARISON (PART 2)', HST9.violet);
  const mSA = ep7Box(m2P, -318, -140, 636, 156, 'ANTI-APARTHEID STRUGGLE (1948–1994)', '• Moral / Media Shock: Sharpeville (1960) & Soweto (1976) photos\n• Economic Leverage: Global bank sanctions, sports boycotts & strikes\n• External Timing: 1989 Cold War end removed Western backing → de Klerk', { fill: 'rgba(167,139,250,0.15)', stroke: HST9.violet, tCol: '#C4B5FD', sCol: '#F8FAFC', tSize: 17, sSize: 14.5, align: 'left' });
  const mCl = ep7Box(m2P, -318, 34, 636, 156, 'MODERN CLIMATE STRIKES (2018–PRESENT)', '• Moral / Media Shock: Youth urgency & instant global viral reach\n• Economic Leverage: Growing green divestment vs huge fossil-fuel reliance\n• External Timing: Competing global crises & fragmented national interests', { fill: 'rgba(86,214,155,0.14)', stroke: HST9.good, tCol: '#56D69B', sCol: '#F8FAFC', tSize: 17, sSize: 14.5, align: 'left' });

  // 6. Worked Example: Montgomery vs South Africa ('montvsap')
  const mvP = ep7Panel(d.fg, 710, 444, 'WORKED EXAMPLE: WHY MONTGOMERY WON FASTER', HST9.gold);
  const mvL = ep7Box(mvP, -318, -138, 304, 326, 'MONTGOMERY (381 DAYS)', '• Single city bus company\n• Black riders paid ~75%\n  of fares → instant crisis!\n• US federal court\n  (Browder v. Gayle, 1956)\n  overruled Alabama law!', { fill: 'rgba(86,214,155,0.14)', stroke: HST9.good, tCol: '#56D69B', sCol: '#F8FAFC', tSize: 17, sSize: 14.5, align: 'left' });
  const mvR = ep7Box(mvP, 14, -138, 304, 326, 'SOUTH AFRICA (46 YEARS)', '• Whole national state\n• White minority parliament\n  controlled courts & army\n• Crippling global bank\n  sanctions only hit in the\n  mid-1980s + 1989 shift!', { fill: 'rgba(239,68,68,0.14)', stroke: HST9.bad, tCol: '#FCA5A5', sCol: '#F8FAFC', tSize: 17, sSize: 14.5, align: 'left' });

  // 7. Erica Chenoweth 300+ Campaigns Research ('chenoweth')
  const chP = ep7Panel(d.fg, 710, 444, 'ERICA CHENOWETH: STUDY OF 300+ CAMPAIGNS', HST9.good);
  T(chP, -312, -112, 'MASS NON-VIOLENT CAMPAIGNS (≈ 2× SUCCESS RATE)', { size: 15.5, weight: 800, fill: '#56D69B' });
  E('rect', { x: -312, y: -96, width: 624, height: 38, rx: 10, fill: '#0F172A', stroke: '#475569', 'stroke-width': 2 }, chP);
  const chBar1 = E('rect', { x: -312, y: -96, width: 0, height: 38, rx: 10, fill: '#22C55E' }, chP);
  T(chP, -312, -24, 'VIOLENT CAMPAIGNS', { size: 15.5, weight: 800, fill: '#FCA5A5' });
  E('rect', { x: -312, y: -8, width: 624, height: 38, rx: 10, fill: '#0F172A', stroke: '#475569', 'stroke-width': 2 }, chP);
  const chBar2 = E('rect', { x: -312, y: -8, width: 0, height: 38, rx: 10, fill: '#EF4444' }, chP);
  ep7Box(chP, -312, 58, 624, 130, 'WHY NON-VIOLENCE WINS MORE OFTEN (NOT MAGIC!)', '1. Broad peaceful participation builds wider coalitions\n2. Triggers defections inside the state’s own institutions\n3. Multiplies sustained economic leverage!', { fill: 'rgba(86,214,155,0.14)', stroke: HST9.good, tCol: '#FFE45C', sCol: '#F8FAFC', tSize: 16.5, sSize: 14.5, align: 'left' });

  // 8. Thematic Essays & Partial Success ('essays')
  const esP = hst9Steps(d.fg, 'TOP-BAND COMPARATIVE ESSAY BLUEPRINT', [
    ['DO', 'Organise by **THEME**: Economic Leverage, Media, External Timing'],
    ['DON’T', 'Write disconnected **country-by-country** summaries!'],
    ['QUALIFY', 'Note **partial success**: India suffered **Partition** (1947)'],
    ['QUALIFY', 'US won **1964–65 laws** yet kept deep **economic inequality**'],
  ], { w: 720, stroke: HST9.gold });

  // 9. Meera fix card ('meerafix')
  const fixC = hst9Card(d.fg,
    '**FIVE INGREDIENTS LOCKED IN (G–M–E–O–T):**\n**G**o Make **E**very **O**rganisation **T**hrive!\n•  **G**oal · **M**oral discipline · **E**conomic leverage · **O**rganisation · **T**iming\n•  Echoes today in ethical consumer boycotts & green divestment!',
    { w: 706, size: 21.5, stroke: HST9.good, tab: 'SUCCESS LOCKED IN', tabCol: '#15803D', boldFill: '#FFE45C' });

  /* Shots */
  d.shot(0, { set: 'room', cast: { mr_hall: { x: 195, y: 475, s: 0.94, mood: 'happy' } } })
    .shot(at('gmeot1') - 0.05, { set: 'stage', cast: { seal: { x: 195, y: 460, s: 0.95, mood: 'happy' } } })
    .shot(at('gmeot2') - 0.05, { set: 'stage', cast: { ledger: { x: 195, y: 460, s: 0.95, mood: 'happy' } } })
    .shot(at('matrix1') - 0.05, { set: 'stage', cast: { lens9: { x: 195, y: 460, s: 0.95, mood: 'neutral' } } })
    .shot(at('matrix2') - 0.05, { set: 'stage', cast: { ledger: { x: 195, y: 460, s: 0.95, mood: 'neutral' } } })
    .shot(at('montvsap') - 0.05, { set: 'room', cast: { mr_hall: { x: 195, y: 475, s: 0.94, mood: 'happy' } } })
    .shot(at('chenoweth') - 0.05, { set: 'stage', cast: { seal: { x: 195, y: 460, s: 0.95, mood: 'happy' } } })
    .shot(at('essays') - 0.05, { set: 'room', cast: { mr_hall: { x: 195, y: 475, s: 0.94, mood: 'neutral' } } })
    .shot(at('meerafix') - 0.05, { set: 'room', cast: { meera: { x: 195, y: 475, s: 0.94, mood: 'happy' } } });

  d.pop(puzP, at('puzzle') + 0.05, end('puzzle') + 0.2, 775, 385);
  d.pop(hubP, at('gmeot1') + 0.05, end('gmeot2') + 0.2, 775, 385);
  d.pop(m1P, at('matrix1') + 0.05, end('matrix1') + 0.2, 775, 385);
  d.pop(m2P, at('matrix2') + 0.05, end('matrix2') + 0.2, 775, 385);
  d.pop(mvP, at('montvsap') + 0.05, end('montvsap') + 0.2, 775, 385);
  d.pop(chP, at('chenoweth') + 0.05, end('chenoweth') + 0.2, 775, 385);
  d.pop(esP, at('essays') + 0.05, end('essays') + 0.2, 775, 385);
  d.pop(fixC, at('meerafix') + 0.05, Infinity, 775, 380);

  return t => {
    d.upd(t);
    barEls.forEach((b, i) => attr(b.r, 'width', b.w * P(t, mid('puzzle', 0.12 + i * 0.24), 0.5, easeOut)));
    const lit = P(t, mid('gmeot1', 0.15), 0.25, linear)
      + P(t, mid('gmeot1', 0.45), 0.25, linear)
      + P(t, mid('gmeot1', 0.72), 0.25, linear)
      + P(t, mid('gmeot2', 0.12), 0.25, linear)
      + P(t, mid('gmeot2', 0.54), 0.25, linear);
    radar.light(lit);
    op(gmeotFoot, P(t, mid('gmeot2', 0.55), 0.3, linear));
    op(mInd, P(t, mid('matrix1', 0.10), 0.28, pop));
    op(mUS, P(t, mid('matrix1', 0.52), 0.28, pop));
    op(mSA, P(t, mid('matrix2', 0.10), 0.28, pop));
    op(mCl, P(t, mid('matrix2', 0.52), 0.28, pop));
    op(mvL, P(t, mid('montvsap', 0.18), 0.28, pop));
    op(mvR, P(t, mid('montvsap', 0.54), 0.28, pop));
    attr(chBar1, 'width', 520 * P(t, mid('chenoweth', 0.22), 0.6, easeOut));
    attr(chBar2, 'width', 260 * P(t, mid('chenoweth', 0.34), 0.6, easeOut));
    esP.step(P(t, mid('essays', 0.06), 0.2, linear) + P(t, mid('essays', 0.30), 0.2, linear) + P(t, mid('essays', 0.55), 0.2, linear) + P(t, mid('essays', 0.76), 0.2, linear));
  };
});
