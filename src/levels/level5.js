export default function buildLevel5(api) {
  api.setGoalCol(160);

  // Base Ground - pits in hardcore stage
  const pits5 = [[22, 25], [44, 48], [72, 76], [98, 102], [125, 129]];
  const inPit5 = c => pits5.some(p => c >= p[0] && c <= p[1]);
  for (let c = 0; c < api.LW; c++) {
    if (!inPit5(c)) {
      api.setTile(c, 9, 'ground');
      api.setTile(c, 10, 'ground');
    }
  }

  // Grassy start decor & first guard
  api.addCoin(5, 5); api.addCoin(6, 5); api.addCoin(7, 5);
  api.addEnemy(14);

  // --- Section 1: Dynamic Horizontally Moving Platform over Pit 1 ---
  api.spikes.push({ x: 22 * api.TILE + 9, y: 9 * api.TILE - 26, w: 4 * api.TILE - 18, h: 26 });
  api.movingPlatforms.push({
    x: 22 * api.TILE, y: 7 * api.TILE, w: 2 * api.TILE, h: 20,
    vx: 1.8, vy: 0, dir: 1, vDir: 0,
    minX: 21.8 * api.TILE, maxX: 24.2 * api.TILE, minY: 7 * api.TILE, maxY: 7 * api.TILE
  });
  api.addCoin(23, 5); api.addCoin(24, 4);

  // --- Section 2: Precise low-ceiling jumping gap ---
  api.rowRun('brick', 4, 30, 36);
  api.rowRun('brick', 8, 30, 32);
  api.rowRun('brick', 8, 34, 36);
  api.spikes.push({ x: 33 * api.TILE + 9, y: 9 * api.TILE - 26, w: api.TILE - 18, h: 26 });
  api.addCoin(33, 7);

  // --- Section 3: High-Speed Moving Platform over Pit 2 ---
  api.spikes.push({ x: 44 * api.TILE + 9, y: 9 * api.TILE - 26, w: 5 * api.TILE - 18, h: 26 });
  api.movingPlatforms.push({
    x: 44 * api.TILE, y: 7 * api.TILE, w: 2 * api.TILE, h: 20,
    vx: 2.8, vy: 0, dir: 1, vDir: 0,
    minX: 43.8 * api.TILE, maxX: 47.2 * api.TILE, minY: 7 * api.TILE, maxY: 7 * api.TILE
  });
  api.addCoin(45, 5); api.addCoin(47, 5);
  api.addEnemy(51);

  // --- Section 4: Spike Grid Chasm ---
  api.rowRun('brick', 8, 60, 68);
  api.addSpike(61); api.addSpike(63); api.addSpike(65); api.addSpike(67);
  api.addCoin(62, 5); api.addCoin(64, 5); api.addCoin(66, 5);
  api.addItem(64, 4, 'gem');

  // --- Section 5: Dynamic Vertically Bobbing Platform over Pit 3 ---
  api.spikes.push({ x: 72 * api.TILE + 9, y: 9 * api.TILE - 26, w: 5 * api.TILE - 18, h: 26 });
  api.movingPlatforms.push({
    x: 73.5 * api.TILE, y: 7 * api.TILE, w: 2 * api.TILE, h: 20,
    vx: 0, vy: 1.5, dir: 0, vDir: 1,
    minX: 73.5 * api.TILE, maxX: 73.5 * api.TILE, minY: 5 * api.TILE, maxY: 8.5 * api.TILE
  });
  api.addItem(74, 3, 'star');

  // --- Section 6: Staircase chasm ---
  api.setTile(82, 8, 'brick');
  api.setTile(83, 7, 'brick');
  api.setTile(84, 6, 'brick');
  api.setTile(85, 5, 'brick');
  api.addEnemy(88); api.addEnemy(92);

  // --- Section 7: Horizontally Moving Platform with Low Ceiling (Pit 4) ---
  api.spikes.push({ x: 98 * api.TILE + 9, y: 9 * api.TILE - 26, w: 5 * api.TILE - 18, h: 26 });
  api.rowRun('brick', 4, 98, 102);
  api.movingPlatforms.push({
    x: 98 * api.TILE, y: 7 * api.TILE, w: 2 * api.TILE, h: 20,
    vx: 2.2, vy: 0, dir: 1, vDir: 0,
    minX: 97.8 * api.TILE, maxX: 101.2 * api.TILE, minY: 7 * api.TILE, maxY: 7 * api.TILE
  });
  api.addEnemy(104);

  // --- Section 8: Hard Star Gauntlet ---
  api.rowRun('brick', 8, 112, 134);
  for (let c = 114; c <= 124; c += 2) api.addSpike(c);
  api.addItem(110, 8, 'star');
  api.addEnemy(115); api.addEnemy(119); api.addEnemy(123);

  // --- Section 9: Vertically Bobbing Platform over Pit 5 ---
  api.movingPlatforms.push({
    x: 126.5 * api.TILE, y: 8 * api.TILE, w: 2 * api.TILE, h: 20,
    vx: 0, vy: 2.0, dir: 0, vDir: 1,
    minX: 126.5 * api.TILE, maxX: 126.5 * api.TILE, minY: 5.5 * api.TILE, maxY: 8.5 * api.TILE
  });

  // --- Citadel Gate guard ---
  for (let i = 0; i < 5; i++) api.colRun('brick', 148 + i, 8 - i, 8);
  api.addEnemy(142); api.addEnemy(144);
  api.addItem(152, 2, '1up');
}
