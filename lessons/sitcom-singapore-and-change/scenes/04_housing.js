/* Scene 4: HDB housing & social cohesion.
   Discovery 25 May 1961 Bukit Ho Swee fire -> concrete HDB in 9 months ->
   Animated bar race: British SIT (~23,000 in 32 yrs) vs Lim Kim San's HDB (>50,000 in 5 yrs) ->
   SHOWPIECE: New Towns + 1964 Home Ownership + 1968 CPF (~80% resident households) ->
   SHOWPIECE: Four Nation-Building Pillars (M-B-N-E): Meritocracy + CPIB, 1966 Bilingualism, 1967 NS, 1989 EIP (animated colour-mixed HDB block!) ->
   Virtuous Cycle & Balanced Trade-Offs -> Meera's M-B-N-E lock-in card. */
scene('housing', S => {
  const { at, end, mid } = S;
  const d = hst9Director(S);

  d.add('room', hst9Room(d.bg));
  d.add('stage', hst9StageBg(d.bg));
  d.who('meera'); d.who('mr_hall'); d.who('ledger'); d.who('lens9'); d.who('seal');

  /* 1. Discovery: 25 May 1961 Bukit Ho Swee Fire ('fire') */
  const fireP = ep8Panel(d.fg, 710, 444, '25 MAY 1961: THE BUKIT HO SWEE FIRE', HST9.bad);
  E('rect', { x: -320, y: -138, width: 266, height: 224, rx: 14, fill: 'rgba(239,68,68,0.14)', stroke: HST9.bad, 'stroke-width': 2.5 }, fireP);
  T(fireP, -187, -104, 'SQUATTER DISASTER', { size: 17, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  const flm = ep8Flame(fireP, 1.02); tr(flm, -187, -24);
  T(fireP, -187, 42, 'Wooden attap huts burned', { size: 14.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
  T(fireP, -187, 68, '16,000 homeless in 1 day!', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  const bhsArr = arrow(fireP, -44, -26, 44, -26, { color: HST9.good, width: 6, head: 13 });
  T(fireP, 0, -48, '9 MONTHS!', { size: 14.5, weight: 800, anchor: 'middle', fill: '#56D69B' });

  E('rect', { x: 54, y: -138, width: 266, height: 224, rx: 14, fill: 'rgba(86,214,155,0.14)', stroke: HST9.good, 'stroke-width': 2.5 }, fireP);
  T(fireP, 187, -104, 'RAPID HDB RESPONSE', { size: 17, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const bhsBlock = ep8Block(fireP, { w: 96, h: 112, cols: 3, rows: 3, stroke: '#56D69B' }); tr(bhsBlock, 187, 24);
  T(fireP, 187, 56, 'Concrete flats rising fast!', { size: 15, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });

  ep8Box(fireP, -318, 102, 636, 78, 'TURNING CRISIS INTO A HOUSING REVOLUTION', 'Exposed colonial slum neglect — sparking Singapore’s high-rise transformation!', { fill: 'rgba(245,183,49,0.14)', stroke: HST9.gold, tCol: '#FFE45C', sCol: '#FFFFFF', tSize: 17, sSize: 14.5 });

  /* 2. SIT vs HDB Animated Bar Race ('sitvshdb') */
  const barP = ep8Panel(d.fg, 710, 444, 'PACE OF BUILDING: COLONIAL SIT vs HDB (1960)', HST9.gold);
  // Left bar: SIT
  E('rect', { x: -316, y: -134, width: 296, height: 316, rx: 14, fill: 'rgba(148,163,184,0.10)', stroke: '#94A3B8', 'stroke-width': 2.5 }, barP);
  T(barP, -168, -100, 'BRITISH SIT (32 YEARS)', { size: 17.5, weight: 800, anchor: 'middle', fill: '#CBD5E1' });
  const barSIT = E('rect', { x: -214, y: 74, width: 92, height: 0, rx: 8, fill: '#94A3B8' }, barP);
  const lblSIT = T(barP, -168, -10, '~23,000', { size: 22, weight: 800, anchor: 'middle', fill: '#E2E8F0' });
  T(barP, -168, 108, 'Flats built in 32 years', { size: 15, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(barP, -168, 136, '(e.g. Tiong Bahru art-deco)', { size: 14, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB });
  T(barP, -168, 162, 'Far too slow for slums!', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });

  // Right bar: HDB
  E('rect', { x: 20, y: -134, width: 296, height: 316, rx: 14, fill: 'rgba(86,214,155,0.12)', stroke: HST9.good, 'stroke-width': 2.5 }, barP);
  T(barP, 168, -100, 'HDB (FIRST 5 YEARS!)', { size: 17.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const barHDB = E('rect', { x: 122, y: 74, width: 92, height: 0, rx: 8, fill: '#22C55E' }, barP);
  const lblHDB = T(barP, 168, -64, '50,000+', { size: 24, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(barP, 168, 108, 'Founded 1960 · Lim Kim San', { size: 15, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(barP, 168, 136, 'Over 50,000 flats in 5 yrs!', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(barP, 168, 162, 'More than 2× SIT in 1/6 time!', { size: 14.5, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  /* 3. SHOWPIECE Part 1: New Towns, Home Ownership (1964) & CPF (1968) ('cpf') */
  const cpfP = ep8Panel(d.fg, 710, 444, 'HDB NEW TOWNS, HOME OWNERSHIP (1964) & CPF (1968)', HST9.good);
  ep8Box(cpfP, -318, -138, 304, 152, 'URBAN GEOGRAPHY', 'Self-contained New Towns:\nQueenstown · Toa Payoh · Tampines\nSchools, clinics, hawkers & MRT\nCleared slums on scarce land!', { fill: 'rgba(56,189,248,0.14)', stroke: HST9.sky, tCol: '#38BDF8', sCol: '#F8FAFC', tSize: 16.5, sSize: 13.5 });
  ep8Box(cpfP, 14, -138, 304, 152, 'POLITICAL ECONOMY', '• 1964: Home Ownership Scheme\n• 1968: Citizens use CPF savings\n  to buy affordable flats!\n• Real asset = stake in stability!', { fill: 'rgba(245,183,49,0.14)', stroke: HST9.gold, tCol: '#FFE45C', sCol: '#F8FAFC', tSize: 16.5, sSize: 13.5 });
  // Animated ~80% HDB gauge bar
  E('rect', { x: -318, y: 36, width: 636, height: 146, rx: 14, fill: 'rgba(86,214,155,0.12)', stroke: HST9.good, 'stroke-width': 2.5 }, cpfP);
  T(cpfP, 0, 72, 'RESIDENT HOUSEHOLDS IN HDB FLATS TODAY: ~80%', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const hdbMeter = meter(cpfP, { w: 560, h: 30, color: '#22C55E', track: '#0F172A' }); tr(hdbMeter, -280, 96);
  T(cpfP, 0, 158, 'Turned renters into homeowners with a shared economic stake in Singapore!', { size: 15, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  /* 4. SHOWPIECE Part 2: M & B of M-B-N-E ('merit') */
  const mbP = ep8Panel(d.fg, 710, 444, 'PILLARS 1 & 2 OF M–B–N–E: MERITOCRACY & BILINGUALISM', HST9.sky);
  const mBox = ep8Box(mbP, -318, -138, 304, 240, 'M · MERITOCRACY', '• Roles awarded by ability &\n  effort — not race or status\n• Strict anti-corruption via CPIB\n\nDebate: Keeping social mobility\nopen across family wealth gaps', { fill: 'rgba(56,189,248,0.14)', stroke: HST9.sky, tCol: '#38BDF8', sCol: '#F8FAFC', tSize: 17.5, sSize: 13.5 });
  const bBox = ep8Box(mbP, 14, -138, 304, 240, 'B · BILINGUALISM (1966)', '• ENGLISH: neutral common\n  language for unity & global jobs\n• MOTHER TONGUE: Mandarin,\n  Malay, or Tamil for heritage\n\nReplaced separate language silos!', { fill: 'rgba(245,183,49,0.14)', stroke: HST9.gold, tCol: '#FFE45C', sCol: '#F8FAFC', tSize: 17, sSize: 13.5 });
  ep8Box(mbP, -318, 120, 636, 62, 'MNEMONIC: M–B–N–E (“MULTIRACIAL BUILDING NEEDS EVERYONE”)', null, { fill: 'rgba(167,139,250,0.16)', stroke: HST9.violet, tCol: '#FFE45C', tSize: 16 });

  /* 5. SHOWPIECE Part 3: N of M-B-N-E — National Service 1967 ('ns') */
  const nsP = ep8Panel(d.fg, 710, 444, 'PILLAR 3 OF M–B–N–E: NATIONAL SERVICE (1967)', HST9.violet);
  ep8Box(nsP, -318, -138, 636, 92, 'COMPULSORY TWO-YEAR SERVICE (YOUNG MALE CITIZENS & PRs)', 'Launched in 1967 as Britain prepared its military withdrawal (“East of Suez”)', { fill: 'rgba(167,139,250,0.16)', stroke: HST9.violet, tCol: '#FFE45C', sCol: '#FFFFFF', tSize: 16.5, sSize: 14.5 });
  const ns1 = ep8Box(nsP, -318, -22, 304, 202, '1. TOTAL DEFENCE', 'Replaced just two infantry\nbattalions with a credible\ncitizen deterrence force —\nnever helpless like 1942!', { fill: 'rgba(56,189,248,0.14)', stroke: HST9.sky, tCol: '#38BDF8', sCol: '#F8FAFC', tSize: 17.5, sSize: 14.5 });
  const ns2 = ep8Box(nsP, 14, -22, 304, 202, '2. SOCIAL COHESION', 'Mixed youths from different\nethnic and income backgrounds\nin shared barracks, building\ncommon Singaporean identity!', { fill: 'rgba(86,214,155,0.14)', stroke: HST9.good, tCol: '#56D69B', sCol: '#F8FAFC', tSize: 17.5, sSize: 14.5 });

  /* 6. SHOWPIECE Part 4: E of M-B-N-E — HDB EIP 1989 ('eip') */
  const eipP = ep8Panel(d.fg, 710, 444, 'PILLAR 4: HDB ETHNIC INTEGRATION POLICY (1989)', HST9.gold);
  // Animated colour-mixed HDB block on left
  E('rect', { x: -318, y: -138, width: 256, height: 320, rx: 14, fill: 'rgba(30,41,59,0.88)', stroke: HST9.gold, 'stroke-width': 2.5 }, eipP);
  T(eipP, -190, -106, 'INTEGRATED BLOCK', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const eipBlock = ep8Block(eipP, { w: 148, h: 196, cols: 4, rows: 5, eip: true, stroke: '#FFE45C' }); tr(eipBlock, -190, 128);
  T(eipP, -190, 160, 'Mixed corridors & playgrounds', { size: 13.5, weight: 700, anchor: 'middle', fill: '#56D69B', font: FB });

  // Right: Key facts & 1989 NOT 1960 trap bust
  ep8Box(eipP, -44, -138, 362, 102, 'INTRODUCED IN 1989 — NOT 1960!', 'Nearly 30 years after HDB formed (1960)\nwhen ethnic clustering began re-appearing!', { fill: 'rgba(239,68,68,0.18)', stroke: HST9.bad, tCol: '#FFE45C', sCol: '#FFFFFF', tSize: 16.5, sSize: 14 });
  ep8Box(eipP, -44, -18, 362, 102, 'HOW QUOTAS WORK', 'Balanced ethnic limits per block & estate\nPrevents enclaves (lesson of 1964 riots)', { fill: 'rgba(86,214,155,0.14)', stroke: HST9.good, tCol: '#56D69B', sCol: '#F8FAFC', tSize: 16.5, sSize: 14 });
  ep8Box(eipP, -44, 102, 362, 80, 'TRADE-OFF TO EVALUATE', 'Can restrict minority sellers’ resale pool\n(prompting recent government policy tweaks)', { fill: 'rgba(245,183,49,0.14)', stroke: HST9.gold, tCol: '#FFE45C', sCol: '#F8FAFC', tSize: 15.5, sSize: 13.5 });

  /* 7. Virtuous Cycle & Trade-Offs ('virtuous') */
  const virP = hst9Compare(d.fg,
    { title: 'THE VIRTUOUS CYCLE', col: HST9.good,
      body: '• Clean **HDB** + **bilingual schools**\n  → healthy, skilled workforce\n• Stable politics → **MNC** investment\n• Taxes → **MRT, Changi, NEWater**\n  & better public estates!' },
    { title: 'HONEST TRADE-OFFS', col: HST9.bad,
      body: '• Loss of traditional **kampung**\n  communities & heritage\n• **EIP** resale pool constraints\n• **Ageing leases** & living costs\n• **Meritocracy** vs inequality' },
    { w: 716 });

  /* 8. Meera's M-B-N-E Lock-in Card ('meerafix') */
  const fixC = hst9Card(d.fg,
    '**MEERA’S HOUSING & COHESION — LOCKED IN!**\n•  **1960 HDB** (Lim Kim San) → **1961 Bukit Ho Swee** → **1964 Home Ownership** → **1968 CPF (~80%)**\n•  **M–B–N–E**: **Meritocracy (CPIB)** · **Bilingualism (1966)** · **NS (1967)** · **EIP (1989!)**\n•  Always evaluate BOTH achievements AND real-world **trade-offs**!',
    { w: 710, size: 20, stroke: HST9.good, tab: 'M–B–N–E LOCKED IN', tabCol: '#15803D', boldFill: '#FFE45C' });

  /* Shots */
  d.shot(0, { set: 'room', cast: { mr_hall: { x: 195, y: 475, s: 0.94, mood: 'shock' } } })
    .shot(at('sitvshdb') - 0.05, { set: 'stage', cast: { ledger: { x: 195, y: 460, s: 0.95, mood: 'happy' } } })
    .shot(at('cpf') - 0.05, { set: 'stage', cast: { seal: { x: 195, y: 460, s: 0.95, mood: 'happy' } } })
    .shot(at('merit') - 0.05, { set: 'stage', cast: { lens9: { x: 195, y: 460, s: 0.95, mood: 'happy' } } })
    .shot(at('ns') - 0.05, { set: 'stage', cast: { ledger: { x: 195, y: 460, s: 0.95, mood: 'neutral' } } })
    .shot(at('eip') - 0.05, { set: 'stage', cast: { seal: { x: 195, y: 460, s: 0.95, mood: 'smug' } } })
    .shot(at('virtuous') - 0.05, { set: 'room', cast: { mr_hall: { x: 195, y: 475, s: 0.94, mood: 'happy' } } })
    .shot(at('meerafix') - 0.05, { set: 'room', cast: { meera: { x: 195, y: 475, s: 0.94, mood: 'happy' } } });

  d.pop(fireP, at('fire') + 0.05, end('fire') + 0.2, 775, 385);
  d.pop(barP, at('sitvshdb') + 0.05, end('sitvshdb') + 0.2, 775, 385);
  d.pop(cpfP, at('cpf') + 0.05, end('cpf') + 0.2, 775, 385);
  d.pop(mbP, at('merit') + 0.05, end('merit') + 0.2, 775, 385);
  d.pop(nsP, at('ns') + 0.05, end('ns') + 0.2, 775, 385);
  d.pop(eipP, at('eip') + 0.05, end('eip') + 0.2, 775, 385);
  d.pop(virP, at('virtuous') + 0.05, end('virtuous') + 0.2, 775, 385);
  d.pop(fixC, at('meerafix') + 0.05, Infinity, 775, 380);

  return t => {
    d.upd(t);
    flm.upd(t);
    bhsArr.set(P(t, mid('fire', 0.48), 0.35, easeOut));
    bhsBlock.set(P(t, mid('fire', 0.56), 0.38, pop));
    const bp = P(t, mid('sitvshdb', 0.14), 0.72, easeOut);
    const hSIT = 60 * bp, hHDB = 128 * bp;
    attr(barSIT, 'y', 74 - hSIT); attr(barSIT, 'height', hSIT);
    attr(barHDB, 'y', 74 - hHDB); attr(barHDB, 'height', hHDB);
    op(lblSIT, P(t, mid('sitvshdb', 0.35), 0.22, pop));
    op(lblHDB, P(t, mid('sitvshdb', 0.58), 0.22, pop));
    hdbMeter.set(0.80 * P(t, mid('cpf', 0.42), 0.55, easeOut));
    op(mBox, P(t, mid('merit', 0.12), 0.26, pop));
    op(bBox, P(t, mid('merit', 0.46), 0.26, pop));
    op(ns1, P(t, mid('ns', 0.22), 0.26, pop));
    op(ns2, P(t, mid('ns', 0.54), 0.26, pop));
    eipBlock.set(P(t, mid('eip', 0.14), 0.45, pop));
  };
});
