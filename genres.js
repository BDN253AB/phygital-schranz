/* Drie kanten van dezelfde harde nacht: groove, bounce en schranz. Alles wordt hier uitgerekend, er zit geen bestaande muziek in. */
'use strict';
(() => {
  const { DIRS, DIR_ORDER, STYLE, SWEET, FILLS, C } = BOUWER.kit;
  DIR_ORDER.splice(0, 9, 'groove', 'bounce', 'schranz');
  for (const g of ['groove', 'bounce']) DIRS[g] = JSON.parse(JSON.stringify(DIRS.schranz));
  C.brand = [255, 106, 0]; C.zuur = [196, 255, 0]; C.bloed = [255, 0, 34]; C.staal = [190, 215, 235]; C.diep = [0, 190, 150]; C.violet = [140, 30, 255];
  const zet = (g, o, pat) => { Object.assign(DIRS[g], o); for (const k in pat) DIRS[g].pat[k] = [pat[k], pat[k], pat[k]]; };

  // groove: rollende trommels die om een droge stamp heen draaien, alles duwt naar voren
  zet('groove', { name: 'Groove', bpms: [135, 140, 145], bpm: 140, root: 33, prog: [0, 0, 0, 0], swing: .1, kick: { f0: 190, f1: 49, sw: .035, dec: .27, drive: .38 }, bass: 'roll', snare: 'clap', hatKind: 'shaker', hatF: 8200, hatG: 1.1, perc: 'c', pad: 'dark', stab: 'stab', lead: 'pluck', scale: [0, 3, 5, 7, 10], chord: [0, 3, 7, 10] }, {
    kick: 'x...x...x...x...', klap: '....x..o....x...', tik: 'x.Oxx.Oxx.Oxx.Ox', bas: '..xx.xx...xx.xxn', perc: 'h.ch..hcc.h.ch.t', akkoord: '...s......s.....' });
  DIRS.groove.mel = ['0..0..3...2.0...', '0..0..3...2.0...', '0..0..3...2.0...']; SWEET.groove = [0, 3, 7, 10]; FILLS.groove = ['tom', 'gap', 'tom', 'roll'];

  // bounce: de bas springt precies tussen de stampen op, met een vrolijk vals deuntje erover
  zet('bounce', { name: 'Bounce', bpms: [145, 150, 155], bpm: 150, root: 31, prog: [0, 0, -4, -2], swing: 0, kick: { f0: 230, f1: 50, sw: .032, dec: .24, drive: .5 }, bass: 'donk', snare: 'clap', hatKind: 'crack', hatF: 9200, hatG: .9, perc: 'w', pad: 'stab', stab: 'keys', lead: 'glide', scale: [0, 2, 3, 5, 7, 8, 10], chord: [0, 3, 7, 12] }, {
    kick: 'x...x...x...x...', klap: '....x.......x..o', tik: '..O...O...O..xO.', bas: '..x...X...x..xX.', perc: 'w..w..w...w.w...', akkoord: '..s...s...s...s.' });
  DIRS.bounce.mel = ['4.4.2.4.5.4.2.0.', '4.4.2.4.5.4.2.0.', '4.4.2.4.5.4.2.0.']; SWEET.bounce = [0, 3, 7, 12]; FILLS.bounce = ['roll', 'hatroll', 'chop', 'gap'];

  // schranz: geen genade. Vervormde stamp, metalen lus, een zaag die niet ophoudt
  zet('schranz', { bpms: [150, 155, 160], bpm: 155, prog: [0, 0, 1, 0], kick: { f0: 240, f1: 45, sw: .035, dec: .33, drive: 1.1 } }, {
    kick: 'x...x...x...x...', klap: '....x.......x...', tik: 'xxXxxxXxxxXxxxXx', bas: '.xxx.xxx.xxx.xxX', perc: 'm.mm.mm.m.mm.mmm', akkoord: '..s..s....s..s..' });
  DIRS.schranz.mel = ['0.0.1.0.0.3.0.1.', '0.0.1.0.0.3.0.1.', '0.0.1.0.0.3.0.1.'];

  // kleuren die met elkaar vechten: oranje op gifgroen-blauw, zuurgeel op paars, staal en bloed
  STYLE.groove = { spine: 'beads', rims: [C.brand, C.diep, C.lemon, C.brand], bolt: C.lemon, glow: C.diep, bg: [[0, 92, 78], [0, 32, 36], [0, 4, 8]], neb: [C.diep, C.brand, C.cobalt],
    col: { kick: C.brand, knal: C.lemon, bas: C.diep, tik: C.lemon, klap: C.hot, perc: C.brand, akkoord: C.mint, textuur: C.diep, spanning: C.brand, diepte: C.teal, melodie: C.milk, stem: C.brand } };
  STYLE.bounce = { spine: 'stuiter', rims: [C.zuur, C.cyan, C.zuur, C.pink], bolt: C.zuur, glow: C.violet, bg: [[104, 0, 168], [38, 0, 76], [6, 0, 16]], neb: [C.violet, C.pink, C.cyan],
    col: { kick: C.pink, knal: C.cyan, bas: C.zuur, tik: C.cyan, klap: C.zuur, perc: C.lemon, akkoord: C.cyan, textuur: C.zuur, spanning: C.pink, diepte: C.lilac, melodie: C.zuur, stem: C.hot } };
  STYLE.schranz = { spine: 'zigzag', rims: [C.bloed, C.staal, C.bloed, C.staal], bolt: C.staal, glow: C.bloed, bg: [[104, 0, 10], [34, 0, 6], [5, 0, 2]], neb: [C.bloed, C.staal, C.hot],
    col: { kick: C.staal, knal: C.lime, bas: C.bloed, tik: C.staal, klap: C.lime, perc: C.staal, akkoord: C.bloed, textuur: C.staal, spanning: C.lime, diepte: C.red, melodie: C.lime, stem: C.lime } };
})();
