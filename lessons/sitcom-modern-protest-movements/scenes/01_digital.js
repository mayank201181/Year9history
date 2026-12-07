/* Scene 1: 21st-century digital & youth protests.
   Greta Thunberg 2018-2019 puzzle -> SHOWPIECE animated ep7Phone + Fridays for Future & #MeToo ->
   BLM 2013/2020 citizen journalism & Arab Spring/Hong Kong encrypted apps ->
   hst9Compare 20th-century mass organisations vs 21st-century digital networks ->
   Paired strengths vs limits (1-3 & 4-5 including slacktivism & surveillance) ->
   Zeynep Tufekci's tactical freeze balance scale -> Worked example verdict -> Meera fix card. */
scene('digital', S => {
  const { at, end, mid } = S;
  const d = hst9Director(S);

  d.add('room', hst9Room(d.bg));
  d.add('stage', hst9StageBg(d.bg));
  d.who('meera'); d.who('mr_hall'); d.who('ledger'); d.who('lens9'); d.who('seal');

  // 1. Discovery Puzzle ('puzzle')
  const puzP = ep7Panel(d.fg, 710, 444, 'DISCOVERY: ONE SIGN → 4 MILLION MARCHERS', HST9.gold);
  ep7Box(puzP, -318, -142, 286, 152, 'AUGUST 2018 · SWEDEN', 'Greta Thunberg (age 15)\nHand-painted cardboard sign:\n“School strike for climate”', { fill: 'rgba(86,214,155,0.16)', stroke: HST9.good, tCol: '#56D69B', sCol: '#F8FAFC', tSize: 16.5, sSize: 14 });
  const pArr = arrow(puzP, -24, -66, 26, -66, { color: HST9.gold, width: 5 });
  const puzSep = ep7Box(puzP, 32, -142, 286, 152, 'SEPTEMBER 2019 (13 MO.)', '4,000,000+ marchers in\n150+ countries in ONE week!', { fill: 'rgba(56,189,248,0.16)', stroke: HST9.sky, tCol: '#38BDF8', sCol: '#F8FAFC', tSize: 16.5, sSize: 14 });
  const puzQ = ep7Box(puzP, -318, 32, 636, 154, 'THE PUZZLE: YET GLOBAL CARBON EMISSIONS KEPT RISING!', 'How could a movement grow that fast with NO political party —\nand why did viral speed alone NOT guarantee binding laws?', { fill: 'rgba(239,68,68,0.15)', stroke: HST9.bad, tCol: '#FFE45C', sCol: '#F8FAFC', tSize: 17, sSize: 15 });

  // 2. SHOWPIECE: Waves 1 & 2 ('waves1') — Animated ep7Phone + Fridays for Future & #MeToo
  const w1P = ep7Panel(d.fg, 710, 444, '21ST-CENTURY PROTEST WAVES (PART 1)', HST9.good);
  const wPhone = ep7Phone(w1P, 1.0); tr(wPhone, -220, 26);
  const wFff = ep7Box(w1P, -110, -136, 428, 152, 'FRIDAYS FOR FUTURE (2018–PRESENT)', '• Weekly school strikes & social livestreams\n• Non-voting youth gain moral urgency\n• Pressures governments at UN COP summits', { fill: 'rgba(86,214,155,0.15)', stroke: HST9.good, tCol: '#56D69B', sCol: '#F8FAFC', tSize: 16.5, sSize: 14, align: 'left' });
  const wMetoo = ep7Box(w1P, -110, 32, 428, 156, '#MeToo (TARANA BURKE 2006 → OCT 2017)', '• Founded 2006 for grassroots survivor support\n• Exploded globally Oct 2017 as a viral hashtag\n• Sparked workplace NDA legal reforms', { fill: 'rgba(240,106,138,0.16)', stroke: HST9.rose, tCol: '#FDA4AF', sCol: '#F8FAFC', tSize: 16.5, sSize: 14, align: 'left' });

  // 3. Waves 3 & 4 ('waves2') — BLM Citizen Journalism & Arab Spring / Hong Kong
  const w2P = ep7Panel(d.fg, 710, 444, '21ST-CENTURY PROTEST WAVES (PART 2)', HST9.sky);
  const wBlm = ep7Box(w2P, -318, -140, 636, 156, 'BLACK LIVES MATTER (2013 & MAY–JUNE 2020) · CITIZEN JOURNALISM', '• Eyewitness teenager filmed George Floyd’s murder on a smartphone\n• Instant video proof made official denial impossible\n• Sparked global solidarity rallies from London to Sydney!', { fill: 'rgba(245,183,49,0.14)', stroke: HST9.gold, tCol: '#FFE45C', sCol: '#F8FAFC', tSize: 16.5, sSize: 14.5, align: 'left' });
  const wDem = ep7Box(w2P, -318, 34, 636, 156, 'DIGITAL PRO-DEMOCRACY: ARAB SPRING (2010–11) & HONG KONG (2014/19)', '• Encrypted messaging (Telegram), AirDrop & crowd-sourced maps\n• Organised fast, decentralised marches without a single HQ\n• Adapted routes live to dodge riot police!', { fill: 'rgba(56,189,248,0.14)', stroke: HST9.sky, tCol: '#38BDF8', sCol: '#F8FAFC', tSize: 16.5, sSize: 14.5, align: 'left' });

  // 4. 20th-Century vs 21st-Century Comparison ('compare')
  const cmpG = hst9Compare(d.fg,
    { title: '20TH-CENTURY MASS ORGS', col: HST9.gold,
      body: '**INC · SCLC/NAACP · ANC/UDF**\n• Slower build: unions, churches\n• Clear leaders negotiate laws\n• High staying power in boycotts\n• Risk: banning or jailing leaders' },
    { title: '21ST-CENTURY DIGITAL', col: HST9.good,
      body: '**Climate Strikes · #MeToo · BLM**\n• Instant global smartphone reach\n• Citizen video exposes abuse live\n• Horizontal: no single leader\n• Risk: slacktivism & weak deals' },
    { w: 720 });

  // 5. Paired Strengths vs Limits 1-3 ('limits1')
  const lim1P = ep7Panel(d.fg, 710, 444, 'STRENGTHS vs MIRROR-IMAGE LIMITS (1–3)', HST9.gold);
  const rows1 = [
    { y: -136, k: 'SPEED & COST', good: 'Millions reached in hours', bad: 'Short spans when algorithms shift' },
    { y: -22, k: 'GATEKEEPERS', good: 'Eyewitness smartphone video', bad: 'Misinformation & echo chambers' },
    { y: 92, k: 'STRUCTURE', good: 'Leaderless: harder to arrest', bad: 'No spokespeople for binding deals' },
  ];
  const r1Gs = rows1.map(r => {
    const g = G(lim1P);
    E('rect', { x: -322, y: r.y, width: 644, height: 96, rx: 12, fill: 'rgba(30,41,59,0.9)', stroke: '#475569', 'stroke-width': 2 }, g);
    T(g, 0, r.y + 24, r.k, { size: 15, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    ep7Box(g, -310, r.y + 34, 304, 52, '✓  ' + r.good, '', { fill: 'rgba(86,214,155,0.16)', stroke: HST9.good, tCol: '#56D69B', tSize: 14 });
    ep7Box(g, 6, r.y + 34, 304, 52, '✗  ' + r.bad, '', { fill: 'rgba(239,68,68,0.16)', stroke: HST9.bad, tCol: '#FCA5A5', tSize: 14 });
    return g;
  });

  // 6. Paired Strengths vs Limits 4-5 ('limits2')
  const lim2P = ep7Panel(d.fg, 710, 444, 'STRENGTHS vs LIMITS (4–5): SLACKTIVISM & STATE TECH', HST9.bad);
  const bSlack = ep7Box(lim2P, -318, -140, 636, 154, '4. PARTICIPATION: LOW BARRIER  vs  SLACKTIVISM', '✓ Youth & isolated citizens join safely online\n✗ SLACKTIVISM (clicktivism): clicking “like” or reposting feels active\n   without imposing real economic or political costs!', { fill: 'rgba(245,183,49,0.14)', stroke: HST9.gold, tCol: '#FFE45C', sCol: '#F8FAFC', tSize: 16.5, sSize: 14.5, align: 'left' });
  const bState = ep7Box(lim2P, -318, 34, 636, 154, '5. STATE RESPONSE: ENCRYPTED APPS  vs  SURVEILLANCE', '✓ Encrypted tools help crowds adapt rapidly in real time\n✗ Governments counter with internet blackouts, censorship,\n   facial recognition & digital surveillance!', { fill: 'rgba(239,68,68,0.15)', stroke: HST9.bad, tCol: '#FCA5A5', sCol: '#F8FAFC', tSize: 16.5, sSize: 14.5, align: 'left' });

  // 7. Zeynep Tufekci's "Tactical Freeze" ('freeze')
  const frzP = ep7Panel(d.fg, 710, 444, 'ZEYNEP TUFEKCI’S “TACTICAL FREEZE”', HST9.violet);
  const fScale = ep7Scale(frzP, 'VIRAL SPEED', 'OFFLINE MUSCLE', HST9.sky, HST9.gold); tr(fScale, 0, -44);
  ep7Box(frzP, -318, 42, 636, 146, 'WHY VIRAL PROTESTS STALL WHEN GOVERNMENTS DON’T BUDGE', 'Digital tools scale overnight WITHOUT building slow decision committees,\nlegal funds, or local branches — so movements struggle to pivot tactics!', { fill: 'rgba(167,139,250,0.16)', stroke: HST9.violet, tCol: '#C4B5FD', sCol: '#F8FAFC', tSize: 16.5, sSize: 14.5 });

  // 8. Worked Example ('worked')
  const wrkP = hst9Steps(d.fg, 'WORKED EXAMPLE: “ARE DIGITAL PROTESTS UNBEATABLE?”', [
    ['STRENGTH', 'Instant global reach (**150+ countries**) & **citizen video proof**'],
    ['LIMIT 1', '**Slacktivism** & short attention spans fade before laws pass'],
    ['LIMIT 2', '**Leaderless** bargaining & state **censorship / blackouts**'],
    ['VERDICT', 'Brilliant for **awareness** — lasting laws still need **offline orgs**!'],
  ], { w: 720, stroke: HST9.good });

  // 9. Meera fix card ('meerafix')
  const fixC = hst9Card(d.fg,
    '**DIGITAL PROTEST LOCKED IN:**\n•  Name real waves: **Fridays for Future**, **#MeToo (Tarana Burke 2006/17)**, **BLM (2020)**, **Hong Kong**\n•  Pair every strength with its limit (**slacktivism** & **tactical freeze**)\n•  Viral hashtags spark **awareness**; sustained offline organising wins **laws**!',
    { w: 706, size: 21, stroke: HST9.good, tab: 'DIGITAL LOCKED IN', tabCol: '#15803D', boldFill: '#FFE45C' });

  /* Shots */
  d.shot(0, { set: 'room', cast: { mr_hall: { x: 195, y: 475, s: 0.94, mood: 'happy' } } })
    .shot(at('waves1') - 0.05, { set: 'stage', cast: { ledger: { x: 195, y: 460, s: 0.95, mood: 'happy' } } })
    .shot(at('waves2') - 0.05, { set: 'stage', cast: { lens9: { x: 195, y: 460, s: 0.95, mood: 'neutral' } } })
    .shot(at('compare') - 0.05, { set: 'stage', cast: { seal: { x: 195, y: 460, s: 0.95, mood: 'happy' } } })
    .shot(at('limits1') - 0.05, { set: 'stage', cast: { lens9: { x: 195, y: 460, s: 0.95, mood: 'annoyed' } } })
    .shot(at('limits2') - 0.05, { set: 'stage', cast: { ledger: { x: 195, y: 460, s: 0.95, mood: 'shock' } } })
    .shot(at('freeze') - 0.05, { set: 'room', cast: { mr_hall: { x: 195, y: 475, s: 0.94, mood: 'neutral' } } })
    .shot(at('worked') - 0.05, { set: 'stage', cast: { seal: { x: 195, y: 460, s: 0.95, mood: 'happy' } } })
    .shot(at('meerafix') - 0.05, { set: 'room', cast: { meera: { x: 195, y: 475, s: 0.94, mood: 'happy' } } });

  d.pop(puzP, at('puzzle') + 0.05, end('puzzle') + 0.2, 775, 385);
  d.pop(w1P, at('waves1') + 0.05, end('waves1') + 0.2, 775, 385);
  d.pop(w2P, at('waves2') + 0.05, end('waves2') + 0.2, 775, 385);
  d.pop(cmpG, at('compare') + 0.05, end('compare') + 0.2, 775, 385);
  d.pop(lim1P, at('limits1') + 0.05, end('limits1') + 0.2, 775, 385);
  d.pop(lim2P, at('limits2') + 0.05, end('limits2') + 0.2, 775, 385);
  d.pop(frzP, at('freeze') + 0.05, end('freeze') + 0.2, 775, 385);
  d.pop(wrkP, at('worked') + 0.05, end('worked') + 0.2, 775, 385);
  d.pop(fixC, at('meerafix') + 0.05, Infinity, 775, 380);

  return t => {
    d.upd(t);
    pArr.set(P(t, mid('puzzle', 0.34), 0.35, easeOut));
    op(puzSep, P(t, mid('puzzle', 0.38), 0.3, pop));
    op(puzQ, P(t, mid('puzzle', 0.66), 0.3, pop));
    wPhone.upd(t, P(t, at('waves1'), 0.6, easeOut));
    op(wFff, P(t, mid('waves1', 0.12), 0.28, pop));
    op(wMetoo, P(t, mid('waves1', 0.50), 0.28, pop));
    op(wBlm, P(t, mid('waves2', 0.10), 0.28, pop));
    op(wDem, P(t, mid('waves2', 0.54), 0.28, pop));
    r1Gs.forEach((g, i) => op(g, P(t, mid('limits1', 0.14 + i * 0.28), 0.24, pop)));
    op(bSlack, P(t, mid('limits2', 0.10), 0.28, pop));
    op(bState, P(t, mid('limits2', 0.52), 0.28, pop));
    fScale.tilt(lerp(0, -14, ease(P(t, mid('freeze', 0.2), 1.4, linear))));
    wrkP.step(P(t, mid('worked', 0.06), 0.2, linear) + P(t, mid('worked', 0.30), 0.2, linear) + P(t, mid('worked', 0.54), 0.2, linear) + P(t, mid('worked', 0.76), 0.2, linear));
  };
});
