export default function buildLevel4(api) {
  api.setGoalCol(158);

  const pits4 = [[20, 23], [48, 52], [80, 84], [118, 122]];
  const inPit4 = c => pits4.some(p => c >= p[0] && c <= p[1]);
  for (let c = 0; c < api.LW; c++) {
    if (!inPit4(c)) {
      api.setTile(c, 9, 'ground');
      api.setTile(c, 10, 'ground');
    }
  }

  api.addCoin(5, 5); api.addCoin(6, 5); api.addCoin(7, 5);
  api.addBlock(9, 6, 1); api.addCoin(9, 4);
  api.addEnemy(12);

  // --- Pit 1 (Fake platform fall-through) ---
  api.spikes.push({ x: 20 * api.TILE + 9, y: 9 * api.TILE - 26, w: 4 * api.TILE - 18, h: 26 });
  api.fakeTiles.set('21,7', { type: 'platform', triggered: false });
  api.fakeTiles.set('22,7', { type: 'platform', triggered: false });
  api.invisibleBlocks.set('20,6', { revealed: false });
  api.addCoin(21, 5); api.addCoin(22, 5);
  api.addEnemy(25);

  // --- Pit 2 (Invisible blocks) ---
  api.spikes.push({ x: 48 * api.TILE + 9, y: 9 * api.TILE - 26, w: 5 * api.TILE - 18, h: 26 });
  api.invisibleBlocks.set('48,6', { revealed: false });
  api.invisibleBlocks.set('50,5', { revealed: false });
  api.rowRun('brick', 8, 44, 46);
  api.rowRun('brick', 8, 54, 56);
  api.addCoin(45, 6); api.addCoin(55, 6);

  // --- Gem Bait & Falling Spikes ---
  api.rowRun('brick', 8, 68, 76);
  api.addItem(72, 6, 'gem');
  api.fallingSpikes.push({ x: 72 * api.TILE + 9, y: 1 * api.TILE, w: api.TILE - 18, h: 42, vy: 0, triggered: false });

  // --- Pit 3 ---
  api.spikes.push({ x: 80 * api.TILE + 9, y: 9 * api.TILE - 26, w: 5 * api.TILE - 18, h: 26 });
  api.fakeTiles.set('81,7', { type: 'platform', triggered: false });
  api.rowRun('platform', 6, 83, 83);
  api.addCoin(83, 5);
  api.addEnemy(88);

  // --- Maze ---
  for (let i = 0; i < 4; i++) api.colRun('brick', 96 + i, 8 - i, 8);
  api.invisibleBlocks.set('100,3', { revealed: false });
  api.invisibleBlocks.set('101,3', { revealed: false });
  api.addBlock(100, 4, 1);
  api.addItem(100, 3, 'gem');

  // --- Spike Corridor ---
  api.rowRun('brick', 8, 108, 126);
  api.addSpike(112); api.addSpike(113); api.addSpike(114);
  api.addSpike(118); api.addSpike(119); api.addSpike(120);
  api.addItem(116, 6, 'star');
  api.addItem(122, 6, 'star');
  api.fallingSpikes.push({ x: 115 * api.TILE + 9, y: 1 * api.TILE, w: api.TILE - 18, h: 42, vy: 0, triggered: false });
  api.fallingSpikes.push({ x: 117 * api.TILE + 9, y: 1 * api.TILE, w: api.TILE - 18, h: 42, vy: 0, triggered: false });

  // --- Pit 4 & 3rd Gem Trap ---
  api.spikes.push({ x: 128 * api.TILE + 9, y: 9 * api.TILE - 26, w: 2 * api.TILE - 18, h: 26 });
  api.rowRun('platform', 7, 132, 134);
  api.addItem(133, 5, 'gem');
  api.addEnemy(138);

  // --- Flag Exit Troll ---
  for (let i = 0; i < 4; i++) api.colRun('brick', 148 + i, 8 - i, 8);
  api.spikes.push({ x: 159 * api.TILE + 9, y: 9 * api.TILE - 26, w: api.TILE - 18, h: 26 });
  api.invisibleBlocks.set('155,3', { revealed: false });
  api.invisibleBlocks.set('156,3', { revealed: false });
}
