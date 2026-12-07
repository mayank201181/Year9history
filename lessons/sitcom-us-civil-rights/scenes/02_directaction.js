/* Scene 2: Montgomery, sit-ins & non-violent direct action (1955-1963).
   75% bus-rider economic puzzle -> SHOWPIECE animated Montgomery Bus rolling empty across 381-day counter ->
   Greensboro Sit-Ins (1960, 55+ cities, SNCC & Ella Baker) -> Freedom Rides (1961, CORE, RFK & ICC) ->
   Albany (1961-62) vs Birmingham (1963) comparison -> Birmingham Children's Crusade & Letter from Jail ->
   SHOWPIECE 2 vintage 1960s TV (90%+ US homes) forcing JFK's June 1963 Bill -> M-E-T-F engine -> Meera wrap. */
scene('directaction', S => {
  const { at, end, mid } = S;
  const d = hst9Director(S);

  d.add('room', hst9Room(d.bg));
  d.add('stage', hst9StageBg(d.bg));
  d.who('meera'); d.who('mr_hall'); d.who('ledger'); d.who('lens9'); d.who('seal');

  // 1. Discovery Puzzle ('puzzle')
  const puzP = ep5Panel(d.fg, 710, 440, 'DISCOVERY: ECONOMIC LEVERAGE WITHOUT VIOLENCE', HST9.gold);
  ep5Box(puzP, -318, -138, 636, 98, 'BLACK RESIDENTS = 75% OF MONTGOMERY BUS RIDERS!', 'Forced to surrender seats to white passengers every single day', { fill: 'rgba(239,68,68,0.16)', stroke: HST9.bad, tCol: '#FCA5A5', sCol: '#FFFFFF', tSize: 17.5, sSize: 14.5 });
  const puzArr = arrow(puzP, 0, -34, 0, 14, { color: HST9.gold, width: 5, head: 13 });
  const puzAns = ep5Box(puzP, -318, 20, 636, 166, 'WITHDRAW THEIR MONEY → NON-VIOLENT DIRECT ACTION!', 'Inspired partly by Mahatma Gandhi’s satyagraha in India\nChurches, women’s networks & students confronted Jim Crow\nopenly, peacefully, and in full view of the press!', { fill: 'rgba(86,214,155,0.16)', stroke: HST9.good, tCol: '#56D69B', sCol: '#F8FAFC', tSize: 17.5, sSize: 14.5 });

  // 2. SHOWPIECE 1: Montgomery Bus Boycott ('montgomery')
  const monP = ep5Panel(d.fg, 710, 444, 'MONTGOMERY BUS BOYCOTT (DEC 1955 – DEC 1956)', HST9.gold);
  // Roadway + animated empty bus
  E('rect', { x: -318, y: -140, width: 636, height: 126, rx: 14, fill: 'rgba(15,23,42,0.92)', stroke: HST9.gold, 'stroke-width': 2.5 }, monP);
  E('line', { x1: -300, y1: -32, x2: 300, y2: -32, stroke: '#64748B', 'stroke-width': 4, 'stroke-dasharray': '14 10' }, monP);
  const busM = ep5Bus(monP, { s: 0.78, empty: true, sign: 'MONTGOMERY', col: '#D97706' });
  const dayChip = G(monP); tr(dayChip, 196, -86);
  E('rect', { x: -102, y: -36, width: 204, height: 72, rx: 14, fill: 'rgba(239,68,68,0.22)', stroke: HST9.bad, 'stroke-width': 3 }, dayChip);
  const dayNum = T(dayChip, 0, -4, '381 DAYS', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(dayChip, 0, 22, '300-car volunteer pool', { size: 13.5, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });

  const m1 = ep5Box(monP, -318, 4, 306, 84, '1 DEC 1955 · ROSA PARKS', 'Trained NAACP secretary · Claudette Colvin\n& Jo Ann Robinson’s WPC leaflets', { stroke: HST9.sky, tCol: '#38BDF8', tSize: 16, sSize: 13 });
  const m2 = ep5Box(monP, 12, 4, 306, 84, 'DR. MARTIN LUTHER KING JR.', 'Led MIA at age 26 (later SCLC, 1957)\nBus company neared bankruptcy!', { stroke: HST9.gold, tCol: '#FFE45C', tSize: 16, sSize: 13 });
  const m3 = ep5Box(monP, -318, 102, 636, 88, 'VICTORY: BROWDER v. GAYLE (NOVEMBER 1956)', 'Economic pressure + NAACP lawsuit → US Supreme Court outlawed Alabama bus segregation!', { fill: 'rgba(86,214,155,0.16)', stroke: HST9.good, tCol: '#56D69B', sCol: '#FFFFFF', tSize: 17, sSize: 14 });

  // 3. Greensboro Sit-Ins (Feb 1960) ('greensboro')
  const grP = ep5Panel(d.fg, 710, 440, 'FEBRUARY 1960 · GREENSBORO SIT-INS', HST9.sky);
  // Stylized lunch counter with 4 stools
  E('rect', { x: -316, y: -136, width: 632, height: 110, rx: 14, fill: 'rgba(30,41,59,0.9)', stroke: HST9.sky, 'stroke-width': 2.5 }, grP);
  E('rect', { x: -270, y: -118, width: 540, height: 22, rx: 6, fill: '#92400E', stroke: '#F5B731', 'stroke-width': 2 }, grP);
  T(grP, 0, -102, 'WOOLWORTH’S WHITES-ONLY LUNCH COUNTER', { size: 13.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const stools = [-180, -60, 60, 180].map((sx, i) => {
    const sg = G(grP); tr(sg, sx, -64);
    E('circle', { r: 20, fill: '#38BDF8', stroke: '#FFFFFF', 'stroke-width': 2.5 }, sg);
    T(sg, 0, 6, String(i + 1), { size: 17, weight: 800, anchor: 'middle', fill: '#0F172A' });
    return sg;
  });
  ep5Box(grP, -316, -6, 304, 106, '4 NORTH CAROLINA A&T FRESHMEN', 'Sat politely & refused to leave\nSpread to 55+ cities in 13 states!', { stroke: HST9.gold, tCol: '#FFE45C', tSize: 15.5, sSize: 14 });
  ep5Box(grP, 12, -6, 304, 106, 'ECONOMIC HIT → JULY 1960', 'Lost sales & bad publicity forced\nWoolworth’s to desegregate!', { stroke: HST9.good, tCol: '#56D69B', tSize: 16, sSize: 14 });
  ep5Box(grP, -316, 114, 632, 74, 'BIRTH OF SNCC (STUDENT NONVIOLENT COORDINATING COMMITTEE)', 'Youth-led direct-action force guided by veteran organiser Ella Baker!', { fill: 'rgba(56,189,248,0.15)', stroke: HST9.sky, tCol: '#38BDF8', sCol: '#FFFFFF', tSize: 15.5, sSize: 14 });

  // 4. Freedom Rides (May 1961) ('freedomrides')
  const frP = ep5Panel(d.fg, 710, 440, 'MAY 1961 · THE FREEDOM RIDES', HST9.violet);
  E('rect', { x: -316, y: -136, width: 632, height: 112, rx: 14, fill: 'rgba(15,23,42,0.92)', stroke: HST9.violet, 'stroke-width': 2.5 }, frP);
  const busF = ep5Bus(frP, { s: 0.76, empty: false, sign: 'INTERSTATE', col: '#0284C7', stripe: '#F8FAFC' });
  ep5Box(frP, 62, -120, 236, 80, 'CORE & SNCC RIDERS', 'Black & white activists\ntesting interstate bus bans', { stroke: HST9.sky, tCol: '#38BDF8', tSize: 15.5, sSize: 13 });
  ep5Box(frP, -316, -6, 304, 96, 'BRUTAL MOB VIOLENCE', 'Bus firebombed in Anniston,\nAlabama · riders beaten in\nBirmingham & Montgomery', { fill: 'rgba(239,68,68,0.16)', stroke: HST9.bad, tCol: '#FCA5A5', tSize: 16, sSize: 13.5 });
  ep5Box(frP, 12, -6, 304, 96, 'FEDERAL ENFORCEMENT', 'Attorney General Robert F.\nKennedy sent federal marshals\nto protect Freedom Riders', { fill: 'rgba(56,189,248,0.16)', stroke: HST9.sky, tCol: '#38BDF8', tSize: 16, sSize: 13.5 });
  ep5Box(frP, -316, 106, 632, 82, 'RESULT: NOVEMBER 1961 ICC DESEGREGATION RULES', 'Interstate Commerce Commission enforced strict bans on segregated interstate buses & terminals!', { fill: 'rgba(86,214,155,0.16)', stroke: HST9.good, tCol: '#56D69B', sCol: '#FFFFFF', tSize: 16.5, sSize: 14 });

  // 5. Albany vs Birmingham comparison ('albany')
  const albC = hst9Compare(d.fg,
    { title: 'ALBANY (1961–62)', col: HST9.bad,
      body: '• Chief **Laurie Pritchett** stayed calm\n• Polite arrests, **no TV-friendly violence**\n• No moral shock → protest **stalled**' },
    { title: 'BIRMINGHAM (1963)', col: HST9.good,
      body: '• Commissioner **“Bull” Connor** lost control\n• **Fire hoses & dogs** unleashed on camera\n• Televised shock forced **federal action**!' },
    { w: 724 });

  // 6. Birmingham Campaign (April–May 1963) ('birmingham')
  const birP = ep5Panel(d.fg, 710, 440, 'APRIL–MAY 1963 · BIRMINGHAM (“BOMBINGHAM”)', HST9.bad);
  ep5Box(birP, -316, -138, 304, 152, 'THE CHILDREN’S CRUSADE', 'May 1963: thousands of school\npupils marched peacefully\nthrough segregated Birmingham', { fill: 'rgba(245,183,49,0.14)', stroke: HST9.gold, tCol: '#FFE45C', sCol: '#F8FAFC', tSize: 16.5, sSize: 14 });
  ep5Box(birP, 12, -138, 304, 152, 'BULL CONNOR’S REACTION', 'Unleashed high-pressure fire\nhoses and police attack dogs\non peaceful young marchers!', { fill: 'rgba(239,68,68,0.18)', stroke: HST9.bad, tCol: '#FCA5A5', sCol: '#FECACA', tSize: 16.5, sSize: 14 });
  ep5Box(birP, -316, 36, 632, 152, 'LETTER FROM BIRMINGHAM JAIL (APRIL 1963)', 'Dr. Martin Luther King Jr. explained protesters did NOT create tension —\nthey exposed the hidden injustice already built into Jim Crow so\nwhite moderates and federal leaders could no longer ignore it!', { fill: 'rgba(30,41,59,0.96)', stroke: HST9.sky, tCol: '#38BDF8', sCol: '#FFFFFF', tSize: 17.5, sSize: 14.5 });

  // 7. SHOWPIECE 2: Network Television & JFK ('tv')
  const tvP = ep5Panel(d.fg, 710, 444, 'THE TELEVISION MULTIPLIER (JUNE 1963)', HST9.sky);
  const tv = ep5TV(tvP, 286, 178, 'OVER 90% OF US HOMES');
  tr(tv, -158, 2);
  T(tv.screen, 0, -40, 'EVENING NEWS', { size: 15, weight: 800, anchor: 'middle', fill: '#EF4444' });
  T(tv.screen, 0, -8, 'BIRMINGHAM LIVE:', { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(tv.screen, 0, 18, 'Peaceful teens vs', { size: 14.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
  T(tv.screen, 0, 40, 'hoses & police dogs', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });

  const tvArr = arrow(tvP, 4, 2, 48, 2, { color: HST9.gold, width: 5, head: 13 });
  const jfkB1 = ep5Box(tvP, 54, -132, 264, 114, 'NATIONAL OUTRAGE', 'Crystal-clear moral contrast\n+ Cold War embarrassment\nabroad!', { fill: 'rgba(239,68,68,0.16)', stroke: HST9.bad, tCol: '#FCA5A5', tSize: 16.5, sSize: 13.5 });
  const jfkB2 = ep5Box(tvP, 54, -2, 264, 138, 'PRESIDENT JFK (JUNE 1963)', 'Went on national TV calling\ncivil rights a “MORAL ISSUE”\n& proposed a sweeping\nCivil Rights Bill!', { fill: 'rgba(86,214,155,0.16)', stroke: HST9.good, tCol: '#56D69B', tSize: 16, sSize: 13.5 });
  T(tvP, 0, 180, 'Always build causal chains — never write “TV alone ended segregation”!', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  // 8. M-E-T-F 4-stage engine ('metf')
  const metfP = ep5Panel(d.fg, 710, 440, 'WHY DIRECT ACTION WORKED: M – E – T – F', HST9.good);
  const stgs = [
    ['M · MORAL', 'Disciplined\nnon-violence', HST9.sky, -318],
    ['E · ECONOMIC', '75% bus fares &\nshop sales drop', HST9.gold, -152],
    ['T · TELEVISION', 'Brutality exposed\nin 90%+ homes', HST9.bad, 14],
    ['F · FEDERAL', 'Courts, ICC &\nJFK/LBJ laws!', HST9.good, 180],
  ];
  const stgBoxes = stgs.map(([t_, s_, c_, x_]) => ep5Box(metfP, x_, -122, 138, 178, t_, s_, { stroke: c_, tCol: c_, sCol: '#F8FAFC', tSize: 15, sSize: 13.5 }));
  const mA1 = arrow(metfP, -176, -33, -155, -33, { color: HST9.gold, width: 4, head: 9 });
  const mA2 = arrow(metfP, -10, -33, 11, -33, { color: HST9.bad, width: 4, head: 9 });
  const mA3 = arrow(metfP, 156, -33, 177, -33, { color: HST9.good, width: 4, head: 9 });
  ep5Box(metfP, -318, 84, 636, 98, 'THE FOUR-STAGE CHAIN THAT BROKE JIM CROW', 'Calm discipline under attack forced white America & presidents to act!', { fill: 'rgba(86,214,155,0.15)', stroke: HST9.good, tCol: '#56D69B', sCol: '#FFFFFF', tSize: 17.5, sSize: 15 });

  // 9. Meera fix card ('meerafix')
  const fixC = hst9Card(d.fg,
    '**DIRECT ACTION ROLL CALL — LOCKED IN:**\n•  **381-day Montgomery**: **Rosa Parks** (NAACP), **Claudette Colvin**, **Jo Ann Robinson** & MLK Jr.\n•  **Youth & Allies**: **Ella Baker**, **SNCC** sit-ins (55+ cities), **CORE** Freedom Rides\n•  **Mechanism**: **M–E–T–F** (Moral + Economic + Television → Federal action!)',
    { w: 710, size: 20.5, stroke: HST9.good, tab: 'DIRECT ACTION', tabCol: '#15803D', boldFill: '#FFE45C' });

  /* Shots */
  d.shot(0, { set: 'room', cast: { mr_hall: { x: 195, y: 475, s: 0.94, mood: 'happy' } } })
    .shot(at('montgomery') - 0.05, { set: 'stage', cast: { ledger: { x: 195, y: 460, s: 0.95, mood: 'happy' } } })
    .shot(at('greensboro') - 0.05, { set: 'stage', cast: { lens9: { x: 195, y: 460, s: 0.95, mood: 'happy' } } })
    .shot(at('freedomrides') - 0.05, { set: 'stage', cast: { seal: { x: 195, y: 460, s: 0.95, mood: 'neutral' } } })
    .shot(at('albany') - 0.05, { set: 'room', cast: { mr_hall: { x: 195, y: 475, s: 0.94, mood: 'neutral' } } })
    .shot(at('birmingham') - 0.05, { set: 'stage', cast: { ledger: { x: 195, y: 460, s: 0.95, mood: 'shock' } } })
    .shot(at('tv') - 0.05, { set: 'stage', cast: { lens9: { x: 195, y: 460, s: 0.95, mood: 'happy' } } })
    .shot(at('metf') - 0.05, { set: 'stage', cast: { seal: { x: 195, y: 460, s: 0.95, mood: 'happy' } } })
    .shot(at('meerafix') - 0.05, { set: 'room', cast: { meera: { x: 195, y: 475, s: 0.94, mood: 'happy' } } });

  d.pop(puzP, at('puzzle') + 0.05, end('puzzle') + 0.2, 775, 385);
  d.pop(monP, at('montgomery') + 0.05, end('montgomery') + 0.2, 775, 385);
  d.pop(grP, at('greensboro') + 0.05, end('greensboro') + 0.2, 775, 385);
  d.pop(frP, at('freedomrides') + 0.05, end('freedomrides') + 0.2, 775, 385);
  d.pop(albC, at('albany') + 0.05, end('albany') + 0.2, 775, 385);
  d.pop(birP, at('birmingham') + 0.05, end('birmingham') + 0.2, 775, 385);
  d.pop(tvP, at('tv') + 0.05, end('tv') + 0.2, 775, 385);
  d.pop(metfP, at('metf') + 0.05, end('metf') + 0.2, 775, 385);
  d.pop(fixC, at('meerafix') + 0.05, Infinity, 775, 380);

  return t => {
    d.upd(t);
    puzArr.set(P(t, mid('puzzle', 0.32), 0.35, easeOut));
    op(puzAns, P(t, mid('puzzle', 0.48), 0.35, pop));
    // Montgomery bus rolling + 381 counter
    const mp = P(t, at('montgomery'), Math.max(0.5, end('montgomery') - at('montgomery')), easeOut);
    tr(busM, lerp(-215, -52, mp), -72);
    busM.upd(t, mp < 0.98 ? 1.4 : 0.2);
    setText(dayNum, `${Math.max(1, Math.round(lerp(1, 381, clamp(mp * 1.4))))} DAYS`);
    op(m1, P(t, mid('montgomery', 0.08), 0.25, pop));
    op(m2, P(t, mid('montgomery', 0.36), 0.25, pop));
    op(m3, P(t, mid('montgomery', 0.68), 0.28, pop));
    // Greensboro 4 stools pop
    stools.forEach((sg, i) => op(sg, P(t, mid('greensboro', 0.08 + i * 0.08), 0.22, pop)));
    // Freedom Rides bus rolling
    const fp = P(t, at('freedomrides'), 1.8, easeOut);
    tr(busF, lerp(-240, -138, fp), -78);
    busF.upd(t, 1.1);
    // TV live dot & JFK boxes
    tv.upd(t);
    tvArr.set(P(t, mid('tv', 0.30), 0.35, easeOut));
    op(jfkB1, P(t, mid('tv', 0.36), 0.26, pop));
    op(jfkB2, P(t, mid('tv', 0.58), 0.28, pop));
    // M-E-T-F sequential pop
    stgBoxes.forEach((b, i) => op(b, P(t, mid('metf', 0.06 + i * 0.16), 0.22, pop)));
    mA1.set(P(t, mid('metf', 0.18), 0.22, easeOut));
    mA2.set(P(t, mid('metf', 0.34), 0.22, easeOut));
    mA3.set(P(t, mid('metf', 0.50), 0.22, easeOut));
  };
});
