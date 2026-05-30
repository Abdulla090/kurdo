export default function buildLevel1(api) {
  api.setGoalCol(160);
  
  const pits = [[26, 28], [60, 63], [96, 98], [128, 129]];
  const inPit = c => pits.some(p => c >= p[0] && c <= p[1]);
  
  for (let c = 0; c < api.LW; c++) {
    if (!inPit(c)) {
      api.setTile(c, 9, 'ground');
      api.setTile(c, 10, 'ground');
    }
  }

  api.addCoin(5, 5); api.addCoin(6, 5); api.addCoin(7, 5);
  api.addBlock(9, 6, 1); api.addCoin(9, 4);
  api.addEnemy(17);
  api.rowRun('brick', 8, 21, 23); api.addCoin(22, 6);
  api.addCoin(26, 5); api.addCoin(27, 4); api.addCoin(28, 5);
  api.rowRun('platform', 7, 32, 35); api.addCoin(33, 6); api.addCoin(34, 6);
  api.addEnemy(33, 7); api.addBlock(38, 6, 1); api.addBlock(39, 6, 1);
  api.addCoin(38, 5); api.addCoin(39, 5); api.addEnemy(42);
  for (let i = 0; i < 4; i++) api.colRun('brick', 47 + i, 8 - i, 8);
  api.addCoin(50, 4); api.addCoin(51, 4);
  api.rowRun('platform', 7, 61, 62); api.addCoin(61, 6); api.addCoin(62, 6);
  api.addEnemy(66); api.addEnemy(72); api.addBlock(70, 6, 1); api.addBlock(71, 6, 1);
  api.addSpike(75); api.addSpike(76); api.addCoin(75, 5); api.addCoin(76, 4); api.addCoin(77, 5);
  api.addBlock(84, 6, 5); api.addCoin(84, 4); api.addEnemy(86); api.addEnemy(90);
  api.rowRun('platform', 7, 88, 88); api.rowRun('platform', 6, 90, 90); api.rowRun('platform', 5, 92, 92);
  api.addCoin(88, 6); api.addCoin(90, 5); api.addCoin(92, 4);
  api.rowRun('platform', 7, 97, 97); api.addCoin(97, 6);
  api.rowRun('platform', 7, 106, 106); api.rowRun('platform', 6, 108, 108);
  api.addCoin(106, 6); api.addCoin(108, 5); api.addEnemy(104); api.addEnemy(110); api.addEnemy(118);
  api.addBlock(112, 6, 1); api.addBlock(113, 6, 1); api.addBlock(114, 6, 1);
  api.addCoin(112, 5); api.addCoin(113, 4); api.addCoin(114, 5); api.addSpike(120); api.addSpike(121);
  api.addCoin(120, 5); api.addCoin(121, 5); api.addCoin(128, 6); api.addCoin(129, 6);
  api.addEnemy(134); api.addEnemy(140); api.addBlock(136, 6, 1); api.addCoin(136, 5);
  for (let i = 0; i < 5; i++) api.colRun('brick', 148 + i, 8 - i, 8);
  api.addCoin(150, 3); api.addCoin(151, 3); api.addCoin(152, 3);
  api.addItem(22, 5, 'gem'); api.addItem(34, 5, 'star'); api.addItem(51, 3, 'gem');
  api.addItem(92, 3, '1up'); api.addItem(108, 4, 'gem'); api.addItem(136, 4, 'star');
  api.addItem(152, 2, '1up');
}
