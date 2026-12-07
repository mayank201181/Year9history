/* Scene 6: Save yourself some marks.
   3 memory hooks (B-M-L-S-F-B-W-C-S-V, 64 = Door / 65 = Vote Alive, M-E-T-F) +
   6 classic Year 9 US Civil Rights exam traps strictly from guide.ts. */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = hst9Director(S);

  d.add('stage', hst9StageBg(d.bg));
  d.add('room', hst9Room(d.bg));
  d.who('meera'); d.who('mr_hall'); d.who('ledger'); d.who('lens9'); d.who('seal');

  // Intro banner
  const cIntro = hst9Card(d.fg,
    '**SAVE YOURSELF SOME MARKS!**\n•  **3** Room H4 memory hooks for chronology, federal laws & tactics\n•  **6** classic Year 9 US Civil Rights exam traps to dodge',
    { w: 705, size: 25, stroke: HST9.gold, tab: 'EXAM RECAP', tabCol: '#B45309', boldFill: '#FFE45C' });

  // 3 Memory Hooks panel
  const hooksG = ep5Panel(d.fg, 710, 444, 'THREE MEMORY HOOKS FROM ROOM H4', HST9.gold);
  const hkRows = [
    { y: -92, col: HST9.gold, tag: 'B–M–L–S–F–B–W–C–S–V   (1954–65 ORDER)', txt: 'Brown · Montg. · Little Rock · Sit-ins · Freedom · Birm. · Wash. · CRA · Selma · VRA' },
    { y: 18, col: HST9.sky, tag: '64 = DOOR,  65 = VOTE ALIVE   (TWO LAWS)', txt: '1964 Civil Rights Act (spaces, schools, jobs) · 1965 Voting Rights Act (no literacy tests)' },
    { y: 128, col: HST9.good, tag: 'M – E – T – F   (WHY DIRECT ACTION WORKED)', txt: 'Moral discipline + Economic pressure + Television shock → Federal intervention!' },
  ];
  const hkGs = hkRows.map(h => {
    const g = G(hooksG);
    E('rect', { x: -324, y: h.y - 42, width: 648, height: 88, rx: 14, fill: 'rgba(30,41,59,0.92)', stroke: h.col, 'stroke-width': 2.8 }, g);
    T(g, 0, h.y - 8, h.tag, { size: 19, weight: 800, anchor: 'middle', fill: h.col });
    T(g, 0, h.y + 24, h.txt, { size: 13.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
    return g;
  });

  // 6 Exam Traps
  const traps = [
    { id: 't1', who: 'ledger', mood: 'shock',
      text: '**TRAP 1 · BLURRING THE 1964 AND 1965 FEDERAL ACTS**\n✗  Saying “The 1964 Civil Rights Act gave Black Americans the vote”\n✓  **1964 Civil Rights Act**: public spaces, schools & employment (EEOC)\n✓  **1965 Voting Rights Act**: banned literacy tests (MS **6.7% → 59.8%**)' },
    { id: 't2', who: 'seal', mood: 'annoyed',
      text: '**TRAP 2 · INSTANT BROWN INTEGRATION & MISSING COLD WAR**\n✗  Claiming Brown (1954) integrated every US school right away\n✓  **Under 2%** of Deep South Black pupils were integrated by **1964**!\n✓  Always link **Cold War** Soviet propaganda pressuring presidents!' },
    { id: 't3', who: 'lens9', mood: 'shock',
      text: '**TRAP 3 · “TIRED SEAMSTRESS” & “GREAT MAN” HISTORY**\n✗  Crediting every campaign to MLK Jr. or calling Rosa Parks random\n✓  **Rosa Parks** was a trained **NAACP** secretary backed by **WPC**\n✓  Credit **Colvin, Robinson, Baker, Hamer, SNCC & CORE** too!' },
    { id: 't4', who: 'mr_hall', mood: 'annoyed',
      text: '**TRAP 4 · STORYTELLING INSTEAD OF EXPLAINING WHY**\n✗  Listing events in order without showing how tactics forced change\n✓  Build **M–E–T–F** chains: calm protest → brutality → TV → federal law\n✓  Contrast polite **Albany** arrests with televised **Birmingham**!' },
    { id: 't5', who: 'seal', mood: 'neutral',
      text: '**TRAP 5 · STEREOTYPING MALCOLM X & BLACK PANTHERS**\n✗  Dismissing Black Power & Panthers purely as “violent”\n✓  Cite **self-defence**, Malcolm’s **1964 Hajj** shift, **Free Breakfast**,\n   free clinics, cultural pride & the **radical flank effect**!' },
    { id: 't6', who: 'meera', mood: 'happy',
      text: '**TRAP 6 · THINKING EQUALITY ENDED IN 1965 & SKIPPING NOP**\n✗  Treating civil rights as finished in 1965 or trusting governor quotes\n✓  Split **de jure** legal wins vs **de facto** urban poverty (**Watts**, **Kerner**)\n✓  Always apply **NOP** (Nature, Origin, Purpose) to every source!' },
  ];

  const tCards = traps.map((trp, idx) =>
    hst9Card(d.fg, trp.text, { w: 710, size: 21, stroke: HST9.bad, tab: `TRAP ${idx + 1} OF 6`, tabCol: '#DC2626', boldFill: '#56D69B' })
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
