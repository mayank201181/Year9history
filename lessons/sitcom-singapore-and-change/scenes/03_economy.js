/* Scene 3: Jurong, MNCs & global geography.
   Discovery "Goh's Folly" crocodile swamps ->
   Entrepot trade to EDB (1961) & Jurong Industrial Estate ->
   Courting MNCs (Shell, Texas Instruments, HP) & climbing the value chain ->
   SHOWPIECE: Maritime & Aviation Hub (Strait of Malacca, PSA crane, Changi jet) ->
   SHOWPIECE: Animated Singapore Island Reclamation (+25%: ~581 km2 -> ~735 km2) ->
   SHOWPIECE: Four National Taps + "City in Nature" & Green Plan 2030 ->
   Balanced Trade-Offs (sand reclamation, sea levels, carbon) -> Meera's fixed card. */
scene('economy', S => {
  const { at, end, mid } = S;
  const d = hst9Director(S);

  d.add('room', hst9Room(d.bg));
  d.add('stage', hst9StageBg(d.bg));
  d.who('meera'); d.who('mr_hall'); d.who('ledger'); d.who('lens9'); d.who('seal');

  /* 1. Discovery: "Goh's Folly" ('puzzle') */
  const puzP = ep8Panel(d.fg, 710, 444, 'DISCOVERY: “GOH’S FOLLY” OR MASTERSTROKE?', HST9.gold);
  ep8Box(puzP, -318, -138, 290, 186, 'CRITICS IN THE 1960s', '“Zero oil! Zero minerals!”\nMocked Dr Goh Keng Swee’s\ncrocodile-filled Jurong swamps\nas “Goh’s Folly”!', { fill: 'rgba(239,68,68,0.15)', stroke: HST9.bad, tCol: '#FCA5A5', sCol: '#F8FAFC', tSize: 16.5, sSize: 14 });
  const folArr = arrow(puzP, -20, -45, 22, -45, { color: HST9.good, width: 6, head: 13 });
  const folWin = ep8Box(puzP, 28, -138, 290, 186, 'SINGAPORE’S GAMBLE', 'Turned tiny size into agility:\n• Export-led industrialisation\n• Global shipping & air hub\n• Clean governance & skills!', { fill: 'rgba(86,214,155,0.16)', stroke: HST9.good, tCol: '#56D69B', sCol: '#F8FAFC', tSize: 16.5, sSize: 14 });
  const folBot = ep8Box(puzP, -318, 72, 636, 108, 'ECONOMICS + GEOGRAPHY WORKING TOGETHER', 'How did Singapore climb from colonial entrepôt port to global hub in ONE generation?', { fill: 'rgba(245,183,49,0.14)', stroke: HST9.gold, tCol: '#FFE45C', sCol: '#FFFFFF', tSize: 17.5, sSize: 15 });

  /* 2. From Entrepot Trade to EDB & Jurong ('entrepot') */
  const entP = ep8Panel(d.fg, 710, 444, 'FROM ENTREPÔT TO EXPORT-LED INDUSTRIALISATION', HST9.sky);
  ep8Box(entP, -318, -138, 284, 174, 'OLD: ENTREPÔT TRADE', 'Imported raw rubber & tin,\nthen re-exported without\nlocal manufacturing.\nCouldn’t solve 1965 job crisis!', { fill: 'rgba(239,68,68,0.14)', stroke: HST9.bad, tCol: '#FCA5A5', sCol: '#F8FAFC', tSize: 16, sSize: 13.5 });
  const pivArr = arrow(entP, -26, -50, 26, -50, { color: HST9.gold, width: 6, head: 13 });
  const newInd = ep8Box(entP, 34, -138, 284, 174, 'NEW: EDB (1961) & JURONG', 'Advised by UN economist\nAlbert Winsemius!\nDr Goh Keng Swee cleared\nswamps for Jurong factories.', { fill: 'rgba(86,214,155,0.16)', stroke: HST9.good, tCol: '#56D69B', sCol: '#F8FAFC', tSize: 16, sSize: 13.5 });
  const jurBar = ep8Box(entP, -318, 58, 636, 122, 'WHY THE URGENT PIVOT AFTER 1965 & 1968?', 'No Malaysian Common Market + Britain’s 1968 “East of Suez” pullout (~20% GDP)\nforced Singapore to make goods for WORLD markets instead!', { fill: 'rgba(56,189,248,0.14)', stroke: HST9.sky, tCol: '#38BDF8', sCol: '#FFFFFF', tSize: 16.5, sSize: 14.5 });

  /* 3. Courting Global MNCs & Value-Chain Climb ('mncs') */
  const mncP = ep8Panel(d.fg, 710, 444, 'COURTING GLOBAL MNCs & CLIMBING THE VALUE CHAIN', HST9.gold);
  ep8Box(mncP, -318, -138, 304, 152, 'WHAT ATTRACTED MNCs?', '• Clean, corruption-free rule\n• English-literate skilled workers\n• Industrial peace & tax breaks', { fill: 'rgba(56,189,248,0.14)', stroke: HST9.sky, tCol: '#38BDF8', sCol: '#F8FAFC', tSize: 16.5, sSize: 14 });
  ep8Box(mncP, 14, -138, 304, 152, 'EARLY GLOBAL GIANTS', '• Shell (refining/energy)\n• Texas Instruments\n• Hewlett-Packard (electronics)', { fill: 'rgba(245,183,49,0.14)', stroke: HST9.gold, tCol: '#FFE45C', sCol: '#F8FAFC', tSize: 16.5, sSize: 14 });
  // Rising value-chain stairs
  const st1 = ep8Box(mncP, -318, 96, 194, 84, '1960s–70s', 'Textiles &\nbasic electronics', { fill: 'rgba(148,163,184,0.18)', stroke: '#94A3B8', tCol: '#E2E8F0', tSize: 16, sSize: 13.5 });
  const st2 = ep8Box(mncP, -97, 64, 194, 116, '1980s–90s', 'Precision tech,\nfinance & shipping', { fill: 'rgba(56,189,248,0.18)', stroke: HST9.sky, tCol: '#38BDF8', tSize: 16, sSize: 13.5 });
  const st3 = ep8Box(mncP, 124, 32, 194, 148, '21st CENTURY', 'Biomedical science,\nsemiconductors &\nglobal finance!', { fill: 'rgba(86,214,155,0.20)', stroke: HST9.good, tCol: '#56D69B', tSize: 16, sSize: 13.5 });

  /* 4. SHOWPIECE Part 1: Maritime & Aviation Hub ('hub') */
  const hubP = ep8Panel(d.fg, 710, 444, 'STRATEGIC GEOGRAPHY: PSA PORT & CHANGI AIRPORT', HST9.sky);
  // Strait of Malacca banner
  ep8Box(hubP, -318, -142, 636, 54, 'STRATEGIC CHOKEPOINT ON THE STRAIT OF MALACCA', null, { fill: 'rgba(56,189,248,0.16)', stroke: HST9.sky, tCol: '#FFE45C', tSize: 16.5 });
  // Left: PSA Container Port + Crane
  E('rect', { x: -318, y: -72, width: 304, height: 254, rx: 14, fill: 'rgba(245,183,49,0.12)', stroke: HST9.gold, 'stroke-width': 2.5 }, hubP);
  T(hubP, -166, -40, 'PSA CONTAINER PORT', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const crane = ep8Crane(hubP, 0.92); tr(crane, -166, 36);
  T(hubP, -166, 118, '1972: Tanjong Pagar containers', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(hubP, -166, 144, '→ Automated Tuas Mega Port!', { size: 14.5, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  // Right: Changi Airport + Plane
  E('rect', { x: 14, y: -72, width: 304, height: 254, rx: 14, fill: 'rgba(56,189,248,0.12)', stroke: HST9.sky, 'stroke-width': 2.5 }, hubP);
  T(hubP, 166, -40, 'CHANGI AIRPORT (1981)', { size: 17.5, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  const plane = ep8Plane(hubP, 0.95); tr(plane, 166, 36);
  T(hubP, 166, 118, 'Built on reclaimed coastal land', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(hubP, 166, 144, 'Replaced Paya Lebar → T5!', { size: 14.5, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  /* 5. SHOWPIECE Part 2: Land Reclamation (+25%) ('reclaim') */
  const recP = ep8Panel(d.fg, 710, 444, 'OVERCOMING LAND SCARCITY: +25% RECLAMATION', HST9.good);
  const isl = ep8Island(recP, 1.32); tr(isl, 0, -24);
  T(recP, -226, 18, 'Tuas Port', { size: 15, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(recP, 232, -22, 'Changi Coast', { size: 15, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  ep8Box(recP, -318, 96, 198, 86, '1965 AREA', '~581 km²', { fill: 'rgba(30,58,95,0.85)', stroke: HST9.gold, tCol: '#CBD5E1', sCol: '#FFE45C', tSize: 15, sSize: 22 });
  const growArr = arrow(recP, -110, 139, -54, 139, { color: HST9.good, width: 6, head: 13 });
  ep8Box(recP, -44, 96, 178, 86, 'GROWTH', '+~25% LAND!', { fill: 'rgba(86,214,155,0.20)', stroke: HST9.good, tCol: '#FFFFFF', sCol: '#56D69B', tSize: 15, sSize: 20 });
  const growArr2 = arrow(recP, 144, 139, 198, 139, { color: HST9.good, width: 6, head: 13 });
  ep8Box(recP, 206, 96, 112, 86, 'TODAY', '~735 km²', { fill: 'rgba(56,189,248,0.18)', stroke: HST9.sky, tCol: '#CBD5E1', sCol: '#38BDF8', tSize: 14.5, sSize: 18 });

  /* 6. SHOWPIECE Part 3: Four National Taps + Green Plan 2030 ('taps') */
  const tapP = ep8Panel(d.fg, 710, 444, 'WATER SECURITY: THE FOUR NATIONAL TAPS', HST9.sky);
  const taps = [
    ep8WaterTap(tapP, -318, -138, 304, 102, 1, 'LOCAL CATCHMENT', 'Reservoirs across the island', '#38BDF8'),
    ep8WaterTap(tapP, 14, -138, 304, 102, 2, 'IMPORTED WATER', 'Piped supply from Johor', '#F5B731'),
    ep8WaterTap(tapP, -318, -18, 304, 102, 3, 'NEWater', 'Ultra-clean reclaimed water', '#56D69B'),
    ep8WaterTap(tapP, 14, -18, 304, 102, 4, 'DESALINATION', 'Seawater turned drinkable', '#A78BFA'),
  ];
  const greenBox = ep8Box(tapP, -318, 102, 636, 80, 'SUSTAINABILITY: “CITY IN NATURE” & GREEN PLAN 2030', 'Turning resource vulnerability into high-tech green corridors & water resilience!', { fill: 'rgba(34,197,94,0.16)', stroke: HST9.good, tCol: '#56D69B', sCol: '#FFFFFF', tSize: 16.5, sSize: 14.5 });

  /* 7. Balanced Trade-Offs ('tradeoff') */
  const trP = hst9Compare(d.fg,
    { title: 'ECONOMIC & GEO GAINS', col: HST9.good,
      body: '• Global maritime & air hub\n  (**Tuas Port**, **Changi T5**)\n• +25% reclaimed land\n• High-tech **NEWater** security\n• Rising jobs & living standards' },
    { title: 'REAL-WORLD TRADE-OFFS', col: HST9.bad,
      body: '• **Marine ecology** impacts of\n  coastal sand reclamation\n• **Rising sea levels** threat\n• Aviation & port **carbon\n  emissions** vs Green Plan 2030' },
    { w: 716 });

  /* 8. Meera's Lock-in Card ('meerafix') */
  const fixC = hst9Card(d.fg,
    '**MEERA’S ECONOMY & GEOGRAPHY — FIXED!**\n•  Zero oil or minerals — beat scarcity via **EDB (1961)**, **Jurong**, & **MNCs**\n•  Strategic hubs: **PSA (1972 → Tuas)** & **Changi Airport (1981 → T5)**\n•  **+25% land reclamation** (~581 → ~735 km²) + **Four National Taps**!\n•  Always pair growth with **environmental & climate trade-offs**!',
    { w: 706, size: 20.5, stroke: HST9.good, tab: 'ECON + GEO LOCKED IN', tabCol: '#15803D', boldFill: '#FFE45C' });

  /* Shots */
  d.shot(0, { set: 'room', cast: { mr_hall: { x: 195, y: 475, s: 0.94, mood: 'happy' } } })
    .shot(at('entrepot') - 0.05, { set: 'stage', cast: { ledger: { x: 195, y: 460, s: 0.95, mood: 'happy' } } })
    .shot(at('mncs') - 0.05, { set: 'stage', cast: { lens9: { x: 195, y: 460, s: 0.95, mood: 'happy' } } })
    .shot(at('hub') - 0.05, { set: 'stage', cast: { seal: { x: 195, y: 460, s: 0.95, mood: 'happy' } } })
    .shot(at('reclaim') - 0.05, { set: 'stage', cast: { ledger: { x: 195, y: 460, s: 0.95, mood: 'smug' } } })
    .shot(at('taps') - 0.05, { set: 'room', cast: { mr_hall: { x: 195, y: 475, s: 0.94, mood: 'happy' } } })
    .shot(at('tradeoff') - 0.05, { set: 'stage', cast: { lens9: { x: 195, y: 460, s: 0.95, mood: 'neutral' } } })
    .shot(at('meerafix') - 0.05, { set: 'room', cast: { meera: { x: 195, y: 475, s: 0.94, mood: 'happy' } } });

  d.pop(puzP, at('puzzle') + 0.05, end('puzzle') + 0.2, 775, 385);
  d.pop(entP, at('entrepot') + 0.05, end('entrepot') + 0.2, 775, 385);
  d.pop(mncP, at('mncs') + 0.05, end('mncs') + 0.2, 775, 385);
  d.pop(hubP, at('hub') + 0.05, end('hub') + 0.2, 775, 385);
  d.pop(recP, at('reclaim') + 0.05, end('reclaim') + 0.2, 775, 385);
  d.pop(tapP, at('taps') + 0.05, end('taps') + 0.2, 775, 385);
  d.pop(trP, at('tradeoff') + 0.05, end('tradeoff') + 0.2, 775, 385);
  d.pop(fixC, at('meerafix') + 0.05, Infinity, 775, 380);

  return t => {
    d.upd(t);
    folArr.set(P(t, mid('puzzle', 0.34), 0.35, easeOut));
    op(folWin, P(t, mid('puzzle', 0.44), 0.28, pop));
    op(folBot, P(t, mid('puzzle', 0.62), 0.28, pop));
    pivArr.set(P(t, mid('entrepot', 0.30), 0.35, easeOut));
    op(newInd, P(t, mid('entrepot', 0.40), 0.28, pop));
    op(jurBar, P(t, mid('entrepot', 0.62), 0.28, pop));
    op(st1, P(t, mid('mncs', 0.22), 0.24, pop));
    op(st2, P(t, mid('mncs', 0.38), 0.24, pop));
    op(st3, P(t, mid('mncs', 0.54), 0.24, pop));
    crane.upd(t);
    tr(plane, 166 + Math.sin(t * 2.4) * 14, 36 + Math.cos(t * 2.4) * 5, 0.95, -6 + Math.sin(t * 2.4) * 4);
    isl.set(P(t, mid('reclaim', 0.16), 0.7, easeOut));
    growArr.set(P(t, mid('reclaim', 0.35), 0.35, easeOut));
    growArr2.set(P(t, mid('reclaim', 0.55), 0.35, easeOut));
    taps.forEach((tp, i) => {
      op(tp, P(t, mid('taps', 0.06 + i * 0.14), 0.22, pop));
      tp.upd(t, i);
    });
    op(greenBox, P(t, mid('taps', 0.68), 0.28, pop));
  };
});
