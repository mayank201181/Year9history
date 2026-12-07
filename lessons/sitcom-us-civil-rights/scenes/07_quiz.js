/* Scene 7: Quick-fire quiz + callback stinger.
   5 rapid questions with 4.0 s countdown ring + Practise outro (hidden cleanly before stinger) +
   stinger: Meera unveils her rebuilt Room H4 Civil Rights Dossier (Brown 1954, 381-day Montgomery,
   M-E-T-F, 64=Door vs 65=Vote Alive, Malcolm X & 1968 balanced) and Ledger stamps it ARCHIVE APPROVED! */
scene('quiz', S => {
  const { at, mid } = S;
  const stg = G(S.root);
  const panel = G(stg);
  E('rect', { x: -348, y: -194, width: 696, height: 388, rx: 24, fill: 'rgba(20,16,34,0.96)', stroke: HST9.gold, 'stroke-width': 4 }, panel);
  T(panel, 0, -146, 'ROOM H4 · REBUILT CIVIL RIGHTS DOSSIER!', { size: 22.5, weight: 800, anchor: 'middle', fill: HST9.gold, ls: 1 });

  const fixList = G(panel);
  const items = [
    ['✓  Courts & Limits', 'Plessy 1896 → Brown 1954 (<2% by 64) → Little Rock 57'],
    ['✓  Direct Action', '381-day Montgomery · Parks, Colvin, Robinson, Baker, M-E-T-F'],
    ['✓  64 vs 65 Laws', '64 = Door (spaces/jobs) · 65 = Vote Alive (MS 6.7→59.8%)'],
    ['✓  Black Power & 68', 'Malcolm X (1964 Hajj), Panthers & Kerner de facto limits'],
  ];
  items.forEach(([k, v], i) => {
    const y = -112 + i * 52;
    E('rect', { x: -316, y, width: 632, height: 42, rx: 10, fill: 'rgba(86,214,155,0.14)', stroke: HST9.good, 'stroke-width': 2 }, fixList);
    T(fixList, -300, y + 27, k + ':', { size: 15, weight: 800, fill: '#56D69B' });
    T(fixList, -96, y + 27, v, { size: 13.5, weight: 700, fill: '#FFFFFF', font: FB });
  });

  const stamp = hst9Stamp(panel, 'ARCHIVE APPROVED!', '#22C55E');
  tr(stamp, 0, 136, 0.48);

  const base = hst9QuizScene(S, {
    accent: HST9.gold,
    extra: t => {
      if (stg.parentNode.lastChild !== stg) stg.parentNode.appendChild(stg);
      const on = t >= at('sting1') - 0.05;
      op(stg, on ? 1 : 0);
      if (!on) return;
      hst9Pop(panel, t, at('sting1'), 760, 390);
      const stOn = t >= mid('sting2', 0.35);
      op(stamp, stOn ? 1 : 0);
      if (stOn) stamp.set(P(t, mid('sting2', 0.35), 0.35, linear));
    },
  });
  return base;
});
