/* Scene 1: Occupation to self-government (1942-1959).
   Discovery "impregnable fortress" myth shattered (15 Feb 1942) ->
   Japanese Occupation (Syonan-to, Sook Ching, banana notes, Lim Bo Seng & Elizabeth Choy) ->
   Post-war BMA & 1950 Maria Hertogh / 1955 Hock Lee Bus Riots ->
   SHOWPIECE: Rising Constitutional Ladder (1942 -> 1950/55 -> 1955 Rendel -> June 1959 Internal Self-Gov) ->
   Power-Split comparison (Singapore vs UK Defence & Foreign Affairs) ->
   Worked Example: Why 1942-45 was a political turning point -> Meera's fixed ladder card. */
scene('ladder', S => {
  const { at, end, mid } = S;
  const d = hst9Director(S);

  d.add('room', hst9Room(d.bg));
  d.add('stage', hst9StageBg(d.bg));
  d.who('meera'); d.who('mr_hall'); d.who('ledger'); d.who('lens9'); d.who('seal');

  /* 1. Discovery: 15 February 1942 Fall of Singapore ('puzzle') */
  const puzP = ep8Panel(d.fg, 710, 444, 'FALL OF SINGAPORE · 15 FEBRUARY 1942', HST9.bad);
  ep8Box(puzP, -318, -138, 286, 152, 'PRE-WAR BRITISH BOAST', '“Impregnable fortress”\nExpected sea assault from south', { fill: 'rgba(56,189,248,0.14)', stroke: HST9.sky, tCol: '#38BDF8', tSize: 17, sSize: 14 });
  ep8Box(puzP, 32, -138, 286, 152, 'NORTHERN SHOCK (1 WEEK!)', 'Japan crossed Johor Strait\nfrom Malaya — exposed north!', { fill: 'rgba(239,68,68,0.16)', stroke: HST9.bad, tCol: '#FCA5A5', tSize: 17, sSize: 14 });
  const invArr = arrow(puzP, -24, -62, 24, -62, { color: HST9.bad, width: 6, head: 13 });
  const surBox = ep8Box(puzP, -318, 34, 636, 148, '15 FEBRUARY 1942: GENERAL ARTHUR PERCIVAL SURRENDERS', 'Myth of British military invincibility shattered forever!\nColonial rule could NEVER recover its pre-war prestige.', { fill: 'rgba(245,183,49,0.14)', stroke: HST9.gold, tCol: '#FFE45C', sCol: '#FFFFFF', tSize: 17, sSize: 15 });

  /* 2. Japanese Occupation: Syonan-to (1942-1945) ('syonan') */
  const syoP = ep8Panel(d.fg, 710, 444, 'JAPANESE OCCUPATION · SYONAN-TO (1942–1945)', HST9.gold);
  T(syoP, 0, -134, 'Renamed Syonan-to (“Light of the South”) — 3.5 years of trauma & courage', { size: 16.5, weight: 800, anchor: 'middle', fill: '#CBD5E1', font: FB });
  const syoCards = [
    ep8Box(syoP, -316, -110, 302, 126, 'SOOK CHING MASSACRE', 'Targeted Chinese civilians\nsuspected of anti-Japanese ties', { fill: 'rgba(239,68,68,0.16)', stroke: HST9.bad, tCol: '#FCA5A5', tSize: 17, sSize: 14 }),
    ep8Box(syoP, 14, -110, 302, 126, 'HARDSHIP & “BANANA NOTES”', 'Acute food & medicine rationing\nWorthless hyperinflation currency', { fill: 'rgba(245,183,49,0.14)', stroke: HST9.gold, tCol: '#FFE45C', tSize: 16.5, sSize: 14 }),
  ];
  const heroBox = ep8Box(syoP, -316, 36, 632, 146, 'LOCAL RESISTANCE HEROES: LIM BO SENG & ELIZABETH CHOY', 'Lim Bo Seng (Force 136) & Elizabeth Choy risked torture to resist!\nProved locals were willing to sacrifice for their own homeland.', { fill: 'rgba(86,214,155,0.16)', stroke: HST9.good, tCol: '#56D69B', sCol: '#FFFFFF', tSize: 16.5, sSize: 14.5 });

  /* 3. Post-War BMA & Unrest (1945-1955) ('bma') */
  const bmaP = ep8Panel(d.fg, 710, 444, 'POST-WAR BMA HARDSHIP & UNREST (1945–1955)', HST9.sky);
  ep8Box(bmaP, -316, -138, 632, 86, 'SEPTEMBER 1945: BRITISH MILITARY ADMINISTRATION (BMA)', 'Ruined docks · overcrowded shophouses · black markets · unemployment', { fill: 'rgba(56,189,248,0.14)', stroke: HST9.sky, tCol: '#38BDF8', sCol: '#F8FAFC', tSize: 16.5, sSize: 14.5 });
  const riot1 = ep8Box(bmaP, -316, -30, 302, 212, 'MARIA HERTOGH (DEC 1950)', 'Colonial court ruling over\nDutch girl raised by Malay\nMuslim family · 18 dead!\nExposed British insensitivity.', { fill: 'rgba(239,68,68,0.14)', stroke: HST9.bad, tCol: '#FCA5A5', sCol: '#F8FAFC', tSize: 16, sSize: 13.5 });
  const riot2 = ep8Box(bmaP, 14, -30, 302, 212, 'HOCK LEE RIOTS (MAY 1955)', 'Striking bus workers +\nChinese middle-school students\nclashed with police!\nRising unions & anti-colonialism.', { fill: 'rgba(245,183,49,0.14)', stroke: HST9.gold, tCol: '#FFE45C', sCol: '#F8FAFC', tSize: 16, sSize: 13.5 });

  /* 4. SHOWPIECE: Rising Constitutional Ladder (1942 -> 1955 Rendel -> 1959 PAP) ('rendel' & 'pap59') */
  const ladP = ep8Panel(d.fg, 710, 444, 'SINGAPORE’S CONSTITUTIONAL LADDER (1942–1959)', HST9.gold);
  const s1 = ep8Box(ladP, -318, 78, 148, 102, '1942–1945', 'Fall & Syonan-to\nMyth shattered', { fill: 'rgba(239,68,68,0.18)', stroke: HST9.bad, tCol: '#FCA5A5', tSize: 16.5, sSize: 12.5 });
  const a12 = arrow(ladP, -166, 114, -148, 72, { color: HST9.gold, width: 4, head: 10 });
  const s2 = ep8Box(ladP, -152, 8, 148, 102, '1950 & 1955', 'Maria Hertogh &\nHock Lee riots', { fill: 'rgba(245,183,49,0.16)', stroke: HST9.gold, tCol: '#FFE45C', tSize: 16, sSize: 12.5 });
  const a23 = arrow(ladP, 0, 44, 18, 2, { color: HST9.sky, width: 4, head: 10 });
  const s3 = ep8Box(ladP, 14, -62, 148, 102, '1955 RENDEL', 'Partial self-gov\nDavid Marshall', { fill: 'rgba(56,189,248,0.18)', stroke: HST9.sky, tCol: '#38BDF8', tSize: 16, sSize: 12.5 });
  const a34 = arrow(ladP, 166, -26, 184, -68, { color: HST9.good, width: 4, head: 10 });
  const s4 = ep8Box(ladP, 180, -132, 142, 112, 'JUNE 1959', 'Internal Self-Gov\nPAP (43/51)\nLee Kuan Yew', { fill: 'rgba(86,214,155,0.20)', stroke: HST9.good, tCol: '#56D69B', tSize: 16, sSize: 12.5 });

  // Bottom callout box switching cleanly between Rendel detail and 1959 PAP detail
  const rendNote = ep8Box(ladP, -152, 122, 474, 64, '1955 RENDEL: DAVID MARSHALL → LIM YEW HOCK', 'First elected majority Assembly · Lim led London Merdeka talks', { fill: 'rgba(56,189,248,0.14)', stroke: HST9.sky, tCol: '#38BDF8', sCol: '#FFFFFF', tSize: 15.5, sSize: 13.5 });
  const papNote = ep8Box(ladP, -152, 122, 474, 64, '1959: PAP (FOUNDED 1954) WON 43 OF 51 SEATS!', 'PM Lee Kuan Yew · Dec 1959 Yusof bin Ishak (Yang di-Pertuan Negara)', { fill: 'rgba(86,214,155,0.16)', stroke: HST9.good, tCol: '#56D69B', sCol: '#FFFFFF', tSize: 15, sSize: 13 });

  /* 5. Power Split in June 1959 ('split59') */
  const splitP = hst9Compare(d.fg,
    { title: 'BRITAIN STILL KEPT', col: HST9.bad,
      body: '**1. DEFENCE**\n(British military bases)\n\n**2. FOREIGN AFFAIRS**\n(External diplomacy)\n\nNOT full sovereignty yet!' },
    { title: 'SINGAPORE GAINED (1959)', col: HST9.good,
      body: '**INTERNAL SELF-GOV:**\n• Housing & Education\n• Trade & Finance\n\nFull independence came\non **9 August 1965**!' },
    { w: 716 });

  /* 6. Worked Example: Why 1942-45 was a political turning point ('turnex') */
  const exP = hst9Steps(d.fg, 'WORKED EXAMPLE: WHY 1942–45 WAS A TURNING POINT', [
    ['PRE-1942', 'Rule rested on **British invincibility**'],
    ['15 FEB 1942', '1-week defeat **shattered the myth**'],
    ['1942–1955', '**Syonan-to** & **BMA** eroded legitimacy'],
    ['OUTCOME', 'Demand for **local rule (1955 → 1959)**!'],
  ], { w: 720, stroke: HST9.sky });

  /* 7. Meera's Lock-in Card ('meerafix') */
  const fixC = hst9Card(d.fg,
    '**MEERA’S 1942–1959 LADDER — FIXED!**\n•  **15 Feb 1942**: Fall of Singapore & **Syonan-to** shattered British myth\n•  **1955 Rendel**: Partial self-government (**David Marshall → Lim Yew Hock**)\n•  **June 1959**: Full **internal self-government** (**PAP / Lee Kuan Yew**)\n•  Britain STILL controlled **defence & foreign affairs** until **1965**!',
    { w: 706, size: 21, stroke: HST9.good, tab: 'LADDER LOCKED IN', tabCol: '#15803D', boldFill: '#FFE45C' });

  /* Shots */
  d.shot(0, { set: 'room', cast: { mr_hall: { x: 195, y: 475, s: 0.94, mood: 'happy' } } })
    .shot(at('syonan') - 0.05, { set: 'stage', cast: { ledger: { x: 195, y: 460, s: 0.95, mood: 'sad' } } })
    .shot(at('bma') - 0.05, { set: 'stage', cast: { lens9: { x: 195, y: 460, s: 0.95, mood: 'neutral' } } })
    .shot(at('rendel') - 0.05, { set: 'stage', cast: { ledger: { x: 195, y: 460, s: 0.95, mood: 'happy' } } })
    .shot(at('pap59') - 0.05, { set: 'stage', cast: { seal: { x: 195, y: 460, s: 0.95, mood: 'happy' } } })
    .shot(at('split59') - 0.05, { set: 'room', cast: { mr_hall: { x: 195, y: 475, s: 0.94, mood: 'neutral' } } })
    .shot(at('turnex') - 0.05, { set: 'stage', cast: { lens9: { x: 195, y: 460, s: 0.95, mood: 'happy' } } })
    .shot(at('meerafix') - 0.05, { set: 'room', cast: { meera: { x: 195, y: 475, s: 0.94, mood: 'happy' } } });

  d.pop(puzP, at('puzzle') + 0.05, end('puzzle') + 0.2, 775, 385);
  d.pop(syoP, at('syonan') + 0.05, end('syonan') + 0.2, 775, 385);
  d.pop(bmaP, at('bma') + 0.05, end('bma') + 0.2, 775, 385);
  d.pop(ladP, at('rendel') + 0.05, end('pap59') + 0.2, 775, 385);
  d.pop(splitP, at('split59') + 0.05, end('split59') + 0.2, 775, 385);
  d.pop(exP, at('turnex') + 0.05, end('turnex') + 0.2, 775, 385);
  d.pop(fixC, at('meerafix') + 0.05, Infinity, 775, 380);

  return t => {
    d.upd(t);
    invArr.set(P(t, mid('puzzle', 0.30), 0.4, easeOut));
    op(surBox, P(t, mid('puzzle', 0.52), 0.3, pop));
    syoCards.forEach((c, i) => op(c, P(t, mid('syonan', 0.12 + i * 0.24), 0.25, pop)));
    op(heroBox, P(t, mid('syonan', 0.56), 0.28, pop));
    op(riot1, P(t, mid('bma', 0.32), 0.28, pop));
    op(riot2, P(t, mid('bma', 0.58), 0.28, pop));
    // Rising constitutional ladder across rendel -> pap59
    op(s1, P(t, mid('rendel', 0.04), 0.2, pop));
    a12.set(P(t, mid('rendel', 0.14), 0.25, easeOut));
    op(s2, P(t, mid('rendel', 0.20), 0.2, pop));
    a23.set(P(t, mid('rendel', 0.32), 0.25, easeOut));
    op(s3, P(t, mid('rendel', 0.38), 0.24, pop));
    const isPap = t >= at('pap59') - 0.05;
    op(rendNote, isPap ? 0 : P(t, mid('rendel', 0.46), 0.25, pop));
    a34.set(P(t, mid('pap59', 0.12), 0.30, easeOut));
    op(s4, P(t, mid('pap59', 0.22), 0.28, pop));
    op(papNote, isPap ? P(t, mid('pap59', 0.35), 0.25, pop) : 0);
    exP.step(P(t, mid('turnex', 0.06), 0.18, linear) + P(t, mid('turnex', 0.24), 0.18, linear) + P(t, mid('turnex', 0.42), 0.18, linear) + P(t, mid('turnex', 0.58), 0.18, linear));
  };
});
