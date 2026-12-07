/* Scene 5: Dismantling Apartheid, 1994 & the TRC.
   De Klerk Feb 1990 puzzle -> SHOWPIECE 1: E-U-C-L four converging pressures ->
   2 Feb unbanning & 11 Feb 1990 Mandela freed (27 years) -> CODESA (1991-93) & perilous violence (Boipatong, Chris Hani) ->
   27 April 1994 elections (ep6Ballot, ANC 62.6%, President Mandela, 1995 Rugby World Cup) ->
   SHOWPIECE 2: TRC (1995-98) restorative justice (ubuntu) vs Nuremberg ->
   TRC balanced scale (ep6Scale: truth/peace vs amnesty anger & economic inequality) ->
   Structural collapse + human restraint essay verdict -> 6-date anchor rail (48-60-64-76-90-94). */
scene('democracy', S => {
  const { at, end, mid } = S;
  const d = hst9Director(S);

  d.add('room', hst9Room(d.bg));
  d.add('stage', hst9StageBg(d.bg));
  d.who('meera'); d.who('mr_hall'); d.who('ledger'); d.who('lens9'); d.who('seal');

  // 1. Discovery Puzzle ('puzzle')
  const puzP = ep6Panel(d.fg, 710, 440, 'DISCOVERY: WHY DID F.W. DE KLERK ACT IN 1990?', HST9.gold);
  ep6Box(puzP, -318, -138, 304, 160, '2 FEBRUARY 1990', 'NP President F.W. de Klerk\nstunned Parliament: unbanned\nthe ANC & promised to free\nNelson Mandela!', { fill: 'rgba(56,189,248,0.14)', stroke: HST9.sky, tCol: '#38BDF8', sCol: '#FFFFFF', tSize: 17, sSize: 14 });
  ep6Box(puzP, 14, -138, 304, 160, 'THE PUZZLE', 'De Klerk had previously been\na loyal conservative defender\nof apartheid!\nWhy reverse 42 years of rule?', { fill: 'rgba(245,183,49,0.14)', stroke: HST9.gold, tCol: '#FFE45C', sCol: '#F8FAFC', tSize: 17, sSize: 14 });
  const puzAns = ep6Box(puzP, -318, 42, 636, 146, 'NOT SUDDEN CHARITY — URGENT STRATEGIC REALISM!', 'Four interlocking pressures collided in 1989–90: E – U – C – L!', { fill: 'rgba(86,214,155,0.16)', stroke: HST9.good, tCol: '#56D69B', sCol: '#FFFFFF', tSize: 17.5, sSize: 15 });

  // 2. SHOWPIECE 1: E-U-C-L Converging Forces ('eucl')
  const euclP = ep6Panel(d.fg, 710, 444, 'WHY APARTHEID COLLAPSED: E – U – C – L (1989–90)', HST9.gold);
  const e1 = ep6Box(euclP, -318, -140, 304, 152, 'E · ECONOMIC CRISIS', 'Sanctions, 1985 debt freeze,\ndisinvestment & costly wars in\nAngola & Namibia → white\nbusiness secretly met ANC!', { fill: 'rgba(86,214,155,0.14)', stroke: HST9.good, tCol: '#56D69B', sCol: '#F8FAFC', tSize: 16, sSize: 13.5 });
  const e2 = ep6Box(euclP, 14, -140, 304, 152, 'U · UNGOVERNABLE', 'UDF boycotts, COSATU strikes\n& youth militancy: white\nminority (~13% by 1990)\ncould never rule by force!', { fill: 'rgba(56,189,248,0.14)', stroke: HST9.sky, tCol: '#38BDF8', sCol: '#F8FAFC', tSize: 16, sSize: 13.5 });
  const e3 = ep6Box(euclP, -318, 30, 304, 158, 'C · COLD WAR ENDED (1989)', 'Nov 1989 Fall of Berlin Wall:\n• ANC lost Soviet arms supply\n• West no longer needed\n  Pretoria as “anti-communist”!', { fill: 'rgba(245,183,49,0.16)', stroke: HST9.gold, tCol: '#FFE45C', sCol: '#FFFFFF', tSize: 16, sSize: 13.5 });
  const e4 = ep6Box(euclP, 14, 30, 304, 158, 'L · LEADERSHIP REALISM', 'De Klerk saw a narrow window\nto negotiate; Mandela chose\nreconciliation over revenge!', { fill: 'rgba(167,139,250,0.16)', stroke: HST9.violet, tCol: '#C4B5FD', sCol: '#F8FAFC', tSize: 16, sSize: 13.5 });

  // 3. February 1990 Unbanning & Mandela Released ('release')
  const relP = ep6Panel(d.fg, 710, 440, 'FEBRUARY 1990 · UNBANNING & FREEDOM AFTER 27 YEARS', HST9.good);
  const rel1 = ep6Box(relP, -318, -136, 636, 134, '2 FEBRUARY 1990 · DE KLERK’S SPEECH TO PARLIAMENT', 'Unbanned the ANC, PAC, and South African Communist Party (SACP)\nand lifted key State of Emergency restrictions!', { fill: 'rgba(56,189,248,0.14)', stroke: HST9.sky, tCol: '#38BDF8', sCol: '#FFFFFF', tSize: 17, sSize: 14.5 });
  const rel2 = ep6Box(relP, -318, 18, 636, 168, '11 FEBRUARY 1990 · NELSON MANDELA WALKED FREE!', '• Walked out of Victor Verster Prison after 27 YEARS\n• Rallied Cape Town crowds insisting negotiations — NOT vengeance —\n  would build a democratic, non-racial South Africa!', { fill: 'rgba(86,214,155,0.18)', stroke: HST9.good, tCol: '#56D69B', sCol: '#FFFFFF', tSize: 17.5, sSize: 14.5 });

  // 4. CODESA (1991-93) & Perilous Violence ('codesa')
  const codP = ep6Panel(d.fg, 710, 444, 'CODESA (1991–93) · BRINK OF CIVIL WAR', HST9.bad);
  ep6Box(codP, -318, -140, 636, 86, 'CONVENTION FOR A DEMOCRATIC SOUTH AFRICA (CODESA)', 'Multiparty talks repealed Population Registration, Group Areas & Land Acts (1991)', { fill: 'rgba(56,189,248,0.14)', stroke: HST9.sky, tCol: '#38BDF8', sCol: '#FFFFFF', tSize: 16, sSize: 13.8 });
  const cr1 = ep6Box(codP, -318, -34, 304, 132, '1992 · BOIPATONG MASSACRE', 'Brutal township clashes\nbetween ANC & Inkatha\nFreedom Party (IFP)', { fill: 'rgba(239,68,68,0.18)', stroke: HST9.bad, tCol: '#FCA5A5', sCol: '#FFFFFF', tSize: 16, sSize: 13.8 });
  const cr2 = ep6Box(codP, 14, -34, 304, 132, 'APRIL 1993 · CHRIS HANI', 'Popular ANC/SACP leader\nassassinated by far-right\nextremists!', { fill: 'rgba(239,68,68,0.18)', stroke: HST9.bad, tCol: '#FCA5A5', sCol: '#FFFFFF', tSize: 16, sSize: 13.8 });
  ep6Box(codP, -318, 114, 636, 74, 'MANDELA’S NATIONAL TV APPEAL CALMED THE COUNTRY!', 'Averted civil war → Mandela & de Klerk shared the 1993 Nobel Peace Prize.', { fill: 'rgba(86,214,155,0.16)', stroke: HST9.good, tCol: '#56D69B', sCol: '#FFFFFF', tSize: 16, sSize: 13.8 });

  // 5. 27 April 1994 Multiracial Elections ('vote94')
  const votP = ep6Panel(d.fg, 710, 444, '27 APRIL 1994 · “ONE PERSON, ONE VOTE” DEMOCRACY!', HST9.good);
  const ballot = ep6Ballot(votP, 1.05); tr(ballot, -218, -40);
  ep6Box(votP, -98, -138, 416, 174, 'FIRST MULTIRACIAL ELECTIONS (27 APR 1994)', '• Millions queued peacefully under the hot sun\n• ANC won 62.6% of the national vote!\n• 10 May 1994: Nelson Mandela inaugurated as\n  South Africa’s first Black President\n• Government of National Unity (de Klerk Deputy)', { fill: 'rgba(86,214,155,0.16)', stroke: HST9.good, tCol: '#56D69B', sCol: '#FFFFFF', tSize: 15.5, sSize: 13.6 });
  ep6Box(votP, -318, 54, 636, 134, '1995 RUGBY WORLD CUP FINAL · NATION-BUILDING SYMBOL', 'President Mandela wore Captain François Pienaar’s green-and-gold Springbok\nNo. 6 jersey at Ellis Park — uniting former rivals in the “Rainbow Nation”!', { fill: 'rgba(245,183,49,0.14)', stroke: HST9.gold, tCol: '#FFE45C', sCol: '#F8FAFC', tSize: 16, sSize: 14 });

  // 6. SHOWPIECE 2: TRC (1995-98) Restorative Justice ('trc1')
  const trc1P = ep6Panel(d.fg, 710, 444, 'TRUTH & RECONCILIATION COMMISSION (TRC, 1995–98)', HST9.sky);
  ep6Box(trc1P, -318, -140, 636, 98, 'CHAIRED BY ARCHBISHOP DESMOND TUTU · ROOTED IN UBUNTU', 'Chose RESTORATIVE JUSTICE to heal without civil war — NOT Nuremberg executions!', { fill: 'rgba(56,189,248,0.16)', stroke: HST9.sky, tCol: '#FFE45C', sCol: '#FFFFFF', tSize: 16.5, sSize: 14 });
  const tLeft = ep6Box(trc1P, -318, -22, 304, 210, 'NUREMBERG MODEL ✗\n(NOT CHOSEN)', '• Retributive punishment\n• Trials & executions of\n  defeated leaders\n• Risked sparking brutal\n  racial retaliation', { fill: 'rgba(239,68,68,0.14)', stroke: HST9.bad, tCol: '#FCA5A5', sCol: '#F8FAFC', tSize: 16, sSize: 14 });
  const tRight = ep6Box(trc1P, 14, -22, 304, 210, 'SOUTH AFRICA’S TRC ✓\n(RESTORATIVE JUSTICE)', '• Offered AMNESTY to both\n  apartheid & liberation actors\n• ONLY for FULL, PUBLIC,\n  TRUTHFUL confessions of\n  politically motivated crimes!', { fill: 'rgba(86,214,155,0.16)', stroke: HST9.good, tCol: '#56D69B', sCol: '#FFFFFF', tSize: 16, sSize: 14 });

  // 7. Balanced Evaluation of the TRC ('trc2')
  const trc2P = ep6Panel(d.fg, 710, 444, 'BALANCED VERDICT ON THE TRC & POST-1994 LEGACY', HST9.gold);
  const trcScale = ep6Scale(trc2P, 'STRENGTHS', 'CRITICISMS & LIMITS', HST9.good, HST9.bad); tr(trcScale, 0, -90);
  ep6Box(trc2P, -318, 6, 304, 182, 'MAJOR STRENGTHS', '• Uncovered thousands of\n  hidden atrocities\n• Dignified victims’ stories\n• Helped avert civil war\n  (studied by 30+ countries!)', { fill: 'rgba(86,214,155,0.16)', stroke: HST9.good, tCol: '#56D69B', sCol: '#FFFFFF', tSize: 16, sSize: 13.8 });
  ep6Box(trc2P, 14, 6, 304, 182, 'SHARP CRITICISMS', '• Families (e.g. Steve Biko’s)\n  felt killers escaped justice\n• Political freedom won (1994),\n  yet deep wealth, land &\n  housing inequality lingered!', { fill: 'rgba(239,68,68,0.16)', stroke: HST9.bad, tCol: '#FCA5A5', sCol: '#FFFFFF', tSize: 16, sSize: 13.8 });

  // 8. Essay Verdict ('verdict')
  const verP = hst9Steps(d.fg, 'TOP-BAND ESSAY VERDICT: WHY APARTHEID FELL', [
    ['ROOT', '**Internal resistance** (Soweto, UDF, COSATU)'],
    ['BLOW', '**Financial sanctions** (1985–86 debt crisis)'],
    ['TIMING', '**End of Cold War (1989)** opened talks'],
    ['AGENCY', '**Mandela’s restraint** & **de Klerk’s realism**!'],
  ], { w: 720, stroke: HST9.good });

  // 9. Six Turning-Point Years Rail ('timeline6')
  const railP = ep6Panel(d.fg, 710, 440, 'MASTER TIMELINE: 48 · 60 · 64 · 76 · 90 · 94', HST9.gold);
  const yrs = [
    ['1948', 'Apartheid\nbegins (NP)', HST9.bad],
    ['1960', 'Sharpeville\n(PAC, 69)', HST9.bad],
    ['1964', 'Rivonia life\n(27 yrs)', HST9.gold],
    ['1976', 'Soweto\nUprising', HST9.sky],
    ['1990', 'Mandela\nfreed (11 Feb)', HST9.good],
    ['1994', 'Multiracial\ndemocracy!', HST9.good],
  ];
  const yrGs = yrs.map(([yr, lbl, col], i) => {
    const gx = -260 + (i % 3) * 260;
    const gy = i < 3 ? -78 : 82;
    return ep6Box(railP, gx - 100, gy - 54, 200, 122, yr, lbl, { stroke: col, tCol: col, sCol: '#FFFFFF', tSize: 25, sSize: 14.5 });
  });

  /* Shots */
  d.shot(0, { set: 'room', cast: { mr_hall: { x: 195, y: 475, s: 0.94, mood: 'happy' } } })
    .shot(at('eucl') - 0.05, { set: 'stage', cast: { seal: { x: 195, y: 460, s: 0.95, mood: 'happy' } } })
    .shot(at('release') - 0.05, { set: 'stage', cast: { ledger: { x: 195, y: 460, s: 0.95, mood: 'happy' } } })
    .shot(at('codesa') - 0.05, { set: 'stage', cast: { ledger: { x: 195, y: 460, s: 0.95, mood: 'shock' } } })
    .shot(at('vote94') - 0.05, { set: 'room', cast: { meera: { x: 195, y: 475, s: 0.94, mood: 'happy' } } })
    .shot(at('trc1') - 0.05, { set: 'stage', cast: { lens9: { x: 195, y: 460, s: 0.95, mood: 'neutral' } } })
    .shot(at('trc2') - 0.05, { set: 'stage', cast: { lens9: { x: 195, y: 460, s: 0.95, mood: 'neutral' } } })
    .shot(at('verdict') - 0.05, { set: 'room', cast: { mr_hall: { x: 195, y: 475, s: 0.94, mood: 'happy' } } })
    .shot(at('timeline6') - 0.05, { set: 'room', cast: { meera: { x: 195, y: 475, s: 0.94, mood: 'happy' } } });

  d.pop(puzP, at('puzzle') + 0.05, end('puzzle') + 0.2, 775, 385);
  d.pop(euclP, at('eucl') + 0.05, end('eucl') + 0.2, 775, 385);
  d.pop(relP, at('release') + 0.05, end('release') + 0.2, 775, 385);
  d.pop(codP, at('codesa') + 0.05, end('codesa') + 0.2, 775, 385);
  d.pop(votP, at('vote94') + 0.05, end('vote94') + 0.2, 775, 385);
  d.pop(trc1P, at('trc1') + 0.05, end('trc1') + 0.2, 775, 385);
  d.pop(trc2P, at('trc2') + 0.05, end('trc2') + 0.2, 775, 385);
  d.pop(verP, at('verdict') + 0.05, end('verdict') + 0.2, 775, 385);
  d.pop(railP, at('timeline6') + 0.05, Infinity, 775, 385);

  return t => {
    d.upd(t);
    op(puzAns, P(t, mid('puzzle', 0.48), 0.35, pop));
    op(e1, P(t, mid('eucl', 0.06), 0.20, pop));
    op(e2, P(t, mid('eucl', 0.22), 0.20, pop));
    op(e3, P(t, mid('eucl', 0.38), 0.20, pop));
    op(e4, P(t, mid('eucl', 0.54), 0.20, pop));
    op(rel1, P(t, mid('release', 0.08), 0.24, pop));
    op(rel2, P(t, mid('release', 0.42), 0.28, pop));
    op(cr1, P(t, mid('codesa', 0.36), 0.22, pop));
    op(cr2, P(t, mid('codesa', 0.56), 0.22, pop));
    ballot.drop(P(t, mid('vote94', 0.08), 0.75, linear));
    op(tLeft, P(t, mid('trc1', 0.30), 0.25, pop));
    op(tRight, P(t, mid('trc1', 0.56), 0.25, pop));
    trcScale.tilt(lerp(-7, 4, P(t, mid('trc2', 0.12), 0.75, ease)));
    verP.step(P(t, mid('verdict', 0.04), 0.16, linear) + P(t, mid('verdict', 0.22), 0.16, linear) + P(t, mid('verdict', 0.40), 0.16, linear) + P(t, mid('verdict', 0.58), 0.16, linear));
    yrGs.forEach((g, i) => op(g, P(t, mid('timeline6', 0.04 + i * 0.11), 0.18, pop)));
  };
});
