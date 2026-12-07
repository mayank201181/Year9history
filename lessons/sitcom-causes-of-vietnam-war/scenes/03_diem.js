/* Scene 3: Diem, the Viet Cong & JFK's advisers.
   1956 cancelled elections ballot puzzle (Ho ~80%) -> Ngo Dinh Diem's corruption & landlord policies ->
   Worked Example: 1962 Strategic Hamlets backfire -> 1963 Buddhist Crisis & 2 Nov coup ->
   SHOWPIECE: NLF / Viet Cong (Dec 1960) & animated Ho Chi Minh Trail map ->
   SHOWPIECE: JFK's advisers surge (900 -> 16,000+) with spinning Huey helicopter ->
   Tragic Saigon chaos spiral -> E-C-S-B mnemonic lock-in. */
scene('diem', S => {
  const { at, end, mid } = S;
  const d = hst9Director(S);

  d.add('room', hst9Room(d.bg));
  d.add('stage', hst9StageBg(d.bg));
  d.who('meera'); d.who('mr_hall'); d.who('ledger'); d.who('lens9'); d.who('seal');

  /* 1. Discovery Puzzle: Cancelled July 1956 Elections ('puzzle') */
  const puzP = ep2Panel(d.fg, 710, 440, 'DISCOVERY: WHY BLOCK FREE 1956 ELECTIONS?', HST9.gold);
  ep2Box(puzP, -314, -132, 628, 78, 'JULY 1956 REUNIFICATION VOTE (PROMISED AT GENEVA)', 'South Vietnam’s Ngo Dinh Diem — backed by the US — REFUSED to hold it!', { fill: 'rgba(239,68,68,0.16)', stroke: HST9.bad, tCol: '#FCA5A5', sCol: '#FFFFFF', tSize: 17, sSize: 14.5 });
  // Animated 80% Ho Chi Minh intelligence bar
  E('rect', { x: -314, y: -34, width: 628, height: 118, rx: 14, fill: 'rgba(15,23,42,0.92)', stroke: HST9.gold, 'stroke-width': 2.5 }, puzP);
  T(puzP, 0, -2, 'US INTELLIGENCE ESTIMATE (CONFIRMED IN EISENHOWER’S MEMOIRS):', { size: 15, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: -286, y: 18, width: 572, height: 42, rx: 10, fill: '#334155', stroke: '#94A3B8', 'stroke-width': 2 }, puzP);
  const voteBar = E('rect', { x: -286, y: 18, width: 0, height: 42, rx: 10, fill: '#EF4444' }, puzP);
  const voteLbl = T(puzP, -56, 46, 'HO CHI MINH: ~80% OF VOTE!', { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  const canStamp = hst9Stamp(puzP, 'CANCELLED!', '#EF4444'); tr(canStamp, 224, 38, 0.30);

  ep2Box(puzP, -314, 102, 628, 84, 'CONSEQUENCE: PEACEFUL REUNIFICATION DIED!', 'Stopping Communism outweighed democratic elections — sparking guerrilla war in the South!', { fill: 'rgba(245,183,49,0.14)', stroke: HST9.gold, tCol: '#FFE45C', sCol: '#FFFFFF', tSize: 17.5, sSize: 14.5 });

  /* 2. Ngo Dinh Diem's Unpopular Regime (1955–63) ('regime') */
  const regP = ep2Panel(d.fg, 710, 440, 'NGO DINH DIEM’S UNPOPULAR REGIME (1955–1963)', HST9.bad);
  ep2Box(regP, -314, -134, 628, 68, 'ANTI-COMMUNIST CATHOLIC NATIONALIST (PRESIDENT VIA RIGGED 1955 VOTE)', 'Backed by Washington — yet his policies alienated ordinary South Vietnamese!', { fill: 'rgba(56,189,248,0.14)', stroke: HST9.sky, tCol: '#38BDF8', sCol: '#F8FAFC', tSize: 15.5, sSize: 14 });
  const r1 = ep2Box(regP, -314, -46, 198, 224, 'FAMILY\nCORRUPTION', 'Packed top posts\nwith relatives,\nincluding ruthless\nbrother\nNgo Dinh Nhu!', { fill: 'rgba(239,68,68,0.16)', stroke: HST9.bad, tCol: '#FFE45C', sCol: '#FFFFFF', tSize: 16.5, sSize: 13.5 });
  const r2 = ep2Box(regP, -99, -46, 198, 224, 'LANDLORD\nFAVOURITISM', 'Reversed Viet Minh\nland reforms so\nwealthy landlords\nreclaimed peasant\nrice fields!', { fill: 'rgba(239,68,68,0.16)', stroke: HST9.bad, tCol: '#FFE45C', sCol: '#FFFFFF', tSize: 16.5, sSize: 13.5 });
  const r3 = ep2Box(regP, 116, -46, 198, 224, 'BRUTAL\nREPRESSION', 'Imprisoned or\nexecuted tens of\nthousands of\nsuspected\ndissidents!', { fill: 'rgba(239,68,68,0.16)', stroke: HST9.bad, tCol: '#FFE45C', sCol: '#FFFFFF', tSize: 16.5, sSize: 13.5 });

  /* 3. Worked Example: 1962 Strategic Hamlets Backfire ('hamlets') */
  const hamP = hst9Steps(d.fg, 'WORKED EXAMPLE: STRATEGIC HAMLETS (1962)', [
    ['AIM', 'Move peasants into **barbed-wire compounds**'],
    ['IMPACT', 'Uprooted farmers from **farmland & graves**'],
    ['CORRUPTION', 'Corrupt officials **stole rural aid money**'],
    ['BACKFIRE', 'Infuriated farmers → **boosted Viet Cong**!'],
  ], { w: 716, stroke: HST9.bad });

  /* 4. 1963 Buddhist Crisis & 2 November Coup ('buddhist') */
  const budP = ep2Panel(d.fg, 710, 444, 'THE 1963 BUDDHIST CRISIS & DIEM’S FALL', HST9.bad);
  ep2Box(budP, -314, -134, 302, 146, '70–80% BUDDHIST MAJORITY', 'Diem’s Catholic elite banned\nBuddhist flags during Vesak\ncelebrations & raided pagodas!', { fill: 'rgba(245,183,49,0.16)', stroke: HST9.gold, tCol: '#FFE45C', sCol: '#FFFFFF', tSize: 16.5, sSize: 14 });
  ep2Box(budP, 12, -134, 302, 146, 'JUNE 1963 TV SHOCK', 'Monk Thich Quang Duc set\nhimself alight in Saigon —\nMalcolm Browne’s photo\nshocked JFK & the world!', { fill: 'rgba(239,68,68,0.18)', stroke: HST9.bad, tCol: '#FCA5A5', sCol: '#FFFFFF', tSize: 16.5, sSize: 13.5 });
  const coupArr = arrow(budP, 0, 18, 0, 56, { color: HST9.bad, width: 5, head: 12 });
  const coupBox = ep2Box(budP, -314, 62, 628, 124, '2 NOVEMBER 1963: US-APPROVED ARMY COUP!', 'Washington lost faith in Diem & tacitly approved South Vietnamese generals —\nDiem was overthrown & assassinated just 3 WEEKS before JFK’s own murder!', { fill: 'rgba(239,68,68,0.22)', stroke: HST9.bad, tCol: '#FFE45C', sCol: '#FFFFFF', tSize: 18, sSize: 14.5 });

  /* 5. SHOWPIECE: NLF / Viet Cong (Dec 1960) & Ho Chi Minh Trail Map ('vietcong') */
  const vcP = ep2Panel(d.fg, 710, 444, 'NLF / VIET CONG (DEC 1960) & HO CHI MINH TRAIL', HST9.gold);
  // Left: Stylized schematic map with animated Ho Chi Minh Trail
  E('rect', { x: -318, y: -136, width: 316, height: 322, rx: 14, fill: 'rgba(15,23,42,0.92)', stroke: '#475569', 'stroke-width': 2 }, vcP);
  ep2Box(vcP, -308, -76, 68, 94, 'LAOS', null, { fill: 'rgba(34,197,94,0.12)', stroke: '#22C55E', tCol: '#86EFAC', tSize: 13.5 });
  ep2Box(vcP, -308, 48, 68, 108, 'CAMB.', null, { fill: 'rgba(34,197,94,0.12)', stroke: '#22C55E', tCol: '#86EFAC', tSize: 13 });
  ep2Box(vcP, -206, -124, 190, 102, 'NORTH VIETNAM', 'Hanoi sends troops,\nweapons & supplies', { fill: 'rgba(239,68,68,0.18)', stroke: HST9.bad, tCol: '#FCA5A5', sCol: '#FFFFFF', tSize: 15, sSize: 12 });
  E('line', { x1: -214, y1: -8, x2: -10, y2: -8, stroke: HST9.gold, 'stroke-width': 2.5, 'stroke-dasharray': '6 4' }, vcP);
  T(vcP, -110, -14, '17th Parallel', { size: 12, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  ep2Box(vcP, -206, 12, 190, 146, 'SOUTH VIETNAM', 'NLF / Viet Cong (VC)\nGuerrilla ambushes\nacross villages!', { fill: 'rgba(56,189,248,0.14)', stroke: HST9.sky, tCol: '#38BDF8', sCol: '#FFFFFF', tSize: 15, sSize: 12.5 });
  // Animated Ho Chi Minh Trail winding cleanly down the border channel through Laos & Cambodia!
  const trail = E('path', {
    d: 'M-198,-52 Q-234,-34 -226,32 Q-224,104 -198,118',
    fill: 'none', stroke: '#FFE45C', 'stroke-width': 5.5, 'stroke-linecap': 'round', pathLength: 1, 'stroke-dasharray': '1 1',
  }, vcP);
  const trailLbl = chip(vcP, 'HO CHI MINH TRAIL', { size: 13, fill: '#92400E', stroke: '#FFE45C', sw: 2, color: '#FFFFFF', h: 26 });
  tr(trailLbl, -196, 168);

  // Right: Viet Minh vs Viet Cong crystal-clear distinction
  ep2Box(vcP, 16, -136, 302, 152, 'NLF / VIET CONG (DEC 1960)', 'National Liberation Front\nSouth Vietnamese Communist\nguerrillas fighting Diem & US!\nSupplied via Ho Chi Minh Trail', { fill: 'rgba(239,68,68,0.18)', stroke: HST9.bad, tCol: '#FFE45C', sCol: '#FFFFFF', tSize: 16, sSize: 13.5 });
  ep2Box(vcP, 16, 34, 302, 152, 'NEVER CONFUSE WITH:', 'VIET MINH (1941–1954)\nHo Chi Minh’s earlier league\nfighting Japan & France\nup to Dien Bien Phu!', { fill: 'rgba(245,183,49,0.14)', stroke: HST9.gold, tCol: '#56D69B', sCol: '#FFFFFF', tSize: 16, sSize: 13.5 });

  /* 6. SHOWPIECE: JFK's Advisers Escalation (900 -> 16,000+) ('advisers') */
  const advP = ep2Panel(d.fg, 710, 444, 'JFK’S “ADVISERS” ESCALATION (1961–1963)', HST9.sky);
  E('rect', { x: -316, y: -136, width: 394, height: 322, rx: 14, fill: 'rgba(15,23,42,0.92)', stroke: HST9.sky, 'stroke-width': 2.5 }, advP);
  T(advP, -119, -104, 'US MILITARY “ADVISERS” IN SOUTH VIETNAM', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Bar baseline at y = 132
  E('line', { x1: -286, y1: 132, x2: 48, y2: 132, stroke: '#94A3B8', 'stroke-width': 2.5 }, advP);
  const barEis = E('rect', { x: -234, y: 132, width: 78, height: 0, rx: 6, fill: '#94A3B8' }, advP);
  const barJfk = E('rect', { x: -66, y: 132, width: 78, height: 0, rx: 6, fill: '#38BDF8' }, advP);
  T(advP, -195, 156, 'Eisenhower\n(1960)', { size: 13.5, weight: 800, anchor: 'middle', fill: '#CBD5E1' });
  T(advP, -27, 156, 'Kennedy\n(Nov 1963)', { size: 13.5, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  const lbl900 = T(advP, -195, 108, '~900', { size: 20, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  const lbl16k = T(advP, -27, -64, '16,000+!', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Right: Helicopter + Green Berets box
  const heli = ep2Heli(advP, 1.05); tr(heli, 206, -68);
  ep2Box(advP, 96, 12, 222, 174, 'MORE THAN ADVICE!', '• US Army Green Berets\n• Helicopter pilots flying\n  South Vietnamese troops\n  into combat!\n• US prestige on the line!', { fill: 'rgba(56,189,248,0.14)', stroke: HST9.sky, tCol: '#FFE45C', sCol: '#FFFFFF', tSize: 16, sSize: 13.5 });

  /* 7. Tragic Spiral ('chaos') */
  const chsP = ep2Panel(d.fg, 710, 434, 'THE TRAGIC TRAP OF SOUTH VIETNAM (1955–1963)', HST9.bad);
  const sA = ep2Box(chsP, -314, -120, 190, 124, '1. US BACKS DIEM', 'Because he is\nanti-Communist', { fill: 'rgba(56,189,248,0.16)', stroke: HST9.sky, tCol: '#38BDF8', sCol: '#FFFFFF', tSize: 15.5, sSize: 14 });
  const a1 = arrow(chsP, -118, -58, -98, -58, { color: HST9.gold, width: 4.5, head: 10 });
  const sB = ep2Box(chsP, -95, -120, 190, 124, '2. DIEM ALIENATES', 'Corruption, Hamlets\n& Buddhist Crisis →\nViet Cong grows!', { fill: 'rgba(239,68,68,0.18)', stroke: HST9.bad, tCol: '#FCA5A5', sCol: '#FFFFFF', tSize: 15.5, sSize: 13.5 });
  const a2 = arrow(chsP, 101, -58, 121, -58, { color: HST9.gold, width: 4.5, head: 10 });
  const sC = ep2Box(chsP, 124, -120, 190, 124, '3. NOV 1963 COUP', 'Saigon instability &\nweak generals →\nUS trapped deeper!', { fill: 'rgba(245,183,49,0.16)', stroke: HST9.gold, tCol: '#FFE45C', sCol: '#FFFFFF', tSize: 15.5, sSize: 13.5 });
  ep2Box(chsP, -314, 34, 628, 140, 'TOO DEEPLY COMMITTED TO WALK AWAY!', 'By late 1963, Washington faced a stark Cold War dilemma:\nabandon an unstable Saigon to Communism — or fight directly!', { fill: 'rgba(239,68,68,0.18)', stroke: HST9.bad, tCol: '#FFE45C', sCol: '#FFFFFF', tSize: 18, sSize: 15 });

  /* 8. E-C-S-B Mnemonic Lock-in ('ecsb') */
  const ecsbP = ep2Panel(d.fg, 710, 440, 'MEMORISE DIEM’S DOWNFALL: E – C – S – B', HST9.good);
  const ecsbItems = [
    ['E', 'Elections Cancelled (1956)', 'Blocked Geneva vote — Ho projected ~80%', HST9.gold],
    ['C', 'Corruption & Landlords', 'Brother Ngo Dinh Nhu & reversing land reform', HST9.sky],
    ['S', 'Strategic Hamlets (1962)', 'Forced barbed-wire villages infuriated farmers', HST9.bad],
    ['B', 'Buddhist Crisis (1963)', 'Vesak flag ban, monk protest & 2 Nov coup!', HST9.violet],
  ];
  const eRows = ecsbItems.map(([ch, nm, desc, col], i) => {
    const y = -132 + i * 78;
    const g = G(ecsbP);
    E('rect', { x: -316, y, width: 632, height: 66, rx: 12, fill: 'rgba(30,41,59,0.92)', stroke: col, 'stroke-width': 2.5 }, g);
    E('rect', { x: -304, y: y + 10, width: 46, height: 46, rx: 10, fill: col }, g);
    T(g, -281, y + 42, ch, { size: 26, weight: 800, anchor: 'middle', fill: '#0F172A' });
    T(g, -242, y + 29, nm, { size: 17.5, weight: 800, fill: '#FFE45C' });
    T(g, -242, y + 53, desc, { size: 14, weight: 700, fill: '#F8FAFC', font: FB });
    return g;
  });

  /* Shots */
  d.shot(0, { set: 'room', cast: { mr_hall: { x: 195, y: 475, s: 0.94, mood: 'happy' } } })
    .shot(at('regime') - 0.05, { set: 'stage', cast: { lens9: { x: 195, y: 460, s: 0.95, mood: 'annoyed' } } })
    .shot(at('hamlets') - 0.05, { set: 'stage', cast: { seal: { x: 195, y: 460, s: 0.95, mood: 'annoyed' } } })
    .shot(at('buddhist') - 0.05, { set: 'stage', cast: { ledger: { x: 195, y: 460, s: 0.95, mood: 'shock' } } })
    .shot(at('vietcong') - 0.05, { set: 'stage', cast: { seal: { x: 195, y: 460, s: 0.95, mood: 'happy' } } })
    .shot(at('advisers') - 0.05, { set: 'stage', cast: { ledger: { x: 195, y: 460, s: 0.95, mood: 'shock' } } })
    .shot(at('chaos') - 0.05, { set: 'room', cast: { mr_hall: { x: 195, y: 475, s: 0.94, mood: 'sad' } } })
    .shot(at('ecsb') - 0.05, { set: 'room', cast: { meera: { x: 195, y: 475, s: 0.94, mood: 'happy' } } });

  d.pop(puzP, at('puzzle') + 0.05, end('puzzle') + 0.2, 775, 385);
  d.pop(regP, at('regime') + 0.05, end('regime') + 0.2, 775, 385);
  d.pop(hamP, at('hamlets') + 0.05, end('hamlets') + 0.2, 775, 385);
  d.pop(budP, at('buddhist') + 0.05, end('buddhist') + 0.2, 775, 385);
  d.pop(vcP, at('vietcong') + 0.05, end('vietcong') + 0.2, 775, 385);
  d.pop(advP, at('advisers') + 0.05, end('advisers') + 0.2, 775, 385);
  d.pop(chsP, at('chaos') + 0.05, end('chaos') + 0.2, 775, 385);
  d.pop(ecsbP, at('ecsb') + 0.05, Infinity, 775, 385);

  return t => {
    d.upd(t);
    const vp = P(t, mid('puzzle', 0.36), 0.65, easeOut);
    attr(voteBar, 'width', 458 * vp);
    op(voteLbl, P(t, mid('puzzle', 0.50), 0.25, pop));
    canStamp.set(P(t, mid('puzzle', 0.22), 0.35, linear));
    op(r1, P(t, mid('regime', 0.16), 0.24, pop));
    op(r2, P(t, mid('regime', 0.42), 0.24, pop));
    op(r3, P(t, mid('regime', 0.66), 0.24, pop));
    hamP.step(P(t, mid('hamlets', 0.06), 0.2, linear) + P(t, mid('hamlets', 0.32), 0.2, linear) + P(t, mid('hamlets', 0.56), 0.2, linear) + P(t, mid('hamlets', 0.76), 0.2, linear));
    coupArr.set(P(t, mid('buddhist', 0.56), 0.35, easeOut));
    op(coupBox, P(t, mid('buddhist', 0.64), 0.28, pop));
    trail.setAttribute('stroke-dashoffset', (1 - P(t, mid('vietcong', 0.38), 0.75, easeOut)).toFixed(4));
    op(trailLbl, P(t, mid('vietcong', 0.56), 0.28, pop));
    // Advisers bar animation
    const ap1 = P(t, mid('advisers', 0.16), 0.35, easeOut);
    const ap2 = P(t, mid('advisers', 0.36), 0.65, easeOut);
    const hEis = 16 * ap1, hJfk = 186 * ap2;
    attr(barEis, 'y', 132 - hEis); attr(barEis, 'height', hEis);
    attr(barJfk, 'y', 132 - hJfk); attr(barJfk, 'height', hJfk);
    op(lbl900, P(t, mid('advisers', 0.24), 0.22, pop));
    op(lbl16k, P(t, mid('advisers', 0.56), 0.25, pop));
    heli.upd(t);
    op(sA, P(t, mid('chaos', 0.08), 0.22, pop));
    a1.set(P(t, mid('chaos', 0.22), 0.28, easeOut));
    op(sB, P(t, mid('chaos', 0.30), 0.22, pop));
    a2.set(P(t, mid('chaos', 0.48), 0.28, easeOut));
    op(sC, P(t, mid('chaos', 0.56), 0.22, pop));
    eRows.forEach((r, i) => op(r, P(t, mid('ecsb', 0.06 + i * 0.16), 0.22, pop)));
  };
});
