/* Scene 6: Save yourself some marks.
   3 memory hooks (P-G-P-B-B, 48-60-64-76-90-94, E-U-C-L) +
   6 classic Year 9 Anti-Apartheid exam traps strictly from guide.ts. */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = hst9Director(S);

  d.add('stage', hst9StageBg(d.bg));
  d.add('room', hst9Room(d.bg));
  d.who('meera'); d.who('mr_hall'); d.who('ledger'); d.who('lens9'); d.who('seal');

  // Intro banner
  const cIntro = hst9Card(d.fg,
    '**SAVE YOURSELF SOME MARKS!**\n•  **3** Room H4 memory hooks for pillar laws, anchor years & 1990 collapse\n•  **6** classic Year 9 Anti-Apartheid exam traps to dodge',
    { w: 705, size: 25, stroke: HST9.gold, tab: 'EXAM RECAP', tabCol: '#B45309', boldFill: '#FFE45C' });

  // 3 Memory Hooks panel
  const hooksG = ep6Panel(d.fg, 710, 444, 'THREE MEMORY HOOKS FROM ROOM H4', HST9.gold);
  const hkRows = [
    { y: -92, col: HST9.gold, tag: 'P – G – P – B – B   (FIVE PILLAR LAWS, 1950–59)', txt: 'Population Registration · Group Areas · Pass Laws · Bantu Education · Bantustans (13%)' },
    { y: 18, col: HST9.sky, tag: '48 · 60 · 64 · 76 · 90 · 94   (SIX TURNING-POINT YEARS)', txt: 'Apartheid (48) → Sharpeville (60) → Rivonia (64) → Soweto (76) → Freed (90) → Vote (94)' },
    { y: 128, col: HST9.good, tag: 'E – U – C – L   (WHY DE KLERK ACTED IN 1990)', txt: 'Economy (sanctions) + Ungovernable townships + Cold War ended (1989) + Leadership' },
  ];
  const hkGs = hkRows.map(h => {
    const g = G(hooksG);
    E('rect', { x: -324, y: h.y - 42, width: 648, height: 88, rx: 14, fill: 'rgba(30,41,59,0.92)', stroke: h.col, 'stroke-width': 2.8 }, g);
    T(g, 0, h.y - 8, h.tag, { size: 18.5, weight: 800, anchor: 'middle', fill: h.col });
    T(g, 0, h.y + 24, h.txt, { size: 13.8, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
    return g;
  });

  // 6 Exam Traps
  const traps = [
    { id: 't1', who: 'ledger', mood: 'shock',
      text: '**TRAP 1 · MIXING UP SHARPEVILLE (1960) & SOWETO (1976)**\n✗  Blaming the ANC for Sharpeville or merging 1960 with 1976\n✓  **1960 Sharpeville**: **PAC** anti-pass protest; **69 killed**; ANC & PAC banned\n✓  **1976 Soweto**: schoolchildren protesting **Afrikaans** (**Hector Pieterson**)' },
    { id: 't2', who: 'seal', mood: 'annoyed',
      text: '**TRAP 2 · MISSING 13% LAND & 1948 ORIGINS**\n✗  Describing Bantustans vaguely or saying apartheid began in 1959\n✓  Cite **13% of land** (10 Bantustans) for the **~70%+ Black majority**\n✓  Segregation existed earlier; **National Party** codified apartheid in **May 1948**!' },
    { id: 't3', who: 'lens9', mood: 'shock',
      text: '**TRAP 3 · “GREAT MAN” ESSAYS & PEACEFUL 1950s**\n✗  Crediting only Mandela or de Klerk, or calling Mandela always violent\n✓  Credit **Steve Biko, Oliver Tambo, Soweto youth, UDF, COSATU & Tutu**\n✓  Note Mandela’s non-violent 1950s (**Defiance 1952**) before **MK (1961)**!' },
    { id: 't4', who: 'mr_hall', mood: 'annoyed',
      text: '**TRAP 4 · TREATING ALL GLOBAL BOYCOTTS IDENTICALLY**\n✗  Listing sanctions without linking them to internal unrest\n✓  **Sports (1977 Gleneagles)** shattered **white morale**\n✓  **1985 Bank Freeze & 1986 US Act** hit **regime cash** — triggered by unrest!' },
    { id: 't5', who: 'seal', mood: 'neutral',
      text: '**TRAP 5 · SKIPPING 1989 COLD WAR & 1990–94 VIOLENCE**\n✗  Making 1990–94 look smooth or forgetting the Berlin Wall (1989)\n✓  **1989 Cold War end**: no Soviet arms for ANC; no Western shield for Pretoria\n✓  Cite **Boipatong (1992)** & **Chris Hani (1993)** nearly triggering civil war!' },
    { id: 't6', who: 'meera', mood: 'happy',
      text: '**TRAP 6 · CONFUSING THE TRC WITH NUREMBERG**\n✗  Claiming Desmond Tutu’s TRC executed or jailed officials\n✓  **TRC (1995–98)** used **restorative justice** (full public truth for amnesty)\n✓  Balance **averting civil war** vs **victims’ anger** & lasting **wealth gap**!' },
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
