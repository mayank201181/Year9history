/* Scene 1: The British Raj & Amritsar (1919).
   1.3M WWI service discovery puzzle -> British Raj (1858) "Jewel in the Crown" hub ->
   INC (1885) vs All-India Muslim League (1906) -> Rowlatt Acts (March 1919) lock-down ->
   SHOWPIECE: Jallianwala Bagh (13 April 1919) walled-garden schematic ->
   Hunter Commission (379) vs Congress (1,000+) evidence bias bar chart ->
   House of Lords / Dyer fund & Tagore knighthood aftermath ->
   3-step 1919 causation chain -> Meera's lock-in card. */
scene('raj', S => {
  const { at, end, mid } = S;
  const d = hst9Director(S);

  d.add('room', hst9Room(d.bg));
  d.add('stage', hst9StageBg(d.bg));
  d.who('meera'); d.who('mr_hall'); d.who('ledger'); d.who('lens9'); d.who('seal');

  /* 1. Discovery Puzzle ('puzzle') */
  const puzP = ep4Panel(d.fg, 710, 440, 'DISCOVERY: WHY DID TRUST SHATTER IN 1919?', HST9.gold);
  ep4Box(puzP, -318, -134, 294, 152, 'WWI SERVICE (1914–18)', 'Over 1.3 MILLION Indian troops\n& labourers served Britain\n(~74,000 died)', { fill: 'rgba(56,189,248,0.14)', stroke: HST9.sky, tCol: '#38BDF8', sCol: '#F8FAFC', tSize: 17.5, sSize: 14 });
  const puzArr = arrow(puzP, -18, -58, 22, -58, { color: HST9.gold, width: 5, head: 12 });
  ep4Box(puzP, 26, -134, 292, 152, 'INDIAN HOPE IN 1918', 'Loyal wartime service\n& taxes would earn\nIndian self-government', { fill: 'rgba(86,214,155,0.14)', stroke: HST9.good, tCol: '#56D69B', sCol: '#F8FAFC', tSize: 17.5, sSize: 14 });
  const puzQ = ep4Box(puzP, -318, 42, 636, 144, 'BY LATE 1919: FAITH IN BRITISH RULE LAY IN RUINS!', 'Instead of meaningful self-rule, March & April 1919 delivered\nrepression without trial and gunfire in a walled garden...', { fill: 'rgba(239,68,68,0.16)', stroke: HST9.bad, tCol: '#FCA5A5', sCol: '#FFFFFF', tSize: 18, sSize: 15 });

  /* 2. British Raj (1858) "Jewel in the Crown" ('raj') */
  const rajP = ep4Panel(d.fg, 710, 440, 'THE BRITISH RAJ (1858): “JEWEL IN THE CROWN”', HST9.gold);
  ep4Box(rajP, -210, -136, 420, 62, 'DIRECT BRITISH CROWN RULE (1858)', 'Replaced East India Company after 1857 Rebellion', { fill: 'rgba(245,183,49,0.16)', stroke: HST9.gold, tCol: '#FFE45C', sCol: '#F8FAFC', tSize: 16.5, sSize: 13.5 });
  const pil1 = ep4Box(rajP, -318, -52, 304, 108, '1. RAW MATERIALS', 'Cotton, tea, jute & spices\nshipped to British industry', { fill: 'rgba(56,189,248,0.12)', stroke: HST9.sky, tCol: '#38BDF8', sCol: '#E2E8F0', tSize: 16.5, sSize: 13.5 });
  const pil2 = ep4Box(rajP, 14, -52, 304, 108, '2. CAPTIVE CLOTH MARKET', 'Lancashire factory cloth\nundermined Indian weavers', { fill: 'rgba(239,68,68,0.12)', stroke: HST9.bad, tCol: '#FCA5A5', sCol: '#E2E8F0', tSize: 16.5, sSize: 13.5 });
  const pil3 = ep4Box(rajP, -318, 76, 304, 108, '3. VAST TAX REVENUES', 'Indian taxes funded Raj\nrule & imperial wars', { fill: 'rgba(167,139,250,0.12)', stroke: HST9.violet, tCol: '#C4B5FD', sCol: '#E2E8F0', tSize: 16.5, sSize: 13.5 });
  const pil4 = ep4Box(rajP, 14, 76, 304, 108, '4. BRITISH INDIAN ARMY', 'Policed British Empire across\nAsia, Africa & Middle East', { fill: 'rgba(86,214,155,0.12)', stroke: HST9.good, tCol: '#56D69B', sCol: '#E2E8F0', tSize: 16.5, sSize: 13.5 });

  /* 3. Two Major Nationalist Parties ('parties') */
  const partP = ep4Panel(d.fg, 710, 440, 'TWO MAJOR NATIONALIST ORGANISATIONS', HST9.violet);
  E('rect', { x: -320, y: -136, width: 306, height: 326, rx: 14, fill: 'rgba(56,189,248,0.12)', stroke: HST9.sky, 'stroke-width': 2.5 }, partP);
  T(partP, -167, -100, 'INDIAN NATIONAL CONGRESS', { size: 17, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  ep4Box(partP, -296, -80, 258, 52, 'FOUNDED 1885 (INC)', 'Early Western-educated lawyers', { stroke: HST9.sky, tCol: '#FFE45C', tSize: 16, sSize: 13 });
  ep4Box(partP, -296, -12, 258, 86, 'EARLY GOAL → MASS GOAL', 'Asked for council seats →\nevolved into mass demand for\nPurna Swaraj (Full Freedom)', { stroke: HST9.good, tCol: '#56D69B', tSize: 14.5, sSize: 12.8 });
  T(partP, -167, 114, 'Later transformed by', { size: 14.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(partP, -167, 138, 'Gandhi & Nehru', { size: 16, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });

  E('rect', { x: 14, y: -136, width: 306, height: 326, rx: 14, fill: 'rgba(245,183,49,0.12)', stroke: HST9.gold, 'stroke-width': 2.5 }, partP);
  T(partP, 167, -100, 'ALL-INDIA MUSLIM LEAGUE', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  ep4Box(partP, 38, -80, 258, 52, 'FOUNDED 1906 (DHAKA)', 'Safeguard Muslim minority rights', { stroke: HST9.gold, tCol: '#FFE45C', tSize: 15.5, sSize: 13 });
  ep4Box(partP, 38, -12, 258, 86, 'LED BY M. A. JINNAH', 'Political, educational & religious\nrights (Pakistan demand came\nONLY later in 1940!)', { stroke: HST9.violet, tCol: '#C4B5FD', tSize: 14.5, sSize: 12.8 });
  T(partP, 167, 114, 'Key exam check:', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });
  T(partP, 167, 138, '1906 Rights ≠ 1940 Partition!', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  /* 4. Broken WWI Hopes & Rowlatt Acts ('rowlatt') */
  const rowP = ep4Panel(d.fg, 710, 440, 'WWI PROMISES BETRAYED & ROWLATT ACTS (1919)', HST9.bad);
  ep4Box(rowP, -318, -134, 302, 128, '1917 MONTAGU DECLARATION', '& 1919 Govt of India Act:\nKept finance, policing &\ndefence in British hands!', { fill: 'rgba(245,183,49,0.14)', stroke: HST9.gold, tCol: '#FFE45C', sCol: '#F8FAFC', tSize: 15.5, sSize: 13.5 });
  ep4Box(rowP, 16, -134, 302, 128, 'ROWLATT ACTS (MARCH 1919)', 'Extended WWI emergency\npowers into peacetime:\nOutraged all of India!', { fill: 'rgba(239,68,68,0.18)', stroke: HST9.bad, tCol: '#FCA5A5', sCol: '#FFFFFF', tSize: 16, sSize: 13.5 });
  const r1 = ep4Box(rowP, -318, 22, 198, 152, 'NO WARRANTS', 'Police arrested\nsuspected\nnationalists freely', { stroke: HST9.bad, tCol: '#FCA5A5', tSize: 16, sSize: 13.5 });
  const r2 = ep4Box(rowP, -99, 22, 198, 152, 'NO TRIAL', 'Detained up to\n2 YEARS without\ncourt trial!', { stroke: HST9.bad, tCol: '#FFE45C', tSize: 16, sSize: 13.5 });
  const r3 = ep4Box(rowP, 120, 22, 198, 152, 'CENSORSHIP', 'Colonial state\ncensored Indian\nnewspapers', { stroke: HST9.bad, tCol: '#FCA5A5', tSize: 16, sSize: 13.5 });

  /* 5. SHOWPIECE: Jallianwala Bagh (13 April 1919) schematic ('amritsar') */
  const amrP = ep4Panel(d.fg, 710, 444, 'JALLIANWALA BAGH · AMRITSAR (13 APRIL 1919)', HST9.bad);
  // Walled garden enclosure
  E('rect', { x: -308, y: -130, width: 410, height: 244, rx: 8, fill: 'rgba(245,183,49,0.08)', stroke: '#B45309', 'stroke-width': 8 }, amrP);
  // Gap for narrow main entrance on left wall
  E('rect', { x: -314, y: -34, width: 16, height: 56, fill: 'rgba(20,16,34,0.98)' }, amrP);
  T(amrP, -103, -98, 'WALLED GARDEN · BAISAKHI HARVEST FESTIVAL', { size: 13.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Crowd dots (peaceful unarmed families)
  const rr = rng(1919);
  for (let i = 0; i < 36; i++) {
    E('circle', { cx: -210 + rr() * 280, cy: -68 + rr() * 150, r: 6.5, fill: '#38BDF8', opacity: 0.72 }, amrP);
  }
  T(amrP, -65, 98, 'Thousands of unarmed men, women & children', { size: 13.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  // Dyer blocking narrow main entrance
  const dyerG = G(amrP);
  E('rect', { x: -304, y: -32, width: 48, height: 52, rx: 6, fill: '#DC2626', stroke: '#FFE45C', 'stroke-width': 2.5 }, dyerG);
  T(dyerG, -280, -2, 'DYER', { size: 13, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  // Fire lines
  const fireLines = [-55, -22, 10, 42].map(dy =>
    E('line', { x1: -252, y1: -6, x2: -252, y2: -6, stroke: '#FF6B6B', 'stroke-width': 3, 'stroke-dasharray': '8 5' }, amrP)
  );
  // Right info column
  ep4Box(amrP, 120, -130, 198, 76, 'NO WARNING!', 'Dyer blocked exit\n& opened fire', { fill: 'rgba(239,68,68,0.20)', stroke: HST9.bad, tCol: '#FCA5A5', sCol: '#FFFFFF', tSize: 16, sSize: 13 });
  ep4Box(amrP, 120, -40, 198, 76, '~1,650 ROUNDS', 'Fired into packed\nnarrow exits', { fill: 'rgba(15,23,42,0.92)', stroke: HST9.gold, tCol: '#FFE45C', sCol: '#F8FAFC', tSize: 16, sSize: 13 });
  ep4Box(amrP, 120, 50, 198, 64, '13 APRIL 1919', 'Turning point of Raj', { fill: 'rgba(15,23,42,0.92)', stroke: HST9.bad, tCol: '#FCA5A5', sCol: '#CBD5E1', tSize: 16, sSize: 13 });
  ep4Box(amrP, -308, 128, 626, 60, 'MOST FAMILIES WERE UNAWARE DYER HAD BANNED PUBLIC GATHERINGS', 'Violence shattered Britain’s claim to rule India fairly', { fill: 'rgba(239,68,68,0.14)', stroke: HST9.bad, tCol: '#FFE45C', sCol: '#FFFFFF', tSize: 14.5, sSize: 13.5 });

  /* 6. Source Bias Bar Chart ('evidence') */
  const evP = ep4Panel(d.fg, 710, 440, 'EVIDENCE & BIAS: AMRITSAR CASUALTY FIGURES', HST9.sky);
  E('line', { x1: -280, y1: 72, x2: 280, y2: 72, stroke: '#94A3B8', 'stroke-width': 3 }, evP);
  const barUK = E('rect', { x: -206, y: 72, width: 120, height: 0, rx: 10, fill: '#38BDF8', stroke: '#7DD3FC', 'stroke-width': 2.5 }, evP);
  const barIN = E('rect', { x: 86, y: 72, width: 120, height: 0, rx: 10, fill: '#EF4444', stroke: '#FCA5A5', 'stroke-width': 2.5 }, evP);
  const lblUK = T(evP, -146, -10, '379 DEAD', { size: 22, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  const lblIN = T(evP, 146, -124, '1,000+ KILLED', { size: 22, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(evP, -146, 102, 'British Hunter Commission', { size: 16, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(evP, -146, 126, '(plus ~1,200 wounded)', { size: 14.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(evP, 146, 102, 'Indian Congress Inquiry', { size: 16, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(evP, 146, 126, '(over 1,000 killed)', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });
  ep4Box(evP, -310, 146, 620, 48, 'EXAM TIP: Always contrast official colonial & nationalist estimates!', null, { fill: 'rgba(245,183,49,0.14)', stroke: HST9.gold, tCol: '#FFE45C', tSize: 15.5 });

  /* 7. Aftermath: Dyer Fund & Tagore ('aftermath') */
  const aftP = ep4Panel(d.fg, 710, 440, 'AFTERMATH: BRITAIN LOSES MORAL LEGITIMACY', HST9.bad);
  ep4Box(aftP, -316, -132, 300, 210, 'BRITISH REACTION', 'Dyer forced to resign, YET:\n• House of Lords defended him\n• British newspapers raised a\n  huge public fund for Dyer!', { fill: 'rgba(239,68,68,0.14)', stroke: HST9.bad, tCol: '#FCA5A5', sCol: '#F8FAFC', tSize: 17, sSize: 13.5 });
  ep4Box(aftP, 16, -132, 300, 210, 'INDIAN REACTION', 'Moderate faith shattered:\n• Nobel poet Rabindranath\n  Tagore renounced his\n  British knighthood!', { fill: 'rgba(245,183,49,0.14)', stroke: HST9.gold, tCol: '#FFE45C', sCol: '#F8FAFC', tSize: 17, sSize: 13.5 });
  ep4Box(aftP, -316, 100, 632, 86, '“FAIR PLAY” EXPOSED AS HOLLOW', 'Convinced moderates like Gandhi & Tagore that polite cooperation failed!', { fill: 'rgba(86,214,155,0.14)', stroke: HST9.good, tCol: '#56D69B', sCol: '#FFFFFF', tSize: 17.5, sSize: 14.5 });

  /* 8. Worked Example: 3-Step 1919 Causation Chain ('chain') */
  const chSteps = hst9Steps(d.fg, 'THREE-STEP 1919 CAUSATION CHAIN', [
    ['1. WWI', '**1.3M** Indians serve (~74,000 die)'],
    ['2. ROWLATT', '**Mar 1919**: No trial & press curbs'],
    ['3. AMRITSAR', '**13 Apr 1919**: Dyer fires (379–1,000+)'],
    ['RESULT', 'Moral trust gone → **1920 mass protest**!'],
  ], { w: 720, stroke: HST9.gold });

  /* 9. Meera's Lock-in ('meerafix') */
  const fixC = hst9Card(d.fg,
    '**MEERA’S 1919 CHECKLIST — LOCKED IN!**\n•  **British Raj (1858)**: economic extraction + **INC (1885)** & **Muslim League (1906)**\n•  **WWI → Rowlatt Acts → Amritsar (13 April 1919)** shattered British consent\n•  Source bias: **379** (Hunter Commission) vs **1,000+** (Indian Congress)!',
    { w: 706, size: 21.5, stroke: HST9.good, tab: '1919 LOCKED IN', tabCol: '#15803D', boldFill: '#FFE45C' });

  /* Shots */
  d.shot(0, { set: 'room', cast: { mr_hall: { x: 195, y: 475, s: 0.94, mood: 'neutral' } } })
    .shot(at('raj') - 0.05, { set: 'stage', cast: { ledger: { x: 195, y: 460, s: 0.95, mood: 'happy' } } })
    .shot(at('parties') - 0.05, { set: 'stage', cast: { seal: { x: 195, y: 460, s: 0.95, mood: 'happy' } } })
    .shot(at('rowlatt') - 0.05, { set: 'stage', cast: { ledger: { x: 195, y: 460, s: 0.95, mood: 'annoyed' } } })
    .shot(at('amritsar') - 0.05, { set: 'stage', cast: { mr_hall: { x: 195, y: 475, s: 0.94, mood: 'sad' } } })
    .shot(at('evidence') - 0.05, { set: 'stage', cast: { lens9: { x: 195, y: 460, s: 0.95, mood: 'shock' } } })
    .shot(at('aftermath') - 0.05, { set: 'stage', cast: { seal: { x: 195, y: 460, s: 0.95, mood: 'annoyed' } } })
    .shot(at('chain') - 0.05, { set: 'room', cast: { mr_hall: { x: 195, y: 475, s: 0.94, mood: 'happy' } } })
    .shot(at('meerafix') - 0.05, { set: 'room', cast: { meera: { x: 195, y: 475, s: 0.94, mood: 'happy' } } });

  d.pop(puzP, at('puzzle') + 0.05, end('puzzle') + 0.2, 775, 385);
  d.pop(rajP, at('raj') + 0.05, end('raj') + 0.2, 775, 385);
  d.pop(partP, at('parties') + 0.05, end('parties') + 0.2, 775, 385);
  d.pop(rowP, at('rowlatt') + 0.05, end('rowlatt') + 0.2, 775, 385);
  d.pop(amrP, at('amritsar') + 0.05, end('amritsar') + 0.2, 775, 385);
  d.pop(evP, at('evidence') + 0.05, end('evidence') + 0.2, 775, 385);
  d.pop(aftP, at('aftermath') + 0.05, end('aftermath') + 0.2, 775, 385);
  d.pop(chSteps, at('chain') + 0.05, end('chain') + 0.2, 775, 385);
  d.pop(fixC, at('meerafix') + 0.05, Infinity, 775, 380);

  return t => {
    d.upd(t);
    puzArr.set(P(t, mid('puzzle', 0.2), 0.35, easeOut));
    op(puzQ, P(t, mid('puzzle', 0.55), 0.3, pop));
    [pil1, pil2, pil3, pil4].forEach((p, i) => op(p, P(t, mid('raj', 0.14 + i * 0.16), 0.22, pop)));
    [r1, r2, r3].forEach((r, i) => op(r, P(t, mid('rowlatt', 0.36 + i * 0.16), 0.22, pop)));
    // Amritsar fire lines extend calmly as Dyer orders fire
    const fp = P(t, mid('amritsar', 0.58), 0.5, easeOut);
    const dys = [-55, -22, 10, 42];
    fireLines.forEach((ln, i) => {
      attr(ln, 'x2', lerp(-252, 58, fp));
      attr(ln, 'y2', lerp(-6, dys[i], fp));
      op(ln, fp > 0.02 ? 0.8 : 0);
    });
    // Evidence bars grow to 379 vs 1,000+
    const bp = P(t, mid('evidence', 0.18), 0.65, easeOut);
    const hUK = 68 * bp, hIN = 180 * bp;
    attr(barUK, 'y', 72 - hUK); attr(barUK, 'height', hUK);
    attr(barIN, 'y', 72 - hIN); attr(barIN, 'height', hIN);
    op(lblUK, P(t, mid('evidence', 0.38), 0.22, pop));
    op(lblIN, P(t, mid('evidence', 0.58), 0.22, pop));
    chSteps.step(P(t, mid('chain', 0.06), 0.2, linear) + P(t, mid('chain', 0.28), 0.2, linear) + P(t, mid('chain', 0.52), 0.2, linear) + P(t, mid('chain', 0.76), 0.2, linear));
  };
});
