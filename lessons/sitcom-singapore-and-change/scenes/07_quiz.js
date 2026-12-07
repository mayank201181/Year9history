/* Scene 7: Quick-fire quiz + callback stinger.
   5 rapid questions with 4.0 s countdown ring + Practise outro (hidden cleanly before stinger) +
   stinger: Meera unveils her completely rebuilt Room H4 Singapore 4-Lens Poster
   (1959 vs 1965 crisp, EDB + HDB/CPF + Four Taps, M-B-N-E with 1989 EIP, sharp "To what extent..." enquiry)
   and Ledger slams down an animated green ARCHIVE APPROVED! stamp. */
scene('quiz', S => {
  const { at, mid } = S;
  const stg = G(S.root);
  const panel = G(stg);
  E('rect', { x: -348, y: -194, width: 696, height: 388, rx: 24, fill: 'rgba(20,16,34,0.96)', stroke: HST9.gold, 'stroke-width': 4 }, panel);
  T(panel, 0, -146, 'ROOM H4 · REBUILT SINGAPORE 4-LENS POSTER!', { size: 22, weight: 800, anchor: 'middle', fill: HST9.gold, ls: 1 });

  const fixList = G(panel);
  const items = [
    ['✓  1959 vs 1965 Crisp', 'F–R–S–M–I · 1959 internal · 9 Aug 1965 sovereign'],
    ['✓  Economy & Geography', 'EDB, Jurong, MNCs, PSA, Changi, +25% & 4 Taps'],
    ['✓  Housing & M–B–N–E', 'HDB (1960), CPF (1968, ~80%) & EIP quotas (1989!)'],
    ['✓  4-Lens Enquiry', '“To what extent…” uniting H–P–G–E + trade-offs'],
  ];
  items.forEach(([k, v], i) => {
    const y = -112 + i * 52;
    E('rect', { x: -316, y, width: 632, height: 42, rx: 10, fill: 'rgba(86,214,155,0.14)', stroke: HST9.good, 'stroke-width': 2 }, fixList);
    T(fixList, -300, y + 27, k + ':', { size: 15, weight: 800, fill: '#56D69B' });
    T(fixList, -64, y + 27, v, { size: 14.2, weight: 700, fill: '#FFFFFF', font: FB });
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
