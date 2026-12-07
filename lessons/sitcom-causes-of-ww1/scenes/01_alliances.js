/* Scene 1: Ideology, nationalism & two armed camps.
   Six-school security dilemma discovery -> MAIN & Ideology (Weltpolitik vs Two-Power Standard) ->
   Two kinds of Nationalism (Unifying vs Centrifugal) -> SHOWPIECE Triple Alliance (1882) & Triple Entente (1907) ->
   Full Two Armed Camps + Serbia & Belgium tripwires schematic -> Encirclement (Einkreisung) map ->
   Why Entente wasn't legally binding -> Meera's locked-in checklist. */
scene('alliances', S => {
  const { at, end, mid } = S;
  const d = hst9Director(S);

  d.add('room', hst9Room(d.bg));
  d.add('stage', hst9StageBg(d.bg));
  d.who('meera'); d.who('mr_hall'); d.who('ledger'); d.who('lens9'); d.who('seal');

  /* 1. Discovery Puzzle: Six Rival Schools & Security Dilemma ('puzzle') */
  const puzP = ep1Panel(d.fg, 710, 440, 'DISCOVERY: THE SECURITY DILEMMA', HST9.gold);
  E('rect', { x: -322, y: -136, width: 280, height: 184, rx: 14, fill: 'rgba(56,189,248,0.14)', stroke: HST9.sky, 'stroke-width': 2.5 }, puzP);
  T(puzP, -182, -104, 'GROUP A (3 SCHOOLS)', { size: 17.5, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  ep1Box(puzP, -304, -84, 74, 44, 'A1', null, { stroke: HST9.sky, tSize: 16 });
  ep1Box(puzP, -219, -84, 74, 44, 'A2', null, { stroke: HST9.sky, tSize: 16 });
  ep1Box(puzP, -134, -84, 74, 44, 'A3', null, { stroke: HST9.sky, tSize: 16 });
  T(puzP, -182, -10, 'Signed pact to feel', { size: 15.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(puzP, -182, 16, 'SAFER (deterrent)', { size: 16, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  E('rect', { x: 42, y: -136, width: 280, height: 184, rx: 14, fill: 'rgba(239,68,68,0.14)', stroke: HST9.bad, 'stroke-width': 2.5 }, puzP);
  T(puzP, 182, -104, 'GROUP B (3 SCHOOLS)', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  ep1Box(puzP, 60, -84, 74, 44, 'B1', null, { stroke: HST9.bad, tSize: 16 });
  ep1Box(puzP, 145, -84, 74, 44, 'B2', null, { stroke: HST9.bad, tSize: 16 });
  ep1Box(puzP, 230, -84, 74, 44, 'B3', null, { stroke: HST9.bad, tSize: 16 });
  T(puzP, 182, -10, 'Felt THREATENED →', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });
  T(puzP, 182, 16, 'formed rival pact!', { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  const vsArr = arrow(puzP, -36, -44, 36, -44, { color: HST9.gold, width: 5, head: 12 });
  const puzAns = G(puzP);
  E('rect', { x: -322, y: 66, width: 644, height: 120, rx: 16, fill: 'rgba(245,183,49,0.14)', stroke: HST9.gold, 'stroke-width': 2.5 }, puzAns);
  T(puzAns, 0, 102, 'SECURITY DILEMMA PARADOX:', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(puzAns, 0, 134, 'Every treaty made to deter rivals made neighbours feel MORE threatened —', { size: 16.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(puzAns, 0, 162, 'turning one local Balkan quarrel into a continent-wide crisis!', { size: 16.5, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  /* 2. MAIN & Rival Ideologies ('ideology') */
  const ideoP = ep1Panel(d.fg, 710, 444, 'MAIN & RIVAL IMPERIAL IDEOLOGIES', HST9.sky);
  // Top MAIN pill bar
  const mTags = [['M', 'Militarism', '#EF4444'], ['A', 'Alliances', '#38BDF8'], ['I', 'Imperialism', '#F5B731'], ['N', 'Nationalism', '#A78BFA']];
  const mBoxes = mTags.map(([ch, nm, col], i) => {
    const x = -318 + i * 162;
    return ep1Box(ideoP, x, -142, 150, 62, ch + ' · ' + nm, null, { fill: 'rgba(255,255,255,0.06)', stroke: col, tCol: col, tSize: 15.5 });
  });
  // Left Germany Weltpolitik
  E('rect', { x: -318, y: -62, width: 304, height: 254, rx: 14, fill: 'rgba(239,68,68,0.14)', stroke: HST9.bad, 'stroke-width': 2.5 }, ideoP);
  T(ideoP, -166, -28, 'GERMANY: WELTPOLITIK', { size: 18, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(ideoP, -166, 2, 'Kaiser Wilhelm II (1888)', { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(ideoP, -166, 34, '• Dismissed Bismarck (1890)', { size: 15, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
  T(ideoP, -166, 66, '• “World Policy”: overseas', { size: 15, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
  T(ideoP, -166, 92, '  colonies + global battle fleet', { size: 15, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
  ep1Box(ideoP, -292, 118, 252, 54, '“A PLACE IN THE SUN”', 'Aggressive imperial ideology', { fill: 'rgba(15,23,42,0.9)', stroke: HST9.gold, tCol: '#FFE45C', sCol: '#CBD5E1', tSize: 16, sSize: 13.5 });

  // Right Britain Two-Power Standard
  E('rect', { x: 14, y: -62, width: 304, height: 254, rx: 14, fill: 'rgba(56,189,248,0.14)', stroke: HST9.sky, 'stroke-width': 2.5 }, ideoP);
  T(ideoP, 166, -28, 'BRITAIN: MARITIME EMPIRE', { size: 17.5, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(ideoP, 166, 2, 'Two-Power Standard', { size: 16, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });
  T(ideoP, 166, 34, '• Royal Navy larger than next', { size: 15, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
  T(ideoP, 166, 60, '  TWO biggest navies combined', { size: 15, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
  T(ideoP, 166, 92, '• Defend global trade & empire', { size: 15, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
  ep1Box(ideoP, 40, 118, 252, 54, 'DIRECT IDEOLOGY CLASH', 'German fleet alarmed London!', { fill: 'rgba(15,23,42,0.9)', stroke: HST9.sky, tCol: '#38BDF8', sCol: '#CBD5E1', tSize: 15.5, sSize: 13.5 });

  /* 3. Two Kinds of Nationalism ('nation') */
  const natP = ep1Panel(d.fg, 710, 440, 'NATIONALISM PULLED EUROPE TWO WAYS', HST9.violet);
  E('rect', { x: -318, y: -136, width: 304, height: 326, rx: 14, fill: 'rgba(86,214,155,0.12)', stroke: HST9.good, 'stroke-width': 2.5 }, natP);
  T(natP, -166, -100, '1. UNIFYING / AGGRESSIVE', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B' });
  // Inward pulling arrows
  const uniL = arrow(natP, -276, -34, -214, -34, { color: HST9.good, width: 5, head: 12 });
  const uniR = arrow(natP, -56, -34, -118, -34, { color: HST9.good, width: 5, head: 12 });
  E('circle', { cx: -166, cy: -34, r: 34, fill: 'rgba(86,214,155,0.28)', stroke: HST9.good, 'stroke-width': 3 }, natP);
  T(natP, -166, -28, 'BOND', { size: 15, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  ep1Box(natP, -296, 22, 260, 66, 'GERMANY (unified 1871)', 'Intense pride & imperial ambition', { stroke: HST9.good, tCol: '#FFE45C', tSize: 16, sSize: 13.5 });
  ep1Box(natP, -296, 102, 260, 66, 'SERBIA: “GREATER SERBIA”', 'Dream to unite all South Slavs', { stroke: HST9.good, tCol: '#56D69B', tSize: 16, sSize: 13.5 });

  E('rect', { x: 14, y: -136, width: 304, height: 326, rx: 14, fill: 'rgba(239,68,68,0.12)', stroke: HST9.bad, 'stroke-width': 2.5 }, natP);
  T(natP, 166, -100, '2. CENTRIFUGAL (SPLITTING)', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  // Outward splitting arrows
  const cenL = arrow(natP, 128, -34, 62, -34, { color: HST9.bad, width: 5, head: 12 });
  const cenR = arrow(natP, 204, -34, 270, -34, { color: HST9.bad, width: 5, head: 12 });
  E('circle', { cx: 166, cy: -34, r: 34, fill: 'rgba(239,68,68,0.28)', stroke: HST9.bad, 'stroke-width': 3 }, natP);
  T(natP, 166, -28, 'SPLIT', { size: 15, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  ep1Box(natP, 36, 22, 260, 66, 'AUSTRIA-HUNGARY', 'Multi-ethnic Habsburg Empire', { stroke: HST9.bad, tCol: '#FCA5A5', tSize: 16, sSize: 13.5 });
  ep1Box(natP, 36, 102, 260, 66, 'Czechs · Poles · Croats · Serbs', 'Vienna feared total collapse!', { stroke: HST9.bad, tCol: '#FFE45C', tSize: 14.5, sSize: 13.5 });

  /* 4. SHOWPIECE Part 1: Triple Alliance (1882) ('tripleA') */
  const taP = ep1Panel(d.fg, 710, 440, 'CAMP 1: TRIPLE ALLIANCE (1882)', HST9.bad);
  const taDE = ep1Box(taP, -304, -124, 186, 84, 'GERMANY', 'Dual Alliance (1879)', { stroke: HST9.bad, tCol: '#FFFFFF', sCol: '#FCA5A5', tSize: 19, sSize: 13.5 });
  const taAH = ep1Box(taP, -93, -124, 186, 84, 'AUSTRIA-HUNGARY', 'Dual Alliance (1879)', { stroke: HST9.bad, tCol: '#FFFFFF', sCol: '#FCA5A5', tSize: 16.5, sSize: 13.5 });
  const taIT = ep1Box(taP, 118, -124, 186, 84, 'ITALY (1882)', 'Escape clause!', { stroke: HST9.gold, dash: '6 4', tCol: '#FFE45C', sCol: '#FDE68A', tSize: 18, sSize: 13.5 });
  E('line', { x1: -118, y1: -82, x2: -93, y2: -82, stroke: HST9.bad, 'stroke-width': 5 }, taP);
  E('line', { x1: 93, y1: -82, x2: 118, y2: -82, stroke: HST9.gold, 'stroke-width': 4, 'stroke-dasharray': '6 4' }, taP);
  ep1Box(taP, -304, -14, 608, 92, 'FORMAL MILITARY DEFENCE TREATY → CENTRAL POWERS', 'Germany + Austria-Hungary fought together in 1914', { fill: 'rgba(239,68,68,0.16)', stroke: HST9.bad, tCol: '#FCA5A5', sCol: '#FFFFFF', tSize: 17.5, sSize: 15.5 });
  const taNote = ep1Box(taP, -304, 96, 608, 86, 'ITALY’S 1914 PLOT TWIST: STAYED NEUTRAL!', 'Claimed Austria-Hungary was aggressor · Joined the Allies in 1915', { fill: 'rgba(245,183,49,0.16)', stroke: HST9.gold, tCol: '#FFE45C', sCol: '#F8FAFC', tSize: 18, sSize: 15 });

  /* 5. SHOWPIECE Part 2: Triple Entente (1907) ('tripleE') */
  const teP = ep1Panel(d.fg, 710, 440, 'CAMP 2: TRIPLE ENTENTE (1907)', HST9.sky);
  const teUK = ep1Box(teP, -304, -124, 186, 84, 'BRITAIN', 'Allied Powers (1914)', { stroke: HST9.sky, tCol: '#FFFFFF', sCol: '#7DD3FC', tSize: 19, sSize: 13.5 });
  const teFR = ep1Box(teP, -93, -124, 186, 84, 'FRANCE', 'Allied Powers (1914)', { stroke: HST9.sky, tCol: '#FFFFFF', sCol: '#7DD3FC', tSize: 19, sSize: 13.5 });
  const teRU = ep1Box(teP, 118, -124, 186, 84, 'RUSSIA', 'Allied Powers (1914)', { stroke: HST9.sky, tCol: '#FFFFFF', sCol: '#7DD3FC', tSize: 19, sSize: 13.5 });
  // Three step pills
  const eStep1 = ep1Box(teP, -304, -18, 194, 78, '1894', 'Franco-Russian Alliance', { fill: 'rgba(56,189,248,0.14)', stroke: HST9.sky, tCol: '#FFE45C', sCol: '#F8FAFC', tSize: 18, sSize: 13.5 });
  const eStep2 = ep1Box(teP, -97, -18, 194, 78, '1904', 'Entente Cordiale (UK–FR)', { fill: 'rgba(56,189,248,0.14)', stroke: HST9.sky, tCol: '#FFE45C', sCol: '#F8FAFC', tSize: 18, sSize: 13.5 });
  const eStep3 = ep1Box(teP, 110, -18, 194, 78, '1907', 'Anglo-Russian Entente', { fill: 'rgba(56,189,248,0.14)', stroke: HST9.sky, tCol: '#FFE45C', sCol: '#F8FAFC', tSize: 18, sSize: 13.5 });
  const teNote = ep1Box(teP, -304, 82, 608, 100, 'ENTENTE = “FRIENDLY UNDERSTANDING”', 'Britain had NO automatic legal obligation to fight — looser than a treaty!', { fill: 'rgba(86,214,155,0.16)', stroke: HST9.good, tCol: '#56D69B', sCol: '#FFFFFF', tSize: 18.5, sSize: 15.5 });

  /* 6. Two Armed Camps + Tripwires ('tripwires') */
  const twP = ep1Panel(d.fg, 710, 444, 'EUROPE’S TWO ARMED CAMPS & TRIPWIRES (1914)', HST9.gold);
  // Entente box left
  E('rect', { x: -322, y: -134, width: 288, height: 166, rx: 14, fill: 'rgba(56,189,248,0.12)', stroke: HST9.sky, 'stroke-width': 2.5 }, twP);
  T(twP, -178, -104, 'TRIPLE ENTENTE (1907)', { size: 16.5, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  ep1Box(twP, -306, -86, 120, 42, 'Britain', null, { stroke: HST9.sky, tSize: 16 });
  ep1Box(twP, -170, -86, 120, 42, 'France', null, { stroke: HST9.sky, tSize: 16 });
  ep1Box(twP, -238, -28, 120, 42, 'Russia', null, { stroke: HST9.sky, tSize: 16 });

  // VS badge
  T(twP, 0, -48, 'VS', { size: 22, weight: 800, anchor: 'middle', fill: HST9.bad });
  E('line', { x1: -32, y1: -58, x2: 32, y2: -58, stroke: HST9.bad, 'stroke-width': 2.5, 'stroke-dasharray': '5 4' }, twP);

  // Alliance box right
  E('rect', { x: 34, y: -134, width: 288, height: 166, rx: 14, fill: 'rgba(239,68,68,0.12)', stroke: HST9.bad, 'stroke-width': 2.5 }, twP);
  T(twP, 178, -104, 'TRIPLE ALLIANCE (1882)', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  ep1Box(twP, 50, -86, 120, 42, 'Germany', null, { stroke: HST9.bad, tSize: 16 });
  ep1Box(twP, 186, -86, 120, 42, 'Austria-H.', null, { stroke: HST9.bad, tSize: 15.5 });
  ep1Box(twP, 88, -28, 180, 42, 'Italy (neutral 1914)', null, { stroke: HST9.gold, dash: '5 4', tCol: '#FFE45C', tSize: 14.5 });

  // Smaller Tripwires row
  const wireBel = arrow(twP, -246, 36, -220, 106, { color: HST9.good, width: 4, head: 10 });
  const wireSer = arrow(twP, -135, 36, 48, 106, { color: HST9.sky, width: 4, head: 10 });
  const wireBal = arrow(twP, 224, 36, 192, 106, { color: HST9.bad, width: 4, head: 10 });
  ep1Box(twP, -322, 110, 290, 74, 'BELGIUM (1839 Treaty)', 'Britain guaranteed neutrality!', { fill: 'rgba(86,214,155,0.16)', stroke: HST9.good, tCol: '#56D69B', sCol: '#FFFFFF', tSize: 16.5, sSize: 14 });
  ep1Box(twP, 20, 110, 302, 74, 'SERBIA (Slavic Ally)', 'Backed by Russia · Balkan clash zone!', { fill: 'rgba(245,183,49,0.14)', stroke: HST9.gold, tCol: '#FFE45C', sCol: '#FFFFFF', tSize: 16.5, sSize: 14 });

  /* 7. Worked Example 1: Encirclement ('encircle') */
  const encP = ep1Panel(d.fg, 710, 440, 'WHY GERMANY FEARED “ENCIRCLEMENT”', HST9.bad);
  ep1Box(encP, -96, -130, 192, 62, 'BRITAIN', 'Controls North Sea', { stroke: HST9.sky, tCol: '#38BDF8', tSize: 17, sSize: 13.5 });
  ep1Box(encP, -310, -28, 158, 86, 'FRANCE', 'Western border\n(1894 ally)', { stroke: HST9.sky, tCol: '#FFFFFF', tSize: 18, sSize: 13 });
  ep1Box(encP, 152, -28, 158, 86, 'RUSSIA', 'Eastern border\n(1894 ally)', { stroke: HST9.sky, tCol: '#FFFFFF', tSize: 18, sSize: 13 });
  const gerMid = ep1Box(encP, -92, -32, 184, 94, 'GERMANY', 'Einkreisung!', { fill: 'rgba(239,68,68,0.24)', stroke: HST9.bad, tCol: '#FFE45C', sCol: '#FCA5A5', tSize: 20, sSize: 15 });
  const aTop = arrow(encP, 0, -64, 0, -34, { color: HST9.bad, width: 4.5, head: 10 });
  const aLeft = arrow(encP, -148, 15, -96, 15, { color: HST9.bad, width: 4.5, head: 10 });
  const aRight = arrow(encP, 148, 15, 96, 15, { color: HST9.bad, width: 4.5, head: 10 });
  ep1Box(encP, -310, 92, 620, 90, 'IMPACT ON GERMAN POLICY: FEAR OF A TWO-FRONT WAR', 'Tightened reliance on Austria-Hungary + pre-emptive military plans!', { fill: 'rgba(245,183,49,0.14)', stroke: HST9.gold, tCol: '#FFE45C', sCol: '#FFFFFF', tSize: 17, sSize: 15 });

  /* 8. Worked Example 2: Why Entente didn't legally force Britain ('ententeex') */
  const exP = hst9Steps(d.fg, 'WHY THE ENTENTE DID NOT LEGALLY FORCE BRITAIN', [
    ['COLONIAL', '1904 & 1907 settled **Egypt, Morocco & Persia**'],
    ['NO DUTY', '**Friendly understanding** — no automatic war pact'],
    ['PRESSURE', 'Informal **Anglo-French staff talks** built expectations'],
    ['TRIGGER', 'German invasion of **Belgium** (1839 Treaty of London)!'],
  ], { w: 720, stroke: HST9.sky });

  /* 9. Meera's Locked-in Wrap ('meerafix') */
  const fixC = hst9Card(d.fg,
    '**MEERA’S ALLIANCE CHECKLIST — FIXED!**\n•  **Triple Alliance (1882)**: Germany, Austria-Hungary, Italy (**neutral 1914!**)\n•  **Triple Entente (1907)**: Britain, France, Russia (**friendly understanding**)\n•  Smaller **tripwires** (**Serbia** & **Belgium**) wired local quarrels to Great Powers!',
    { w: 704, size: 22, stroke: HST9.good, tab: 'BLOCS LOCKED IN', tabCol: '#15803D', boldFill: '#FFE45C' });

  /* Shots */
  d.shot(0, { set: 'room', cast: { mr_hall: { x: 195, y: 475, s: 0.94, mood: 'happy' } } })
    .shot(at('ideology') - 0.05, { set: 'stage', cast: { lens9: { x: 195, y: 460, s: 0.95, mood: 'happy' } } })
    .shot(at('nation') - 0.05, { set: 'stage', cast: { seal: { x: 195, y: 460, s: 0.95, mood: 'neutral' } } })
    .shot(at('tripleA') - 0.05, { set: 'stage', cast: { ledger: { x: 195, y: 460, s: 0.95, mood: 'happy' } } })
    .shot(at('tripleE') - 0.05, { set: 'stage', cast: { ledger: { x: 195, y: 460, s: 0.95, mood: 'smug' } } })
    .shot(at('tripwires') - 0.05, { set: 'stage', cast: { seal: { x: 195, y: 460, s: 0.95, mood: 'happy' } } })
    .shot(at('encircle') - 0.05, { set: 'stage', cast: { lens9: { x: 195, y: 460, s: 0.95, mood: 'shock' } } })
    .shot(at('ententeex') - 0.05, { set: 'room', cast: { mr_hall: { x: 195, y: 475, s: 0.94, mood: 'happy' } } })
    .shot(at('meerafix') - 0.05, { set: 'room', cast: { meera: { x: 195, y: 475, s: 0.94, mood: 'happy' } } });

  d.pop(puzP, at('puzzle') + 0.05, end('puzzle') + 0.2, 775, 385);
  d.pop(ideoP, at('ideology') + 0.05, end('ideology') + 0.2, 775, 385);
  d.pop(natP, at('nation') + 0.05, end('nation') + 0.2, 775, 385);
  d.pop(taP, at('tripleA') + 0.05, end('tripleA') + 0.2, 775, 385);
  d.pop(teP, at('tripleE') + 0.05, end('tripleE') + 0.2, 775, 385);
  d.pop(twP, at('tripwires') + 0.05, end('tripwires') + 0.2, 775, 385);
  d.pop(encP, at('encircle') + 0.05, end('encircle') + 0.2, 775, 385);
  d.pop(exP, at('ententeex') + 0.05, end('ententeex') + 0.2, 775, 385);
  d.pop(fixC, at('meerafix') + 0.05, Infinity, 775, 380);

  return t => {
    d.upd(t);
    vsArr.set(P(t, mid('puzzle', 0.22), 0.4, easeOut));
    op(puzAns, P(t, mid('puzzle', 0.56), 0.35, pop));
    mBoxes.forEach((b, i) => op(b, P(t, mid('ideology', 0.06 + i * 0.09), 0.22, pop)));
    uniL.set(P(t, mid('nation', 0.22), 0.35, easeOut));
    uniR.set(P(t, mid('nation', 0.22), 0.35, easeOut));
    cenL.set(P(t, mid('nation', 0.55), 0.35, easeOut));
    cenR.set(P(t, mid('nation', 0.55), 0.35, easeOut));
    op(taDE, P(t, mid('tripleA', 0.05), 0.22, pop));
    op(taAH, P(t, mid('tripleA', 0.14), 0.22, pop));
    op(taIT, P(t, mid('tripleA', 0.28), 0.24, pop));
    op(taNote, P(t, mid('tripleA', 0.55), 0.28, pop));
    op(teUK, P(t, mid('tripleE', 0.05), 0.22, pop));
    op(teFR, P(t, mid('tripleE', 0.12), 0.22, pop));
    op(teRU, P(t, mid('tripleE', 0.20), 0.22, pop));
    op(eStep1, P(t, mid('tripleE', 0.28), 0.22, pop));
    op(eStep2, P(t, mid('tripleE', 0.38), 0.22, pop));
    op(eStep3, P(t, mid('tripleE', 0.48), 0.22, pop));
    op(teNote, P(t, mid('tripleE', 0.62), 0.28, pop));
    wireBel.set(P(t, mid('tripwires', 0.45), 0.4, easeOut));
    wireSer.set(P(t, mid('tripwires', 0.25), 0.4, easeOut));
    wireBal.set(P(t, mid('tripwires', 0.32), 0.4, easeOut));
    const ep = P(t, mid('encircle', 0.25), 0.45, easeOut);
    aTop.set(ep); aLeft.set(ep); aRight.set(ep);
    tr(gerMid, 0, Math.sin(t * 6) * 2 * ep);
    exP.step(P(t, mid('ententeex', 0.06), 0.2, linear) + P(t, mid('ententeex', 0.28), 0.2, linear) + P(t, mid('ententeex', 0.52), 0.2, linear) + P(t, mid('ententeex', 0.72), 0.2, linear));
  };
});
