/* Scene 2: Defiance, Sharpeville (1960) & Rivonia.
   1952 Defiance Campaign (8,000 volunteers; ANC 7k->100k) -> 1955 Freedom Charter (ep6Charter) & 1956 Women's March ->
   Turning-point puzzle -> SHOWPIECE: 21 March 1960 Sharpeville Massacre (PAC, 69 killed, respectful dark archive) ->
   Three shocks + US federal umpire vs SA state monopoly -> MK sabotage (ep6Pylon) & Oliver Tambo in exile ->
   Rivonia Trial (1963-64) & "I am Prepared to Die" -> 27-year Robben Island timeline -> Meera lock-in card. */
scene('sharpeville', S => {
  const { at, end, mid } = S;
  const d = hst9Director(S);

  d.add('room', hst9Room(d.bg));
  d.add('stage', hst9StageBg(d.bg));
  d.who('meera'); d.who('mr_hall'); d.who('ledger'); d.who('lens9'); d.who('seal');

  // 1. 1952 Defiance Campaign ('peaceful')
  const defP = ep6Panel(d.fg, 710, 444, '1950s NON-VIOLENCE · THE DEFIANCE CAMPAIGN (1952)', HST9.sky);
  ep6Box(defP, -318, -140, 636, 98, 'ANC YOUTH LEAGUE + SOUTH AFRICAN INDIAN CONGRESS', 'Nelson Mandela · Oliver Tambo · Walter Sisulu (inspired by Gandhi!)\nOver 8,000 volunteers peacefully broke “Europeans Only” & curfew laws', { fill: 'rgba(56,189,248,0.15)', stroke: HST9.sky, tCol: '#38BDF8', sCol: '#FFFFFF', tSize: 16.5, sSize: 14 });
  E('rect', { x: -318, y: -22, width: 636, height: 122, rx: 14, fill: 'rgba(15,23,42,0.9)', stroke: HST9.good, 'stroke-width': 2.5 }, defP);
  T(defP, 0, 8, 'ANC MEMBERSHIP SURGE DURING THE 1952 DEFIANCE CAMPAIGN', { size: 15, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(defP, -294, 42, 'Before', { size: 14.5, weight: 800, fill: '#CBD5E1' });
  E('rect', { x: -214, y: 26, width: 470, height: 22, rx: 8, fill: '#1E293B' }, defP);
  const ancPre = E('rect', { x: -214, y: 26, width: 0, height: 22, rx: 8, fill: '#94A3B8' }, defP);
  T(defP, -294, 78, 'After', { size: 14.5, weight: 800, fill: '#56D69B' });
  E('rect', { x: -214, y: 62, width: 470, height: 22, rx: 8, fill: '#1E293B' }, defP);
  const ancPost = E('rect', { x: -214, y: 62, width: 0, height: 22, rx: 8, fill: '#56D69B' }, defP);
  T(defP, 268, 42, '~7k', { size: 14, weight: 800, fill: '#CBD5E1' });
  T(defP, 268, 78, '~100k!', { size: 14.5, weight: 800, fill: '#56D69B' });
  ep6Box(defP, -318, 116, 636, 72, 'REGIME RESPONSE: HARSH FLOGGING & PRISON LAWS', 'Yet mass non-violent defiance turned the ANC into a mass movement.', { stroke: HST9.gold, tCol: '#FFE45C', tSize: 15.5, sSize: 13.5 });

  // 2. 1955 Freedom Charter & 1956 Women's March ('charter')
  const chP = ep6Panel(d.fg, 710, 444, '1955 FREEDOM CHARTER & 1956 WOMEN’S MARCH', HST9.gold);
  const scroll = ep6Charter(chP, 1.0); tr(scroll, 0, -76);
  const chL = ep6Box(chP, -318, 16, 304, 172, 'TREASON TRIAL (1956–61)', '• ~3,000 multiracial delegates\n  at Kliptown (26 June 1955)\n• State charged 156 leaders\n• ALL 156 were eventually\n  acquitted!', { fill: 'rgba(56,189,248,0.14)', stroke: HST9.sky, tCol: '#38BDF8', sCol: '#F8FAFC', tSize: 16.5, sSize: 13.8 });
  const chR = ep6Box(chP, 14, 16, 304, 172, 'WOMEN’S MARCH (9 AUG 1956)', '• ~20,000 women of all races\n  marched to Pretoria\n• Protested pass laws\n• Sang: “You strike a woman,\n  you strike a rock.”', { fill: 'rgba(245,183,49,0.14)', stroke: HST9.gold, tCol: '#FFE45C', sCol: '#F8FAFC', tSize: 16.5, sSize: 13.8 });

  // 3. Discovery Question ('turning')
  const trnP = ep6Panel(d.fg, 710, 440, 'DISCOVERY: WHY DID MANDELA PIVOT IN 1961?', HST9.gold);
  ep6Box(trnP, -318, -134, 304, 170, '1950s STRATEGY', 'Strict non-violent\ncivil disobedience\nMarches, charters &\nfilling jails peacefully', { fill: 'rgba(56,189,248,0.14)', stroke: HST9.sky, tCol: '#38BDF8', sCol: '#F8FAFC', tSize: 17.5, sSize: 14.5 });
  ep6Box(trnP, 14, -134, 304, 170, 'DECEMBER 1961 SHIFT', 'Co-founded an armed\nsabotage wing (MK)!\nWhat happened on\n21 MARCH 1960?', { fill: 'rgba(239,68,68,0.16)', stroke: HST9.bad, tCol: '#FCA5A5', sCol: '#FFFFFF', tSize: 17.5, sSize: 14.5 });
  ep6Box(trnP, -318, 56, 636, 128, 'TURNING POINT: 21 MARCH 1960', 'A single afternoon outside a township police station shattered\nlegal peaceful protest and reshaped the next 30 years!', { fill: 'rgba(245,183,49,0.14)', stroke: HST9.gold, tCol: '#FFE45C', sCol: '#F8FAFC', tSize: 17, sSize: 14.5 });

  // 4. SHOWPIECE: 21 March 1960 Sharpeville Massacre ('massacre')
  const shP = ep6Panel(d.fg, 710, 444, '21 MARCH 1960 · THE SHARPEVILLE MASSACRE', HST9.bad);
  ep6Box(shP, -318, -140, 636, 102, 'ORGANISED BY ROBERT SOBUKWE’S PAC (NOT THE ANC!)', 'Pan Africanist Congress (formed 1959) led unarmed Black citizens\nwithout passbooks outside Sharpeville police station inviting arrest.', { fill: 'rgba(245,183,49,0.15)', stroke: HST9.gold, tCol: '#FFE45C', sCol: '#FFFFFF', tSize: 16.5, sSize: 14 });
  const shStat1 = ep6Box(shP, -318, -16, 304, 118, '69 KILLED', 'Unarmed protesters (incl. children)\nMost shot in the back fleeing!', { fill: 'rgba(239,68,68,0.22)', stroke: HST9.bad, tCol: '#FCA5A5', sCol: '#FFFFFF', tSize: 22, sSize: 14 });
  const shStat2 = ep6Box(shP, 14, -16, 304, 118, '~180 WOUNDED', 'Automatic rifle fire from\npanicked apartheid police', { fill: 'rgba(239,68,68,0.18)', stroke: HST9.bad, tCol: '#FCA5A5', sCol: '#FFFFFF', tSize: 22, sSize: 14 });
  ep6Box(shP, -318, 118, 636, 70, 'GLOBAL FRONT-PAGE SHOCK', 'Photographs exposed apartheid’s lethal violence to the entire world.', { fill: 'rgba(15,23,42,0.9)', stroke: '#94A3B8', tCol: '#E2E8F0', sCol: '#CBD5E1', tSize: 16, sSize: 13.8 });

  // 5. Three Shocks + US Comparison ('aftermath')
  const aftP = ep6Panel(d.fg, 710, 444, 'WHY SHARPEVILLE CHANGED EVERYTHING (1960–61)', HST9.bad);
  const af1 = ep6Box(aftP, -318, -140, 304, 138, '1. PARTIES BANNED', 'State of Emergency!\nRegime outlawed BOTH\nthe ANC and the PAC', { fill: 'rgba(239,68,68,0.16)', stroke: HST9.bad, tCol: '#FCA5A5', sCol: '#FFFFFF', tSize: 16.5, sSize: 14 });
  const af2 = ep6Box(aftP, 14, -140, 304, 138, '2. GLOBAL BACKLASH', 'Foreign capital flight,\nUN condemnation &\n1961 Commonwealth exit', { fill: 'rgba(245,183,49,0.14)', stroke: HST9.gold, tCol: '#FFE45C', sCol: '#FFFFFF', tSize: 16.5, sSize: 14 });
  const af3 = ep6Box(aftP, -318, 20, 636, 168, '3. WHY NON-VIOLENCE DIFFERED FROM THE US SOUTH', '• US activists appealed over Southern governors to a federal Supreme Court & LBJ\n• South Africa had NO higher domestic court: the National Party controlled\n  parliament, courts, police & media — answering peaceful marches with bullets!', { fill: 'rgba(56,189,248,0.14)', stroke: HST9.sky, tCol: '#38BDF8', sCol: '#F8FAFC', tSize: 16, sSize: 14 });

  // 6. MK Sabotage & Oliver Tambo in Exile ('mk')
  const mkP = ep6Panel(d.fg, 710, 444, 'DECEMBER 1961 · MK SABOTAGE & ANC IN EXILE', HST9.gold);
  const pylon = ep6Pylon(mkP, 0.95); tr(pylon, -214, -48);
  ep6Box(mkP, -98, -138, 416, 168, 'UMKHONTO WE SIZWE (MK — “SPEAR OF THE NATION”)', '• Co-founded by Mandela with ANC & SACP allies\n• Targeted sabotage: empty power pylons,\n  railways & pass offices\n• Aimed to disrupt economy while avoiding\n  civilian deaths (before 1980s escalation)', { fill: 'rgba(245,183,49,0.14)', stroke: HST9.gold, tCol: '#FFE45C', sCol: '#F8FAFC', tSize: 15, sSize: 13.5 });
  const tamboBox = ep6Box(mkP, -318, 48, 636, 140, 'MEANWHILE ABROAD: OLIVER TAMBO IN EXILE', 'Escaped South Africa to lead the ANC from Lusaka & London —\nbuilding global diplomatic and sanctions pressure for nearly 30 years!', { fill: 'rgba(86,214,155,0.16)', stroke: HST9.good, tCol: '#56D69B', sCol: '#FFFFFF', tSize: 17, sSize: 14.5 });

  // 7. Rivonia Trial (1963-64) ('rivonia')
  const rivP = ep6Panel(d.fg, 710, 444, 'THE RIVONIA TRIAL (1963–64) · “I AM PREPARED TO DIE”', HST9.gold);
  ep6Box(rivP, -318, -140, 636, 98, 'JULY 1963 · LILIESLEAF FARM RAID (RIVONIA)', 'Police captured Walter Sisulu, Govan Mbeki, Ahmed Kathrada, Denis Goldberg\n& others — joining Nelson Mandela (already jailed for leaving illegally).', { fill: 'rgba(239,68,68,0.16)', stroke: HST9.bad, tCol: '#FCA5A5', sCol: '#FFFFFF', tSize: 16, sSize: 14 });
  ep6Box(rivP, -318, -22, 636, 114, 'MANDELA’S COURTROOM SPEECH: “I AM PREPARED TO DIE”', 'Defended a democratic, non-racial South Africa from the dock —\nframing apartheid before the world as a crime against humanity!', { fill: 'rgba(245,183,49,0.16)', stroke: HST9.gold, tCol: '#FFE45C', sCol: '#FFFFFF', tSize: 16.5, sSize: 14.5 });
  ep6Box(rivP, -318, 110, 636, 78, 'JUNE 1964 VERDICT: 8 LEADERS SENTENCED TO LIFE IMPRISONMENT', 'Fierce international pressure spared them the death penalty.', { fill: 'rgba(86,214,155,0.14)', stroke: HST9.good, tCol: '#56D69B', sCol: '#F8FAFC', tSize: 16, sSize: 14 });

  // 8. 27 Years & Robben Island ('robben')
  const robP = ep6Panel(d.fg, 710, 440, '27 YEARS IMPRISONED · ROBBEN ISLAND & MORAL BACKFIRE', HST9.sky);
  E('rect', { x: -318, y: -138, width: 636, height: 118, rx: 14, fill: 'rgba(15,23,42,0.9)', stroke: HST9.sky, 'stroke-width': 2.5 }, robP);
  T(robP, 0, -108, 'NELSON MANDELA’S 27 YEARS IN PRISON (1962–1990)', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: -286, y: -88, width: 572, height: 28, rx: 10, fill: '#1E293B', stroke: '#475569', 'stroke-width': 2 }, robP);
  const robBar = E('rect', { x: -286, y: -88, width: 0, height: 28, rx: 10, fill: '#38BDF8' }, robP);
  const robBar2 = E('rect', { x: 95, y: -88, width: 0, height: 28, rx: 10, fill: '#56D69B' }, robP);
  T(robP, -95, -69, '18 yrs on Robben Island (limestone)', { size: 13.5, weight: 800, anchor: 'middle', fill: '#0F172A' });
  T(robP, 190, -69, '9 yrs mainland', { size: 13, weight: 800, anchor: 'middle', fill: '#0F172A' });
  T(robP, 0, -34, 'Internal resistance went quiet in the late 1960s — YET Mandela became a global icon!', { size: 14.5, weight: 800, anchor: 'middle', fill: '#CBD5E1', font: FB });
  ep6Box(robP, -318, 4, 636, 178, 'LIVING LEGACY: 21 MARCH = HUMAN RIGHTS DAY', '• Keeping Mandela alive on Robben Island turned him into the\n  unifying moral voice who later prevented racial civil war!\n• South Africa still honours 21 March (Sharpeville) as Human Rights Day.', { fill: 'rgba(86,214,155,0.14)', stroke: HST9.good, tCol: '#56D69B', sCol: '#FFFFFF', tSize: 16.5, sSize: 14.5 });

  // 9. Meera fix card ('meerafix')
  const fixC = hst9Card(d.fg,
    '**SHARPEVILLE TO RIVONIA LOCKED IN:**\n•  **1950s**: Non-violent **Defiance (1952)** & **Freedom Charter (1955)**\n•  **21 Mar 1960**: **PAC** protest at **Sharpeville** (**69 killed**) → ANC & PAC banned\n•  **1961 MK** sabotage · **Oliver Tambo** in exile · **1964 Rivonia** (**27 yrs**)!',
    { w: 706, size: 21, stroke: HST9.good, tab: '1952–1964 LOCKED IN', tabCol: '#15803D', boldFill: '#FFE45C' });

  /* Shots */
  d.shot(0, { set: 'stage', cast: { ledger: { x: 195, y: 460, s: 0.95, mood: 'happy' } } })
    .shot(at('charter') - 0.05, { set: 'stage', cast: { lens9: { x: 195, y: 460, s: 0.95, mood: 'happy' } } })
    .shot(at('turning') - 0.05, { set: 'room', cast: { mr_hall: { x: 195, y: 475, s: 0.94, mood: 'neutral' } } })
    .shot(at('massacre') - 0.05, { set: 'stage', cast: { ledger: { x: 195, y: 460, s: 0.95, mood: 'sad' } } })
    .shot(at('aftermath') - 0.05, { set: 'stage', cast: { seal: { x: 195, y: 460, s: 0.95, mood: 'shock' } } })
    .shot(at('mk') - 0.05, { set: 'stage', cast: { seal: { x: 195, y: 460, s: 0.95, mood: 'neutral' } } })
    .shot(at('rivonia') - 0.05, { set: 'stage', cast: { lens9: { x: 195, y: 460, s: 0.95, mood: 'neutral' } } })
    .shot(at('robben') - 0.05, { set: 'room', cast: { mr_hall: { x: 195, y: 475, s: 0.94, mood: 'neutral' } } })
    .shot(at('meerafix') - 0.05, { set: 'room', cast: { meera: { x: 195, y: 475, s: 0.94, mood: 'happy' } } });

  d.pop(defP, at('peaceful') + 0.05, end('peaceful') + 0.2, 775, 385);
  d.pop(chP, at('charter') + 0.05, end('charter') + 0.2, 775, 385);
  d.pop(trnP, at('turning') + 0.05, end('turning') + 0.2, 775, 385);
  d.pop(shP, at('massacre') + 0.05, end('massacre') + 0.2, 775, 385);
  d.pop(aftP, at('aftermath') + 0.05, end('aftermath') + 0.2, 775, 385);
  d.pop(mkP, at('mk') + 0.05, end('mk') + 0.2, 775, 385);
  d.pop(rivP, at('rivonia') + 0.05, end('rivonia') + 0.2, 775, 385);
  d.pop(robP, at('robben') + 0.05, end('robben') + 0.2, 775, 385);
  d.pop(fixC, at('meerafix') + 0.05, Infinity, 775, 380);

  return t => {
    d.upd(t);
    attr(ancPre, 'width', 34 * P(t, mid('peaceful', 0.45), 0.35, easeOut));
    attr(ancPost, 'width', 450 * P(t, mid('peaceful', 0.55), 0.55, easeOut));
    scroll.unroll(P(t, mid('charter', 0.08), 0.55, linear));
    op(chL, P(t, mid('charter', 0.42), 0.25, pop));
    op(chR, P(t, mid('charter', 0.65), 0.25, pop));
    op(shStat1, P(t, mid('massacre', 0.46), 0.24, pop));
    op(shStat2, P(t, mid('massacre', 0.62), 0.24, pop));
    op(af1, P(t, mid('aftermath', 0.12), 0.24, pop));
    op(af2, P(t, mid('aftermath', 0.36), 0.24, pop));
    op(af3, P(t, mid('aftermath', 0.60), 0.26, pop));
    pylon.upd(t, P(t, mid('mk', 0.22), 0.35, linear));
    op(tamboBox, P(t, mid('mk', 0.60), 0.28, pop));
    attr(robBar, 'width', 381 * P(t, mid('robben', 0.12), 0.55, easeOut));
    attr(robBar2, 'width', 191 * P(t, mid('robben', 0.32), 0.45, easeOut));
  };
});
