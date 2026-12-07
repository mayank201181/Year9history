/* Scene 4: Global Boycotts & the 1980s Pincer.
   Morale vs Money framing -> Sporting boycotts (Olympics 64/70, Gleneagles 1977) ->
   Cultural pressure (Sun City 1985, 1988 Wembley ~600m) ->
   Financial sanctions (1977 UN arms embargo, 1985 Chase Manhattan freeze, 1986 US Act, Barclays/IBM/GM) ->
   Sanctions debate scale (ep6Scale: Thatcher/Reagan vs Desmond Tutu) ->
   SHOWPIECE: Animated 1980s Pincer & Feedback Loop (ep6Pincer) -> Meera split lock-in card. */
scene('sanctions', S => {
  const { at, end, mid } = S;
  const d = hst9Director(S);

  d.add('room', hst9Room(d.bg));
  d.add('stage', hst9StageBg(d.bg));
  d.who('meera'); d.who('mr_hall'); d.who('ledger'); d.who('lens9'); d.who('seal');

  // 1. Intro: Split Morale from Cash ('intro')
  const inP = ep6Panel(d.fg, 710, 440, 'THREE TYPES OF GLOBAL PRESSURE — NEVER LUMP THEM!', HST9.gold);
  ep6Box(inP, -318, -134, 304, 180, 'MORALE & IDENTITY', '• Sporting boycotts\n• Cultural & media boycotts\nShattered white South Africa’s\nillusion of normal status!', { fill: 'rgba(56,189,248,0.14)', stroke: HST9.sky, tCol: '#38BDF8', sCol: '#F8FAFC', tSize: 17.5, sSize: 14 });
  ep6Box(inP, 14, -134, 304, 180, 'CASH & REGIME SURVIVAL', '• Bank loan freezes\n• Economic sanctions\n• Corporate disinvestment\nHit profits & state survival!', { fill: 'rgba(86,214,155,0.16)', stroke: HST9.good, tCol: '#56D69B', sCol: '#F8FAFC', tSize: 17.5, sSize: 14 });
  ep6Box(inP, -318, 66, 636, 120, 'TOP-BAND EXAM SKILL', 'Explaining HOW sporting boycotts differed from banking sanctions\nimmediately lifts Year 9 History essays above simple bullet lists!', { fill: 'rgba(245,183,49,0.14)', stroke: HST9.gold, tCol: '#FFE45C', sCol: '#FFFFFF', tSize: 16.5, sSize: 14.5 });

  // 2. Sporting Boycotts ('sport')
  const spP = ep6Panel(d.fg, 710, 444, '1. SPORTING BOYCOTTS · HIT WHITE MORALE & PRIDE', HST9.sky);
  const sp1 = ep6Box(spP, -318, -138, 304, 168, 'OLYMPIC GAMES BAN', '• Barred from Tokyo 1964\n• Formally expelled in 1970\n• Cut off from world athletics\n  for more than two decades!', { fill: 'rgba(56,189,248,0.14)', stroke: HST9.sky, tCol: '#38BDF8', sCol: '#F8FAFC', tSize: 17, sSize: 14 });
  const sp2 = ep6Box(spP, 14, -138, 304, 168, 'GLENEAGLES AGREEMENT\n(1977)', 'Commonwealth nations\nisolated Springbok rugby\n& cricket teams globally!', { fill: 'rgba(245,183,49,0.15)', stroke: HST9.gold, tCol: '#FFE45C', sCol: '#FFFFFF', tSize: 16.5, sSize: 14 });
  ep6Box(spP, -318, 52, 636, 136, 'PSYCHOLOGICAL IMPACT ON WHITE SOUTH AFRICA', 'Sport sat at the heart of white national identity — isolation proved\nSouth Africa was treated as a global pariah, shattering morale!', { fill: 'rgba(15,23,42,0.9)', stroke: HST9.sky, tCol: '#38BDF8', sCol: '#F8FAFC', tSize: 16.5, sSize: 14.5 });

  // 3. Cultural & Media Pressure ('culture')
  const cuP = ep6Panel(d.fg, 710, 444, '2. CULTURAL & MEDIA PRESSURE · GLOBAL YOUTH VOICE', HST9.violet);
  const cu1 = ep6Box(cuP, -318, -138, 304, 186, 'SUN CITY BOYCOTT (1985)', 'Artists United Against\nApartheid vowed never to\nperform at South Africa’s\nluxury Sun City resort!', { fill: 'rgba(167,139,250,0.16)', stroke: HST9.violet, tCol: '#C4B5FD', sCol: '#F8FAFC', tSize: 17, sSize: 14 });
  const cu2 = ep6Box(cuP, 14, -138, 304, 186, '1988 WEMBLEY CONCERT', 'Nelson Mandela’s 70th\nbirthday tribute watched by\n~600 MILLION viewers\nacross the globe!', { fill: 'rgba(245,183,49,0.16)', stroke: HST9.gold, tCol: '#FFE45C', sCol: '#FFFFFF', tSize: 17, sSize: 14 });
  ep6Box(cuP, -318, 68, 636, 118, 'POLITICAL EFFECT: “FREE NELSON MANDELA!”', 'Mobilised millions of ordinary citizens and students worldwide to\ndemand sanctions and corporate disinvestment from Western leaders!', { fill: 'rgba(86,214,155,0.14)', stroke: HST9.good, tCol: '#56D69B', sCol: '#F8FAFC', tSize: 16.5, sSize: 14.5 });

  // 4. Financial Sanctions & Disinvestment ('money')
  const mnP = ep6Panel(d.fg, 710, 444, '3. ECONOMIC SANCTIONS & DISINVESTMENT · HIT CASH!', HST9.good);
  const m1 = ep6Box(mnP, -318, -140, 304, 144, '1977 UN ARMS EMBARGO', 'Mandatory global ban on\nweapons sales after Soweto\n(raised defence costs sharply)', { stroke: HST9.sky, tCol: '#38BDF8', tSize: 16.5, sSize: 13.8 });
  const m2 = ep6Box(mnP, 14, -140, 304, 144, '1985 BANK LOAN FREEZE', 'Chase Manhattan Bank refused\nto roll over loans → plunged\nthe Rand into debt crisis!', { fill: 'rgba(239,68,68,0.18)', stroke: HST9.bad, tCol: '#FCA5A5', sCol: '#FFFFFF', tSize: 16.5, sSize: 13.8 });
  const m3 = ep6Box(mnP, -318, 22, 304, 166, '1986 US ANTI-APARTHEID ACT', 'US Congress overrode\nPresident Reagan’s veto to\npass Comprehensive\nAnti-Apartheid Act!', { fill: 'rgba(86,214,155,0.16)', stroke: HST9.good, tCol: '#56D69B', sCol: '#FFFFFF', tSize: 16, sSize: 13.8 });
  const m4 = ep6Box(mnP, 14, 22, 304, 166, 'CORPORATE DISINVESTMENT', 'Major multinationals withdrew:\nBarclays · IBM · GM\nStarved Pretoria of foreign\ncapital, fuel & technology!', { fill: 'rgba(245,183,49,0.14)', stroke: HST9.gold, tCol: '#FFE45C', sCol: '#FFFFFF', tSize: 16, sSize: 13.8 });

  // 5. Sanctions Debate Scale ('debate')
  const debP = ep6Panel(d.fg, 710, 444, 'THE 1980s SANCTIONS DEBATE: THATCHER/REAGAN VS TUTU', HST9.gold);
  const scale = ep6Scale(debP, 'THATCHER & REAGAN', 'TUTU & ANC', HST9.bad, HST9.good); tr(scale, 0, -90);
  ep6Box(debP, -318, 6, 304, 182, '“CONSTRUCTIVE ENGAGEMENT”', '• UK PM Thatcher & US Pres.\n  Reagan opposed tough sanctions\n• Claimed job losses would\n  hurt Black South African\n  workers most', { fill: 'rgba(239,68,68,0.14)', stroke: HST9.bad, tCol: '#FCA5A5', sCol: '#F8FAFC', tSize: 15.5, sSize: 13.8 });
  ep6Box(debP, 14, 6, 304, 182, 'DESMOND TUTU’S REPLY', '• Black citizens ALREADY\n  suffered daily oppression\n• Accepted short-term pain\n  to squeeze white bankers &\n  force talks with the ANC!', { fill: 'rgba(86,214,155,0.16)', stroke: HST9.good, tCol: '#56D69B', sCol: '#FFFFFF', tSize: 16, sSize: 13.8 });

  // 6. SHOWPIECE: Animated 1980s Pincer & Feedback Loop ('pincer')
  const pinP = ep6Panel(d.fg, 710, 444, 'THE 1980s PINCER: INTERNAL UNREST + GLOBAL SANCTIONS', HST9.gold);
  const pincer = ep6Pincer(pinP); tr(pincer, 0, 12);

  // 7. Meera Lock-In ('meerafix')
  const fixC = hst9Card(d.fg,
    '**GLOBAL PRESSURE SPLIT LOCKED IN:**\n•  **Sports (Olympics, 1977 Gleneagles)** → shattered **white morale**\n•  **Culture (1985 Sun City, 1988 Wembley)** → global youth pressure\n•  **Finance (1985 Bank Freeze, 1986 US Act)** → crushed **regime cash**\n•  **Feedback loop**: **UDF & COSATU** unrest scared banks into pulling out!',
    { w: 706, size: 20.5, stroke: HST9.good, tab: 'PINCER LOCKED IN', tabCol: '#15803D', boldFill: '#FFE45C' });

  /* Shots */
  d.shot(0, { set: 'room', cast: { mr_hall: { x: 195, y: 475, s: 0.94, mood: 'happy' } } })
    .shot(at('sport') - 0.05, { set: 'stage', cast: { ledger: { x: 195, y: 460, s: 0.95, mood: 'neutral' } } })
    .shot(at('culture') - 0.05, { set: 'stage', cast: { seal: { x: 195, y: 460, s: 0.95, mood: 'happy' } } })
    .shot(at('money') - 0.05, { set: 'stage', cast: { ledger: { x: 195, y: 460, s: 0.95, mood: 'shock' } } })
    .shot(at('debate') - 0.05, { set: 'stage', cast: { lens9: { x: 195, y: 460, s: 0.95, mood: 'neutral' } } })
    .shot(at('pincer') - 0.05, { set: 'stage', cast: { seal: { x: 195, y: 460, s: 0.95, mood: 'happy' } } })
    .shot(at('meerafix') - 0.05, { set: 'room', cast: { meera: { x: 195, y: 475, s: 0.94, mood: 'happy' } } });

  d.pop(inP, at('intro') + 0.05, end('intro') + 0.2, 775, 385);
  d.pop(spP, at('sport') + 0.05, end('sport') + 0.2, 775, 385);
  d.pop(cuP, at('culture') + 0.05, end('culture') + 0.2, 775, 385);
  d.pop(mnP, at('money') + 0.05, end('money') + 0.2, 775, 385);
  d.pop(debP, at('debate') + 0.05, end('debate') + 0.2, 775, 385);
  d.pop(pinP, at('pincer') + 0.05, end('pincer') + 0.2, 775, 385);
  d.pop(fixC, at('meerafix') + 0.05, Infinity, 775, 380);

  return t => {
    d.upd(t);
    op(sp1, P(t, mid('sport', 0.12), 0.24, pop));
    op(sp2, P(t, mid('sport', 0.44), 0.24, pop));
    op(cu1, P(t, mid('culture', 0.12), 0.24, pop));
    op(cu2, P(t, mid('culture', 0.44), 0.24, pop));
    op(m1, P(t, mid('money', 0.06), 0.20, pop));
    op(m2, P(t, mid('money', 0.22), 0.20, pop));
    op(m3, P(t, mid('money', 0.38), 0.20, pop));
    op(m4, P(t, mid('money', 0.54), 0.20, pop));
    const dp = P(t, mid('debate', 0.15), 0.85, ease);
    scale.tilt(lerp(-9, 10, dp));
    pincer.squeeze(P(t, mid('pincer', 0.08), 0.78, linear), t);
  };
});
