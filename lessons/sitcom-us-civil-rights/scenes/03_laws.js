/* Scene 3: March on Washington, Selma & Federal Laws (1963-1965).
   March on Washington (28 Aug 1963, ~250,000) -> Civil Rights Act (2 July 1964, 54-day filibuster, 3 pillars) ->
   Why Selma happened (<2% registered + Freedom Summer murders) -> Edmund Pettus Bridge (Bloody Sunday 7 Mar 1965) ->
   Voting Rights Act (6 Aug 1965) -> SHOWPIECE animated voter-registration bar chart (MS 6.7->59.8%, AL 19.3->51.6%, GA 27.4->52.6%) ->
   Balance scale weighing MLK Jr. vs LBJ -> 64 = Door / 65 = Vote Alive memory hook + 2013 Shelby County footnote. */
scene('laws', S => {
  const { at, end, mid } = S;
  const d = hst9Director(S);

  d.add('room', hst9Room(d.bg));
  d.add('stage', hst9StageBg(d.bg));
  d.who('meera'); d.who('mr_hall'); d.who('ledger'); d.who('lens9'); d.who('seal');

  // 1. March on Washington (28 Aug 1963) ('march')
  const marP = ep5Panel(d.fg, 710, 440, '28 AUGUST 1963 · MARCH ON WASHINGTON', HST9.gold);
  ep5Box(marP, -316, -138, 632, 92, '~250,000 AMERICANS AT THE LINCOLN MEMORIAL', 'Organised by veteran planners A. Philip Randolph & Bayard Rustin\nPeaceful rally for “JOBS AND FREEDOM”', { fill: 'rgba(245,183,49,0.16)', stroke: HST9.gold, tCol: '#FFE45C', sCol: '#FFFFFF', tSize: 17.5, sSize: 14 });
  ep5Box(marP, -316, -26, 304, 198, '“I HAVE A DREAM” SPEECH', 'Dr. Martin Luther King Jr.\nframed civil rights as fulfilling\nthe Declaration of Independence,\nwinning broad public sympathy.', { fill: 'rgba(56,189,248,0.14)', stroke: HST9.sky, tCol: '#38BDF8', sCol: '#F8FAFC', tSize: 16.5, sSize: 14 });
  ep5Box(marP, 12, -26, 304, 198, 'POLITICAL BLOCKADE', 'Despite massive goodwill,\nSouthern Dixiecrats in Congress\nstill tried to stall President\nKennedy’s Civil Rights Bill!', { fill: 'rgba(239,68,68,0.14)', stroke: HST9.bad, tCol: '#FCA5A5', sCol: '#FECACA', tSize: 16.5, sSize: 14 });

  // 2. Civil Rights Act (2 July 1964) ('cra64')
  const craP = ep5Panel(d.fg, 710, 444, '2 JULY 1964 · THE CIVIL RIGHTS ACT', HST9.sky);
  ep5Box(craP, -316, -140, 632, 82, 'PRESIDENT LYNDON B. JOHNSON (LBJ) BROKE A 54-DAY FILIBUSTER', 'Used national grief after JFK’s Nov 1963 murder + unmatched Senate skill!', { fill: 'rgba(56,189,248,0.16)', stroke: HST9.sky, tCol: '#38BDF8', sCol: '#FFFFFF', tSize: 16, sSize: 14 });
  const c1 = ep5Box(craP, -316, -38, 200, 152, '1. PUBLIC SPACES', 'Outlawed “Whites\nOnly” in hotels,\nrestaurants & parks', { stroke: HST9.good, tCol: '#56D69B', tSize: 16, sSize: 13.5 });
  const c2 = ep5Box(craP, -100, -38, 200, 152, '2. EMPLOYMENT', 'Banned job bias\n(race, sex, religion)\n→ created EEOC', { stroke: HST9.gold, tCol: '#FFE45C', tSize: 16, sSize: 13.5 });
  const c3 = ep5Box(craP, 116, -38, 200, 152, '3. SCHOOLS', 'Cut federal funds\nfrom segregated\nschool districts!', { stroke: HST9.violet, tCol: '#C4B5FD', tSize: 16, sSize: 13.5 });
  ep5Box(craP, -316, 130, 632, 58, 'ENDED DE JURE JIM CROW — BUT LEFT LITERACY TESTS INTACT!', null, { fill: 'rgba(239,68,68,0.18)', stroke: HST9.bad, tCol: '#FCA5A5', tSize: 16 });

  // 3. Why Selma Happened ('gap')
  const gapP = ep5Panel(d.fg, 710, 440, 'WHAT 1964 LEFT UNFINISHED: THE BALLOT BOX', HST9.bad);
  ep5Box(gapP, -316, -138, 632, 92, 'WHY MARCH AFTER “WHITES ONLY” SIGNS CAME DOWN?', 'Desegregated diners meant little if Black citizens still could NOT vote out\nracist sheriffs, judges, and state governors!', { fill: 'rgba(245,183,49,0.14)', stroke: HST9.gold, tCol: '#FFE45C', sCol: '#FFFFFF', tSize: 17, sSize: 14.5 });
  ep5Box(gapP, -316, -24, 304, 208, 'DALLAS COUNTY (SELMA)', 'Even after the 1964 Act,\nFEWER THAN 2% of Black\nadults were allowed to\nregister to vote!', { fill: 'rgba(239,68,68,0.16)', stroke: HST9.bad, tCol: '#FCA5A5', sCol: '#F8FAFC', tSize: 16.5, sSize: 14.5 });
  ep5Box(gapP, 12, -24, 304, 208, 'FREEDOM SUMMER (1964)', 'During SNCC’s Mississippi\nvoter drive, the KKK murdered\nworkers Chaney, Goodman,\nand Schwerner.', { fill: 'rgba(239,68,68,0.16)', stroke: HST9.bad, tCol: '#FCA5A5', sCol: '#F8FAFC', tSize: 16.5, sSize: 14.5 });

  // 4. Bloody Sunday at Selma (7 March 1965) ('selma')
  const selP = ep5Panel(d.fg, 710, 444, '7 MARCH 1965 · “BLOODY SUNDAY” AT SELMA', HST9.bad);
  E('rect', { x: -316, y: -140, width: 632, height: 168, rx: 14, fill: 'rgba(15,23,42,0.92)', stroke: HST9.bad, 'stroke-width': 2.5 }, selP);
  T(selP, 0, -114, 'EDMUND PETTUS BRIDGE · 54-MILE SELMA TO MONTGOMERY MARCH', { size: 15, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const bridge = ep5Bridge(selP, 576); tr(bridge, 0, -14);
  ep5Box(selP, -316, 46, 304, 140, '~600 PEACEFUL MARCHERS', 'Organised by SCLC & SNCC\nIncluded young SNCC chair\nJohn Lewis at the front!', { stroke: HST9.sky, tCol: '#38BDF8', tSize: 16.5, sSize: 14 });
  ep5Box(selP, 12, 46, 304, 140, 'STATE TROOPER ATTACK', 'Alabama troopers clubbed &\ntear-gassed unarmed citizens\non Sunday evening TV!', { fill: 'rgba(239,68,68,0.16)', stroke: HST9.bad, tCol: '#FCA5A5', tSize: 16.5, sSize: 14 });

  // 5. Voting Rights Act (6 August 1965) ('vra65')
  const vraP = hst9Steps(d.fg, '6 AUGUST 1965 · THE VOTING RIGHTS ACT', [
    ['TV SHOCK', 'Networks aired **Bloody Sunday** live nationwide'],
    ['8 DAYS', 'LBJ told Congress **“We shall overcome”**!'],
    ['BANNED', 'Outlawed **literacy tests** across the South'],
    ['ENFORCED', 'Sent **federal registrars** + **preclearance**!'],
  ], { w: 720, stroke: HST9.good });

  // 6. SHOWPIECE: Animated Grouped Bar Chart of Voter Registration ('numbers')
  const numP = ep5Panel(d.fg, 710, 444, 'IMPACT OF THE 1965 VOTING RIGHTS ACT (1964/65 → 1967)', HST9.good);
  // Axes inside panel: bottom y=126, top y=-96 (height 222 represents 75% -> 2.96 px per %)
  const baseY = 122, topY = -98, maxPct = 75, pxPerPct = (baseY - topY) / maxPct;
  E('line', { x1: -250, y1: baseY, x2: 290, y2: baseY, stroke: '#CBD5E1', 'stroke-width': 2.5 }, numP);
  E('line', { x1: -250, y1: topY, x2: -250, y2: baseY, stroke: '#CBD5E1', 'stroke-width': 2.5 }, numP);
  [0, 25, 50, 75].forEach(pct => {
    const yy = baseY - pct * pxPerPct;
    T(numP, -262, yy + 5, pct + '%', { size: 13.5, weight: 700, anchor: 'end', fill: '#94A3B8', font: FB });
    if (pct > 0) E('line', { x1: -250, y1: yy, x2: 290, y2: yy, stroke: 'rgba(255,255,255,0.12)', 'stroke-dasharray': '5 5' }, numP);
  });
  const states = [
    { name: 'Mississippi', x: -160, before: 6.7, after: 59.8 },
    { name: 'Alabama', x: 20, before: 19.3, after: 51.6 },
    { name: 'Georgia', x: 200, before: 27.4, after: 52.6 },
  ];
  const barEls = states.map(st => {
    const b1 = E('rect', { x: st.x - 54, y: baseY, width: 48, height: 0, rx: 5, fill: '#EF4444' }, numP);
    const b2 = E('rect', { x: st.x + 6, y: baseY, width: 48, height: 0, rx: 5, fill: '#22C55E' }, numP);
    const l1 = T(numP, st.x - 30, baseY - st.before * pxPerPct - 8, st.before + '%', { size: 14, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
    const l2 = T(numP, st.x + 30, baseY - st.after * pxPerPct - 8, st.after + '%', { size: 14.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
    T(numP, st.x, baseY + 24, st.name, { size: 16, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    return { st, b1, b2, l1, l2 };
  });
  // Legend & summary badge
  E('rect', { x: -250, y: 164, width: 14, height: 14, rx: 3, fill: '#EF4444' }, numP);
  T(numP, -228, 176, 'Before VRA (1964/65)', { size: 13.5, weight: 700, fill: '#FCA5A5', font: FB });
  E('rect', { x: -30, y: 164, width: 14, height: 14, rx: 3, fill: '#22C55E' }, numP);
  T(numP, -8, 176, 'After VRA (1967) · 250,000+ registered in 1965!', { size: 13.5, weight: 800, fill: '#56D69B', font: FB });

  // 7. Weighing Roles: MLK Jr. vs LBJ ('weigh')
  const wghP = ep5Panel(d.fg, 710, 440, 'WEIGHING ROLES: MLK JR. & GRASSROOTS vs LBJ', HST9.gold);
  const scale = ep5Scale(wghP, 'GRASSROOTS + MLK', 'PRESIDENT LBJ', '#38BDF8', '#56D69B');
  tr(scale, 0, -74);
  ep5Box(wghP, -316, 18, 304, 114, 'BOTTOM-UP PRESSURE', 'Birmingham, March on Washington,\nFreedom Summer & Selma created\nan unstoppable moral crisis!', { stroke: HST9.sky, tCol: '#38BDF8', tSize: 16, sSize: 13.5 });
  ep5Box(wghP, 12, 18, 304, 114, 'TOP-DOWN LEGISLATION', 'Only LBJ’s Senate mastery could\nbreak the 54-day filibuster &\npass binding federal laws!', { stroke: HST9.good, tCol: '#56D69B', tSize: 16, sSize: 13.5 });
  T(wghP, 0, 168, 'SYNTHESIS: Neither could succeed alone — protest met presidential power!', { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  // 8. Memory Hook 64 = Door / 65 = Vote Alive ('hook6465')
  const hookC = hst9Card(d.fg,
    '**NEVER BLUR 1964 AND 1965!**\n•  **64 = DOOR**: Civil Rights Act opened public spaces, schools & jobs\n•  **65 = VOTE ALIVE**: Voting Rights Act outlawed literacy tests\n•  **2013 Footnote**: **Shelby County v. Holder** struck down federal preclearance!',
    { w: 710, size: 21, stroke: HST9.good, tab: '64 vs 65 HOOK', tabCol: '#15803D', boldFill: '#FFE45C' });

  /* Shots */
  d.shot(0, { set: 'stage', cast: { ledger: { x: 195, y: 460, s: 0.95, mood: 'happy' } } })
    .shot(at('cra64') - 0.05, { set: 'stage', cast: { seal: { x: 195, y: 460, s: 0.95, mood: 'happy' } } })
    .shot(at('gap') - 0.05, { set: 'room', cast: { mr_hall: { x: 195, y: 475, s: 0.94, mood: 'neutral' } } })
    .shot(at('selma') - 0.05, { set: 'stage', cast: { ledger: { x: 195, y: 460, s: 0.95, mood: 'sad' } } })
    .shot(at('vra65') - 0.05, { set: 'stage', cast: { seal: { x: 195, y: 460, s: 0.95, mood: 'happy' } } })
    .shot(at('numbers') - 0.05, { set: 'stage', cast: { lens9: { x: 195, y: 460, s: 0.95, mood: 'happy' } } })
    .shot(at('weigh') - 0.05, { set: 'room', cast: { mr_hall: { x: 195, y: 475, s: 0.94, mood: 'happy' } } })
    .shot(at('hook6465') - 0.05, { set: 'room', cast: { meera: { x: 195, y: 475, s: 0.94, mood: 'happy' } } });

  d.pop(marP, at('march') + 0.05, end('march') + 0.2, 775, 385);
  d.pop(craP, at('cra64') + 0.05, end('cra64') + 0.2, 775, 385);
  d.pop(gapP, at('gap') + 0.05, end('gap') + 0.2, 775, 385);
  d.pop(selP, at('selma') + 0.05, end('selma') + 0.2, 775, 385);
  d.pop(vraP, at('vra65') + 0.05, end('vra65') + 0.2, 775, 385);
  d.pop(numP, at('numbers') + 0.05, end('numbers') + 0.2, 775, 385);
  d.pop(wghP, at('weigh') + 0.05, end('weigh') + 0.2, 775, 385);
  d.pop(hookC, at('hook6465') + 0.05, Infinity, 775, 380);

  return t => {
    d.upd(t);
    op(c1, P(t, mid('cra64', 0.28), 0.22, pop));
    op(c2, P(t, mid('cra64', 0.48), 0.22, pop));
    op(c3, P(t, mid('cra64', 0.68), 0.22, pop));
    bridge.upd(t, P(t, at('selma'), 2.2, easeOut));
    vraP.step(P(t, mid('vra65', 0.05), 0.18, linear) + P(t, mid('vra65', 0.22), 0.18, linear) + P(t, mid('vra65', 0.40), 0.18, linear) + P(t, mid('vra65', 0.56), 0.18, linear));
    // Grouped bar chart animation
    barEls.forEach(({ st, b1, b2, l1, l2 }, i) => {
      const p1 = P(t, mid('numbers', 0.14 + i * 0.14), 0.45, easeOut);
      const p2 = P(t, mid('numbers', 0.30 + i * 0.14), 0.55, easeOut);
      const h1 = st.before * pxPerPct * p1;
      const h2 = st.after * pxPerPct * p2;
      attr(b1, 'y', baseY - h1); attr(b1, 'height', h1);
      attr(b2, 'y', baseY - h2); attr(b2, 'height', h2);
      op(l1, P(t, mid('numbers', 0.24 + i * 0.14), 0.2, linear));
      op(l2, P(t, mid('numbers', 0.42 + i * 0.14), 0.2, linear));
    });
    scale.tilt(Math.sin(t * 2.0) * 6);
  };
});
