/* Scene 1: The Architecture of Apartheid (1948-59).
   Minority-rule puzzle -> May 1948 National Party & Petty vs Grand Apartheid ->
   Population Registration & Group Areas (3.5M uprooted) -> 1952 Pass Laws (ep6Dompas) & supporting acts ->
   1953 Bantu Education (10x spending bar & Verwoerd quote) ->
   SHOWPIECE: 1959 Bantustans animated Population vs Land stacked bars (70% Black vs 13% Land / 87% White) ->
   National parliamentary law vs US Jim Crow & economic contradiction -> P-G-P-B-B memory rail. */
scene('apartheid', S => {
  const { at, end, mid } = S;
  const d = hst9Director(S);

  d.add('room', hst9Room(d.bg));
  d.add('stage', hst9StageBg(d.bg));
  d.who('meera'); d.who('mr_hall'); d.who('ledger'); d.who('lens9'); d.who('seal');

  // 1. Discovery Puzzle ('puzzle')
  const puzP = ep6Panel(d.fg, 710, 440, 'DISCOVERY: APARTHEID’S CONTROL PUZZLE (1948)', HST9.gold);
  ep6Box(puzP, -318, -138, 304, 152, 'WHITE MINORITY (<20%)', 'Held parliament, courts,\narmy & police monopoly', { fill: 'rgba(239,68,68,0.16)', stroke: HST9.bad, tCol: '#FCA5A5', sCol: '#FECACA', tSize: 17, sSize: 14 });
  ep6Box(puzP, 14, -138, 304, 152, 'BLACK MAJORITY (~70–75%)', 'Four times larger — AND vital\nto mines, farms & factories!', { fill: 'rgba(56,189,248,0.14)', stroke: HST9.sky, tCol: '#38BDF8', sCol: '#F8FAFC', tSize: 17, sSize: 14 });
  const puzAns = ep6Box(puzP, -318, 36, 636, 152, 'HOW KEEP TOTAL POWER YET USE BLACK LABOUR?', 'Combine racial classification, passbooks, inferior schools &\nBantustans stripping citizenship — “guest workers” in their own land!', { fill: 'rgba(86,214,155,0.15)', stroke: HST9.good, tCol: '#FFE45C', sCol: '#56D69B', tSize: 16.5, sSize: 14.5 });

  // 2. May 1948 + Petty vs Grand Apartheid ('split')
  const splP = ep6Panel(d.fg, 710, 444, 'MAY 1948 · NATIONAL PARTY & TWO LEVELS OF APARTHEID', HST9.gold);
  ep6Box(splP, -318, -142, 636, 86, 'DR. D.F. MALAN’S NATIONAL PARTY · APARTHEID = “APARTNESS”', 'Turned pre-1948 colonial segregation into a total statutory legal machine', { fill: 'rgba(245,183,49,0.14)', stroke: HST9.gold, tCol: '#FFE45C', sCol: '#FFFFFF', tSize: 16.5, sSize: 14 });
  const cPetty = ep6Box(splP, -318, -36, 304, 224, 'PETTY APARTHEID', '• Everyday public spaces:\n  beaches, buses, benches,\n  toilets & lifts\n• 1953 Reservation of\n  Separate Amenities Act\n• Enforced daily hierarchy', { fill: 'rgba(56,189,248,0.14)', stroke: HST9.sky, tCol: '#38BDF8', sCol: '#F8FAFC', tSize: 17.5, sSize: 14 });
  const cGrand = ep6Box(splP, 14, -36, 304, 224, 'GRAND APARTHEID', '• Structural territorial &\n  political exclusion\n• Group Areas, Pass Laws\n  & 10 Bantustans\n• Stripped land, citizenship\n  & national voting rights', { fill: 'rgba(239,68,68,0.16)', stroke: HST9.bad, tCol: '#FCA5A5', sCol: '#F8FAFC', tSize: 17.5, sSize: 14 });

  // 3. Pillars 1 & 2 (1950): Population Registration & Group Areas ('popgroup')
  const pgP = ep6Panel(d.fg, 710, 444, 'PILLARS 1 & 2 (1950) · IDENTITY & FORCED REMOVALS', HST9.bad);
  const p1Box = ep6Box(pgP, -318, -140, 636, 138, '1. POPULATION REGISTRATION ACT (1950)', 'Classified EVERY citizen at birth into four racial groups:\nWhite  ·  Coloured  ·  Indian / Asian  ·  Black (Bantu)\nFoundation of every other apartheid law; tore mixed-heritage families apart!', { fill: 'rgba(56,189,248,0.14)', stroke: HST9.sky, tCol: '#38BDF8', sCol: '#FFFFFF', tSize: 17.5, sSize: 14 });
  const p2Box = ep6Box(pgP, -318, 18, 636, 170, '2. GROUP AREAS ACT (1950)', 'Divided towns and cities into strictly segregated racial zones\nForcibly uprooted OVER 3.5 MILLION Black, Coloured & Indian residents\nDestroyed vibrant communities: Sophiatown (1955) & District Six (1966)!', { fill: 'rgba(239,68,68,0.16)', stroke: HST9.bad, tCol: '#FCA5A5', sCol: '#FFFFFF', tSize: 17.5, sSize: 14.5 });

  // 4. Pillar 3: 1952 Pass Laws (dompas) & Supporting Laws ('passes')
  const pasP = ep6Panel(d.fg, 710, 444, 'PILLAR 3 · 1952 PASS LAWS (DOMPAS) & REPRESSION', HST9.gold);
  const dompas = ep6Dompas(pasP, 1.05); tr(dompas, -214, -56);
  ep6Box(pasP, -96, -134, 412, 160, '3. PASS LAWS (ABOLITION OF PASSES, 1952)', '• Mandatory dompas for Black citizens aged 16+\n• Policed cheap migrant labour in white cities\n• Failing to show it meant instant arrest\n  (hundreds of thousands jailed every year!)', { fill: 'rgba(245,183,49,0.14)', stroke: HST9.gold, tCol: '#FFE45C', sCol: '#F8FAFC', tSize: 16, sSize: 13.8 });
  const sLaw1 = ep6Box(pasP, -318, 46, 202, 140, 'MIXED MARRIAGES\n(1949)', 'Banned interracial\nmarriage by law', { stroke: HST9.bad, tCol: '#FCA5A5', tSize: 15, sSize: 13.5 });
  const sLaw2 = ep6Box(pasP, -101, 46, 202, 140, 'IMMORALITY ACT\n(1950)', 'Criminalised\ninterracial relations', { stroke: HST9.bad, tCol: '#FCA5A5', tSize: 15, sSize: 13.5 });
  const sLaw3 = ep6Box(pasP, 116, 46, 202, 140, 'SUPPRESSION OF\nCOMMUNISM (1950)', 'Vague label banning\ncritics without trial!', { stroke: HST9.violet, tCol: '#C4B5FD', tSize: 14.5, sSize: 13.5 });

  // 5. Pillar 4: 1953 Bantu Education Act ('bantu')
  const banP = ep6Panel(d.fg, 710, 444, 'PILLAR 4 · BANTU EDUCATION ACT (1953)', HST9.bad);
  E('rect', { x: -318, y: -140, width: 636, height: 142, rx: 14, fill: 'rgba(15,23,42,0.9)', stroke: HST9.gold, 'stroke-width': 2.5 }, banP);
  T(banP, 0, -110, 'STATE FUNDING PER PUPIL (ROUGH RATIO: 10× HIGHER FOR WHITE PUPILS)', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(banP, -296, -72, 'White pupil', { size: 15, weight: 800, fill: '#38BDF8' });
  E('rect', { x: -186, y: -90, width: 470, height: 24, rx: 8, fill: '#1E293B' }, banP);
  const wBar = E('rect', { x: -186, y: -90, width: 0, height: 24, rx: 8, fill: '#38BDF8' }, banP);
  T(banP, -296, -30, 'Black pupil', { size: 15, weight: 800, fill: '#FCA5A5' });
  E('rect', { x: -186, y: -48, width: 470, height: 24, rx: 8, fill: '#1E293B' }, banP);
  const bBar = E('rect', { x: -186, y: -48, width: 0, height: 24, rx: 8, fill: '#EF4444' }, banP);
  ep6Box(banP, -318, 18, 636, 170, 'MINISTER HENDRIK VERWOERD TO PARLIAMENT (1953):', '“What is the use of teaching the Bantu child mathematics\nwhen it cannot use it in practice?”\nGoal: supply cheap unskilled labour & suppress an educated Black middle class!', { fill: 'rgba(239,68,68,0.16)', stroke: HST9.bad, tCol: '#FFE45C', sCol: '#FFFFFF', tSize: 16, sSize: 14.5 });

  // 6. SHOWPIECE: Pillar 5 — 1959 Bantustans Population vs Land ('bantustans')
  const homP = ep6Panel(d.fg, 710, 444, 'PILLAR 5 · 1959 BANTUSTANS: PEOPLE VS LAND!', HST9.bad);
  T(homP, -310, -112, 'POPULATION SHARE (APPROX. 1960)', { size: 15.5, weight: 800, fill: '#FFFFFF' });
  const popTrack = G(homP);
  E('rect', { x: -310, y: -98, width: 620, height: 48, rx: 8, fill: '#0F172A', stroke: '#475569', 'stroke-width': 2 }, popTrack);
  const pBlk = E('rect', { x: -310, y: -98, width: 0, height: 48, rx: 8, fill: '#38BDF8' }, popTrack);
  const pCol = E('rect', { x: 124, y: -98, width: 0, height: 48, rx: 4, fill: '#64748B' }, popTrack);
  const pWht = E('rect', { x: 198, y: -98, width: 0, height: 48, rx: 8, fill: '#EF4444' }, popTrack);
  const tPBlk = T(popTrack, -93, -68, 'Black Majority (~70%+)', { size: 15.5, weight: 800, anchor: 'middle', fill: '#0F172A' });
  const tPCol = T(popTrack, 161, -68, 'Col./Ind.', { size: 11.5, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  const tPWht = T(popTrack, 254, -68, 'White (~18%)', { size: 13.5, weight: 800, anchor: 'middle', fill: '#FFFFFF' });

  T(homP, -310, -16, 'LAND ALLOCATION UNDER BANTU SELF-GOVERNMENT ACT (1959)', { size: 15.5, weight: 800, fill: '#FFE45C' });
  const lndTrack = G(homP);
  E('rect', { x: -310, y: -2, width: 620, height: 48, rx: 8, fill: '#0F172A', stroke: '#475569', 'stroke-width': 2 }, lndTrack);
  const lBlk = E('rect', { x: -310, y: -2, width: 0, height: 48, rx: 8, fill: '#38BDF8' }, lndTrack);
  const lWht = E('rect', { x: -229, y: -2, width: 0, height: 48, rx: 8, fill: '#EF4444' }, lndTrack);
  const tLBlk = T(lndTrack, -270, 28, '13%', { size: 16, weight: 800, anchor: 'middle', fill: '#0F172A' });
  const tLWht = T(lndTrack, 40, 28, 'White-Designated South Africa: 87% (Cities, Gold Mines & Best Farms)', { size: 14, weight: 800, anchor: 'middle', fill: '#FFFFFF' });

  ep6Box(homP, -310, 68, 620, 120, '10 FRAGMENTED ETHNIC “HOMELANDS” (e.g. TRANSKEI, KWAZULU)', 'Claimed Black South Africans were citizens of poor rural Bantustans —\nstripping them of national citizenship and the vote in 87% of South Africa!', { fill: 'rgba(245,183,49,0.14)', stroke: HST9.gold, tCol: '#FFE45C', sCol: '#F8FAFC', tSize: 15.5, sSize: 14 });

  // 7. National Law vs US Jim Crow & Economic Contradiction ('contradict')
  const conP = ep6Panel(d.fg, 710, 440, 'NO HIGHER COURT — YET AN ECONOMIC CONTRADICTION', HST9.sky);
  ep6Box(conP, -318, -138, 304, 174, 'VS US JIM CROW', '• US: state laws overruled\n  by federal Supreme Court\n• SA: NATIONAL Parliament\n  law — zero domestic court\n  could strike it down!', { fill: 'rgba(56,189,248,0.14)', stroke: HST9.sky, tCol: '#38BDF8', sCol: '#F8FAFC', tSize: 17, sSize: 14 });
  ep6Box(conP, 14, -138, 304, 174, 'BUILT-IN CONTRADICTION', '• Booming mines & factories\n  needed MILLIONS of Black\n  workers in Johannesburg\n  & Cape Town — making\n  “total separation” impossible!', { fill: 'rgba(245,183,49,0.14)', stroke: HST9.gold, tCol: '#FFE45C', sCol: '#F8FAFC', tSize: 17, sSize: 14 });
  ep6Box(conP, -318, 56, 636, 130, 'THE INTERLOCKING LEGAL MACHINE', 'Population Registration labelled you → Bantu Education capped your skills →\nPass Laws policed where you worked → Group Areas & Bantustans took your vote!', { fill: 'rgba(86,214,155,0.14)', stroke: HST9.good, tCol: '#56D69B', sCol: '#FFFFFF', tSize: 16.5, sSize: 14 });

  // 8. Meera P-G-P-B-B Hook ('hook1')
  const hkP = hst9Steps(d.fg, 'FIVE PILLAR LAWS: P – G – P – B – B', [
    ['P · 1950', '**Population Registration** — race at birth'],
    ['G · 1950', '**Group Areas** — 3.5M uprooted (District Six)'],
    ['P · 1952', '**Pass Laws (dompas)** — policed city labour'],
    ['B · 1953', '**Bantu Education** — 10× white funding'],
    ['B · 1959', '**Bantustans** — 10 homelands, **13% land**!'],
  ], { w: 720, stroke: HST9.good });

  /* Shots */
  d.shot(0, { set: 'room', cast: { mr_hall: { x: 195, y: 475, s: 0.94, mood: 'happy' } } })
    .shot(at('split') - 0.05, { set: 'stage', cast: { ledger: { x: 195, y: 460, s: 0.95, mood: 'neutral' } } })
    .shot(at('popgroup') - 0.05, { set: 'stage', cast: { ledger: { x: 195, y: 460, s: 0.95, mood: 'annoyed' } } })
    .shot(at('passes') - 0.05, { set: 'stage', cast: { seal: { x: 195, y: 460, s: 0.95, mood: 'annoyed' } } })
    .shot(at('bantu') - 0.05, { set: 'stage', cast: { lens9: { x: 195, y: 460, s: 0.95, mood: 'shock' } } })
    .shot(at('bantustans') - 0.05, { set: 'stage', cast: { ledger: { x: 195, y: 460, s: 0.95, mood: 'shock' } } })
    .shot(at('contradict') - 0.05, { set: 'room', cast: { mr_hall: { x: 195, y: 475, s: 0.94, mood: 'neutral' } } })
    .shot(at('hook1') - 0.05, { set: 'room', cast: { meera: { x: 195, y: 475, s: 0.94, mood: 'happy' } } });

  d.pop(puzP, at('puzzle') + 0.05, end('puzzle') + 0.2, 775, 385);
  d.pop(splP, at('split') + 0.05, end('split') + 0.2, 775, 385);
  d.pop(pgP, at('popgroup') + 0.05, end('popgroup') + 0.2, 775, 385);
  d.pop(pasP, at('passes') + 0.05, end('passes') + 0.2, 775, 385);
  d.pop(banP, at('bantu') + 0.05, end('bantu') + 0.2, 775, 385);
  d.pop(homP, at('bantustans') + 0.05, end('bantustans') + 0.2, 775, 385);
  d.pop(conP, at('contradict') + 0.05, end('contradict') + 0.2, 775, 385);
  d.pop(hkP, at('hook1') + 0.05, Infinity, 775, 385);

  return t => {
    d.upd(t);
    op(puzAns, P(t, mid('puzzle', 0.48), 0.35, pop));
    op(cPetty, P(t, mid('split', 0.35), 0.26, pop));
    op(cGrand, P(t, mid('split', 0.62), 0.26, pop));
    op(p1Box, P(t, mid('popgroup', 0.08), 0.25, pop));
    op(p2Box, P(t, mid('popgroup', 0.45), 0.25, pop));
    dompas.open(P(t, mid('passes', 0.14), 0.75, linear));
    op(sLaw1, P(t, mid('passes', 0.38), 0.20, pop));
    op(sLaw2, P(t, mid('passes', 0.48), 0.20, pop));
    op(sLaw3, P(t, mid('passes', 0.58), 0.20, pop));
    attr(wBar, 'width', 440 * P(t, mid('bantu', 0.14), 0.55, easeOut));
    attr(bBar, 'width', 44 * P(t, mid('bantu', 0.14), 0.55, easeOut));
    // Bantustans dual animated bars
    const bp1 = P(t, mid('bantustans', 0.10), 0.55, easeOut);
    attr(pBlk, 'width', 434 * bp1);
    attr(pCol, 'width', 74 * bp1);
    attr(pWht, 'width', 112 * bp1);
    op(tPBlk, clamp((bp1 - 0.4) * 3));
    op(tPCol, clamp((bp1 - 0.45) * 3));
    op(tPWht, clamp((bp1 - 0.5) * 3));
    const bp2 = P(t, mid('bantustans', 0.44), 0.60, easeOut);
    attr(lBlk, 'width', 81 * bp2);
    attr(lWht, 'width', 539 * bp2);
    op(tLBlk, clamp((bp2 - 0.4) * 3));
    op(tLWht, clamp((bp2 - 0.5) * 3));
    hkP.step(P(t, mid('hook1', 0.04), 0.14, linear) + P(t, mid('hook1', 0.18), 0.14, linear) + P(t, mid('hook1', 0.34), 0.14, linear) + P(t, mid('hook1', 0.50), 0.14, linear) + P(t, mid('hook1', 0.64), 0.14, linear));
  };
});
