/* Scene 5: 1968 verdict, sources & essay skills.
   MLK 1968 Poor People's Campaign, 4 April assassination & Fair Housing Act ->
   Two Visions comparison matrix (MLK & SCLC vs Malcolm X & Black Power converging by 1968) ->
   SHOWPIECE Kerner Commission (1968) verbatim quote reversing Plessy ->
   NOP source evaluation (Kerner vs Southern governor "outside agitators") ->
   1968 Wins vs 1968 Limits scorecard -> Top-band Year 9 essay checklist -> B-M-L-S-F-B-W-C-S-V wrap. */
scene('verdict', S => {
  const { at, end, mid } = S;
  const d = hst9Director(S);

  d.add('room', hst9Room(d.bg));
  d.add('stage', hst9StageBg(d.bg));
  d.who('meera'); d.who('mr_hall'); d.who('ledger'); d.who('lens9'); d.who('seal');

  // 1. MLK's 1967-68 Pivot & Fair Housing Act ('converge')
  const cnvP = ep5Panel(d.fg, 710, 440, '1967–1968 · MLK’S FINAL PIVOT & FAIR HOUSING ACT', HST9.sky);
  ep5Box(cnvP, -316, -138, 304, 152, 'ECONOMIC JUSTICE & ANTI-WAR', 'MLK launched the Poor People’s\nCampaign & openly opposed\nthe Vietnam War', { fill: 'rgba(56,189,248,0.14)', stroke: HST9.sky, tCol: '#38BDF8', sCol: '#F8FAFC', tSize: 16, sSize: 14 });
  ep5Box(cnvP, 12, -138, 304, 152, '4 APRIL 1968 · MEMPHIS', 'Dr. Martin Luther King Jr. was\nassassinated — sparking grief\n& unrest across US cities', { fill: 'rgba(239,68,68,0.14)', stroke: HST9.bad, tCol: '#FCA5A5', sCol: '#FECACA', tSize: 16.5, sSize: 14 });
  ep5Box(cnvP, -316, 36, 632, 148, 'FAIR HOUSING ACT (APRIL 1968)', 'Passed days after King’s murder: outlawed racial discrimination\nin the sale, rental, and financing of housing across the USA!', { fill: 'rgba(86,214,155,0.16)', stroke: HST9.good, tCol: '#56D69B', sCol: '#FFFFFF', tSize: 17.5, sSize: 15 });

  // 2. Two Visions Comparison ('compare')
  const cmpP = ep5Panel(d.fg, 710, 444, 'TWO VISIONS OF FREEDOM: CONVERGING BY 1968', HST9.gold);
  ep5Box(cmpP, -318, -140, 306, 240, 'MLK JR. & SCLC (MAINSTREAM)', '• Goal: Integration & federal laws\n• Method: Strict non-violence\n• Allies: Interracial church coalitions\n• Base: Jim Crow US South\n• Win: 1964 & 1965 federal Acts', { fill: 'rgba(56,189,248,0.14)', stroke: HST9.sky, tCol: '#38BDF8', sCol: '#F8FAFC', tSize: 16, sSize: 13.5 });
  ep5Box(cmpP, 12, -140, 306, 240, 'MALCOLM X & BLACK POWER', '• Goal: Self-determination & pride\n• Method: Self-defence & local aid\n• Allies: Black-led independence\n• Base: Northern & Western ghettos\n• Win: Cultural pride & clinics', { fill: 'rgba(167,139,250,0.14)', stroke: HST9.violet, tCol: '#C4B5FD', sCol: '#F8FAFC', tSize: 16, sSize: 13.5 });
  const cnvBar = ep5Box(cmpP, -318, 118, 636, 70, 'CONVERGENCE BY 1968: BOTH TARGETED ECONOMIC INJUSTICE!', 'MLK’s Poor People’s Campaign met Black Power’s focus on urban poverty.', { fill: 'rgba(245,183,49,0.16)', stroke: HST9.gold, tCol: '#FFE45C', sCol: '#FFFFFF', tSize: 16, sSize: 14 });

  // 3. SHOWPIECE: Kerner Commission (1968) Quote ('kerner')
  const kerP = ep5Panel(d.fg, 710, 444, 'OFFICIAL SOURCE · THE KERNER COMMISSION (1968)', HST9.bad);
  ep5Box(kerP, -316, -138, 632, 74, 'APPOINTED BY PRESIDENT LBJ AFTER 1967 DETROIT & NEWARK RIOTS', 'Mainstream presidential inquiry — NOT a radical protest group!', { fill: 'rgba(56,189,248,0.14)', stroke: HST9.sky, tCol: '#38BDF8', sCol: '#FFFFFF', tSize: 15.5, sSize: 14 });
  const qBox = G(kerP);
  E('rect', { x: -316, y: -44, width: 632, height: 146, rx: 16, fill: 'rgba(239,68,68,0.16)', stroke: HST9.bad, 'stroke-width': 3 }, qBox);
  T(qBox, 0, -4, '“Our nation is moving toward two societies,', { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(qBox, 0, 32, 'one black, one white—', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(qBox, 0, 72, 'SEPARATE AND UNEQUAL.”', { size: 26, weight: 800, anchor: 'middle', fill: '#FCA5A5', ls: 1 });
  const revNote = ep5Box(kerP, -316, 118, 632, 68, 'ECHOED PLESSY’S “SEPARATE BUT EQUAL” IN REVERSE!', 'Proved 1964–65 laws had NOT cured urban poverty or housing segregation.', { fill: 'rgba(245,183,49,0.14)', stroke: HST9.gold, tCol: '#FFE45C', sCol: '#F8FAFC', tSize: 16, sSize: 14 });

  // 4. NOP Source Analysis ('nop')
  const nopC = hst9Compare(d.fg,
    { title: 'KERNER REPORT (1968)', col: HST9.good,
      body: '• **Origin**: LBJ’s own presidential inquiry\n• **Purpose**: Diagnose causes of 1967 riots\n• **Weight**: Official self-criticism gives\n  **huge credibility** on urban limits!' },
    { title: 'GOVERNOR SPEECH', col: HST9.bad,
      body: '• **Origin**: Segregationist state politician\n• **Claim**: Blames **“outside agitators”**\n• **Purpose**: Deflect blame from local\n  Jim Crow — **never take at face value!**' },
    { w: 724 });

  // 5. 1968 Achievements ('balance')
  const winP = ep5Panel(d.fg, 710, 440, 'WEIGHING 1968 · MAJOR LEGAL & POLITICAL WINS', HST9.good);
  const w1 = ep5Box(winP, -316, -136, 304, 150, 'DE JURE JIM CROW ENDED', '• 1964 Civil Rights Act\n• 1965 Voting Rights Act\n• 1968 Fair Housing Act', { fill: 'rgba(86,214,155,0.16)', stroke: HST9.good, tCol: '#56D69B', sCol: '#F8FAFC', tSize: 16.5, sSize: 14.5 });
  const w2 = ep5Box(winP, 12, -136, 304, 150, 'POLITICAL REPRESENTATION', 'Black voter registration surged\n& Black elected officials rose\nsharply across the South!', { fill: 'rgba(56,189,248,0.16)', stroke: HST9.sky, tCol: '#38BDF8', sCol: '#F8FAFC', tSize: 16, sSize: 14 });
  const w3 = ep5Box(winP, -316, 36, 632, 148, 'SOCIAL & CULTURAL BREAKTHROUGHS', '• Expanding Black middle class & university access\n• Lasting cultural confidence & dignity (“Black is Beautiful”)', { fill: 'rgba(245,183,49,0.14)', stroke: HST9.gold, tCol: '#FFE45C', sCol: '#FFFFFF', tSize: 17.5, sSize: 15 });

  // 6. 1968 Limits ('limits')
  const limP = ep5Panel(d.fg, 710, 440, 'WEIGHING 1968 · PERSISTENT LIMITS & BACKLASH', HST9.bad);
  const l1 = ep5Box(limP, -316, -136, 304, 150, 'ECONOMIC GAP', 'Black poverty remained\nROUGHLY 3× the white rate;\nNorthern slums persisted', { fill: 'rgba(239,68,68,0.16)', stroke: HST9.bad, tCol: '#FCA5A5', sCol: '#F8FAFC', tSize: 17, sSize: 14.5 });
  const l2 = ep5Box(limP, 12, -136, 304, 150, 'POLITICAL BACKLASH', '“Southern Strategy” & fierce\nresistance to school busing\nand housing integration', { fill: 'rgba(239,68,68,0.16)', stroke: HST9.bad, tCol: '#FCA5A5', sCol: '#F8FAFC', tSize: 17, sSize: 14.5 });
  const l3 = ep5Box(limP, -316, 36, 632, 148, 'ESSAY VERDICT: SPLIT LEGAL vs ECONOMIC!', 'Legal (de jure) equality was largely won by 1968 —\nbut economic & residential (de facto) equality remained unfinished!', { fill: 'rgba(245,183,49,0.14)', stroke: HST9.gold, tCol: '#FFE45C', sCol: '#FFFFFF', tSize: 17.5, sSize: 15 });

  // 7. Top-Band Year 9 Essay Checklist ('chains')
  const chnP = hst9Steps(d.fg, 'TOP-BAND YEAR 9 CIVIL RIGHTS ESSAY CHECKLIST', [
    ['CHAINS', 'Link **non-violence → TV → federal law**'],
    ['COLD WAR', 'Cite **Soviet propaganda** on presidents'],
    ['GRASSROOTS', 'Credit **Parks, Baker, Hamer & SNCC**'],
    ['VERDICT', 'Split **legal (de jure)** vs **economic**!'],
  ], { w: 720, stroke: HST9.sky });

  // 8. Meera Chronology Mnemonic Wrap ('meerawrap')
  const mrP = ep5Panel(d.fg, 710, 440, 'CHRONOLOGY HOOK: B–M–L–S–F–B–W–C–S–V (1954–65)', HST9.good);
  const items = [
    ['B', 'Brown\n(1954)'], ['M', 'Montgomery\n(1955)'], ['L', 'Little Rock\n(1957)'], ['S', 'Sit-ins\n(1960)'], ['F', 'Freedom\nRides (61)'],
    ['B', 'Birmingham\n(1963)'], ['W', 'Washington\n(1963)'], ['C', 'Civil Rights\nAct (64)'], ['S', 'Selma\n(1965)'], ['V', 'Voting Rights\nAct (65)'],
  ];
  const chips = items.map(([lt, nm], i) => {
    const col = i < 5 ? HST9.sky : HST9.good;
    const x = -318 + (i % 5) * 129;
    const y = i < 5 ? -124 : 10;
    return ep5Box(mrP, x, y, 120, 114, lt, nm, { stroke: col, tCol: '#FFE45C', sCol: '#F8FAFC', tSize: 25, sSize: 12.5 });
  });
  T(mrP, 0, 168, '10 Milestones in Exact Order + Balanced 1968 Legal vs Economic Verdict!', { size: 16.5, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  /* Shots */
  d.shot(0, { set: 'room', cast: { mr_hall: { x: 195, y: 475, s: 0.94, mood: 'sad' } } })
    .shot(at('compare') - 0.05, { set: 'stage', cast: { seal: { x: 195, y: 460, s: 0.95, mood: 'happy' } } })
    .shot(at('kerner') - 0.05, { set: 'stage', cast: { lens9: { x: 195, y: 460, s: 0.95, mood: 'neutral' } } })
    .shot(at('nop') - 0.05, { set: 'stage', cast: { lens9: { x: 195, y: 460, s: 0.95, mood: 'happy' } } })
    .shot(at('balance') - 0.05, { set: 'stage', cast: { ledger: { x: 195, y: 460, s: 0.95, mood: 'happy' } } })
    .shot(at('limits') - 0.05, { set: 'stage', cast: { ledger: { x: 195, y: 460, s: 0.95, mood: 'annoyed' } } })
    .shot(at('chains') - 0.05, { set: 'room', cast: { mr_hall: { x: 195, y: 475, s: 0.94, mood: 'happy' } } })
    .shot(at('meerawrap') - 0.05, { set: 'room', cast: { meera: { x: 195, y: 475, s: 0.94, mood: 'happy' } } });

  d.pop(cnvP, at('converge') + 0.05, end('converge') + 0.2, 775, 385);
  d.pop(cmpP, at('compare') + 0.05, end('compare') + 0.2, 775, 385);
  d.pop(kerP, at('kerner') + 0.05, end('kerner') + 0.2, 775, 385);
  d.pop(nopC, at('nop') + 0.05, end('nop') + 0.2, 775, 385);
  d.pop(winP, at('balance') + 0.05, end('balance') + 0.2, 775, 385);
  d.pop(limP, at('limits') + 0.05, end('limits') + 0.2, 775, 385);
  d.pop(chnP, at('chains') + 0.05, end('chains') + 0.2, 775, 385);
  d.pop(mrP, at('meerawrap') + 0.05, Infinity, 775, 385);

  return t => {
    d.upd(t);
    op(cnvBar, P(t, mid('compare', 0.65), 0.3, pop));
    op(qBox, P(t, mid('kerner', 0.28), 0.35, pop));
    op(revNote, P(t, mid('kerner', 0.70), 0.3, pop));
    op(w1, P(t, mid('balance', 0.12), 0.22, pop));
    op(w2, P(t, mid('balance', 0.42), 0.22, pop));
    op(w3, P(t, mid('balance', 0.68), 0.22, pop));
    op(l1, P(t, mid('limits', 0.14), 0.22, pop));
    op(l2, P(t, mid('limits', 0.44), 0.22, pop));
    op(l3, P(t, mid('limits', 0.70), 0.22, pop));
    chnP.step(P(t, mid('chains', 0.05), 0.18, linear) + P(t, mid('chains', 0.22), 0.18, linear) + P(t, mid('chains', 0.40), 0.18, linear) + P(t, mid('chains', 0.56), 0.18, linear));
    chips.forEach((c, i) => op(c, P(t, mid('meerawrap', 0.05 + i * 0.06), 0.18, pop)));
  };
});
