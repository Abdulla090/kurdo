// Level 10 — Newroz Fire Citadel
export default function buildLevel10(api) {
  api.setGoalCol(162);
  const T = api.TILE;
  const pits = [[18, 21], [48, 52], [82, 86], [118, 122], [148, 151]];
  const inPit = c => pits.some(([a, b]) => c >= a && c <= b);

  for (let c = 0; c < api.LW; c++) {
    if (!inPit(c)) {
      api.setTile(c, 9, 'ground');
      api.setTile(c, 10, 'ground');
    }
  }

  // Torch gate.
  api.addEnemy(8); api.addEnemy(13);
  api.addBlock(10, 6, 2); api.addBlock(11, 6, 2);
  api.addSpike(15); api.addSpike(16);
  api.addCoin(7, 5); api.addCoin(10, 4); api.addCoin(13, 5);

  api.rowRun('platform', 7, 18, 19);
  api.rowRun('platform', 6, 21, 22);
  api.addCoin(18, 5); api.addCoin(20, 4); api.addCoin(22, 5);

  // Banner halls and fire spirits.
  api.rowRun('brick', 8, 27, 34);
  api.addEnemy(29, 8); api.addEnemy(33, 8);
  api.addSpike(37); api.addSpike(38); api.addSpike(39);
  api.addItem(35, 5, 'star');
  for (let i = 0; i < 5; i++) api.colRun('brick', 42 + i, 8 - i, 8);
  api.addCoin(43, 6); api.addCoin(45, 4); api.addCoin(47, 3);

  // First fire chasm — crossing braziers.
  api.movingPlatforms.push({
    x: 48 * T, y: 7 * T, w: 2 * T, h: 20,
    vx: 2.2, vy: 0, dir: 1, vDir: 0,
    minX: 47.8 * T, maxX: 51.2 * T, minY: 7 * T, maxY: 7 * T
  });
  api.addCoin(49, 5); api.addCoin(51, 5);
  api.addEnemy(57); api.addEnemy(63); api.addEnemy(69);
  api.addBlock(61, 5, 4);
  api.addSpike(73); api.addSpike(74);
  api.addItem(70, 5, 'gem');

  // Citadel roofline.
  api.rowRun('brick', 7, 77, 81);
  api.rowRun('platform', 6, 83, 85);
  api.addCoin(78, 5); api.addCoin(80, 5); api.addCoin(84, 4);
  api.addEnemy(90); api.addEnemy(96);
  api.addSpike(93); api.addSpike(94);
  api.addBlock(99, 6, 2);

  // Procession stairs.
  for (let i = 0; i < 7; i++) api.colRun('brick', 104 + i, 8 - i, 8);
  api.addCoin(105, 6); api.addCoin(107, 4); api.addCoin(109, 2);
  api.addEnemy(112); api.addItem(110, 1, '1up');

  api.movingPlatforms.push({
    x: 118 * T, y: 7.5 * T, w: 2 * T, h: 20,
    vx: 0, vy: 1.7, dir: 0, vDir: 1,
    minX: 118 * T, maxX: 118 * T, minY: 3.8 * T, maxY: 8 * T
  });
  api.addCoin(119, 4); api.addCoin(121, 3);

  // Final flame court.
  api.rowRun('brick', 8, 126, 132);
  api.addEnemy(128, 8); api.addEnemy(132, 8); api.addEnemy(138);
  api.addSpike(135); api.addSpike(136); api.addSpike(142); api.addSpike(143);
  api.addBlock(140, 5, 5);
  api.addItem(144, 5, 'star');

  api.rowRun('platform', 7, 148, 149);
  api.rowRun('platform', 6, 151, 152);
  api.addCoin(148, 5); api.addCoin(150, 4); api.addCoin(152, 5);
  api.addEnemy(155); api.addEnemy(159);
}
