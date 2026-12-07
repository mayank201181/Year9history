/* Scene 2: Step-by-step escalation (1933–1939).
   400+ laws gradual escalation puzzle -> April 1933 (1 Apr Boycott & 7 Apr Civil Service Law) ->
   15 Sept 1935 Nuremberg Race Laws -> Dual Emigration Trap & July 1938 Évian Conference ->
   SHOWPIECE 9–10 Nov 1938 Kristallnacht turning-point impact dashboard ->
   1 billion Reichsmarks fine & Aryanisation -> Kindertransport (1938–39) ->
   Meera's 1933–1939 Escalation Staircase. */
scene('escalation', S => {
  const { at, end, mid } = S;
  const d = hst9Director(S);

  d.add('room', hst9Room(d.bg));
  d.add('stage', hst9StageBg(d.bg));
  d.who('meera'); d.who('mr_hall'); d.who('ledger'); d.who('lens9'); d.who('seal');

  /* 1. Discovery Puzzle: Over 400 Laws ('puzzle') */
  const puzP = ep3Panel(d.fg, 710, 440, 'DISCOVERY: WHY OVER 400 GRADUAL LAWS?', HST9.gold);
  ep3Box(puzP, -312, -132, 624, 78, '1933–1939: OVER 400 SEPARATE DECREES & LAWS', 'Persecution escalated step by step — NOT all on a single day', {
    fill: 'rgba(245,183,49,0.16)', stroke: HST9.gold, tCol: '#FFE45C', sCol: '#FFFFFF', tSize: 18, sSize: 14.5,
  });
  const g1 = ep3Box(puzP, -312, -32, 196, 146, '1. TESTED\nREACTIONS', 'Measured German\n& international\nresponse first', {
    stroke: HST9.sky, tCol: '#38BDF8', tSize: 16.5, sSize: 14,
  });
  const g2 = ep3Box(puzP, -98, -32, 196, 146, '2. STRIPPED\nRIGHTS', 'Took jobs, wealth\n& civic protection\npiece by piece', {
    stroke: HST9.gold, tCol: '#FFE45C', tSize: 16.5, sSize: 14,
  });
  const g3 = ep3Box(puzP, 116, -32, 196, 146, '3. DESENSITISED\nPUBLIC', 'Gradual measures\nprovoked far less\nprotest than shock', {
    stroke: HST9.bad, tCol: '#FCA5A5', tSize: 16.5, sSize: 14,
  });
  T(puzP, 0, 162, 'Isolation made later open violence easier for the state to organise.', { size: 16, weight: 800, anchor: 'middle', fill: '#E2E8F0', font: FB });

  /* 2. April 1933: Boycott & Civil Service Law ('april33') */
  const aprP = ep3Panel(d.fg, 710, 434, 'STEP 1 · APRIL 1933: ECONOMIC EXCLUSION', HST9.gold);
  const a1 = ep3Box(aprP, -312, -124, 298, 224, '1 APRIL 1933', 'National Boycott of\nJewish Shops\n\nSA guards stood outside\nJewish businesses;\nlasted 1 day after mixed\npublic reaction', {
    fill: 'rgba(245,183,49,0.14)', stroke: HST9.gold, tCol: '#FFE45C', sCol: '#FFFFFF', tSize: 19, sSize: 14.5,
  });
  const a2 = ep3Box(aprP, 14, -124, 298, 224, '7 APRIL 1933', 'Civil Service Law\n\nDismissed Jewish citizens &\npolitical opponents from\ngovernment jobs, courts,\nschools & universities', {
    fill: 'rgba(239,68,68,0.16)', stroke: HST9.bad, tCol: '#FCA5A5', sCol: '#FFFFFF', tSize: 19, sSize: 14.5,
  });
  T(aprP, 0, 146, 'Impact: First systematic removal of Jews from public & professional life.', { size: 16, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  /* 3. Nuremberg Race Laws (15 Sept 1935) ('nuremberg') */
  const nurP = ep3Panel(d.fg, 710, 444, 'STEP 2 · 15 SEPTEMBER 1935: NUREMBERG LAWS', HST9.bad);
  const n1 = ep3Box(nurP, -314, -134, 302, 166, 'REICH CITIZENSHIP LAW', 'Stripped German Jews of\nfull citizenship\n\nRedefined as mere\n“subjects of the state”', {
    fill: 'rgba(239,68,68,0.18)', stroke: HST9.bad, tCol: '#FCA5A5', sCol: '#FFFFFF', tSize: 17, sSize: 14.5,
  });
  const n2 = ep3Box(nurP, 12, -134, 302, 166, 'BLOOD & HONOUR LAW', 'Banned marriage and\nrelations between Jews\nand non-Jewish Germans\n\nLegalised racial exclusion', {
    fill: 'rgba(239,68,68,0.18)', stroke: HST9.bad, tCol: '#FCA5A5', sCol: '#FFFFFF', tSize: 17, sSize: 14.5,
  });
  const n3 = ep3Box(nurP, -314, 54, 628, 132, 'DEFINED BY GRANDPARENTS’ ANCESTRY — NOT FAITH', 'Even Germans who had converted to Christianity or were non-religious\nwere classified as Jewish by Nazi racial charts — stripping constitutional protection.', {
    fill: 'rgba(245,183,49,0.14)', stroke: HST9.gold, tCol: '#FFE45C', sCol: '#FFFFFF', tSize: 17, sSize: 14.5,
  });

  /* 4. Dual Emigration Trap & July 1938 Évian Conference ('evian') */
  const eviP = ep3Panel(d.fg, 710, 444, 'WHY COULDN’T EVERYONE LEAVE? THE DUAL TRAP', HST9.sky);
  ep3Box(eviP, -314, -134, 628, 70, 'FACT: ROUGHLY HALF OF GERMAN JEWS DID FLEE (1933–1939)', 'Yet hundreds of thousands remained trapped by two barriers:', {
    fill: 'rgba(86,214,155,0.14)', stroke: HST9.good, tCol: '#56D69B', sCol: '#E2E8F0', tSize: 16.5, sSize: 14,
  });
  const trap1 = ep3Box(eviP, -314, -44, 300, 154, 'BARRIER 1: INSIDE GERMANY', 'Nazi emigration taxes\nconfiscated most family\nsavings & property\nbefore exit', {
    fill: 'rgba(239,68,68,0.16)', stroke: HST9.bad, tCol: '#FCA5A5', sCol: '#FFFFFF', tSize: 16.5, sSize: 14,
  });
  const trap2 = ep3Box(eviP, 14, -44, 300, 154, 'BARRIER 2: ÉVIAN (JULY 1938)', '32 nations met to discuss\nJewish refugees — nearly all\nrefused to raise visa\nquotas during Depression', {
    fill: 'rgba(56,189,248,0.16)', stroke: HST9.sky, tCol: '#38BDF8', sCol: '#FFFFFF', tSize: 16.5, sSize: 14,
  });
  T(eviP, 0, 154, 'Many also cared for elderly relatives or held deep roots in Germany.', { size: 15.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  /* 5. SHOWPIECE: Kristallnacht (9–10 November 1938) ('kristall') */
  const kriP = ep3Panel(d.fg, 710, 444, 'TURNING POINT · KRISTALLNACHT (9–10 NOV 1938)', HST9.bad);
  ep3Box(kriP, -314, -136, 628, 66, '“NIGHT OF BROKEN GLASS” — STATE-DIRECTED MASS VIOLENCE', 'Police & fire brigades ordered NOT to protect Jewish homes or synagogues', {
    fill: 'rgba(239,68,68,0.22)', stroke: HST9.bad, tCol: '#FFE45C', sCol: '#FFFFFF', tSize: 16.5, sSize: 14,
  });
  const k1 = ep3Box(kriP, -314, -50, 302, 102, '1,400+ SYNAGOGUES', 'Burned or damaged across\nGermany & annexed Austria', { stroke: HST9.bad, tCol: '#FCA5A5', tSize: 18.5, sSize: 14 });
  const k2 = ep3Box(kriP, 12, -50, 302, 102, '~7,500 SHOPS', 'Jewish businesses smashed\nand looted nationwide', { stroke: HST9.bad, tCol: '#FCA5A5', tSize: 18.5, sSize: 14 });
  const k3 = ep3Box(kriP, -314, 70, 302, 114, 'AT LEAST 91 MURDERED', 'Hundreds more died later\nfrom brutal mistreatment', { stroke: HST9.gold, tCol: '#FFE45C', tSize: 18, sSize: 14 });
  const k4 = ep3Box(kriP, 12, 70, 302, 114, '~30,000 JEWISH MEN', 'Arrested & sent to Dachau,\nBuchenwald & Sachsenhausen', { stroke: HST9.gold, tCol: '#FFE45C', tSize: 18, sSize: 14 });

  /* 6. Aftermath: Fine & Aryanisation ('aftermath') */
  const aftP = ep3Panel(d.fg, 710, 434, 'AFTERMATH: FROM LEGAL EXCLUSION TO OPEN TERROR', HST9.bad);
  ep3Box(aftP, -312, -124, 624, 78, 'PRETEXT USED BY NAZI LEADERS:', 'Shooting of a German diplomat in Paris by desperate teenager Herschel Grynszpan', {
    fill: 'rgba(30,41,59,0.92)', stroke: '#94A3B8', tCol: '#E2E8F0', sCol: '#CBD5E1', tSize: 16.5, sSize: 14,
  });
  const af1 = ep3Box(aftP, -312, -26, 298, 122, '1 BILLION REICHSMARKS', 'Collective fine absurdly\nimposed on Jewish victims\nfor the destruction', {
    fill: 'rgba(239,68,68,0.18)', stroke: HST9.bad, tCol: '#FCA5A5', sCol: '#FFFFFF', tSize: 17, sSize: 14,
  });
  const af2 = ep3Box(aftP, 14, -26, 298, 122, '“ARYANISATION”', 'Accelerated forced seizure\nof Jewish-owned shops\nand businesses', {
    fill: 'rgba(245,183,49,0.16)', stroke: HST9.gold, tCol: '#FFE45C', sCol: '#FFFFFF', tSize: 17, sSize: 14,
  });
  ep3Box(aftP, -312, 112, 624, 70, 'DECISIVE TURNING POINT (NOV 1938)', 'Proved German Jews had zero police or constitutional protection', {
    fill: 'rgba(239,68,68,0.22)', stroke: HST9.bad, tCol: '#FFE45C', sCol: '#FFFFFF', tSize: 17, sSize: 14.5,
  });

  /* 7. Kindertransport (1938–1939) ('kinder') */
  const kinP = ep3Panel(d.fg, 710, 430, 'HUMANITARIAN EXCEPTION: KINDERTRANSPORT', HST9.good);
  ep3Box(kinP, -310, -120, 620, 126, 'KINDERTRANSPORT (1938–1939)', 'Brought nearly 10,000 mostly Jewish children\nfrom Germany, Austria & Czechoslovakia\nto safety in Britain shortly before WWII', {
    fill: 'rgba(86,214,155,0.16)', stroke: HST9.good, tCol: '#56D69B', sCol: '#FFFFFF', tSize: 20, sSize: 15.5,
  });
  ep3Box(kinP, -310, 30, 620, 130, 'THE PAINFUL REALITY OF SEPARATION', 'Parents were rarely permitted to accompany their children —\nmany families said goodbye at train stations and never saw each other again.', {
    fill: 'rgba(30,41,59,0.92)', stroke: HST9.sky, tCol: '#38BDF8', sCol: '#E2E8F0', tSize: 17.5, sSize: 15,
  });

  /* 8. Escalation Staircase Summary ('summary') */
  const stP = ep3Panel(d.fg, 710, 444, 'ESCALATION STAIRCASE (1933–1939)', HST9.gold);
  const stepData = [
    { x: -316, y: 80,  h: 108, col: '#94A3B8', yr: 'APRIL 1933', sub: 'Shop Boycott &\nCivil Service Law' },
    { x: -156, y: 20,  h: 168, col: HST9.gold, yr: 'SEPT 1935',  sub: 'Nuremberg Laws\nCitizenship stripped' },
    { x: 4,    y: -40, h: 228, col: HST9.sky,  yr: 'JULY 1938',  sub: 'Évian Conference\n32 nations · quotas' },
    { x: 164,  y: -102, h: 290, col: HST9.bad, yr: 'NOV 1938',   sub: 'Kristallnacht\nState-led terror\n30,000 arrested' },
  ];
  const stBoxes = stepData.map(s => ep3Box(stP, s.x, s.y, 152, s.h, s.yr, s.sub, {
    fill: 'rgba(30,41,59,0.94)', stroke: s.col, tCol: s.col, sCol: '#FFFFFF', tSize: 15.5, sSize: 13,
  }));
  const trendArr = arrow(stP, -296, 46, 136, -112, { color: HST9.bad, width: 4.5, head: 12 });

  /* Shots */
  d.shot(0, { set: 'room', cast: { mr_hall: { x: 195, y: 475, s: 0.94, mood: 'neutral' } } })
    .shot(at('april33') - 0.05, { set: 'stage', cast: { ledger: { x: 195, y: 460, s: 0.95, mood: 'neutral' } } })
    .shot(at('nuremberg') - 0.05, { set: 'stage', cast: { seal: { x: 195, y: 460, s: 0.95, mood: 'neutral' } } })
    .shot(at('evian') - 0.05, { set: 'stage', cast: { lens9: { x: 195, y: 460, s: 0.95, mood: 'sad' } } })
    .shot(at('kristall') - 0.05, { set: 'stage', cast: { ledger: { x: 195, y: 460, s: 0.95, mood: 'sad' } } })
    .shot(at('aftermath') - 0.05, { set: 'stage', cast: { seal: { x: 195, y: 460, s: 0.95, mood: 'neutral' } } })
    .shot(at('kinder') - 0.05, { set: 'room', cast: { mr_hall: { x: 195, y: 475, s: 0.94, mood: 'neutral' } } })
    .shot(at('summary') - 0.05, { set: 'room', cast: { meera: { x: 195, y: 475, s: 0.94, mood: 'neutral' } } });

  d.pop(puzP, at('puzzle') + 0.05, end('puzzle') + 0.2, 775, 385);
  d.pop(aprP, at('april33') + 0.05, end('april33') + 0.2, 775, 385);
  d.pop(nurP, at('nuremberg') + 0.05, end('nuremberg') + 0.2, 775, 385);
  d.pop(eviP, at('evian') + 0.05, end('evian') + 0.2, 775, 385);
  d.pop(kriP, at('kristall') + 0.05, end('kristall') + 0.2, 775, 385);
  d.pop(aftP, at('aftermath') + 0.05, end('aftermath') + 0.2, 775, 385);
  d.pop(kinP, at('kinder') + 0.05, end('kinder') + 0.2, 775, 385);
  d.pop(stP, at('summary') + 0.05, Infinity, 775, 385);

  return t => {
    d.upd(t);
    op(g1, P(t, mid('puzzle', 0.24), 0.20, pop));
    op(g2, P(t, mid('puzzle', 0.40), 0.20, pop));
    op(g3, P(t, mid('puzzle', 0.56), 0.20, pop));
    op(a1, P(t, mid('april33', 0.12), 0.24, pop));
    op(a2, P(t, mid('april33', 0.46), 0.24, pop));
    op(n1, P(t, mid('nuremberg', 0.14), 0.22, pop));
    op(n2, P(t, mid('nuremberg', 0.36), 0.22, pop));
    op(n3, P(t, mid('nuremberg', 0.56), 0.24, pop));
    op(trap1, P(t, mid('evian', 0.30), 0.22, pop));
    op(trap2, P(t, mid('evian', 0.52), 0.22, pop));
    op(k1, P(t, mid('kristall', 0.20), 0.20, pop));
    op(k2, P(t, mid('kristall', 0.34), 0.20, pop));
    op(k3, P(t, mid('kristall', 0.46), 0.20, pop));
    op(k4, P(t, mid('kristall', 0.58), 0.20, pop));
    op(af1, P(t, mid('aftermath', 0.22), 0.22, pop));
    op(af2, P(t, mid('aftermath', 0.46), 0.22, pop));
    stBoxes.forEach((b, i) => op(b, P(t, mid('summary', 0.08 + i * 0.15), 0.22, pop)));
    trendArr.set(P(t, mid('summary', 0.56), 0.35, easeOut));
  };
});
