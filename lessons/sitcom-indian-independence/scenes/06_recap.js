/* Scene 6: Save yourself some marks.
   3 memory hooks (N-S-Q, S-W-A-M, C-D-M-R) +
   6 classic Year 9 Indian Independence exam traps covering all examMistakes & misconceptions from guide.ts. */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = hst9Director(S);

  d.add('stage', hst9StageBg(d.bg));
  d.add('room', hst9Room(d.bg));
  d.who('meera'); d.who('mr_hall'); d.who('ledger'); d.who('lens9'); d.who('seal');

  const cIntro = hst9Card(d.fg,
    '**SAVE YOURSELF SOME MARKS!**\n•  **3** Room H4 memory hooks for campaigns, pressures & Partition\n•  **6** classic Year 9 Indian Independence exam traps to dodge',
    { w: 705, size: 25, stroke: HST9.gold, tab: 'EXAM RECAP', tabCol: '#B45309', boldFill: '#FFE45C' });

  const hooksG = ep4Panel(d.fg, 710, 444, 'THREE MEMORY HOOKS FROM ROOM H4', HST9.gold);
  const hkRows = [
    { y: -92, col: HST9.gold, tag: 'N – S – Q   (GANDHI’S THREE CAMPAIGNS)', txt: 'Non-Cooperation (1920–22) · Salt March (1930) · Quit India (1942)' },
    { y: 18, col: HST9.sky, tag: 'S – W – A – M   (FOUR 1947 PRESSURES)', txt: 'Satyagraha + WWII debt (£1.3bn) + Attlee (1945) + Military unrest (INA/RIN)' },
    { y: 128, col: HST9.good, tag: 'C – D – M – R   (1946–47 PARTITION CHAIN)', txt: 'Cabinet Mission fails → Direct Action Day → Mountbatten → Radcliffe Line' },
  ];
  const hkGs = hkRows.map(h => {
    const g = G(hooksG);
    E('rect', { x: -324, y: h.y - 42, width: 648, height: 88, rx: 14, fill: 'rgba(30,41,59,0.92)', stroke: h.col, 'stroke-width': 2.8 }, g);
    T(g, 0, h.y - 8, h.tag, { size: 19, weight: 800, anchor: 'middle', fill: h.col });
    T(g, 0, h.y + 24, h.txt, { size: 15, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
    return g;
  });

  const traps = [
    { id: 't1', who: 'seal', mood: 'shock',
      text: '**TRAP 1 · MIXING N–S–Q DATES & CALLING SATYAGRAHA PASSIVE**\n✗  Blurring campaign years, calling Satyagraha “doing nothing”, or omitting women\n✓  **Non-Cooperation (1920–22)** · **Salt March (1930)** · **Quit India (1942)**\n✓  **Satyagraha** = active civil disobedience with **Sarojini Naidu** & thousands of women!' },
    { id: 't2', who: 'lens9', mood: 'annoyed',
      text: '**TRAP 2 · IGNORING AMRITSAR EVIDENCE BIAS (13 APRIL 1919)**\n✗  Quoting only one death toll or ignoring what caused 1919 outrage\n✓  Contrast **British Hunter Commission (379 dead)** vs **Indian Congress (1,000+)**\n✓  Always link the 3-step chain: **WWI (1.3M) → Rowlatt Acts → Amritsar**!' },
    { id: 't3', who: 'ledger', mood: 'shock',
      text: '**TRAP 3 · DESCRIBING THE SALT MARCH WITHOUT “WHY SALT” OR THE 17-YEAR GAP**\n✗  Retelling the 240-mile walk or claiming 1930 immediately won independence\n✓  Explain **why salt** united all Indians & created a **lose–lose British dilemma**\n✓  Britain stayed **17 more years** after 1930 until **August 1947**!' },
    { id: 't4', who: 'mr_hall', mood: 'annoyed',
      text: '**TRAP 4 · WRITING A ONE-SIDED “GANDHI ALONE” ESSAY**\n✗  Giving 100% credit to Gandhi and skipping 1942–46 pressures\n✓  Always weigh **WWII bankruptcy (~£1.3bn)** + **Attlee’s 1945 Labour govt**\n✓  Include **Subhas Chandra Bose’s INA trials** & the **Feb 1946 RIN Mutiny**!' },
    { id: 't5', who: 'seal', mood: 'annoyed',
      text: '**TRAP 5 · DATING PAKISTAN TO 1906 & SKIPPING 1942’S CONSEQUENCE**\n✗  Saying the Muslim League demanded Partition from day one in 1906\n✓  Founded **1906** for rights; called for **Pakistan** in **1940 (Lahore Resolution)**\n✓  Jailing Congress after **Quit India (1942)** let **Jinnah’s League** grow freely!' },
    { id: 't6', who: 'meera', mood: 'happy',
      text: '**TRAP 6 · VAGUE PARTITION DETAILS & SKIPPING IT IN JUDGEMENTS**\n✗  Claiming careful border planning or ignoring Partition when judging “success”\n✓  **Pakistan 14 Aug** · **India 15 Aug 1947** · **Mountbatten** rushed exit **10 months**\n✓  **Radcliffe** had **5 weeks** across **Punjab & Bengal** (published **17 Aug**)!' },
  ];

  const tCards = traps.map((trp, idx) =>
    hst9Card(d.fg, trp.text, { w: 710, size: 20.5, stroke: HST9.bad, tab: `TRAP ${idx + 1} OF 6`, tabCol: '#DC2626', boldFill: '#56D69B' })
  );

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
