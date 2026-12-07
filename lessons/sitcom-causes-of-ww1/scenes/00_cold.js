/* Scene 0: Cold open (no card).
   Room H4 establishing shot with 4 WWI Blunders alert ->
   Meera unveils her chaotic "1918 World War One Corkboard" ->
   SHOWPIECE: Ledger flips 1918 to 1914 with a red stamp & expands the 37-day Sarajevo-to-August calendar ->
   Seal pulls Italy off the 1914 battlefield & corrects the Triple Entente myth ->
   Lens flips 29-17 Dreadnoughts & balances Fischer vs Clark on an animated scale ->
   Mr Hall sets the 3 lenses + MAIN roadmap -> FOOTNOTE FILES Episode 1 title card with full cast. */
scene('cold', S => {
  const { at, end, mid } = S;
  const d = hst9Director(S);

  d.add('room', hst9Room(d.bg));
  d.add('title', hst9Title(d.bg, 'Episode 1: The Powder Keg of 1914'), (t, g) => g.set(clamp((t - at('title')) / 1.3)));

  d.who('meera'); d.who('mr_hall'); d.who('ledger'); d.who('lens9'); d.who('seal');

  // 1. Establishing shot ('open')
  const cAlert = hst9Card(d.fg,
    '**ARCHIVE AUDIT — FOUR CLASSIC 1914 BLUNDERS:**\n1.  Dating the start of WWI to **1918** (instant war after Sarajevo)   ✗\n2.  Putting **Italy** with Germany in 1914 & calling the Entente binding   ✗\n3.  Claiming **Germany won** the HMS Dreadnought naval race   ✗\n4.  Pinning a **100% single-villain** blame sticker on Germany   ✗',
    { w: 710, size: 22, stroke: HST9.bad, tab: 'ROOM H4 · ARCHIVE ALERT', tabCol: '#DC2626', boldFill: '#FFE45C' });
  const loc = chip(d.fg, 'Room H4 · Year 9 History Archive Studio · Singapore', { size: 21, fill: 'rgba(28,20,38,0.94)', stroke: HST9.gold, sw: 3, color: '#FFFFFF' });

  // 2. Meera's chaotic corkboard ('meera1')
  const meeraG = ep1Panel(d.fg, 696, 376, 'MEERA’S “1918 WORLD WAR ONE” CORKBOARD', HST9.gold);
  // Cork texture card inside
  E('rect', { x: -318, y: -112, width: 636, height: 268, rx: 14, fill: 'rgba(146,64,14,0.22)', stroke: '#B45309', 'stroke-width': 2.5 }, meeraG);
  // Four chaotic sticky notes
  ep1Box(meeraG, -298, -94, 286, 108, '“STARTED IN 1918!” ✗', 'Sarajevo bullet → war next day?!', { fill: 'rgba(239,68,68,0.20)', stroke: HST9.bad, tCol: '#FCA5A5', sCol: '#FECACA', tSize: 18, sSize: 14 });
  ep1Box(meeraG, 12, -94, 286, 108, '“ITALY + BINDING ENTENTE” ✗', 'Italy fought Germany’s side?!', { fill: 'rgba(239,68,68,0.20)', stroke: HST9.bad, tCol: '#FCA5A5', sCol: '#FECACA', tSize: 17, sSize: 14 });
  ep1Box(meeraG, -298, 30, 286, 108, '“GERMANY WON SEA RACE” ✗', 'More Dreadnoughts than Britain?!', { fill: 'rgba(239,68,68,0.20)', stroke: HST9.bad, tCol: '#FCA5A5', sCol: '#FECACA', tSize: 17, sSize: 14 });
  ep1Box(meeraG, 12, 30, 286, 108, '“100% GERMANY ALONE!” ✗', 'Zero debate among historians?!', { fill: 'rgba(239,68,68,0.20)', stroke: HST9.bad, tCol: '#FCA5A5', sCol: '#FECACA', tSize: 17, sSize: 14 });
  // Red yarn cross
  E('line', { x1: -12, y1: -40, x2: 12, y2: 84, stroke: '#EF4444', 'stroke-width': 3, 'stroke-dasharray': '6 5' }, meeraG);
  E('line', { x1: -12, y1: 84, x2: 12, y2: -40, stroke: '#EF4444', 'stroke-width': 3, 'stroke-dasharray': '6 5' }, meeraG);

  // 3. SHOWPIECE: Ledger confessional ('ledger1') — 1914 vs 1918 + 37-day calendar strip
  const ledG = ep1Panel(d.fg, 696, 376, 'LEDGER’S TIMELINE EMERGENCY!', HST9.bad);
  E('rect', { x: -314, y: -108, width: 294, height: 112, rx: 14, fill: 'rgba(239,68,68,0.16)', stroke: HST9.bad, 'stroke-width': 2.5 }, ledG);
  T(ledG, -167, -64, '1918 = END OF WWI', { size: 22, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  const strike1918 = strike(ledG, -280, -72, -55, '#FF6B6B');
  T(ledG, -167, -26, 'NOT the start of the war!', { size: 16, weight: 700, anchor: 'middle', fill: '#FECACA', font: FB });

  E('rect', { x: 20, y: -108, width: 294, height: 112, rx: 14, fill: 'rgba(86,214,155,0.16)', stroke: HST9.good, 'stroke-width': 2.5 }, ledG);
  T(ledG, 167, -64, 'AUGUST 1914 = START!', { size: 22, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(ledG, 167, -26, 'Britain entered 4 Aug 1914', { size: 16, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });

  // 37-day timeline bridge
  E('rect', { x: -314, y: 20, width: 628, height: 138, rx: 14, fill: 'rgba(245,183,49,0.12)', stroke: HST9.gold, 'stroke-width': 2.5 }, ledG);
  ep1Box(ledG, -296, 36, 152, 74, '28 JUNE 1914', 'Sarajevo shooting', { fill: 'rgba(15,23,42,0.9)', stroke: HST9.sky, tCol: '#38BDF8', tSize: 16.5, sSize: 13 });
  const daysArr = arrow(ledG, -134, 74, 134, 74, { color: HST9.gold, width: 6, head: 14 });
  T(ledG, 0, 56, '37 DAYS (5 WEEKS!)', { size: 18.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(ledG, 0, 140, 'The July Crisis escalated step by step — NOT instant war!', { size: 15, weight: 800, anchor: 'middle', fill: '#F8FAFC', font: FB });
  ep1Box(ledG, 144, 36, 152, 74, '4 AUG 1914', 'Britain declares war', { fill: 'rgba(15,23,42,0.9)', stroke: HST9.bad, tCol: '#FCA5A5', tSize: 16.5, sSize: 13 });

  const dateStamp = hst9Stamp(d.fg, '1914 NOT 1918!', '#EF4444');

  // 4. Seal confessional ('seal1') — Italy neutral + Entente loose understanding
  const sealG = ep1Panel(d.fg, 696, 376, 'SEAL’S TREATY FACT-CHECK', HST9.violet);
  E('rect', { x: -316, y: -108, width: 300, height: 262, rx: 14, fill: 'rgba(239,68,68,0.12)', stroke: HST9.bad, 'stroke-width': 2.5 }, sealG);
  T(sealG, -166, -74, 'TRIPLE ALLIANCE (1882)', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  ep1Box(sealG, -294, -52, 256, 46, 'Germany + Austria-Hungary', null, { fill: 'rgba(15,23,42,0.9)', stroke: HST9.bad, tSize: 16 });
  const italyBox = ep1Box(sealG, -294, 12, 256, 62, 'ITALY · NEUTRAL IN 1914!', 'Joined the Allies in 1915', { fill: 'rgba(245,183,49,0.18)', stroke: HST9.gold, dash: '6 4', tCol: '#FFE45C', sCol: '#F8FAFC', tSize: 16, sSize: 14 });
  T(sealG, -166, 108, 'Escape clause: Austria', { size: 15, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(sealG, -166, 132, 'was the aggressor!', { size: 15, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  E('rect', { x: 16, y: -108, width: 300, height: 262, rx: 14, fill: 'rgba(56,189,248,0.12)', stroke: HST9.sky, 'stroke-width': 2.5 }, sealG);
  T(sealG, 166, -74, 'TRIPLE ENTENTE (1907)', { size: 17.5, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  ep1Box(sealG, 38, -52, 256, 46, 'Britain · France · Russia', null, { fill: 'rgba(15,23,42,0.9)', stroke: HST9.sky, tSize: 16 });
  ep1Box(sealG, 38, 12, 256, 62, '“FRIENDLY UNDERSTANDING”', 'NO automatic war treaty!', { fill: 'rgba(86,214,155,0.16)', stroke: HST9.good, tCol: '#56D69B', sCol: '#FFFFFF', tSize: 15.5, sSize: 14 });
  T(sealG, 166, 108, 'Legal trigger = 1839 Treaty', { size: 15, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(sealG, 166, 132, 'of London (Belgian neutrality)', { size: 15, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

  // 5. Lens confessional ('lens1') — Dreadnought 29-17 + Historiography scale
  const lensG = ep1Panel(d.fg, 696, 376, 'LENS: EVIDENCE & HISTORIOGRAPHY', HST9.sky);
  // Left: Dreadnought score
  E('rect', { x: -316, y: -108, width: 292, height: 262, rx: 14, fill: 'rgba(56,189,248,0.10)', stroke: HST9.sky, 'stroke-width': 2.5 }, lensG);
  T(lensG, -170, -76, 'DREADNOUGHTS (1914)', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const barUK = E('rect', { x: -268, y: 84, width: 64, height: 0, rx: 6, fill: '#38BDF8' }, lensG);
  const barDE = E('rect', { x: -136, y: 84, width: 64, height: 0, rx: 6, fill: '#EF4444' }, lensG);
  T(lensG, -236, 108, 'Britain', { size: 15, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(lensG, -104, 108, 'Germany', { size: 15, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  const lbl29 = T(lensG, -236, -42, '29', { size: 24, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  const lbl17 = T(lensG, -104, 10, '17', { size: 24, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(lensG, -170, 136, 'Britain WON 29–17!', { size: 16, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  // Right: Balance scale Fischer vs Clark
  E('rect', { x: -6, y: -108, width: 322, height: 262, rx: 14, fill: 'rgba(167,139,250,0.12)', stroke: HST9.violet, 'stroke-width': 2.5 }, lensG);
  T(lensG, 155, -76, 'WHO WAS MOST TO BLAME?', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const scale = ep1Scale(lensG); tr(scale, 155, 22);
  T(lensG, 155, 114, 'Fischer (1961) vs Clark (2012)', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(lensG, 155, 138, 'Weigh BOTH interpretations!', { size: 15, weight: 700, anchor: 'middle', fill: '#56D69B', font: FB });

  // 6. Mr Hall roadmap ('hall1')
  const cHall = hst9Card(d.fg,
    '**REBUILDING MEERA’S 1914 BOARD — ROOM H4 PLAN:**\n•  **Ideology & MAIN**: Weltpolitik, Nationalism, Two Armed Camps\n•  **Militarism**: HMS Dreadnought (29–17) & the **Schlieffen Plan**\n•  **Territory**: Alsace-Lorraine, Morocco (1905/11) & the Balkans\n•  **Flashpoint & Debate**: 37-Day **July Crisis** + **Fischer vs Clark**!',
    { w: 670, size: 21, stroke: HST9.good, tab: 'ROOM H4 MISSION', tabCol: '#0F766E', boldFill: '#56D69B' });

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
    // Ledger showpiece strike, 37-day arrow & stamp
    strike1918.set(P(t, mid('ledger1', 0.12), 0.3, easeOut));
    daysArr.set(P(t, mid('ledger1', 0.44), 0.55, easeOut));
    const stOn = t >= mid('ledger1', 0.56) && t < end('ledger1') + 0.15;
    op(dateStamp, stOn ? 1 : 0);
    if (stOn) { tr(dateStamp, 962, 248, 0.36); dateStamp.set(P(t, mid('ledger1', 0.56), 0.32, linear)); }
    // Seal Italy slide
    tr(italyBox, lerp(0, 8 * Math.sin(t * 3), P(t, mid('seal1', 0.15), 0.4, ease)), 0);
    // Lens bar grow + balance rock
    const bp = P(t, mid('lens1', 0.12), 0.65, easeOut);
    const hUK = 114 * bp, hDE = 67 * bp;
    attr(barUK, 'y', 84 - hUK); attr(barUK, 'height', hUK);
    attr(barDE, 'y', 84 - hDE); attr(barDE, 'height', hDE);
    op(lbl29, P(t, mid('lens1', 0.35), 0.25, pop));
    op(lbl17, P(t, mid('lens1', 0.42), 0.25, pop));
    scale.tilt(Math.sin(t * 2.2) * 8);
  };
});
