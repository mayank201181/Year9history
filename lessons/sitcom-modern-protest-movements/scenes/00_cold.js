/* Scene 0: Cold open (no card).
   Room H4 Archive Audit -> Meera unveils her draft board with 4 myths ->
   SHOWPIECE: Ledger confessional with animated viral smartphone & TACTICAL FREEZE stamp ->
   Seal confessional pairs non-violence with economic leverage, organisation & timing ->
   Lens confessional flips BIASED = USELESS into BIAS IS EVIDENCE + honest historian lenses ->
   Mr Hall sets the 5-tool mission -> FOOTNOTE FILES Episode 7 title card with full cast. */
scene('cold', S => {
  const { at, end, mid } = S;
  const d = hst9Director(S);

  d.add('room', hst9Room(d.bg));
  d.add('title', hst9Title(d.bg, 'Episode 7: Modern Protests & Source Skills'), (t, g) => g.set(clamp((t - at('title')) / 1.3)));
  d.who('meera'); d.who('mr_hall'); d.who('ledger'); d.who('lens9'); d.who('seal');

  // 1. Establishing shot ('open')
  const cAlert = hst9Card(d.fg,
    '**ARCHIVE AUDIT — FOUR CLASSIC YEAR 9 MYTHS:**\n1.  Viral hashtags beat every regime automatically   ✗\n2.  Non-violence alone toppled empires & segregation   ✗\n3.  A biased source is useless — throw it in the bin   ✗\n4.  Two historians disagree because one of them lied   ✗',
    { w: 710, size: 21.5, stroke: HST9.bad, tab: 'ROOM H4 · ARCHIVE ALERT', tabCol: '#DC2626', boldFill: '#FFE45C' });
  const loc = chip(d.fg, 'Room H4 · Year 9 History Archive Studio · Singapore', { size: 21, fill: 'rgba(28,20,38,0.94)', stroke: HST9.gold, sw: 3, color: '#FFFFFF' });

  // 2. Meera's chaotic draft board ('meera1')
  const meeraG = ep7Panel(d.fg, 696, 376, 'MEERA’S DRAFT PROTEST & SOURCE BOARD', HST9.gold);
  E('rect', { x: -318, y: -112, width: 636, height: 268, rx: 14, fill: 'rgba(146,64,14,0.22)', stroke: '#B45309', 'stroke-width': 2.5 }, meeraG);
  ep7Box(meeraG, -298, -94, 286, 108, '“HASHTAGS ALWAYS WIN!” ✗', 'Viral posts guarantee new laws?!', { fill: 'rgba(239,68,68,0.20)', stroke: HST9.bad, tCol: '#FCA5A5', sCol: '#FECACA', tSize: 16.5, sSize: 13.5 });
  ep7Box(meeraG, 12, -94, 286, 108, '“MARCHES ALONE WON!” ✗', 'No economic pressure or timing?!', { fill: 'rgba(239,68,68,0.20)', stroke: HST9.bad, tCol: '#FCA5A5', sCol: '#FECACA', tSize: 16.5, sSize: 13.5 });
  ep7Box(meeraG, -298, 30, 286, 108, '“BIASED = IN THE BIN!” ✗', 'Trash every opinionated source?!', { fill: 'rgba(239,68,68,0.20)', stroke: HST9.bad, tCol: '#FCA5A5', sCol: '#FECACA', tSize: 16.5, sSize: 13.5 });
  ep7Box(meeraG, 12, 30, 286, 108, '“SOMEONE LIED!” ✗', 'Why else would historians clash?!', { fill: 'rgba(239,68,68,0.20)', stroke: HST9.bad, tCol: '#FCA5A5', sCol: '#FECACA', tSize: 16.5, sSize: 13.5 });

  // 3. SHOWPIECE: Ledger confessional ('ledger1') — animated viral phone + slacktivism/tactical freeze
  const ledG = ep7Panel(d.fg, 696, 376, 'LEDGER’S DIGITAL PROTEST REALITY CHECK!', HST9.bad);
  const phone = ep7Phone(ledG, 0.92); tr(phone, -214, 26);
  const lBox1 = ep7Box(ledG, -108, -106, 422, 114, 'STRENGTH: INSTANT GLOBAL REACH', 'Smartphones & hashtags mobilise millions\nin hours at near-zero cost!', { fill: 'rgba(56,189,248,0.16)', stroke: HST9.sky, tCol: '#38BDF8', sCol: '#F8FAFC', tSize: 16.5, sSize: 14 });
  const lBox2 = ep7Box(ledG, -108, 24, 422, 126, 'LIMIT: SLACKTIVISM & TACTICAL FREEZE', 'Likes & leaderless bargaining struggle to\npass binding laws when regimes wait it out!', { fill: 'rgba(239,68,68,0.16)', stroke: HST9.bad, tCol: '#FCA5A5', sCol: '#F8FAFC', tSize: 16.5, sSize: 14 });
  const frzStamp = hst9Stamp(d.fg, 'TACTICAL FREEZE!', '#EF4444');

  // 4. Seal confessional ('seal1') — 5 ingredients across 3 historic struggles
  const sealG = ep7Panel(d.fg, 696, 376, 'SEAL: WHAT REALLY WON HISTORIC PROTESTS?', HST9.violet);
  ep7Box(sealG, -314, -108, 628, 76, 'NON-VIOLENCE WON SYMPATHY — NOT VICTORY ALONE!', 'India (1919–47) · US Civil Rights (1954–68) · Anti-Apartheid (1948–94)', { fill: 'rgba(167,139,250,0.16)', stroke: HST9.violet, tCol: '#C4B5FD', sCol: '#FFFFFF', tSize: 16.5, sSize: 14 });
  const s1 = ep7Box(sealG, -314, -14, 198, 162, 'ECONOMIC\nLEVERAGE', 'Cloth boycotts,\n75% bus fares,\n1980s sanctions', { stroke: HST9.gold, tCol: '#FFE45C', tSize: 16, sSize: 13.5 });
  const s2 = ep7Box(sealG, -99, -14, 198, 162, 'DEEP\nORGANISATION', 'INC, NAACP,\nchurches, SNCC,\nANC, UDF, unions', { stroke: HST9.sky, tCol: '#38BDF8', tSize: 16, sSize: 13.5 });
  const s3 = ep7Box(sealG, 116, -14, 198, 162, 'EXTERNAL\nTIMING', 'Post-WWII crisis,\nCold War TV,\n1989 Berlin Wall', { stroke: HST9.good, tCol: '#56D69B', tSize: 16, sSize: 13.5 });

  // 5. Lens confessional ('lens1') — Bias IS Evidence + Interpretations
  const lensG = ep7Panel(d.fg, 696, 376, 'LENS: PUT THAT RUBBISH BIN DOWN!', HST9.sky);
  ep7Box(lensG, -316, -108, 304, 258, 'BIAS IS EVIDENCE! ✓', '• Never write “biased\n  so useless”!\n• One-sided sources reveal\n  attitudes, fears & tactics\n• Evaluate with C+NOP+OK!', { fill: 'rgba(86,214,155,0.14)', stroke: HST9.good, tCol: '#56D69B', sCol: '#F8FAFC', tSize: 17.5, sSize: 14.5, align: 'left' });
  ep7Box(lensG, 12, -108, 304, 258, 'WHY HISTORIANS CLASH', '• Not because one lied!\n• Different lenses (Top-Down\n  vs Grassroots)\n• Different archives & eras\n• Explain using F-E-C-P!', { fill: 'rgba(56,189,248,0.14)', stroke: HST9.sky, tCol: '#38BDF8', sCol: '#F8FAFC', tSize: 17.5, sSize: 14.5, align: 'left' });

  // 6. Mr Hall roadmap ('hall1')
  const cHall = hst9Card(d.fg,
    '**ROOM H4 HISTORIAN’S TOOLKIT (5 SCENES):**\n•  **Digital Protests**: Greta, #MeToo, BLM, Hong Kong & tactical freeze\n•  **Five Ingredients**: Go Make Every Organisation Thrive (G–M–E–O–T)\n•  **Source Skills**: C + NOP + OK, Reliability vs Utility & viral clips\n•  **Workshops**: Lord Irwin’s 1930 telegram & FECP interpretations!',
    { w: 684, size: 20.5, stroke: HST9.good, tab: 'ROOM H4 MISSION', tabCol: '#0F766E', boldFill: '#56D69B' });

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
    phone.upd(t, P(t, at('ledger1'), 0.6, easeOut));
    op(lBox1, P(t, mid('ledger1', 0.10), 0.25, pop));
    op(lBox2, P(t, mid('ledger1', 0.44), 0.25, pop));
    const stOn = t >= mid('ledger1', 0.65) && t < end('ledger1') + 0.15;
    op(frzStamp, stOn ? 1 : 0);
    if (stOn) { tr(frzStamp, 982, 488, 0.34); frzStamp.set(P(t, mid('ledger1', 0.65), 0.3, linear)); }
    op(s1, P(t, mid('seal1', 0.28), 0.25, pop));
    op(s2, P(t, mid('seal1', 0.48), 0.25, pop));
    op(s3, P(t, mid('seal1', 0.68), 0.25, pop));
  };
});
