/* Scene 0: Cold open (no card).
   Room H4 quiet establishing shot with memorial candle ->
   Meera checks 4 draft Year 9 revision cards ->
   SHOWPIECE: Ledger unfolds step-by-step chronology (pre-1933 -> 1933-39 -> 1941 -> Jan 1942 Wannsee) ->
   Seal separates Concentration Camps (1933) vs Extermination Camps (1941-45) ->
   Lens replaces the passive-victim myth with Armed + Spiritual Resistance ->
   Mr Hall frames the full human cost & historical scope (1933-1945) ->
   FOOTNOTE FILES Episode 3 title card with full cast. */
scene('cold', S => {
  const { at, end, mid } = S;
  const d = hst9Director(S);

  d.add('room', hst9Room(d.bg));
  d.add('title', hst9Title(d.bg, 'Episode 3: Persecution, Resistance & Memory'), (t, g) => g.set(clamp((t - at('title')) / 1.3)));

  d.who('meera'); d.who('mr_hall'); d.who('ledger'); d.who('lens9'); d.who('seal');

  // 1. Establishing shot ('open') — sober documentary framing + candle
  const openP = ep3Panel(d.fg, 700, 340, 'ROOM H4 · DOCUMENTARY ARCHIVE SESSION', HST9.gold);
  const openCandle = ep3Candle(openP, 0.92); tr(openCandle, -248, 22);
  T(openP, 48, -56, 'THE HOLOCAUST (SHOAH)', { size: 28, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(openP, 48, -14, 'Hebrew: Shoah — “Catastrophe”', { size: 19, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  ep3Box(openP, -162, 16, 424, 108, 'STUDYING THIS HISTORY WITH CARE', 'Accuracy · Evidence · Respectful Memory\nTracing persecution, resistance, rescue & justice', {
    fill: 'rgba(56,189,248,0.12)', stroke: HST9.sky, tCol: '#38BDF8', sCol: '#F8FAFC', tSize: 17, sSize: 14.5,
  });
  const loc = chip(d.fg, 'Room H4 · Year 9 History Archive Studio · Singapore', { size: 21, fill: 'rgba(28,20,38,0.94)', stroke: HST9.gold, sw: 3, color: '#FFFFFF' });

  // 2. Meera's 4 draft revision cards ('meera1')
  const meeraG = ep3Panel(d.fg, 700, 376, 'MEERA’S FOUR DRAFT REVISION CARDS TO AUDIT', HST9.gold);
  ep3Box(meeraG, -316, -98, 304, 112, 'CARD 1 · 1933 START?', 'Did Hitler invent antisemitism\nin 1933 with instant death camps?', {
    fill: 'rgba(245,183,49,0.14)', stroke: HST9.gold, tCol: '#FFE45C', sCol: '#F8FAFC', tSize: 16.5, sSize: 14,
  });
  ep3Box(meeraG, 12, -98, 304, 112, 'CARD 2 · WANNSEE 1942?', 'Did the Wannsee Conference\nstart mass murder in 1942?', {
    fill: 'rgba(245,183,49,0.14)', stroke: HST9.gold, tCol: '#FFE45C', sCol: '#F8FAFC', tSize: 16.5, sSize: 14,
  });
  ep3Box(meeraG, -316, 34, 304, 112, 'CARD 3 · ONE CAMP TYPE?', 'Were concentration camps and\nextermination camps identical?', {
    fill: 'rgba(245,183,49,0.14)', stroke: HST9.gold, tCol: '#FFE45C', sCol: '#F8FAFC', tSize: 16.5, sSize: 14,
  });
  ep3Box(meeraG, 12, 34, 304, 112, 'CARD 4 · RESISTANCE?', 'Is it true that victims never\nresisted Nazi persecution?', {
    fill: 'rgba(245,183,49,0.14)', stroke: HST9.gold, tCol: '#FFE45C', sCol: '#F8FAFC', tSize: 16.5, sSize: 14,
  });

  // 3. SHOWPIECE: Ledger chronological audit ('ledger1')
  const ledG = ep3Panel(d.fg, 700, 376, 'CHRONOLOGY CHECK: GRADUAL ESCALATION', HST9.sky);
  E('rect', { x: -316, y: -102, width: 632, height: 64, rx: 12, fill: 'rgba(239,68,68,0.16)', stroke: HST9.bad, 'stroke-width': 2.5 }, ledG);
  T(ledG, 0, -64, '“Invented in 1933 → instant death camps”', { size: 19, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  const strikeMyth = strike(ledG, -230, -70, 230, '#FF6B6B');

  const st1 = ep3Box(ledG, -316, -12, 146, 152, 'PRE-1933', 'Centuries of\nEuropean\nantisemitism', {
    fill: 'rgba(148,163,184,0.14)', stroke: '#94A3B8', tCol: '#E2E8F0', sCol: '#CBD5E1', tSize: 16, sSize: 13.5,
  });
  const st2 = ep3Box(ledG, -154, -12, 146, 152, '1933–1939', '400+ laws,\nNuremberg &\nKristallnacht', {
    fill: 'rgba(245,183,49,0.14)', stroke: HST9.gold, tCol: '#FFE45C', sCol: '#F8FAFC', tSize: 16, sSize: 13.5,
  });
  const st3 = ep3Box(ledG, 8, -12, 146, 152, '1941', 'Mass shootings\n& Chełmno\ngassings begin', {
    fill: 'rgba(239,68,68,0.16)', stroke: HST9.bad, tCol: '#FCA5A5', sCol: '#F8FAFC', tSize: 16, sSize: 13.5,
  });
  const st4 = ep3Box(ledG, 170, -12, 146, 152, 'JAN 1942', 'Wannsee\ncoordinated\nrail logistics', {
    fill: 'rgba(56,189,248,0.16)', stroke: HST9.sky, tCol: '#38BDF8', sCol: '#FFFFFF', tSize: 16, sSize: 13.5,
  });
  const arr1 = arrow(ledG, -170, 64, -154, 64, { color: HST9.gold, width: 4, head: 9 });
  const arr2 = arrow(ledG, -8, 64, 8, 64, { color: HST9.gold, width: 4, head: 9 });
  const arr3 = arrow(ledG, 154, 64, 170, 64, { color: HST9.sky, width: 4, head: 9 });

  // 4. Seal camp-system separation ('seal1')
  const sealG = ep3Panel(d.fg, 700, 376, 'DISTINCTION: TWO DIFFERENT CAMP SYSTEMS', HST9.violet);
  ep3Box(sealG, -316, -98, 300, 244, 'CONCENTRATION CAMPS', 'Opened from 1933\n(e.g. Dachau, Buchenwald)\n\nBuilt for political detention,\nterror & forced labour', {
    fill: 'rgba(245,183,49,0.14)', stroke: HST9.gold, tCol: '#FFE45C', sCol: '#F8FAFC', tSize: 17.5, sSize: 15,
  });
  ep3Box(sealG, 16, -98, 300, 244, 'EXTERMINATION CAMPS', 'Built 1941–1945 in Poland\n(e.g. Treblinka, Auschwitz-Birkenau)\n\nBuilt specifically for industrial\nmass murder via gas chambers', {
    fill: 'rgba(239,68,68,0.18)', stroke: HST9.bad, tCol: '#FCA5A5', sCol: '#FFFFFF', tSize: 17.5, sSize: 15,
  });

  // 5. Lens resistance fact-check ('lens1')
  const lensG = ep3Panel(d.fg, 700, 376, 'RESTORING HUMAN AGENCY: RESISTANCE', HST9.good);
  ep3Box(lensG, -316, -102, 632, 64, 'MYTH CORRECTED: VICTIMS RESISTED AGAINST EXTREME TERROR', 'Starvation, scarce weapons & brutal reprisals never erased defiance', {
    fill: 'rgba(86,214,155,0.14)', stroke: HST9.good, tCol: '#56D69B', sCol: '#E2E8F0', tSize: 16.5, sSize: 13.5,
  });
  const resL = ep3Box(lensG, -316, -16, 302, 162, 'ARMED RESISTANCE', 'Warsaw Ghetto Uprising (1943)\nCamp revolts: Treblinka,\nSobibór & Auschwitz-Birkenau\nForest partisans across Europe', {
    fill: 'rgba(56,189,248,0.14)', stroke: HST9.sky, tCol: '#38BDF8', sCol: '#FFFFFF', tSize: 17, sSize: 14,
  });
  const resR = ep3Box(lensG, 14, -16, 302, 162, 'SPIRITUAL & DOCUMENTARY', 'Oyneg Shabes archive buried\nin milk cans (Warsaw Ghetto)\nSecret schools, prayers, music\n& personal diaries (Anne Frank)', {
    fill: 'rgba(167,139,250,0.14)', stroke: HST9.violet, tCol: '#C4B5FD', sCol: '#FFFFFF', tSize: 17, sSize: 14,
  });

  // 6. Mr Hall scope card ('hall1')
  const hallG = ep3Panel(d.fg, 670, 356, 'THE HOLOCAUST (1933–1945): HISTORICAL SCOPE', HST9.gold);
  ep3Box(hallG, -306, -98, 612, 92, 'SIX MILLION EUROPEAN JEWS MURDERED', 'Systematic, state-sponsored genocide by Nazi Germany & collaborators', {
    fill: 'rgba(239,68,68,0.16)', stroke: HST9.bad, tCol: '#FFE45C', sCol: '#FFFFFF', tSize: 19, sSize: 15,
  });
  ep3Box(hallG, -306, 12, 612, 134, 'OTHER TARGETED GROUPS PERSECUTED & MURDERED', 'Roma & Sinti · People with disabilities (Aktion T4) · Soviet POWs\nPolish civilians · Political opponents · Jehovah’s Witnesses · Gay men\n\nToday’s focus: Ideology → Escalation → Final Solution → Resistance → Justice', {
    fill: 'rgba(30,41,59,0.92)', stroke: HST9.sky, tCol: '#38BDF8', sCol: '#E2E8F0', tSize: 16.5, sSize: 14,
  });

  /* Shots — calm, respectful documentary moods */
  d.shot(0, { set: 'room', cam: [1, 1.02, 660, 320] })
    .shot(at('meera1') - 0.05, { set: 'room', cast: { meera: { x: 200, y: 455, s: 0.94, mood: 'neutral' } } })
    .shot(at('ledger1') - 0.05, { conf: 'ledger', cast: { ledger: { x: 245, y: 425, s: 0.98, mood: 'neutral' } } })
    .shot(at('seal1') - 0.05, { conf: 'seal', cast: { seal: { x: 245, y: 425, s: 0.98, mood: 'neutral' } } })
    .shot(at('lens1') - 0.05, { conf: 'lens9', cast: { lens9: { x: 245, y: 425, s: 0.98, mood: 'neutral' } } })
    .shot(at('hall1') - 0.05, { set: 'room', cast: { mr_hall: { x: 195, y: 465, s: 0.92, mood: 'sad' }, meera: { x: 1068, y: 475, s: 0.74, mood: 'sad' } } })
    .shot(at('title') - 0.05, { set: 'title', cast: {
      meera: { x: 200, y: 615, s: 0.44, mood: 'neutral' },
      mr_hall: { x: 400, y: 615, s: 0.44, mood: 'neutral' },
      ledger: { x: 600, y: 610, s: 0.44, mood: 'neutral' },
      lens9: { x: 800, y: 610, s: 0.44, mood: 'neutral' },
      seal: { x: 1000, y: 610, s: 0.44, mood: 'neutral' },
    } });

  d.lower('meera', at('meera1') + 0.08, 2.7);
  d.lower('ledger', at('ledger1') + 0.08, 2.7);
  d.lower('seal', at('seal1') + 0.08, 2.7);
  d.lower('lens9', at('lens1') + 0.08, 2.7);
  d.lower('mr_hall', at('hall1') + 0.08, 2.7);

  d.pop(openP, at('open') + 0.08, end('open') + 0.15, 650, 295);
  d.pop(loc, at('open') + 0.16, end('open') + 0.18, 650, 515);
  d.pop(meeraG, at('meera1') + 0.08, end('meera1') + 0.15, 765, 352);
  d.pop(ledG, at('ledger1') + 0.06, end('ledger1') + 0.15, 770, 352);
  d.pop(sealG, at('seal1') + 0.06, end('seal1') + 0.15, 770, 352);
  d.pop(lensG, at('lens1') + 0.06, end('lens1') + 0.15, 770, 352);
  d.pop(hallG, at('hall1') + 0.08, end('hall1') + 0.15, 635, 352);

  const blackout = E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: '#000000' }, d.hud);
  return t => {
    d.upd(t);
    op(blackout, 1 - P(t, 0, 0.45, linear));
    openCandle.upd(t);
    strikeMyth.set(P(t, mid('ledger1', 0.06), 0.28, easeOut));
    op(st1, P(t, mid('ledger1', 0.10), 0.22, pop));
    arr1.set(P(t, mid('ledger1', 0.20), 0.20, easeOut));
    op(st2, P(t, mid('ledger1', 0.25), 0.22, pop));
    arr2.set(P(t, mid('ledger1', 0.38), 0.20, easeOut));
    op(st3, P(t, mid('ledger1', 0.43), 0.22, pop));
    arr3.set(P(t, mid('ledger1', 0.54), 0.20, easeOut));
    op(st4, P(t, mid('ledger1', 0.58), 0.22, pop));
    op(resL, P(t, mid('lens1', 0.24), 0.28, pop));
    op(resR, P(t, mid('lens1', 0.54), 0.28, pop));
  };
});
