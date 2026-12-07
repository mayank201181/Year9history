/* Scene 4: Gulf of Tonkin & 1965 escalation.
   1964 LBJ election pressure -> SHOWPIECE 2 Aug 1964 USS Maddox naval clash (zero US deaths) ->
   SHOWPIECE 4 Aug 1964 stormy sonar sweep & NSA verdict -> 7 Aug Gulf of Tonkin Resolution "blank cheque" (416-0, 88-2) ->
   1965 Pleiku -> Operation Rolling Thunder & 3,500 Da Nang Marines (500,000+ by 1968) ->
   SHOWPIECE Four-President Escalation Staircase (T-E-K-J) -> 1973 War Powers Resolution footnote -> Meera's lock-in. */
scene('tonkin', S => {
  const { at, end, mid } = S;
  const d = hst9Director(S);

  d.add('room', hst9Room(d.bg));
  d.add('stage', hst9StageBg(d.bg));
  d.who('meera'); d.who('mr_hall'); d.who('ledger'); d.who('lens9'); d.who('seal');

  /* 1. 1964 Context: LBJ's Dilemma ('lbj') */
  const lbjP = ep2Panel(d.fg, 710, 440, '1964: SAIGON INSTABILITY & LBJ’S DILEMMA', HST9.gold);
  ep2Box(lbjP, -314, -132, 302, 152, 'INSIDE SOUTH VIETNAM (1964)', 'Reeling from military coups\nafter Diem’s assassination!\nViet Cong controlled large\nparts of the countryside', { fill: 'rgba(239,68,68,0.16)', stroke: HST9.bad, tCol: '#FCA5A5', sCol: '#FFFFFF', tSize: 16, sSize: 13.5 });
  ep2Box(lbjP, 12, -132, 302, 152, 'PRESIDENT LYNDON B. JOHNSON', 'Faced November 1964 US election!\nFeared being blamed for\n“losing Vietnam” like Democrats\nwere blamed for “losing China” (1949)', { fill: 'rgba(56,189,248,0.16)', stroke: HST9.sky, tCol: '#38BDF8', sCol: '#FFFFFF', tSize: 15.5, sSize: 13 });
  ep2Box(lbjP, -314, 46, 628, 136, 'POLITICAL PRESSURE PRIMED WASHINGTON:', 'LBJ did not want to look weak on Communism during an election year —\nhe only needed a dramatic flashpoint to win full war powers from Congress!', { fill: 'rgba(245,183,49,0.14)', stroke: HST9.gold, tCol: '#FFE45C', sCol: '#FFFFFF', tSize: 17.5, sSize: 14.5 });

  /* 2. SHOWPIECE Part 1: 2 August 1964 — USS Maddox ('aug2') */
  const a2P = ep2Panel(d.fg, 710, 444, '2 AUGUST 1964: USS MADDOX IN GULF OF TONKIN', HST9.sky);
  // Ocean stage box
  E('rect', { x: -316, y: -136, width: 632, height: 196, rx: 14, fill: linGrad('#0C4A6E', '#082F49', true), stroke: HST9.sky, 'stroke-width': 2.5 }, a2P);
  const shipUS = ep2Ship(a2P, 'destroyer', 0.92); tr(shipUS, -144, -20);
  const shipNV = ep2Ship(a2P, 'patrol', 0.92); tr(shipNV, 178, -14);
  const shotLine = arrow(a2P, 118, -22, -32, -26, { color: '#FFE45C', width: 4, head: 11 });
  T(a2P, -144, -92, 'USS MADDOX (US Destroyer)', { size: 15, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(a2P, 178, -92, 'N. Vietnamese Torpedo Boats', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(a2P, 0, 42, 'USS Maddox was gathering intelligence off North Vietnam’s coast', { size: 14, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });

  ep2Box(a2P, -316, 80, 304, 108, 'ACTUAL DAMAGE ON 2 AUG', 'Just ONE bullet hole\nin USS Maddox!', { fill: 'rgba(245,183,49,0.16)', stroke: HST9.gold, tCol: '#FFE45C', sCol: '#FFFFFF', tSize: 17, sSize: 15 });
  ep2Box(a2P, 12, 80, 304, 108, 'AMERICAN CASUALTIES', 'ZERO US sailors killed\nor wounded!', { fill: 'rgba(86,214,155,0.18)', stroke: HST9.good, tCol: '#56D69B', sCol: '#FFFFFF', tSize: 17, sSize: 15 });

  /* 3. SHOWPIECE Part 2: 4 August 1964 — Disputed Second Attack ('aug4') */
  const a4P = ep2Panel(d.fg, 710, 444, '4 AUGUST 1964: THE DISPUTED SECOND ATTACK', HST9.bad);
  E('rect', { x: -316, y: -136, width: 254, height: 322, rx: 14, fill: 'rgba(5,46,22,0.75)', stroke: '#22C55E', 'stroke-width': 2.5 }, a4P);
  const sonar4 = ep2Radar(a4P, 78); tr(sonar4, -189, -12);
  T(a4P, -189, 102, 'STORMY NIGHT SONAR', { size: 15, weight: 800, anchor: 'middle', fill: '#86EFAC' });
  T(a4P, -189, 128, 'USS Maddox & Turner Joy', { size: 13.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(a4P, -189, 152, 'Storm waves & jumpy radar!', { size: 13.5, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

  ep2Box(a4P, -44, -136, 360, 96, '1. NIGHT REPORT (4 AUG)', 'Radar operators reported a\nsecond torpedo attack in heavy storm!', { fill: 'rgba(245,183,49,0.14)', stroke: HST9.gold, tCol: '#FFE45C', sCol: '#FFFFFF', tSize: 16.5, sSize: 14 });
  ep2Box(a4P, -44, -24, 360, 96, '2. IMMEDIATE DOUBTS', 'Even the ship’s captain soon\nradioed doubts about any attack!', { fill: 'rgba(56,189,248,0.14)', stroke: HST9.sky, tCol: '#38BDF8', sCol: '#FFFFFF', tSize: 16.5, sSize: 14 });
  const nsaBox = ep2Box(a4P, -44, 88, 360, 98, '3. DECLASSIFIED NSA RECORDS', 'Confirmed the 2nd attack ALMOST\nCERTAINLY NEVER OCCURRED!', { fill: 'rgba(239,68,68,0.22)', stroke: HST9.bad, tCol: '#FCA5A5', sCol: '#FFFFFF', tSize: 16.5, sSize: 14 });

  /* 4. 7 August 1964: Gulf of Tonkin Resolution ('resolution') */
  const resP = ep2Panel(d.fg, 710, 444, '7 AUGUST 1964: GULF OF TONKIN RESOLUTION', HST9.gold);
  // Official blank cheque parchment
  const chq = G(resP);
  E('rect', { x: -312, y: -130, width: 624, height: 178, rx: 14, fill: '#FEF3C7', stroke: '#B45309', 'stroke-width': 3.5 }, chq);
  E('rect', { x: -312, y: -130, width: 624, height: 36, rx: 12, fill: '#92400E' }, chq);
  T(chq, 0, -106, 'UNITED STATES CONGRESS · 7 AUGUST 1964 (LEGAL “BLANK CHEQUE”)', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FEF3C7' });
  T(chq, -284, -60, 'VOTE:  HOUSE 416–0 · SENATE 88–2', { size: 16.5, weight: 800, fill: '#1E293B' });
  T(chq, -284, -20, 'POWER:  “ALL NECESSARY MEASURES”', { size: 18, weight: 800, fill: '#B91C1C' });
  T(chq, -284, 18, 'To repel attacks & prevent further aggression in Southeast Asia', { size: 14.5, weight: 700, fill: '#475569', font: FB });

  const noWarStamp = hst9Stamp(resP, 'NO FORMAL WAR!', '#EF4444'); tr(noWarStamp, 212, -52, 0.31);

  ep2Box(resP, -312, 74, 624, 112, 'CRITICAL EXAM FACT: NOT A FORMAL DECLARATION OF WAR!', 'Congress never formally declared war on Vietnam — the Resolution gave\nPresident Johnson a virtual “blank cheque” to escalate militarily at will!', { fill: 'rgba(239,68,68,0.18)', stroke: HST9.bad, tCol: '#FFE45C', sCol: '#FFFFFF', tSize: 17, sSize: 14.5 });

  /* 5. 1965 Full Military Escalation ('esc1965') */
  const e65P = ep2Panel(d.fg, 710, 444, '1965: FULL AMERICAN MILITARY ESCALATION', HST9.bad);
  const st1 = ep2Box(e65P, -316, -134, 198, 168, 'FEB 1965\nPLEIKU', 'Viet Cong guerrillas\nattacked the US\nairbase at Pleiku!', { fill: 'rgba(245,183,49,0.16)', stroke: HST9.gold, tCol: '#FFE45C', sCol: '#FFFFFF', tSize: 16.5, sSize: 13.5 });
  const ea1 = arrow(e65P, -114, -50, -96, -50, { color: HST9.gold, width: 4.5, head: 10 });
  const st2 = ep2Box(e65P, -93, -134, 198, 168, 'MAR 1965\nROLLING THUNDER', 'LBJ launched\nsustained aerial\nbombing of\nNorth Vietnam!', { fill: 'rgba(239,68,68,0.18)', stroke: HST9.bad, tCol: '#FCA5A5', sCol: '#FFFFFF', tSize: 15.5, sSize: 13.5 });
  const ea2 = arrow(e65P, 109, -50, 127, -50, { color: HST9.gold, width: 4.5, head: 10 });
  const st3 = ep2Box(e65P, 130, -134, 186, 168, '8 MAR 1965\nDA NANG', '3,500 US Marines\nlanded — first\nUS ground\ncombat troops!', { fill: 'rgba(56,189,248,0.18)', stroke: HST9.sky, tCol: '#38BDF8', sCol: '#FFFFFF', tSize: 16, sSize: 13.5 });

  // Troop surge banner + heli
  E('rect', { x: -316, y: 58, width: 632, height: 128, rx: 14, fill: 'rgba(239,68,68,0.20)', stroke: HST9.bad, 'stroke-width': 2.5 }, e65P);
  const heli65 = ep2Heli(e65P, 0.85); tr(heli65, -214, 122);
  T(e65P, 62, 102, 'BY 1968: OVER 500,000 US TROOPS!', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(e65P, 62, 134, 'From advisory aid to full-scale American war in Vietnam', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(e65P, 62, 160, 'Operation Rolling Thunder + Da Nang Marines = March 1965 turning point', { size: 13.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  /* 6. SHOWPIECE: Four-President Escalation Staircase (T-E-K-J) ('tekj') */
  const tkP = ep2Panel(d.fg, 710, 444, 'FOUR-PRESIDENT STAIRCASE: T – E – K – J', HST9.gold);
  const pres = [
    { ch: 'T', name: 'TRUMAN', yrs: '1947–53', txt: 'Containment &\nFrench war aid', x: -314, y: 52, h: 132, col: HST9.sky },
    { ch: 'E', name: 'EISENHOWER', yrs: '1953–61', txt: 'Domino Theory,\n80% bill, ~900 adv.', x: -156, y: -4, h: 188, col: HST9.good },
    { ch: 'K', name: 'KENNEDY', yrs: '1961–63', txt: '16,000+ advisers &\nStrategic Hamlets', x: 2, y: -62, h: 246, col: HST9.gold },
    { ch: 'J', name: 'JOHNSON', yrs: '1963–69', txt: 'Gulf of Tonkin ’64,\nRolling Thunder &\nMarines (1965)!', x: 160, y: -124, h: 308, col: HST9.bad },
  ];
  const stairs = pres.map(p => {
    const g = G(tkP);
    E('rect', { x: p.x, y: p.y, width: 150, height: p.h, rx: 12, fill: 'rgba(30,41,59,0.94)', stroke: p.col, 'stroke-width': 3 }, g);
    E('rect', { x: p.x + 8, y: p.y + 8, width: 34, height: 34, rx: 8, fill: p.col }, g);
    T(g, p.x + 25, p.y + 33, p.ch, { size: 22, weight: 800, anchor: 'middle', fill: '#0F172A' });
    T(g, p.x + 92, p.y + 28, p.yrs, { size: 13.5, weight: 800, anchor: 'middle', fill: '#CBD5E1' });
    T(g, p.x + 75, p.y + 64, p.name, { size: 15.5, weight: 800, anchor: 'middle', fill: p.col });
    p.txt.split('\n').forEach((ln, k) => {
      T(g, p.x + 75, p.y + 90 + k * 19, ln, { size: 13, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
    });
    return g;
  });

  /* 7. 1973 War Powers Resolution & Intelligence Legacy ('warpowers') */
  const wpP = ep2Panel(d.fg, 710, 434, 'ARCHIVE FOOTNOTE: WAR POWERS & INTELLIGENCE', HST9.violet);
  ep2Box(wpP, -314, -124, 628, 134, 'WAR POWERS RESOLUTION (1973)', 'Because the 1964 Gulf of Tonkin Resolution let LBJ wage massive war\nwithout a formal congressional declaration, Congress later passed the\n1973 War Powers Resolution to restrict presidential warmaking!', { fill: 'rgba(167,139,250,0.16)', stroke: HST9.violet, tCol: '#FFE45C', sCol: '#FFFFFF', tSize: 18, sSize: 14.5 });
  ep2Box(wpP, -314, 34, 628, 134, 'INTELLIGENCE FAILURES & FLASHPOINTS', 'The disputed 4 August 1964 radar readings in the Gulf of Tonkin\nare still studied today as a stark warning against rushing into war\non unverified intelligence reports!', { fill: 'rgba(56,189,248,0.14)', stroke: HST9.sky, tCol: '#38BDF8', sCol: '#FFFFFF', tSize: 18, sSize: 14.5 });

  /* 8. Meera's Lock-in ('meerafix') */
  const fixC = hst9Card(d.fg,
    '**MEERA’S TONKIN & 1965 CHECKLIST — FIXED!**\n•  **2 Aug 1964**: USS Maddox hit (**1 bullet hole, 0 US deaths**); **4 Aug disputed**\n•  **7 Aug 1964**: **Gulf of Tonkin Resolution** = LBJ’s **blank cheque** (NO formal war!)\n•  **March 1965**: **Operation Rolling Thunder** + **3,500 Marines at Da Nang**!',
    { w: 704, size: 21, stroke: HST9.good, tab: 'TONKIN LOCKED IN', tabCol: '#15803D', boldFill: '#FFE45C' });

  /* Shots */
  d.shot(0, { set: 'room', cast: { mr_hall: { x: 195, y: 475, s: 0.94, mood: 'neutral' } } })
    .shot(at('aug2') - 0.05, { set: 'stage', cast: { ledger: { x: 195, y: 460, s: 0.95, mood: 'shock' } } })
    .shot(at('aug4') - 0.05, { set: 'stage', cast: { lens9: { x: 195, y: 460, s: 0.95, mood: 'annoyed' } } })
    .shot(at('resolution') - 0.05, { set: 'stage', cast: { seal: { x: 195, y: 460, s: 0.95, mood: 'shock' } } })
    .shot(at('esc1965') - 0.05, { set: 'stage', cast: { ledger: { x: 195, y: 460, s: 0.95, mood: 'shock' } } })
    .shot(at('tekj') - 0.05, { set: 'stage', cast: { seal: { x: 195, y: 460, s: 0.95, mood: 'happy' } } })
    .shot(at('warpowers') - 0.05, { set: 'stage', cast: { lens9: { x: 195, y: 460, s: 0.95, mood: 'happy' } } })
    .shot(at('meerafix') - 0.05, { set: 'room', cast: { meera: { x: 195, y: 475, s: 0.94, mood: 'happy' } } });

  d.pop(lbjP, at('lbj') + 0.05, end('lbj') + 0.2, 775, 385);
  d.pop(a2P, at('aug2') + 0.05, end('aug2') + 0.2, 775, 385);
  d.pop(a4P, at('aug4') + 0.05, end('aug4') + 0.2, 775, 385);
  d.pop(resP, at('resolution') + 0.05, end('resolution') + 0.2, 775, 385);
  d.pop(e65P, at('esc1965') + 0.05, end('esc1965') + 0.2, 775, 385);
  d.pop(tkP, at('tekj') + 0.05, end('tekj') + 0.2, 775, 385);
  d.pop(wpP, at('warpowers') + 0.05, end('warpowers') + 0.2, 775, 385);
  d.pop(fixC, at('meerafix') + 0.05, Infinity, 775, 380);

  return t => {
    d.upd(t);
    shipUS.upd(t); shipNV.upd(t);
    shotLine.set(P(t, mid('aug2', 0.25), 0.45, easeOut));
    sonar4.upd(t);
    op(nsaBox, P(t, mid('aug4', 0.56), 0.28, pop));
    tr(chq, 0, Math.sin(t * 2.4) * 2);
    noWarStamp.set(P(t, mid('resolution', 0.65), 0.32, linear));
    op(st1, P(t, mid('esc1965', 0.08), 0.22, pop));
    ea1.set(P(t, mid('esc1965', 0.24), 0.25, easeOut));
    op(st2, P(t, mid('esc1965', 0.32), 0.22, pop));
    ea2.set(P(t, mid('esc1965', 0.50), 0.25, easeOut));
    op(st3, P(t, mid('esc1965', 0.58), 0.22, pop));
    heli65.upd(t);
    stairs.forEach((st, i) => op(st, P(t, mid('tekj', 0.08 + i * 0.18), 0.26, pop)));
  };
});
