/* Scene 6: Save yourself some marks.
   3 memory hooks from guide.ts (B-N-K-G-E-W, P-C-B-R, L-N-G) +
   6 classic Year 9 Holocaust History exam traps to avoid. */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = hst9Director(S);

  d.add('stage', hst9StageBg(d.bg));
  d.add('room', hst9Room(d.bg));
  d.who('meera'); d.who('mr_hall'); d.who('ledger'); d.who('lens9'); d.who('seal');

  // Intro banner
  const cIntro = hst9Card(d.fg,
    '**SAVE YOURSELF SOME MARKS!**\n•  **3** Room H4 memory hooks for chronology, roles & post-war justice\n•  **6** classic Year 9 Holocaust exam traps to avoid',
    { w: 705, size: 25, stroke: HST9.gold, tab: 'EXAM RECAP', tabCol: '#B45309', boldFill: '#FFE45C' });

  // 3 Memory Hooks panel
  const hooksG = ep3Panel(d.fg, 710, 444, 'THREE MEMORY HOOKS FROM ROOM H4', HST9.gold);
  const hkRows = [
    { y: -92, col: HST9.gold, tag: 'B – N – K – G – E – W   (ESCALATION 1933–1942)', txt: 'Boycott (33) → Nuremberg (35) → Kristallnacht (38) → Ghettos → Einsatzgruppen → Wannsee' },
    { y: 18,  col: HST9.sky,  tag: 'P – C – B – R   (FOUR HISTORICAL ROLES)', txt: 'Perpetrators · Collaborators · Bystanders · Resisters & Rescuers' },
    { y: 128, col: HST9.good, tag: 'L – N – G   (POST-WAR JUSTICE 1945–1948)', txt: 'Liberation (Jan 1945) → Nuremberg Trials (1945–46) → Genocide Convention (Dec 1948)' },
  ];
  const hkGs = hkRows.map(h => {
    const g = G(hooksG);
    E('rect', { x: -324, y: h.y - 42, width: 648, height: 88, rx: 14, fill: 'rgba(30,41,59,0.92)', stroke: h.col, 'stroke-width': 2.8 }, g);
    T(g, 0, h.y - 8, h.tag, { size: 18.5, weight: 800, anchor: 'middle', fill: h.col });
    T(g, 0, h.y + 24, h.txt, { size: 13.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
    return g;
  });

  // 6 Exam Traps strictly from guide.ts
  const traps = [
    { id: 't1', who: 'ledger', mood: 'neutral',
      text: '**TRAP 1 · “INVENTED IN 1933 WITH INSTANT DEATH CAMPS”**\n✗  Claiming antisemitism started in 1933 and death camps opened at once\n✓  Centuries of religious prejudice were recast into **Nazi racial ideology**\n✓  Persecution escalated step by step from **1933** laws to **1941–42** camps' },
    { id: 't2', who: 'seal', mood: 'neutral',
      text: '**TRAP 2 · SCRAMBLING KEY TURNING-POINT DATES**\n✗  Mixing up Nuremberg (1935), Kristallnacht (1938) & Wannsee (1942)\n✓  **1935 Nuremberg Laws**: citizenship stripped · **Nov 1938 Kristallnacht**: open terror\n✓  **20 Jan 1942 Wannsee**: **coordinated** mass murder already begun in **1941**' },
    { id: 't3', who: 'lens9', mood: 'neutral',
      text: '**TRAP 3 · EMIGRATION MYTHS & NAZI PROPAGANDA**\n✗  Saying Jews didn’t see danger, or quoting Nazi propaganda as fact\n✓  Roughly half emigrated; others faced **Nazi taxes + 1938 Évian quotas**\n✓  Use **NOP**: propaganda claims are false, yet useful proof of indoctrination' },
    { id: 't4', who: 'seal', mood: 'neutral',
      text: '**TRAP 4 · MERGING CAMP TYPES & IGNORING WWII**\n✗  Treating concentration camps and extermination camps as identical\n✓  **Concentration camps** (Dachau, **1933**): detention & forced labour\n✓  **Extermination camps** (**1941–45**): gas chambers, radicalised by **WWII (1939–41)**' },
    { id: 't5', who: 'mr_hall', mood: 'neutral',
      text: '**TRAP 5 · FORGETTING OTHER VICTIMS & WIDE COMPLICITY**\n✗  Omitting non-Jewish victims or blaming Hitler & the SS alone\n✓  Also targeted: **Roma & Sinti**, disabled (**Aktion T4**), Soviet POWs, Poles, political prisoners, Jehovah’s Witnesses & gay men\n✓  Relied on civil servants, railway officials, soldiers, police & collaborators' },
    { id: 't6', who: 'meera', mood: 'happy',
      text: '**TRAP 6 · RESISTANCE, RESCUE & NUREMBERG LEGACY**\n✗  Ignoring resistance, flattening Denmark vs Poland, or skipping why Nuremberg mattered\n✓  Cite **armed** (Warsaw 1943) & **spiritual** (**Oyneg Shabes**) resistance + local rescue risks\n✓  **Nuremberg (1945–46)**: **Crimes against Humanity** & rejecting **“following orders”**' },
  ];

  const tCards = traps.map((trp, idx) =>
    hst9Card(d.fg, trp.text, { w: 712, size: 20, stroke: HST9.bad, tab: `TRAP ${idx + 1} OF 6`, tabCol: '#B91C1C', boldFill: '#56D69B' })
  );

  /* Shots */
  d.shot(0, { set: 'stage', cast: { mr_hall: { x: 195, y: 475, s: 0.94, mood: 'neutral' } } })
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
