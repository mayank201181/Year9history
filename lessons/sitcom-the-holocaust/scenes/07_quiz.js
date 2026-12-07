/* Scene 7: Quick-fire quiz + dignified Room H4 callback stinger.
   5 rapid checks with 4.0 s countdown ring + Practise outro (hidden cleanly before stinger by hst9QuizScene) +
   stinger: Meera unveils her verified Room H4 documentary archive board (B-N-K-G-E-W, camp distinction,
   resistance & rescuers, L-N-G justice) with a soft remembrance candle and ARCHIVE VERIFIED stamp. */
scene('quiz', S => {
  const { at, mid } = S;
  const stg = G(S.root);
  const panel = G(stg);
  E('rect', { x: -348, y: -194, width: 696, height: 388, rx: 24, fill: 'rgba(18,16,30,0.96)', stroke: HST9.gold, 'stroke-width': 4 }, panel);
  T(panel, 0, -146, 'ROOM H4 · VERIFIED HOLOCAUST ARCHIVE BOARD', { size: 22, weight: 800, anchor: 'middle', fill: HST9.gold, ls: 1 });

  const candle = ep3Candle(panel, 0.56); tr(candle, -296, 132);

  const fixList = G(panel);
  const items = [
    ['✓  B–N–K–G–E–W', '1933 laws → 1935 Nuremberg → 1938 → 1942 Wannsee'],
    ['✓  Camp Systems', 'Concentration (1933, Dachau) vs Extermination (1941–45)'],
    ['✓  Resistance', 'Warsaw 1943, Oyneg Shabes milk cans & rescuers'],
    ['✓  L–N–G Justice', '27 Jan 1945 · Nuremberg · 1948 Genocide Convention'],
  ];
  items.forEach(([k, v], i) => {
    const y = -112 + i * 52;
    E('rect', { x: -316, y, width: 632, height: 42, rx: 10, fill: 'rgba(86,214,155,0.14)', stroke: HST9.good, 'stroke-width': 2 }, fixList);
    T(fixList, -300, y + 26, k + ':', { size: 14.5, weight: 800, fill: '#56D69B' });
    T(fixList, -124, y + 26, v, { size: 13.5, weight: 700, fill: '#FFFFFF', font: FB });
  });

  const stamp = hst9Stamp(panel, 'ARCHIVE VERIFIED', '#22C55E');
  tr(stamp, 26, 136, 0.46);

  const base = hst9QuizScene(S, {
    accent: HST9.gold,
    extra: t => {
      if (stg.parentNode.lastChild !== stg) stg.parentNode.appendChild(stg);
      const on = t >= at('sting1') - 0.05;
      op(stg, on ? 1 : 0);
      if (!on) return;
      hst9Pop(panel, t, at('sting1'), 760, 390);
      candle.upd(t);
      const stOn = t >= mid('sting2', 0.35);
      op(stamp, stOn ? 1 : 0);
      if (stOn) stamp.set(P(t, mid('sting2', 0.35), 0.35, linear));
    },
  });
  return base;
});
