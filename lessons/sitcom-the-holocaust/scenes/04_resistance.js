/* Scene 4: Choices, resistance & rescuers.
   Four overlapping roles (P-C-B-R) -> Busting the "sheep to the slaughter" myth ->
   Armed resistance (Warsaw Ghetto Uprising 1943, camp revolts, partisans) ->
   SHOWPIECE Spiritual & documentary resistance (Emanuel Ringelblum's Oyneg Shabes milk cans + Anne Frank) ->
   SHOWPIECE Collective Rescue of Danish Jews (Oct 1943, ~7,200 to Sweden with animated sea crossing) ->
   Individual Rescuers (Righteous Among the Nations: Schindler, Sendler, Wallenberg, Sugihara) ->
   Denmark vs Occupied Poland conditions comparison -> Meera's human-agency wrap. */
scene('resistance', S => {
  const { at, end, mid } = S;
  const d = hst9Director(S);

  d.add('room', hst9Room(d.bg));
  d.add('stage', hst9StageBg(d.bg));
  d.who('meera'); d.who('mr_hall'); d.who('ledger'); d.who('lens9'); d.who('seal');

  /* 1. Four Historical Roles: P-C-B-R ('roles') */
  const rolP = ep3Panel(d.fg, 710, 444, 'MORAL CHOICES UNDER NAZI RULE: P–C–B–R', HST9.gold);
  const rData = [
    ['P · PERPETRATORS', 'Planned, ordered &\ncarried out Nazi crimes', HST9.bad],
    ['C · COLLABORATORS', 'Local officials & civilians\nwho assisted Nazi policies', HST9.gold],
    ['B · BYSTANDERS', 'Silent majority driven by\nfear, conformity or apathy', '#94A3B8'],
    ['R · RESISTERS & RESCUERS', 'Courageously defied terror\nto fight back or save lives', HST9.good],
  ];
  const rCards = rData.map(([tit, sub, col], i) => {
    const colI = i % 2, rowI = Math.floor(i / 2);
    return ep3Box(rolP, -314 + colI * 324, -124 + rowI * 154, 304, 134, tit, sub, {
      fill: 'rgba(30,41,59,0.92)', stroke: col, tCol: col, sCol: '#FFFFFF', tSize: 16.5, sSize: 14.5,
    });
  });

  /* 2. Busting the Myth ('myth') */
  const mytP = ep3Panel(d.fg, 710, 434, 'BUSTING A HARMFUL HISTORICAL MYTH', HST9.bad);
  E('rect', { x: -312, y: -124, width: 624, height: 68, rx: 12, fill: 'rgba(239,68,68,0.18)', stroke: HST9.bad, 'stroke-width': 2.5 }, mytP);
  T(mytP, 0, -84, 'MYTH: Victims went “like sheep to the slaughter”', { size: 19, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  const mStrike = strike(mytP, -248, -90, 248, '#FF6B6B');

  const b1 = ep3Box(mytP, -312, -32, 196, 132, 'DELIBERATE\nSTARVATION', 'Extreme weakness\n& typhus inside\nclosed ghettos', { stroke: HST9.gold, tCol: '#FFE45C', tSize: 15.5, sSize: 13.5 });
  const b2 = ep3Box(mytP, -98, -32, 196, 132, 'SCARCE\nWEAPONS', 'Civilians facing\nheavily armed\nSS & military', { stroke: HST9.gold, tCol: '#FFE45C', tSize: 15.5, sSize: 13.5 });
  const b3 = ep3Box(mytP, 116, -32, 196, 132, 'COLLECTIVE\nREPRISALS', 'Dozens or hundreds\nexecuted for one\nact of defiance', { stroke: HST9.bad, tCol: '#FCA5A5', tSize: 15.5, sSize: 13.5 });
  ep3Box(mytP, -312, 116, 624, 68, 'HISTORICAL REALITY: COURAGEOUS RESISTANCE ENDURED', 'Across Europe, victims conducted BOTH armed revolts & spiritual resistance', {
    fill: 'rgba(86,214,155,0.14)', stroke: HST9.good, tCol: '#56D69B', sCol: '#FFFFFF', tSize: 16.5, sSize: 14,
  });

  /* 3. Armed Resistance ('armed') */
  const armP = ep3Panel(d.fg, 710, 444, 'ARMED RESISTANCE AGAINST OVERWHELMING FORCE', HST9.sky);
  const aTop = ep3Box(armP, -314, -134, 628, 128, 'WARSAW GHETTO UPRISING (19 APRIL – 16 MAY 1943)', 'Roughly 750 lightly armed Jewish fighters led by Mordechai Anielewicz (ŻOB & ŻZW)\nheld off heavily armed German SS troops for nearly a month —\nthe largest single Jewish armed revolt of the Holocaust', {
    fill: 'rgba(56,189,248,0.16)', stroke: HST9.sky, tCol: '#38BDF8', sCol: '#FFFFFF', tSize: 17.5, sSize: 14.5,
  });
  const aBotL = ep3Box(armP, -314, 16, 302, 168, 'CAMP UPRISINGS', 'Prisoners staged armed revolts\ninside extermination camps:\n• Treblinka (Aug 1943)\n• Sobibór (Oct 1943)\n• Auschwitz-Birkenau (Oct 1944)', {
    fill: 'rgba(245,183,49,0.14)', stroke: HST9.gold, tCol: '#FFE45C', sCol: '#FFFFFF', tSize: 17, sSize: 14,
  });
  const aBotR = ep3Box(armP, 12, 16, 302, 168, 'FOREST PARTISANS', 'Thousands of Jewish partisans\nescaped into forests of\nBelarus, Poland & Lithuania\nto sabotage Nazi forces\nand protect family camps', {
    fill: 'rgba(86,214,155,0.14)', stroke: HST9.good, tCol: '#56D69B', sCol: '#FFFFFF', tSize: 17, sSize: 14,
  });

  /* 4. SHOWPIECE: Spiritual & Documentary Resistance ('spiritual') */
  const spiP = ep3Panel(d.fg, 710, 444, 'SPIRITUAL & DOCUMENTARY RESISTANCE', HST9.violet);
  // Left visual box: Oyneg Shabes milk can buried underground
  E('rect', { x: -314, y: -134, width: 220, height: 318, rx: 14, fill: 'rgba(15,23,42,0.92)', stroke: HST9.gold, 'stroke-width': 2.5 }, spiP);
  T(spiP, -204, -104, 'OYNEG SHABES', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(spiP, -204, -80, 'Warsaw Ghetto Archive', { size: 13.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  const milk = ep3MilkCan(spiP, 1.05); tr(milk, -204, 18);
  // Subtle earth cover line
  E('path', { d: 'M-296,94 Q-204,84 -112,94', fill: 'none', stroke: '#92400E', 'stroke-width': 5, 'stroke-dasharray': '8 5' }, spiP);
  T(spiP, -204, 124, 'Buried in milk cans\n& metal boxes', { size: 14, weight: 800, anchor: 'middle', fill: '#FDE68A', font: FB });
  T(spiP, -204, 168, 'Emanuel Ringelblum', { size: 14.5, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  // Right explanation boxes
  ep3Box(spiP, -78, -134, 392, 150, 'WHY THIS WAS RESISTANCE (WORKED EXAMPLE)', 'Nazis sought to erase Jewish voices & hide crimes.\nRingelblum & volunteers risked death to preserve\ndiaries, reports & testimonies for the world.', {
    fill: 'rgba(167,139,250,0.16)', stroke: HST9.violet, tCol: '#C4B5FD', sCol: '#FFFFFF', tSize: 16, sSize: 14,
  });
  ep3Box(spiP, -78, 34, 392, 150, 'PRESERVING HUMANITY & IDENTITY', '• Clandestine ghetto schools for children\n• Secret prayers, music & cultural life\n• Personal writings — like Anne Frank’s diary —\n  defying Nazi dehumanisation', {
    fill: 'rgba(86,214,155,0.14)', stroke: HST9.good, tCol: '#56D69B', sCol: '#FFFFFF', tSize: 16.5, sSize: 14,
  });

  /* 5. SHOWPIECE: Collective Rescue of the Danish Jews (Oct 1943) ('denmark') */
  const denP = ep3Panel(d.fg, 710, 444, 'COLLECTIVE RESCUE: DENMARK (OCTOBER 1943)', HST9.good);
  // Stylized sea map crossing
  E('rect', { x: -314, y: -134, width: 628, height: 196, rx: 14, fill: 'rgba(14,116,144,0.28)', stroke: HST9.sky, 'stroke-width': 2.5 }, denP);
  // Denmark land left, Sweden land right
  E('rect', { x: -314, y: -134, width: 158, height: 196, rx: 12, fill: 'rgba(51,65,85,0.92)', stroke: '#94A3B8', 'stroke-width': 2 }, denP);
  T(denP, -235, -72, 'OCCUPIED\nDENMARK', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(denP, -235, -14, 'Warned of\nNazi roundup', { size: 13.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  E('rect', { x: 156, y: -134, width: 158, height: 196, rx: 12, fill: 'rgba(21,128,61,0.34)', stroke: HST9.good, 'stroke-width': 2 }, denP);
  T(denP, 235, -72, 'NEUTRAL\nSWEDEN', { size: 17, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(denP, 235, -14, 'Safety across\nthe sea', { size: 13.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });

  const seaArr = arrow(denP, -140, -78, 140, -78, { color: HST9.gold, width: 4, head: 11 });
  T(denP, 0, -96, 'OCTOBER 1943 RESCUE', { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const boat = ep3Boat(denP, 0.92); tr(boat, -80, -10);

  ep3Box(denP, -314, 80, 628, 108, '~7,200 JEWS SAVED — OVER 90% OF DENMARK’S JEWISH COMMUNITY', 'Ordinary Danish citizens, fishermen, police & resistance groups worked together\nto ferry Jewish neighbours across the sea to neutral Sweden.', {
    fill: 'rgba(86,214,155,0.16)', stroke: HST9.good, tCol: '#56D69B', sCol: '#FFFFFF', tSize: 16.5, sSize: 14.5,
  });

  /* 6. Individual Rescuers: Righteous Among the Nations ('rescuers') */
  const rscP = ep3Panel(d.fg, 710, 444, 'RIGHTEOUS AMONG THE NATIONS (YAD VASHEM)', HST9.gold);
  ep3Box(rscP, -314, -134, 628, 62, '28,000+ NON-JEWISH RESCUERS FROM 50+ COUNTRIES HONOURED', null, {
    fill: 'rgba(245,183,49,0.14)', stroke: HST9.gold, tCol: '#FFE45C', tSize: 16.5,
  });
  const indData = [
    ['OSKAR SCHINDLER', 'Protected ~1,100–1,200\nJewish workers via\nhis factory lists', HST9.good],
    ['IRENA SENDLER', 'Polish social worker:\nsmuggled ~2,500 children\nout of Warsaw Ghetto', HST9.good],
    ['RAOUL WALLENBERG', 'Swedish diplomat:\nissued protective passes\nsaving thousands', HST9.sky],
    ['CHIUNE SUGIHARA', 'Japanese diplomat:\nissued life-saving\ntransit visas', HST9.sky],
  ];
  const indBoxes = indData.map(([nm, desc, col], i) => {
    const cI = i % 2, rI = Math.floor(i / 2);
    return ep3Box(rscP, -314 + cI * 324, -52 + rI * 126, 304, 110, nm, desc, {
      stroke: col, tCol: col, sCol: '#FFFFFF', tSize: 16, sSize: 13.5,
    });
  });

  /* 7. Comparing Rescue Conditions: Denmark vs Occupied Poland ('conditions') */
  const cndP = hst9Compare(d.fg,
    { title: 'OCCUPIED POLAND', col: HST9.bad,
      body: '• Direct brutal Nazi rule\n• Sheltering a Jewish neighbour carried the **death penalty for the rescuer’s entire family**\n• Over **3 million** Polish Jews under tight surveillance' },
    { title: 'DENMARK (OCT 1943)', col: HST9.good,
      body: '• Short sea crossing to **neutral Sweden**\n• Intact local Danish institutions & police warnings\n• Enabled collective rescue of **over 90%** of Danish Jews' },
    { w: 720 });

  /* 8. Meera's Human Agency Wrap ('summary') */
  const sumC = hst9Card(d.fg,
    '**CARD 4 VERIFIED — HUMAN AGENCY RESTORED:**\n•  **Armed resistance:** Warsaw Ghetto Uprising (1943), camp revolts & partisans\n•  **Spiritual resistance:** Ringelblum’s **Oyneg Shabes** milk cans, schools & diaries\n•  **Rescuers:** Denmark (~7,200), Schindler, Sendler, Wallenberg & Sugihara',
    { w: 708, size: 21.5, stroke: HST9.good, tab: 'RESISTANCE & RESCUE', tabCol: '#15803D', boldFill: '#FFE45C' });

  /* Shots */
  d.shot(0, { set: 'room', cast: { mr_hall: { x: 195, y: 475, s: 0.94, mood: 'neutral' } } })
    .shot(at('myth') - 0.05, { set: 'stage', cast: { lens9: { x: 195, y: 460, s: 0.95, mood: 'neutral' } } })
    .shot(at('armed') - 0.05, { set: 'stage', cast: { ledger: { x: 195, y: 460, s: 0.95, mood: 'neutral' } } })
    .shot(at('spiritual') - 0.05, { set: 'stage', cast: { seal: { x: 195, y: 460, s: 0.95, mood: 'neutral' } } })
    .shot(at('denmark') - 0.05, { set: 'stage', cast: { ledger: { x: 195, y: 460, s: 0.95, mood: 'happy' } } })
    .shot(at('rescuers') - 0.05, { set: 'stage', cast: { lens9: { x: 195, y: 460, s: 0.95, mood: 'happy' } } })
    .shot(at('conditions') - 0.05, { set: 'room', cast: { mr_hall: { x: 195, y: 475, s: 0.94, mood: 'neutral' } } })
    .shot(at('summary') - 0.05, { set: 'room', cast: { meera: { x: 195, y: 475, s: 0.94, mood: 'happy' } } });

  d.pop(rolP, at('roles') + 0.05, end('roles') + 0.2, 775, 385);
  d.pop(mytP, at('myth') + 0.05, end('myth') + 0.2, 775, 385);
  d.pop(armP, at('armed') + 0.05, end('armed') + 0.2, 775, 385);
  d.pop(spiP, at('spiritual') + 0.05, end('spiritual') + 0.2, 775, 385);
  d.pop(denP, at('denmark') + 0.05, end('denmark') + 0.2, 775, 385);
  d.pop(rscP, at('rescuers') + 0.05, end('rescuers') + 0.2, 775, 385);
  d.pop(cndP, at('conditions') + 0.05, end('conditions') + 0.2, 775, 385);
  d.pop(sumC, at('summary') + 0.05, Infinity, 775, 380);

  return t => {
    d.upd(t);
    rCards.forEach((c, i) => op(c, P(t, mid('roles', 0.10 + i * 0.15), 0.20, pop)));
    mStrike.set(P(t, mid('myth', 0.10), 0.28, easeOut));
    op(b1, P(t, mid('myth', 0.26), 0.20, pop));
    op(b2, P(t, mid('myth', 0.40), 0.20, pop));
    op(b3, P(t, mid('myth', 0.54), 0.20, pop));
    op(aTop, P(t, mid('armed', 0.06), 0.22, pop));
    op(aBotL, P(t, mid('armed', 0.40), 0.22, pop));
    op(aBotR, P(t, mid('armed', 0.56), 0.22, pop));
    tr(milk, -204, 18 + Math.sin(t * 2) * 2.5);
    seaArr.set(P(t, mid('denmark', 0.14), 0.4, easeOut));
    const bx = lerp(-86, 86, P(t, mid('denmark', 0.18), 2.4, ease));
    tr(boat, bx, -10 + Math.sin(t * 3.5) * 4, 0.92);
    indBoxes.forEach((b, i) => op(b, P(t, mid('rescuers', 0.16 + i * 0.14), 0.20, pop)));
  };
});
