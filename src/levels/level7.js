/**
 * Level 6 – "Mind's End" / "کۆتایی هۆش"
 *
 * The ultimate nightmare level — combines EVERY mechanic from all previous levels:
 *   • Ultra-narrow 1-tile-wide platforms moving at extreme speeds
 *   • Two opposing platforms moving toward each other (must hop between them)
 *   • Extreme-speed vertical bobbing platforms (3× speed of Level 5)
 *   • Dense falling spike corridors triggered by proximity
 *   • Low-ceiling gauntlets forcing frame-perfect crouching jumps
 *   • Troll gem trap (gem shoots UP and damages on touch)
 *   • Fake cloud platforms concealing spike pits
 *   • Invisible blocks needed to cross certain sections
 *   • Near-constant enemy harassment
 *
 * Structure (total width: 168 tiles, goal at col 162):
 *   0-12   : Immediate danger — spike + enemy combo before you get your bearings
 *   14-19  : PIT 1 — single-tile platform, vx=3.5 (ultra-fast horizontal)
 *   20-36  : Low-ceiling gauntlet with spikes + enemies
 *   38-45  : PIT 2 — single-tile platform, vx=4.2 (blistering fast) + hidden inv. block
 *   46-66  : Dense spike corridor + 3 falling spikes + low ceiling
 *   67-74  : PIT 3 — extreme vertical bob (vy=3.2) 
 *   75-95  : Troll section — fake floors, troll gem trap, invisible block maze
 *   96-104 : PIT 4 — TWO platforms moving in OPPOSITE directions + low ceiling
 *  105-127 : Enemy gauntlet with spike strips + 2 falling spikes in corridor
 *  128-135 : PIT 5 — horizontal fast + extreme vertical bob (dual platform)
 *  136-149 : Final enemies + staircase trap
 *  150-155 : PIT 6 — fake platforms everywhere, MUST find real hidden platform
 *  156-161 : Final sprint with 2 enemies
 *  162     : GOAL
 */
export default function buildLevel6(api) {
  api.setGoalCol(162);
  const T = api.TILE;

  // ── Build ground floor ────────────────────────────────────────────────
  const PITS = [[14, 19], [38, 45], [67, 74], [96, 104], [128, 135], [150, 155]];
  const inPit = c => PITS.some(p => c >= p[0] && c <= p[1]);
  for (let c = 0; c < api.LW; c++) {
    if (!inPit(c)) {
      api.setTile(c, 9, 'ground');
      api.setTile(c, 10, 'ground');
    }
  }

  // ── OPENING: immediate spike + enemy to wake you up ───────────────────
  api.addCoin(3, 7);
  api.addCoin(4, 7);
  api.addEnemy(7);
  api.addSpike(10);
  api.addSpike(11);
  api.addCoin(12, 5);

  // ── PIT 1 (cols 14-19): Ultra-fast single-tile horizontal platform ─────
  // Full-width spike bed in the pit
  api.spikes.push({ x: 14 * T + 9, y: 9 * T - 26, w: 6 * T - 18, h: 26 });
  // The ONLY real platform: 1 tile wide, speed 3.5 (faster than anything in Level 5)
  api.movingPlatforms.push({
    x: 14 * T, y: 7.2 * T, w: T, h: 20,
    vx: 3.5, vy: 0, dir: 1, vDir: 0,
    minX: 13.8 * T, maxX: 18.2 * T, minY: 7.2 * T, maxY: 7.2 * T
  });
  // Fake cloud at col 16 to confuse player (looks like it's there, it's not solid)
  api.fakeTiles.set('16,7', { type: 'platform', triggered: false });
  api.addCoin(16, 5); // bait above the fake

  // ── LOW CEILING GAUNTLET (cols 20-36) ────────────────────────────────
  // Solid ceiling at row 4 forces tight ducked-jumps
  api.rowRun('brick', 4, 20, 36);
  // Small platform fragments to stand on between spikes
  api.rowRun('brick', 8, 20, 22);
  api.rowRun('brick', 8, 27, 29);
  api.rowRun('brick', 8, 34, 36);
  // Spike strips in gaps
  api.addSpike(23); api.addSpike(24);
  api.addSpike(30); api.addSpike(31);
  // Enemies in confined space
  api.addEnemy(26); api.addEnemy(33);
  // Invisible block is the ONLY way to clear without jumping into ceiling+spike
  api.invisibleBlocks.set('32,5', { revealed: false });
  api.addCoin(21, 7); api.addCoin(28, 7); api.addCoin(35, 7);

  // ── PIT 2 (cols 38-45): Blistering-fast platform + hidden block ───────
  api.spikes.push({ x: 38 * T + 9, y: 9 * T - 26, w: 8 * T - 18, h: 26 });
  // Speed 4.2 — hardest horizontal platform in the game
  api.movingPlatforms.push({
    x: 38 * T, y: 6.8 * T, w: T, h: 20,
    vx: 4.2, vy: 0, dir: 1, vDir: 0,
    minX: 37.8 * T, maxX: 44.2 * T, minY: 6.8 * T, maxY: 6.8 * T
  });
  // Hidden block mid-pit — discovering it is key
  api.invisibleBlocks.set('42,6', { revealed: false });
  // Falling spike triggered the moment you enter the pit
  api.fallingSpikes.push({ x: 40 * T + 9, y: 1 * T, w: T - 18, h: 42, vy: 0, triggered: false });
  api.addCoin(40, 5); api.addCoin(43, 5);

  // ── DENSE SPIKE CORRIDOR (cols 46-66) ────────────────────────────────
  api.rowRun('brick', 4, 50, 65); // ceiling at row 4 again
  api.addSpike(47); api.addSpike(48);
  api.addSpike(52); api.addSpike(53);
  api.addSpike(57); api.addSpike(58);
  api.addSpike(62); api.addSpike(63);
  // Three falling spikes dropped by proximity — unavoidable without precise timing
  api.fallingSpikes.push({ x: 48 * T + 9, y: 1 * T, w: T - 18, h: 42, vy: 0, triggered: false });
  api.fallingSpikes.push({ x: 53 * T + 9, y: 1 * T, w: T - 18, h: 42, vy: 0, triggered: false });
  api.fallingSpikes.push({ x: 58 * T + 9, y: 1 * T, w: T - 18, h: 42, vy: 0, triggered: false });
  api.addEnemy(54); api.addEnemy(62);
  // Star at col 55 to dash through if you find it
  api.addItem(55, 6, 'star');
  api.addCoin(50, 7); api.addCoin(55, 7); api.addCoin(60, 7);

  // ── PIT 3 (cols 67-74): Extreme vertical bob ─────────────────────────
  api.spikes.push({ x: 67 * T + 9, y: 9 * T - 26, w: 8 * T - 18, h: 26 });
  // vy=3.2 — three times faster than Level 5's vertical platform
  api.movingPlatforms.push({
    x: 70 * T, y: 5 * T, w: T, h: 20,
    vx: 0, vy: 3.2, dir: 0, vDir: 1,
    minX: 70 * T, maxX: 70 * T, minY: 2.8 * T, maxY: 8.5 * T
  });
  api.addEnemy(75); // enemy right at the landing spot
  api.addItem(71, 2, 'gem'); // bait gem way up high (hard to reach, but good lore)

  // ── TROLL SECTION (cols 75-95) ───────────────────────────────────────
  // Spike pit under fake-looking platforms
  api.spikes.push({ x: 77 * T + 9, y: 9 * T - 26, w: 3 * T - 18, h: 26 });
  api.fakeTiles.set('78,7', { type: 'platform', triggered: false }); // looks solid
  api.fakeTiles.set('79,7', { type: 'platform', triggered: false }); // also fake
  // Real tiny ledge a row higher to escape
  api.rowRun('brick', 6, 83, 83);
  // TROLL GEM at col 80 — shoots UP when player approaches
  api.addItem(80, 5, 'gem');
  // Falling spike above the gem to punish collection attempt
  api.fallingSpikes.push({ x: 80 * T + 9, y: 1 * T, w: T - 18, h: 42, vy: 0, triggered: false });
  // Staircase of bricks — must navigate precisely
  for (let i = 0; i < 5; i++) api.colRun('brick', 86 + i, 8 - i, 8);
  // Invisible block needed to reach the staircase from the fake-floor zone
  api.invisibleBlocks.set('84,5', { revealed: false });
  api.addBlock(91, 4, 1);
  api.addEnemy(88);
  api.addCoin(87, 5); api.addCoin(93, 5);

  // ── PIT 4 (cols 96-104): TWO OPPOSING PLATFORMS ──────────────────────
  api.spikes.push({ x: 96 * T + 9, y: 9 * T - 26, w: 9 * T - 18, h: 26 });
  // Low ceiling to restrict jump height while navigating two platforms
  api.rowRun('brick', 4, 96, 104);
  // Platform A: moves LEFT→RIGHT
  api.movingPlatforms.push({
    x: 96 * T, y: 7.2 * T, w: T, h: 20,
    vx: 2.8, vy: 0, dir: 1, vDir: 0,
    minX: 95.8 * T, maxX: 99.8 * T, minY: 7.2 * T, maxY: 7.2 * T
  });
  // Platform B: moves RIGHT→LEFT — they converge and diverge rhythmically
  api.movingPlatforms.push({
    x: 102 * T, y: 7.2 * T, w: T, h: 20,
    vx: 2.8, vy: 0, dir: -1, vDir: 0,
    minX: 100.2 * T, maxX: 104 * T, minY: 7.2 * T, maxY: 7.2 * T
  });
  api.addCoin(98, 5); api.addCoin(102, 5);

  // ── ENEMY GAUNTLET (cols 105-127) ────────────────────────────────────
  api.rowRun('brick', 8, 112, 126); // elevated floor causes fall-through danger
  api.addSpike(108); api.addSpike(109);
  api.addSpike(114); api.addSpike(115);
  api.addSpike(120); api.addSpike(121);
  api.fallingSpikes.push({ x: 114 * T + 9, y: 1 * T, w: T - 18, h: 42, vy: 0, triggered: false });
  api.fallingSpikes.push({ x: 120 * T + 9, y: 1 * T, w: T - 18, h: 42, vy: 0, triggered: false });
  api.addEnemy(107); api.addEnemy(113); api.addEnemy(119); api.addEnemy(125);
  api.addItem(110, 7, 'star'); // hidden star — crucial for survival
  api.addCoin(110, 6); api.addCoin(116, 6); api.addCoin(122, 6);

  // ── PIT 5 (cols 128-135): Dual platform chaos ─────────────────────────
  api.spikes.push({ x: 128 * T + 9, y: 9 * T - 26, w: 8 * T - 18, h: 26 });
  // Platform C: horizontal fast
  api.movingPlatforms.push({
    x: 128 * T, y: 7.2 * T, w: T, h: 20,
    vx: 3.0, vy: 0, dir: 1, vDir: 0,
    minX: 127.8 * T, maxX: 131.5 * T, minY: 7.2 * T, maxY: 7.2 * T
  });
  // Platform D: extreme vertical (you must ride C then leap to D)
  api.movingPlatforms.push({
    x: 132.5 * T, y: 6 * T, w: T, h: 20,
    vx: 0, vy: 2.8, dir: 0, vDir: 1,
    minX: 132.5 * T, maxX: 132.5 * T, minY: 3.5 * T, maxY: 8.5 * T
  });
  api.addEnemy(136);
  api.addCoin(130, 5); api.addCoin(133, 3);

  // ── FINAL APPROACH (cols 136-149) ────────────────────────────────────
  // Brutal staircase of spikes and enemies
  api.addSpike(139); api.addSpike(140);
  api.addEnemy(143); api.addEnemy(146);
  api.addSpike(144); api.addSpike(145);
  api.addItem(141, 6, '1up'); // reward for making it this far

  // ── PIT 6 (cols 150-155): Final fake-floor trap ───────────────────────
  api.spikes.push({ x: 150 * T + 9, y: 9 * T - 26, w: 6 * T - 18, h: 26 });
  // ALL visible platforms are fake — player must find invisible one
  api.fakeTiles.set('151,7', { type: 'platform', triggered: false });
  api.fakeTiles.set('152,7', { type: 'platform', triggered: false });
  api.fakeTiles.set('153,7', { type: 'platform', triggered: false });
  api.fakeTiles.set('154,7', { type: 'platform', triggered: false });
  // Real invisible block — player discovers it by bumping from below
  api.invisibleBlocks.set('151,6', { revealed: false });
  api.invisibleBlocks.set('153,5', { revealed: false });
  api.addCoin(151, 5); api.addCoin(153, 4); // bait coins over the fakes

  // ── LAST STRETCH ─────────────────────────────────────────────────────
  api.addEnemy(157); api.addEnemy(159);
  api.addSpike(157);
  api.addCoin(158, 5); api.addCoin(160, 5);
}
