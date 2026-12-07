/* Scene 6: Save yourself some marks.
   3 memory hooks (T-E-K-J, E-C-S-B, I-T-F-S) +
   6 classic Year 9 Causes of the Vietnam War exam traps straight from guide.ts. */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = hst9Director(S);

  d.add('stage', hst9StageBg(d.bg));
  d.add('room', hst9Room(d.bg));
  d.who('meera'); d.who('mr_hall'); d.who('ledger'); d.who('lens9'); d.who('seal');

  // Intro banner
  const cIntro = hst9Card(d.fg,
    '**SAVE YOURSELF SOME MARKS!**\n•  **3** Room H4 memory hooks for presidents, Diem & comparisons\n•  **6** classic Year 9 Causes of the Vietnam War exam traps to dodge',
    { w: 705, size: 25, stroke: HST9.gold, tab: 'EXAM RECAP', tabCol: '#B45309', boldFill: '#FFE45C' });

  // 3 Memory Hooks panel
  const hooksG = ep2Panel(d.fg, 710, 444, 'THREE MEMORY HOOKS FROM ROOM H4', HST9.gold);
  const hkRows = [
    { y: -92, col: HST9.gold, tag: 'T – E – K – J   (FOUR ESCALATING US PRESIDENTS)', txt: 'Truman (Containment) · Eisenhower (Domino, 80%, 900) · Kennedy (16k) · Johnson (Tonkin, 1965)' },
    { y: 18, col: HST9.sky, tag: 'E – C – S – B   (WHY DIEM FAILED IN SOUTH VIETNAM)', txt: 'Elections cancelled (1956) · Corruption · Strategic Hamlets (1962) · Buddhist Crisis (1963)' },
    { y: 128, col: HST9.good, tag: 'I – T – F – S   (COMPARING WWI VS VIETNAM)', txt: 'Ideology · Territory · Flashpoint · Speed of Escalation (37 days vs 20 years)!' },
  ];
  const hkGs = hkRows.map(h => {
    const g = G(hooksG);
    E('rect', { x: -324, y: h.y - 42, width: 648, height: 88, rx: 14, fill: 'rgba(30,41,59,0.92)', stroke: h.col, 'stroke-width': 2.8 }, g);
    T(g, 0, h.y - 8, h.tag, { size: 18.5, weight: 800, anchor: 'middle', fill: h.col });
    T(g, 0, h.y + 24, h.txt, { size: 13.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
    return g;
  });

  // 6 Exam Traps
  const traps = [
    { id: 't1', who: 'ledger', mood: 'shock',
      text: '**TRAP 1 · 17TH PARALLEL (NOT 38TH!) & TEMPORARY SPLIT**\n✗  Calling Geneva a permanent split along the 38th parallel\n✓  **Geneva Accords (July 1954)**: **temporarily** divided Vietnam at the **17th parallel**\n✓  **38th parallel** divided Korea! Free reunification elections promised for **July 1956**!' },
    { id: 't2', who: 'seal', mood: 'annoyed',
      text: '**TRAP 2 · VIET MINH VS VIET CONG (NLF)**\n✗  Treating the Viet Minh and Viet Cong as the exact same army\n✓  **Viet Minh (1941–54)**: Ho Chi Minh’s league fighting Japan & France (**Dien Bien Phu**)\n✓  **Viet Cong / NLF (Dec 1960+)**: southern Communist guerrillas fighting Diem & the US!' },
    { id: 't3', who: 'ledger', mood: 'annoyed',
      text: '**TRAP 3 · SUDDEN 1965 START & PRESIDENT ORDER**\n✗  Writing that Vietnam suddenly began when US Marines landed in 1965\n✓  Trace **20 years of creeping escalation (1945–65)** across **T–E–K–J**:\n✓  **Truman → Eisenhower (80% bill, ~900) → Kennedy (16,000) → Johnson (Tonkin, 1965)**!' },
    { id: 't4', who: 'lens9', mood: 'shock',
      text: '**TRAP 4 · GULF OF TONKIN & FORMAL WAR MYTH**\n✗  Writing Congress declared formal war after two undisputed massive battles\n✓  **2 Aug 1964**: USS Maddox hit (**0 US deaths**); **4 Aug** almost certainly never happened\n✓  **7 Aug Gulf of Tonkin Resolution** = LBJ’s **blank cheque** (NO formal war declaration!)' },
    { id: 't5', who: 'mr_hall', mood: 'annoyed',
      text: '**TRAP 5 · IGNORING LOCAL CAUSES OR SINGAPORE LINKS**\n✗  Blaming Cold War ideology alone, or calling Ho Chi Minh a mere puppet\n✓  Link **Domino Theory** & the **Malayan Emergency (1948–60)** / **Singapore**\n✓  With **Diem’s E–C–S–B failures** & Ho Chi Minh’s dual nationalist-Communist appeal!' },
    { id: 't6', who: 'meera', mood: 'happy',
      text: '**TRAP 6 · HALF-AND-HALF ESSAYS & 1975 DOMINO MYTH**\n✗  Writing half WWI then half Vietnam, or saying every Asian domino fell in 1975\n✓  Compare side by side by **theme (I–T–F–S)**: **37 days** vs **20 years**\n✓  In **1975**, Laos & Cambodia fell — yet **Thailand, Malaysia & Singapore** did NOT!' },
  ];

  const tCards = traps.map((trp, idx) =>
    hst9Card(d.fg, trp.text, { w: 710, size: 20.5, stroke: HST9.bad, tab: `TRAP ${idx + 1} OF 6`, tabCol: '#DC2626', boldFill: '#56D69B' })
  );

  /* Shots */
  d.shot(0, { set: 'stage', cast: { mr_hall: { x: 195, y: 475, s: 0.94, mood: 'happy' } } })
    .shot(at('hooks') - 0.05, { set: 'room', cast: { meera: { x: 195, y: 475, s: 0.94, mood: 'happy' } } });
  traps.forEach(trp => {
    const isHuman = trp.who === 'meera' || trp.who === 'mr_hall';
    d.shot(at(trp.id) - 0.05, { set: 'stage', cast: { [trp.who]: { x: 195, y: isHuman ? 475 : 460, s: isHuman ? 0.94 : 0.95, mood: trp.mood } } });
  });

  d.pop(cIntro, at('intro') + 0.06, end('intro') + 0.15, 770, 385);
  d.pop(hooksG, at('hooks') + 0.06, end('hooks') + 0.15, 770, 385);
  traps.forEach((trp, idx) => {
    d.pop(tCards[idx], at(trp.id) + 0.06, idx === traps.length - 1 ? Infinity : end(trp.id) + 0.15, 770, 385);
  });

  return t => {
    d.upd(t);
    hkGs.forEach((g, i) => op(g, P(t, mid('hooks', 0.06 + i * 0.28), 0.24, pop)));
  };
});
