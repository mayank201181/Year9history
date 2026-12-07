/* Scene 0: Cold open (no card).
   Room H4 establishing shot with 4 Vietnam War Blunders alert ->
   Meera unveils her chaotic "1965 Vietnam War Corkboard" ->
   SHOWPIECE: Ledger strikes 38TH PARALLEL, stamps 17TH PARALLEL & expands the 20-year escalation bridge (1945->1965) ->
   Seal splits Viet Minh (1941-54) from Viet Cong / NLF (1960+) ->
   Lens runs a pulsing sonar sweep over USS Maddox (2 Aug vs disputed 4 Aug) & NO FORMAL WAR stamp ->
   Mr Hall sets the 5-part roadmap -> FOOTNOTE FILES Episode 2 title card with full cast. */
scene('cold', S => {
  const { at, end, mid } = S;
  const d = hst9Director(S);

  d.add('room', hst9Room(d.bg));
  d.add('title', hst9Title(d.bg, 'Episode 2: Dominoes on the 17th Parallel'), (t, g) => g.set(clamp((t - at('title')) / 1.3)));

  d.who('meera'); d.who('mr_hall'); d.who('ledger'); d.who('lens9'); d.who('seal');

  // 1. Establishing shot ('open')
  const cAlert = hst9Card(d.fg,
    '**ARCHIVE AUDIT — FOUR CLASSIC VIETNAM BLUNDERS:**\n1.  Saying America **suddenly invaded** Vietnam in **1965**   ✗\n2.  Calling Geneva a **permanent 38th parallel** split   ✗\n3.  Treating **Viet Minh** and **Viet Cong** as the same army   ✗\n4.  Calling **Gulf of Tonkin** two big battles & formal war   ✗',
    { w: 710, size: 22, stroke: HST9.bad, tab: 'ROOM H4 · ARCHIVE ALERT', tabCol: '#DC2626', boldFill: '#FFE45C' });
  const loc = chip(d.fg, 'Room H4 · Year 9 History Archive Studio · Singapore', { size: 21, fill: 'rgba(28,20,38,0.94)', stroke: HST9.gold, sw: 3, color: '#FFFFFF' });

  // 2. Meera's chaotic corkboard ('meera1')
  const meeraG = ep2Panel(d.fg, 696, 376, 'MEERA’S “1965 VIETNAM WAR” CORKBOARD', HST9.gold);
  E('rect', { x: -318, y: -112, width: 636, height: 268, rx: 14, fill: 'rgba(146,64,14,0.22)', stroke: '#B45309', 'stroke-width': 2.5 }, meeraG);
  ep2Box(meeraG, -298, -94, 286, 108, '“SUDDEN 1965 START!” ✗', 'Peaceful country until 1965?!', { fill: 'rgba(239,68,68,0.20)', stroke: HST9.bad, tCol: '#FCA5A5', sCol: '#FECACA', tSize: 17.5, sSize: 14 });
  ep2Box(meeraG, 12, -94, 286, 108, '“PERMANENT 38TH LINE” ✗', '38th parallel split Vietnam?!', { fill: 'rgba(239,68,68,0.20)', stroke: HST9.bad, tCol: '#FCA5A5', sCol: '#FECACA', tSize: 17.5, sSize: 14 });
  ep2Box(meeraG, -298, 30, 286, 108, '“VIET MINH = VIET CONG” ✗', 'Exact same army in every war?!', { fill: 'rgba(239,68,68,0.20)', stroke: HST9.bad, tCol: '#FCA5A5', sCol: '#FECACA', tSize: 17, sSize: 14 });
  ep2Box(meeraG, 12, 30, 286, 108, '“2 TONKIN BATTLES + WAR” ✗', 'Formal US declaration of war?!', { fill: 'rgba(239,68,68,0.20)', stroke: HST9.bad, tCol: '#FCA5A5', sCol: '#FECACA', tSize: 17, sSize: 14 });
  E('line', { x1: -12, y1: -40, x2: 12, y2: 84, stroke: '#EF4444', 'stroke-width': 3, 'stroke-dasharray': '6 5' }, meeraG);
  E('line', { x1: -12, y1: 84, x2: 12, y2: -40, stroke: '#EF4444', 'stroke-width': 3, 'stroke-dasharray': '6 5' }, meeraG);

  // 3. SHOWPIECE: Ledger confessional ('ledger1') — 38th vs 17th parallel + 20-year escalation bridge
  const ledG = ep2Panel(d.fg, 696, 376, 'LEDGER’S MAP & TIMELINE EMERGENCY!', HST9.bad);
  E('rect', { x: -314, y: -108, width: 294, height: 112, rx: 14, fill: 'rgba(239,68,68,0.16)', stroke: HST9.bad, 'stroke-width': 2.5 }, ledG);
  T(ledG, -167, -64, '38TH PARALLEL = KOREA', { size: 20, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  const strike38 = strike(ledG, -292, -71, -42, '#FF6B6B');
  T(ledG, -167, -26, 'NOT Vietnam’s border!', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FECACA', font: FB });

  E('rect', { x: 20, y: -108, width: 294, height: 112, rx: 14, fill: 'rgba(86,214,155,0.16)', stroke: HST9.good, 'stroke-width': 2.5 }, ledG);
  T(ledG, 167, -64, '17TH PARALLEL (1954)', { size: 20.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(ledG, 167, -26, 'TEMPORARY Geneva split!', { size: 15.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });

  E('rect', { x: -314, y: 24, width: 628, height: 132, rx: 14, fill: 'rgba(245,183,49,0.12)', stroke: HST9.gold, 'stroke-width': 2.5 }, ledG);
  ep2Box(ledG, -296, 48, 164, 84, '2 SEP 1945', 'Ho declares freedom', { fill: 'rgba(15,23,42,0.9)', stroke: HST9.sky, tCol: '#38BDF8', tSize: 17, sSize: 13.5 });
  const creepArr = arrow(ledG, -124, 90, 124, 90, { color: HST9.gold, width: 6, head: 15 });
  T(ledG, 0, 74, '20 YEARS OF CREEP!', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(ledG, 0, 124, 'Gradual Cold War build-up', { size: 14, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
  ep2Box(ledG, 132, 48, 164, 84, 'MAR 1965', 'US combat troops land', { fill: 'rgba(15,23,42,0.9)', stroke: HST9.bad, tCol: '#FCA5A5', tSize: 17, sSize: 13.5 });

  const parStamp = hst9Stamp(d.fg, '17TH PARALLEL!', '#22C55E');

  // 4. Seal confessional ('seal1') — Viet Minh vs Viet Cong split
  const sealG = ep2Panel(d.fg, 696, 376, 'SEAL’S MOVEMENT FACT-CHECK', HST9.violet);
  E('rect', { x: -316, y: -108, width: 294, height: 262, rx: 14, fill: 'rgba(245,183,49,0.12)', stroke: HST9.gold, 'stroke-width': 2.5 }, sealG);
  T(sealG, -169, -74, 'VIET MINH (1941–1954)', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  ep2Box(sealG, -294, -50, 250, 56, 'Founded by Ho Chi Minh', 'Nationalist + Communist league', { fill: 'rgba(15,23,42,0.9)', stroke: HST9.gold, tSize: 15.5, sSize: 13 });
  ep2Box(sealG, -294, 22, 250, 62, 'FOUGHT JAPAN & FRANCE', 'Won at Dien Bien Phu (1954)', { fill: 'rgba(86,214,155,0.14)', stroke: HST9.good, tCol: '#56D69B', sCol: '#FFFFFF', tSize: 15.5, sSize: 13 });
  T(sealG, -169, 122, 'Anti-colonial independence war', { size: 14.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  const neqBadge = chip(sealG, '≠', { size: 26, fill: '#B91C1C', stroke: '#FFFFFF', sw: 2.5, color: '#FFFFFF', w: 46, h: 46 });
  tr(neqBadge, 0, 20);

  E('rect', { x: 22, y: -108, width: 294, height: 262, rx: 14, fill: 'rgba(239,68,68,0.12)', stroke: HST9.bad, 'stroke-width': 2.5 }, sealG);
  T(sealG, 169, -74, 'VIET CONG / NLF (1960+)', { size: 18, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  ep2Box(sealG, 44, -50, 250, 56, 'Formed December 1960', 'National Liberation Front', { fill: 'rgba(15,23,42,0.9)', stroke: HST9.bad, tSize: 15.5, sSize: 13 });
  ep2Box(sealG, 44, 22, 250, 62, 'FOUGHT DIEM & THE US', 'Southern Communist guerrillas', { fill: 'rgba(239,68,68,0.18)', stroke: HST9.bad, tCol: '#FFE45C', sCol: '#FFFFFF', tSize: 15.5, sSize: 13 });
  T(sealG, 169, 122, 'Supplied via Ho Chi Minh Trail', { size: 14.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // 5. Lens confessional ('lens1') — Sonar scope + Tonkin Resolution fact-check
  const lensG = ep2Panel(d.fg, 696, 376, 'LENS: GULF OF TONKIN EVIDENCE AUDIT', HST9.sky);
  E('rect', { x: -316, y: -108, width: 256, height: 262, rx: 14, fill: 'rgba(34,197,94,0.08)', stroke: '#22C55E', 'stroke-width': 2.5 }, lensG);
  const sonar = ep2Radar(lensG, 72); tr(sonar, -188, -4);
  T(lensG, -188, 96, '4 AUG 1964 RADAR', { size: 15, weight: 800, anchor: 'middle', fill: '#86EFAC' });
  T(lensG, -188, 120, 'Storm waves & jumpy sonar!', { size: 13.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(lensG, -188, 140, '2nd attack almost never happened', { size: 12.5, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });

  ep2Box(lensG, -42, -108, 358, 76, '2 AUGUST 1964 · USS MADDOX', '1 bullet hole · ZERO US deaths!', { fill: 'rgba(56,189,248,0.14)', stroke: HST9.sky, tCol: '#38BDF8', sCol: '#FFFFFF', tSize: 17, sSize: 14.5 });
  ep2Box(lensG, -42, -18, 358, 78, '4 AUGUST 1964 · DISPUTED!', 'Later NSA records: likely NEVER occurred!', { fill: 'rgba(239,68,68,0.16)', stroke: HST9.bad, tCol: '#FCA5A5', sCol: '#FFFFFF', tSize: 17, sSize: 14 });
  ep2Box(lensG, -42, 74, 358, 80, '7 AUG · TONKIN RESOLUTION', 'NO formal declaration of war — LBJ’s “blank cheque”!', { fill: 'rgba(245,183,49,0.16)', stroke: HST9.gold, tCol: '#FFE45C', sCol: '#FFFFFF', tSize: 16.5, sSize: 13.5 });

  // 6. Mr Hall roadmap ('hall1')
  const cHall = hst9Card(d.fg,
    '**REBUILDING MEERA’S VIETNAM BOARD — ROOM H4 PLAN:**\n•  **Indochina (1945–54)**: Ho Chi Minh, **Dien Bien Phu** & **17th parallel**\n•  **Cold War Ideology**: **Containment**, **Domino Theory** & Singapore\n•  **South Vietnam**: **Diem**, **Viet Cong**, Ho Chi Minh Trail & **JFK**\n•  **1964–65 & Compare**: **Gulf of Tonkin** + **WWI vs Vietnam**!',
    { w: 676, size: 21, stroke: HST9.good, tab: 'ROOM H4 MISSION', tabCol: '#0F766E', boldFill: '#56D69B' });

  /* Shots */
  d.shot(0, { set: 'room', cam: [1, 1.03, 660, 320] })
    .shot(at('meera1') - 0.05, { set: 'room', cast: { meera: { x: 200, y: 455, s: 0.94, mood: 'smug' } } })
    .shot(at('ledger1') - 0.05, { conf: 'ledger', cast: { ledger: { x: 245, y: 425, s: 0.98, mood: 'shock' } } })
    .shot(at('seal1') - 0.05, { conf: 'seal', cast: { seal: { x: 245, y: 425, s: 0.98, mood: 'annoyed' } } })
    .shot(at('lens1') - 0.05, { conf: 'lens9', cast: { lens9: { x: 245, y: 425, s: 0.98, mood: 'deadpan' } } })
    .shot(at('hall1') - 0.05, { set: 'room', cast: { mr_hall: { x: 195, y: 465, s: 0.92, mood: 'happy' }, meera: { x: 1068, y: 475, s: 0.74, mood: 'neutral' } } })
    .shot(at('title') - 0.05, { set: 'title', cast: {
      meera: { x: 200, y: 615, s: 0.44, mood: 'happy' },
      mr_hall: { x: 400, y: 615, s: 0.44, mood: 'happy' },
      ledger: { x: 600, y: 610, s: 0.44, mood: 'happy' },
      lens9: { x: 800, y: 610, s: 0.44, mood: 'happy' },
      seal: { x: 1000, y: 610, s: 0.44, mood: 'happy' } } });

  d.lower('meera', at('meera1') + 0.08, 2.7);
  d.lower('ledger', at('ledger1') + 0.08, 2.7);
  d.lower('seal', at('seal1') + 0.08, 2.7);
  d.lower('lens9', at('lens1') + 0.08, 2.7);
  d.lower('mr_hall', at('hall1') + 0.08, 2.7);
  d.shake(at('ledger1') + 0.08, 7);

  d.pop(cAlert, at('open') + 0.08, end('open') + 0.15, 650, 290);
  d.pop(loc, at('open') + 0.15, end('open') + 0.18, 650, 515);
  d.pop(meeraG, at('meera1') + 0.08, end('meera1') + 0.15, 765, 352);
  d.pop(ledG, at('ledger1') + 0.06, end('ledger1') + 0.15, 770, 352);
  d.pop(sealG, at('seal1') + 0.06, end('seal1') + 0.15, 770, 352);
  d.pop(lensG, at('lens1') + 0.06, end('lens1') + 0.15, 770, 352);
  d.pop(cHall, at('hall1') + 0.08, end('hall1') + 0.15, 635, 345);

  const blackout = E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: '#000000' }, d.hud);
  return t => {
    d.upd(t);
    op(blackout, 1 - P(t, 0, 0.4, linear));
    strike38.set(P(t, mid('ledger1', 0.12), 0.3, easeOut));
    creepArr.set(P(t, mid('ledger1', 0.44), 0.55, easeOut));
    const stOn = t >= mid('ledger1', 0.56) && t < end('ledger1') + 0.15;
    op(parStamp, stOn ? 1 : 0);
    if (stOn) { tr(parStamp, 1045, 168, 0.34); parStamp.set(P(t, mid('ledger1', 0.56), 0.32, linear)); }
    tr(neqBadge, 0, 20, 1 + 0.08 * Math.sin(t * 5));
    sonar.upd(t);
  };
});
