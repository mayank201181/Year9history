/* Scene 1: French Indochina & the 17th parallel.
   2 Sep 1945 Declaration paradox -> French Indochina triad & WWII Japanese occupation (1940-45) ->
   Ho Chi Minh, Viet Minh (1941) & First Indochina War (1946-54) -> Worked Example: Why peasants backed Ho ->
   SHOWPIECE: Battle of Dien Bien Phu (May 1954) jungle-ridge artillery siege ->
   SHOWPIECE: July 1954 Geneva Accords schematic map (17th parallel DMZ, Hanoi vs Saigon, 1956 vote) ->
   Why neither US nor South Vietnam signed -> Meera's 17th-not-38th lock-in. */
scene('indochina', S => {
  const { at, end, mid } = S;
  const d = hst9Director(S);

  d.add('room', hst9Room(d.bg));
  d.add('stage', hst9StageBg(d.bg));
  d.who('meera'); d.who('mr_hall'); d.who('ledger'); d.who('lens9'); d.who('seal');

  /* 1. Discovery Puzzle: 2 September 1945 Paradox ('puzzle') */
  const puzP = ep2Panel(d.fg, 710, 440, 'DISCOVERY: HANOI, 2 SEPTEMBER 1945', HST9.gold);
  // Speech parchment
  E('rect', { x: -316, y: -136, width: 632, height: 122, rx: 14, fill: '#FEF3C7', stroke: '#B45309', 'stroke-width': 3 }, puzP);
  T(puzP, 0, -104, 'HO CHI MINH DECLARES VIETNAMESE INDEPENDENCE:', { size: 16.5, weight: 800, anchor: 'middle', fill: '#92400E' });
  T(puzP, 0, -64, '“All men are created equal…”', { size: 28, weight: 800, anchor: 'middle', fill: '#1E293B' });
  T(puzP, 0, -32, 'Copied word for word from the US Declaration of Independence!', { size: 15, weight: 700, anchor: 'middle', fill: '#475569', font: FB });

  const puzL = ep2Box(puzP, -316, 10, 302, 174, 'HO CHI MINH’S LENS', 'Anti-colonial nationalism FIRST\nHoped anti-imperialist America\nwould back freedom from France!', { fill: 'rgba(86,214,155,0.14)', stroke: HST9.good, tCol: '#56D69B', sCol: '#FFFFFF', tSize: 17.5, sSize: 14.5 });
  const puzR = ep2Box(puzP, 14, 10, 302, 174, 'WASHINGTON’S POST-1947 LENS', 'Global Cold War lens:\nsaw Ho’s COMMUNISM first —\nfunded France’s return instead!', { fill: 'rgba(239,68,68,0.16)', stroke: HST9.bad, tCol: '#FCA5A5', sCol: '#FFFFFF', tSize: 16.5, sSize: 14.5 });

  /* 2. French Indochina & WWII Japanese Occupation ('colony') */
  const colP = ep2Panel(d.fg, 710, 440, 'DECOLONISATION: FRENCH INDOCHINA (1880s–1945)', HST9.sky);
  ep2Box(colP, -316, -138, 632, 68, 'DECOLONISATION = COLONIES WINNING FREEDOM FROM EMPIRES', 'France extracted rice, coal & rubber while denying Vietnamese political rights', { fill: 'rgba(56,189,248,0.14)', stroke: HST9.sky, tCol: '#38BDF8', sCol: '#F8FAFC', tSize: 16, sSize: 14 });
  const cVN = ep2Box(colP, -316, -50, 198, 86, 'VIETNAM', 'Rice · Coal · Rubber', { stroke: HST9.gold, tCol: '#FFE45C', tSize: 18, sSize: 14 });
  const cLA = ep2Box(colP, -99, -50, 198, 86, 'LAOS', 'French Indochina', { stroke: HST9.gold, tCol: '#FFE45C', tSize: 18, sSize: 14 });
  const cCA = ep2Box(colP, 118, -50, 198, 86, 'CAMBODIA', 'French Indochina', { stroke: HST9.gold, tCol: '#FFE45C', tSize: 18, sSize: 14 });
  const japBox = ep2Box(colP, -316, 58, 632, 128, 'WWII SHOCK: JAPANESE OCCUPATION (1940–1945)', 'Humiliated French colonial rulers & shattered the myth of European invincibility\n(Just as Japan’s 1942 capture of Singapore shook British rule!)', { fill: 'rgba(239,68,68,0.18)', stroke: HST9.bad, tCol: '#FCA5A5', sCol: '#FFFFFF', tSize: 18, sSize: 14.5 });

  /* 3. Viet Minh (1941) & First Indochina War (1946–54) ('vietminh') */
  const vmP = ep2Panel(d.fg, 710, 440, 'HO CHI MINH, VIET MINH & FIRST INDOCHINA WAR', HST9.gold);
  ep2Box(vmP, -316, -136, 304, 134, 'VIET MINH (FOUNDED 1941)', 'League for Independence of Vietnam\nGuerrilla (ambush) movement\nEven received US OSS weapons vs Japan!', { fill: 'rgba(245,183,49,0.14)', stroke: HST9.gold, tCol: '#FFE45C', sCol: '#FFFFFF', tSize: 16.5, sSize: 13.5 });
  ep2Box(vmP, 12, -136, 304, 134, 'HO CHI MINH’S DUAL IDENTITY', '1. Fierce Vietnamese Nationalist\n2. Committed Communist\nNOT merely a foreign puppet!', { fill: 'rgba(167,139,250,0.16)', stroke: HST9.violet, tCol: '#C4B5FD', sCol: '#FFFFFF', tSize: 16.5, sSize: 13.5 });
  const warArr = arrow(vmP, 0, 2, 0, 38, { color: HST9.bad, width: 5, head: 12 });
  ep2Box(vmP, -316, 44, 632, 142, 'FIRST INDOCHINA WAR (1946–1954)', 'France sent troops back to re-conquer its colony after 2 Sep 1945!\nViet Minh guerrillas fought back — supplied by Communist China (after 1949) & USSR', { fill: 'rgba(239,68,68,0.18)', stroke: HST9.bad, tCol: '#FCA5A5', sCol: '#FFFFFF', tSize: 18.5, sSize: 14.5 });

  /* 4. Worked Example: Why peasants backed Ho Chi Minh ('peasants') */
  const peaP = hst9Steps(d.fg, 'WORKED EXAMPLE: WHY PEASANTS BACKED HO CHI MINH', [
    ['NATIONALISM', 'Promised **self-rule** & freedom from empires'],
    ['LAND REFORM', 'Cut rents, **shared fields** & fought famine'],
    ['PROOF (1954)', 'Defeated France at **Dien Bien Phu (1954)**!'],
  ], { w: 716, stroke: HST9.good });

  /* 5. SHOWPIECE: Battle of Dien Bien Phu (March–May 1954) ('dbp') */
  const dbpP = ep2Panel(d.fg, 710, 444, 'BATTLE OF DIEN BIEN PHU (MARCH–MAY 1954)', HST9.bad);
  // Valley cross-section terrain
  E('rect', { x: -316, y: -136, width: 632, height: 204, rx: 14, fill: 'rgba(15,23,42,0.92)', stroke: '#475569', 'stroke-width': 2 }, dbpP);
  // Left & Right jungle ridges + valley floor
  E('path', { d: 'M-314,66 L-314,-56 Q-232,-82 -164,-10 L-102,42 L102,42 L164,-10 Q232,-82 314,-56 L314,66 Z', fill: '#14532D', stroke: '#22C55E', 'stroke-width': 2.5 }, dbpP);
  // French airstrip in valley bottom
  E('rect', { x: -94, y: 24, width: 188, height: 18, rx: 4, fill: '#475569', stroke: '#CBD5E1', 'stroke-width': 2 }, dbpP);
  T(dbpP, 0, 58, 'TRAPPED FRENCH AIRBASE IN VALLEY', { size: 13.5, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  // Artillery icons on ridges (placed clearly in sky above hills)
  T(dbpP, -220, -110, 'GIAP’S ARTILLERY', { size: 14, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(dbpP, -220, -90, 'Hauled by hand & bicycle!', { size: 12.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(dbpP, 220, -110, 'JUNGLE RIDGES', { size: 14, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(dbpP, 220, -90, 'Pounded airstrip below!', { size: 12.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  // Animated artillery shell arcs
  const arcL = E('path', { d: 'M-200,-42 Q-105,-118 -22,18', fill: 'none', stroke: '#F59E0B', 'stroke-width': 4, 'stroke-linecap': 'round', pathLength: 1, 'stroke-dasharray': '1 1' }, dbpP);
  const arcR = E('path', { d: 'M200,-42 Q105,-118 22,18', fill: 'none', stroke: '#F59E0B', 'stroke-width': 4, 'stroke-linecap': 'round', pathLength: 1, 'stroke-dasharray': '1 1' }, dbpP);
  const boom = ep2Spark(dbpP, 18, '#EF4444'); tr(boom, 0, 14);

  const dbpRes = ep2Box(dbpP, -316, 86, 632, 104, '7 MAY 1954: 10,000 FRENCH TROOPS SURRENDER!', 'Viet Minh General Vo Nguyen Giap ended French colonial power in Indochina!', { fill: 'rgba(239,68,68,0.22)', stroke: HST9.bad, tCol: '#FFE45C', sCol: '#FFFFFF', tSize: 19, sSize: 15 });

  /* 6. SHOWPIECE: Geneva Accords (July 1954) Schematic Map ('geneva') */
  const genP = ep2Panel(d.fg, 710, 444, 'GENEVA ACCORDS (JULY 1954): THE 17TH PARALLEL', HST9.gold);
  // Left side: 3 terms checklist
  ep2Box(genP, -318, -134, 294, 92, '1. END OF FRENCH RULE', 'Full independence for\nLaos and Cambodia!', { fill: 'rgba(86,214,155,0.14)', stroke: HST9.good, tCol: '#56D69B', sCol: '#FFFFFF', tSize: 16, sSize: 13.5 });
  ep2Box(genP, -318, -26, 294, 96, '2. TEMPORARY SPLIT', '17th parallel + weapon-free\nDemilitarised Zone (DMZ)', { fill: 'rgba(245,183,49,0.16)', stroke: HST9.gold, tCol: '#FFE45C', sCol: '#FFFFFF', tSize: 16, sSize: 13.5 });
  ep2Box(genP, -318, 86, 294, 100, '3. JULY 1956 ELECTIONS', 'Promised nationwide free vote\nto reunify Vietnam!', { fill: 'rgba(56,189,248,0.14)', stroke: HST9.sky, tCol: '#38BDF8', sCol: '#FFFFFF', tSize: 16, sSize: 13.5 });

  // Right side: Schematic Indochina split map
  E('rect', { x: -4, y: -134, width: 322, height: 320, rx: 14, fill: 'rgba(15,23,42,0.92)', stroke: '#475569', 'stroke-width': 2 }, genP);
  ep2Box(genP, 10, -104, 72, 92, 'LAOS', 'Free', { fill: 'rgba(86,214,155,0.14)', stroke: HST9.good, tCol: '#56D69B', sCol: '#CBD5E1', tSize: 14.5, sSize: 12 });
  ep2Box(genP, 10, 62, 72, 100, 'CAMB.', 'Free', { fill: 'rgba(86,214,155,0.14)', stroke: HST9.good, tCol: '#56D69B', sCol: '#CBD5E1', tSize: 13.5, sSize: 12 });
  ep2Box(genP, 96, -120, 208, 114, 'NORTH VIETNAM', 'Ho Chi Minh (Hanoi)\nCommunist · China/USSR aid', { fill: 'rgba(239,68,68,0.18)', stroke: HST9.bad, tCol: '#FCA5A5', sCol: '#FFFFFF', tSize: 16.5, sSize: 12.5 });
  const dmzLine = E('line', { x1: 6, y1: 24, x2: 308, y2: 24, stroke: HST9.gold, 'stroke-width': 4, 'stroke-dasharray': '8 5' }, genP);
  const dmzChip = chip(genP, '17TH PARALLEL · DMZ', { size: 15, fill: '#B45309', stroke: '#FFE45C', sw: 2, color: '#FFFFFF', h: 30 });
  tr(dmzChip, 198, 24);
  ep2Box(genP, 96, 54, 208, 118, 'SOUTH VIETNAM', 'Bao Dai & Diem (Saigon)\nNon-Communist · US Aid', { fill: 'rgba(56,189,248,0.16)', stroke: HST9.sky, tCol: '#38BDF8', sCol: '#FFFFFF', tSize: 16.5, sSize: 12.5 });

  /* 7. Neither US nor South Vietnam signed ('nosign') */
  const noP = ep2Panel(d.fg, 710, 440, 'CRUCIAL WARNING: WHO REFUSED TO SIGN?', HST9.bad);
  ep2Box(noP, -314, -128, 300, 146, 'NORTH VIETNAM', 'Ho Chi Minh (Hanoi)\nCommunist regime\nExpected to win 1956 vote!', { fill: 'rgba(239,68,68,0.16)', stroke: HST9.bad, tCol: '#FCA5A5', sCol: '#FFFFFF', tSize: 18, sSize: 14 });
  ep2Box(noP, 14, -128, 300, 146, 'SOUTH VIETNAM', 'Bao Dai & PM Ngo Dinh Diem\n(Saigon)\nAnti-Communist · US-backed', { fill: 'rgba(56,189,248,0.16)', stroke: HST9.sky, tCol: '#38BDF8', sCol: '#FFFFFF', tSize: 18, sSize: 14 });
  const noBanner = ep2Box(noP, -314, 42, 628, 140, 'NEITHER THE US NOR SOUTH VIETNAM SIGNED GENEVA!', 'Washington saw Ho Chi Minh’s Communism rather than his nationalism —\nso a temporary map line hardened into a permanent Cold War front!', { fill: 'rgba(245,183,49,0.16)', stroke: HST9.gold, tCol: '#FFE45C', sCol: '#FFFFFF', tSize: 18, sSize: 14.5 });

  /* 8. Meera's Lock-in ('meerafix') */
  const fixC = hst9Card(d.fg,
    '**MEERA’S INDOCHINA CHECKLIST — FIXED!**\n•  **French Indochina** = **Vietnam**, **Laos**, **Cambodia**\n•  **Dien Bien Phu (7 May 1954)**: 10,000 French troops surrendered\n•  **Geneva (July 1954)**: **17th parallel** (NOT Korea’s 38th!), **temporary** until **1956**!',
    { w: 704, size: 22, stroke: HST9.good, tab: '17TH PARALLEL LOCKED', tabCol: '#15803D', boldFill: '#FFE45C' });

  /* Shots */
  d.shot(0, { set: 'room', cast: { mr_hall: { x: 195, y: 475, s: 0.94, mood: 'happy' } } })
    .shot(at('colony') - 0.05, { set: 'stage', cast: { ledger: { x: 195, y: 460, s: 0.95, mood: 'neutral' } } })
    .shot(at('vietminh') - 0.05, { set: 'stage', cast: { seal: { x: 195, y: 460, s: 0.95, mood: 'happy' } } })
    .shot(at('peasants') - 0.05, { set: 'stage', cast: { lens9: { x: 195, y: 460, s: 0.95, mood: 'happy' } } })
    .shot(at('dbp') - 0.05, { set: 'stage', cast: { ledger: { x: 195, y: 460, s: 0.95, mood: 'shock' } } })
    .shot(at('geneva') - 0.05, { set: 'stage', cast: { ledger: { x: 195, y: 460, s: 0.95, mood: 'happy' } } })
    .shot(at('nosign') - 0.05, { set: 'room', cast: { mr_hall: { x: 195, y: 475, s: 0.94, mood: 'annoyed' } } })
    .shot(at('meerafix') - 0.05, { set: 'room', cast: { meera: { x: 195, y: 475, s: 0.94, mood: 'happy' } } });

  d.pop(puzP, at('puzzle') + 0.05, end('puzzle') + 0.2, 775, 385);
  d.pop(colP, at('colony') + 0.05, end('colony') + 0.2, 775, 385);
  d.pop(vmP, at('vietminh') + 0.05, end('vietminh') + 0.2, 775, 385);
  d.pop(peaP, at('peasants') + 0.05, end('peasants') + 0.2, 775, 385);
  d.pop(dbpP, at('dbp') + 0.05, end('dbp') + 0.2, 775, 385);
  d.pop(genP, at('geneva') + 0.05, end('geneva') + 0.2, 775, 385);
  d.pop(noP, at('nosign') + 0.05, end('nosign') + 0.2, 775, 385);
  d.pop(fixC, at('meerafix') + 0.05, Infinity, 775, 380);

  return t => {
    d.upd(t);
    op(puzL, P(t, mid('puzzle', 0.35), 0.28, pop));
    op(puzR, P(t, mid('puzzle', 0.62), 0.28, pop));
    op(cVN, P(t, mid('colony', 0.16), 0.22, pop));
    op(cLA, P(t, mid('colony', 0.24), 0.22, pop));
    op(cCA, P(t, mid('colony', 0.32), 0.22, pop));
    op(japBox, P(t, mid('colony', 0.56), 0.28, pop));
    warArr.set(P(t, mid('vietminh', 0.45), 0.35, easeOut));
    peaP.step(P(t, mid('peasants', 0.10), 0.2, linear) + P(t, mid('peasants', 0.38), 0.2, linear) + P(t, mid('peasants', 0.68), 0.2, linear));
    const ap = P(t, mid('dbp', 0.24), 0.65, easeOut);
    arcL.setAttribute('stroke-dashoffset', (1 - ap).toFixed(4));
    arcR.setAttribute('stroke-dashoffset', (1 - ap).toFixed(4));
    boom.upd(t);
    op(boom, P(t, mid('dbp', 0.55), 0.25, pop));
    op(dbpRes, P(t, mid('dbp', 0.62), 0.28, pop));
    const gp = P(t, mid('geneva', 0.36), 0.4, easeOut);
    op(dmzLine, gp);
    op(dmzChip, P(t, mid('geneva', 0.42), 0.28, pop));
    op(noBanner, P(t, mid('nosign', 0.42), 0.28, pop));
  };
});
