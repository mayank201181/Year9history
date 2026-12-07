/* Scene 4: Sarajevo & the 37-day July Crisis.
   28 June to 4 August 37-day discovery -> SHOWPIECE Sarajevo wrong-turn assassination map ->
   5 July Germany's "Blank Cheque" -> 23 & 28 July Austrian Ultimatum (9/10) & War on Serbia ->
   30 July Russian Full Mobilisation -> 1 & 3 August Schlieffen triggered ->
   SHOWPIECE 4 August Belgium invaded & "Scrap of Paper" Treaty of London ->
   Britain's dual motives (Legal + Strategic) -> S-B-U-R-S-B mnemonic + Singapore footnote. */
scene('july', S => {
  const { at, end, mid } = S;
  const d = hst9Director(S);

  d.add('room', hst9Room(d.bg));
  d.add('stage', hst9StageBg(d.bg));
  d.who('meera'); d.who('mr_hall'); d.who('ledger'); d.who('lens9'); d.who('seal');

  /* 1. Discovery Puzzle: 37 Days ('puzzle') */
  const puzP = ep1Panel(d.fg, 710, 434, 'DISCOVERY: WHY DID WAR TAKE 37 DAYS?', HST9.gold);
  ep1Box(puzP, -314, -120, 180, 114, '28 JUNE 1914', 'Franz Ferdinand\nassassinated', { fill: 'rgba(56,189,248,0.16)', stroke: HST9.sky, tCol: '#38BDF8', sCol: '#FFFFFF', tSize: 18, sSize: 14 });
  const gapBar = E('rect', { x: -120, y: -74, width: 0, height: 24, rx: 12, fill: HST9.gold }, puzP);
  E('rect', { x: -120, y: -74, width: 240, height: 24, rx: 12, fill: 'none', stroke: HST9.gold, 'stroke-width': 2.5 }, puzP);
  T(puzP, 0, -90, '37 DAYS (5 WEEKS!)', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(puzP, 0, -24, 'NOT instant war on 29 June!', { size: 15, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });
  ep1Box(puzP, 134, -120, 180, 114, '4 AUG 1914', 'Britain enters\nWorld War One', { fill: 'rgba(239,68,68,0.18)', stroke: HST9.bad, tCol: '#FCA5A5', sCol: '#FFFFFF', tSize: 18, sSize: 14 });
  ep1Box(puzP, -314, 24, 628, 146, 'THE JULY CRISIS: SEVEN DELIBERATE DECISIONS', 'A Bosnian murder only became a world war because Great Power leaders\nmade step-by-step choices shaped by alliances, fear & rigid war plans!', { fill: 'rgba(245,183,49,0.14)', stroke: HST9.gold, tCol: '#FFE45C', sCol: '#FFFFFF', tSize: 18, sSize: 15 });

  /* 2. SHOWPIECE: Sarajevo Assassination (28 June 1914) ('sarajevo') */
  const sarP = ep1Panel(d.fg, 710, 444, 'STEP 1 · 28 JUNE 1914: SARAJEVO FLASHPOINT', HST9.bad);
  E('rect', { x: -318, y: -134, width: 636, height: 196, rx: 14, fill: 'rgba(15,23,42,0.9)', stroke: '#475569', 'stroke-width': 2 }, sarP);
  // Stylized street route
  E('path', { d: 'M-276,-34 L250,-34 M120,-34 L120,-108', fill: 'none', stroke: '#334155', 'stroke-width': 22, 'stroke-linecap': 'round' }, sarP);
  const carRoute = E('path', { d: 'M-266,-34 L120,-34 L120,-90', fill: 'none', stroke: HST9.gold, 'stroke-width': 5, 'stroke-linecap': 'round', pathLength: 1, 'stroke-dasharray': '1 1' }, sarP);
  T(sarP, -196, -64, '1. Black Hand bomb misses!', { size: 15, weight: 800, anchor: 'middle', fill: '#38BDF8', font: FB });
  T(sarP, -12, -4, '2. Hospital detour → WRONG TURN & STALL!', { size: 15, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  const sarSpark = ep1Spark(sarP, 18, '#EF4444'); tr(sarSpark, 120, -96);
  T(sarP, 224, -84, 'Café corner:\nGavrilo Princip (19)', { size: 14, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });
  T(sarP, 0, 44, 'Sarajevo (Bosnia) · Serbia’s national day (Vidovdan)', { size: 15, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  ep1Box(sarP, -318, 78, 308, 108, 'VICTIMS', 'Archduke Franz Ferdinand\n(Austro-Hungarian heir) & Sophie', { fill: 'rgba(56,189,248,0.14)', stroke: HST9.sky, tCol: '#38BDF8', sCol: '#FFFFFF', tSize: 16.5, sSize: 14 });
  ep1Box(sarP, 10, 78, 308, 108, 'PERPETRATORS', 'Bosnian Serb Gavrilo Princip\narmed by the Black Hand (Crna Ruka)', { fill: 'rgba(239,68,68,0.16)', stroke: HST9.bad, tCol: '#FCA5A5', sCol: '#FFFFFF', tSize: 16.5, sSize: 14 });

  /* 3. 5 July: Germany's "Blank Cheque" ('cheque') */
  const chqP = ep1Panel(d.fg, 710, 434, 'STEP 2 · 5 JULY: GERMANY’S “BLANK CHEQUE”', HST9.gold);
  // Stylized bank cheque card
  const chqCard = G(chqP);
  E('rect', { x: -306, y: -124, width: 612, height: 174, rx: 14, fill: '#FEF3C7', stroke: '#B45309', 'stroke-width': 3.5 }, chqCard);
  E('rect', { x: -306, y: -124, width: 612, height: 36, rx: 12, fill: '#92400E' }, chqCard);
  T(chqCard, 0, -100, 'IMPERIAL BANK OF BERLIN · 5 JULY 1914 (BLANKOSCHECK)', { size: 15, weight: 800, anchor: 'middle', fill: '#FEF3C7' });
  T(chqCard, -280, -54, 'PAY TO:  AUSTRIA-HUNGARY', { size: 18, weight: 800, fill: '#1E293B' });
  T(chqCard, -280, -16, 'AMOUNT:  UNCONDITIONAL GERMAN SUPPORT', { size: 19, weight: 800, fill: '#B91C1C' });
  T(chqCard, 280, 30, 'Signed: Kaiser Wilhelm II & Bethmann-Hollweg', { size: 14.5, weight: 800, anchor: 'end', fill: '#475569', font: FB });

  ep1Box(chqP, -306, 72, 612, 106, 'WHY 5 JULY WAS A DECISIVE TURNING POINT:', 'Without German backing, Austria-Hungary feared attacking Serbia in case\nRussia intervened — the “blank cheque” emboldened Vienna to strike!', { fill: 'rgba(239,68,68,0.16)', stroke: HST9.bad, tCol: '#FFE45C', sCol: '#FFFFFF', tSize: 17.5, sSize: 14.5 });

  /* 4. 23 & 28 July: Austrian Ultimatum & War ('ultimatum') */
  const ultP = ep1Panel(d.fg, 710, 444, 'STEPS 3 & 4 · 23 & 28 JULY: ULTIMATUM & WAR', HST9.bad);
  ep1Box(ultP, -316, -134, 632, 72, '23 JULY: AUSTRIA’S FEROCIOUS 48-HOUR ULTIMATUM', 'Deliberately written so sovereign Serbia would have to reject it!', { fill: 'rgba(245,183,49,0.16)', stroke: HST9.gold, tCol: '#FFE45C', sCol: '#FFFFFF', tSize: 17.5, sSize: 14.5 });
  // 9 green ticks + 1 red X
  const uYes = ep1Box(ultP, -316, -44, 304, 114, '✓  9 OF 10 DEMANDS', 'Accepted by Serbia to\navoid a war!', { fill: 'rgba(86,214,155,0.16)', stroke: HST9.good, tCol: '#56D69B', sCol: '#FFFFFF', tSize: 18, sSize: 14.5 });
  const uNo = ep1Box(ultP, 12, -44, 304, 114, '✗  1 DEMAND REFUSED', 'Austrian officials policing\ninside sovereign Serbia!', { fill: 'rgba(239,68,68,0.20)', stroke: HST9.bad, tCol: '#FCA5A5', sCol: '#FFFFFF', tSize: 18, sSize: 14.5 });
  const uWar = ep1Box(ultP, -316, 90, 632, 94, '28 JULY 1914: WAR BEGINS IN THE BALKANS!', 'Austria-Hungary declared war on Serbia and shelled Belgrade!', { fill: 'rgba(239,68,68,0.24)', stroke: HST9.bad, tCol: '#FFE45C', sCol: '#FFFFFF', tSize: 18.5, sSize: 15.5 });

  /* 5. 30 July: Russian Full Mobilisation ('mobilise') */
  const mobP = ep1Panel(d.fg, 710, 434, 'STEP 5 · 30 JULY: RUSSIAN FULL MOBILISATION', HST9.sky);
  ep1Box(mobP, -314, -124, 628, 76, 'TSAR NICHOLAS II REFUSED TO REPEAT 1908!', 'Determined not to betray Slavic Serbia or be humiliated again!', { fill: 'rgba(56,189,248,0.16)', stroke: HST9.sky, tCol: '#38BDF8', sCol: '#FFFFFF', tSize: 18, sSize: 15 });
  ep1Box(mobP, 118, -24, 196, 134, 'RUSSIA', 'Full army\nmobilisation!', { fill: 'rgba(56,189,248,0.24)', stroke: HST9.sky, tCol: '#FFE45C', sCol: '#FFFFFF', tSize: 20, sSize: 15 });
  ep1Box(mobP, -314, -24, 212, 58, 'GERMAN BORDER', 'Triggered Berlin’s clock!', { fill: 'rgba(239,68,68,0.18)', stroke: HST9.bad, tCol: '#FCA5A5', sCol: '#FFFFFF', tSize: 16, sSize: 13.5 });
  ep1Box(mobP, -314, 52, 212, 58, 'AUSTRIAN BORDER', 'Defending Slavic Serbia', { fill: 'rgba(245,183,49,0.16)', stroke: HST9.gold, tCol: '#FFE45C', sCol: '#FFFFFF', tSize: 16, sSize: 13.5 });
  const mArr1 = arrow(mobP, 112, 10, -96, 6, { color: '#38BDF8', width: 6, head: 14 });
  const mArr2 = arrow(mobP, 112, 74, -96, 80, { color: '#38BDF8', width: 6, head: 14 });
  T(mobP, 0, 152, 'Mobilisation = assembling millions of soldiers & railways for war!', { size: 16.5, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  /* 6. 1 & 3 August: Schlieffen Triggered ('aug13') */
  const a13P = ep1Panel(d.fg, 710, 434, 'STEP 6 · 1 & 3 AUGUST: SCHLIEFFEN SNAPS SHUT', HST9.bad);
  const dAug1 = ep1Box(a13P, -314, -120, 300, 178, '1 AUGUST 1914', 'Germany declares war\non RUSSIA!\n\n(Treated mobilisation as war)', { fill: 'rgba(239,68,68,0.18)', stroke: HST9.bad, tCol: '#FFE45C', sCol: '#FFFFFF', tSize: 20, sSize: 15 });
  const a13Arr = arrow(a13P, -10, -32, 14, -32, { color: HST9.gold, width: 5, head: 12 });
  const dAug3 = ep1Box(a13P, 14, -120, 300, 178, '3 AUGUST 1914', 'Germany declares war\non FRANCE!\n\n(Demanded passage via Belgium)', { fill: 'rgba(239,68,68,0.22)', stroke: HST9.bad, tCol: '#FFE45C', sCol: '#FFFFFF', tSize: 20, sSize: 15 });
  ep1Box(a13P, -314, 82, 628, 92, 'THE SCHLIEFFEN TIMETABLE OVERRODE DIPLOMACY!', 'Germany’s 6-week plan meant war with Russia forced an instant attack west!', { fill: 'rgba(245,183,49,0.14)', stroke: HST9.gold, tCol: '#FFE45C', sCol: '#FFFFFF', tSize: 17.5, sSize: 15 });

  /* 7. SHOWPIECE: 4 August — Belgium Invaded & "Scrap of Paper" ('belgium') */
  const belP = ep1Panel(d.fg, 710, 444, 'STEP 7 · 4 AUGUST 1914: BELGIUM & BRITAIN', HST9.good);
  // Torn Treaty of London parchment (left & right halves animate apart!)
  const pLeft = G(belP), pRight = G(belP);
  E('path', { d: 'M-296,-124 L12,-124 L-12,-70 L18,-18 L-8,28 L-296,28 Z', fill: '#FEF3C7', stroke: '#B45309', 'stroke-width': 3 }, pLeft);
  T(pLeft, -148, -76, '1839 TREATY', { size: 20, weight: 800, anchor: 'middle', fill: '#1E293B' });
  T(pLeft, -148, -44, 'OF LONDON', { size: 20, weight: 800, anchor: 'middle', fill: '#1E293B' });
  T(pLeft, -148, -8, 'Belgian Neutrality', { size: 15, weight: 700, anchor: 'middle', fill: '#92400E', font: FB });

  E('path', { d: 'M12,-124 L296,-124 L296,28 L-8,28 L18,-18 L-12,-70 Z', fill: '#FEF3C7', stroke: '#B45309', 'stroke-width': 3 }, pRight);
  T(pRight, 152, -76, '“A SCRAP', { size: 22, weight: 800, anchor: 'middle', fill: '#B91C1C' });
  T(pRight, 152, -42, 'OF PAPER!”', { size: 22, weight: 800, anchor: 'middle', fill: '#B91C1C' });
  T(pRight, 152, -8, '— Bethmann-Hollweg', { size: 14, weight: 700, anchor: 'middle', fill: '#475569', font: FB });

  ep1Box(belP, -314, 54, 300, 128, 'KING ALBERT I REFUSED', 'German troops invaded\nneutral Belgium on 4 August!', { fill: 'rgba(239,68,68,0.16)', stroke: HST9.bad, tCol: '#FCA5A5', sCol: '#FFFFFF', tSize: 17, sSize: 14.5 });
  const ukWar = ep1Box(belP, 14, 54, 300, 128, '11 PM · 4 AUGUST 1914', 'BRITAIN DECLARES WAR\nON GERMANY!', { fill: 'rgba(56,189,248,0.22)', stroke: HST9.sky, tCol: '#FFE45C', sCol: '#FFFFFF', tSize: 18, sSize: 15.5 });

  /* 8. Worked Example: Britain's Two Motives ('britwhy') */
  const bwP = hst9Compare(d.fg,
    { title: '1. LEGAL & MORAL TRIGGER', col: HST9.good,
      body: '• Germany violated **Belgian neutrality** guaranteed by the **1839 Treaty of London**\n• United a previously divided British **Cabinet & public** behind war' },
    { title: '2. STRATEGIC SELF-INTEREST', col: HST9.sky,
      body: '• Foreign Secretary **Sir Edward Grey** feared Germany crushing France\n• German control of Belgian Channel ports (**Antwerp, Ostend**) threatened Britain’s naval survival!' },
    { w: 720 });

  /* 9. S-B-U-R-S-B Mnemonic + Singapore Connection ('sbursb') */
  const sbP = ep1Panel(d.fg, 710, 444, 'MEMORISE THE CHAIN: S–B–U–R–S–B', HST9.gold);
  const chain = [
    ['S', 'Sarajevo', '28 Jun'],
    ['B', 'Blank cheque', '5 Jul'],
    ['U', 'Ultimatum & War', '23–28 Jul'],
    ['R', 'Russia mobilises', '30 Jul'],
    ['S', 'Schlieffen Plan', '1–3 Aug'],
    ['B', 'Belgium & Britain', '4 Aug'],
  ];
  const chBoxes = chain.map(([let_, nm, dt], i) => {
    const col = i % 3, row = Math.floor(i / 3);
    return ep1Box(sbP, -314 + col * 214, -132 + row * 102, 200, 86, let_ + ' · ' + nm, dt, {
      fill: 'rgba(245,183,49,0.14)', stroke: i === 5 ? HST9.good : HST9.gold, tCol: '#FFE45C', sCol: '#E2E8F0', tSize: 16, sSize: 14,
    });
  });
  ep1Box(sbP, -314, 86, 628, 98, 'SINGAPORE FOOTNOTE (1914–1918)', 'German cruiser SMS Emden raided shipping near Penang (1914) · 1915 Mutiny\nEsplanade Park’s Cenotaph still honours Singapore’s fallen volunteers!', { fill: 'rgba(56,189,248,0.14)', stroke: HST9.sky, tCol: '#38BDF8', sCol: '#FFFFFF', tSize: 17, sSize: 14.5 });

  /* Shots */
  d.shot(0, { set: 'room', cast: { mr_hall: { x: 195, y: 475, s: 0.94, mood: 'happy' } } })
    .shot(at('sarajevo') - 0.05, { set: 'stage', cast: { ledger: { x: 195, y: 460, s: 0.95, mood: 'shock' } } })
    .shot(at('cheque') - 0.05, { set: 'stage', cast: { seal: { x: 195, y: 460, s: 0.95, mood: 'annoyed' } } })
    .shot(at('ultimatum') - 0.05, { set: 'stage', cast: { ledger: { x: 195, y: 460, s: 0.95, mood: 'shock' } } })
    .shot(at('mobilise') - 0.05, { set: 'stage', cast: { seal: { x: 195, y: 460, s: 0.95, mood: 'shock' } } })
    .shot(at('aug13') - 0.05, { set: 'stage', cast: { ledger: { x: 195, y: 460, s: 0.95, mood: 'annoyed' } } })
    .shot(at('belgium') - 0.05, { set: 'stage', cast: { lens9: { x: 195, y: 460, s: 0.95, mood: 'shock' } } })
    .shot(at('britwhy') - 0.05, { set: 'room', cast: { mr_hall: { x: 195, y: 475, s: 0.94, mood: 'happy' } } })
    .shot(at('sbursb') - 0.05, { set: 'room', cast: { meera: { x: 195, y: 475, s: 0.94, mood: 'happy' } } });

  d.pop(puzP, at('puzzle') + 0.05, end('puzzle') + 0.2, 775, 385);
  d.pop(sarP, at('sarajevo') + 0.05, end('sarajevo') + 0.2, 775, 385);
  d.pop(chqP, at('cheque') + 0.05, end('cheque') + 0.2, 775, 385);
  d.pop(ultP, at('ultimatum') + 0.05, end('ultimatum') + 0.2, 775, 385);
  d.pop(mobP, at('mobilise') + 0.05, end('mobilise') + 0.2, 775, 385);
  d.pop(a13P, at('aug13') + 0.05, end('aug13') + 0.2, 775, 385);
  d.pop(belP, at('belgium') + 0.05, end('belgium') + 0.2, 775, 385);
  d.pop(bwP, at('britwhy') + 0.05, end('britwhy') + 0.2, 775, 385);
  d.pop(sbP, at('sbursb') + 0.05, Infinity, 775, 385);

  return t => {
    d.upd(t);
    attr(gapBar, 'width', 240 * P(t, mid('puzzle', 0.18), 0.65, easeOut));
    carRoute.setAttribute('stroke-dashoffset', (1 - P(t, mid('sarajevo', 0.28), 0.75, easeOut)).toFixed(4));
    sarSpark.upd(t);
    op(sarSpark, P(t, mid('sarajevo', 0.66), 0.25, pop));
    tr(chqCard, 0, Math.sin(t * 2.5) * 2);
    op(uYes, P(t, mid('ultimatum', 0.24), 0.24, pop));
    op(uNo, P(t, mid('ultimatum', 0.42), 0.24, pop));
    op(uWar, P(t, mid('ultimatum', 0.60), 0.24, pop));
    mArr1.set(P(t, mid('mobilise', 0.35), 0.45, easeOut));
    mArr2.set(P(t, mid('mobilise', 0.48), 0.45, easeOut));
    op(dAug1, P(t, mid('aug13', 0.16), 0.25, pop));
    a13Arr.set(P(t, mid('aug13', 0.38), 0.3, easeOut));
    op(dAug3, P(t, mid('aug13', 0.48), 0.25, pop));
    // Rip the Treaty of London parchment!
    const rip = P(t, mid('belgium', 0.38), 0.48, easeOut);
    tr(pLeft, -rip * 16, rip * 4, 1, -rip * 4);
    tr(pRight, rip * 16, rip * 6, 1, rip * 4.5);
    op(ukWar, P(t, mid('belgium', 0.58), 0.24, pop));
    chBoxes.forEach((b, i) => op(b, P(t, mid('sbursb', 0.04 + i * 0.08), 0.2, pop)));
  };
});
