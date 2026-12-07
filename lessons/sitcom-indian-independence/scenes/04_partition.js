/* Scene 4: 1947 Independence & Partition.
   Respectful Year 9 pacing covering:
   1947 contrast discovery puzzle -> Congress vs Muslim League deadlock (hst9Compare) ->
   1946 Cabinet Mission collapse & Direct Action Day (16 Aug 1946) ->
   SHOWPIECE: Mountbatten Plan (June 1947) 10-month rush & Sir Cyril Radcliffe's 5-week Punjab/Bengal map ->
   14-15-17 August 1947 independence & delayed secret border reveal ->
   Human cost (10-15M displaced, 500,000-1M+ killed, Gandhi fasting in Calcutta, Jan 1948 assassination) ->
   Worked Example: 2 reasons Partition turned so violent -> Meera's C-D-M-R chain. */
scene('partition', S => {
  const { at, end, mid } = S;
  const d = hst9Director(S);

  d.add('room', hst9Room(d.bg));
  d.add('stage', hst9StageBg(d.bg));
  d.who('meera'); d.who('mr_hall'); d.who('ledger'); d.who('lens9'); d.who('seal');

  /* 1. Discovery Puzzle ('puzzle') */
  const puzP = ep4Panel(d.fg, 710, 440, 'DISCOVERY: WHY DID FREEDOM END IN PARTITION?', HST9.gold);
  ep4Box(puzP, -318, -132, 300, 164, 'GANDHI’S 30-YEAR DREAM', 'A single, united, peaceful,\nindependent India where all\ncommunities lived together', { fill: 'rgba(86,214,155,0.14)', stroke: HST9.good, tCol: '#56D69B', sCol: '#F8FAFC', tSize: 17, sSize: 14 });
  ep4Box(puzP, 18, -132, 300, 164, '14–15 AUGUST 1947', 'Subcontinent sliced in two\namid horrific violence —\nGandhi fasted in Calcutta!', { fill: 'rgba(239,68,68,0.16)', stroke: HST9.bad, tCol: '#FCA5A5', sCol: '#FFFFFF', tSize: 17, sSize: 14 });
  ep4Box(puzP, -318, 56, 636, 128, 'HOW DID DECOLONISATION BECOME A HUMANITARIAN TRAGEDY?', 'Deepening political distrust, 1946 riots, and a hurried British exit\ncollided across two religiously mixed provinces...', { fill: 'rgba(245,183,49,0.14)', stroke: HST9.gold, tCol: '#FFE45C', sCol: '#F8FAFC', tSize: 16.5, sSize: 14.5 });

  /* 2. Communal Deadlock ('deadlock') */
  const deadP = hst9Compare(d.fg, {
    title: 'CONGRESS (NEHRU & GANDHI)',
    col: HST9.sky,
    body: '• Wanted a **single, secular, united India**\n• Strong central government\n• Claimed to represent all Indians regardless of religion',
  }, {
    title: 'MUSLIM LEAGUE (JINNAH)',
    col: HST9.gold,
    body: '• Muslims were **~25%** of the population\n• Feared being **permanently outvoted** in a Hindu-majority state\n• Demanded autonomy or **Pakistan**',
  }, { w: 720 });

  /* 3. Cabinet Mission & Direct Action Day ('direct') */
  const dirP = ep4Panel(d.fg, 710, 440, '1946: CABINET MISSION COLLAPSE & DIRECT ACTION DAY', HST9.bad);
  ep4Box(dirP, -318, -132, 294, 174, 'CABINET MISSION (1946)', 'Britain’s last compromise\nfor a loose united Indian\nfederation — COLLAPSED\nover central vs provincial power!', { fill: 'rgba(245,183,49,0.14)', stroke: HST9.gold, tCol: '#FFE45C', sCol: '#F8FAFC', tSize: 16.5, sSize: 13.5 });
  const dArr = arrow(dirP, -18, -45, 22, -45, { color: HST9.bad, width: 5, head: 12 });
  ep4Box(dirP, 26, -132, 292, 174, 'DIRECT ACTION DAY', '16 August 1946 (called by\nJinnah): horrific communal\nriots killed 4,000+ in\nCalcutta within days!', { fill: 'rgba(239,68,68,0.18)', stroke: HST9.bad, tCol: '#FCA5A5', sCol: '#FFFFFF', tSize: 17, sSize: 13.5 });
  ep4Box(dirP, -318, 66, 636, 118, 'VIOLENCE SPREAD TO BENGAL, BIHAR & PUNJAB', 'Convinced many British & Indian leaders that a united India risked full civil war.', { fill: 'rgba(239,68,68,0.12)', stroke: HST9.bad, tCol: '#FFE45C', sCol: '#F8FAFC', tSize: 17, sSize: 14.5 });

  /* 4. SHOWPIECE: Mountbatten Plan & Radcliffe Line ('mountbatten') */
  const mntP = ep4Panel(d.fg, 710, 444, 'MOUNTBATTEN’S RUSH & THE 5-WEEK RADCLIFFE LINE', HST9.bad);
  // Top: 10-month timeline acceleration bar
  E('rect', { x: -318, y: -136, width: 636, height: 104, rx: 14, fill: 'rgba(245,183,49,0.12)', stroke: HST9.gold, 'stroke-width': 2.5 }, mntP);
  T(mntP, 0, -108, 'JUNE 1947 MOUNTBATTEN PLAN: EXIT PULLED 10 MONTHS FORWARD!', { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  ep4Box(mntP, 138, -94, 162, 48, 'JUNE 1948', 'Original deadline', { fill: 'rgba(15,23,42,0.7)', stroke: '#64748B', tCol: '#94A3B8', sCol: '#94A3B8', tSize: 15, sSize: 11.5 });
  const rushArr = arrow(mntP, 132, -70, -118, -70, { color: '#EF4444', width: 6, head: 14 });
  T(mntP, 8, -78, '−10 MONTHS!', { size: 16, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  ep4Box(mntP, -300, -94, 176, 48, 'AUGUST 1947', 'New rushed exit!', { fill: 'rgba(239,68,68,0.22)', stroke: HST9.bad, tCol: '#FFE45C', sCol: '#FFFFFF', tSize: 15, sSize: 11.5 });

  // Bottom left: Sir Cyril Radcliffe card
  ep4Box(mntP, -318, -14, 304, 202, 'SIR CYRIL RADCLIFFE', '• British barrister who had\n  NEVER VISITED INDIA!\n• Given barely 5 WEEKS\n  & outdated maps\n• Task: slice mixed provinces', { fill: 'rgba(239,68,68,0.14)', stroke: HST9.bad, tCol: '#FCA5A5', sCol: '#F8FAFC', tSize: 17, sSize: 13.5 });

  // Bottom right: Schematic of Punjab (west) & Bengal (east) sliced
  E('rect', { x: 14, y: -14, width: 304, height: 202, rx: 14, fill: '#0F2940', stroke: HST9.sky, 'stroke-width': 2.5 }, mntP);
  T(mntP, 166, 16, 'TWO MIXED PROVINCES SLICED', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Punjab box (west)
  E('rect', { x: 34, y: 34, width: 118, height: 110, rx: 10, fill: 'rgba(56,189,248,0.16)', stroke: HST9.sky, 'stroke-width': 2 }, mntP);
  T(mntP, 93, 62, 'PUNJAB', { size: 16, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(mntP, 93, 130, 'West Pak | India', { size: 12, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  const cutP = E('line', { x1: 93, y1: 38, x2: 93, y2: 38, stroke: '#EF4444', 'stroke-width': 4, 'stroke-dasharray': '7 4' }, mntP);
  // Bengal box (east)
  E('rect', { x: 178, y: 34, width: 118, height: 110, rx: 10, fill: 'rgba(86,214,155,0.16)', stroke: HST9.good, 'stroke-width': 2 }, mntP);
  T(mntP, 237, 62, 'BENGAL', { size: 16, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(mntP, 237, 130, 'India | East Pak', { size: 12, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  const cutB = E('line', { x1: 237, y1: 38, x2: 237, y2: 38, stroke: '#EF4444', 'stroke-width': 4, 'stroke-dasharray': '7 4' }, mntP);
  T(mntP, 166, 172, 'Red line = Radcliffe Line (1947)', { size: 13.5, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });

  /* 5. 14–15–17 August 1947 Dates ('dates') */
  const datP = ep4Panel(d.fg, 710, 440, 'AUGUST 1947: TWO NEW STATES & A SECRET BORDER', HST9.gold);
  const d14 = ep4Box(datP, -320, -132, 200, 186, '14 AUGUST 1947', 'PAKISTAN\nWest & East Pakistan\nLed by Muhammad\nAli Jinnah', { fill: 'rgba(86,214,155,0.14)', stroke: HST9.good, tCol: '#56D69B', sCol: '#F8FAFC', tSize: 16.5, sSize: 13.5 });
  const d15 = ep4Box(datP, -100, -132, 200, 186, '15 AUGUST 1947', 'INDIA\nIndependent nation\nFirst PM: Jawaharlal\nNehru', { fill: 'rgba(56,189,248,0.14)', stroke: HST9.sky, tCol: '#38BDF8', sCol: '#F8FAFC', tSize: 16.5, sSize: 13.5 });
  const d17 = ep4Box(datP, 120, -132, 200, 186, '17 AUGUST 1947', 'BORDER PUBLISHED!\n2 days AFTER freedom\nso Britain avoided\nhandover blame!', { fill: 'rgba(239,68,68,0.18)', stroke: HST9.bad, tCol: '#FCA5A5', sCol: '#FFFFFF', tSize: 16.5, sSize: 13 });
  ep4Box(datP, -320, 74, 640, 110, 'OVERNIGHT SHOCK FOR MILLIONS OF FAMILIES', 'Countless villages discovered on 17 August they were stranded\non the “wrong” side of a brand-new international frontier!', { fill: 'rgba(245,183,49,0.14)', stroke: HST9.gold, tCol: '#FFE45C', sCol: '#FFFFFF', tSize: 17, sSize: 14.5 });

  /* 6. Human Cost & Gandhi ('cost') */
  const cstP = ep4Panel(d.fg, 710, 440, 'THE HUMAN COST OF PARTITION (1947–1948)', HST9.bad);
  ep4Box(cstP, -318, -132, 302, 148, '10 TO 15 MILLION', 'Hindus, Muslims & Sikhs\ndisplaced — the largest\nmass migration in\nmodern history', { fill: 'rgba(245,183,49,0.14)', stroke: HST9.gold, tCol: '#FFE45C', sCol: '#F8FAFC', tSize: 20, sSize: 13.5 });
  ep4Box(cstP, 16, -132, 302, 148, '500,000 TO 1M+ DEAD', 'Killed in devastating\ncommunal violence across\nthe newly drawn borders', { fill: 'rgba(239,68,68,0.16)', stroke: HST9.bad, tCol: '#FCA5A5', sCol: '#FFFFFF', tSize: 19, sSize: 13.5 });
  ep4Box(cstP, -318, 36, 636, 148, 'GANDHI’S FINAL MONTHS', 'Refused to celebrate in Delhi — instead fasted in Calcutta to calm riots.\nAssassinated in January 1948 by Hindu extremist Nathuram Godse.', { fill: 'rgba(167,139,250,0.14)', stroke: HST9.violet, tCol: '#C4B5FD', sCol: '#F8FAFC', tSize: 17.5, sSize: 14.5 });

  /* 7. Worked Example: 2 Reasons Partition Turned Violent ('whyviol') */
  const violS = hst9Steps(d.fg, 'WHY DID PARTITION TURN SO VIOLENT IN 1947?', [
    ['1. RUSHED', 'Mountbatten cut **10 mos**; Radcliffe **5 wks**'],
    ['2. SECRET', 'Border published **17 Aug** (2 days late)'],
    ['3. RIOTS', 'Communal hatred since **16 Aug 1946**'],
    ['4. SECURITY', 'Dividing armies left **10–15M** unprotected'],
  ], { w: 720, stroke: HST9.bad });

  /* 8. C-D-M-R Chain ('cdmr') */
  const cdmrC = hst9Card(d.fg,
    '**MEERA’S 1946–47 CHAIN: C–D–M–R LOCKED IN!**\n•  **C**abinet Mission Plan fails (**1946**)\n•  **D**irect Action Day riots (**16 August 1946**, Calcutta 4,000+ dead)\n•  **M**ountbatten Plan rushes exit (**June 1947**, −10 months)\n•  **R**adcliffe Line splits **Punjab & Bengal** (**14–15–17 August 1947**)!',
    { w: 706, size: 21, stroke: HST9.good, tab: 'C–D–M–R LOCKED', tabCol: '#15803D', boldFill: '#FFE45C' });

  /* Shots */
  d.shot(0, { set: 'room', cast: { mr_hall: { x: 195, y: 475, s: 0.94, mood: 'sad' } } })
    .shot(at('deadlock') - 0.05, { set: 'stage', cast: { seal: { x: 195, y: 460, s: 0.95, mood: 'neutral' } } })
    .shot(at('direct') - 0.05, { set: 'stage', cast: { ledger: { x: 195, y: 460, s: 0.95, mood: 'sad' } } })
    .shot(at('mountbatten') - 0.05, { set: 'stage', cast: { lens9: { x: 195, y: 460, s: 0.95, mood: 'shock' } } })
    .shot(at('dates') - 0.05, { set: 'stage', cast: { ledger: { x: 195, y: 460, s: 0.95, mood: 'shock' } } })
    .shot(at('cost') - 0.05, { set: 'room', cast: { mr_hall: { x: 195, y: 475, s: 0.94, mood: 'sad' } } })
    .shot(at('whyviol') - 0.05, { set: 'stage', cast: { seal: { x: 195, y: 460, s: 0.95, mood: 'neutral' } } })
    .shot(at('cdmr') - 0.05, { set: 'room', cast: { meera: { x: 195, y: 475, s: 0.94, mood: 'happy' } } });

  d.pop(puzP, at('puzzle') + 0.05, end('puzzle') + 0.2, 775, 385);
  d.pop(deadP, at('deadlock') + 0.05, end('deadlock') + 0.2, 775, 385);
  d.pop(dirP, at('direct') + 0.05, end('direct') + 0.2, 775, 385);
  d.pop(mntP, at('mountbatten') + 0.05, end('mountbatten') + 0.2, 775, 385);
  d.pop(datP, at('dates') + 0.05, end('dates') + 0.2, 775, 385);
  d.pop(cstP, at('cost') + 0.05, end('cost') + 0.2, 775, 385);
  d.pop(violS, at('whyviol') + 0.05, end('whyviol') + 0.2, 775, 385);
  d.pop(cdmrC, at('cdmr') + 0.05, Infinity, 775, 380);

  return t => {
    d.upd(t);
    dArr.set(P(t, mid('direct', 0.36), 0.35, easeOut));
    rushArr.set(P(t, mid('mountbatten', 0.24), 0.45, easeOut));
    const cp = P(t, mid('mountbatten', 0.62), 0.5, easeOut);
    attr(cutP, 'y2', lerp(38, 114, cp));
    attr(cutB, 'y2', lerp(38, 114, cp));
    [d14, d15, d17].forEach((b, i) => op(b, P(t, mid('dates', 0.06 + i * 0.28), 0.24, pop)));
    violS.step(P(t, mid('whyviol', 0.06), 0.2, linear) + P(t, mid('whyviol', 0.28), 0.2, linear) + P(t, mid('whyviol', 0.52), 0.2, linear) + P(t, mid('whyviol', 0.74), 0.2, linear));
  };
});
