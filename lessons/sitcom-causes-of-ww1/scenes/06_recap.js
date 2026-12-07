/* Scene 6: Save yourself some marks.
   3 memory hooks (MAIN, S-B-U-R-S-B, PEEL + Link) +
   6 classic Year 9 History exam traps straight from guide.ts. */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = hst9Director(S);

  d.add('stage', hst9StageBg(d.bg));
  d.add('room', hst9Room(d.bg));
  d.who('meera'); d.who('mr_hall'); d.who('ledger'); d.who('lens9'); d.who('seal');

  // Intro banner
  const cIntro = hst9Card(d.fg,
    '**SAVE YOURSELF SOME MARKS!**\n•  **3** Room H4 memory hooks for causes, chronology & essays\n•  **6** classic Year 9 Causes of WWI exam traps to dodge',
    { w: 705, size: 25.5, stroke: HST9.gold, tab: 'EXAM RECAP', tabCol: '#B45309', boldFill: '#FFE45C' });

  // 3 Memory Hooks panel
  const hooksG = ep1Panel(d.fg, 710, 444, 'THREE MEMORY HOOKS FROM ROOM H4', HST9.gold);
  const hkRows = [
    { y: -92, col: HST9.gold, tag: 'M – A – I – N   (LONG-TERM CAUSES)', txt: 'Militarism · Alliances · Imperialism (Weltpolitik) · Nationalism' },
    { y: 18, col: HST9.sky, tag: 'S – B – U – R – S – B   (JULY CRISIS CHAIN)', txt: 'Sarajevo → Blank cheque → Ultimatum → Russia → Schlieffen → Belgium & Britain' },
    { y: 128, col: HST9.good, tag: 'P – E – E – L  +  LINK   (TOP-BAND ESSAYS)', txt: 'Point · Evidence (dates/treaties) · Explain why · Link & weigh causes!' },
  ];
  const hkGs = hkRows.map(h => {
    const g = G(hooksG);
    E('rect', { x: -324, y: h.y - 42, width: 648, height: 88, rx: 14, fill: 'rgba(30,41,59,0.92)', stroke: h.col, 'stroke-width': 2.8 }, g);
    T(g, 0, h.y - 8, h.tag, { size: 19.5, weight: 800, anchor: 'middle', fill: h.col });
    T(g, 0, h.y + 24, h.txt, { size: 15.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
    return g;
  });

  // 6 Exam Traps
  const traps = [
    { id: 't1', who: 'seal', mood: 'shock',
      text: '**TRAP 1 · TRIPLE ALLIANCE vs TRIPLE ENTENTE**\n✗  Putting Italy with Germany in 1914 or calling the Entente binding\n✓  **Triple Alliance (1882)**: Germany, Austria-Hungary, **Italy (neutral 1914, Allies 1915)**\n✓  **Triple Entente (1907)**: Britain, France, Russia (**no automatic legal war duty**)' },
    { id: 't2', who: 'ledger', mood: 'annoyed',
      text: '**TRAP 2 · SKIPPING THE 37-DAY JULY CRISIS**\n✗  Writing “Archduke Franz Ferdinand died, so WWI started immediately”\n✓  Trace **28 Jun Sarajevo → 5 Jul Blank Cheque → 23–28 Jul Ultimatum & War**\n✓  Then **30 Jul Russian Mobilisation → 1–3 Aug Schlieffen → 4 Aug Belgium & Britain**!' },
    { id: 't3', who: 'lens9', mood: 'shock',
      text: '**TRAP 3 · DREADNOUGHT WINNER & BELGIUM INVASION**\n✗  Saying Germany won the naval race or hated Belgium, or that Schlieffen worked\n✓  **Britain won 29–17** by 1914 (yet trust collapsed)\n✓  Germany crossed Belgium for the **6-week Schlieffen Plan** — which **failed** at the Marne!' },
    { id: 't4', who: 'ledger', mood: 'annoyed',
      text: '**TRAP 4 · MIXING UP 1908 BOSNIA & 1912–13 BALKAN WARS**\n✗  Blurring the two Balkan crises into one vague sentence\n✓  **1908 Bosnian Crisis**: Austria-Hungary annexed Bosnia; **Russia** vowed never again\n✓  **1912–13 Balkan Wars**: Ottomans pushed out & **Serbia doubled** in size!' },
    { id: 't5', who: 'mr_hall', mood: 'annoyed',
      text: '**TRAP 5 · GROCERY-LIST M-A-I-N & STORYTELLING**\n✗  Listing M, A, I, N separately or retelling events without explaining causation\n✓  **Link causes** (e.g. Alliances + rigid **Schlieffen Plan** militarism)\n✓  End paragraphs with: **“Therefore, this made war more likely because…”**' },
    { id: 't6', who: 'meera', mood: 'happy',
      text: '**TRAP 6 · ONE CARTOON VILLAIN & VAGUE EVIDENCE**\n✗  Claiming all historians blame Germany alone, with zero specific names/dates\n✓  Cite leaders & treaties (**Wilhelm II, Princip, Bethmann-Hollweg, 1839 Treaty**)\n✓  Balance **Fritz Fischer (1961)** against **Christopher Clark (2012)**!' },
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
