// Level 8 — Zagros Thunder Pass
export default function buildLevel8(api) {
  api.setGoalCol(160);
  const T = api.TILE;
  const pits = [[20, 23], [52, 55], [88, 92], [125, 128]];
  const inPit = c => pits.some(([a, b]) => c >= a && c <= b);

  for (let c = 0; c < api.LW; c++) {
    if (!inPit(c)) {
      api.setTile(c, 9, 'ground');
      api.setTile(c, 10, 'ground');
    }
  }

  // Storm approach — low ridges and the first armored rams.
  api.rowRun('brick', 8, 6, 10);
  api.addBlock(8, 6, 2);
  api.addEnemy(14); api.addEnemy(18);
  api.addCoin(7, 6); api.addCoin(9, 5); api.addCoin(11, 6);

  // Broken watchtower bridge.
  api.rowRun('platform', 7, 20, 21);
  api.rowRun('platform', 6, 23, 24);
  api.addCoin(20, 5); api.addCoin(22, 4); api.addCoin(24, 5);
  for (let i = 0; i < 5; i++) api.colRun('brick', 29 + i, 8 - i, 8);
  api.addEnemy(35); api.addSpike(39); api.addSpike(40);
  api.addBlock(43, 5, 3); api.addItem(44, 4, 'star');

  // Lightning gorge with a moving mountain slab.
  api.movingPlatforms.push({
    x: 52 * T, y: 7 * T, w: 2 * T, h: 20,
    vx: 2.1, vy: 0, dir: 1, vDir: 0,
    minX: 51.8 * T, maxX: 54.2 * T, minY: 7 * T, maxY: 7 * T
  });
  api.addCoin(52, 5); api.addCoin(54, 5);
  api.rowRun('brick', 7, 60, 66);
  api.addEnemy(62, 7); api.addEnemy(69);
  api.addSpike(73); api.addSpike(74); api.addSpike(75);
  api.addItem(71, 5, 'gem');

  // Wind stairs and leopard ledges.
  for (let i = 0; i < 6; i++) api.colRun('brick', 79 + i, 8 - i, 8);
  api.addCoin(80, 6); api.addCoin(82, 4); api.addCoin(84, 2);
  api.rowRun('platform', 6, 89, 91);
  api.addCoin(89, 4); api.addCoin(91, 4);
  api.addEnemy(96); api.addEnemy(102); api.addBlock(99, 6, 2);

  // Ruined high pass.
  api.rowRun('brick', 8, 106, 112);
  api.rowRun('brick', 7, 114, 118);
  api.addEnemy(109, 8); api.addEnemy(116, 7);
  api.addSpike(120); api.addSpike(121);
  api.addItem(117, 5, '1up');

  api.movingPlatforms.push({
    x: 125 * T, y: 6.5 * T, w: 2 * T, h: 20,
    vx: 0, vy: 1.35, dir: 0, vDir: 1,
    minX: 125 * T, maxX: 125 * T, minY: 4.5 * T, maxY: 8 * T
  });
  api.addCoin(126, 4);
  api.addEnemy(133); api.addEnemy(139);
  api.addBlock(136, 6, 4);
  api.addSpike(143); api.addSpike(144);

  // Summit sprint.
  api.rowRun('brick', 8, 148, 153);
  api.addCoin(149, 6); api.addCoin(151, 5); api.addCoin(153, 6);
  api.addEnemy(155); api.addItem(157, 5, 'gem');
}
