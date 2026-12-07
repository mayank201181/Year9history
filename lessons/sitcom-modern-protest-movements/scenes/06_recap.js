/* Scene 6: Save yourself some marks.
   3 memory hooks (Go Make Every Organisation Thrive, C + NOP + OK, FECP) +
   6 classic Year 9 exam traps strictly from guide.ts. */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = hst9Director(S);

  d.add('stage', hst9StageBg(d.bg));
  d.add('room', hst9Room(d.bg));
  d.who('meera'); d.who('mr_hall'); d.who('ledger'); d.who('lens9'); d.who('seal');

  // Intro banner
  const cIntro = hst9Card(d.fg,
    '**SAVE YOURSELF SOME MARKS!**\n•  **3** Room H4 memory hooks for protests, sources & interpretations\n•  **6** classic Year 9 History exam traps to dodge',
    { w: 705, size: 25, stroke: HST9.gold, tab: 'EXAM RECAP', tabCol: '#B45309', boldFill: '#FFE45C' });

  // 3 Memory Hooks panel
  const hooksG = ep7Panel(d.fg, 710, 444, 'THREE MEMORY HOOKS FROM ROOM H4', HST9.gold);
  const hkRows = [
    { y: -92, col: HST9.gold, tag: 'GO MAKE EVERY ORGANISATION THRIVE   (G–M–E–O–T)', txt: 'Goal · Moral discipline · Economic leverage · Organisation · External Timing' },
    { y: 18, col: HST9.sky, tag: 'C + NOP + OK   (SOURCE EVALUATION)', txt: 'Content (quote & omissions) + Nature, Origin, Purpose + Own Knowledge → Utility' },
    { y: 128, col: HST9.good, tag: 'F – E – C – P   (WHY HISTORIANS DISAGREE)', txt: 'Focus (lens) · Evidence selected · Context of era written · Purpose & audience' },
  ];
  const hkGs = hkRows.map(h => {
    const g = G(hooksG);
    E('rect', { x: -324, y: h.y - 42, width: 648, height: 88, rx: 14, fill: 'rgba(30,41,59,0.92)', stroke: h.col, 'stroke-width': 2.8 }, g);
    T(g, 0, h.y - 8, h.tag, { size: 18.5, weight: 800, anchor: 'middle', fill: h.col });
    T(g, 0, h.y + 24, h.txt, { size: 14.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
    return g;
  });

  // 6 Exam Traps
  const traps = [
    { id: 't1', who: 'lens9', mood: 'shock',
      text: '**TRAP 1 · WRITING “THIS SOURCE IS BIASED SO IT IS USELESS”**\n✗  Throwing one-sided propaganda or editorials straight in the bin\n✓  **Bias IS evidence** — it reveals attitudes, fears & persuasion tactics!\n✓  Split **reliability** (factual trust) from **utility** (**useful FOR what**?)' },
    { id: 't2', who: 'ledger', mood: 'annoyed',
      text: '**TRAP 2 · MISREADING “NATURE” OR LISTING NOP MECHANICALLY**\n✗  Saying Nature means “natural vs man-made”, or skipping Own Knowledge\n✓  **Nature** = **format/genre** (diary, confidential telegram, speech, cartoon)\n✓  Explain **HOW** provenance shapes claims AND test with **Own Knowledge**!' },
    { id: 't3', who: 'seal', mood: 'neutral',
      text: '**TRAP 3 · VAGUE “SOCIAL MEDIA WINS” CLAIMS**\n✗  Saying viral hashtags guarantee laws or writing “people protested online”\n✓  Name **Fridays for Future**, **#MeToo (2006/17)**, **BLM (2020)** & **Hong Kong**\n✓  Balance viral reach against **slacktivism** & **tactical freeze**!' },
    { id: 't4', who: 'mr_hall', mood: 'annoyed',
      text: '**TRAP 4 · COUNTRY-BY-COUNTRY ESSAYS & NON-VIOLENCE MYTHS**\n✗  Writing disconnected country summaries or ignoring economic pressure\n✓  Organise essays by **THEME** (Economic Leverage, Media, External Timing)\n✓  Non-violence won sympathy, yet **leverage** & **timing** sealed reform!' },
    { id: 't5', who: 'lens9', mood: 'shock',
      text: '**TRAP 5 · CONFUSING PRIMARY SOURCES WITH INTERPRETATIONS**\n✗  Attacking a historian’s book for “not being there at the time”\n✓  **Primary sources** have immediacy yet narrow views or strong purposes\n✓  **Historical interpretations** are later arguments using wider archives!' },
    { id: 't6', who: 'meera', mood: 'happy',
      text: '**TRAP 6 · “ONE HISTORIAN LIED” & 100% “GREAT MAN” AGREEMENT**\n✗  Blaming disagreement on lies or crediting one leader for everything\n✓  Explain disagreement through **FECP** (Focus, Evidence, Context, Purpose)\n✓  Balance **Top-Down** leaders with **Grassroots** & contextual evidence!' },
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
