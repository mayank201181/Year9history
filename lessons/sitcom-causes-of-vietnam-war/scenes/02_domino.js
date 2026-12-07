/* Scene 2: Containment & the Domino Theory.
   13,000 km geography discovery -> Cold War Capitalism vs Communism & Truman Doctrine (1947) ->
   Two Asian Earthquakes (1949 Mao China & 1950-53 Korean War) -> 80% US funding of France's war ->
   SHOWPIECE: Eisenhower's 7 April 1954 Domino Theory with 5 animated toppling dominoes (Vietnam to Malaya & Singapore) ->
   Singapore & Malayan Emergency (1948-60) + SEATO + $1.6B -> 1975 Reality Check + ASEAN 1995 -> Meera's lock-in. */
scene('domino', S => {
  const { at, end, mid } = S;
  const d = hst9Director(S);

  d.add('room', hst9Room(d.bg));
  d.add('stage', hst9StageBg(d.bg));
  d.who('meera'); d.who('mr_hall'); d.who('ledger'); d.who('lens9'); d.who('seal');

  /* 1. Discovery Puzzle: 13,000 km away ('puzzle') */
  const puzP = ep2Panel(d.fg, 710, 440, 'DISCOVERY: WHY FIGHT 13,000 KM AWAY?', HST9.gold);
  ep2Box(puzP, -314, -124, 186, 108, 'WASHINGTON, D.C.', 'Superpower capital\nNo vital factories\nor oil in Vietnam', { fill: 'rgba(56,189,248,0.16)', stroke: HST9.sky, tCol: '#38BDF8', sCol: '#FFFFFF', tSize: 16.5, sSize: 13 });
  const distArr = arrow(puzP, -122, -70, 122, -70, { color: HST9.gold, width: 5, head: 13 });
  T(puzP, 0, -90, '13,000+ KILOMETRES', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(puzP, 0, -42, '4 US Presidents · Billions', { size: 13.5, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });
  T(puzP, 0, -22, '& 500,000+ US troops!', { size: 13.5, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });
  ep2Box(puzP, 128, -124, 186, 108, 'SOUTH VIETNAM', 'Small agricultural\nnation in\nSoutheast Asia', { fill: 'rgba(245,183,49,0.16)', stroke: HST9.gold, tCol: '#FFE45C', sCol: '#FFFFFF', tSize: 16.5, sSize: 13 });
  const puzAns = ep2Box(puzP, -314, 16, 628, 168, 'ANSWER: COLD WAR IDEOLOGY & CREDIBILITY!', 'In the Cold War, territory mattered primarily as a symbol of IDEOLOGY!\nTruman, Eisenhower, Kennedy & Johnson feared losing Saigon would\ntrigger a Communist chain reaction down to Malaya & Singapore!', { fill: 'rgba(167,139,250,0.16)', stroke: HST9.violet, tCol: '#FFE45C', sCol: '#FFFFFF', tSize: 18, sSize: 14.5 });

  /* 2. Cold War Clash & Truman Doctrine 1947 ('truman') */
  const truP = ep2Panel(d.fg, 710, 440, 'COLD WAR IDEOLOGY & CONTAINMENT (1947)', HST9.sky);
  ep2Box(truP, -316, -134, 290, 148, 'UNITED STATES', 'Capitalist Democracy\n• Private enterprise\n• Multi-party elections', { fill: 'rgba(56,189,248,0.16)', stroke: HST9.sky, tCol: '#38BDF8', sCol: '#FFFFFF', tSize: 18, sSize: 14.5 });
  T(truP, 0, -54, 'VS', { size: 22, weight: 800, anchor: 'middle', fill: HST9.gold });
  ep2Box(truP, 26, -134, 290, 148, 'SOVIET UNION (USSR)', 'Communism\n• One-party state control\n• Planned economy', { fill: 'rgba(239,68,68,0.16)', stroke: HST9.bad, tCol: '#FCA5A5', sCol: '#FFFFFF', tSize: 18, sSize: 14.5 });
  const conBox = ep2Box(truP, -316, 38, 632, 148, 'TRUMAN DOCTRINE (1947) → POLICY OF CONTAINMENT', 'President Harry S. Truman pledged US economic & military aid to\nany country resisting Communist takeover —\nSTOP COMMUNISM FROM SPREADING ANYWHERE NEW!', { fill: 'rgba(86,214,155,0.16)', stroke: HST9.good, tCol: '#56D69B', sCol: '#FFFFFF', tSize: 17.5, sSize: 14.5 });

  /* 3. Two Asian Earthquakes (1949 China & 1950-53 Korea) ('shocks') */
  const shkP = ep2Panel(d.fg, 710, 440, 'TWO ASIAN COLD WAR EARTHQUAKES (1949–1953)', HST9.bad);
  const s1 = ep2Box(shkP, -316, -134, 302, 224, 'SHOCK 1 · 1949 CHINA', 'Mao Zedong’s Communists\nwon the Chinese Civil War!\n\nWorld’s most populous nation\nturned Communist →\nUS panic: “Who lost China?”', { fill: 'rgba(239,68,68,0.18)', stroke: HST9.bad, tCol: '#FFE45C', sCol: '#FFFFFF', tSize: 18, sSize: 14 });
  const s2 = ep2Box(shkP, 14, -134, 302, 224, 'SHOCK 2 · 1950–53 KOREA', 'Communist North Korea\ninvaded South Korea!\n\nPulled US & UN forces into\nthe bloody Korean War\n(ended at 38th parallel!)', { fill: 'rgba(245,183,49,0.16)', stroke: HST9.gold, tCol: '#FFE45C', sCol: '#FFFFFF', tSize: 18, sSize: 14 });
  ep2Box(shkP, -316, 108, 632, 78, 'IMPACT ON WASHINGTON:', 'Asia instantly became a front-line Cold War battleground!', { fill: 'rgba(15,23,42,0.9)', stroke: HST9.sky, tCol: '#38BDF8', sCol: '#FFFFFF', tSize: 17, sSize: 15 });

  /* 4. Worked Example: US Funding 80% of France's War ('funding') */
  const fndP = ep2Panel(d.fg, 710, 440, 'WORKED EXAMPLE: WHY THE US FUNDED FRANCE (1954)', HST9.gold);
  ep2Box(fndP, -316, -134, 632, 86, 'PRE-1945 ANTI-COLONIALISM → REVERSED BY COLD WAR!', 'China (1949) & USSR began supplying Ho Chi Minh → Washington saw Ho as a Communist agent', { fill: 'rgba(239,68,68,0.14)', stroke: HST9.bad, tCol: '#FCA5A5', sCol: '#FFFFFF', tSize: 16.5, sSize: 13.5 });
  // Animated 80% cost share meter
  E('rect', { x: -316, y: -24, width: 632, height: 112, rx: 14, fill: 'rgba(15,23,42,0.92)', stroke: HST9.gold, 'stroke-width': 2.5 }, fndP);
  T(fndP, 0, 8, 'WHO PAID FRANCE’S INDOCHINA WAR BILL BY 1954?', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: -286, y: 26, width: 572, height: 38, rx: 10, fill: '#334155', stroke: '#94A3B8', 'stroke-width': 2 }, fndP);
  const bar80 = E('rect', { x: -286, y: 26, width: 0, height: 38, rx: 10, fill: '#38BDF8' }, fndP);
  const lbl80 = T(fndP, -60, 52, 'UNITED STATES: ~80%!', { size: 18, weight: 800, anchor: 'middle', fill: '#0F172A' });
  T(fndP, 228, 51, 'France ~20%', { size: 13.5, weight: 800, anchor: 'middle', fill: '#E2E8F0' });
  ep2Box(fndP, -316, 108, 632, 78, 'TRUMAN & EISENHOWER PAID ~80% TO STOP COMMUNISM!', 'Cold War Containment outweighed America’s traditional anti-colonialism!', { fill: 'rgba(86,214,155,0.14)', stroke: HST9.good, tCol: '#56D69B', sCol: '#FFFFFF', tSize: 17, sSize: 14.5 });

  /* 5. SHOWPIECE: Eisenhower's Domino Theory (7 April 1954) ('dominoes') */
  const domP = ep2Panel(d.fg, 710, 444, 'EISENHOWER’S DOMINO THEORY (7 APRIL 1954)', HST9.bad);
  E('rect', { x: -318, y: -138, width: 636, height: 86, rx: 12, fill: 'rgba(245,183,49,0.14)', stroke: HST9.gold, 'stroke-width': 2.2 }, domP);
  T(domP, 0, -106, '“You have a row of dominoes set up, you knock over the first one,', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(domP, 0, -80, 'and what will happen to the last one is the certainty that it will go over very quickly.”', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(domP, 0, -60, '— US President Dwight D. Eisenhower (7 April 1954)', { size: 13, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // Ground line for 5 falling dominoes
  E('line', { x1: -312, y1: 156, x2: 312, y2: 156, stroke: '#94A3B8', 'stroke-width': 3.5, 'stroke-linecap': 'round' }, domP);
  const domSpecs = [
    { x: -242, lbl: 'VIETNAM', sub: '1st Domino', fill: '#991B1B', stroke: '#FCA5A5', tCol: '#FFFFFF', sCol: '#FEF3C7' },
    { x: -124, lbl: 'LAOS', sub: 'Next door', fill: '#1E293B', stroke: HST9.bad, tCol: '#FFFFFF', sCol: '#FCA5A5' },
    { x: -6,   lbl: 'CAMBODIA', sub: 'Indochina', fill: '#1E293B', stroke: HST9.bad, tCol: '#FFFFFF', sCol: '#FCA5A5', tSize: 13.5 },
    { x: 112,  lbl: 'THAILAND', sub: '& Burma', fill: '#1E293B', stroke: HST9.gold, tCol: '#FFE45C', sCol: '#CBD5E1', tSize: 13.5 },
    { x: 234,  lbl: 'MALAYA &\nSINGAPORE', sub: '1948–60!', fill: '#1E3A8A', stroke: HST9.sky, tCol: '#FFE45C', sCol: '#7DD3FC', tSize: 13, w: 108 },
  ];
  const doms = domSpecs.map(sp => {
    const dm = ep2Domino(domP, sp.lbl, sp.sub, { w: sp.w || 96, h: 170, fill: sp.fill, stroke: sp.stroke, tCol: sp.tCol, sCol: sp.sCol, tSize: sp.tSize || 15 });
    tr(dm, sp.x, 154);
    return dm;
  });
  T(domP, 0, 186, 'US feared losing Vietnam would topple Southeast Asia (even threatening Japan & Australia!)', { size: 13.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  /* 6. Singapore, Malayan Emergency & SEATO ('singapore') */
  const sgP = ep2Panel(d.fg, 710, 440, 'SINGAPORE, MALAYAN EMERGENCY & SEATO', HST9.sky);
  ep2Box(sgP, -316, -134, 304, 158, 'MALAYAN EMERGENCY (1948–60)', 'British & Commonwealth forces\nfighting Communist guerrillas\njust north of the Johor Causeway!\nVital rubber, tin & Straits of Malacca', { fill: 'rgba(239,68,68,0.16)', stroke: HST9.bad, tCol: '#FCA5A5', sCol: '#FFFFFF', tSize: 16, sSize: 13.5 });
  ep2Box(sgP, 12, -134, 304, 158, 'SEATO (SEP 1954) & US AID', 'Southeast Asia Treaty Organization\nformed right after Geneva!\nUS poured over $1.6 BILLION\ninto anti-Communist South Vietnam', { fill: 'rgba(56,189,248,0.16)', stroke: HST9.sky, tCol: '#38BDF8', sCol: '#FFFFFF', tSize: 16.5, sSize: 13.5 });
  ep2Box(sgP, -316, 46, 632, 138, 'SINGAPORE HISTORICAL PERSPECTIVE:', 'Left-wing strikes & political battles rocked Singapore in the 1950s.\nSingapore’s Lee Kuan Yew later argued US involvement in Vietnam\nbought non-Communist Southeast Asia vital time to stabilise!', { fill: 'rgba(245,183,49,0.14)', stroke: HST9.gold, tCol: '#FFE45C', sCol: '#FFFFFF', tSize: 17.5, sSize: 14.5 });

  /* 7. 1975 Reality Check & ASEAN 1995 ('reality') */
  const realP = hst9Compare(d.fg,
    { title: 'WHAT FELL IN 1975', col: HST9.bad,
      body: '• Saigon fell to Communism (**1975**)\n• Neighbouring **Laos** and **Cambodia** did become Communist' },
    { title: 'WHAT DID NOT FALL!', col: HST9.good,
      body: '• **Thailand**, **Malaysia** & **Singapore** stayed non-Communist!\n• Vietnam joined **ASEAN (1995)** — Domino Theory underestimated local nationalism!' },
    { w: 716 });

  /* 8. Meera's Lock-in ('meerafix') */
  const fixC = hst9Card(d.fg,
    '**MEERA’S COLD WAR CHECKLIST — FIXED!**\n•  **Containment (Truman Doctrine, 1947)**: stop Communism spreading\n•  **Asian Shocks**: **1949 China** + **1950–53 Korean War** → US paid **80%** of France’s bill\n•  **Eisenhower’s Domino Theory (April 1954)**: Vietnam → Laos → Cambodia → Thailand → **Malaya & Singapore**!',
    { w: 704, size: 21, stroke: HST9.good, tab: 'DOMINO THEORY LOCKED', tabCol: '#15803D', boldFill: '#FFE45C' });

  /* Shots */
  d.shot(0, { set: 'room', cast: { mr_hall: { x: 195, y: 475, s: 0.94, mood: 'happy' } } })
    .shot(at('truman') - 0.05, { set: 'stage', cast: { seal: { x: 195, y: 460, s: 0.95, mood: 'neutral' } } })
    .shot(at('shocks') - 0.05, { set: 'stage', cast: { ledger: { x: 195, y: 460, s: 0.95, mood: 'shock' } } })
    .shot(at('funding') - 0.05, { set: 'stage', cast: { lens9: { x: 195, y: 460, s: 0.95, mood: 'happy' } } })
    .shot(at('dominoes') - 0.05, { set: 'stage', cast: { seal: { x: 195, y: 460, s: 0.95, mood: 'shock' } } })
    .shot(at('singapore') - 0.05, { set: 'room', cast: { mr_hall: { x: 195, y: 475, s: 0.94, mood: 'happy' } } })
    .shot(at('reality') - 0.05, { set: 'stage', cast: { lens9: { x: 195, y: 460, s: 0.95, mood: 'smug' } } })
    .shot(at('meerafix') - 0.05, { set: 'room', cast: { meera: { x: 195, y: 475, s: 0.94, mood: 'happy' } } });

  d.pop(puzP, at('puzzle') + 0.05, end('puzzle') + 0.2, 775, 385);
  d.pop(truP, at('truman') + 0.05, end('truman') + 0.2, 775, 385);
  d.pop(shkP, at('shocks') + 0.05, end('shocks') + 0.2, 775, 385);
  d.pop(fndP, at('funding') + 0.05, end('funding') + 0.2, 775, 385);
  d.pop(domP, at('dominoes') + 0.05, end('dominoes') + 0.2, 775, 385);
  d.pop(sgP, at('singapore') + 0.05, end('singapore') + 0.2, 775, 385);
  d.pop(realP, at('reality') + 0.05, end('reality') + 0.2, 775, 385);
  d.pop(fixC, at('meerafix') + 0.05, Infinity, 775, 380);

  return t => {
    d.upd(t);
    distArr.set(P(t, mid('puzzle', 0.14), 0.45, easeOut));
    op(puzAns, P(t, mid('puzzle', 0.56), 0.3, pop));
    op(conBox, P(t, mid('truman', 0.45), 0.28, pop));
    op(s1, P(t, mid('shocks', 0.12), 0.25, pop));
    op(s2, P(t, mid('shocks', 0.48), 0.25, pop));
    const fp = P(t, mid('funding', 0.32), 0.65, easeOut);
    attr(bar80, 'width', 458 * fp);
    op(lbl80, P(t, mid('funding', 0.50), 0.25, pop));
    // Staggered falling domino wave!
    const angles = [17, 14, 11, 8, 5];
    doms.forEach((dm, i) => {
      const p = P(t, mid('dominoes', 0.18 + i * 0.13), 0.38, easeOut);
      dm.fall(angles[i] * p);
    });
  };
});
