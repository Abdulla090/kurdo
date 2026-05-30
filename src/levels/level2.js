export default function buildLevel2(api) {
  api.setGoalCol(156);
  
  const pits2 = [[18, 20], [44, 47], [79, 81], [120, 123]];
  const inPit2 = c => pits2.some(p => c >= p[0] && c <= p[1]);
  
  for (let c = 0; c < api.LW; c++) {
    if (!inPit2(c)) {
      api.setTile(c, 9, 'ground');
      api.setTile(c, 10, 'ground');
    }
  }

  api.rowRun('brick', 8, 6, 9); api.addCoin(7, 6); api.addCoin(8, 5); api.addCoin(9, 6);
  api.addEnemy(12); api.addBlock(11, 6, 2);
  api.rowRun('platform', 7, 24, 27); api.addCoin(25, 6); api.addCoin(27, 6);
  api.addEnemy(29, 7); api.addSpike(31); api.addSpike(32);
  for (let i = 0; i < 4; i++) api.colRun('brick', 36 + i, 8 - i, 8);
  api.addCoin(40, 4); api.addItem(41, 3, 'gem'); api.addEnemy(48);
  api.rowRun('platform', 6, 52, 55); api.addCoin(53, 5); api.addCoin(55, 5);
  api.addBlock(58, 6, 1); api.addBlock(59, 6, 1); api.addItem(60, 4, 'star');
  api.addSpike(66); api.addSpike(67); api.addSpike(68);
  api.rowRun('platform', 7, 70, 71); api.addEnemy(73, 7); api.addCoin(71, 6);
  for (let i = 0; i < 5; i++) api.colRun('brick', 84 + i, 8 - i, 8);
  api.addCoin(88, 3); api.addCoin(89, 3); api.addEnemy(92);
  api.rowRun('platform', 6, 100, 103); api.addItem(102, 4, '1up');
  api.addSpike(108); api.addSpike(109); api.addEnemy(114, 7); api.addBlock(116, 6, 3);
  api.addCoin(116, 5); api.addCoin(117, 5); api.rowRun('platform', 7, 130, 132);
  api.addCoin(131, 6); api.addEnemy(136);
  for (let i = 0; i < 4; i++) api.colRun('brick', 148 + i, 8 - i, 8);
  api.addCoin(151, 3); api.addCoin(152, 3);
}
