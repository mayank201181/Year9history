/* Scene 0: Cold open (no card).
   Room H4 establishing shot with 4 Indian Independence Blunders alert ->
   Meera unveils her chaotic exhibition board ->
   SHOWPIECE: Ledger expands the 17-year bridge (1930 -> Aug 1947) & stamps 1940 NOT 1906! ->
   Seal busts passive-protest & men-only myths with active Satyagraha & Sarojini Naidu ->
   Lens unveils multi-causal scale (Gandhi + WWII/Attlee/Mutiny) & Radcliffe's 5-week rush ->
   Mr Hall sets the episode roadmap -> FOOTNOTE FILES Episode 4 title card with full cast. */
scene('cold', S => {
  const { at, end, mid } = S;
  const d = hst9Director(S);

  d.add('room', hst9Room(d.bg));
  d.add('title', hst9Title(d.bg, 'Episode 4: A Handful of Salt'), (t, g) => g.set(clamp((t - at('title')) / 1.3)));

  d.who('meera'); d.who('mr_hall'); d.who('ledger'); d.who('lens9'); d.who('seal');

  // 1. Establishing shot ('open')
  const cAlert = hst9Card(d.fg,
    '**ARCHIVE AUDIT — FOUR CLASSIC 1947 MYTHS:**\n1.  Claiming **1930 Salt March** won instant freedom passively   ✗\n2.  Thinking **only men** joined Gandhi’s campaigns   ✗\n3.  Dating the **Pakistan demand** to **1906** instead of **1940**   ✗\n4.  Believing Britain spent **years** planning peaceful borders   ✗',
    { w: 710, size: 22, stroke: HST9.bad, tab: 'ROOM H4 · ARCHIVE ALERT', tabCol: '#DC2626', boldFill: '#FFE45C' });
  const loc = chip(d.fg, 'Room H4 · Year 9 History Archive Studio · Singapore', { size: 21, fill: 'rgba(28,20,38,0.94)', stroke: HST9.gold, sw: 3, color: '#FFFFFF' });

  // 2. Meera's chaotic exhibition board ('meera1')
  const meeraG = ep4Panel(d.fg, 696, 376, 'MEERA’S “INDIAN INDEPENDENCE” BOARD', HST9.gold);
  E('rect', { x: -318, y: -112, width: 636, height: 268, rx: 14, fill: 'rgba(146,64,14,0.22)', stroke: '#B45309', 'stroke-width': 2.5 }, meeraG);
  ep4Box(meeraG, -298, -94, 286, 108, '“PASSIVE & INSTANT 1930!” ✗', 'Gandhi waited → Britain left?!', { fill: 'rgba(239,68,68,0.20)', stroke: HST9.bad, tCol: '#FCA5A5', sCol: '#FECACA', tSize: 16.5, sSize: 14 });
  ep4Box(meeraG, 12, -94, 286, 108, '“ONLY MEN MARCHED!” ✗', 'Zero women on the Salt March?!', { fill: 'rgba(239,68,68,0.20)', stroke: HST9.bad, tCol: '#FCA5A5', sCol: '#FECACA', tSize: 17, sSize: 14 });
  ep4Box(meeraG, -298, 30, 286, 108, '“PAKISTAN DEMAND: 1906!” ✗', 'Wanted Partition on day one?!', { fill: 'rgba(239,68,68,0.20)', stroke: HST9.bad, tCol: '#FCA5A5', sCol: '#FECACA', tSize: 16.5, sSize: 14 });
  ep4Box(meeraG, 12, 30, 286, 108, '“YEARS OF BORDER PLANS!” ✗', 'Calm, careful 1947 handover?!', { fill: 'rgba(239,68,68,0.20)', stroke: HST9.bad, tCol: '#FCA5A5', sCol: '#FECACA', tSize: 16.5, sSize: 14 });
  E('line', { x1: -12, y1: -40, x2: 12, y2: 84, stroke: '#EF4444', 'stroke-width': 3, 'stroke-dasharray': '6 5' }, meeraG);
  E('line', { x1: -12, y1: 84, x2: 12, y2: -40, stroke: '#EF4444', 'stroke-width': 3, 'stroke-dasharray': '6 5' }, meeraG);

  // 3. SHOWPIECE: Ledger confessional ('ledger1') — 17-year gap + 1940 NOT 1906!
  const ledG = ep4Panel(d.fg, 696, 376, 'LEDGER’S TIMELINE EMERGENCY!', HST9.bad);
  // Top: 17-year bridge 1930 -> 1947
  E('rect', { x: -314, y: -112, width: 628, height: 126, rx: 14, fill: 'rgba(245,183,49,0.12)', stroke: HST9.gold, 'stroke-width': 2.5 }, ledG);
  ep4Box(ledG, -296, -92, 158, 86, 'APRIL 1930', 'Salt March\n(talks only)', { fill: 'rgba(15,23,42,0.92)', stroke: HST9.sky, tCol: '#38BDF8', tSize: 16.5, sSize: 13 });
  const gapArr = arrow(ledG, -130, -49, 130, -49, { color: HST9.gold, width: 6, head: 14 });
  T(ledG, 0, -68, '17 MORE YEARS!', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(ledG, 0, -18, 'British Raj stayed until 1947', { size: 14.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
  ep4Box(ledG, 138, -92, 158, 86, 'AUG 1947', 'Independence\n& Partition', { fill: 'rgba(15,23,42,0.92)', stroke: HST9.good, tCol: '#56D69B', tSize: 16.5, sSize: 13 });

  // Bottom: 1906 vs 1940 Lahore Resolution
  E('rect', { x: -314, y: 32, width: 294, height: 122, rx: 14, fill: 'rgba(239,68,68,0.14)', stroke: HST9.bad, 'stroke-width': 2.5 }, ledG);
  T(ledG, -167, 68, '1906 · MUSLIM LEAGUE', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  const strike1906 = strike(ledG, -278, 96, -56, '#FF6B6B');
  T(ledG, -167, 102, 'Partition demand?', { size: 16, weight: 700, anchor: 'middle', fill: '#FECACA', font: FB });
  T(ledG, -167, 134, 'Founded to protect rights!', { size: 14.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });

  E('rect', { x: 20, y: 32, width: 294, height: 122, rx: 14, fill: 'rgba(86,214,155,0.14)', stroke: HST9.good, 'stroke-width': 2.5 }, ledG);
  T(ledG, 167, 68, '1940 · LAHORE RESOLUTION', { size: 16.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(ledG, 167, 104, 'Formal call for PAKISTAN', { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(ledG, 167, 134, '34 years after 1906!', { size: 14.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });

  const dateStamp = hst9Stamp(d.fg, '1940 NOT 1906!', '#EF4444');

  // 4. Seal confessional ('seal1') — Active Satyagraha + Women marchers
  const sealG = ep4Panel(d.fg, 696, 376, 'SEAL’S SATYAGRAHA FACT-CHECK', HST9.violet);
  E('rect', { x: -316, y: -108, width: 300, height: 262, rx: 14, fill: 'rgba(86,214,155,0.12)', stroke: HST9.good, 'stroke-width': 2.5 }, sealG);
  T(sealG, -166, -74, 'SATYAGRAHA = ACTIVE!', { size: 17.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  ep4Box(sealG, -294, -52, 256, 56, '“TRUTH-FORCE”', 'NOT passive waiting!', { fill: 'rgba(15,23,42,0.9)', stroke: HST9.good, tCol: '#FFE45C', sCol: '#56D69B', tSize: 16, sSize: 13.5 });
  ep4Box(sealG, -294, 18, 256, 118, 'ACTIVE RESISTANCE:', 'Break unjust laws openly\nBoycott cloth · Accept arrest\nExpose colonial brutality!', { fill: 'rgba(15,23,42,0.9)', stroke: HST9.gold, tCol: '#FFFFFF', sCol: '#CBD5E1', tSize: 15, sSize: 13 });

  E('rect', { x: 16, y: -108, width: 300, height: 262, rx: 14, fill: 'rgba(240,106,138,0.12)', stroke: HST9.rose, 'stroke-width': 2.5 }, sealG);
  T(sealG, 166, -74, 'TENS OF THOUSANDS OF WOMEN', { size: 15.5, weight: 800, anchor: 'middle', fill: '#F06A8A' });
  ep4Box(sealG, 38, -52, 256, 56, 'SAROJINI NAIDU', 'Led Salt & Dharasana action', { fill: 'rgba(15,23,42,0.9)', stroke: HST9.rose, tCol: '#FFE45C', sCol: '#F8FAFC', tSize: 15.5, sSize: 13 });
  ep4Box(sealG, 38, 18, 256, 56, 'KAMALADEVI CHATTOPADHYAY', 'Picketed cloth & made salt', { fill: 'rgba(15,23,42,0.9)', stroke: HST9.rose, tCol: '#FFE45C', sCol: '#F8FAFC', tSize: 13.5, sSize: 13 });
  T(sealG, 166, 108, 'Marched, boiled seawater &', { size: 14.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(sealG, 166, 132, 'braved arrest across India!', { size: 14.5, weight: 700, anchor: 'middle', fill: '#56D69B', font: FB });

  // 5. Lens confessional ('lens1') — Multi-causal scale + 5-week Radcliffe rush
  const lensG = ep4Panel(d.fg, 696, 376, 'LENS: MULTI-CAUSAL REALITY CHECK', HST9.sky);
  E('rect', { x: -316, y: -108, width: 312, height: 262, rx: 14, fill: 'rgba(167,139,250,0.12)', stroke: HST9.violet, 'stroke-width': 2.5 }, lensG);
  T(lensG, -160, -76, 'NOT “GANDHI ALONE”!', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const scale = ep4Scale(lensG, 'SATYAGRAHA', 'WWII + ATTLEE', '#22C55E', '#38BDF8'); tr(scale, -160, 18);
  T(lensG, -160, 114, 'WWII debt · Attlee (1945)', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(lensG, -160, 138, '+ 1946 Military Unrest!', { size: 14.5, weight: 700, anchor: 'middle', fill: '#56D69B', font: FB });

  E('rect', { x: 14, y: -108, width: 302, height: 262, rx: 14, fill: 'rgba(239,68,68,0.12)', stroke: HST9.bad, 'stroke-width': 2.5 }, lensG);
  T(lensG, 165, -76, '1947 BORDERS: RUSHED!', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  ep4Box(lensG, 36, -50, 258, 72, 'SIR CYRIL RADCLIFFE', 'Never visited India!\nGiven barely 5 WEEKS!', { fill: 'rgba(15,23,42,0.92)', stroke: HST9.bad, tCol: '#FFE45C', sCol: '#FCA5A5', tSize: 16, sSize: 13.5 });
  ep4Box(lensG, 36, 38, 258, 96, 'MOUNTBATTEN RUSH:', 'Exit moved 10 months early\nBorder kept secret until\n17 Aug (2 days AFTER!)', { fill: 'rgba(15,23,42,0.92)', stroke: HST9.gold, tCol: '#56D69B', sCol: '#F8FAFC', tSize: 15, sSize: 13 });

  // 6. Mr Hall roadmap ('hall1')
  const cHall = hst9Card(d.fg,
    '**REBUILDING MEERA’S 1947 BOARD — ROOM H4 PLAN:**\n•  **Raj & 1919**: WWI service, Rowlatt Acts & **Amritsar**\n•  **Satyagraha**: **240-mile Salt March** & lose–lose dilemma\n•  **WWII & 1942–46**: Quit India, Nehru, Jinnah, Bose, **Attlee**, RIN\n•  **1947 Partition & Verdict**: Radcliffe Line + balanced judgement!',
    { w: 676, size: 21, stroke: HST9.good, tab: 'ROOM H4 MISSION', tabCol: '#0F766E', boldFill: '#56D69B' });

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
    gapArr.set(P(t, mid('ledger1', 0.14), 0.5, easeOut));
    strike1906.set(P(t, mid('ledger1', 0.46), 0.3, easeOut));
    const stOn = t >= mid('ledger1', 0.62) && t < end('ledger1') + 0.15;
    op(dateStamp, stOn ? 1 : 0);
    if (stOn) { tr(dateStamp, 770, 382, 0.36); dateStamp.set(P(t, mid('ledger1', 0.62), 0.32, linear)); }
    scale.tilt(Math.sin(t * 2.2) * 8);
  };
});
