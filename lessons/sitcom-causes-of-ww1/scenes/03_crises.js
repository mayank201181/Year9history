/* Scene 3: Territory & the Balkan powder keg.
   Three territorial flashzones overview -> Alsace-Lorraine (1871 revanchism) ->
   First Moroccan Crisis (1905 Tangier & 1906 Algeciras) -> Second Moroccan Crisis (1911 SMS Panther at Agadir) ->
   Worked Example: How Morocco backfired -> SHOWPIECE Bosnian Crisis (1908) & Tsar Nicholas II "NEVER AGAIN" ->
   Balkan Wars (1912-13) Serbia doubling -> Compare card separating 1908 Bosnia vs 1912-13 Balkan Wars. */
scene('crises', S => {
  const { at, end, mid } = S;
  const d = hst9Director(S);

  d.add('room', hst9Room(d.bg));
  d.add('stage', hst9StageBg(d.bg));
  d.who('meera'); d.who('mr_hall'); d.who('ledger'); d.who('lens9'); d.who('seal');

  /* 1. Three Territorial Flashzones Overview ('intro') */
  const intP = ep1Panel(d.fg, 710, 434, 'THREE TERRITORIAL FLASHZONES (1871–1913)', HST9.gold);
  const z1 = ep1Box(intP, -314, -124, 628, 86, '1.  ALSACE-LORRAINE  (WESTERN EUROPE · 1871)', 'Lost by France to Germany → permanent French revenge (revanchism)', { fill: 'rgba(56,189,248,0.14)', stroke: HST9.sky, tCol: '#38BDF8', sCol: '#FFFFFF', tSize: 18, sSize: 14.5 });
  const z2 = ep1Box(intP, -314, -20, 628, 86, '2.  MOROCCAN CRISES  (NORTH AFRICA · 1905 & 1911)', 'Germany tested the Entente Cordiale — and tightened UK–France ties!', { fill: 'rgba(245,183,49,0.14)', stroke: HST9.gold, tCol: '#FFE45C', sCol: '#FFFFFF', tSize: 18, sSize: 14.5 });
  const z3 = ep1Box(intP, -314, 84, 628, 86, '3.  THE BALKAN “POWDER KEG”  (SOUTH-EAST EUROPE · 1908–13)', 'Ottoman decline + Bosnian Crisis (1908) + Balkan Wars (1912–13)!', { fill: 'rgba(239,68,68,0.16)', stroke: HST9.bad, tCol: '#FCA5A5', sCol: '#FFFFFF', tSize: 18, sSize: 14.5 });

  /* 2. Alsace-Lorraine ('alsace') */
  const alsP = ep1Panel(d.fg, 710, 434, 'ZONE 1: ALSACE-LORRAINE (1871)', HST9.sky);
  ep1Box(alsP, -314, -120, 170, 128, 'FRANCE', 'Lost province\nin 1871 war', { fill: 'rgba(56,189,248,0.18)', stroke: HST9.sky, tCol: '#FFFFFF', sCol: '#7DD3FC', tSize: 19, sSize: 14 });
  const alsMid = ep1Box(alsP, -108, -126, 216, 140, 'ALSACE-LORRAINE', 'Coal & iron rich\nborder province!', { fill: 'rgba(245,183,49,0.20)', stroke: HST9.gold, tCol: '#FFE45C', sCol: '#FFFFFF', tSize: 17, sSize: 14.5 });
  ep1Box(alsP, 144, -120, 170, 128, 'GERMANY', 'Annexed after\nFranco-Prussian War', { fill: 'rgba(239,68,68,0.18)', stroke: HST9.bad, tCol: '#FCA5A5', sCol: '#FECACA', tSize: 18, sSize: 13.5 });
  const alsArrL = arrow(alsP, -142, -56, -110, -56, { color: HST9.bad, width: 5, head: 11 });
  const alsArrR = arrow(alsP, 110, -56, 142, -56, { color: HST9.bad, width: 5, head: 11 });
  ep1Box(alsP, -314, 46, 628, 128, 'PERMANENT FRENCH REVANCHISM (DESIRE FOR REVENGE)', 'Kept Western Europe permanently tense — France and Germany could\nnever become genuine partners (fuelled French Plan XVII)!', { fill: 'rgba(239,68,68,0.14)', stroke: HST9.bad, tCol: '#FCA5A5', sCol: '#F8FAFC', tSize: 17.5, sSize: 15 });

  /* 3. First Moroccan Crisis (1905) ('morocco1') */
  const m1P = ep1Panel(d.fg, 710, 434, 'ZONE 2A: FIRST MOROCCAN CRISIS (1905–1906)', HST9.gold);
  ep1Box(m1P, -314, -124, 294, 152, 'TANGIER (1905)', 'Kaiser Wilhelm II rode in\ndeclaring Morocco independent\nto test the Entente Cordiale!', { fill: 'rgba(239,68,68,0.16)', stroke: HST9.bad, tCol: '#FCA5A5', sCol: '#FFFFFF', tSize: 18, sSize: 14.5 });
  const m1Arr = arrow(m1P, -14, -48, 18, -48, { color: HST9.gold, width: 5, head: 12 });
  ep1Box(m1P, 20, -124, 294, 152, 'ALGECIRAS (1906)', 'Britain stood firmly beside\nFrance at the conference —\nleaving Germany ISOLATED!', { fill: 'rgba(56,189,248,0.16)', stroke: HST9.sky, tCol: '#38BDF8', sCol: '#FFFFFF', tSize: 18, sSize: 14.5 });
  ep1Box(m1P, -314, 54, 628, 118, 'OUTCOME: ATTEMPT TO SPLIT THE ENTENTE FAILED!', 'Instead of dividing Britain and France, German pressure pushed them closer!', { fill: 'rgba(86,214,155,0.14)', stroke: HST9.good, tCol: '#56D69B', sCol: '#FFFFFF', tSize: 18, sSize: 15 });

  /* 4. Second Moroccan Crisis (1911) ('morocco2') */
  const m2P = ep1Panel(d.fg, 710, 440, 'ZONE 2B: AGADIR CRISIS (1911)', HST9.bad);
  E('rect', { x: -316, y: -130, width: 320, height: 186, rx: 14, fill: 'rgba(14,116,144,0.22)', stroke: HST9.sky, 'stroke-width': 2.5 }, m2P);
  T(m2P, -156, -98, 'AGADIR HARBOUR (1911)', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const gunboat = ep1Ship(m2P, 'gunboat', 1.25); tr(gunboat, -156, -24);
  T(m2P, -156, 36, 'German gunboat SMS Panther!', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });

  ep1Box(m2P, 22, -130, 294, 86, 'TRIGGER IN MOROCCO', 'France sent troops to Fez;\nGermany sent SMS Panther', { fill: 'rgba(239,68,68,0.14)', stroke: HST9.bad, tCol: '#FCA5A5', sCol: '#FFFFFF', tSize: 16.5, sSize: 14 });
  ep1Box(m2P, 22, -30, 294, 86, 'BRITAIN’S WARNING', 'David Lloyd George’s\nMansion House speech!', { fill: 'rgba(56,189,248,0.14)', stroke: HST9.sky, tCol: '#38BDF8', sCol: '#FFFFFF', tSize: 16.5, sSize: 14 });
  ep1Box(m2P, -316, 78, 632, 102, 'GERMANY HUMILIATED AGAIN!', 'Backed down for just a strip of French Congo — deepening resentment!', { fill: 'rgba(245,183,49,0.14)', stroke: HST9.gold, tCol: '#FFE45C', sCol: '#FFFFFF', tSize: 18, sSize: 15 });

  /* 5. Worked Example: Why Morocco Backfired ('morback') */
  const mbP = hst9Steps(d.fg, 'HOW BOTH MOROCCAN CRISES BACKFIRED (1905 & 1911)', [
    ['AIM', 'Germany hoped to win colonies & **split the Entente**'],
    ['RESULT', 'Britain viewed Germany as bullying & **backed France**'],
    ['NAVY', 'Secret **Anglo-French naval talks**: UK Channel · FR Med'],
    ['IMPACT', 'Wilhelm II vowed **never to back down** in future crises!'],
  ], { w: 720, stroke: HST9.gold });

  /* 6. SHOWPIECE: Bosnian Crisis (1908) ('bosnia') */
  const bosP = ep1Panel(d.fg, 710, 444, 'ZONE 3A: THE BOSNIAN CRISIS (1908)', HST9.bad);
  ep1Box(bosP, -316, -134, 632, 62, 'WEAKENING OTTOMAN EMPIRE → SCRAMBLE IN THE BALKANS', null, { fill: 'rgba(245,183,49,0.14)', stroke: HST9.gold, tCol: '#FFE45C', tSize: 16.5 });
  ep1Box(bosP, -316, -56, 304, 134, 'AUSTRIA-HUNGARY ANNEXES', 'Took Bosnia-Herzegovina (1908)\nOver 40% Serb population!\nSerbia was furious!', { fill: 'rgba(239,68,68,0.18)', stroke: HST9.bad, tCol: '#FCA5A5', sCol: '#FFFFFF', tSize: 16.5, sSize: 14 });
  ep1Box(bosP, 12, -56, 304, 134, 'GERMANY BACKS VIENNA', 'Forced Russia to back down!\nTsar Nicholas II suffered\na bitter humiliation', { fill: 'rgba(56,189,248,0.16)', stroke: HST9.sky, tCol: '#38BDF8', sCol: '#FFFFFF', tSize: 16.5, sSize: 14 });
  ep1Box(bosP, -316, 98, 632, 86, 'CONSEQUENCE FOR 1914: RUSSIA REFUSED TO BLINK!', 'Tsar Nicholas II swore he would NEVER back down again!', { fill: 'rgba(239,68,68,0.22)', stroke: HST9.bad, tCol: '#FFE45C', sCol: '#FFFFFF', tSize: 18, sSize: 15 });
  const neverStamp = hst9Stamp(d.fg, 'NEVER AGAIN!', '#EF4444');

  /* 7. Balkan Wars (1912-1913) ('balkans') */
  const bkP = ep1Panel(d.fg, 710, 440, 'ZONE 3B: THE BALKAN WARS (1912–1913)', HST9.violet);
  ep1Box(bkP, -316, -132, 632, 82, 'BALKAN LEAGUE EXPELS OTTOMAN RULE FROM EUROPE', 'Serbia led the charge as the Ottoman Empire collapsed across the Balkans!', { fill: 'rgba(167,139,250,0.16)', stroke: HST9.violet, tCol: '#DDD6FE', sCol: '#FFFFFF', tSize: 17.5, sSize: 14.5 });
  // Animated Serbia size-doubling bar
  E('rect', { x: -316, y: -32, width: 632, height: 112, rx: 14, fill: 'rgba(15,23,42,0.88)', stroke: HST9.good, 'stroke-width': 2.5 }, bkP);
  T(bkP, 0, -2, 'SERBIA’S TERRITORY & POPULATION: DOUBLED (2×)!', { size: 18.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  E('rect', { x: -286, y: 18, width: 256, height: 34, rx: 8, fill: '#38BDF8' }, bkP);
  T(bkP, -158, 41, '1912 Serbia (1×)', { size: 15, weight: 800, anchor: 'middle', fill: '#0F172A' });
  const serbBar = E('rect', { x: -20, y: 18, width: 0, height: 34, rx: 8, fill: '#56D69B' }, bkP);
  const serbLbl = T(bkP, 132, 41, '+ DOUBLED BY 1913 (2×)!', { size: 15, weight: 800, anchor: 'middle', fill: '#0F172A' });
  ep1Box(bkP, -316, 98, 632, 84, 'VIENNA PANICS: EXISTENTIAL THREAT!', 'A confident, expanded Serbia could inspire Bosnian Serbs to break Austria-Hungary apart!', { fill: 'rgba(239,68,68,0.16)', stroke: HST9.bad, tCol: '#FCA5A5', sCol: '#FFFFFF', tSize: 17.5, sSize: 14.5 });

  /* 8. Compare 1908 Bosnian Crisis vs 1912-13 Balkan Wars ('separate') */
  const sepP = hst9Compare(d.fg,
    { title: '1908 BOSNIAN CRISIS', col: HST9.bad,
      body: '• **Austria-Hungary** annexed **Bosnia-Herzegovina** (>40% Serb)\n• Germany forced **Russia** to retreat\n• Result: **Tsar Nicholas II** vowed never to back down again!' },
    { title: '1912–13 BALKAN WARS', col: HST9.sky,
      body: '• **Balkan League** expelled **Ottoman** rule from nearly all of Europe\n• **Serbia doubled** its territory & population\n• Result: **Vienna** saw Serbia as an existential threat!' },
    { w: 720 });

  /* Shots */
  d.shot(0, { set: 'room', cast: { mr_hall: { x: 195, y: 475, s: 0.94, mood: 'happy' } } })
    .shot(at('alsace') - 0.05, { set: 'stage', cast: { ledger: { x: 195, y: 460, s: 0.95, mood: 'neutral' } } })
    .shot(at('morocco1') - 0.05, { set: 'stage', cast: { lens9: { x: 195, y: 460, s: 0.95, mood: 'happy' } } })
    .shot(at('morocco2') - 0.05, { set: 'stage', cast: { ledger: { x: 195, y: 460, s: 0.95, mood: 'shock' } } })
    .shot(at('morback') - 0.05, { set: 'stage', cast: { seal: { x: 195, y: 460, s: 0.95, mood: 'smug' } } })
    .shot(at('bosnia') - 0.05, { set: 'stage', cast: { ledger: { x: 195, y: 460, s: 0.95, mood: 'shock' } } })
    .shot(at('balkans') - 0.05, { set: 'stage', cast: { lens9: { x: 195, y: 460, s: 0.95, mood: 'annoyed' } } })
    .shot(at('separate') - 0.05, { set: 'room', cast: { meera: { x: 195, y: 475, s: 0.94, mood: 'happy' } } });

  d.pop(intP, at('intro') + 0.05, end('intro') + 0.2, 775, 385);
  d.pop(alsP, at('alsace') + 0.05, end('alsace') + 0.2, 775, 385);
  d.pop(m1P, at('morocco1') + 0.05, end('morocco1') + 0.2, 775, 385);
  d.pop(m2P, at('morocco2') + 0.05, end('morocco2') + 0.2, 775, 385);
  d.pop(mbP, at('morback') + 0.05, end('morback') + 0.2, 775, 385);
  d.pop(bosP, at('bosnia') + 0.05, end('bosnia') + 0.2, 775, 385);
  d.pop(bkP, at('balkans') + 0.05, end('balkans') + 0.2, 775, 385);
  d.pop(sepP, at('separate') + 0.05, Infinity, 775, 385);

  return t => {
    d.upd(t);
    op(z1, P(t, mid('intro', 0.14), 0.24, pop));
    op(z2, P(t, mid('intro', 0.38), 0.24, pop));
    op(z3, P(t, mid('intro', 0.62), 0.24, pop));
    const ap = P(t, mid('alsace', 0.22), 0.45, easeOut);
    alsArrL.set(ap); alsArrR.set(ap);
    tr(alsMid, 0, Math.sin(t * 3) * 2);
    m1Arr.set(P(t, mid('morocco1', 0.42), 0.4, easeOut));
    gunboat.upd(t);
    mbP.step(P(t, mid('morback', 0.06), 0.2, linear) + P(t, mid('morback', 0.28), 0.2, linear) + P(t, mid('morback', 0.50), 0.2, linear) + P(t, mid('morback', 0.72), 0.2, linear));
    const stOn = t >= mid('bosnia', 0.62) && t < end('bosnia') + 0.2;
    op(neverStamp, stOn ? 1 : 0);
    if (stOn) { tr(neverStamp, 972, 260, 0.36); neverStamp.set(P(t, mid('bosnia', 0.62), 0.32, linear)); }
    const sp = P(t, mid('balkans', 0.38), 0.6, easeOut);
    attr(serbBar, 'width', 306 * sp);
    op(serbLbl, P(t, mid('balkans', 0.58), 0.25, pop));
  };
});
