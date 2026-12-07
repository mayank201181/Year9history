/* Scene 5: Liberation, justice & memory (1945–1948 and today).
   Allied liberation (27 Jan 1945 Auschwitz-Birkenau -> International Holocaust Remembrance Day + April 1945) ->
   Nuremberg Trials (1945–46, 22 leaders, 3 charges) ->
   SHOWPIECE Nuremberg Legal Principle ("just following orders" rejected + animated scales + ICC legacy) ->
   Raphael Lemkin (1944) & UN Genocide Convention (9 Dec 1948) + Universal Declaration of Human Rights ->
   Historical Significance essay model (Immediate vs Long-Term) ->
   Modern Media Literacy safeguard -> Meera's L-N-G Post-War Justice Timeline. */
scene('memory', S => {
  const { at, end, mid } = S;
  const d = hst9Director(S);

  d.add('room', hst9Room(d.bg));
  d.add('stage', hst9StageBg(d.bg));
  d.who('meera'); d.who('mr_hall'); d.who('ledger'); d.who('lens9'); d.who('seal');

  /* 1. Allied Liberation ('liberation') */
  const libP = ep3Panel(d.fg, 710, 444, 'ALLIED LIBERATION OF THE CAMPS (1944–1945)', HST9.gold);
  const libCandle = ep3Candle(libP, 0.78); tr(libCandle, -256, -42);
  ep3Box(libP, -196, -130, 510, 148, '27 JANUARY 1945: AUSCHWITZ-BIRKENAU LIBERATED', 'Soviet Red Army forces liberated the largest camp complex.\n\nDesignated by the UN (2005) as\nInternational Holocaust Remembrance Day', {
    fill: 'rgba(245,183,49,0.16)', stroke: HST9.gold, tCol: '#FFE45C', sCol: '#FFFFFF', tSize: 17.5, sSize: 14.5,
  });
  const lib2 = ep3Box(libP, -314, 42, 628, 140, 'APRIL 1945: WESTERN ALLIED LIBERATIONS', 'British & American forces liberated camps in Germany:\nBergen-Belsen · Buchenwald · Dachau\n\nRevealing the full horror of Nazi crimes to the world.', {
    fill: 'rgba(56,189,248,0.14)', stroke: HST9.sky, tCol: '#38BDF8', sCol: '#FFFFFF', tSize: 17, sSize: 14.5,
  });

  /* 2. Nuremberg Trials (1945–1946) ('nuremberg') */
  const nurP = ep3Panel(d.fg, 710, 440, 'THE NUREMBERG TRIALS (1945–1946)', HST9.sky);
  ep3Box(nurP, -312, -132, 624, 78, 'INTERNATIONAL MILITARY TRIBUNAL', 'Prosecuted 22 major Nazi leaders under international law', {
    fill: 'rgba(56,189,248,0.16)', stroke: HST9.sky, tCol: '#38BDF8', sCol: '#FFFFFF', tSize: 18, sSize: 15,
  });
  const ch1 = ep3Box(nurP, -312, -30, 196, 140, 'CHARGE 1', 'War Crimes\n(violations of\nlaws of war)', { stroke: HST9.gold, tCol: '#FFE45C', tSize: 16.5, sSize: 14 });
  const ch2 = ep3Box(nurP, -98, -30, 196, 140, 'CHARGE 2', 'Crimes against\nPeace (waging\naggressive war)', { stroke: HST9.sky, tCol: '#38BDF8', tSize: 16.5, sSize: 14 });
  const ch3 = ep3Box(nurP, 116, -30, 196, 140, 'CHARGE 3', 'Crimes against\nHumanity\n(mass murder)', { fill: 'rgba(239,68,68,0.18)', stroke: HST9.bad, tCol: '#FCA5A5', tSize: 16.5, sSize: 14 });
  T(nurP, 0, 160, 'First time national leaders were held personally accountable in an international court.', { size: 15.5, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  /* 3. SHOWPIECE: Nuremberg Legal Principle & Modern Courts ('orders') */
  const ordP = ep3Panel(d.fg, 710, 444, 'NUREMBERG’S LANDMARK LEGAL PRINCIPLE', HST9.good);
  // Left: Animated scales of justice
  E('rect', { x: -314, y: -134, width: 248, height: 318, rx: 14, fill: 'rgba(15,23,42,0.92)', stroke: HST9.gold, 'stroke-width': 2.5 }, ordP);
  T(ordP, -190, -104, 'INTERNATIONAL LAW', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const scales = ep3Scales(ordP, 0.88); tr(scales, -190, 26);
  T(ordP, -190, 142, 'Individual Moral &\nLegal Responsibility', { size: 14.5, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  // Right: Rule + modern inheritance
  ep3Box(ordP, -50, -134, 364, 148, 'PERMANENT PRECEDENT', '“Just following orders” is\nNEVER a valid legal defence\nfor atrocities or mass murder.', {
    fill: 'rgba(86,214,155,0.16)', stroke: HST9.good, tCol: '#56D69B', sCol: '#FFFFFF', tSize: 17.5, sSize: 15,
  });
  ep3Box(ordP, -50, 32, 364, 152, 'MODERN GLOBAL LEGACY', 'Directly shaped later war-crimes\ntribunals for Rwanda & former\nYugoslavia — and the permanent\nInternational Criminal Court (The Hague)', {
    fill: 'rgba(56,189,248,0.14)', stroke: HST9.sky, tCol: '#38BDF8', sCol: '#FFFFFF', tSize: 17, sSize: 14,
  });

  /* 4. Raphael Lemkin & 1948 UN Genocide Convention ('genocide') */
  const genP = ep3Panel(d.fg, 710, 444, 'DEFINING GENOCIDE & HUMAN RIGHTS (1944–1948)', HST9.violet);
  const gTop = ep3Box(genP, -314, -134, 628, 122, '1944: RAPHAEL LEMKIN COINS “GENOCIDE”', 'Polish-Jewish jurist defined genocide as:\n“Intentional destruction, in whole or in part, of a national, ethnic, racial, or religious group”', {
    fill: 'rgba(167,139,250,0.16)', stroke: HST9.violet, tCol: '#C4B5FD', sCol: '#FFFFFF', tSize: 17, sSize: 14,
  });
  const gLeft = ep3Box(genP, -314, 12, 302, 172, '9 DECEMBER 1948', 'UN Genocide Convention\n\nLegally defined genocide as\nan international crime\n(ratified by 150+ nations)', {
    fill: 'rgba(86,214,155,0.16)', stroke: HST9.good, tCol: '#56D69B', sCol: '#FFFFFF', tSize: 17.5, sSize: 14,
  });
  const gRight = ep3Box(genP, 12, 12, 302, 172, '10 DECEMBER 1948', 'Universal Declaration of\nHuman Rights (UDHR)\n\nAdopted just ONE day later\nto protect universal dignity', {
    fill: 'rgba(56,189,248,0.16)', stroke: HST9.sky, tCol: '#38BDF8', sCol: '#FFFFFF', tSize: 17.5, sSize: 14,
  });

  /* 5. Historical Significance Essay Model ('signif') */
  const sigP = hst9Compare(d.fg,
    { title: 'IMMEDIATE CONSEQUENCES', col: HST9.gold,
      body: '• Murder of **six million Jews** and millions of other victims\n• Devastation of centuries-old European Jewish communities\n• **Nuremberg Trials (1945–46)** prosecuting 22 major leaders' },
    { title: 'LONG-TERM GLOBAL LEGACY', col: HST9.good,
      body: '• **1948 UN Genocide Convention** & **Universal Declaration of Human Rights**\n• Modern international tribunals & **ICC** in The Hague\n• **27 January** global Holocaust education & remembrance' },
    { w: 720 });

  /* 6. Modern Media Literacy Safeguard ('media') */
  const medP = ep3Panel(d.fg, 710, 428, 'WHY MEMORY MATTERS TODAY: MEDIA LITERACY', HST9.sky);
  ep3Box(medP, -312, -118, 624, 114, 'RECOGNISING EARLY WARNING SIGNS', 'Studying Nazi propaganda trains modern citizens to identify:\nScapegoating · Conspiracy theories · Dehumanising language', {
    fill: 'rgba(56,189,248,0.16)', stroke: HST9.sky, tCol: '#38BDF8', sCol: '#FFFFFF', tSize: 18, sSize: 15,
  });
  ep3Box(medP, -312, 20, 624, 134, 'CIVIC RESPONSIBILITY IN EVERY GENERATION', 'Persecution began with words, lies, and silence — long before camps.\nCritical thinking and standing up against hatred protect human dignity today.', {
    fill: 'rgba(86,214,155,0.14)', stroke: HST9.good, tCol: '#56D69B', sCol: '#FFFFFF', tSize: 17.5, sSize: 15,
  });

  /* 7. Meera's L-N-G Post-War Justice Timeline ('summary') */
  const lngP = ep3Panel(d.fg, 710, 434, 'POST-WAR JUSTICE MILESTONES: L–N–G (1945–1948)', HST9.gold);
  const l1 = ep3Box(lngP, -314, -110, 192, 224, 'L · LIBERATION', '27 January 1945\n\nAuschwitz-Birkenau\nliberated by\nSoviet forces\n(Remembrance Day)', {
    fill: 'rgba(245,183,49,0.14)', stroke: HST9.gold, tCol: '#FFE45C', sCol: '#FFFFFF', tSize: 16.5, sSize: 13.5,
  });
  const lArr1 = arrow(lngP, -118, 2, -100, 2, { color: HST9.gold, width: 4.5, head: 10 });
  const l2 = ep3Box(lngP, -96, -110, 192, 224, 'N · NUREMBERG', '1945–1946\n\n22 Nazi leaders\ntried · “Following\norders” rejected\nas a legal defence', {
    fill: 'rgba(56,189,248,0.14)', stroke: HST9.sky, tCol: '#38BDF8', sCol: '#FFFFFF', tSize: 16.5, sSize: 13.5,
  });
  const lArr2 = arrow(lngP, 100, 2, 118, 2, { color: HST9.good, width: 4.5, head: 10 });
  const l3 = ep3Box(lngP, 122, -110, 192, 224, 'G · GENOCIDE', 'December 1948\n\nUN Genocide\nConvention (9 Dec)\n& Human Rights\nDeclaration (10 Dec)', {
    fill: 'rgba(86,214,155,0.16)', stroke: HST9.good, tCol: '#56D69B', sCol: '#FFFFFF', tSize: 16.5, sSize: 13.5,
  });
  T(lngP, 0, 158, 'L–N–G anchors both immediate post-war justice and modern international law.', { size: 15.5, weight: 800, anchor: 'middle', fill: '#E2E8F0', font: FB });

  /* Shots */
  d.shot(0, { set: 'stage', cast: { ledger: { x: 195, y: 460, s: 0.95, mood: 'neutral' } } })
    .shot(at('nuremberg') - 0.05, { set: 'stage', cast: { seal: { x: 195, y: 460, s: 0.95, mood: 'neutral' } } })
    .shot(at('orders') - 0.05, { set: 'room', cast: { mr_hall: { x: 195, y: 475, s: 0.94, mood: 'neutral' } } })
    .shot(at('genocide') - 0.05, { set: 'stage', cast: { lens9: { x: 195, y: 460, s: 0.95, mood: 'happy' } } })
    .shot(at('signif') - 0.05, { set: 'stage', cast: { seal: { x: 195, y: 460, s: 0.95, mood: 'neutral' } } })
    .shot(at('media') - 0.05, { set: 'room', cast: { mr_hall: { x: 195, y: 475, s: 0.94, mood: 'neutral' } } })
    .shot(at('summary') - 0.05, { set: 'room', cast: { meera: { x: 195, y: 475, s: 0.94, mood: 'happy' } } });

  d.pop(libP, at('liberation') + 0.05, end('liberation') + 0.2, 775, 385);
  d.pop(nurP, at('nuremberg') + 0.05, end('nuremberg') + 0.2, 775, 385);
  d.pop(ordP, at('orders') + 0.05, end('orders') + 0.2, 775, 385);
  d.pop(genP, at('genocide') + 0.05, end('genocide') + 0.2, 775, 385);
  d.pop(sigP, at('signif') + 0.05, end('signif') + 0.2, 775, 385);
  d.pop(medP, at('media') + 0.05, end('media') + 0.2, 775, 385);
  d.pop(lngP, at('summary') + 0.05, Infinity, 775, 385);

  return t => {
    d.upd(t);
    libCandle.upd(t);
    op(lib2, P(t, mid('liberation', 0.52), 0.26, pop));
    op(ch1, P(t, mid('nuremberg', 0.28), 0.20, pop));
    op(ch2, P(t, mid('nuremberg', 0.44), 0.20, pop));
    op(ch3, P(t, mid('nuremberg', 0.58), 0.20, pop));
    scales.tilt(Math.sin(t * 1.8) * 5);
    op(gTop, P(t, mid('genocide', 0.06), 0.22, pop));
    op(gLeft, P(t, mid('genocide', 0.36), 0.22, pop));
    op(gRight, P(t, mid('genocide', 0.58), 0.22, pop));
    op(l1, P(t, mid('summary', 0.08), 0.20, pop));
    lArr1.set(P(t, mid('summary', 0.28), 0.20, easeOut));
    op(l2, P(t, mid('summary', 0.34), 0.20, pop));
    lArr2.set(P(t, mid('summary', 0.52), 0.20, easeOut));
    op(l3, P(t, mid('summary', 0.58), 0.20, pop));
  };
});
