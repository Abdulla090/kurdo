// Level 9 — Hewraman Mist Village
export default function buildLevel9(api) {
  api.setGoalCol(160);
  const T = api.TILE;
  const pits = [[27, 30], [63, 66], [101, 104], [137, 140]];
  const inPit = c => pits.some(([a, b]) => c >= a && c <= b);

  for (let c = 0; c < api.LW; c++) {
    if (!inPit(c)) {
      api.setTile(c, 9, 'ground');
      api.setTile(c, 10, 'ground');
    }
  }

  // Lower village terraces.
  for (let i = 0; i < 5; i++) api.colRun('brick', 7 + i, 8 - i, 8);
  api.addCoin(8, 6); api.addCoin(10, 4); api.addCoin(12, 3);
  api.addBlock(15, 6, 2); api.addBlock(16, 6, 1);
  api.addEnemy(20); api.addEnemy(24);

  // Waterfall crossing.
  api.rowRun('platform', 7, 27, 28);
  api.rowRun('platform', 6, 30, 31);
  api.addCoin(27, 5); api.addCoin(29, 4); api.addCoin(31, 5);
  api.rowRun('brick', 8, 35, 42);
  api.addEnemy(38, 8); api.addBlock(41, 5, 3);
  api.addItem(44, 5, 'gem');

  // Rooftop route through stacked stone homes.
  api.rowRun('brick', 7, 48, 53);
  api.rowRun('brick', 6, 55, 59);
  api.addCoin(49, 5); api.addCoin(52, 5); api.addCoin(56, 4); api.addCoin(59, 4);
  api.addEnemy(51, 7); api.addEnemy(58, 6);

  api.movingPlatforms.push({
    x: 63 * T, y: 7 * T, w: 2 * T, h: 20,
    vx: 0, vy: 1.1, dir: 0, vDir: 1,
    minX: 63 * T, maxX: 63 * T, minY: 4.5 * T, maxY: 8 * T
  });
  api.addCoin(64, 4);

  // Walnut garden and stone golem court.
  api.addEnemy(70); api.addEnemy(76); api.addEnemy(82);
  api.addSpike(73); api.addSpike(74);
  api.addBlock(79, 6, 5);
  for (let i = 0; i < 5; i++) api.colRun('brick', 86 + i, 8 - i, 8);
  api.addCoin(87, 6); api.addCoin(89, 4); api.addCoin(91, 3);
  api.addItem(92, 2, '1up');

  // Mist bridge.
  api.rowRun('platform', 7, 101, 102);
  api.rowRun('platform', 6, 104, 105);
  api.addCoin(101, 5); api.addCoin(103, 4); api.addCoin(105, 5);
  api.addEnemy(110); api.addBlock(113, 6, 2);

  // Upper shrine terraces.
  api.rowRun('brick', 8, 118, 123);
  api.rowRun('brick', 7, 125, 130);
  api.addEnemy(121, 8); api.addEnemy(128, 7);
  api.addSpike(132); api.addSpike(133);
  api.addItem(129, 5, 'star');

  api.movingPlatforms.push({
    x: 137 * T, y: 7 * T, w: 2 * T, h: 20,
    vx: 1.6, vy: 0, dir: 1, vDir: 0,
    minX: 136.8 * T, maxX: 139.2 * T, minY: 7 * T, maxY: 7 * T
  });
  api.addCoin(138, 5);

  for (let i = 0; i < 6; i++) api.colRun('brick', 145 + i, 8 - i, 8);
  api.addCoin(146, 6); api.addCoin(148, 4); api.addCoin(150, 2);
  api.addEnemy(153); api.addEnemy(157);
}
