/* Scene 1: Jim Crow, Brown & Little Rock (1896-1957).
   NAACP funding vs separation puzzle -> Jim Crow, Plessy (1896) & disenfranchisement ->
   KKK terror & Emmett Till (1955) -> SHOWPIECE Supreme Court gavel striking 9-0 for Brown v. Board (1954) ->
   Brown II, Massive Resistance & <2% gauge -> Little Rock Nine (1957) & Elizabeth Eckford ->
   Eisenhower's 101st Airborne + Cold War propaganda -> 1958 Lost Year & courts as lever -> Meera fix card. */
scene('jimcrow', S => {
  const { at, end, mid } = S;
  const d = hst9Director(S);

  d.add('room', hst9Room(d.bg));
  d.add('stage', hst9StageBg(d.bg));
  d.who('meera'); d.who('mr_hall'); d.who('ledger'); d.who('lens9'); d.who('seal');

  // 1. Discovery Puzzle ('puzzle')
  const puzP = ep5Panel(d.fg, 710, 440, 'DISCOVERY: THE NAACP’S STRATEGIC CHOICE (1950)', HST9.gold);
  ep5Box(puzP, -318, -138, 304, 154, 'WHITE HIGH SCHOOL', '4× MORE state funding per pupil\nModern labs & textbooks', { fill: 'rgba(56,189,248,0.14)', stroke: HST9.sky, tCol: '#38BDF8', sCol: '#F8FAFC', tSize: 17, sSize: 14 });
  ep5Box(puzP, 14, -138, 304, 154, 'BLACK HIGH SCHOOL', 'Chronically underfunded\nZERO science labs!', { fill: 'rgba(239,68,68,0.16)', stroke: HST9.bad, tCol: '#FCA5A5', sCol: '#FECACA', tSize: 17, sSize: 14 });
  const puzAns = ep5Box(puzP, -318, 38, 636, 150, 'OPTION A: Beg for equal budgets school-by-school (centuries!)', 'OPTION B (CHOSEN): Strike down SEGREGATION ITSELF\nas unconstitutional under the 14th Amendment!', { fill: 'rgba(86,214,155,0.15)', stroke: HST9.good, tCol: '#FFE45C', sCol: '#56D69B', tSize: 16.5, sSize: 15.5 });

  // 2. Jim Crow, Plessy (1896) & Disenfranchisement ('system')
  const sysP = ep5Panel(d.fg, 710, 444, 'JIM CROW LAWS & DISENFRANCHISEMENT (1870s–1954)', HST9.bad);
  ep5Box(sysP, -320, -142, 640, 102, 'PLESSY v. FERGUSON (1896) · “SEPARATE BUT EQUAL”', 'Supreme Court legalised Southern Jim Crow segregation for 58 YEARS\n(schools, hospitals, buses, water fountains, cemeteries)', { fill: 'rgba(239,68,68,0.16)', stroke: HST9.bad, tCol: '#FCA5A5', sCol: '#FFFFFF', tSize: 17.5, sSize: 14 });
  const bPoll = ep5Box(sysP, -320, -22, 202, 88, 'POLL TAXES', 'Fees blocking poor\nBlack citizens', { stroke: HST9.gold, tCol: '#FFE45C', tSize: 16, sSize: 13.5 });
  const bLit = ep5Box(sysP, -101, -22, 202, 88, 'LITERACY TESTS', 'Impossibly rigged\nvoting exams', { stroke: HST9.gold, tCol: '#FFE45C', tSize: 16, sSize: 13.5 });
  const bGrand = ep5Box(sysP, 118, -22, 202, 88, 'GRANDFATHER', 'Clauses shielding\nwhite voters', { stroke: HST9.gold, tCol: '#FFE45C', tSize: 16, sSize: 13.5 });
  E('rect', { x: -320, y: 84, width: 640, height: 106, rx: 14, fill: 'rgba(15,23,42,0.9)', stroke: HST9.bad, 'stroke-width': 2.5 }, sysP);
  T(sysP, 0, 114, 'BYPASSED THE 15TH AMENDMENT · DEEP SOUTH BLACK VOTERS (1954):', { size: 15, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  E('rect', { x: -280, y: 130, width: 560, height: 22, rx: 11, fill: '#1E293B', stroke: '#475569', 'stroke-width': 2 }, sysP);
  const voteBar = E('rect', { x: -280, y: 130, width: 0, height: 22, rx: 11, fill: '#EF4444' }, sysP);
  T(sysP, 0, 176, 'Fewer than 10% registered in Mississippi & Alabama!', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  // 3. Violence & Intimidation ('terror')
  const terP = ep5Panel(d.fg, 710, 440, 'TERROR & INTIMIDATION GUARDING JIM CROW', HST9.bad);
  ep5Box(terP, -318, -138, 304, 152, 'KKK & CITIZENS’ COUNCILS', 'Lynchings, bombings & firing\nBlack workers who tried to vote', { fill: 'rgba(239,68,68,0.14)', stroke: HST9.bad, tCol: '#FCA5A5', sCol: '#F8FAFC', tSize: 16.5, sSize: 14 });
  ep5Box(terP, 14, -138, 304, 152, 'ALL-WHITE JURIES', 'Routinely acquitted racist killers\nwith zero legal punishment', { fill: 'rgba(239,68,68,0.14)', stroke: HST9.bad, tCol: '#FCA5A5', sCol: '#F8FAFC', tSize: 16.5, sSize: 14 });
  const tillBox = ep5Box(terP, -318, 36, 636, 152, '1955 · MURDER OF EMMETT TILL (AGE 14, MISSISSIPPI)', 'Shocking acquittal by an all-white jury exposed Jim Crow’s brutality\nto the nation and energised a new generation of activists.', { fill: 'rgba(30,41,59,0.96)', stroke: HST9.gold, tCol: '#FFE45C', sCol: '#F8FAFC', tSize: 17.5, sSize: 15 });

  // 4. SHOWPIECE: Brown v. Board of Education (May 1954) ('brown')
  const brP = ep5Panel(d.fg, 710, 444, 'MAY 1954 · BROWN v. BOARD OF EDUCATION', HST9.good);
  const gavel = ep5Gavel(brP, 1.08); tr(gavel, -206, -74);
  ep5Box(brP, -96, -136, 412, 128, 'UNANIMOUS 9–0 SUPREME COURT RULING', 'Chief Justice Earl Warren · NAACP lawyer Thurgood Marshall\nSegregated schools are “INHERENTLY UNEQUAL”!', { fill: 'rgba(86,214,155,0.18)', stroke: HST9.good, tCol: '#56D69B', sCol: '#FFFFFF', tSize: 17, sSize: 14 });
  const brLeft = ep5Box(brP, -316, 16, 304, 168, 'OVERTURNED PLESSY (1896)', 'Violated the 14th Amendment\nProved segregation caused\npsychological harm', { stroke: HST9.sky, tCol: '#38BDF8', sCol: '#F8FAFC', tSize: 16.5, sSize: 14 });
  const brRight = ep5Box(brP, 12, 16, 304, 168, 'TURNING POINT MOMENTUM', 'Proved NAACP (founded 1909)\ncould defeat Jim Crow in\nthe nation’s highest court!', { stroke: HST9.gold, tCol: '#FFE45C', sCol: '#F8FAFC', tSize: 16.5, sSize: 14 });

  // 5. Brown II & Massive Resistance ('resist')
  const resP = ep5Panel(d.fg, 710, 440, 'THE CATCH: MASSIVE RESISTANCE (1955–1964)', HST9.bad);
  ep5Box(resP, -316, -138, 632, 92, 'BROWN II (1955): “WITH ALL DELIBERATE SPEED”', 'No firm legal deadline → Southern states stalled & KKK violence surged!', { fill: 'rgba(239,68,68,0.16)', stroke: HST9.bad, tCol: '#FCA5A5', sCol: '#FFFFFF', tSize: 17.5, sSize: 14.5 });
  E('rect', { x: -316, y: -26, width: 632, height: 100, rx: 14, fill: 'rgba(15,23,42,0.9)', stroke: HST9.gold, 'stroke-width': 2.5 }, resP);
  T(resP, 0, 4, 'TEN YEARS AFTER BROWN (1964) · DEEP SOUTH INTEGRATED SCHOOLS:', { size: 15, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: -280, y: 20, width: 560, height: 24, rx: 12, fill: '#1E293B', stroke: '#475569', 'stroke-width': 2 }, resP);
  const resBar = E('rect', { x: -280, y: 20, width: 0, height: 24, rx: 12, fill: '#EF4444' }, resP);
  T(resP, 0, 64, 'FEWER THAN 2% OF BLACK PUPILS!', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  ep5Box(resP, -316, 94, 304, 94, 'DE JURE CHANGE', 'Law on paper overturned', { stroke: HST9.sky, tCol: '#38BDF8', tSize: 17, sSize: 14 });
  ep5Box(resP, 12, 94, 304, 94, 'DE FACTO REALITY', 'Daily classrooms still segregated', { stroke: HST9.bad, tCol: '#FCA5A5', tSize: 17, sSize: 14 });

  // 6. Little Rock Nine (Sept 1957) ('littlerock')
  const lrP = ep5Panel(d.fg, 710, 440, 'SEPTEMBER 1957 · THE LITTLE ROCK NINE', HST9.gold);
  ep5Box(lrP, -316, -138, 632, 96, 'CENTRAL HIGH SCHOOL · LITTLE ROCK, ARKANSAS', 'Nine Black teenagers enrolled under Brown v. Board\nGovernor Orval Faubus deployed state National Guard to BLOCK them!', { fill: 'rgba(239,68,68,0.16)', stroke: HST9.bad, tCol: '#FCA5A5', sCol: '#FFFFFF', tSize: 17.5, sSize: 14.5 });
  ep5Box(lrP, -316, -22, 632, 108, 'ELIZABETH ECKFORD (AGE 15)', 'Global photographs of her walking calmly past a screaming white mob\nhorrified northern Americans & Cold War allies abroad!', { fill: 'rgba(245,183,49,0.14)', stroke: HST9.gold, tCol: '#FFE45C', sCol: '#F8FAFC', tSize: 17.5, sSize: 14.5 });
  ep5Box(lrP, -316, 104, 632, 82, 'CONSTITUTIONAL SHOWDOWN', 'Could a state governor overrule the US Supreme Court?', { fill: 'rgba(56,189,248,0.14)', stroke: HST9.sky, tCol: '#38BDF8', sCol: '#FFFFFF', tSize: 17, sSize: 15 });

  // 7. Eisenhower's 101st Airborne & Cold War ('eisenhower')
  const eiseP = ep5Panel(d.fg, 710, 440, 'WHY EISENHOWER SENT 1,000 PARATROOPERS', HST9.good);
  ep5Box(eiseP, -316, -138, 632, 80, '101ST AIRBORNE DIVISION ESCORTED THE NINE TO CLASS', 'Federal law outranked state Governor Orval Faubus!', { fill: 'rgba(86,214,155,0.16)', stroke: HST9.good, tCol: '#56D69B', sCol: '#FFFFFF', tSize: 17.5, sSize: 14.5 });
  const m1 = ep5Box(eiseP, -316, -34, 304, 218, '1. FEDERAL AUTHORITY', 'Allowing a governor to defy\na federal court order\nthreatened the US\nconstitutional system.', { stroke: HST9.sky, tCol: '#38BDF8', sCol: '#F8FAFC', tSize: 17, sSize: 14.5 });
  const m2 = ep5Box(eiseP, 12, -34, 304, 218, '2. COLD WAR IMAGE', 'Global TV images handed\nSoviet propaganda ammo\nto brand US democracy\nas hypocritical!', { stroke: HST9.gold, tCol: '#FFE45C', sCol: '#F8FAFC', tSize: 17, sSize: 14.5 });

  // 8. 1958 Lost Year & Courts as Lever ('lostyear')
  const lyP = hst9Steps(d.fg, 'THE 1958 “LOST YEAR” & THE LEGAL LEVER', [
    ['1958', 'Faubus closed **all Little Rock high schools**!'],
    ['LIMIT', 'The Supreme Court has **no army** of its own'],
    ['LEVER', '**Brown** set governors against the **Constitution**'],
    ['LESSON', 'Courts needed **grassroots protest** to enforce it!'],
  ], { w: 720, stroke: HST9.gold });

  // 9. Meera fix card ('meerafix')
  const fixC = hst9Card(d.fg,
    '**LEGAL LANDMARKS LOCKED IN (1896–1957):**\n•  **1896 Plessy v. Ferguson**: “separate but equal” (58 years)\n•  **1954 Brown v. Board (9–0)**: Thurgood Marshall (first Black Justice, **1967**)\n•  **1957 Little Rock Nine**: 1,000 paratroopers + **Cold War** pressure!',
    { w: 706, size: 21.5, stroke: HST9.good, tab: 'COURTS LOCKED IN', tabCol: '#15803D', boldFill: '#FFE45C' });

  /* Shots */
  d.shot(0, { set: 'room', cast: { mr_hall: { x: 195, y: 475, s: 0.94, mood: 'happy' } } })
    .shot(at('system') - 0.05, { set: 'stage', cast: { ledger: { x: 195, y: 460, s: 0.95, mood: 'annoyed' } } })
    .shot(at('terror') - 0.05, { set: 'stage', cast: { seal: { x: 195, y: 460, s: 0.95, mood: 'sad' } } })
    .shot(at('brown') - 0.05, { set: 'stage', cast: { ledger: { x: 195, y: 460, s: 0.95, mood: 'happy' } } })
    .shot(at('resist') - 0.05, { set: 'stage', cast: { lens9: { x: 195, y: 460, s: 0.95, mood: 'shock' } } })
    .shot(at('littlerock') - 0.05, { set: 'stage', cast: { ledger: { x: 195, y: 460, s: 0.95, mood: 'neutral' } } })
    .shot(at('eisenhower') - 0.05, { set: 'stage', cast: { seal: { x: 195, y: 460, s: 0.95, mood: 'happy' } } })
    .shot(at('lostyear') - 0.05, { set: 'room', cast: { mr_hall: { x: 195, y: 475, s: 0.94, mood: 'neutral' } } })
    .shot(at('meerafix') - 0.05, { set: 'room', cast: { meera: { x: 195, y: 475, s: 0.94, mood: 'happy' } } });

  d.pop(puzP, at('puzzle') + 0.05, end('puzzle') + 0.2, 775, 385);
  d.pop(sysP, at('system') + 0.05, end('system') + 0.2, 775, 385);
  d.pop(terP, at('terror') + 0.05, end('terror') + 0.2, 775, 385);
  d.pop(brP, at('brown') + 0.05, end('brown') + 0.2, 775, 385);
  d.pop(resP, at('resist') + 0.05, end('resist') + 0.2, 775, 385);
  d.pop(lrP, at('littlerock') + 0.05, end('littlerock') + 0.2, 775, 385);
  d.pop(eiseP, at('eisenhower') + 0.05, end('eisenhower') + 0.2, 775, 385);
  d.pop(lyP, at('lostyear') + 0.05, end('lostyear') + 0.2, 775, 385);
  d.pop(fixC, at('meerafix') + 0.05, Infinity, 775, 380);

  return t => {
    d.upd(t);
    op(puzAns, P(t, mid('puzzle', 0.45), 0.35, pop));
    op(bPoll, P(t, mid('system', 0.35), 0.22, pop));
    op(bLit, P(t, mid('system', 0.45), 0.22, pop));
    op(bGrand, P(t, mid('system', 0.55), 0.22, pop));
    attr(voteBar, 'width', 56 * P(t, mid('system', 0.72), 0.45, easeOut));
    op(tillBox, P(t, mid('terror', 0.52), 0.35, pop));
    gavel.strike(P(t, mid('brown', 0.28), 0.75, linear));
    op(brLeft, P(t, mid('brown', 0.48), 0.25, pop));
    op(brRight, P(t, mid('brown', 0.68), 0.25, pop));
    attr(resBar, 'width', 18 * P(t, mid('resist', 0.42), 0.5, easeOut));
    op(m1, P(t, mid('eisenhower', 0.28), 0.25, pop));
    op(m2, P(t, mid('eisenhower', 0.56), 0.25, pop));
    lyP.step(P(t, mid('lostyear', 0.05), 0.18, linear) + P(t, mid('lostyear', 0.22), 0.18, linear) + P(t, mid('lostyear', 0.40), 0.18, linear) + P(t, mid('lostyear', 0.56), 0.18, linear));
  };
});
