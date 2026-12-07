/* Scene 3: Biko, Soweto (1976) & 1980s Townships.
   1970s invincible-apartheid puzzle -> Steve Biko & Black Consciousness (verbatim quote + 1977 murder) ->
   SHOWPIECE: 16 June 1976 Soweto Uprising (ep6Placard, Afrikaans decree, Hector Pieterson) ->
   Nationwide ripple (500-700 killed, Youth Day, MK surge, 1977 UN embargo & Gleneagles) ->
   P.W. Botha's "Total Strategy" & 1983 Tricameral exclusion bar -> UDF (400+ groups) & COSATU unions ->
   Archbishop Desmond Tutu (1984 Nobel Peace Prize) -> Sharpeville (1960) vs Soweto (1976) comparison. */
scene('soweto', S => {
  const { at, end, mid } = S;
  const d = hst9Director(S);

  d.add('room', hst9Room(d.bg));
  d.add('stage', hst9StageBg(d.bg));
  d.who('meera'); d.who('mr_hall'); d.who('ledger'); d.who('lens9'); d.who('seal');

  // 1. Discovery Puzzle ('puzzle')
  const puzP = ep6Panel(d.fg, 710, 440, 'DISCOVERY: WHO REIGNITED RESISTANCE IN 1976?', HST9.gold);
  ep6Box(puzP, -318, -138, 304, 152, 'BY 1970: SILENT DECADE', 'Mandela on Robben Island\nANC & PAC banned\nApartheid looked invincible!', { fill: 'rgba(100,116,139,0.20)', stroke: '#94A3B8', tCol: '#E2E8F0', sCol: '#CBD5E1', tSize: 17, sSize: 14 });
  ep6Box(puzP, 14, -138, 304, 152, '16 JUNE 1976 · SOWETO', 'NOT armies or politicians —\nthousands of secondary-school\nteenagers took to the streets!', { fill: 'rgba(245,183,49,0.16)', stroke: HST9.gold, tCol: '#FFE45C', sCol: '#FFFFFF', tSize: 17, sSize: 14 });
  const puzAns = ep6Box(puzP, -318, 36, 636, 152, 'WHAT SINGLE CLASSROOM ORDER SPARKED THEIR MARCH?', 'A decree forcing HALF of high-school subjects in Black schools\nto be taught in Afrikaans — despised as “the language of the oppressor”!', { fill: 'rgba(86,214,155,0.14)', stroke: HST9.good, tCol: '#FFE45C', sCol: '#56D69B', tSize: 16.5, sSize: 14.5 });

  // 2. Steve Biko & Black Consciousness ('biko')
  const bikoP = ep6Panel(d.fg, 710, 444, 'STEVE BIKO & BLACK CONSCIOUSNESS (1969–77)', HST9.sky);
  ep6Box(bikoP, -318, -140, 636, 118, 'STEVE BIKO (FOUNDER OF SASO & BCM):', '“The most potent weapon in the hands of the oppressor\nis the mind of the oppressed.”', { fill: 'rgba(56,189,248,0.16)', stroke: HST9.sky, tCol: '#FFE45C', sCol: '#FFFFFF', tSize: 16.5, sSize: 16 });
  const bL = ep6Box(bikoP, -318, -4, 304, 192, 'PSYCHOLOGICAL LIBERATION', '• Cast off enforced inferiority\n• Unite African, Coloured &\n  Indian South Africans\n• Build self-reliant clinics\n  (echoing Black Power)', { fill: 'rgba(86,214,155,0.14)', stroke: HST9.good, tCol: '#56D69B', sCol: '#F8FAFC', tSize: 16, sSize: 13.8 });
  const bR = ep6Box(bikoP, 14, -4, 304, 192, 'SEPTEMBER 1977', 'Beaten to death in\npolice custody —\nprovoking worldwide\nrevulsion & solidarity!', { fill: 'rgba(239,68,68,0.18)', stroke: HST9.bad, tCol: '#FCA5A5', sCol: '#FFFFFF', tSize: 17, sSize: 14.5 });

  // 3. SHOWPIECE: 16 June 1976 Soweto Uprising ('soweto')
  const sowP = ep6Panel(d.fg, 710, 444, '16 JUNE 1976 · THE SOWETO UPRISING', HST9.bad);
  const plac = ep6Placard(sowP, 'NO COMPULSORY\nAFRIKAANS!', 0.92); tr(plac, -172, -52);
  ep6Box(sowP, -18, -138, 336, 166, '~15,000–20,000 PUPILS MARCHED', '• Protested forced Afrikaans for\n  maths & social studies in\n  crowded Bantu Education schools\n• Police opened fire on unarmed\n  schoolchildren!', { fill: 'rgba(245,183,49,0.14)', stroke: HST9.gold, tCol: '#FFE45C', sCol: '#F8FAFC', tSize: 15.5, sSize: 13.8 });
  const hecBox = ep6Box(sowP, -318, 48, 636, 140, 'SAM NZIMA’S PHOTOGRAPH OF 12-YEAR-OLD HECTOR PIETERSON', 'Carried dying by Mbuyisa Makhubo — flashed onto front pages worldwide,\nshattering fear among Black youth and exposing apartheid’s brutality!', { fill: 'rgba(239,68,68,0.18)', stroke: HST9.bad, tCol: '#FCA5A5', sCol: '#FFFFFF', tSize: 16, sSize: 14 });

  // 4. Nationwide Ripple & 1977 International Backlash ('ripple')
  const ripP = ep6Panel(d.fg, 710, 444, 'CONSEQUENCES OF SOWETO (1976–1977)', HST9.gold);
  const r1 = ep6Box(ripP, -318, -140, 202, 178, 'NATIONWIDE\nREVOLT', 'Over 176 (est.\n500–700) killed\nas protests swept\nSouth Africa', { fill: 'rgba(239,68,68,0.16)', stroke: HST9.bad, tCol: '#FCA5A5', sCol: '#FFFFFF', tSize: 15.5, sSize: 13.5 });
  const r2 = ep6Box(ripP, -101, -140, 202, 178, 'MK REVIVED\nIN EXILE', 'Thousands of\nfearless youth fled\nabroad to join MK\n& Oliver Tambo', { fill: 'rgba(56,189,248,0.14)', stroke: HST9.sky, tCol: '#38BDF8', sCol: '#FFFFFF', tSize: 15.5, sSize: 13.5 });
  const r3 = ep6Box(ripP, 116, -140, 202, 178, '1977 GLOBAL\nEMBARGOES', 'Mandatory UN\narms embargo &\nGleneagles\nsports boycott!', { fill: 'rgba(86,214,155,0.16)', stroke: HST9.good, tCol: '#56D69B', sCol: '#FFFFFF', tSize: 15.5, sSize: 13.5 });
  ep6Box(ripP, -318, 60, 636, 128, '16 JUNE = YOUTH DAY IN SOUTH AFRICA', 'Soweto broke the quiet of the 1960s and mobilised a new fearless generation!', { fill: 'rgba(245,183,49,0.14)', stroke: HST9.gold, tCol: '#FFE45C', sCol: '#F8FAFC', tSize: 17, sSize: 14.5 });

  // 5. P.W. Botha's "Total Strategy" & 1983 Tricameral Parliament ('botha')
  const botP = ep6Panel(d.fg, 710, 444, '1980s · P.W. BOTHA’S “TOTAL STRATEGY” BACKFIRED', HST9.bad);
  E('rect', { x: -318, y: -140, width: 636, height: 132, rx: 14, fill: 'rgba(15,23,42,0.9)', stroke: HST9.gold, 'stroke-width': 2.5 }, botP);
  T(botP, 0, -110, '1983 TRICAMERAL PARLIAMENT: WHO STILL HAD ZERO VOTE?', { size: 15, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: -286, y: -88, width: 572, height: 34, rx: 8, fill: '#1E293B', stroke: '#475569', 'stroke-width': 2 }, botP);
  const triW = E('rect', { x: -286, y: -88, width: 0, height: 34, rx: 6, fill: '#38BDF8' }, botP);
  const triX = E('rect', { x: -143, y: -88, width: 0, height: 34, rx: 8, fill: '#EF4444' }, botP);
  T(botP, -214, -66, 'White + Ltd Col/Ind', { size: 12, weight: 800, anchor: 'middle', fill: '#0F172A' });
  T(botP, 72, -66, '~75% BLACK MAJORITY: COMPLETELY EXCLUDED!', { size: 14, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(botP, 0, -28, 'Relaxed minor petty rules to win Western favour while keeping grand apartheid intact!', { size: 13.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  ep6Box(botP, -318, 12, 636, 176, 'PAIRED WITH HARSH STATES OF EMERGENCY (1985–90)', '• Troops in townships, mass detentions without trial & media censorship\n• Instead of crushing protest, Botha’s sham parliament united millions\n  of South Africans to make the townships UNGOVERNABLE!', { fill: 'rgba(239,68,68,0.16)', stroke: HST9.bad, tCol: '#FCA5A5', sCol: '#FFFFFF', tSize: 16.5, sSize: 14.5 });

  // 6. UDF (1983) & COSATU (1985) ('udf')
  const udfP = ep6Panel(d.fg, 710, 444, 'MAKING TOWNSHIPS UNGOVERNABLE: UDF & COSATU', HST9.good);
  const uBox = ep6Box(udfP, -318, -138, 304, 240, 'UDF (FOUNDED 1983)', 'United Democratic Front\n• Non-racial coalition of\n  400+ civic, church,\n  student & local groups\n• Rent boycotts, school\n  boycotts & shop boycotts!', { fill: 'rgba(56,189,248,0.14)', stroke: HST9.sky, tCol: '#38BDF8', sCol: '#F8FAFC', tSize: 17, sSize: 14 });
  const cBox = ep6Box(udfP, 14, -138, 304, 240, 'COSATU (FOUNDED 1985)', 'Black Trade Union Congress\n• Organised nationwide\n  workers’ stay-aways\n• Mine & factory strikes\n• Directly paralysed\n  apartheid business profits!', { fill: 'rgba(86,214,155,0.16)', stroke: HST9.good, tCol: '#56D69B', sCol: '#F8FAFC', tSize: 17, sSize: 14 });
  ep6Box(udfP, -318, 118, 636, 70, 'RESULT: WHITE BUSINESS LEADERS BEGAN DEMANDING NEGOTIATIONS!', 'Apartheid’s own dependence on Black workers became resistance’s greatest weapon.', { fill: 'rgba(245,183,49,0.14)', stroke: HST9.gold, tCol: '#FFE45C', sCol: '#F8FAFC', tSize: 15.5, sSize: 13.5 });

  // 7. Archbishop Desmond Tutu ('tutu')
  const tutP = ep6Panel(d.fg, 710, 440, 'ARCHBISHOP DESMOND TUTU · MORAL AUTHORITY', HST9.gold);
  ep6Box(tutP, -318, -136, 636, 126, '1984 NOBEL PEACE PRIZE LAUREATE', 'Spoke fearlessly inside South Africa while Mandela was imprisoned —\ngiving the anti-apartheid cause unmistakable global moral weight!', { fill: 'rgba(245,183,49,0.16)', stroke: HST9.gold, tCol: '#FFE45C', sCol: '#FFFFFF', tSize: 18, sSize: 14.5 });
  ep6Box(tutP, -318, 12, 304, 174, 'AT HOME', 'Championed peaceful\nprotest, church sanctuary\n& non-racial unity\n(future “Rainbow Nation”)', { stroke: HST9.sky, tCol: '#38BDF8', sCol: '#F8FAFC', tSize: 17, sSize: 14 });
  ep6Box(tutP, 14, 12, 304, 174, 'ABROAD', 'Campaigned tirelessly\nfor tough international\neconomic & financial\nsanctions on Pretoria!', { stroke: HST9.good, tCol: '#56D69B', sCol: '#F8FAFC', tSize: 17, sSize: 14 });

  // 8. Meera Sharpeville vs Soweto Lock-In ('meerafix')
  const cmp = hst9Compare(d.fg,
    { title: '1960 · SHARPEVILLE', col: HST9.bad, body: '• Organised by **PAC**\n• Protested **passbooks**\n• **69 killed** by police\n• Triggered **ANC/PAC ban** & **MK** sabotage' },
    { title: '1976 · SOWETO', col: HST9.sky, body: '• Led by **schoolchildren**\n• Protested **Afrikaans**\n• **Hector Pieterson** killed\n• Sparked **youth revolt** & **1977 UN embargo**' },
    { w: 720 }
  );

  /* Shots */
  d.shot(0, { set: 'room', cast: { mr_hall: { x: 195, y: 475, s: 0.94, mood: 'happy' } } })
    .shot(at('biko') - 0.05, { set: 'stage', cast: { lens9: { x: 195, y: 460, s: 0.95, mood: 'neutral' } } })
    .shot(at('soweto') - 0.05, { set: 'stage', cast: { ledger: { x: 195, y: 460, s: 0.95, mood: 'sad' } } })
    .shot(at('ripple') - 0.05, { set: 'stage', cast: { seal: { x: 195, y: 460, s: 0.95, mood: 'shock' } } })
    .shot(at('botha') - 0.05, { set: 'room', cast: { mr_hall: { x: 195, y: 475, s: 0.94, mood: 'annoyed' } } })
    .shot(at('udf') - 0.05, { set: 'stage', cast: { ledger: { x: 195, y: 460, s: 0.95, mood: 'happy' } } })
    .shot(at('tutu') - 0.05, { set: 'stage', cast: { lens9: { x: 195, y: 460, s: 0.95, mood: 'happy' } } })
    .shot(at('meerafix') - 0.05, { set: 'room', cast: { meera: { x: 195, y: 475, s: 0.94, mood: 'happy' } } });

  d.pop(puzP, at('puzzle') + 0.05, end('puzzle') + 0.2, 775, 385);
  d.pop(bikoP, at('biko') + 0.05, end('biko') + 0.2, 775, 385);
  d.pop(sowP, at('soweto') + 0.05, end('soweto') + 0.2, 775, 385);
  d.pop(ripP, at('ripple') + 0.05, end('ripple') + 0.2, 775, 385);
  d.pop(botP, at('botha') + 0.05, end('botha') + 0.2, 775, 385);
  d.pop(udfP, at('udf') + 0.05, end('udf') + 0.2, 775, 385);
  d.pop(tutP, at('tutu') + 0.05, end('tutu') + 0.2, 775, 385);
  d.pop(cmp, at('meerafix') + 0.05, Infinity, 775, 385);

  return t => {
    d.upd(t);
    op(puzAns, P(t, mid('puzzle', 0.45), 0.35, pop));
    op(bL, P(t, mid('biko', 0.32), 0.25, pop));
    op(bR, P(t, mid('biko', 0.65), 0.25, pop));
    plac.lift(P(t, mid('soweto', 0.10), 0.55, linear));
    op(hecBox, P(t, mid('soweto', 0.52), 0.28, pop));
    op(r1, P(t, mid('ripple', 0.10), 0.24, pop));
    op(r2, P(t, mid('ripple', 0.38), 0.24, pop));
    op(r3, P(t, mid('ripple', 0.65), 0.24, pop));
    const tp = P(t, mid('botha', 0.22), 0.55, easeOut);
    attr(triW, 'width', 143 * tp);
    attr(triX, 'width', 429 * tp);
    op(uBox, P(t, mid('udf', 0.12), 0.25, pop));
    op(cBox, P(t, mid('udf', 0.50), 0.25, pop));
  };
});
