/* Scene 6: Save yourself some marks.
   3 memory hooks (F-R-S-M-I, M-B-N-E, H-P-G-E) +
   6 classic Singapore Combined Humanities exam traps straight from guide.ts. */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = hst9Director(S);

  d.add('stage', hst9StageBg(d.bg));
  d.add('room', hst9Room(d.bg));
  d.who('meera'); d.who('mr_hall'); d.who('ledger'); d.who('lens9'); d.who('seal');

  // Intro banner
  const cIntro = hst9Card(d.fg,
    '**SAVE YOURSELF SOME MARKS!**\n•  **3** Room H4 memory hooks for dates, cohesion & 4-lens projects\n•  **6** classic Singapore Combined Humanities exam traps to dodge',
    { w: 705, size: 25, stroke: HST9.gold, tab: 'EXAM RECAP', tabCol: '#B45309', boldFill: '#FFE45C' });

  // 3 Memory Hooks panel
  const hooksG = ep8Panel(d.fg, 710, 444, 'THREE MEMORY HOOKS FROM ROOM H4', HST9.gold);
  const hkRows = [
    { y: -92, col: HST9.gold, tag: 'F – R – S – M – I   (1942–1965 MILESTONES)', txt: 'Fall (1942) → Rendel (1955) → Self-Gov (1959) → Merger (1963) → Independence (1965)' },
    { y: 18, col: HST9.sky, tag: 'M – B – N – E   (NATION-BUILDING PILLARS)', txt: 'Meritocracy · Bilingualism (1966) · National Service (1967) · EIP (1989)' },
    { y: 128, col: HST9.good, tag: 'H – P – G – E   (COMBINED HUMANITIES LENSES)', txt: 'History · Politics · Geography · Economics — weave around ONE debatable enquiry!' },
  ];
  const hkGs = hkRows.map(h => {
    const g = G(hooksG);
    E('rect', { x: -324, y: h.y - 42, width: 648, height: 88, rx: 14, fill: 'rgba(30,41,59,0.92)', stroke: h.col, 'stroke-width': 2.8 }, g);
    T(g, 0, h.y - 8, h.tag, { size: 19, weight: 800, anchor: 'middle', fill: h.col });
    T(g, 0, h.y + 24, h.txt, { size: 15, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
    return g;
  });

  // 6 Exam Traps
  const traps = [
    { id: 't1', who: 'ledger', mood: 'shock',
      text: '**TRAP 1 · BLURRING 1955, 1959, 1963 & 1965**\n✗  Writing “Singapore became fully independent in 1959”\n✓  **1955 Rendel** (partial) → **June 1959** (internal self-gov; UK kept **defence & foreign affairs**)\n✓  **16 Sept 1963** (Merger) → **9 August 1965** (full sovereign independence)!' },
    { id: 't2', who: 'seal', mood: 'annoyed',
      text: '**TRAP 2 · LIBERATION WAR MYTH & ONE-SIDED CAUSES**\n✗  Claiming Singapore fought a war to leave Malaysia, or listing only politics\n✓  Separation followed 23 months of **Economic** (Common Market, **40%→60%**),\n✓  **Political** (**“Malaysian Malaysia”**) & **Communal** (**1964 racial riots**) clashes!' },
    { id: 't3', who: 'lens9', mood: 'shock',
      text: '**TRAP 3 · OIL MYTH & FORGETTING 1968 “EAST OF SUEZ”**\n✗  Saying Singapore had oil/minerals, or skipping Britain’s 1968 troop pullout\n✓  **Zero oil or minerals** — Britain’s **1968 pullout (~20% GDP)** drove urgent\n✓  **EDB/Jurong/MNC** export industrialisation and **National Service (1967)**!' },
    { id: 't4', who: 'ledger', mood: 'annoyed',
      text: '**TRAP 4 · “HDB = TALL FLATS” & 1960 QUOTA ERROR**\n✗  Claiming the Ethnic Integration Policy (EIP) started in 1960 with HDB\n✓  Link **HDB (1960)** → **1961 Bukit Ho Swee** → **1964 Home Ownership** → **1968 CPF**\n✓  Remember: **HDB EIP ethnic quotas began in 1989** — NOT 1960!' },
    { id: 't5', who: 'mr_hall', mood: 'annoyed',
      text: '**TRAP 5 · CLOSED TRIVIA & PURE-HISTORY ESSAYS**\n✗  Asking “When was Changi built?” or ignoring Geography & Economics\n✓  Weave **History, Politics, Geography & Economics** into ONE enquiry\n✓  Use an evaluative stem: **“To what extent…”** or **“How successfully…”**!' },
    { id: 't6', who: 'meera', mood: 'happy',
      text: '**TRAP 6 · IGNORING REAL-WORLD TRADE-OFFS**\n✗  Presenting Singapore’s development as pure benefits with zero challenges\n✓  Weigh gains against lost **kampung** heritage & marine reclamation impacts,\n✓  plus **EIP resale limits**, **meritocracy vs inequality**, and an **ageing society**!' },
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
