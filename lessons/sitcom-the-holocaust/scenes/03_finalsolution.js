/* Scene 3: WWII, ghettos & the 'Final Solution' (1939–1945).
   WWII turning-point discovery (500,000 vs millions in Poland & USSR) ->
   Stage 1: Ghettos (Warsaw Ghetto Nov 1940) -> Aktion T4 (from 1939) ->
   Stage 2: Einsatzgruppen (June 1941, Babi Yar 33,771) ->
   SHOWPIECE Stage 3: Wannsee Conference (20 Jan 1942 coordination, NOT start) ->
   Stage 4: Concentration vs Six Extermination Camps (Auschwitz-Birkenau) ->
   Bureaucratic complicity network -> Sober Memorial Human Cost Panel (6 Million Jews + others) ->
   Meera's 4-stage wartime framework. */
scene('finalsolution', S => {
  const { at, end, mid } = S;
  const d = hst9Director(S);

  d.add('room', hst9Room(d.bg));
  d.add('stage', hst9StageBg(d.bg));
  d.who('meera'); d.who('mr_hall'); d.who('ledger'); d.who('lens9'); d.who('seal');

  /* 1. Discovery Puzzle: What Changed After Sept 1939? ('puzzle') */
  const puzP = ep3Panel(d.fg, 710, 440, 'DISCOVERY: HOW WWII RADICALISED NAZI POLICY', HST9.gold);
  ep3Box(puzP, -314, -130, 286, 174, 'BEFORE SEPT 1939', '~500,000 Jews in Germany\n\nPrimary Nazi policy:\nforced emigration &\neconomic confiscation', {
    fill: 'rgba(245,183,49,0.14)', stroke: HST9.gold, tCol: '#FFE45C', sCol: '#F8FAFC', tSize: 17.5, sSize: 14,
  });
  const warArr = arrow(puzP, -22, -42, 22, -42, { color: HST9.bad, width: 6, head: 13 });
  ep3Box(puzP, 28, -130, 286, 174, 'AFTER 1939–1941', '3+ million Jews in Poland\n& millions in the USSR\n\nEmigration closed off;\noccupation turned to genocide', {
    fill: 'rgba(239,68,68,0.18)', stroke: HST9.bad, tCol: '#FCA5A5', sCol: '#FFFFFF', tSize: 17.5, sSize: 14,
  });
  ep3Box(puzP, -314, 68, 628, 114, 'WHY THE SECOND WORLD WAR WAS THE CATALYST:', 'Military conquest brought millions of Eastern European Jews under Nazi control\nand brutalised wartime occupation into systematic continent-wide mass murder.', {
    fill: 'rgba(30,41,59,0.92)', stroke: HST9.sky, tCol: '#38BDF8', sCol: '#FFFFFF', tSize: 17, sSize: 14.5,
  });

  /* 2. Stage 1: Occupation & Forced Ghettos ('ghettos') */
  const gheP = ep3Panel(d.fg, 710, 440, 'STAGE 1 · FORCED GHETTOS (1939–1941)', HST9.gold);
  ep3Box(gheP, -314, -130, 628, 72, '1 SEPTEMBER 1939: GERMANY INVADES POLAND', 'Overcrowded, walled urban districts isolating occupied Jewish communities', {
    fill: 'rgba(245,183,49,0.14)', stroke: HST9.gold, tCol: '#FFE45C', sCol: '#FFFFFF', tSize: 17.5, sSize: 14.5,
  });
  const gh1 = ep3Box(gheP, -314, -36, 302, 134, 'WARSAW GHETTO (NOV 1940)', '400,000+ people packed\ninto ~1.3 square miles\n(largest Nazi ghetto; also Łódź)', {
    fill: 'rgba(239,68,68,0.16)', stroke: HST9.bad, tCol: '#FCA5A5', sCol: '#FFFFFF', tSize: 16.5, sSize: 14,
  });
  const gh2 = ep3Box(gheP, 12, -36, 302, 134, 'LETHAL CONDITIONS', 'Deliberate starvation rations,\nforced labour, lack of medicine\n& deadly typhus epidemics', {
    fill: 'rgba(239,68,68,0.16)', stroke: HST9.bad, tCol: '#FCA5A5', sCol: '#FFFFFF', tSize: 16.5, sSize: 14,
  });
  T(gheP, 0, 150, 'Tens of thousands died inside ghettos before mass deportations even began.', { size: 15.5, weight: 800, anchor: 'middle', fill: '#E2E8F0', font: FB });

  /* 3. Aktion T4 (from 1939) ('t4') */
  const t4P = ep3Panel(d.fg, 710, 430, 'PRECURSOR TO DEATH CAMPS: AKTION T4 (1939+)', HST9.violet);
  ep3Box(t4P, -312, -120, 624, 126, 'OVER 250,000 DISABLED PEOPLE MURDERED', 'Nazi regime secretly murdered people with physical\nand mental disabilities in Germany and occupied lands', {
    fill: 'rgba(167,139,250,0.16)', stroke: HST9.violet, tCol: '#C4B5FD', sCol: '#FFFFFF', tSize: 19, sSize: 15,
  });
  ep3Box(t4P, -312, 28, 624, 134, 'WHY HISTORIANS LINK AKTION T4 TO THE HOLOCAUST:', 'T4 personnel tested carbon-monoxide gas chambers and crematoria —\ntechniques and staff later adapted directly for extermination camps in Poland.', {
    fill: 'rgba(239,68,68,0.16)', stroke: HST9.bad, tCol: '#FFE45C', sCol: '#FFFFFF', tSize: 17, sSize: 14.5,
  });

  /* 4. Stage 2: Einsatzgruppen (June 1941) ('einsatz') */
  const einP = ep3Panel(d.fg, 710, 444, 'STAGE 2 · EINSATZGRUPPEN (FROM JUNE 1941)', HST9.bad);
  ep3Box(einP, -314, -134, 628, 72, '22 JUNE 1941: OPERATION BARBAROSSA (INVASION OF USSR)', 'Four SS mobile killing squads + army units + local collaborators', {
    fill: 'rgba(239,68,68,0.20)', stroke: HST9.bad, tCol: '#FFE45C', sCol: '#FFFFFF', tSize: 17, sSize: 14.5,
  });
  const e1 = ep3Box(einP, -314, -40, 302, 138, 'MASS SHOOTINGS', 'Targeted Jewish men,\nwomen & children, alongside\nSoviet POWs & Roma', {
    stroke: HST9.bad, tCol: '#FCA5A5', tSize: 17.5, sSize: 14,
  });
  const e2 = ep3Box(einP, 12, -40, 302, 138, 'BABI YAR (29–30 SEPT 1941)', 'Outside Kyiv: 33,771 Jews\nmurdered by shooting\nin just two days', {
    fill: 'rgba(239,68,68,0.22)', stroke: HST9.gold, tCol: '#FFE45C', sCol: '#FFFFFF', tSize: 16.5, sSize: 14,
  });
  ep3Box(einP, -314, 114, 628, 72, 'ESTIMATED TOLL: ~1.5 TO 2 MILLION JEWS SHOT', 'Mass murder was already raging across Eastern Europe during 1941', {
    fill: 'rgba(30,41,59,0.92)', stroke: HST9.gold, tCol: '#FFE45C', sCol: '#E2E8F0', tSize: 17.5, sSize: 14,
  });

  /* 5. SHOWPIECE: Wannsee Conference (20 January 1942) ('wannsee') */
  const wanP = ep3Panel(d.fg, 710, 444, 'STAGE 3 · WANNSEE CONFERENCE (20 JAN 1942)', HST9.sky);
  ep3Box(wanP, -314, -136, 302, 126, 'WHO ATTENDED (BERLIN)', 'Chair: Reinhard Heydrich\nMinutes: Adolf Eichmann\n15 senior SS & civil officials', {
    fill: 'rgba(56,189,248,0.14)', stroke: HST9.sky, tCol: '#38BDF8', sCol: '#FFFFFF', tSize: 16.5, sSize: 14,
  });
  ep3Box(wanP, 12, -136, 302, 126, 'MINISTRIES ALIGNED', 'Transport · Railways · Justice\nForeign Affairs · Occupation\nCoordinating “Final Solution”', {
    fill: 'rgba(245,183,49,0.14)', stroke: HST9.gold, tCol: '#FFE45C', sCol: '#FFFFFF', tSize: 16.5, sSize: 14,
  });
  const wClar = ep3Box(wanP, -314, 14, 628, 174, 'CRITICAL EXAM DISTINCTION: COORDINATED — DID NOT START', '✗  Wrong: “Wannsee began the Holocaust in 1942”\n✓  Fact: Einsatzgruppen shootings (June 1941) & Chełmno gassings (Dec 1941)\n    had ALREADY begun — Wannsee organised Europe-wide rail deportations!', {
    fill: 'rgba(86,214,155,0.14)', stroke: HST9.good, tCol: '#56D69B', sCol: '#FFFFFF', tSize: 16.5, sSize: 14,
  });

  /* 6. Stage 4: Extermination Camps vs Concentration Camps ('camps') */
  const cmpP = ep3Panel(d.fg, 710, 444, 'STAGE 4 · SIX EXTERMINATION CAMPS IN POLAND', HST9.bad);
  ep3Box(cmpP, -314, -134, 294, 174, 'PURE KILLING CENTRES', '• Chełmno (Dec 1941)\n• Bełżec\n• Sobibór\n• Treblinka\n(Built solely for murder)', {
    fill: 'rgba(239,68,68,0.18)', stroke: HST9.bad, tCol: '#FCA5A5', sCol: '#FFFFFF', tSize: 16.5, sSize: 14,
  });
  ep3Box(cmpP, 20, -134, 294, 174, 'DUAL LABOUR + KILLING', '• Majdanek\n• Auschwitz-Birkenau\n  Largest complex · Zyklon B\n  ~1.1M murdered (~960k Jews)', {
    fill: 'rgba(239,68,68,0.22)', stroke: HST9.gold, tCol: '#FFE45C', sCol: '#FFFFFF', tSize: 16.5, sSize: 14,
  });
  ep3Box(cmpP, -314, 62, 628, 124, 'DISTINCT FROM EARLY CONCENTRATION CAMPS (1933+)', 'Camps like Dachau (1933) imprisoned opponents for terror & forced labour;\nthe six extermination camps (1941–45) carried out industrial mass murder.', {
    fill: 'rgba(56,189,248,0.14)', stroke: HST9.sky, tCol: '#38BDF8', sCol: '#FFFFFF', tSize: 16.5, sSize: 14.5,
  });

  /* 7. Bureaucratic Complicity Network ('network') */
  const netP = ep3Panel(d.fg, 710, 434, 'WHO CARRIED IT OUT? A VAST STATE NETWORK', HST9.gold);
  ep3Box(netP, -312, -124, 624, 72, 'NOT HITLER & THE SS ALONE', 'Industrial genocide across a continent required ordinary state institutions:', {
    fill: 'rgba(245,183,49,0.14)', stroke: HST9.gold, tCol: '#FFE45C', sCol: '#FFFFFF', tSize: 17.5, sSize: 14.5,
  });
  const roles = [
    ['Civil Servants', 'Census & decrees'],
    ['Railway Officials', 'Deportation trains'],
    ['Army & Police', 'Occupation terror'],
    ['Industrialists', 'Forced labour'],
    ['Local Collaborators', 'Across occupied Europe'],
    ['SS & Leadership', 'Directed the system'],
  ];
  const rBoxes = roles.map(([tit, sub], i) => {
    const col = i % 3, row = Math.floor(i / 3);
    return ep3Box(netP, -312 + col * 212, -32 + row * 108, 200, 92, tit, sub, {
      stroke: i === 5 ? HST9.bad : HST9.sky, tCol: i === 5 ? '#FCA5A5' : '#38BDF8', sCol: '#F8FAFC', tSize: 15.5, sSize: 13.5,
    });
  });

  /* 8. Sober Memorial Human Cost Panel ('cost') */
  const cstP = ep3Panel(d.fg, 710, 444, 'THE HUMAN COST BY MAY 1945', HST9.gold);
  const memCandle = ep3Candle(cstP, 0.85); tr(memCandle, -252, -38);
  ep3Box(cstP, -184, -126, 496, 146, 'SIX MILLION EUROPEAN JEWS MURDERED', 'Roughly two-thirds of Europe’s pre-war Jewish population\nIncluding 1.5 million children', {
    fill: 'rgba(239,68,68,0.18)', stroke: HST9.bad, tCol: '#FFE45C', sCol: '#FFFFFF', tSize: 18.5, sSize: 15,
  });
  ep3Box(cstP, -314, 42, 628, 144, 'ALONGSIDE MILLIONS OF OTHER VICTIMS OF NAZI TERROR', 'Hundreds of thousands of Roma & Sinti · People with disabilities (Aktion T4)\nMillions of Soviet POWs · Polish civilians\nPolitical prisoners · Jehovah’s Witnesses · Gay men', {
    fill: 'rgba(30,41,59,0.94)', stroke: '#94A3B8', tCol: '#E2E8F0', sCol: '#CBD5E1', tSize: 16.5, sSize: 14,
  });

  /* 9. Meera's 4-Stage Framework ('summary') */
  const sumP = ep3Panel(d.fg, 710, 434, 'WARTIME RADICALISATION: FOUR STAGES (1939–1945)', HST9.good);
  const stages = [
    ['1. GHETTOS', '1939–1941 · Warsaw & Łódź · starvation & typhus', HST9.gold],
    ['2. T4 & EINSATZGRUPPEN', '1939–1941 · Gas tests + 1.5–2M shot (Babi Yar)', HST9.bad],
    ['3. WANNSEE CONFERENCE', '20 Jan 1942 · Coordinated rail deportations', HST9.sky],
    ['4. EXTERMINATION CAMPS', '1941–1945 · Six camps in Poland (Auschwitz, Treblinka)', HST9.violet],
  ];
  const sRows = stages.map(([tag, desc, col], i) =>
    ep3Box(sumP, -312, -126 + i * 78, 624, 66, tag, desc, {
      fill: 'rgba(30,41,59,0.92)', stroke: col, tCol: col, sCol: '#FFFFFF', tSize: 16, sSize: 14,
    })
  );

  /* Shots */
  d.shot(0, { set: 'room', cast: { mr_hall: { x: 195, y: 475, s: 0.94, mood: 'neutral' } } })
    .shot(at('ghettos') - 0.05, { set: 'stage', cast: { ledger: { x: 195, y: 460, s: 0.95, mood: 'sad' } } })
    .shot(at('t4') - 0.05, { set: 'stage', cast: { seal: { x: 195, y: 460, s: 0.95, mood: 'sad' } } })
    .shot(at('einsatz') - 0.05, { set: 'stage', cast: { ledger: { x: 195, y: 460, s: 0.95, mood: 'sad' } } })
    .shot(at('wannsee') - 0.05, { set: 'stage', cast: { lens9: { x: 195, y: 460, s: 0.95, mood: 'neutral' } } })
    .shot(at('camps') - 0.05, { set: 'stage', cast: { seal: { x: 195, y: 460, s: 0.95, mood: 'sad' } } })
    .shot(at('network') - 0.05, { set: 'room', cast: { mr_hall: { x: 195, y: 475, s: 0.94, mood: 'neutral' } } })
    .shot(at('cost') - 0.05, { set: 'stage', cast: { lens9: { x: 195, y: 460, s: 0.95, mood: 'sad' } } })
    .shot(at('summary') - 0.05, { set: 'room', cast: { meera: { x: 195, y: 475, s: 0.94, mood: 'neutral' } } });

  d.pop(puzP, at('puzzle') + 0.05, end('puzzle') + 0.2, 775, 385);
  d.pop(gheP, at('ghettos') + 0.05, end('ghettos') + 0.2, 775, 385);
  d.pop(t4P, at('t4') + 0.05, end('t4') + 0.2, 775, 385);
  d.pop(einP, at('einsatz') + 0.05, end('einsatz') + 0.2, 775, 385);
  d.pop(wanP, at('wannsee') + 0.05, end('wannsee') + 0.2, 775, 385);
  d.pop(cmpP, at('camps') + 0.05, end('camps') + 0.2, 775, 385);
  d.pop(netP, at('network') + 0.05, end('network') + 0.2, 775, 385);
  d.pop(cstP, at('cost') + 0.05, end('cost') + 0.2, 775, 385);
  d.pop(sumP, at('summary') + 0.05, Infinity, 775, 385);

  return t => {
    d.upd(t);
    warArr.set(P(t, mid('puzzle', 0.26), 0.4, easeOut));
    op(gh1, P(t, mid('ghettos', 0.30), 0.24, pop));
    op(gh2, P(t, mid('ghettos', 0.58), 0.24, pop));
    op(e1, P(t, mid('einsatz', 0.22), 0.24, pop));
    op(e2, P(t, mid('einsatz', 0.56), 0.24, pop));
    op(wClar, P(t, mid('wannsee', 0.42), 0.28, pop));
    rBoxes.forEach((b, i) => op(b, P(t, mid('network', 0.14 + i * 0.11), 0.22, pop)));
    memCandle.upd(t);
    sRows.forEach((r, i) => op(r, P(t, mid('summary', 0.12 + i * 0.18), 0.24, pop)));
  };
});
