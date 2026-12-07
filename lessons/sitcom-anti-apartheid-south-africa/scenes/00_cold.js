/* Scene 0: Cold open (no card).
   Room H4 Archive Audit -> Meera unveils her draft South Africa board with 4 myths ->
   SHOWPIECE: Ledger confessional reveals Mandela's non-violent 1950s + PAC Sharpeville (69) -> MK (1961) ->
   Seal confessional reveals internal resistance driving the 1985 bank freeze ->
   Lens confessional reframes de Klerk's realism & Tutu's restorative TRC ->
   Mr Hall frames majority vs minority context & 5-part roadmap -> FOOTNOTE FILES Ep 6 title card. */
scene('cold', S => {
  const { at, end, mid } = S;
  const d = hst9Director(S);

  d.add('room', hst9Room(d.bg));
  d.add('title', hst9Title(d.bg, 'Episode 6: Anti-Apartheid in South Africa'), (t, g) => g.set(clamp((t - at('title')) / 1.3)));
  d.who('meera'); d.who('mr_hall'); d.who('ledger'); d.who('lens9'); d.who('seal');

  // 1. Establishing shot ('open')
  const cAlert = hst9Card(d.fg,
    '**ARCHIVE AUDIT — FOUR CLASSIC APARTHEID MYTHS:**\n1.  **Nelson Mandela** always favoured armed revolt from the start   ✗\n2.  The **ANC** organised the 1960 **Sharpeville** protest   ✗\n3.  Foreign **sanctions** alone ended apartheid while people waited   ✗\n4.  The **TRC** jailed apartheid officials like the Nuremberg Trials   ✗',
    { w: 710, size: 21.5, stroke: HST9.bad, tab: 'ROOM H4 · ARCHIVE ALERT', tabCol: '#DC2626', boldFill: '#FFE45C' });
  const loc = chip(d.fg, 'Room H4 · Year 9 History Archive Studio · Singapore', { size: 21, fill: 'rgba(28,20,38,0.94)', stroke: HST9.gold, sw: 3, color: '#FFFFFF' });

  // 2. Meera's chaotic draft board ('meera1')
  const meeraG = ep6Panel(d.fg, 696, 376, 'MEERA’S DRAFT SOUTH AFRICA CORKBOARD', HST9.gold);
  E('rect', { x: -318, y: -112, width: 636, height: 268, rx: 14, fill: 'rgba(146,64,14,0.22)', stroke: '#B45309', 'stroke-width': 2.5 }, meeraG);
  ep6Box(meeraG, -298, -94, 286, 108, '“MANDELA = ARMED ONLY!” ✗', 'Always favoured guerrilla war?!', { fill: 'rgba(239,68,68,0.20)', stroke: HST9.bad, tCol: '#FCA5A5', sCol: '#FECACA', tSize: 16, sSize: 13.5 });
  ep6Box(meeraG, 12, -94, 286, 108, '“ANC LED SHARPEVILLE!” ✗', 'Mixed up ANC & Sobukwe’s PAC?!', { fill: 'rgba(239,68,68,0.20)', stroke: HST9.bad, tCol: '#FCA5A5', sCol: '#FECACA', tSize: 16, sSize: 13.5 });
  ep6Box(meeraG, -298, 30, 286, 108, '“SANCTIONS DID IT ALL!” ✗', 'Ignored Soweto, UDF & COSATU?!', { fill: 'rgba(239,68,68,0.20)', stroke: HST9.bad, tCol: '#FCA5A5', sCol: '#FECACA', tSize: 16, sSize: 13.5 });
  ep6Box(meeraG, 12, 30, 286, 108, '“TRC = NUREMBERG!” ✗', 'Sent officials to the gallows?!', { fill: 'rgba(239,68,68,0.20)', stroke: HST9.bad, tCol: '#FCA5A5', sCol: '#FECACA', tSize: 16, sSize: 13.5 });

  // 3. SHOWPIECE: Ledger confessional ('ledger1') — 1950s peaceful -> 1960 PAC Sharpeville -> 1961 MK
  const ledG = ep6Panel(d.fg, 696, 376, 'LEDGER’S TIMELINE FACT-CHECK!', HST9.bad);
  const b50 = ep6Box(ledG, -314, -104, 194, 166, '1950s PEACEFUL', 'Mandela led strict\nnon-violence\n(Defiance 1952)', { fill: 'rgba(56,189,248,0.16)', stroke: HST9.sky, tCol: '#38BDF8', sCol: '#F8FAFC', tSize: 16, sSize: 13.5 });
  const a1 = arrow(ledG, -116, -22, -96, -22, { color: HST9.bad, width: 4.5, head: 12 });
  const b60 = ep6Box(ledG, -92, -104, 194, 166, '21 MAR 1960', 'Robert Sobukwe’s\nPAC protest!\n69 killed · Banned', { fill: 'rgba(239,68,68,0.20)', stroke: HST9.bad, tCol: '#FCA5A5', sCol: '#FFFFFF', tSize: 16, sSize: 13.5 });
  const a2 = arrow(ledG, 106, -22, 126, -22, { color: HST9.gold, width: 4.5, head: 12 });
  const b61 = ep6Box(ledG, 130, -104, 184, 166, 'DEC 1961: MK', 'Mandela turned to\ninfrastructure\nsabotage only then!', { fill: 'rgba(245,183,49,0.16)', stroke: HST9.gold, tCol: '#FFE45C', sCol: '#F8FAFC', tSize: 16, sSize: 13.5 });
  ep6Box(ledG, -314, 80, 628, 72, 'CORRECTION: PAC ORGANISED SHARPEVILLE — BOTH ANC & PAC WERE BANNED', 'Legal peaceful protest was shut down with bullets before MK existed.', { fill: 'rgba(15,23,42,0.9)', stroke: HST9.good, tCol: '#56D69B', sCol: '#CBD5E1', tSize: 15, sSize: 13.5 });
  const timeStamp = hst9Stamp(d.fg, 'CHECK THE DATE!', '#EF4444');

  // 4. Seal confessional ('seal1') — Internal resistance triggered the 1985 bank freeze
  const sealG = ep6Panel(d.fg, 696, 376, 'SEAL: INTERNAL UNREST TRIGGERED SANCTIONS!', HST9.violet);
  const s1 = ep6Box(sealG, -314, -102, 194, 140, 'SOWETO (1976)', 'Fearless youth\nprotesting Afrikaans\nreignited revolt', { stroke: HST9.gold, tCol: '#FFE45C', tSize: 16, sSize: 13.5 });
  const s2 = ep6Box(sealG, -97, -102, 194, 140, 'UDF (1983)', '400+ civic groups\nrunning rent &\nshop boycotts', { stroke: HST9.sky, tCol: '#38BDF8', tSize: 16, sSize: 13.5 });
  const s3 = ep6Box(sealG, 120, -102, 194, 140, 'COSATU (1985)', 'Black trade unions\nparalysing mines &\nfactories', { stroke: HST9.good, tCol: '#56D69B', tSize: 16, sSize: 13.5 });
  ep6Box(sealG, -314, 58, 628, 94, 'UNGOVERNABLE TOWNSHIPS → 1985 FOREIGN BANK LOAN FREEZE!', 'Banks pulled out because South Africans made apartheid impossible to rule!', { fill: 'rgba(86,214,155,0.16)', stroke: HST9.good, tCol: '#56D69B', sCol: '#FFFFFF', tSize: 16.5, sSize: 14 });

  // 5. Lens confessional ('lens1') — De Klerk's realism + Tutu's restorative TRC
  const lensG = ep6Panel(d.fg, 696, 376, 'LENS: REALISM & RESTORATIVE JUSTICE!', HST9.sky);
  ep6Box(lensG, -316, -104, 304, 252, 'F.W. DE KLERK (1990)', '• Conservative NP politician\n• Did NOT always oppose\n  apartheid!\n• Pivoted from economic\n  crisis, unrest & 1989\n  Cold War collapse', { fill: 'rgba(56,189,248,0.12)', stroke: HST9.sky, tCol: '#38BDF8', sCol: '#F8FAFC', tSize: 17, sSize: 14 });
  ep6Box(lensG, 12, -104, 304, 252, 'DESMOND TUTU’S TRC', '• NOT Nuremberg executions!\n• Rooted in restorative\n  justice (ubuntu)\n• Full public truth in\n  exchange for amnesty\n  to prevent civil war', { fill: 'rgba(245,183,49,0.14)', stroke: HST9.gold, tCol: '#FFE45C', sCol: '#F8FAFC', tSize: 17, sSize: 14 });

  // 6. Mr Hall roadmap ('hall1')
  const cHall = hst9Card(d.fg,
    '**ROOM H4 INVESTIGATION (1948–1994):**\n•  **Black Majority (~70–75%)** ruled by **White Minority (~15–20%)**\n•  **1948–59**: Five pillar laws & **13% Bantustans**\n•  **1952–64**: Defiance, **Sharpeville (1960)**, MK & **Rivonia**\n•  **1976–94**: **Biko, Soweto**, **1980s Pincer**, **1994 vote** & **TRC**!',
    { w: 688, size: 20.5, stroke: HST9.good, tab: 'ROOM H4 MISSION', tabCol: '#0F766E', boldFill: '#56D69B' });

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

  d.lower('meera', at('meera1') + 0.08, 2.6);
  d.lower('ledger', at('ledger1') + 0.08, 2.6);
  d.lower('seal', at('seal1') + 0.08, 2.6);
  d.lower('lens9', at('lens1') + 0.08, 2.6);
  d.lower('mr_hall', at('hall1') + 0.08, 2.6);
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
    op(b50, P(t, mid('ledger1', 0.05), 0.25, pop));
    a1.set(P(t, mid('ledger1', 0.28), 0.22, easeOut));
    op(b60, P(t, mid('ledger1', 0.34), 0.25, pop));
    a2.set(P(t, mid('ledger1', 0.62), 0.22, easeOut));
    op(b61, P(t, mid('ledger1', 0.68), 0.25, pop));
    const stOn = t >= mid('ledger1', 0.74) && t < end('ledger1') + 0.15;
    op(timeStamp, stOn ? 1 : 0);
    if (stOn) { tr(timeStamp, 975, 224, 0.36); timeStamp.set(P(t, mid('ledger1', 0.74), 0.3, linear)); }
    op(s1, P(t, mid('seal1', 0.12), 0.24, pop));
    op(s2, P(t, mid('seal1', 0.30), 0.24, pop));
    op(s3, P(t, mid('seal1', 0.48), 0.24, pop));
  };
});
