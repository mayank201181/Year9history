/* Scene 5: How far did non-violence succeed?
   Big Year 9 Enquiry Banner -> Where Satyagraha Succeeded -> Clear Limits & Timing Pressures ->
   SHOWPIECE: Animated Attlee ("minimal") vs Historians Balance Scale (ep4Scale) ->
   3-Paragraph "How Far...?" Essay Blueprint (hst9Steps) ->
   Global Legacy (MLK Jr. 1959, Kwame Nkrumah Ghana 1957, UN 2 October) ->
   Flag (Charkha -> Ashoka Chakra) & Modern South Asia Geopolitics -> Meera's top-band verdict. */
scene('verdict', S => {
  const { at, end, mid } = S;
  const d = hst9Director(S);

  d.add('room', hst9Room(d.bg));
  d.add('stage', hst9StageBg(d.bg));
  d.who('meera'); d.who('mr_hall'); d.who('ledger'); d.who('lens9'); d.who('seal');

  /* 1. Big Enquiry Question ('question') */
  const qP = ep4Panel(d.fg, 710, 440, 'BIG ENQUIRY QUESTION (YEAR 9 EVALUATION)', HST9.gold);
  ep4Box(qP, -314, -126, 628, 134, '“HOW FAR DID NON-VIOLENCE ALONE WIN 1947?”', 'Did Satyagraha achieve Indian independence alone?\nTop historians NEVER award 100% credit to a single cause!', { fill: 'rgba(245,183,49,0.16)', stroke: HST9.gold, tCol: '#FFE45C', sCol: '#FFFFFF', tSize: 19, sSize: 14.5 });
  ep4Box(qP, -314, 32, 300, 148, 'SIDE 1: SATYAGRAHA', 'Essential to mobilising\nmillions & destroying\nBritish moral authority', { fill: 'rgba(86,214,155,0.14)', stroke: HST9.good, tCol: '#56D69B', sCol: '#F8FAFC', tSize: 17, sSize: 14 });
  ep4Box(qP, 14, 32, 300, 148, 'SIDE 2: OTHER PRESSURES', 'WWII debt, Attlee (1945),\nmilitary unrest & the\nlimits shown by Partition', { fill: 'rgba(56,189,248,0.14)', stroke: HST9.sky, tCol: '#38BDF8', sCol: '#F8FAFC', tSize: 16.5, sSize: 14 });

  /* 2. Where Satyagraha Succeeded ('success') */
  const sucP = ep4Panel(d.fg, 710, 440, 'SIDE 1: WHERE SATYAGRAHA SUCCEEDED', HST9.good);
  const s1 = ep4Box(sucP, -318, -132, 200, 210, 'MASS UNITY', '1920–22, 1930 &\n1942 politicised\nrural villagers,\npeasants & women\nacross India!', { fill: 'rgba(86,214,155,0.14)', stroke: HST9.good, tCol: '#56D69B', sCol: '#F8FAFC', tSize: 17, sSize: 13.5 });
  const s2 = ep4Box(sucP, -100, -132, 200, 210, 'ECONOMIC HIT', 'Khadi spinning &\nforeign cloth\nboycotts directly\nhurt Lancashire\ntextile exports!', { fill: 'rgba(245,183,49,0.14)', stroke: HST9.gold, tCol: '#FFE45C', sCol: '#F8FAFC', tSize: 17, sSize: 13.5 });
  const s3 = ep4Box(sucP, 118, -132, 200, 210, 'MORAL POWER', 'Exposed Raj\nbrutality to global\npress — India\nungovernable\nwithout consent!', { fill: 'rgba(56,189,248,0.14)', stroke: HST9.sky, tCol: '#38BDF8', sCol: '#F8FAFC', tSize: 17, sSize: 13.5 });
  ep4Box(sucP, -318, 98, 636, 86, '✓ ESSENTIAL LONG-TERM FOUNDATION OF INDIAN FREEDOM', 'Empires survive cheaply only with consent — Satyagraha broke that consent!', { fill: 'rgba(86,214,155,0.16)', stroke: HST9.good, tCol: '#56D69B', sCol: '#FFFFFF', tSize: 17, sSize: 14.5 });

  /* 3. Clear Limits ('limits') */
  const limP = ep4Panel(d.fg, 710, 440, 'SIDE 2: CLEAR LIMITS OF NON-VIOLENCE ALONE', HST9.bad);
  const l1 = ep4Box(limP, -318, -132, 300, 152, '✗ NOT IMMEDIATE', 'Did NOT force Britain out\nin 1930 or 1942 — Raj\nsurvived 17 years after\nthe Salt March!', { fill: 'rgba(239,68,68,0.14)', stroke: HST9.bad, tCol: '#FCA5A5', sCol: '#F8FAFC', tSize: 17, sSize: 13.5 });
  const l2 = ep4Box(limP, 18, -132, 300, 152, '✗ 1947 TIMING DRIVERS', 'WWII bankruptcy (£1.3bn),\nAttlee (1945), US pressure,\nINA trials & 1946 RIN\nMutiny drove 1947 exit!', { fill: 'rgba(56,189,248,0.14)', stroke: HST9.sky, tCol: '#38BDF8', sCol: '#F8FAFC', tSize: 16.5, sSize: 13.2 });
  ep4Box(limP, -318, 42, 636, 142, '✗ COULD NOT STOP PARTITION OR COMMUNAL VIOLENCE', 'Satyagraha could not bridge the Congress–Muslim League political deadlock\nor prevent the tragic human cost of August 1947.', { fill: 'rgba(239,68,68,0.16)', stroke: HST9.bad, tCol: '#FFE45C', sCol: '#FFFFFF', tSize: 17, sSize: 14.5 });

  /* 4. SHOWPIECE: Attlee ("minimal") vs Historians Balance Scale ('attleeq') */
  const attP = ep4Panel(d.fg, 710, 444, 'HISTORICAL DEBATE: ATTLEE vs HISTORIANS', HST9.violet);
  const scale = ep4Scale(attP, 'SATYAGRAHA', 'WWII + MUTINY', '#22C55E', '#38BDF8'); tr(scale, 0, -48);
  ep4Box(attP, -318, 42, 300, 146, 'CLEMENT ATTLEE’S VIEW', 'Later remarked Gandhi’s\nimpact on 1947 was\n“MINIMAL” beside WWII\n& Indian military unrest', { fill: 'rgba(56,189,248,0.14)', stroke: HST9.sky, tCol: '#38BDF8', sCol: '#F8FAFC', tSize: 16.5, sSize: 13.5 });
  ep4Box(attP, 18, 42, 300, 146, 'HISTORIANS’ CHALLENGE', 'Incomplete! Without 25+\nyears of Satyagraha ending\nIndian consent, Britain’s\npost-war exit looks different!', { fill: 'rgba(86,214,155,0.14)', stroke: HST9.good, tCol: '#56D69B', sCol: '#FFFFFF', tSize: 16.5, sSize: 13.2 });

  /* 5. 3-Paragraph Essay Blueprint ('essay') */
  const essS = hst9Steps(d.fg, '3-PARAGRAPH “HOW FAR…?” ESSAY BLUEPRINT', [
    ['PARA 1', '**Satyagraha**: unity, khadi & moral power'],
    ['PARA 2', '**WWII, Attlee, Bose/RIN** & **Partition**'],
    ['PARA 3', 'Weighed judgement linking **1919–47**'],
    ['DETAILS', 'Cite exact **dates, numbers & leaders**!'],
  ], { w: 720, stroke: HST9.gold });

  /* 6. Global Legacy ('legacy') */
  const legP = ep4Panel(d.fg, 710, 440, 'GLOBAL LEGACY OF SATYAGRAHA & 1947', HST9.good);
  const g1 = ep4Box(legP, -320, -132, 200, 224, 'US CIVIL RIGHTS', 'Martin Luther King Jr.\nvisited India (1959);\ndrew on Satyagraha\nin Montgomery,\nBirmingham & Selma!', { fill: 'rgba(56,189,248,0.14)', stroke: HST9.sky, tCol: '#38BDF8', sCol: '#F8FAFC', tSize: 16.5, sSize: 13 });
  const g2 = ep4Box(legP, -100, -132, 200, 224, 'DECOLONISATION', 'Inspired Kwame\nNkrumah in Ghana\n(1957) & anti-\napartheid leaders\nin South Africa!', { fill: 'rgba(86,214,155,0.14)', stroke: HST9.good, tCol: '#56D69B', sCol: '#F8FAFC', tSize: 16, sSize: 13 });
  const g3 = ep4Box(legP, 120, -132, 200, 224, '2 OCTOBER (UN)', 'United Nations marks\nMahatma Gandhi’s\nbirthday as the\nInternational Day\nof Non-Violence!', { fill: 'rgba(245,183,49,0.14)', stroke: HST9.gold, tCol: '#FFE45C', sCol: '#F8FAFC', tSize: 16, sSize: 13 });
  ep4Box(legP, -320, 112, 640, 74, 'India’s independence inspired peaceful civic movements worldwide!', null, { fill: 'rgba(167,139,250,0.14)', stroke: HST9.violet, tCol: '#FFE45C', tSize: 17 });

  /* 7. Flag & Modern South Asia Geopolitics ('geopol') */
  const geoP = ep4Panel(d.fg, 710, 440, 'ENDURING SYMBOLS & SOUTH ASIAN GEOPOLITICS', HST9.gold);
  E('rect', { x: -318, y: -130, width: 300, height: 222, rx: 14, fill: 'rgba(245,183,49,0.12)', stroke: HST9.gold, 'stroke-width': 2.5 }, geoP);
  T(geoP, -168, -96, 'CHARKHA → ASHOKA CHAKRA', { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const ch2 = ep4Charkha(geoP, 0.9); tr(ch2, -168, -14);
  T(geoP, -168, 52, 'Congress charkha evolved into', { size: 13.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(geoP, -168, 74, 'India’s 1947 national flag wheel!', { size: 14, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  ep4Box(geoP, 18, -130, 300, 222, 'ENDURING 1947 BORDERS', 'Hurried Radcliffe borders\nshaped modern:\n• India & Pakistan\n• Later Bangladesh (1971)\n• Long-running dispute over\n  Jammu and Kashmir', { fill: 'rgba(56,189,248,0.12)', stroke: HST9.sky, tCol: '#38BDF8', sCol: '#F8FAFC', tSize: 16.5, sSize: 13.5 });
  ep4Box(geoP, -318, 110, 636, 76, '1947 STILL SHAPES SOUTH ASIA AND GLOBAL POLITICS TODAY', null, { fill: 'rgba(167,139,250,0.14)', stroke: HST9.violet, tCol: '#FFE45C', tSize: 16.5 });

  /* 8. Meera's Balanced Verdict ('meerawrap') */
  const wrapC = hst9Card(d.fg,
    '**TOP-BAND BALANCED VERDICT — LOCKED IN!**\n•  **Satyagraha** was essential: united ordinary Indians & broke British consent\n•  **WWII, Attlee (1945) & 1946 mutiny** decided the **1947 timing**\n•  Always weigh the triumph of freedom alongside the **tragedy of Partition**!',
    { w: 706, size: 21.5, stroke: HST9.good, tab: 'BALANCED VERDICT', tabCol: '#15803D', boldFill: '#FFE45C' });

  /* Shots */
  d.shot(0, { set: 'room', cast: { mr_hall: { x: 195, y: 475, s: 0.94, mood: 'happy' } } })
    .shot(at('success') - 0.05, { set: 'stage', cast: { seal: { x: 195, y: 460, s: 0.95, mood: 'happy' } } })
    .shot(at('limits') - 0.05, { set: 'stage', cast: { lens9: { x: 195, y: 460, s: 0.95, mood: 'neutral' } } })
    .shot(at('attleeq') - 0.05, { set: 'stage', cast: { lens9: { x: 195, y: 460, s: 0.95, mood: 'smug' } } })
    .shot(at('essay') - 0.05, { set: 'room', cast: { mr_hall: { x: 195, y: 475, s: 0.94, mood: 'happy' } } })
    .shot(at('legacy') - 0.05, { set: 'stage', cast: { ledger: { x: 195, y: 460, s: 0.95, mood: 'happy' } } })
    .shot(at('geopol') - 0.05, { set: 'stage', cast: { seal: { x: 195, y: 460, s: 0.95, mood: 'neutral' } } })
    .shot(at('meerawrap') - 0.05, { set: 'room', cast: { meera: { x: 195, y: 475, s: 0.94, mood: 'happy' } } });

  d.pop(qP, at('question') + 0.05, end('question') + 0.2, 775, 385);
  d.pop(sucP, at('success') + 0.05, end('success') + 0.2, 775, 385);
  d.pop(limP, at('limits') + 0.05, end('limits') + 0.2, 775, 385);
  d.pop(attP, at('attleeq') + 0.05, end('attleeq') + 0.2, 775, 385);
  d.pop(essS, at('essay') + 0.05, end('essay') + 0.2, 775, 385);
  d.pop(legP, at('legacy') + 0.05, end('legacy') + 0.2, 775, 385);
  d.pop(geoP, at('geopol') + 0.05, end('geopol') + 0.2, 775, 385);
  d.pop(wrapC, at('meerawrap') + 0.05, Infinity, 775, 380);

  return t => {
    d.upd(t);
    [s1, s2, s3].forEach((b, i) => op(b, P(t, mid('success', 0.08 + i * 0.22), 0.24, pop)));
    [l1, l2].forEach((b, i) => op(b, P(t, mid('limits', 0.12 + i * 0.26), 0.24, pop)));
    // Attlee tips scale right (toward WWII/mutiny), then historians bring it cleanly to balance
    const p1 = P(t, mid('attleeq', 0.12), 0.6, easeOut);
    const p2 = P(t, mid('attleeq', 0.56), 0.7, ease);
    scale.tilt(lerp(0, 14, p1) * (1 - p2) + Math.sin(t * 2.2) * 2 * p2);
    essS.step(P(t, mid('essay', 0.06), 0.2, linear) + P(t, mid('essay', 0.28), 0.2, linear) + P(t, mid('essay', 0.52), 0.2, linear) + P(t, mid('essay', 0.74), 0.2, linear));
    [g1, g2, g3].forEach((b, i) => op(b, P(t, mid('legacy', 0.08 + i * 0.24), 0.24, pop)));
    ch2.upd(S.reduce ? 0 : t);
  };
});
