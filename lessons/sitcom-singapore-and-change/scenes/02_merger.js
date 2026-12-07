/* Scene 2: Merger (1963) & Separation (1965).
   Discovery 9 Aug 1965 retro TV broadcast puzzle ->
   Why Singapore & Malaya formed Malaysia (16 Sept 1963, Common Market, Tunku, Operation Coldstore) ->
   SHOWPIECE: Three Fault Lines Breaking Merger in 23 Months (Economic 40%->60%, Political 'Malaysian Malaysia', 1964 Riots 36 dead -> 9 Aug 1965) ->
   Existential Survival Threats + 1968 East of Suez (~20% GDP) ->
   Worked Example: Classifying Causes & Linking to Post-1965 Answers -> Meera's fixed card. */
scene('merger', S => {
  const { at, end, mid } = S;
  const d = hst9Director(S);

  d.add('room', hst9Room(d.bg));
  d.add('stage', hst9StageBg(d.bg));
  d.who('meera'); d.who('mr_hall'); d.who('ledger'); d.who('lens9'); d.who('seal');

  /* 1. Discovery: 9 August 1965 TV Broadcast ('puzzle') */
  const puzP = ep8Panel(d.fg, 710, 444, 'DISCOVERY: WHY TEARS ON 9 AUGUST 1965?', HST9.gold);
  const tv = ep8TV(puzP, 310, 178); tr(tv, -148, -32);
  T(puzP, -166, -64, 'LIVE · 9 AUG 1965', { size: 15, weight: 800, anchor: 'middle', fill: '#EF4444' });
  T(puzP, -166, -32, 'PM Lee Kuan Yew', { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(puzP, -166, -6, 'weeps announcing', { size: 15, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(puzP, -166, 18, 'sudden Separation', { size: 15, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

  const whyBox = ep8Box(puzP, 26, -120, 294, 178, 'WHY NOT CELEBRATION?', '• Tiny island, zero oil/minerals\n• No Malaysian hinterland\n• No water self-sufficiency\n• No standing army yet!', { fill: 'rgba(239,68,68,0.14)', stroke: HST9.bad, tCol: '#FCA5A5', sCol: '#F8FAFC', tSize: 16.5, sSize: 14 });
  const divBox = ep8Box(puzP, -318, 86, 636, 94, 'ABRUPT DIVORCE AFTER 23 MONTHS — NOT A LIBERATION WAR!', 'Unlike India (1947), Singapore’s leaders feared survival alone was impossible.', { fill: 'rgba(245,183,49,0.14)', stroke: HST9.gold, tCol: '#FFE45C', sCol: '#FFFFFF', tSize: 16.5, sSize: 14.5 });

  /* 2. Why Merger Happened (16 September 1963) ('whymerge') */
  const wmP = ep8Panel(d.fg, 710, 444, 'WHY SINGAPORE JOINED MALAYSIA (16 SEPT 1963)', HST9.sky);
  ep8Box(wmP, -318, -138, 304, 188, 'SINGAPORE’S GOALS (PAP)', '• Tariff-free Common Market\n  with Malaya’s hinterland\n• Jobs for rising population\n• Full decolonisation from UK', { fill: 'rgba(56,189,248,0.14)', stroke: HST9.sky, tCol: '#38BDF8', sCol: '#F8FAFC', tSize: 16.5, sSize: 14 });
  ep8Box(wmP, 14, -138, 304, 188, 'MALAYA’S GOALS (TUNKU)', '• Contain radical leftists\n  (Operation Coldstore, Feb 1963)\n• Added Sabah & Sarawak to\n  keep ethnic balance stable', { fill: 'rgba(167,139,250,0.14)', stroke: HST9.violet, tCol: '#C4B5FD', sCol: '#F8FAFC', tSize: 16.5, sSize: 14 });
  const fedBar = ep8Box(wmP, -318, 72, 636, 108, 'FEDERATION OF MALAYSIA (16 SEPTEMBER 1963)', 'Malaya  +  Singapore  +  Sabah  +  Sarawak\nLed by Malayan PM Tunku Abdul Rahman', { fill: 'rgba(86,214,155,0.14)', stroke: HST9.good, tCol: '#56D69B', sCol: '#FFFFFF', tSize: 17.5, sSize: 15 });

  /* 3. SHOWPIECE: Three Fault Lines Converging on 9 August 1965 ('econ', 'pol', 'riots') */
  const flP = ep8Panel(d.fg, 710, 444, 'THREE FAULT LINES THAT BROKE MERGER (1963–1965)', HST9.bad);
  const f1 = ep8Box(flP, -322, -138, 204, 198, '1. ECONOMIC', '• Common Market\n  delayed by KL\n• Revenue demand:\n  40% → 60%!\n• Bank of China row', { fill: 'rgba(245,183,49,0.15)', stroke: HST9.gold, tCol: '#FFE45C', sCol: '#F8FAFC', tSize: 16.5, sSize: 13.5 });
  const f2 = ep8Box(flP, -102, -138, 204, 198, '2. POLITICAL', '• Alliance race-based\n  Bumiputera rights\n• PAP: “Malaysian\n  Malaysia” + 1964 poll\n• UMNO ultras furious', { fill: 'rgba(56,189,248,0.15)', stroke: HST9.sky, tCol: '#38BDF8', sCol: '#F8FAFC', tSize: 16.5, sSize: 13 });
  const f3 = ep8Box(flP, 118, -138, 204, 198, '3. COMMUNAL', '• 21 July & Sept 1964\n  racial riots\n• 36 dead & curfews\n• Deep distrust &\n  fear of bloodshed', { fill: 'rgba(239,68,68,0.16)', stroke: HST9.bad, tCol: '#FCA5A5', sCol: '#F8FAFC', tSize: 16.5, sSize: 13.5 });
  const cArr1 = arrow(flP, -220, 64, -100, 102, { color: HST9.gold, width: 4.5, head: 10 });
  const cArr2 = arrow(flP, 0, 64, 0, 102, { color: HST9.sky, width: 4.5, head: 10 });
  const cArr3 = arrow(flP, 220, 64, 100, 102, { color: HST9.bad, width: 4.5, head: 10 });
  const sepBox = ep8Box(flP, -296, 106, 592, 78, '9 AUGUST 1965: SEPARATION AGREEMENT', 'Tunku Abdul Rahman chose separation to stop wider communal violence', { fill: 'rgba(239,68,68,0.22)', stroke: HST9.bad, tCol: '#FFFFFF', sCol: '#FFE45C', tSize: 18, sSize: 14 });

  /* 4. Existential Crisis & 1968 Shock ('crisis') */
  const criP = ep8Panel(d.fg, 710, 444, '1965 SURVIVAL THREATS & THE 1968 SHOCK', HST9.bad);
  const crCards = [
    ep8Box(criP, -318, -136, 304, 136, 'NO COMMON MARKET', 'Zero oil or minerals\nHigh unemployment & no hinterland', { fill: 'rgba(245,183,49,0.14)', stroke: HST9.gold, tCol: '#FFE45C', tSize: 16.5, sSize: 13.5 }),
    ep8Box(criP, 14, -136, 304, 136, 'KONFRONTASI (1963–66)', 'Indonesian hostility against Malaysia\n1965 MacDonald House bombing!', { fill: 'rgba(239,68,68,0.16)', stroke: HST9.bad, tCol: '#FCA5A5', tSize: 16.5, sSize: 13.5 }),
    ep8Box(criP, -318, 22, 304, 148, 'NO STANDING ARMY', 'Only TWO infantry battalions\nUrgent need for citizen defence', { fill: 'rgba(167,139,250,0.16)', stroke: HST9.violet, tCol: '#C4B5FD', tSize: 16.5, sSize: 13.5 }),
    ep8Box(criP, 14, 22, 304, 148, '1968 “EAST OF SUEZ” SHOCK', 'Britain announced military pullout!\nThreatened ~20% of GDP & jobs!', { fill: 'rgba(239,68,68,0.22)', stroke: HST9.bad, tCol: '#FFE45C', sCol: '#FFFFFF', tSize: 16, sSize: 13.5 }),
  ];

  /* 5. Worked Example: 1965 Threat -> Post-1965 Solution ('bucketex') */
  const exP = hst9Steps(d.fg, 'LINKING 1965 VULNERABILITIES → POST-1965 SOLUTIONS', [
    ['ECONOMIC', 'No Common Market → **EDB, Jurong & MNCs**'],
    ['COMMUNAL', '**1964 riots** → **Multiracialism & 1989 EIP**'],
    ['DEFENCE', '**1968 UK pullout** → **National Service**'],
  ], { w: 724, stroke: HST9.good });

  /* 6. Meera's Fix Card ('meerafix') */
  const fixC = hst9Card(d.fg,
    '**MEERA’S 1963–1965 CHECKLIST — FIXED!**\n•  **16 Sept 1963**: Singapore actively sought **Merger** for a **Common Market**\n•  **3 Fault Lines**: **Economic** (40%→60%), **Political** (**“Malaysian Malaysia”**), **1964 Riots**\n•  **9 August 1965**: Sudden political Separation — NOT a war of liberation!',
    { w: 706, size: 21, stroke: HST9.good, tab: '1965 LOCKED IN', tabCol: '#15803D', boldFill: '#FFE45C' });

  /* Shots */
  d.shot(0, { set: 'room', cast: { mr_hall: { x: 195, y: 475, s: 0.94, mood: 'neutral' } } })
    .shot(at('whymerge') - 0.05, { set: 'stage', cast: { ledger: { x: 195, y: 460, s: 0.95, mood: 'happy' } } })
    .shot(at('econ') - 0.05, { set: 'stage', cast: { seal: { x: 195, y: 460, s: 0.95, mood: 'annoyed' } } })
    .shot(at('pol') - 0.05, { set: 'stage', cast: { lens9: { x: 195, y: 460, s: 0.95, mood: 'shock' } } })
    .shot(at('riots') - 0.05, { set: 'stage', cast: { ledger: { x: 195, y: 460, s: 0.95, mood: 'sad' } } })
    .shot(at('crisis') - 0.05, { set: 'stage', cast: { seal: { x: 195, y: 460, s: 0.95, mood: 'shock' } } })
    .shot(at('bucketex') - 0.05, { set: 'room', cast: { mr_hall: { x: 195, y: 475, s: 0.94, mood: 'happy' } } })
    .shot(at('meerafix') - 0.05, { set: 'room', cast: { meera: { x: 195, y: 475, s: 0.94, mood: 'happy' } } });

  d.pop(puzP, at('puzzle') + 0.05, end('puzzle') + 0.2, 775, 385);
  d.pop(wmP, at('whymerge') + 0.05, end('whymerge') + 0.2, 775, 385);
  d.pop(flP, at('econ') + 0.05, end('riots') + 0.2, 775, 385);
  d.pop(criP, at('crisis') + 0.05, end('crisis') + 0.2, 775, 385);
  d.pop(exP, at('bucketex') + 0.05, end('bucketex') + 0.2, 775, 385);
  d.pop(fixC, at('meerafix') + 0.05, Infinity, 775, 380);

  return t => {
    d.upd(t);
    op(whyBox, P(t, mid('puzzle', 0.34), 0.28, pop));
    op(divBox, P(t, mid('puzzle', 0.58), 0.28, pop));
    op(fedBar, P(t, mid('whymerge', 0.45), 0.3, pop));
    // Three fault lines progressively appear across econ -> pol -> riots
    op(f1, P(t, mid('econ', 0.08), 0.25, pop));
    cArr1.set(P(t, mid('econ', 0.65), 0.35, easeOut));
    op(f2, P(t, mid('pol', 0.08), 0.25, pop));
    cArr2.set(P(t, mid('pol', 0.65), 0.35, easeOut));
    op(f3, P(t, mid('riots', 0.08), 0.25, pop));
    cArr3.set(P(t, mid('riots', 0.42), 0.35, easeOut));
    op(sepBox, P(t, mid('riots', 0.58), 0.3, pop));
    crCards.forEach((c, i) => op(c, P(t, mid('crisis', 0.08 + i * 0.19), 0.24, pop)));
    exP.step(P(t, mid('bucketex', 0.08), 0.18, linear) + P(t, mid('bucketex', 0.30), 0.18, linear) + P(t, mid('bucketex', 0.52), 0.18, linear));
  };
});
