/**
 * Level 6 — "Fortress Rush" / "ڕووداوی قەڵا"
 *
 * Difficulty: ★★★★☆  (harder than Level 5, easier than Level 7 / Mind's End)
 *
 * Design philosophy:
 *   • Moving platforms YES — slightly faster than Level 5, all still readable
 *   • No fake tiles, no invisible blocks, no opposing platforms
 *   • Two falling spikes (less pressure than Level 7's seven)
 *   • Five pits, each with one clear moving platform solution
 *   • Mix of 1-tile and 2-tile-wide platforms (Level 5 only had 2-tile)
 *   • One vertical platform (vy=2.0 — faster than L5's 1.5)
 *   • Enemies placed to challenge on landings
 *   • Dense spike corridors between pits force active jumping
 *
 * Layout (cols 0→164, goal col 162):
 *   0-12   Intro run — enemy + two spikes
 *   14-19  PIT 1 — 2-tile platform, vx=2.2 (gentle intro to moving platforms)
 *   20-33  Spike corridor + enemies
 *   35-42  PIT 2 — 1.5-tile platform, vx=2.8 + falling spike at entry
 *   43-62  Enemy rush + spike strips
 *   64-72  PIT 3 — 1-tile vertical platform, vy=2.0 (fast vertical)
 *   73-90  Spike gauntlet + two enemies + star power-up hidden
 *   92-100 PIT 4 — TWO platforms (1-tile H + 1-tile H, staggered timing)
 *  101-120 Long enemy corridor + spikes
 *  122-130 PIT 5 — 1-tile fast platform, vx=3.2 + falling spike mid-pit
 *  131-160 Final stretch — enemies + spikes + gem reward
 *  162     GOAL
 */
export default function buildLevel6(api) {
  api.setGoalCol(162);
  const T = api.TILE;

  // ── Ground floor (holes at each pit) ────────────────────────────────
  const PITS = [[14, 19], [35, 42], [64, 72], [92, 100], [122, 130]];
  const inPit = c => PITS.some(p => c >= p[0] && c <= p[1]);
  for (let c = 0; c < api.LW; c++) {
    if (!inPit(c)) {
      api.setTile(c, 9, 'ground');
      api.setTile(c, 10, 'ground');
    }
  }

  // ── INTRO (0–13): enemy + 2 spikes, wake-up zone ─────────────────────
  api.addCoin(3, 7);
  api.addCoin(4, 7);
  api.addEnemy(7);
  api.addSpike(10);
  api.addSpike(11);
  api.addBlock(12, 8, 2); // block with 2 coins to reward early exploration
  api.addCoin(13, 7);

  // ── PIT 1 (14–19): 2-tile platform, vx=2.2, gentle intro ─────────────
  api.spikes.push({ x: 14 * T + 9, y: 9 * T - 26, w: 6 * T - 18, h: 26 });
  api.movingPlatforms.push({
    x: 14 * T, y: 7.2 * T, w: 2 * T, h: 20,
    vx: 2.2, vy: 0, dir: 1, vDir: 0,
    minX: 13.8 * T, maxX: 17.8 * T, minY: 7.2 * T, maxY: 7.2 * T
  });
  api.addCoin(16, 5); api.addCoin(18, 5); // coins above pit reward riding the platform

  // ── SECTION (20–34): spike corridor + enemies ─────────────────────────
  api.addSpike(22); api.addSpike(23);
  api.addEnemy(25);
  api.addSpike(28); api.addSpike(29);
  api.addEnemy(32);
  api.addCoin(21, 7); api.addCoin(27, 7); api.addCoin(33, 7);

  // ── PIT 2 (35–42): 1.5-tile platform, vx=2.8 + falling spike ─────────
  api.spikes.push({ x: 35 * T + 9, y: 9 * T - 26, w: 8 * T - 18, h: 26 });
  // 1.5 tiles wide — narrower than PIT 1
  api.movingPlatforms.push({
    x: 35 * T, y: 7 * T, w: Math.round(1.5 * T), h: 20,
    vx: 2.8, vy: 0, dir: 1, vDir: 0,
    minX: 34.8 * T, maxX: 41.2 * T, minY: 7 * T, maxY: 7 * T
  });
  // Falling spike drops when you step into the pit zone
  api.fallingSpikes.push({ x: 37 * T + 9, y: 1 * T, w: T - 18, h: 42, vy: 0, triggered: false });
  api.addCoin(37, 5); api.addCoin(40, 5);

  // ── SECTION (43–63): enemy rush + spike strips ────────────────────────
  api.addSpike(45); api.addSpike(46);
  api.addEnemy(48);
  api.addSpike(51); api.addSpike(52);
  api.addItem(54, 6, 'star'); // star hidden mid-section — crucial for the enemy cluster ahead
  api.addEnemy(55); api.addEnemy(59);
  api.addSpike(57); api.addSpike(58);
  api.addEnemy(62);
  api.addCoin(47, 7); api.addCoin(53, 7); api.addCoin(60, 7);

  // ── PIT 3 (64–72): vertical platform, vy=2.0 ─────────────────────────
  api.spikes.push({ x: 64 * T + 9, y: 9 * T - 26, w: 9 * T - 18, h: 26 });
  // Single-tile vertical platform — must time jump for when it's near ground
  api.movingPlatforms.push({
    x: 68 * T, y: 5.5 * T, w: T, h: 20,
    vx: 0, vy: 2.0, dir: 0, vDir: 1,
    minX: 68 * T, maxX: 68 * T, minY: 3.5 * T, maxY: 8.5 * T
  });
  api.addCoin(68, 2); // coin at top marks where the platform reaches
  api.addEnemy(73); // enemy right at landing — must react quickly

  // ── SECTION (73–91): spike gauntlet + enemies ─────────────────────────
  api.addSpike(75); api.addSpike(76);
  api.addEnemy(78);
  api.addSpike(81); api.addSpike(82);
  api.fallingSpikes.push({ x: 83 * T + 9, y: 1 * T, w: T - 18, h: 42, vy: 0, triggered: false });
  api.addEnemy(85);
  api.addSpike(87); api.addSpike(88);
  api.addItem(90, 7, '1up'); // 1-UP reward for surviving this far
  api.addCoin(74, 7); api.addCoin(80, 7); api.addCoin(86, 7);

  // ── PIT 4 (92–100): TWO staggered platforms ─────────────────────────
  api.spikes.push({ x: 92 * T + 9, y: 9 * T - 26, w: 9 * T - 18, h: 26 });
  // Platform A — left half of pit, vx=2.6
  api.movingPlatforms.push({
    x: 92 * T, y: 7.2 * T, w: T, h: 20,
    vx: 2.6, vy: 0, dir: 1, vDir: 0,
    minX: 91.8 * T, maxX: 95.8 * T, minY: 7.2 * T, maxY: 7.2 * T
  });
  // Platform B — right half, offset phase (starts at opposite end)
  api.movingPlatforms.push({
    x: 97 * T, y: 7.2 * T, w: T, h: 20,
    vx: 2.6, vy: 0, dir: -1, vDir: 0,
    minX: 95.8 * T, maxX: 100 * T, minY: 7.2 * T, maxY: 7.2 * T
  });
  api.addCoin(94, 5); api.addCoin(98, 5);

  // ── SECTION (101–121): long corridor + enemies + spikes ───────────────
  api.addSpike(103); api.addSpike(104);
  api.addEnemy(106);
  api.addSpike(109); api.addSpike(110);
  api.addEnemy(113);
  api.addSpike(115); api.addSpike(116);
  api.addEnemy(120);
  api.addCoin(102, 7); api.addCoin(108, 7); api.addCoin(114, 7); api.addCoin(119, 7);

  // ── PIT 5 (122–130): single-tile, vx=3.2, fast + falling spike ────────
  api.spikes.push({ x: 122 * T + 9, y: 9 * T - 26, w: 9 * T - 18, h: 26 });
  // Fastest platform in this level — 3.2 (vs L7's 4.2 for the same pit type)
  api.movingPlatforms.push({
    x: 122 * T, y: 7 * T, w: T, h: 20,
    vx: 3.2, vy: 0, dir: 1, vDir: 0,
    minX: 121.8 * T, maxX: 129.2 * T, minY: 7 * T, maxY: 7 * T
  });
  // Falling spike mid-pit — must keep moving
  api.fallingSpikes.push({ x: 126 * T + 9, y: 1 * T, w: T - 18, h: 42, vy: 0, triggered: false });
  api.addCoin(124, 5); api.addCoin(127, 5);

  // ── FINAL STRETCH (131–161): enemies + spikes + gem reward ────────────
  api.addSpike(133); api.addSpike(134);
  api.addEnemy(136); api.addEnemy(141);
  api.addSpike(138); api.addSpike(139);
  api.addEnemy(146);
  api.addSpike(143); api.addSpike(144);
  api.addItem(148, 6, 'gem'); // gem reward — 500 points for survivors
  api.addEnemy(153); api.addEnemy(158);
  api.addSpike(150); api.addSpike(151);
  api.addCoin(132, 7); api.addCoin(137, 7); api.addCoin(142, 7);
  api.addCoin(147, 7); api.addCoin(155, 7); api.addCoin(159, 7);
}
