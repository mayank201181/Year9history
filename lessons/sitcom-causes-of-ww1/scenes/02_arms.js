/* Scene 2: Militarism, Dreadnoughts & Schlieffen.
   Militarism definition steps -> HMS Dreadnought (1906) scoreboard reset discovery ->
   SHOWPIECE Anglo-German Naval Race bar chart (Britain 29 vs Germany 17) ->
   Land arms race (Russia 1917 alarm + French Plan XVII) ->
   SHOWPIECE Schlieffen Plan (1905) animated 6-week sweeping arrow war map ->
   Railway timetable rigidity -> Why Schlieffen failed at the Marne -> Meera's lock-in card. */
scene('arms', S => {
  const { at, end, mid } = S;
  const d = hst9Director(S);

  d.add('room', hst9Room(d.bg));
  d.add('stage', hst9StageBg(d.bg));
  d.who('meera'); d.who('mr_hall'); d.who('ledger'); d.who('lens9'); d.who('seal');

  /* 1. Militarism Definition ('define') */
  const defP = hst9Steps(d.fg, 'WHAT WAS MILITARISM BEFORE 1914?', [
    ['POWER', 'Generals held huge sway over **monarchs & parliaments**'],
    ['ARMIES', 'Mass **conscription** trained millions of young men'],
    ['BUDGETS', 'European defence spending **more than doubled** (1890–1914)'],
    ['PLANS', 'Rigid **war timetables** overrode diplomacy in crises'],
  ], { w: 720, stroke: HST9.bad });

  /* 2. Discovery Puzzle: HMS Dreadnought (1906) ('dreadpuz') */
  const drP = ep1Panel(d.fg, 710, 440, 'DISCOVERY: HMS DREADNOUGHT (1906)', HST9.sky);
  // Old ships crossed out
  const oldRow = G(drP);
  E('rect', { x: -316, y: -134, width: 632, height: 96, rx: 14, fill: 'rgba(148,163,184,0.12)', stroke: '#64748B', 'stroke-width': 2 }, oldRow);
  T(oldRow, 0, -98, 'PRE-1906 WARSHIPS: INSTANTLY OBSOLETE!', { size: 18, weight: 800, anchor: 'middle', fill: '#CBD5E1' });
  T(oldRow, 0, -64, 'Britain’s older fleet advantage vanished overnight → Score reset 0 – 0!', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });
  const oldStrike = strike(drP, -240, -104, 240, HST9.bad);

  // Big animated Dreadnought ship
  const shipD = ep1Ship(drP, 'dread', 1.25); tr(shipD, -110, 24);
  ep1Box(drP, 62, -16, 250, 96, 'ALL-BIG-GUN SPEED', 'Fastest, heaviest\nbattleship ever built!', { fill: 'rgba(56,189,248,0.16)', stroke: HST9.sky, tCol: '#FFE45C', sCol: '#FFFFFF', tSize: 17, sSize: 14.5 });

  ep1Box(drP, -316, 108, 632, 78, 'SECURITY DILEMMA: BRITAIN FELT LESS SECURE!', 'Resetting to zero gave Germany a sudden chance to race Britain!', { fill: 'rgba(245,183,49,0.14)', stroke: HST9.gold, tCol: '#FFE45C', sCol: '#F8FAFC', tSize: 17.5, sSize: 15 });

  /* 3. SHOWPIECE: Anglo-German Naval Race Bar Chart ('naval') */
  const navP = ep1Panel(d.fg, 710, 444, 'ANGLO-GERMAN NAVAL RACE (1906–1914)', HST9.gold);
  // Left bar chart
  E('rect', { x: -322, y: -134, width: 320, height: 324, rx: 14, fill: 'rgba(15,23,42,0.85)', stroke: HST9.sky, 'stroke-width': 2.5 }, navP);
  T(navP, -162, -102, 'DREADNOUGHTS BUILT BY 1914', { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('line', { x1: -272, y1: 126, x2: -34, y2: 126, stroke: '#94A3B8', 'stroke-width': 2.5 }, navP);
  E('line', { x1: -272, y1: -66, x2: -272, y2: 126, stroke: '#94A3B8', 'stroke-width': 2.5 }, navP);
  T(navP, -284, -56, '30', { size: 13.5, weight: 700, anchor: 'end', fill: '#94A3B8', font: FB });
  T(navP, -284, 34, '15', { size: 13.5, weight: 700, anchor: 'end', fill: '#94A3B8', font: FB });
  T(navP, -284, 128, '0', { size: 13.5, weight: 700, anchor: 'end', fill: '#94A3B8', font: FB });
  const navUK = E('rect', { x: -234, y: 126, width: 72, height: 0, rx: 6, fill: '#38BDF8' }, navP);
  const navDE = E('rect', { x: -124, y: 126, width: 72, height: 0, rx: 6, fill: '#EF4444' }, navP);
  const n29 = T(navP, -198, -68, '29', { size: 24, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  const n17 = T(navP, -88, 6, '17', { size: 24, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(navP, -198, 152, 'Britain', { size: 16, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(navP, -88, 152, 'Germany', { size: 16, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(navP, -162, 178, 'Britain WON the race 29–17!', { size: 15, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  // Right context cards
  ep1Box(navP, 18, -134, 304, 96, 'TIRPITZ NAVAL LAWS', '1898 & 1900: German North Sea fleet', { fill: 'rgba(239,68,68,0.14)', stroke: HST9.bad, tCol: '#FCA5A5', sCol: '#F8FAFC', tSize: 17, sSize: 14.5 });
  ep1Box(navP, 18, -20, 304, 96, 'BRITISH PUBLIC CHANT', '“We want eight and we won’t wait!”', { fill: 'rgba(245,183,49,0.16)', stroke: HST9.gold, tCol: '#FFE45C', sCol: '#FFFFFF', tSize: 17, sSize: 14.5 });
  ep1Box(navP, 18, 94, 304, 96, 'POLITICAL DAMAGE', 'Trust collapsed · Britain feared\nGerman dominance of Europe', { fill: 'rgba(56,189,248,0.14)', stroke: HST9.sky, tCol: '#38BDF8', sCol: '#F8FAFC', tSize: 17, sSize: 13.5 });

  /* 4. Land Armies & Plan XVII ('land') */
  const landP = ep1Panel(d.fg, 710, 440, 'LAND ARMS RACE & OFFENSIVE PLANS', HST9.violet);
  E('rect', { x: -318, y: -134, width: 304, height: 320, rx: 14, fill: 'rgba(56,189,248,0.12)', stroke: HST9.sky, 'stroke-width': 2.5 }, landP);
  T(landP, -166, -98, 'EAST: RUSSIAN ARMY SURGE', { size: 17, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  const rMeter = meter(landP, { w: 236, h: 28, color: '#EF4444', label: 'Russian modernisation → 1917' });
  tr(rMeter, -284, -34);
  ep1Box(landP, -296, 30, 260, 134, 'GERMAN GENERALS’ FEAR', 'Believed Russia would be\nunbeatable by 1917!\n→ Push for war sooner', { fill: 'rgba(239,68,68,0.16)', stroke: HST9.bad, tCol: '#FCA5A5', sCol: '#FFFFFF', tSize: 16.5, sSize: 14 });

  E('rect', { x: 14, y: -134, width: 304, height: 320, rx: 14, fill: 'rgba(245,183,49,0.12)', stroke: HST9.gold, 'stroke-width': 2.5 }, landP);
  T(landP, 166, -98, 'WEST: FRANCE’S PLAN XVII', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  ep1Box(landP, 36, -54, 260, 86, 'OFFENSIVE DOCTRINE', 'Charge straight east into\nAlsace-Lorraine!', { fill: 'rgba(15,23,42,0.9)', stroke: HST9.gold, tCol: '#FFE45C', sCol: '#F8FAFC', tSize: 16.5, sSize: 14 });
  ep1Box(landP, 36, 56, 260, 108, 'ALL GREAT POWERS ARMED', 'Every general believed\nstriking FIRST won the war!', { fill: 'rgba(167,139,250,0.16)', stroke: HST9.violet, tCol: '#DDD6FE', sCol: '#FFFFFF', tSize: 16, sSize: 14.5 });

  /* 5. SHOWPIECE: The Schlieffen Plan (1905) Map ('schlieffen') */
  const schP = ep1Panel(d.fg, 710, 444, 'THE SCHLIEFFEN PLAN GAMBLE (1905)', HST9.bad);
  E('rect', { x: -322, y: -134, width: 644, height: 224, rx: 14, fill: 'rgba(15,23,42,0.9)', stroke: '#475569', 'stroke-width': 2 }, schP);
  // Stylized European blocks
  ep1Box(schP, -304, -14, 134, 88, 'FRANCE', 'Paris target', { fill: 'rgba(56,189,248,0.22)', stroke: HST9.sky, tCol: '#FFFFFF', sCol: '#7DD3FC', tSize: 17, sSize: 13.5 });
  ep1Box(schP, -242, -92, 152, 48, 'NEUTRAL BELGIUM', null, { fill: 'rgba(86,214,155,0.22)', stroke: HST9.good, tCol: '#56D69B', tSize: 14 });
  ep1Box(schP, -60, -34, 152, 100, 'GERMANY', 'Two-front dilemma', { fill: 'rgba(239,68,68,0.24)', stroke: HST9.bad, tCol: '#FFE45C', sCol: '#FCA5A5', tSize: 18, sSize: 13.5 });
  ep1Box(schP, 178, -34, 128, 100, 'RUSSIA', '6 weeks to\nmobilise?', { fill: 'rgba(56,189,248,0.22)', stroke: HST9.sky, tCol: '#FFFFFF', sCol: '#7DD3FC', tSize: 17, sSize: 13 });

  // Sweeping red Schlieffen curve cleanly arching over Belgium into Paris
  const swPath = E('path', {
    d: 'M-14,-36 C-26,-116 -126,-122 -232,-104 C-268,-94 -268,-52 -246,-16',
    fill: 'none', stroke: '#FF4D5E', 'stroke-width': 6.5, 'stroke-linecap': 'round',
    pathLength: 1, 'stroke-dasharray': '1 1',
  }, schP);
  const railArr = arrow(schP, 96, 18, 174, 18, { color: HST9.gold, width: 5.5, head: 13 });
  T(schP, 96, -108, '1. SWEEP WEST (6 WEEKS)', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FF6B6B' });
  T(schP, 135, -2, '2. RAIL EAST', { size: 13.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  ep1Box(schP, -322, 106, 312, 82, 'GENERAL SCHLIEFFEN (1905)', 'Beat France in 6 weeks via Belgium', { fill: 'rgba(239,68,68,0.16)', stroke: HST9.bad, tCol: '#FCA5A5', sCol: '#FFFFFF', tSize: 15.5, sSize: 14 });
  ep1Box(schP, 10, 106, 312, 82, 'HUGE RISK: BELGIUM!', 'Violating neutrality pulls in BRITAIN!', { fill: 'rgba(245,183,49,0.16)', stroke: HST9.gold, tCol: '#FFE45C', sCol: '#FFFFFF', tSize: 16, sSize: 14 });

  /* 6. Rigidity: Railway Timetables ('rigidity') */
  const rigP = hst9Steps(d.fg, 'FATAL FLAW: RIGID RAILWAY TIMETABLES', [
    ['TRIGGER', 'Once **Russia mobilised**, the 6-week clock started'],
    ['NO PAUSE', 'Halting millions of **reservists on trains** risked chaos'],
    ['ESCALATE', 'Generals insisted on attacking **France & Belgium** instantly'],
    ['RESULT', 'Turned an **Eastern crisis** into a **Western European war**!'],
  ], { w: 720, stroke: HST9.gold });

  /* 7. Misconception Buster: Why Schlieffen Failed ('failed') */
  const failP = ep1Panel(d.fg, 710, 434, 'MYTH BUSTED: DID THE SCHLIEFFEN PLAN SUCCEED?', HST9.bad);
  ep1Box(failP, -314, -126, 628, 72, '✗  MYTH: “Germany quickly crushed France in 6 weeks”', 'FALSE — the plan FAILED and stalled into trench warfare!', { fill: 'rgba(239,68,68,0.16)', stroke: HST9.bad, tCol: '#FCA5A5', sCol: '#FFE45C', tSize: 17.5, sSize: 15 });
  const failReasons = [
    ['1. BELGIAN RESISTANCE', 'Slowed Germany’s timetable'],
    ['2. BRITISH ENTRY', 'Expeditionary Force joined'],
    ['3. RUSSIAN SPEED', 'Attacked east faster than 6 wks'],
    ['4. BATTLE OF THE MARNE', 'French counter-attack → trenches!'],
  ];
  const fBoxes = failReasons.map(([t1, t2], i) => {
    const col = i % 2, row = Math.floor(i / 2);
    return ep1Box(failP, -314 + col * 322, -32 + row * 106, 306, 88, t1, t2, { fill: 'rgba(56,189,248,0.12)', stroke: HST9.sky, tCol: '#FFE45C', sCol: '#F8FAFC', tSize: 16.5, sSize: 14.5 });
  });

  /* 8. Meera's Lock-in ('meerafix') */
  const fixC = hst9Card(d.fg,
    '**MEERA’S MILITARISM CHECKLIST — FIXED!**\n•  **Dreadnought Race**: **Britain won 29–17** by 1914 (yet trust died!)\n•  **Schlieffen Plan (1905)**: **two-front war**, **6 weeks**, **neutral Belgium**\n•  Rigid railway timetables made **mobilisation equal war**!',
    { w: 704, size: 22.5, stroke: HST9.good, tab: 'ARMS & PLANS FIXED', tabCol: '#15803D', boldFill: '#FFE45C' });

  /* Shots */
  d.shot(0, { set: 'room', cast: { mr_hall: { x: 195, y: 475, s: 0.94, mood: 'happy' } } })
    .shot(at('dreadpuz') - 0.05, { set: 'stage', cast: { lens9: { x: 195, y: 460, s: 0.95, mood: 'happy' } } })
    .shot(at('naval') - 0.05, { set: 'stage', cast: { ledger: { x: 195, y: 460, s: 0.95, mood: 'happy' } } })
    .shot(at('land') - 0.05, { set: 'stage', cast: { seal: { x: 195, y: 460, s: 0.95, mood: 'neutral' } } })
    .shot(at('schlieffen') - 0.05, { set: 'stage', cast: { ledger: { x: 195, y: 460, s: 0.95, mood: 'shock' } } })
    .shot(at('rigidity') - 0.05, { set: 'room', cast: { mr_hall: { x: 195, y: 475, s: 0.94, mood: 'neutral' } } })
    .shot(at('failed') - 0.05, { set: 'stage', cast: { lens9: { x: 195, y: 460, s: 0.95, mood: 'smug' } } })
    .shot(at('meerafix') - 0.05, { set: 'room', cast: { meera: { x: 195, y: 475, s: 0.94, mood: 'happy' } } });

  d.pop(defP, at('define') + 0.05, end('define') + 0.2, 775, 385);
  d.pop(drP, at('dreadpuz') + 0.05, end('dreadpuz') + 0.2, 775, 385);
  d.pop(navP, at('naval') + 0.05, end('naval') + 0.2, 775, 385);
  d.pop(landP, at('land') + 0.05, end('land') + 0.2, 775, 385);
  d.pop(schP, at('schlieffen') + 0.05, end('schlieffen') + 0.2, 775, 385);
  d.pop(rigP, at('rigidity') + 0.05, end('rigidity') + 0.2, 775, 385);
  d.pop(failP, at('failed') + 0.05, end('failed') + 0.2, 775, 385);
  d.pop(fixC, at('meerafix') + 0.05, Infinity, 775, 380);

  return t => {
    d.upd(t);
    defP.step(P(t, mid('define', 0.06), 0.2, linear) + P(t, mid('define', 0.28), 0.2, linear) + P(t, mid('define', 0.52), 0.2, linear) + P(t, mid('define', 0.72), 0.2, linear));
    shipD.upd(t);
    oldStrike.set(P(t, mid('dreadpuz', 0.35), 0.35, easeOut));
    // Naval bars
    const np = P(t, mid('naval', 0.42), 0.65, easeOut);
    const hU = 180 * np, hD = 106 * np;
    attr(navUK, 'y', 126 - hU); attr(navUK, 'height', hU);
    attr(navDE, 'y', 126 - hD); attr(navDE, 'height', hD);
    op(n29, P(t, mid('naval', 0.58), 0.25, pop));
    op(n17, P(t, mid('naval', 0.64), 0.25, pop));
    // Land meter
    rMeter.set(P(t, mid('land', 0.14), 0.7, easeOut));
    // Schlieffen sweeping curve
    swPath.setAttribute('stroke-dashoffset', (1 - P(t, mid('schlieffen', 0.32), 0.75, easeOut)).toFixed(4));
    railArr.set(P(t, mid('schlieffen', 0.68), 0.4, easeOut));
    rigP.step(P(t, mid('rigidity', 0.06), 0.2, linear) + P(t, mid('rigidity', 0.28), 0.2, linear) + P(t, mid('rigidity', 0.50), 0.2, linear) + P(t, mid('rigidity', 0.72), 0.2, linear));
    fBoxes.forEach((b, i) => op(b, P(t, mid('failed', 0.15 + i * 0.16), 0.22, pop)));
  };
});
