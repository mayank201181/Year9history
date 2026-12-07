/* Scene 2: Gandhi, Satyagraha & the Salt March (1930).
   "Handful of Sea Salt" discovery puzzle -> Mahatma Gandhi (South Africa -> 1915 mass shift) ->
   Three Connected Pillars (Satyagraha, Ahimsa + Chauri Chaura 1922, Swadeshi/Khadi + animated Charkha) ->
   Why target Salt after Dec 1929 Purna Swaraj ->
   SHOWPIECE 1: Animated 240-mile, 24-day Dandi Salt March route map (12 Mar -> 5/6 Apr 1930) ->
   Mass mobilisation & women leaders (Sarojini Naidu, Kamaladevi Chattopadhyay, 60,000+ jailed) ->
   May 1930 Dharasana Salt Works & Webb Miller (1,350 newspapers -> 1931 Gandhi-Irwin Pact) ->
   SHOWPIECE 2: Animated British Lose-Lose Dilemma fork + 3 levers -> Meera's 17-year reality check. */
scene('satyagraha', S => {
  const { at, end, mid } = S;
  const d = hst9Director(S);

  d.add('room', hst9Room(d.bg));
  d.add('stage', hst9StageBg(d.bg));
  d.who('meera'); d.who('mr_hall'); d.who('ledger'); d.who('lens9'); d.who('seal');

  /* 1. Discovery Puzzle ('puzzle') */
  const puzP = ep4Panel(d.fg, 710, 440, 'DISCOVERY: HOW COULD SEA SALT SHAKE AN EMPIRE?', HST9.gold);
  ep4Box(puzP, -318, -132, 290, 176, 'THE BRITISH RAJ', 'Modern rifles & prisons\nRailways & telegraph lines\nPress censorship & army', { fill: 'rgba(239,68,68,0.14)', stroke: HST9.bad, tCol: '#FCA5A5', sCol: '#F8FAFC', tSize: 17.5, sSize: 14 });
  T(puzP, 0, -40, 'VS', { size: 28, weight: 800, anchor: 'middle', fill: HST9.gold });
  E('rect', { x: 28, y: -132, width: 290, height: 176, rx: 12, fill: 'rgba(56,189,248,0.14)', stroke: HST9.sky, 'stroke-width': 2.5 }, puzP);
  T(puzP, 173, -98, 'APRIL 1930 PROTEST', { size: 17.5, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  const saltPuz = ep4SaltHeap(puzP, 0.95); tr(saltPuz, 173, -24);
  T(puzP, 173, 28, 'A handful of natural sea salt!', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  ep4Box(puzP, -318, 66, 636, 120, 'THE SECRET: STRATEGIC NON-VIOLENT CIVIL DISOBEDIENCE', 'Turning imperial firepower into a moral & political liability\nin front of India and the entire world!', { fill: 'rgba(86,214,155,0.14)', stroke: HST9.good, tCol: '#56D69B', sCol: '#FFFFFF', tSize: 17, sSize: 15 });

  /* 2. Gandhi Returns 1915 ('gandhi') */
  const ganP = ep4Panel(d.fg, 710, 440, 'MAHATMA GANDHI TRANSFORMS CONGRESS (1915+)', HST9.sky);
  ep4Box(ganP, -318, -130, 196, 152, 'SOUTH AFRICA', 'Developed non-violent\nprotest fighting\nracial discrimination', { fill: 'rgba(167,139,250,0.14)', stroke: HST9.violet, tCol: '#C4B5FD', sCol: '#F8FAFC', tSize: 16.5, sSize: 13.5 });
  const gArr1 = arrow(ganP, -116, -54, -76, -54, { color: HST9.gold, width: 5, head: 12 });
  ep4Box(ganP, -70, -130, 158, 152, '1915', 'Returned to\nIndia to tour\nrural villages', { fill: 'rgba(245,183,49,0.16)', stroke: HST9.gold, tCol: '#FFE45C', sCol: '#FFFFFF', tSize: 22, sSize: 13.5 });
  const gArr2 = arrow(ganP, 94, -54, 134, -54, { color: HST9.good, width: 5, head: 12 });
  ep4Box(ganP, 140, -130, 178, 152, 'MASS MOVEMENT', 'Reached peasants,\nvillages & women\nacross India!', { fill: 'rgba(86,214,155,0.14)', stroke: HST9.good, tCol: '#56D69B', sCol: '#F8FAFC', tSize: 16, sSize: 13.5 });
  ep4Box(ganP, -318, 48, 636, 136, 'FROM ENGLISH-SPEAKING ELITE CLUB → NATIONWIDE MASS MOVEMENT', 'Before Gandhi: small lawyer petitions · With Gandhi: millions of ordinary Indians!', { fill: 'rgba(56,189,248,0.12)', stroke: HST9.sky, tCol: '#FFE45C', sCol: '#FFFFFF', tSize: 16.5, sSize: 14.5 });

  /* 3. Three Connected Ideas + Charkha ('pillars') */
  const pilP = ep4Panel(d.fg, 710, 444, 'THREE CONNECTED PILLARS OF GANDHI’S CAMPAIGNS', HST9.good);
  const p1 = ep4Box(pilP, -322, -138, 206, 196, '1. SATYAGRAHA', '“Truth-force”:\nOpenly break unjust\nlaws peacefully;\naccept arrest', { fill: 'rgba(56,189,248,0.14)', stroke: HST9.sky, tCol: '#38BDF8', sCol: '#F8FAFC', tSize: 16.5, sSize: 13 });
  const p2 = ep4Box(pilP, -103, -138, 206, 196, '2. AHIMSA', 'Strict non-violence!\nHalted 1920–22 after\nChauri Chaura (Feb\n1922: 22 police died)', { fill: 'rgba(239,68,68,0.14)', stroke: HST9.bad, tCol: '#FCA5A5', sCol: '#F8FAFC', tSize: 16.5, sSize: 12.8 });
  const p3 = ep4Box(pilP, 116, -138, 206, 196, '3. SWADESHI / KHADI', 'Spin hand-woven\nkhadi cotton;\nboycott Lancashire\ncloth & British courts', { fill: 'rgba(86,214,155,0.14)', stroke: HST9.good, tCol: '#56D69B', sCol: '#F8FAFC', tSize: 15.5, sSize: 12.8 });
  // Animated Charkha banner at bottom
  E('rect', { x: -322, y: 74, width: 644, height: 118, rx: 14, fill: 'rgba(245,183,49,0.12)', stroke: HST9.gold, 'stroke-width': 2.5 }, pilP);
  const charkha = ep4Charkha(pilP, 0.92); tr(charkha, -210, 128);
  T(pilP, 76, 116, 'CHARKHA SPINNING WHEEL', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(pilP, 76, 146, 'Hit British textile exports directly while uniting', { size: 14.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
  T(pilP, 76, 170, 'rich & poor Indians across caste and class!', { size: 14.5, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  /* 4. Why Choose Salt? ('whysalt') */
  const saltP = ep4Panel(d.fg, 710, 440, 'WHY DID GANDHI CHOOSE SALT IN 1930?', HST9.gold);
  ep4Box(saltP, -318, -134, 636, 66, 'DEC 1929: CONGRESS (UNDER JAWAHARLAL NEHRU) DECLARES PURNA SWARAJ', 'Complete Independence — now Gandhi needed one unmistakable target', { fill: 'rgba(167,139,250,0.16)', stroke: HST9.violet, tCol: '#FFE45C', sCol: '#E2E8F0', tSize: 15, sSize: 13.5 });
  ep4Box(saltP, -318, -48, 304, 154, '1. UNIVERSAL NECESSITY', 'Salt was essential in India’s\nhot climate — taxing it hit\nevery villager, city worker,\nHindu, Muslim, man & woman!', { fill: 'rgba(86,214,155,0.14)', stroke: HST9.good, tCol: '#56D69B', sCol: '#F8FAFC', tSize: 16.5, sSize: 13.5 });
  ep4Box(saltP, 14, -48, 304, 154, '2. MORAL SYMBOLISM', 'Raj law banned collecting\nfree sea salt from India’s\nown coast — visibly exposing\ncolonial monopoly greed!', { fill: 'rgba(56,189,248,0.14)', stroke: HST9.sky, tCol: '#38BDF8', sCol: '#F8FAFC', tSize: 16.5, sSize: 13.5 });
  ep4Box(saltP, -318, 124, 636, 62, 'Far more uniting than abstract constitutional speeches!', null, { fill: 'rgba(245,183,49,0.14)', stroke: HST9.gold, tCol: '#FFE45C', tSize: 17 });

  /* 5. SHOWPIECE 1: Animated 1930 Dandi Salt March Map ('march') */
  const mapP = ep4Panel(d.fg, 710, 444, 'THE 1930 DANDI SALT MARCH (240 MILES · 24 DAYS)', HST9.gold);
  // Stylized Gujarat coastal backdrop
  E('rect', { x: -318, y: -136, width: 636, height: 224, rx: 14, fill: '#0F2940', stroke: '#38BDF8', 'stroke-width': 2.5 }, mapP);
  // Landmass (left-top-right) & Arabian Sea (bottom-left/right coast)
  E('path', { d: 'M-318,-136 L318,-136 L318,-18 Q210,8 156,60 Q95,88 -318,88 Z', fill: '#2B3A2E', opacity: 0.72 }, mapP);
  T(mapP, 224, 58, 'ARABIAN SEA', { size: 15, weight: 800, anchor: 'middle', fill: '#38BDF8', opacity: 0.85 });
  // Route path from Sabarmati (-240,-70) to Dandi (170,22)
  const routeD = 'M-235,-72 Q-120,-96 -28,-38 Q68,18 168,20';
  E('path', { d: routeD, fill: 'none', stroke: 'rgba(255,228,92,0.28)', 'stroke-width': 7, 'stroke-dasharray': '10 8' }, mapP);
  const routeLive = E('path', { d: routeD, fill: 'none', stroke: '#FFE45C', 'stroke-width': 7, 'stroke-linecap': 'round', pathLength: 1, 'stroke-dasharray': '1 1', 'stroke-dashoffset': 1 }, mapP);
  // Start & end markers
  E('circle', { cx: -235, cy: -72, r: 12, fill: '#F5B731', stroke: '#FFFFFF', 'stroke-width': 3 }, mapP);
  T(mapP, -235, -96, 'SABARMATI ASHRAM', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(mapP, -235, -40, '12 March 1930', { size: 13.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(mapP, -235, -20, '(78 followers)', { size: 13, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  E('circle', { cx: 168, cy: 20, r: 12, fill: '#22C55E', stroke: '#FFFFFF', 'stroke-width': 3 }, mapP);
  T(mapP, 168, -32, 'DANDI COAST', { size: 15, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(mapP, 168, -10, 'Arrived 5 April', { size: 13.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  const saltDay = chip(mapP, '6 APRIL: SALT LAW BROKEN!', { size: 15, fill: '#15803D', stroke: '#FFFFFF', sw: 2, color: '#FFFFFF' });
  tr(saltDay, 148, 56);
  // Moving walker dot along route
  const walker = E('circle', { cx: -235, cy: -72, r: 9, fill: '#FFFFFF', stroke: '#DC2626', 'stroke-width': 3.5 }, mapP);

  // Bottom stat strip
  ep4Box(mapP, -318, 102, 198, 86, '240 MILES', '~385 km walked\non foot', { stroke: HST9.gold, tCol: '#FFE45C', tSize: 19, sSize: 13.5 });
  ep4Box(mapP, -99, 102, 198, 86, '24 DAYS', '12 March →\n5 April 1930', { stroke: HST9.sky, tCol: '#38BDF8', tSize: 19, sSize: 13.5 });
  ep4Box(mapP, 120, 102, 198, 86, 'GLOBAL PRESS', 'Crowds swelled\ninto tens of thousands', { stroke: HST9.good, tCol: '#56D69B', tSize: 17, sSize: 13 });

  /* 6. Women's Leadership & 60,000+ Jailed ('women') */
  const womP = ep4Panel(d.fg, 710, 440, 'MASS SURGE & WOMEN’S LEADERSHIP (1930)', HST9.rose);
  ep4Box(womP, -318, -132, 302, 144, 'SAROJINI NAIDU', 'Prominent nationalist leader\nwho led salt-making &\nthe Dharasana campaign!', { fill: 'rgba(240,106,138,0.16)', stroke: HST9.rose, tCol: '#FFE45C', sCol: '#F8FAFC', tSize: 17.5, sSize: 13.5 });
  ep4Box(womP, 16, -132, 302, 144, 'KAMALADEVI CHATTOPADHYAY', 'Mobilised tens of thousands\nof women to make salt &\npicket foreign cloth shops!', { fill: 'rgba(240,106,138,0.16)', stroke: HST9.rose, tCol: '#FFE45C', sCol: '#F8FAFC', tSize: 15, sSize: 13.5 });
  ep4Box(womP, -318, 34, 636, 150, 'OVER 60,000 PROTESTERS ARRESTED (INCLUDING GANDHI)', 'Millions boiled seawater, boycotted British cloth & refused taxes —\nproving Civil Disobedience united women and men across India!', { fill: 'rgba(245,183,49,0.14)', stroke: HST9.gold, tCol: '#56D69B', sCol: '#FFFFFF', tSize: 17, sSize: 14.5 });

  /* 7. Dharasana Salt Works & Webb Miller ('dharasana') */
  const dhaP = ep4Panel(d.fg, 710, 440, 'MAY 1930: DHARASANA SALT WORKS & WORLD PRESS', HST9.sky);
  ep4Box(dhaP, -318, -134, 300, 178, 'DHARASANA (MAY 1930)', 'Unarmed volunteers walked\ntoward the salt depot;\npolice struck them with\nsteel-tipped lathis —\nZERO retaliation!', { fill: 'rgba(239,68,68,0.14)', stroke: HST9.bad, tCol: '#FCA5A5', sCol: '#F8FAFC', tSize: 17, sSize: 13.5 });
  const wireArr = arrow(dhaP, -12, -45, 22, -45, { color: HST9.gold, width: 5, head: 12 });
  ep4Box(dhaP, 26, -134, 292, 178, 'WEBB MILLER (US PRESS)', 'Wired eyewitness dispatches\nto 1,350 NEWSPAPERS\nworldwide — sparking\nglobal outrage against\nBritish brutality!', { fill: 'rgba(56,189,248,0.14)', stroke: HST9.sky, tCol: '#38BDF8', sCol: '#F8FAFC', tSize: 16.5, sSize: 13.5 });
  ep4Box(dhaP, -318, 68, 636, 118, 'POLITICAL RESULT: 1931 GANDHI–IRWIN PACT', 'Viceroy Lord Irwin forced to negotiate with Gandhi as an equal!', { fill: 'rgba(86,214,155,0.16)', stroke: HST9.good, tCol: '#56D69B', sCol: '#FFFFFF', tSize: 18, sSize: 15 });

  /* 8. SHOWPIECE 2: British Lose-Lose Dilemma Fork ('dilemma') */
  const dilP = ep4Panel(d.fg, 710, 444, 'HOW SATYAGRAHA TRAPPED THE RAJ: LOSE–LOSE!', HST9.gold);
  ep4Box(dilP, -322, -110, 212, 198, 'GANDHI’S STRATEGY', '240 miles · 24 days\nPeaceful salt defiance\nWorld press watching\nevery single step!', { fill: 'rgba(56,189,248,0.16)', stroke: HST9.sky, tCol: '#38BDF8', sCol: '#F8FAFC', tSize: 16, sSize: 13.5 });
  const forkA = arrow(dilP, -106, -42, -36, -86, { color: HST9.gold, width: 5, head: 12 });
  const forkB = arrow(dilP, -106, 20, -36, 54, { color: HST9.bad, width: 5, head: 12 });
  const optA = ep4Box(dilP, -30, -138, 352, 102, 'BRITISH OPTION A: DO NOTHING', 'Indians openly break colonial tax laws;\nBritish authority looks weak & collapses!', { fill: 'rgba(245,183,49,0.16)', stroke: HST9.gold, tCol: '#FFE45C', sCol: '#FFFFFF', tSize: 15.5, sSize: 13.5 });
  const optB = ep4Box(dilP, -30, -14, 352, 102, 'BRITISH OPTION B: ARREST & BEAT', '60,000+ jailed & Dharasana beatings wired;\nBritain’s “civilising” myth shatters globally!', { fill: 'rgba(239,68,68,0.16)', stroke: HST9.bad, tCol: '#FCA5A5', sCol: '#FFFFFF', tSize: 15.5, sSize: 13.5 });
  const levBar = ep4Box(dilP, -322, 108, 644, 80, 'THREE LEVERS OF SATYAGRAHA WORKING TOGETHER:', '1. Mass Unity (villages & women)  ·  2. Economic Boycott (khadi)  ·  3. Moral / Media Leverage!', { fill: 'rgba(86,214,155,0.16)', stroke: HST9.good, tCol: '#56D69B', sCol: '#FFFFFF', tSize: 16, sSize: 13.5 });

  /* 9. Meera's Reality Check ('meerafix') */
  const fixC = hst9Card(d.fg,
    '**MEERA’S SALT MARCH CHECKLIST — FIXED!**\n•  **Satyagraha** = active civil disobedience (**NOT** passive waiting!)\n•  **240 miles (~385 km), 24 days** (**12 Mar – 5 Apr 1930**; salt law broken **6 Apr**)\n•  Yet **1930** only forced talks — Britain stayed **17 more years** until **1947**!',
    { w: 706, size: 21.5, stroke: HST9.good, tab: '1930 LOCKED IN', tabCol: '#15803D', boldFill: '#FFE45C' });

  /* Shots */
  d.shot(0, { set: 'room', cast: { mr_hall: { x: 195, y: 475, s: 0.94, mood: 'happy' } } })
    .shot(at('gandhi') - 0.05, { set: 'stage', cast: { ledger: { x: 195, y: 460, s: 0.95, mood: 'happy' } } })
    .shot(at('pillars') - 0.05, { set: 'stage', cast: { seal: { x: 195, y: 460, s: 0.95, mood: 'happy' } } })
    .shot(at('whysalt') - 0.05, { set: 'room', cast: { mr_hall: { x: 195, y: 475, s: 0.94, mood: 'happy' } } })
    .shot(at('march') - 0.05, { set: 'stage', cast: { ledger: { x: 195, y: 460, s: 0.95, mood: 'happy' } } })
    .shot(at('women') - 0.05, { set: 'stage', cast: { lens9: { x: 195, y: 460, s: 0.95, mood: 'happy' } } })
    .shot(at('dharasana') - 0.05, { set: 'stage', cast: { lens9: { x: 195, y: 460, s: 0.95, mood: 'shock' } } })
    .shot(at('dilemma') - 0.05, { set: 'stage', cast: { seal: { x: 195, y: 460, s: 0.95, mood: 'smug' } } })
    .shot(at('meerafix') - 0.05, { set: 'room', cast: { meera: { x: 195, y: 475, s: 0.94, mood: 'happy' } } });

  d.pop(puzP, at('puzzle') + 0.05, end('puzzle') + 0.2, 775, 385);
  d.pop(ganP, at('gandhi') + 0.05, end('gandhi') + 0.2, 775, 385);
  d.pop(pilP, at('pillars') + 0.05, end('pillars') + 0.2, 775, 385);
  d.pop(saltP, at('whysalt') + 0.05, end('whysalt') + 0.2, 775, 385);
  d.pop(mapP, at('march') + 0.05, end('march') + 0.2, 775, 385);
  d.pop(womP, at('women') + 0.05, end('women') + 0.2, 775, 385);
  d.pop(dhaP, at('dharasana') + 0.05, end('dharasana') + 0.2, 775, 385);
  d.pop(dilP, at('dilemma') + 0.05, end('dilemma') + 0.2, 775, 385);
  d.pop(fixC, at('meerafix') + 0.05, Infinity, 775, 380);

  return t => {
    d.upd(t);
    saltPuz.upd(t);
    gArr1.set(P(t, mid('gandhi', 0.25), 0.35, easeOut));
    gArr2.set(P(t, mid('gandhi', 0.55), 0.35, easeOut));
    [p1, p2, p3].forEach((p, i) => op(p, P(t, mid('pillars', 0.08 + i * 0.26), 0.24, pop)));
    charkha.upd(S.reduce ? 0 : t);
    // Salt March progressive path & walker dot
    const mp = P(t, mid('march', 0.14), 1.6, ease);
    attr(routeLive, 'stroke-dashoffset', (1 - mp).toFixed(4));
    // Approximate quadratic interpolation along route (-235,-72) -> (-28,-38) -> (168,20)
    const wx = mp < 0.5
      ? lerp(-235, -28, mp * 2)
      : lerp(-28, 168, (mp - 0.5) * 2);
    const wy = mp < 0.5
      ? lerp(-72, -38, mp * 2) - Math.sin(mp * Math.PI * 2) * 16
      : lerp(-38, 20, (mp - 0.5) * 2) + Math.sin((mp - 0.5) * Math.PI * 2) * 12;
    attr(walker, 'cx', wx); attr(walker, 'cy', wy);
    op(saltDay, P(t, mid('march', 0.68), 0.25, pop));
    wireArr.set(P(t, mid('dharasana', 0.38), 0.4, easeOut));
    // Dilemma fork
    forkA.set(P(t, mid('dilemma', 0.16), 0.32, easeOut));
    op(optA, P(t, mid('dilemma', 0.20), 0.22, pop));
    forkB.set(P(t, mid('dilemma', 0.38), 0.32, easeOut));
    op(optB, P(t, mid('dilemma', 0.42), 0.22, pop));
    op(levBar, P(t, mid('dilemma', 0.58), 0.24, pop));
  };
});
