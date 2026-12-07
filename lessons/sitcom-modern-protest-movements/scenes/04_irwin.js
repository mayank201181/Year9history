/* Scene 4: Source workshop: Lord Irwin's April 1930 telegram.
   Enquiry setup -> SHOWPIECE animated vintage ep7Telegram (verbatim quote) ->
   Step 1 Content with sweeping ep7Magnifier highlighting "curious villagers" & "martyr" ->
   Step 2a Nature (confidential = candid vs public propaganda) ->
   Step 2b Origin & Purpose (Viceroy Lord Irwin, Delhi, April 1930 -> brief London) ->
   Step 3 Own Knowledge (Dandi 6 April 1930 + 60,000+ arrests animated counter) ->
   Step 4 Balanced Utility Judgement with top-band sentence stem -> Cross-referencing lab! */
scene('irwin', S => {
  const { at, end, mid } = S;
  const d = hst9Director(S);

  d.add('room', hst9Room(d.bg));
  d.add('stage', hst9StageBg(d.bg));
  d.who('meera'); d.who('mr_hall'); d.who('ledger'); d.who('lens9'); d.who('seal');

  // 1. Setup ('setup')
  const setP = ep7Panel(d.fg, 710, 444, 'LIVE SOURCE WORKSHOP: C + NOP + OK', HST9.gold);
  ep7Box(setP, -316, -138, 632, 146, 'EXAM ENQUIRY QUESTION:', '“How useful is Viceroy Lord Irwin’s April 1930 confidential\ntelegram for studying the impact of the 1930 Salt March?”', { fill: 'rgba(245,183,49,0.16)', stroke: HST9.gold, tCol: '#FFE45C', sCol: '#FFFFFF', tSize: 17, sSize: 17.5 });
  ep7Box(setP, -316, 30, 198, 152, 'STEP 1', 'CONTENT\nQuote clues &\nomissions', { stroke: HST9.sky, tCol: '#38BDF8', tSize: 16, sSize: 14 });
  ep7Box(setP, -99, 30, 198, 152, 'STEP 2', 'NOP\nNature, Origin\n& Purpose', { stroke: HST9.gold, tCol: '#FFE45C', tSize: 16, sSize: 14 });
  ep7Box(setP, 118, 30, 198, 152, 'STEPS 3–4', 'OWN KNOWLEDGE\n→ Balanced\nUtility Verdict', { stroke: HST9.good, tCol: '#56D69B', tSize: 16, sSize: 14 });

  // 2 & 3. SHOWPIECE: Vintage 1930 Telegram + Content scan ('quote' + 'content')
  const telP = ep7Panel(d.fg, 710, 444, 'APRIL 1930 · LORD IRWIN’S TELEGRAM (VERBATIM)', HST9.gold);
  const tel = ep7Telegram(telP, 626, 224); tr(tel, 0, -26);
  const cNote = ep7Box(telP, -313, 102, 626, 92, 'STEP 1 · CONTENT CLUES FOUND:', '1. “curious villagers” → proves crowds gathering along route\n2. “risk making him a martyr” → reveals British fear of backfire!', { fill: 'rgba(86,214,155,0.16)', stroke: HST9.good, tCol: '#56D69B', sCol: '#FFFFFF', tSize: 15.5, sSize: 14, align: 'left' });
  const tMag = ep7Magnifier(telP, 0.64); tr(tMag, 258, 52);

  // 4. Step 2a: Nature ('nopnat')
  const natP = ep7Panel(d.fg, 710, 444, 'STEP 2a · NATURE: CONFIDENTIAL TELEGRAM', HST9.sky);
  const n1 = ep7Box(natP, -316, -138, 304, 210, 'CONFIDENTIAL TELEGRAM', '• Sent privately between\n  British officials\n• NOT public propaganda\n• Much more CANDID\n  about real British fears!', { fill: 'rgba(86,214,155,0.16)', stroke: HST9.good, tCol: '#56D69B', sCol: '#F8FAFC', tSize: 17, sSize: 14.5, align: 'left' });
  const n2 = ep7Box(natP, 12, -138, 304, 210, 'CONTRAST: PUBLIC SPEECH', '• Aimed at crowds or\n  newspapers\n• Would HIDE worries\n  about making Gandhi\n  a martyr!', { fill: 'rgba(239,68,68,0.12)', stroke: HST9.bad, tCol: '#FCA5A5', sCol: '#F8FAFC', tSize: 17, sSize: 14.5, align: 'left' });
  ep7Box(natP, -316, 94, 632, 92, 'WHY NATURE BOOSTS UTILITY:', 'Private format gives a rare window into British strategic anxieties!', { fill: 'rgba(56,189,248,0.14)', stroke: HST9.sky, tCol: '#38BDF8', sCol: '#FFFFFF', tSize: 16.5, sSize: 15 });

  // 5. Step 2b: Origin & Purpose ('nopop')
  const opP = ep7Panel(d.fg, 710, 444, 'STEP 2b · ORIGIN & PURPOSE OF IRWIN’S TELEGRAM', HST9.violet);
  const oBox = ep7Box(opP, -316, -138, 632, 152, 'ORIGIN (WHO · WHEN · WHERE)', '• WHO: Viceroy Lord Irwin — top British administrator in India\n• WHEN: April 1930 — written DURING the Salt March (no hindsight!)\n• WHERE: Delhi → British Government in London', { fill: 'rgba(56,189,248,0.14)', stroke: HST9.sky, tCol: '#38BDF8', sCol: '#F8FAFC', tSize: 17, sSize: 14.5, align: 'left' });
  const pBox = ep7Box(opP, -316, 34, 632, 152, 'PURPOSE (WHY & AUDIENCE)', '• Brief London officials on the march’s progress\n• Justify a cautious arrest strategy (avoid creating a martyr)\n• Reassure superiors that excitement might fade with monsoons', { fill: 'rgba(167,139,250,0.16)', stroke: HST9.violet, tCol: '#C4B5FD', sCol: '#F8FAFC', tSize: 17, sSize: 14.5, align: 'left' });

  // 6. Step 3: Own Knowledge Test ('ownk')
  const okP = ep7Panel(d.fg, 710, 444, 'STEP 3 · TEST IRWIN WITH OWN KNOWLEDGE!', HST9.bad);
  ep7Box(okP, -316, -140, 632, 96, 'IRWIN PREDICTED: “Excitement to subside once monsoon rains arrive”', 'VERDICT FROM CONTEXTUAL KNOWLEDGE: MASSIVELY UNDERESTIMATED!', { fill: 'rgba(239,68,68,0.16)', stroke: HST9.bad, tCol: '#FCA5A5', sCol: '#FFE45C', tSize: 16.5, sSize: 15.5 });
  // Animated arrest counter box
  E('rect', { x: -316, y: -22, width: 632, height: 118, rx: 14, fill: 'rgba(15,23,42,0.92)', stroke: HST9.gold, 'stroke-width': 3 }, okP);
  T(okP, 0, 8, 'AFTER GANDHI BROKE THE SALT LAW AT DANDI (6 APRIL 1930):', { size: 15, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const arrNum = T(okP, 0, 56, '0+ INDIANS ARRESTED NATIONWIDE', { size: 28, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(okP, 0, 84, 'Nationwide civil disobedience exploded & world press exposed repression!', { size: 14, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  ep7Box(okP, -316, 114, 632, 74, 'Irwin saw official caution — NOT Indian protesters’ true determination!', '', { fill: 'rgba(245,183,49,0.14)', stroke: HST9.gold, tCol: '#FFE45C', tSize: 16 });

  // 7. Step 4: Balanced Utility Judgement ('verdict')
  const verP = ep7Panel(d.fg, 710, 444, 'STEP 4 · BALANCED UTILITY JUDGEMENT (TOP BAND)', HST9.good);
  ep7Box(verP, -316, -138, 632, 166, 'HIGHLY USEFUL FOR…', '“This source is useful for showing private British anxieties about\nmaking Gandhi a martyr, because as a confidential telegram by\nViceroy Lord Irwin briefing London, it is candid about official fears.”', { fill: 'rgba(86,214,155,0.16)', stroke: HST9.good, tCol: '#56D69B', sCol: '#FFFFFF', tSize: 16.5, sSize: 14.5, align: 'left' });
  ep7Box(verP, -316, 46, 632, 140, 'YET LIMITED BECAUSE…', '“However, my own knowledge shows Irwin underestimated the march:\nover 60,000 Indians were arrested after 6 April 1930, so this source\nalone cannot measure Indian protesters’ true determination.”', { fill: 'rgba(245,183,49,0.14)', stroke: HST9.gold, tCol: '#FFE45C', sCol: '#F8FAFC', tSize: 16.5, sSize: 14.5, align: 'left' });

  // 8. Cross-Referencing Lab ('crossref')
  const crP = ep7Panel(d.fg, 710, 444, 'CROSS-REFERENCING TWO CONTRASTING ACCOUNTS', HST9.sky);
  ep7Box(crP, -316, -138, 304, 174, 'SOURCE A: LORD IRWIN', 'Confidential British telegram\n• Confirms large crowds\n• Hopes monsoons cool it\n• Focuses on arrest risks', { fill: 'rgba(56,189,248,0.14)', stroke: HST9.sky, tCol: '#38BDF8', sCol: '#F8FAFC', tSize: 16.5, sSize: 14, align: 'left' });
  ep7Box(crP, 12, -138, 304, 174, 'SOURCE B: PROTESTER DIARY', 'Indian eyewitness account\n• Confirms huge crowds\n• Shows deep moral resolve\n• Exposes police beatings', { fill: 'rgba(86,214,155,0.14)', stroke: HST9.good, tCol: '#56D69B', sCol: '#F8FAFC', tSize: 16.5, sSize: 14, align: 'left' });
  ep7Box(crP, -316, 58, 632, 130, 'CROSS-REFERENCING PAYOFF:', '• AGREE: Mass turnout along Gandhi’s march to Dandi!\n• CLASH EXPLAINED BY PROVENANCE: Top colonial ruler hoping to keep\n  control vs grassroots activists determined to win Swaraj!', { fill: 'rgba(245,183,49,0.14)', stroke: HST9.gold, tCol: '#FFE45C', sCol: '#FFFFFF', tSize: 16, sSize: 14.5, align: 'left' });

  /* Shots */
  d.shot(0, { set: 'room', cast: { mr_hall: { x: 195, y: 475, s: 0.94, mood: 'happy' } } })
    .shot(at('quote') - 0.05, { set: 'stage', cast: { ledger: { x: 195, y: 460, s: 0.95, mood: 'neutral' } } })
    .shot(at('content') - 0.05, { set: 'stage', cast: { lens9: { x: 195, y: 460, s: 0.95, mood: 'happy' } } })
    .shot(at('nopnat') - 0.05, { set: 'stage', cast: { lens9: { x: 195, y: 460, s: 0.95, mood: 'happy' } } })
    .shot(at('nopop') - 0.05, { set: 'stage', cast: { seal: { x: 195, y: 460, s: 0.95, mood: 'happy' } } })
    .shot(at('ownk') - 0.05, { set: 'stage', cast: { ledger: { x: 195, y: 460, s: 0.95, mood: 'shock' } } })
    .shot(at('verdict') - 0.05, { set: 'room', cast: { mr_hall: { x: 195, y: 475, s: 0.94, mood: 'happy' } } })
    .shot(at('crossref') - 0.05, { set: 'room', cast: { meera: { x: 195, y: 475, s: 0.94, mood: 'happy' } } });

  d.pop(setP, at('setup') + 0.05, end('setup') + 0.2, 775, 385);
  d.pop(telP, at('quote') + 0.05, end('content') + 0.2, 775, 385);
  d.pop(natP, at('nopnat') + 0.05, end('nopnat') + 0.2, 775, 385);
  d.pop(opP, at('nopop') + 0.05, end('nopop') + 0.2, 775, 385);
  d.pop(okP, at('ownk') + 0.05, end('ownk') + 0.2, 775, 385);
  d.pop(verP, at('verdict') + 0.05, end('verdict') + 0.2, 775, 385);
  d.pop(crP, at('crossref') + 0.05, Infinity, 775, 385);

  return t => {
    d.upd(t);
    // Telegram highlight & magnifier scan across quote -> content
    const onCont = t >= at('content') - 0.05;
    op(cNote, onCont ? P(t, mid('content', 0.10), 0.3, pop) : 0);
    op(tMag, onCont ? P(t, at('content'), 0.25, linear) : 0);
    if (onCont) {
      const pScan = P(t, at('content'), Math.max(1, end('content') - at('content')), linear);
      tMag.scan(lerp(256, 212, ease(pScan)), lerp(44, 58, ease(pScan)), lerp(-8, 6, pScan));
    }
    tel.hl(0, P(t, mid('content', 0.12), 0.3, linear));
    tel.hl(1, P(t, mid('quote', 0.45), 0.3, linear) * (onCont ? 0.35 : 1));
    tel.hl(2, P(t, mid('content', 0.56), 0.3, linear));
    op(n1, P(t, mid('nopnat', 0.14), 0.28, pop));
    op(n2, P(t, mid('nopnat', 0.48), 0.28, pop));
    op(oBox, P(t, mid('nopop', 0.12), 0.28, pop));
    op(pBox, P(t, mid('nopop', 0.52), 0.28, pop));
    const arrP = P(t, mid('ownk', 0.38), 0.9, easeOut);
    setText(arrNum, `${Math.round(60000 * arrP).toLocaleString()}+ INDIANS ARRESTED NATIONWIDE`);
  };
});
