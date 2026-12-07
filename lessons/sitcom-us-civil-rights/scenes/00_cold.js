/* Scene 0: Cold open (no card).
   Room H4 Archive Audit -> Meera unveils her draft US Civil Rights corkboard with 4 myths ->
   SHOWPIECE: Ledger confessional reveals <2% Deep South integration by 1964 & splits 1964 vs 1965 Acts ->
   Seal confessional credits trained NAACP secretary Rosa Parks, WPC, SNCC & CORE ->
   Lens confessional reframes Malcolm X (self-defence + 1964 Hajj) & Northern urban unrest ->
   Mr Hall sets the 5-part roadmap -> FOOTNOTE FILES Episode 5 title card with full cast. */
scene('cold', S => {
  const { at, end, mid } = S;
  const d = hst9Director(S);

  d.add('room', hst9Room(d.bg));
  d.add('title', hst9Title(d.bg, 'Episode 5: The US Civil Rights Movement'), (t, g) => g.set(clamp((t - at('title')) / 1.3)));
  d.who('meera'); d.who('mr_hall'); d.who('ledger'); d.who('lens9'); d.who('seal');

  // 1. Establishing shot ('open')
  const cAlert = hst9Card(d.fg,
    '**ARCHIVE AUDIT — FOUR CLASSIC CIVIL RIGHTS MYTHS:**\n1.  **Brown v. Board (1954)** integrated every school overnight   ✗\n2.  **Rosa Parks** was a random tired passenger & MLK acted alone   ✗\n3.  The **1964 Civil Rights Act** secured Black voting rights   ✗\n4.  **Malcolm X** preached aggression & racism ended in 1965   ✗',
    { w: 710, size: 21.5, stroke: HST9.bad, tab: 'ROOM H4 · ARCHIVE ALERT', tabCol: '#DC2626', boldFill: '#FFE45C' });
  const loc = chip(d.fg, 'Room H4 · Year 9 History Archive Studio · Singapore', { size: 21, fill: 'rgba(28,20,38,0.94)', stroke: HST9.gold, sw: 3, color: '#FFFFFF' });

  // 2. Meera's chaotic draft corkboard ('meera1')
  const meeraG = ep5Panel(d.fg, 696, 376, 'MEERA’S DRAFT CIVIL RIGHTS CORKBOARD', HST9.gold);
  E('rect', { x: -318, y: -112, width: 636, height: 268, rx: 14, fill: 'rgba(146,64,14,0.22)', stroke: '#B45309', 'stroke-width': 2.5 }, meeraG);
  ep5Box(meeraG, -298, -94, 286, 108, '“BROWN INTEGRATED ALL!” ✗', 'Instant 1954 school desegregation?!', { fill: 'rgba(239,68,68,0.20)', stroke: HST9.bad, tCol: '#FCA5A5', sCol: '#FECACA', tSize: 16.5, sSize: 13.5 });
  ep5Box(meeraG, 12, -94, 286, 108, '“RANDOM TIRED RIDER” ✗', 'Rosa Parks acted on a whim?!', { fill: 'rgba(239,68,68,0.20)', stroke: HST9.bad, tCol: '#FCA5A5', sCol: '#FECACA', tSize: 16.5, sSize: 13.5 });
  ep5Box(meeraG, -298, 30, 286, 108, '“1964 GAVE THE VOTE!” ✗', 'Merged 1964 & 1965 federal laws?!', { fill: 'rgba(239,68,68,0.20)', stroke: HST9.bad, tCol: '#FCA5A5', sCol: '#FECACA', tSize: 16.5, sSize: 13.5 });
  ep5Box(meeraG, 12, 30, 286, 108, '“MALCOLM X = VIOLENCE” ✗', 'And racism ended in 1965?!', { fill: 'rgba(239,68,68,0.20)', stroke: HST9.bad, tCol: '#FCA5A5', sCol: '#FECACA', tSize: 16.5, sSize: 13.5 });

  // 3. SHOWPIECE: Ledger confessional ('ledger1') — <2% integrated by 1964 + 1964 vs 1965 split
  const ledG = ep5Panel(d.fg, 696, 376, 'LEDGER’S TIMELINE & LAW FACT-CHECK!', HST9.bad);
  E('rect', { x: -316, y: -112, width: 632, height: 112, rx: 14, fill: 'rgba(239,68,68,0.14)', stroke: HST9.bad, 'stroke-width': 2.5 }, ledG);
  T(ledG, 0, -82, 'DEEP SOUTH INTEGRATED SCHOOLS BY 1964 (10 YEARS AFTER BROWN)', { size: 15, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: -286, y: -62, width: 572, height: 26, rx: 13, fill: '#0F172A', stroke: '#475569', 'stroke-width': 2 }, ledG);
  const intBar = E('rect', { x: -286, y: -62, width: 0, height: 26, rx: 13, fill: '#EF4444' }, ledG);
  T(ledG, 0, -14, 'UNDER 2% OF BLACK PUPILS — Massive Resistance stalled Brown!', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });

  const box64 = ep5Box(ledG, -316, 20, 304, 132, '1964 · CIVIL RIGHTS ACT', 'Public spaces, schools & jobs\n(Did NOT ban literacy tests!)', { fill: 'rgba(56,189,248,0.16)', stroke: HST9.sky, tCol: '#38BDF8', sCol: '#F8FAFC', tSize: 17.5, sSize: 14 });
  const box65 = ep5Box(ledG, 12, 20, 304, 132, '1965 · VOTING RIGHTS ACT', 'Outlawed literacy tests &\nsent federal registrars!', { fill: 'rgba(86,214,155,0.16)', stroke: HST9.good, tCol: '#56D69B', sCol: '#F8FAFC', tSize: 17.5, sSize: 14 });
  const lawStamp = hst9Stamp(d.fg, 'CHECK THE LAW!', '#EF4444');

  // 4. Seal confessional ('seal1') — Grassroots network beyond MLK alone
  const sealG = ep5Panel(d.fg, 696, 376, 'SEAL’S GRASSROOTS FACT-CHECK', HST9.violet);
  ep5Box(sealG, -314, -108, 628, 86, 'ROSA PARKS WAS A TRAINED NAACP SECRETARY!', 'Backed by Jo Ann Robinson’s Women’s Political Council (WPC)', { fill: 'rgba(86,214,155,0.16)', stroke: HST9.good, tCol: '#56D69B', sCol: '#FFFFFF', tSize: 17.5, sSize: 14.5 });
  const g1 = ep5Box(sealG, -314, -2, 198, 152, 'NAACP & WPC', 'Courts + leaflets +\nMontgomery boycott', { stroke: HST9.gold, tCol: '#FFE45C', tSize: 16.5, sSize: 13.5 });
  const g2 = ep5Box(sealG, -99, -2, 198, 152, 'SNCC (1960)', 'Student sit-ins &\nvoter drives (Ella Baker)', { stroke: HST9.sky, tCol: '#38BDF8', tSize: 16.5, sSize: 13.5 });
  const g3 = ep5Box(sealG, 116, -2, 198, 152, 'CORE (1961)', 'Interracial Freedom\nRides across the South', { stroke: HST9.violet, tCol: '#C4B5FD', tSize: 16.5, sSize: 13.5 });

  // 5. Lens confessional ('lens1') — Malcolm X nuance & Northern de facto reality
  const lensG = ep5Panel(d.fg, 696, 376, 'LENS: NO CARTOON STEREOTYPES!', HST9.sky);
  ep5Box(lensG, -316, -108, 304, 258, 'MALCOLM X (1925–65)', '• Advocated self-defence,\n  NOT unprovoked attacks\n• 1964 Hajj to Mecca:\n  open to multiracial\n  solidarity against racism!', { fill: 'rgba(56,189,248,0.12)', stroke: HST9.sky, tCol: '#38BDF8', sCol: '#F8FAFC', tSize: 17.5, sSize: 14.5 });
  ep5Box(lensG, 12, -108, 304, 258, 'NOT FINISHED IN 1965!', '• Northern & Western\n  de facto poverty & slums\n• Watts (1965) & Detroit\n  (1967) urban uprisings\n• Kerner Report (1968)', { fill: 'rgba(245,183,49,0.14)', stroke: HST9.gold, tCol: '#FFE45C', sCol: '#F8FAFC', tSize: 17.5, sSize: 14.5 });

  // 6. Mr Hall roadmap ('hall1')
  const cHall = hst9Card(d.fg,
    '**ROOM H4 INVESTIGATION (1954–1968):**\n•  **Courts**: Jim Crow, **Brown (1954)** & **Little Rock Nine (1957)**\n•  **Direct Action**: **381-day Montgomery**, Sit-Ins, Freedom Rides & **Birmingham**\n•  **Federal Laws**: **1964 Civil Rights Act** vs **1965 Voting Rights Act**\n•  **Black Power & 1968**: **Malcolm X**, Panthers, **Kerner** & essay skills!',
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
    // Ledger <2% bar + 1964/1965 reveal + stamp
    attr(intBar, 'width', 28 * P(t, mid('ledger1', 0.12), 0.5, easeOut));
    op(box64, P(t, mid('ledger1', 0.36), 0.25, pop));
    op(box65, P(t, mid('ledger1', 0.54), 0.25, pop));
    const stOn = t >= mid('ledger1', 0.62) && t < end('ledger1') + 0.15;
    op(lawStamp, stOn ? 1 : 0);
    if (stOn) { tr(lawStamp, 975, 224, 0.38); lawStamp.set(P(t, mid('ledger1', 0.62), 0.3, linear)); }
    // Seal 3 grassroots boxes pop sequentially
    op(g1, P(t, mid('seal1', 0.20), 0.25, pop));
    op(g2, P(t, mid('seal1', 0.46), 0.25, pop));
    op(g3, P(t, mid('seal1', 0.66), 0.25, pop));
  };
});
