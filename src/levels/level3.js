export default function buildLevel3(api) {
  api.setGoalCol(158);
  
  const pits3 = [[20, 23], [48, 52], [80, 84], [118, 122]];
  const inPit3 = c => pits3.some(p => c >= p[0] && c <= p[1]);
  
  for (let c = 0; c < api.LW; c++) {
    if (!inPit3(c)) {
      api.setTile(c, 9, 'ground');
      api.setTile(c, 10, 'ground');
    }
  }

  api.rowRun('brick', 8, 6, 9); api.addCoin(7, 6); api.addCoin(8, 5); api.addCoin(9, 6);
  api.addEnemy(12); api.addBlock(11, 6, 1); api.addItem(11, 5, 'gem');
  api.rowRun('platform', 7, 24, 27); api.addCoin(25, 6); api.addCoin(26, 5); api.addCoin(27, 6);
  api.addEnemy(28, 7); api.addSpike(30); api.addSpike(31);
  for (let i = 0; i < 5; i++) api.colRun('brick', 36 + i, 8 - i, 8);
  api.addCoin(40, 3); api.addItem(40, 2, 'star');
  api.rowRun('platform', 6, 54, 58); api.addCoin(55, 5); api.addCoin(57, 5); api.addEnemy(56, 5);
  api.addBlock(62, 6, 1); api.addBlock(63, 6, 1); api.addItem(62, 5, 'gem');
  api.addSpike(68); api.addSpike(69); api.addSpike(70);
  api.rowRun('platform', 7, 72, 74); api.addEnemy(73, 7); api.addCoin(73, 6);
  for (let i = 0; i < 5; i++) api.colRun('brick', 84 + i, 8 - i, 8);
  api.addCoin(88, 3); api.addCoin(89, 3); api.addEnemy(92);
  api.rowRun('platform', 6, 100, 103); api.addItem(102, 4, '1up');
  api.addSpike(108); api.addSpike(109); api.addEnemy(114, 7); api.addBlock(116, 6, 3);
  api.addCoin(116, 5); api.addCoin(117, 5);
  api.rowRun('platform', 7, 130, 132); api.addCoin(131, 6); api.addEnemy(136);
  for (let i = 0; i < 4; i++) api.colRun('brick', 148 + i, 8 - i, 8);
  api.addCoin(151, 3); api.addCoin(152, 3);
}
