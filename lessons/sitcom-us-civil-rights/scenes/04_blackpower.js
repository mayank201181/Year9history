/* Scene 4: Malcolm X, Black Power & the Black Panther Party (1965-1968).
   Watts 1965 discovery puzzle -> De jure vs De facto segregation -> Malcolm X (NOI, self-defence) ->
   SHOWPIECE Malcolm X's 1964 evolution timeline (March break -> April Hajj to Mecca -> OAAU) ->
   Stokely Carmichael "Black Power!" (1966) + 1968 Mexico City Olympics podium ->
   Black Panther Party (Oct 1966, Ten-Point Program, Patrols + Free Breakfast) ->
   COINTELPRO & White Backlash (Nixon 1968) -> Radical Flank Effect balance scale -> Meera wrap. */
scene('blackpower', S => {
  const { at, end, mid } = S;
  const d = hst9Director(S);

  d.add('room', hst9Room(d.bg));
  d.add('stage', hst9StageBg(d.bg));
  d.who('meera'); d.who('mr_hall'); d.who('ledger'); d.who('lens9'); d.who('seal');

  // 1. Discovery Puzzle: Watts Uprising (August 1965) ('watts')
  const watP = ep5Panel(d.fg, 710, 440, 'DISCOVERY: JUST FIVE DAYS AFTER THE 1965 ACT…', HST9.bad);
  ep5Box(watP, -316, -138, 632, 92, 'AUGUST 1965 · SIX-DAY UPRISING IN WATTS, LOS ANGELES', 'Followed by major urban riots in Newark & Detroit (1967)!', { fill: 'rgba(239,68,68,0.18)', stroke: HST9.bad, tCol: '#FCA5A5', sCol: '#FFFFFF', tSize: 17.5, sSize: 14.5 });
  ep5Box(watP, -316, -24, 304, 118, 'NO JIM CROW LAWS!', 'Los Angeles had NO “Whites\nOnly” signs on buses or cafes', { stroke: HST9.sky, tCol: '#38BDF8', tSize: 17, sSize: 14 });
  ep5Box(watP, 12, -24, 304, 118, 'FULL VOTING ACCESS!', 'Black citizens in California\ncould ALREADY vote!', { stroke: HST9.good, tCol: '#56D69B', tSize: 17, sSize: 14 });
  const watQ = ep5Box(watP, -316, 112, 632, 76, 'SO WHY WERE NORTHERN & WESTERN YOUTHS STILL FURIOUS?', 'Southern legal victories had NOT fixed Northern economic & police injustice!', { fill: 'rgba(245,183,49,0.16)', stroke: HST9.gold, tCol: '#FFE45C', sCol: '#FFFFFF', tSize: 16.5, sSize: 14.5 });

  // 2. De jure vs De facto Segregation ('defacto')
  const defC = hst9Compare(d.fg,
    { title: 'DE JURE SEGREGATION (SOUTH)', col: HST9.sky,
      body: '• Enforced by **written Jim Crow law**\n• Segregated schools, buses & ballots\n• Largely dismantled by **1964 & 1965 Acts**' },
    { title: 'DE FACTO SEGREGATION (NORTH/WEST)', col: HST9.bad,
      body: '• Existed in **everyday practice**\n• **2× unemployment**, slums & poor schools\n• Routine **police brutality** — left untouched!' },
    { w: 724 });

  // 3. Malcolm X: Nation of Islam Era ('malcolm1')
  const mx1P = ep5Panel(d.fg, 710, 440, 'MALCOLM X (1925–1965) · NATION OF ISLAM VOICE', HST9.gold);
  ep5Box(mx1P, -316, -138, 632, 82, 'REJECTED INTEGRATION AS BEGGING FROM AN OPPRESSIVE SOCIETY', 'Mocked 1963 March on Washington as the “Farce on Washington”', { fill: 'rgba(245,183,49,0.14)', stroke: HST9.gold, tCol: '#FFE45C', sCol: '#FFFFFF', tSize: 16.5, sSize: 14 });
  const p1 = ep5Box(mx1P, -316, -34, 200, 146, 'BLACK PRIDE', 'Dignity, African\nheritage & identity', { stroke: HST9.gold, tCol: '#FFE45C', tSize: 16.5, sSize: 13.5 });
  const p2 = ep5Box(mx1P, -100, -34, 200, 146, 'SELF-RELIANCE', 'Independent Black\nbusinesses & power', { stroke: HST9.sky, tCol: '#38BDF8', tSize: 16.5, sSize: 13.5 });
  const p3 = ep5Box(mx1P, 116, -34, 200, 146, 'SELF-DEFENCE', '“By any means\nnecessary” vs attacks', { stroke: HST9.bad, tCol: '#FCA5A5', tSize: 16.5, sSize: 13.5 });
  ep5Box(mx1P, -316, 128, 632, 58, 'KEY DISTINCTION: SELF-DEFENCE against racist attacks — NOT unprovoked aggression!', null, { fill: 'rgba(86,214,155,0.16)', stroke: HST9.good, tCol: '#56D69B', tSize: 15 });

  // 4. SHOWPIECE: Malcolm X's 1964 Evolution Timeline ('malcolm2')
  const mx2P = ep5Panel(d.fg, 710, 444, 'MALCOLM X’S CRUCIAL 1964 EVOLUTION', HST9.sky);
  const e1 = ep5Box(mx2P, -318, -130, 194, 152, 'MARCH 1964', 'Broke with the\nNation of Islam\n(NOI)', { stroke: HST9.gold, tCol: '#FFE45C', tSize: 16.5, sSize: 14 });
  const e2 = ep5Box(mx2P, -97, -130, 194, 152, 'APRIL 1964', 'Pilgrimage (Hajj)\nto Mecca: saw all\nraces equal!', { fill: 'rgba(56,189,248,0.16)', stroke: HST9.sky, tCol: '#38BDF8', tSize: 16.5, sSize: 14 });
  const e3 = ep5Box(mx2P, 124, -130, 194, 152, '1964–FEB 1965', 'Founded OAAU;\nopen to multiracial\nalliances!', { fill: 'rgba(86,214,155,0.16)', stroke: HST9.good, tCol: '#56D69B', tSize: 16.5, sSize: 14 });
  const evA1 = arrow(mx2P, -120, -54, -100, -54, { color: HST9.gold, width: 4, head: 9 });
  const evA2 = arrow(mx2P, 100, -54, 121, -54, { color: HST9.good, width: 4, head: 9 });
  ep5Box(mx2P, -318, 48, 636, 138, 'ORGANISATION OF AFRO-AMERICAN UNITY (OAAU)', 'Rejected racial separatism while keeping Black pride & self-defence.\nAssassinated in February 1965 — yet his ideas reshaped the late 1960s!', { fill: 'rgba(30,41,59,0.96)', stroke: HST9.violet, tCol: '#C4B5FD', sCol: '#F8FAFC', tSize: 17, sSize: 14.5 });

  // 5. Stokely Carmichael & Black Power (1966) + 1968 Olympics ('carmichael')
  const bpP = ep5Panel(d.fg, 710, 444, 'JUNE 1966 · STOKELY CARMICHAEL & “BLACK POWER!”', HST9.gold);
  ep5Box(bpP, -316, -140, 366, 224, 'STOKELY CARMICHAEL (KWAME TURE)', 'SNCC chairman tired of seeing\npeaceful marchers beaten & murdered\n\n• Independent Black political control\n• Black economic institutions\n• Cultural pride: “BLACK IS BEAUTIFUL”', { fill: 'rgba(245,183,49,0.14)', stroke: HST9.gold, tCol: '#FFE45C', sCol: '#F8FAFC', tSize: 16, sSize: 13.5 });
  E('rect', { x: 66, y: -140, width: 250, height: 224, rx: 14, fill: 'rgba(15,23,42,0.92)', stroke: HST9.sky, 'stroke-width': 2.5 }, bpP);
  T(bpP, 191, -112, '1968 MEXICO CITY OLYMPICS', { size: 14, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  const pod = ep5Podium(bpP); tr(pod, 191, -12);
  T(bpP, 191, 62, 'Tommie Smith & John Carlos', { size: 13.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  ep5Box(bpP, -316, 102, 632, 84, 'GLOBAL CULTURAL IMPACT', 'Raised gloved fists on the world’s sports stage turned Black pride into a global symbol!', { fill: 'rgba(56,189,248,0.14)', stroke: HST9.sky, tCol: '#38BDF8', sCol: '#FFFFFF', tSize: 16.5, sSize: 14.5 });

  // 6. Black Panther Party (Oct 1966) ('panthers')
  const panP = ep5Panel(d.fg, 710, 444, 'OCTOBER 1966 · THE BLACK PANTHER PARTY (OAKLAND)', HST9.violet);
  ep5Box(panP, -316, -140, 632, 78, 'HUEY P. NEWTON & BOBBY SEALE · TEN-POINT PROGRAM', 'Demanded jobs, decent housing, fair trials & an end to police brutality!', { fill: 'rgba(167,139,250,0.16)', stroke: HST9.violet, tCol: '#C4B5FD', sCol: '#FFFFFF', tSize: 16.5, sSize: 14 });
  const pn1 = ep5Box(panP, -316, -42, 304, 224, '1. COMMUNITY PATROLS', 'Armed patrols monitoring\npolice brutality in Oakland\n\n(Legal under California’s\nopen-carry laws at the time)', { fill: 'rgba(245,183,49,0.12)', stroke: HST9.gold, tCol: '#FFE45C', sCol: '#F8FAFC', tSize: 17, sSize: 14.5 });
  const pn2 = ep5Box(panP, 12, -42, 304, 224, '2. “SURVIVAL PROGRAMS”', '• Free Breakfast for Children\n  (tens of thousands weekly!)\n• Free community health clinics\n• Practical urban aid!', { fill: 'rgba(86,214,155,0.16)', stroke: HST9.good, tCol: '#56D69B', sCol: '#F8FAFC', tSize: 17, sSize: 14.5 });

  // 7. COINTELPRO & White Backlash ('cointelpro')
  const coiP = ep5Panel(d.fg, 710, 440, 'LIMITS: FBI COINTELPRO & WHITE BACKLASH', HST9.bad);
  ep5Box(coiP, -316, -138, 304, 152, 'FBI COINTELPRO', 'Secret FBI programme\ninfiltrated & disrupted Black\nPanthers & civil rights groups\n+ violent shootouts', { fill: 'rgba(239,68,68,0.16)', stroke: HST9.bad, tCol: '#FCA5A5', sCol: '#F8FAFC', tSize: 16.5, sSize: 14 });
  ep5Box(coiP, 12, -138, 304, 152, 'WHITE BACKLASH (1968)', 'Urban riots & militant slogans\nalarmed moderate white voters\n→ helped Richard Nixon’s\n“law and order” victory!', { fill: 'rgba(239,68,68,0.16)', stroke: HST9.bad, tCol: '#FCA5A5', sCol: '#F8FAFC', tSize: 16.5, sSize: 14 });
  ep5Box(coiP, -316, 36, 632, 148, 'FUNDING & MOVEMENT DIVISIONS', 'When SNCC expelled white members, it lost crucial donor funding —\nwidening the split between integrationist and separatist wings.', { fill: 'rgba(30,41,59,0.96)', stroke: HST9.gold, tCol: '#FFE45C', sCol: '#F8FAFC', tSize: 17, sSize: 14.5 });

  // 8. Radical Flank Effect Balance Scale ('flank')
  const flkP = ep5Panel(d.fg, 710, 440, 'DID BLACK POWER HELP OR HARM? THE BALANCED VIEW', HST9.good);
  const scale = ep5Scale(flkP, 'COSTS / BACKLASH', 'GAINS / PRIDE', '#EF4444', '#56D69B');
  tr(scale, 0, -76);
  ep5Box(flkP, -316, 16, 632, 166, 'THE “RADICAL FLANK EFFECT”', '• Met urgent Northern urban poverty & built lasting cultural pride\n• Militant voices rejecting gradualism made worried white politicians\n  FAR MORE ANXIOUS to negotiate with Dr. Martin Luther King Jr.!', { fill: 'rgba(86,214,155,0.16)', stroke: HST9.good, tCol: '#56D69B', sCol: '#FFFFFF', tSize: 17.5, sSize: 14.5 });

  // 9. Meera fix card ('meerafix')
  const fixC = hst9Card(d.fg,
    '**BLACK POWER WITHOUT STEREOTYPES:**\n•  **Malcolm X**: **self-defence** + **1964 Hajj** shift toward multiracial solidarity\n•  **Black Panthers**: patrols + **Free Breakfast** & clinics (inspired the **1975** US federal **School Breakfast Program**!)',
    { w: 710, size: 21, stroke: HST9.good, tab: 'NUANCE LOCKED IN', tabCol: '#15803D', boldFill: '#FFE45C' });

  /* Shots */
  d.shot(0, { set: 'room', cast: { mr_hall: { x: 195, y: 475, s: 0.94, mood: 'shock' } } })
    .shot(at('defacto') - 0.05, { set: 'stage', cast: { seal: { x: 195, y: 460, s: 0.95, mood: 'annoyed' } } })
    .shot(at('malcolm1') - 0.05, { set: 'stage', cast: { ledger: { x: 195, y: 460, s: 0.95, mood: 'neutral' } } })
    .shot(at('malcolm2') - 0.05, { set: 'stage', cast: { lens9: { x: 195, y: 460, s: 0.95, mood: 'happy' } } })
    .shot(at('carmichael') - 0.05, { set: 'stage', cast: { ledger: { x: 195, y: 460, s: 0.95, mood: 'happy' } } })
    .shot(at('panthers') - 0.05, { set: 'stage', cast: { seal: { x: 195, y: 460, s: 0.95, mood: 'happy' } } })
    .shot(at('cointelpro') - 0.05, { set: 'stage', cast: { lens9: { x: 195, y: 460, s: 0.95, mood: 'sad' } } })
    .shot(at('flank') - 0.05, { set: 'room', cast: { mr_hall: { x: 195, y: 475, s: 0.94, mood: 'happy' } } })
    .shot(at('meerafix') - 0.05, { set: 'room', cast: { meera: { x: 195, y: 475, s: 0.94, mood: 'happy' } } });

  d.pop(watP, at('watts') + 0.05, end('watts') + 0.2, 775, 385);
  d.pop(defC, at('defacto') + 0.05, end('defacto') + 0.2, 775, 385);
  d.pop(mx1P, at('malcolm1') + 0.05, end('malcolm1') + 0.2, 775, 385);
  d.pop(mx2P, at('malcolm2') + 0.05, end('malcolm2') + 0.2, 775, 385);
  d.pop(bpP, at('carmichael') + 0.05, end('carmichael') + 0.2, 775, 385);
  d.pop(panP, at('panthers') + 0.05, end('panthers') + 0.2, 775, 385);
  d.pop(coiP, at('cointelpro') + 0.05, end('cointelpro') + 0.2, 775, 385);
  d.pop(flkP, at('flank') + 0.05, end('flank') + 0.2, 775, 385);
  d.pop(fixC, at('meerafix') + 0.05, Infinity, 775, 380);

  return t => {
    d.upd(t);
    op(watQ, P(t, mid('watts', 0.56), 0.3, pop));
    op(p1, P(t, mid('malcolm1', 0.22), 0.22, pop));
    op(p2, P(t, mid('malcolm1', 0.42), 0.22, pop));
    op(p3, P(t, mid('malcolm1', 0.62), 0.22, pop));
    op(e1, P(t, mid('malcolm2', 0.10), 0.22, pop));
    evA1.set(P(t, mid('malcolm2', 0.26), 0.22, easeOut));
    op(e2, P(t, mid('malcolm2', 0.34), 0.22, pop));
    evA2.set(P(t, mid('malcolm2', 0.54), 0.22, easeOut));
    op(e3, P(t, mid('malcolm2', 0.62), 0.22, pop));
    pod.raise(P(t, mid('carmichael', 0.52), 0.65, easeOut));
    op(pn1, P(t, mid('panthers', 0.25), 0.25, pop));
    op(pn2, P(t, mid('panthers', 0.55), 0.25, pop));
    scale.tilt(Math.sin(t * 2.1) * 7);
  };
});
