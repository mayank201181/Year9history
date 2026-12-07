/* Scene 3: Quit India, WWII & rival leaders.
   17-year puzzle (1930 -> 1947) -> WWII Outbreak (1939), Cripps Mission & Quit India (8 Aug 1942) ->
   Unintended Consequence (Congress jailed -> Jinnah's Muslim League expands) ->
   SHOWPIECE 1: Rival Leaders Beyond Gandhi (Nehru, Jinnah, Subhas Chandra Bose & INA) ->
   WWII Bankruptcy (~£1.3bn debt) & Clement Attlee's July 1945 Labour Government ->
   February 1946 Royal Indian Navy (RIN) Mutiny (20,000+ sailors, Bombay & Karachi, ep4Ship) ->
   SHOWPIECE 2: Converging S-W-A-M Four Pressures flowchart -> WWII Worked Example -> Meera lock-in. */
scene('pressures', S => {
  const { at, end, mid } = S;
  const d = hst9Director(S);

  d.add('room', hst9Room(d.bg));
  d.add('stage', hst9StageBg(d.bg));
  d.who('meera'); d.who('mr_hall'); d.who('ledger'); d.who('lens9'); d.who('seal');

  /* 1. Discovery Puzzle ('puzzle') */
  const puzP = ep4Panel(d.fg, 710, 440, 'DISCOVERY: WHY 1947 INSTEAD OF 1930?', HST9.gold);
  ep4Box(puzP, -316, -126, 178, 122, 'APRIL 1930', 'Dandi Salt March\nshook British\nmoral authority', { fill: 'rgba(56,189,248,0.14)', stroke: HST9.sky, tCol: '#38BDF8', sCol: '#F8FAFC', tSize: 17.5, sSize: 13.5 });
  const gapArr = arrow(puzP, -130, -65, 130, -65, { color: HST9.gold, width: 6, head: 14 });
  T(puzP, 0, -86, '17 MORE YEARS!', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(puzP, 0, -34, 'Why did Britain finally leave now?', { size: 14.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  ep4Box(puzP, 138, -126, 178, 122, 'AUGUST 1947', 'British Raj ends;\nIndia & Pakistan\nwin independence', { fill: 'rgba(86,214,155,0.14)', stroke: HST9.good, tCol: '#56D69B', sCol: '#F8FAFC', tSize: 17.5, sSize: 13.5 });
  ep4Box(puzP, -316, 28, 632, 152, 'IN THE 1940s, FOUR PRESSURES CONVERGED AT ONCE:', 'WWII bankrupted Britain · Attlee’s Labour Party won (1945) ·\nQuit India erupted (1942) · Indian armed forces turned restless (1946)!', { fill: 'rgba(245,183,49,0.14)', stroke: HST9.gold, tCol: '#FFE45C', sCol: '#FFFFFF', tSize: 17.5, sSize: 14.5 });

  /* 2. WWII Outbreak & Quit India ('quitindia') */
  const qiP = ep4Panel(d.fg, 710, 440, 'WWII OUTBREAK (1939) & QUIT INDIA (8 AUG 1942)', HST9.bad);
  const q1 = ep4Box(qiP, -318, -134, 198, 152, 'SEPT 1939', 'Viceroy Linlithgow\ndeclared war WITHOUT\nconsulting Indians!\n(2.5M still fought)', { fill: 'rgba(245,183,49,0.14)', stroke: HST9.gold, tCol: '#FFE45C', sCol: '#F8FAFC', tSize: 16.5, sSize: 12.8 });
  const q2 = ep4Box(qiP, -99, -134, 198, 152, 'MAR 1942', 'Cripps Mission\nfailed to promise\nimmediate wartime\npower-sharing', { fill: 'rgba(56,189,248,0.14)', stroke: HST9.sky, tCol: '#38BDF8', sCol: '#F8FAFC', tSize: 16.5, sSize: 13 });
  const q3 = ep4Box(qiP, 120, -134, 198, 152, '8 AUG 1942', 'QUIT INDIA!\nGandhi’s “Do or Die”\n→ strikes, sabotage\n& ~100,000 jailed!', { fill: 'rgba(239,68,68,0.18)', stroke: HST9.bad, tCol: '#FCA5A5', sCol: '#FFFFFF', tSize: 16.5, sSize: 13 });
  ep4Box(qiP, -318, 42, 636, 140, 'QUIT INDIA PROVED BRITAIN HAD LOST INDIAN CONSENT', 'Congress ministries had resigned in 1939; by 1942 Britain held India\nonly through mass imprisonment and wartime emergency force!', { fill: 'rgba(239,68,68,0.12)', stroke: HST9.bad, tCol: '#FFE45C', sCol: '#F8FAFC', tSize: 17, sSize: 14.5 });

  /* 3. Unintended Political Consequence ('unintended') */
  const unP = ep4Panel(d.fg, 710, 440, 'UNINTENDED CONSEQUENCE OF QUIT INDIA (1942–45)', HST9.violet);
  ep4Box(unP, -318, -132, 296, 196, 'CONGRESS IN PRISON', 'Gandhi, Jawaharlal Nehru &\nCongress leaders jailed\nfrom 1942 until 1944–45!\n\nUnable to campaign freely', { fill: 'rgba(239,68,68,0.14)', stroke: HST9.bad, tCol: '#FCA5A5', sCol: '#F8FAFC', tSize: 17, sSize: 13.5 });
  const unArr = arrow(unP, -16, -34, 18, -34, { color: HST9.gold, width: 5, head: 12 });
  ep4Box(unP, 22, -132, 296, 196, 'MUSLIM LEAGUE GROWS!', 'Muhammad Ali Jinnah’s\nLeague backed the war effort,\norganised freely & surged\nbehind its 1940 LAHORE\nRESOLUTION for PAKISTAN!', { fill: 'rgba(245,183,49,0.16)', stroke: HST9.gold, tCol: '#FFE45C', sCol: '#FFFFFF', tSize: 17, sSize: 13.5 });
  ep4Box(unP, -318, 86, 636, 98, 'EXAM INSIGHT: 1942–45 RESHAPED THE 1947 NEGOTIATIONS!', 'When Congress left jail in 1945, Jinnah spoke from unprecedented strength.', { fill: 'rgba(167,139,250,0.16)', stroke: HST9.violet, tCol: '#C4B5FD', sCol: '#FFFFFF', tSize: 16.5, sSize: 14.5 });

  /* 4. SHOWPIECE 1: Three Leaders Beyond Gandhi ('leaders') */
  const ldrP = ep4Panel(d.fg, 710, 444, 'RIVAL VISIONS & LEADERS BEYOND GANDHI', HST9.sky);
  const cN = ep4Box(ldrP, -322, -136, 206, 256, 'JAWAHARLAL NEHRU', 'Secular socialist\nINC leader & close\nGandhi ally\n\nPurna Swaraj (1929)\nIndia’s 1st PM (1947)', { fill: 'rgba(56,189,248,0.14)', stroke: HST9.sky, tCol: '#38BDF8', sCol: '#F8FAFC', tSize: 15.5, sSize: 13 });
  const cJ = ep4Box(ldrP, -103, -136, 206, 256, 'M. A. JINNAH', 'Leader of All-India\nMuslim League\n\nFeared permanent\nminority status →\nPakistan (1940)', { fill: 'rgba(245,183,49,0.14)', stroke: HST9.gold, tCol: '#FFE45C', sCol: '#F8FAFC', tSize: 16.5, sSize: 13 });
  const cB = ep4Box(ldrP, 116, -136, 206, 256, 'SUBHAS C. BOSE', 'Rejected non-violence;\nformed Indian National\nArmy (INA) w/ Japan\n\n1945–46 Red Fort INA\ntrials sparked fury!', { fill: 'rgba(239,68,68,0.14)', stroke: HST9.bad, tCol: '#FCA5A5', sCol: '#F8FAFC', tSize: 15.5, sSize: 12.8 });
  ep4Box(ldrP, -322, 134, 644, 58, 'TOP HISTORIANS NEVER TELL A “GANDHI ALONE” STORY!', null, { fill: 'rgba(86,214,155,0.14)', stroke: HST9.good, tCol: '#56D69B', tSize: 16.5 });

  /* 5. WWII Bankruptcy & Clement Attlee (1945) ('attlee') */
  const attP = ep4Panel(d.fg, 710, 440, 'WWII BANKRUPTCY & ATTLEE’S LABOUR GOVT (1945)', HST9.good);
  E('rect', { x: -318, y: -132, width: 300, height: 222, rx: 14, fill: 'rgba(239,68,68,0.12)', stroke: HST9.bad, 'stroke-width': 2.5 }, attP);
  T(attP, -168, -98, 'BRITAIN NEAR BANKRUPTCY', { size: 17, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(attP, -168, -68, 'Owed India “sterling balances”:', { size: 14, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  const debtBar = meter(attP, { w: 240, h: 30, color: '#EF4444', track: '#0F172A' }); tr(debtBar, -288, -46);
  T(attP, -168, 22, '~£1.3 BILLION DEBT!', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(attP, -168, 56, 'Holding India with a vast army', { size: 14, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
  T(attP, -168, 78, 'was now totally unaffordable!', { size: 14, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });

  E('rect', { x: 18, y: -132, width: 300, height: 222, rx: 14, fill: 'rgba(86,214,155,0.12)', stroke: HST9.good, 'stroke-width': 2.5 }, attP);
  T(attP, 168, -98, 'JULY 1945 UK ELECTION', { size: 17.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  ep4Box(attP, 40, -76, 256, 68, 'CHURCHILL VOTED OUT', 'Clement Attlee’s Labour\ngovernment elected!', { stroke: HST9.good, tCol: '#FFE45C', sCol: '#FFFFFF', tSize: 16, sSize: 13.5 });
  ep4Box(attP, 40, 8, 256, 68, 'NEW PRIORITIES AT HOME', 'Rebuild Britain (the NHS)\n& end costly overseas empire', { stroke: HST9.sky, tCol: '#38BDF8', sCol: '#F8FAFC', tSize: 15, sSize: 13 });
  ep4Box(attP, -318, 108, 636, 78, 'BOTH MONEY AND POLITICAL WILL TO HOLD THE RAJ WERE GONE!', null, { fill: 'rgba(245,183,49,0.14)', stroke: HST9.gold, tCol: '#FFE45C', tSize: 16.5 });

  /* 6. February 1946 Royal Indian Navy Mutiny ('mutiny') */
  const mutP = ep4Panel(d.fg, 710, 440, 'FEBRUARY 1946: ROYAL INDIAN NAVY (RIN) MUTINY', HST9.bad);
  E('rect', { x: -318, y: -132, width: 300, height: 214, rx: 14, fill: '#0F2940', stroke: HST9.sky, 'stroke-width': 2.5 }, mutP);
  T(mutP, -168, -98, 'BOMBAY & KARACHI PORTS', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const ship = ep4Ship(mutP, 1.05); tr(ship, -168, -10);
  T(mutP, -168, 56, '20,000+ Indian sailors mutinied!', { size: 15, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });

  ep4Box(mutP, 18, -132, 300, 214, 'LOSS OF MILITARY LOYALTY', '• Over 20,000 RIN sailors\n  mutinied + strikes ashore\n• Combined with huge public\n  anger at Red Fort INA trials\n• Generals warned London:\n  Indian troops unreliable!', { fill: 'rgba(239,68,68,0.14)', stroke: HST9.bad, tCol: '#FCA5A5', sCol: '#FFFFFF', tSize: 16.5, sSize: 13.2 });
  ep4Box(mutP, -318, 102, 636, 84, 'WITHOUT THE BRITISH INDIAN ARMY, BRITAIN COULD NOT ENFORCE THE RAJ!', 'British commanders warned they could not crush a nationwide revolt.', { fill: 'rgba(245,183,49,0.14)', stroke: HST9.gold, tCol: '#FFE45C', sCol: '#F8FAFC', tSize: 15.5, sSize: 14 });

  /* 7. SHOWPIECE 2: S-W-A-M Four Converging Pressures ('swam') */
  const swP = ep4Panel(d.fg, 710, 444, 'S–W–A–M: FOUR PRESSURES ENDING THE RAJ (1946–47)', HST9.gold);
  const sw1 = ep4Box(swP, -326, -138, 152, 168, 'S · SATYAGRAHA', 'Gandhi & Nehru\nQuit India (1942)\n~100,000 jailed;\nconsent gone', { fill: 'rgba(56,189,248,0.14)', stroke: HST9.sky, tCol: '#38BDF8', sCol: '#F8FAFC', tSize: 14.5, sSize: 12.2 });
  const sw2 = ep4Box(swP, -160, -138, 152, 168, 'W · WWII DEBT', 'Britain near\nbankrupt:\n~£1.3bn owed\nto India', { fill: 'rgba(239,68,68,0.14)', stroke: HST9.bad, tCol: '#FCA5A5', sCol: '#F8FAFC', tSize: 14.5, sSize: 12.2 });
  const sw3 = ep4Box(swP, 6, -138, 152, 168, 'A · ATTLEE', 'July 1945\nLabour govt\nbacks NHS &\ndecolonisation', { fill: 'rgba(86,214,155,0.14)', stroke: HST9.good, tCol: '#56D69B', sCol: '#F8FAFC', tSize: 14.5, sSize: 12.2 });
  const sw4 = ep4Box(swP, 172, -138, 154, 168, 'M · MILITARY', '1945–46 INA\ntrials & Feb\n1946 RIN\nNavy Mutiny', { fill: 'rgba(245,183,49,0.14)', stroke: HST9.gold, tCol: '#FFE45C', sCol: '#F8FAFC', tSize: 14.5, sSize: 12.2 });
  const cv1 = arrow(swP, -250, 34, -90, 96, { color: HST9.sky, width: 4, head: 10 });
  const cv2 = arrow(swP, -84, 34, -30, 96, { color: HST9.bad, width: 4, head: 10 });
  const cv3 = arrow(swP, 82, 34, 30, 96, { color: HST9.good, width: 4, head: 10 });
  const cv4 = arrow(swP, 249, 34, 90, 96, { color: HST9.gold, width: 4, head: 10 });
  const swVer = ep4Box(swP, -310, 100, 620, 90, '1946–47 VERDICT: BRITAIN CANNOT AFFORD OR ENFORCE THE RAJ!', 'Decolonisation = Indian resistance colliding with post-war British weakness', { fill: 'rgba(167,139,250,0.18)', stroke: HST9.violet, tCol: '#FFE45C', sCol: '#FFFFFF', tSize: 16, sSize: 13.8 });

  /* 8. Worked Example: 2 Ways WWII Accelerated Exit ('ww2ex') */
  const exSteps = hst9Steps(d.fg, 'WORKED EXAMPLE: 2 WAYS WWII ACCELERATED EXIT', [
    ['1. FUNDS', 'Bankrupt Britain owed India **~£1.3bn**'],
    ['2. ATTLEE', '**July 1945** Labour govt backed the **NHS**'],
    ['3. LOYALTY', '**INA trials** + **Feb 1946 RIN Mutiny**'],
    ['RESULT', 'No funds or reliable troops → **1947 exit**!'],
  ], { w: 720, stroke: HST9.sky });

  /* 9. Meera Lock-in ('meerafix') */
  const fixC = hst9Card(d.fg,
    '**GOODBYE “GANDHI ALONE” POSTER — S–W–A–M LOCKED IN!**\n•  **Quit India (8 Aug 1942)** jailed Congress → **Muslim League** expanded\n•  Remember **Nehru**, **Jinnah**, **Subhas Chandra Bose**, and **Attlee (1945)**\n•  **S–W–A–M**: Satyagraha + WWII debt + Attlee + Military unrest!',
    { w: 706, size: 21.5, stroke: HST9.good, tab: 'S–W–A–M LOCKED', tabCol: '#15803D', boldFill: '#FFE45C' });

  /* Shots */
  d.shot(0, { set: 'room', cast: { mr_hall: { x: 195, y: 475, s: 0.94, mood: 'happy' } } })
    .shot(at('quitindia') - 0.05, { set: 'stage', cast: { ledger: { x: 195, y: 460, s: 0.95, mood: 'shock' } } })
    .shot(at('unintended') - 0.05, { set: 'stage', cast: { seal: { x: 195, y: 460, s: 0.95, mood: 'annoyed' } } })
    .shot(at('leaders') - 0.05, { set: 'stage', cast: { lens9: { x: 195, y: 460, s: 0.95, mood: 'happy' } } })
    .shot(at('attlee') - 0.05, { set: 'stage', cast: { ledger: { x: 195, y: 460, s: 0.95, mood: 'happy' } } })
    .shot(at('mutiny') - 0.05, { set: 'stage', cast: { seal: { x: 195, y: 460, s: 0.95, mood: 'shock' } } })
    .shot(at('swam') - 0.05, { set: 'room', cast: { mr_hall: { x: 195, y: 475, s: 0.94, mood: 'happy' } } })
    .shot(at('ww2ex') - 0.05, { set: 'stage', cast: { lens9: { x: 195, y: 460, s: 0.95, mood: 'happy' } } })
    .shot(at('meerafix') - 0.05, { set: 'room', cast: { meera: { x: 195, y: 475, s: 0.94, mood: 'happy' } } });

  d.pop(puzP, at('puzzle') + 0.05, end('puzzle') + 0.2, 775, 385);
  d.pop(qiP, at('quitindia') + 0.05, end('quitindia') + 0.2, 775, 385);
  d.pop(unP, at('unintended') + 0.05, end('unintended') + 0.2, 775, 385);
  d.pop(ldrP, at('leaders') + 0.05, end('leaders') + 0.2, 775, 385);
  d.pop(attP, at('attlee') + 0.05, end('attlee') + 0.2, 775, 385);
  d.pop(mutP, at('mutiny') + 0.05, end('mutiny') + 0.2, 775, 385);
  d.pop(swP, at('swam') + 0.05, end('swam') + 0.2, 775, 385);
  d.pop(exSteps, at('ww2ex') + 0.05, end('ww2ex') + 0.2, 775, 385);
  d.pop(fixC, at('meerafix') + 0.05, Infinity, 775, 380);

  return t => {
    d.upd(t);
    gapArr.set(P(t, mid('puzzle', 0.16), 0.45, easeOut));
    [q1, q2, q3].forEach((q, i) => op(q, P(t, mid('quitindia', 0.08 + i * 0.24), 0.24, pop)));
    unArr.set(P(t, mid('unintended', 0.35), 0.35, easeOut));
    [cN, cJ, cB].forEach((c, i) => op(c, P(t, mid('leaders', 0.12 + i * 0.24), 0.24, pop)));
    debtBar.set(P(t, mid('attlee', 0.14), 0.6, easeOut) * 0.92);
    ship.upd(S.reduce ? 0 : t);
    [sw1, sw2, sw3, sw4].forEach((b, i) => op(b, P(t, mid('swam', 0.06 + i * 0.10), 0.18, pop)));
    const cp = P(t, mid('swam', 0.44), 0.35, easeOut);
    cv1.set(cp); cv2.set(cp); cv3.set(cp); cv4.set(cp);
    op(swVer, P(t, mid('swam', 0.56), 0.24, pop));
    exSteps.step(P(t, mid('ww2ex', 0.06), 0.2, linear) + P(t, mid('ww2ex', 0.28), 0.2, linear) + P(t, mid('ww2ex', 0.52), 0.2, linear) + P(t, mid('ww2ex', 0.74), 0.2, linear));
  };
});
