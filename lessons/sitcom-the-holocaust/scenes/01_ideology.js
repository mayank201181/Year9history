/* Scene 1: Antisemitism & Nazi racial ideology.
   1933 demographic discovery (<1% of Germany) -> Long-term historical/religious antisemitism ->
   SHOWPIECE Religious vs Nazi Racial Antisemitism transformation ->
   Crisis & Scapegoating (1918, 1923, 1925 Mein Kampf, 1929 Great Depression) ->
   Racial Hygiene & Other Targeted Groups -> 30 Jan 1933 & Goebbels Total State Propaganda ->
   Worked Example: 1936 Nazi Biology Textbook (NOP source analysis) -> Meera's Core Insight. */
scene('ideology', S => {
  const { at, end, mid } = S;
  const d = hst9Director(S);

  d.add('room', hst9Room(d.bg));
  d.add('stage', hst9StageBg(d.bg));
  d.who('meera'); d.who('mr_hall'); d.who('ledger'); d.who('lens9'); d.who('seal');

  /* 1. Discovery Puzzle: 1933 Demographics ('puzzle') */
  const puzP = ep3Panel(d.fg, 710, 440, 'DISCOVERY: GERMANY’S POPULATION IN 1933', HST9.gold);
  // Population proportion visual bar
  T(puzP, 0, -116, 'Total German Population (1933): ~67 Million', { size: 18, weight: 800, anchor: 'middle', fill: '#E2E8F0' });
  E('rect', { x: -306, y: -96, width: 612, height: 34, rx: 10, fill: '#334155', stroke: '#64748B', 'stroke-width': 2 }, puzP);
  const jewSliver = E('rect', { x: -306, y: -96, width: 10, height: 34, rx: 4, fill: HST9.gold }, puzP);
  T(puzP, -306, -40, 'Jewish citizens: ~500,000 (LESS THAN 1%)', { size: 17, weight: 800, fill: '#FFE45C' });

  ep3Box(puzP, -306, -12, 294, 102, 'DEEP EUROPEAN ROOTS', 'Lived across Europe for\nover 1,000 years · Largely\nintegrated into society', {
    fill: 'rgba(56,189,248,0.14)', stroke: HST9.sky, tCol: '#38BDF8', sCol: '#F8FAFC', tSize: 16.5, sSize: 13.5,
  });
  ep3Box(puzP, 12, -12, 294, 102, 'LOYAL WWI SERVICE', 'Thousands of German Jews\nfought for Germany in the\nFirst World War (1914–18)', {
    fill: 'rgba(86,214,155,0.14)', stroke: HST9.good, tCol: '#56D69B', sCol: '#F8FAFC', tSize: 16.5, sSize: 13.5,
  });
  const puzQ = ep3Box(puzP, -306, 108, 612, 86, 'THE HISTORICAL QUESTION:', 'How did the Nazis persuade millions of ordinary citizens\nto view a tiny, integrated minority as an existential threat?', {
    fill: 'rgba(245,183,49,0.14)', stroke: HST9.gold, tCol: '#FFE45C', sCol: '#FFFFFF', tSize: 17.5, sSize: 15,
  });

  /* 2. Historical / Religious Antisemitism ('religious') */
  const relP = ep3Panel(d.fg, 710, 440, 'LONG-TERM HISTORICAL ANTISEMITISM (PRE-1933)', HST9.sky);
  ep3Box(relP, -310, -134, 620, 74, 'ANTISEMITISM = PREJUDICE OR HOSTILITY AGAINST JEWS', 'Existed across medieval & early modern Europe for centuries before Hitler', {
    fill: 'rgba(56,189,248,0.14)', stroke: HST9.sky, tCol: '#38BDF8', sCol: '#FFFFFF', tSize: 17, sSize: 14.5,
  });
  const r1 = ep3Box(relP, -310, -40, 194, 126, 'RELIGIOUS\nHOSTILITY', 'Focused on Jewish\nfaith & practices', {
    stroke: '#94A3B8', tCol: '#FFE45C', tSize: 16, sSize: 13.5,
  });
  const r2 = ep3Box(relP, -97, -40, 194, 126, 'RESTRICTIONS &\nEXPULSIONS', 'Land bans & periodic\nforced expulsions', {
    stroke: '#94A3B8', tCol: '#FFE45C', tSize: 16, sSize: 13.5,
  });
  const r3 = ep3Box(relP, 116, -40, 194, 126, 'VIOLENT\nPOGROMS', 'Organised mob\nattacks on Jewish\ncommunities', {
    stroke: HST9.bad, tCol: '#FCA5A5', tSize: 16, sSize: 13.5,
  });
  ep3Box(relP, -310, 106, 620, 84, 'KEY DIFFERENCE UNDER OLDER RELIGIOUS PREJUDICE:', 'In theory, religious conversion to Christianity could alter a person’s legal status', {
    fill: 'rgba(245,183,49,0.14)', stroke: HST9.gold, tCol: '#FFE45C', sCol: '#F8FAFC', tSize: 17, sSize: 14.5,
  });

  /* 3. SHOWPIECE: Religious vs Nazi Racial Antisemitism ('racial') */
  const racP = ep3Panel(d.fg, 710, 444, 'SHIFT: FROM RELIGIOUS TO NAZI RACIAL IDEOLOGY', HST9.bad);
  ep3Box(racP, -316, -136, 286, 214, 'OLDER RELIGIOUS\nPREJUDICE', '• Targeted faith & belief\n• Social & economic\n  stereotypes\n• Conversion could\n  change legal status', {
    fill: 'rgba(148,163,184,0.14)', stroke: '#94A3B8', tCol: '#E2E8F0', sCol: '#CBD5E1', tSize: 16.5, sSize: 14,
  });
  const shiftArr = arrow(racP, -24, -30, 24, -30, { color: HST9.bad, width: 6, head: 13 });
  ep3Box(racP, 30, -136, 286, 214, 'NAZI RACIAL\nANTISEMITISM', '• False biological “race”\n• “Aryan” master race &\n  Lebensraum (living space)\n• Conversion or WWI\n  service = NO ESCAPE', {
    fill: 'rgba(239,68,68,0.18)', stroke: HST9.bad, tCol: '#FCA5A5', sCol: '#FFFFFF', tSize: 16.5, sSize: 14,
  });
  const racFoot = ep3Box(racP, -316, 98, 632, 92, 'PSEUDO-SCIENTIFIC RACISM (COMPLETELY FALSE SCIENCE)', 'Nazi ideology defined Jews as an unchangeable biological “anti-race” —\nmaking compromise or assimilation impossible once the Nazis held state power', {
    fill: 'rgba(245,183,49,0.14)', stroke: HST9.gold, tCol: '#FFE45C', sCol: '#FFFFFF', tSize: 16.5, sSize: 14,
  });

  /* 4. Crisis & Scapegoating ('scapegoat') */
  const scpP = ep3Panel(d.fg, 710, 440, 'CRISIS & SCAPEGOATING (1918–1929)', HST9.gold);
  const cr1 = ep3Box(scpP, -314, -126, 146, 122, '1918', 'WWI Defeat &\nTreaty of\nVersailles', { stroke: HST9.sky, tCol: '#38BDF8', tSize: 18, sSize: 13.5 });
  const cr2 = ep3Box(scpP, -152, -126, 146, 122, '1923', 'Severe\nHyperinflation\nCrisis', { stroke: HST9.gold, tCol: '#FFE45C', tSize: 18, sSize: 13.5 });
  const cr3 = ep3Box(scpP, 10, -126, 146, 122, '1925', 'Hitler writes\nMein Kampf\n(ideology)', { stroke: '#A78BFA', tCol: '#C4B5FD', tSize: 18, sSize: 13.5 });
  const cr4 = ep3Box(scpP, 172, -126, 142, 122, '1929', 'Great\nDepression\nturning point', { fill: 'rgba(239,68,68,0.18)', stroke: HST9.bad, tCol: '#FCA5A5', tSize: 18, sSize: 13.5 });
  const scapCard = ep3Box(scpP, -314, 24, 628, 164, 'THE FALSE “STAB-IN-THE-BACK” MYTH', 'Nazi propaganda falsely blamed Jews and socialists for betraying Germany in 1918.\n\nEconomic collapse after 1929 turned fringe racial ideas into a mass political threat.', {
    fill: 'rgba(239,68,68,0.16)', stroke: HST9.bad, tCol: '#FFE45C', sCol: '#FFFFFF', tSize: 18, sSize: 15,
  });

  /* 5. Racial Hygiene & Other Targeted Groups ('others') */
  const othP = ep3Panel(d.fg, 710, 434, 'NAZI “RACIAL HYGIENE” & OTHER TARGETED GROUPS', HST9.violet);
  ep3Box(othP, -312, -126, 624, 72, 'IDEOLOGY OF NATIONAL “PURITY” (VOLKSGEMEINSCHAFT)', 'Excluded any minority or individual judged unfit by the regime', {
    fill: 'rgba(167,139,250,0.14)', stroke: HST9.violet, tCol: '#C4B5FD', sCol: '#F8FAFC', tSize: 17, sSize: 14.5,
  });
  ep3Box(othP, -312, -32, 298, 96, 'ROMA & SINTI PEOPLE', 'Falsely labelled racial outsiders;\nhundreds of thousands murdered', { stroke: HST9.bad, tCol: '#FCA5A5', tSize: 16.5, sSize: 13.5 });
  ep3Box(othP, 14, -32, 298, 96, 'PEOPLE WITH DISABILITIES', 'Physical & mental disabilities\ntargeted under Aktion T4', { stroke: HST9.bad, tCol: '#FCA5A5', tSize: 16.5, sSize: 13.5 });
  ep3Box(othP, -312, 82, 624, 96, 'OTHER NON-CONFORMISTS & OPPONENTS', 'Political opponents · Jehovah’s Witnesses · Gay men · Soviet POWs & Polish civilians', {
    fill: 'rgba(30,41,59,0.92)', stroke: HST9.gold, tCol: '#FFE45C', sCol: '#FFFFFF', tSize: 17, sSize: 14.5,
  });

  /* 6. Total State Propaganda ('prop') */
  const prpP = ep3Panel(d.fg, 710, 444, 'TOTAL STATE PROPAGANDA (FROM 30 JANUARY 1933)', HST9.bad);
  ep3Box(prpP, -314, -134, 628, 72, '30 JAN 1933: HITLER APPOINTED CHANCELLOR', 'Joseph Goebbels’s Ministry of Public Enlightenment & Propaganda takes control', {
    fill: 'rgba(239,68,68,0.18)', stroke: HST9.bad, tCol: '#FFE45C', sCol: '#FFFFFF', tSize: 17.5, sSize: 14.5,
  });
  const p1 = ep3Box(prpP, -314, -44, 198, 108, 'PRESS & FILM', 'Der Stürmer &\nDer ewige Jude (1940)', { stroke: HST9.gold, tCol: '#FFE45C', tSize: 16.5, sSize: 13.5 });
  const p2 = ep3Box(prpP, -99, -44, 198, 108, 'RADIO & YOUTH', 'State broadcasts &\nHitler Youth groups', { stroke: HST9.sky, tCol: '#38BDF8', tSize: 16.5, sSize: 13.5 });
  const p3 = ep3Box(prpP, 116, -44, 198, 108, 'EDUCATION', 'Children’s books &\nrewritten schoolbooks', { stroke: HST9.violet, tCol: '#C4B5FD', tSize: 16.5, sSize: 13.5 });
  ep3Box(prpP, -314, 84, 628, 102, 'PURPOSE: SYSTEMATIC DEHUMANISATION', 'Saturated daily life with false stereotypes so future persecution\nwould appear “normal” or “necessary” to ordinary German citizens', {
    fill: 'rgba(245,183,49,0.14)', stroke: HST9.gold, tCol: '#FFE45C', sCol: '#FFFFFF', tSize: 17.5, sSize: 14.5,
  });

  /* 7. Worked Example: 1936 Nazi School Biology Textbook (NOP) ('source') */
  const srcP = hst9Steps(d.fg, 'SOURCE SKILL (NOP): 1936 NAZI BIOLOGY TEXTBOOK', [
    ['NATURE', '**1936 Nazi school biology textbook** (skulls)'],
    ['FACT CHECK', 'Claims are **100% false pseudo-science**'],
    ['PURPOSE', 'Indoctrinate **youth** in racial hierarchy'],
    ['USEFULNESS', '**Highly useful** proof of state indoctrination'],
  ], { w: 720, stroke: HST9.sky });

  /* 8. Meera's Summary Formula ('summary') */
  const sumC = hst9Card(d.fg,
    '**KEY HISTORICAL INSIGHT — CARD 1 VERIFIED:**\n•  Prejudice alone did **not** cause the Holocaust\n•  **Racial Ideology** + **Economic Crisis (1929)** + **Totalitarian State Power**\n•  Census records, modern bureaucracy, propaganda & police turned hatred into law',
    { w: 708, size: 22, stroke: HST9.good, tab: 'IDEOLOGY LOCKED IN', tabCol: '#15803D', boldFill: '#FFE45C' });

  /* Shots */
  d.shot(0, { set: 'room', cast: { mr_hall: { x: 195, y: 475, s: 0.94, mood: 'neutral' } } })
    .shot(at('religious') - 0.05, { set: 'stage', cast: { ledger: { x: 195, y: 460, s: 0.95, mood: 'neutral' } } })
    .shot(at('racial') - 0.05, { set: 'stage', cast: { seal: { x: 195, y: 460, s: 0.95, mood: 'neutral' } } })
    .shot(at('scapegoat') - 0.05, { set: 'stage', cast: { lens9: { x: 195, y: 460, s: 0.95, mood: 'neutral' } } })
    .shot(at('others') - 0.05, { set: 'stage', cast: { seal: { x: 195, y: 460, s: 0.95, mood: 'sad' } } })
    .shot(at('prop') - 0.05, { set: 'stage', cast: { ledger: { x: 195, y: 460, s: 0.95, mood: 'neutral' } } })
    .shot(at('source') - 0.05, { set: 'stage', cast: { lens9: { x: 195, y: 460, s: 0.95, mood: 'neutral' } } })
    .shot(at('summary') - 0.05, { set: 'room', cast: { meera: { x: 195, y: 475, s: 0.94, mood: 'happy' } } });

  d.pop(puzP, at('puzzle') + 0.05, end('puzzle') + 0.2, 775, 385);
  d.pop(relP, at('religious') + 0.05, end('religious') + 0.2, 775, 385);
  d.pop(racP, at('racial') + 0.05, end('racial') + 0.2, 775, 385);
  d.pop(scpP, at('scapegoat') + 0.05, end('scapegoat') + 0.2, 775, 385);
  d.pop(othP, at('others') + 0.05, end('others') + 0.2, 775, 385);
  d.pop(prpP, at('prop') + 0.05, end('prop') + 0.2, 775, 385);
  d.pop(srcP, at('source') + 0.05, end('source') + 0.2, 775, 385);
  d.pop(sumC, at('summary') + 0.05, Infinity, 775, 380);

  return t => {
    d.upd(t);
    attr(jewSliver, 'width', 10 * P(t, mid('puzzle', 0.14), 0.35, easeOut));
    op(puzQ, P(t, mid('puzzle', 0.56), 0.3, pop));
    op(r1, P(t, mid('religious', 0.16), 0.22, pop));
    op(r2, P(t, mid('religious', 0.34), 0.22, pop));
    op(r3, P(t, mid('religious', 0.52), 0.22, pop));
    shiftArr.set(P(t, mid('racial', 0.22), 0.4, easeOut));
    op(racFoot, P(t, mid('racial', 0.58), 0.3, pop));
    op(cr1, P(t, mid('scapegoat', 0.12), 0.2, pop));
    op(cr2, P(t, mid('scapegoat', 0.28), 0.2, pop));
    op(cr3, P(t, mid('scapegoat', 0.06), 0.2, pop));
    op(cr4, P(t, mid('scapegoat', 0.44), 0.22, pop));
    op(scapCard, P(t, mid('scapegoat', 0.62), 0.28, pop));
    op(p1, P(t, mid('prop', 0.26), 0.22, pop));
    op(p2, P(t, mid('prop', 0.46), 0.22, pop));
    op(p3, P(t, mid('prop', 0.62), 0.22, pop));
    srcP.step(
      P(t, mid('source', 0.05), 0.18, linear) +
      P(t, mid('source', 0.22), 0.18, linear) +
      P(t, mid('source', 0.40), 0.18, linear) +
      P(t, mid('source', 0.56), 0.18, linear)
    );
  };
});
