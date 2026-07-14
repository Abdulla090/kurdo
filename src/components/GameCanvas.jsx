import React, { useEffect, useRef } from 'react';
import { LEVELS } from '../levels';

const FRAMES = {
  "player_win": [2, 2, 75, 96],
  "player_jump": [79, 2, 65, 89],
  "player_idle0": [146, 2, 49, 88],
  "player_idle1": [197, 2, 51, 88],
  "player_idle2": [250, 2, 52, 88],
  "player_run0": [304, 2, 61, 84],
  "flag": [367, 2, 74, 83],
  "player_run2": [443, 2, 67, 80],
  "player_run3": [512, 2, 67, 80],
  "player_run4": [581, 2, 67, 80],
  "player_run5": [650, 2, 64, 80],
  "player_hurt": [716, 2, 79, 80],
  "coin": [797, 2, 79, 80],
  "player_run1": [878, 2, 69, 79],
  "player_fall": [949, 2, 63, 75],
  "gem": [2, 100, 43, 72],
  "apple": [47, 100, 68, 69],
  "tile_grass": [117, 100, 74, 67],
  "tile_dirt": [193, 100, 67, 67],
  "tile_stone": [262, 100, 74, 66],
  "snail_walk0": [338, 100, 86, 65],
  "tile_crate": [426, 100, 64, 64],
  "tile_cloudR": [492, 100, 72, 62],
  "tile_cloudL": [566, 100, 69, 61],
  "tile_cloudM": [637, 100, 72, 61],
  "amulet": [711, 100, 84, 60],
  "snail_walk2": [797, 100, 74, 55],
  "snail_walk1": [873, 100, 74, 54],
  "spark": [949, 100, 51, 52],
  "snail_squash": [2, 174, 58, 51],
  "deco_flower": [62, 174, 50, 50],
  "heart_full": [114, 174, 52, 48],
  "heart_empty": [168, 174, 52, 47],
  "tile_spike": [222, 174, 72, 45],
  "deco_pebbles": [296, 174, 53, 26],
  "deco_grass_tuft": [351, 174, 36, 20]
};

export default function GameCanvas({
  selectedCharacter,
  currentLevel,
  gameState,
  keys,
  shootTriggerRef,
  muted,
  onScoreChange,
  onCoinChange,
  onLivesChange,
  onHpChange,
  onTimerChange,
  onStateChange,
  t,
  lang
}) {
  const canvasRef = useRef(null);

  const propsRef = useRef({ selectedCharacter, currentLevel, gameState, muted, t, lang });
  useEffect(() => {
    propsRef.current = { selectedCharacter, currentLevel, gameState, muted, t, lang };
  }, [selectedCharacter, currentLevel, gameState, muted, t, lang]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const VIEW_W = 960, VIEW_H = 528;
    const activeCharacter = selectedCharacter;
    const activeThemeSrc = {
      7: '/kurdish-expansion/zagros-storm.webp',
      8: '/kurdish-expansion/hewraman-mist.webp',
      9: '/kurdish-expansion/newroz-citadel.webp'
    }[currentLevel];

    let assetsReady = false;
    let assetsLoadedCount = 0;
    const characterAssetCount = activeCharacter === 'kurdish'
      ? 1
      : activeCharacter === 'kazhal'
        ? 2
        : activeCharacter === 'kurdish-male'
          ? 21
          : 0;
    // Load only the selected hero and current level art. This avoids decoding
    // every large character/background sheet on mobile before play can start.
    const assetsTotal = 2 + characterAssetCount + (activeThemeSrc ? 1 : 0);

    const atlasImg = new Image();
    const backgroundImg = new Image();
    const kurdishWarriorSheet = new Image();
    const kazhalSheets = {
      walk: new Image(),
      run: new Image()
    };
    const kurdishAssetsImg = new Image();
    const salahadinImages = {
      idle: [],
      run: [],
      jump: [],
      fall: []
    };

    function _assetDone() {
      assetsLoadedCount++;
      if (assetsLoadedCount >= assetsTotal) {
        assetsReady = true;
      }
    }

    // Load static images from public folder
    atlasImg.onload = _assetDone;
    atlasImg.onerror = _assetDone;
    atlasImg.src = '/atlas.png';

    backgroundImg.onload = _assetDone;
    backgroundImg.onerror = _assetDone;
    backgroundImg.src = activeThemeSrc || '/background.jpg';

    if (activeCharacter === 'kurdish') {
      kurdishWarriorSheet.onload = _assetDone;
      kurdishWarriorSheet.onerror = _assetDone;
      kurdishWarriorSheet.src = '/kurdish-warrior/warrior-girl-spritesheet.png';
    }

    if (activeCharacter === 'kazhal') {
      kazhalSheets.walk.onload = _assetDone;
      kazhalSheets.walk.onerror = _assetDone;
      kazhalSheets.walk.src = '/kurdish-warrior/kazhal-walk-game.png';
      kazhalSheets.run.onload = _assetDone;
      kazhalSheets.run.onerror = _assetDone;
      kazhalSheets.run.src = '/kurdish-warrior/kazhal-run-game.png';
    }

    if (activeThemeSrc) {
      kurdishAssetsImg.onload = _assetDone;
      kurdishAssetsImg.onerror = _assetDone;
      kurdishAssetsImg.src = '/kurdish-expansion/kurdish-assets.png';
    }

    // Preload Salahadin frames using real paths from metadata.json
    // Idle: animating-2d623e10 (4 frames)
    for (let i = 0; activeCharacter === 'kurdish-male' && i <= 3; i++) {
      const img = new Image();
      img.onload = _assetDone;
      img.onerror = _assetDone;
      img.src = `/salahadin_mcp/Salahadin/animations/animating-2d623e10/east/frame_${String(i).padStart(3,'0')}.png`;
      salahadinImages.idle.push(img);
    }
    // Run: running-3e25fb94 (8 frames)
    for (let i = 0; activeCharacter === 'kurdish-male' && i <= 7; i++) {
      const img = new Image();
      img.onload = _assetDone;
      img.onerror = _assetDone;
      img.src = `/salahadin_mcp/Salahadin/animations/running-3e25fb94/east/frame_${String(i).padStart(3,'0')}.png`;
      salahadinImages.run.push(img);
    }
    // Jump/Fall: animating-c8d5ac0f (9 frames)
    for (let i = 0; activeCharacter === 'kurdish-male' && i <= 8; i++) {
      const img = new Image();
      img.onload = _assetDone;
      img.onerror = _assetDone;
      img.src = `/salahadin_mcp/Salahadin/animations/animating-c8d5ac0f/east/frame_${String(i).padStart(3,'0')}.png`;
      salahadinImages.jump.push(img);
    }
    // Use jump frame 4 as the fall pose
    salahadinImages.fall.push(salahadinImages.jump[4] || salahadinImages.jump[0]);

    // Helpers
    function blit(name, dx, dy, dw, dh) {
      const f = FRAMES[name]; if (!f) return;
      ctx.drawImage(atlasImg, f[0], f[1], f[2], f[3], Math.round(dx), Math.round(dy), dw, dh);
    }

    function blitAnchor(name, cx, by, scale, flip) {
      const f = FRAMES[name]; if (!f) return;
      const dw = f[2] * scale, dh = f[3] * scale;
      const dx = cx - dw / 2, dy = by - dh;
      ctx.save();
      ctx.translate(Math.round(dx), Math.round(dy));
      if (flip) { ctx.translate(dw, 0); ctx.scale(-1, 1); }
      ctx.drawImage(atlasImg, f[0], f[1], f[2], f[3], 0, 0, dw, dh);
      ctx.restore();
    }

    function drawKurdishDetails(dx, dy, dw, dh, flip) {
      ctx.save();
      ctx.translate(Math.round(dx), Math.round(dy));
      if (flip) { ctx.translate(dw, 0); ctx.scale(-1, 1); }
      ctx.imageSmoothingEnabled = false;
      const gold = '#ffd23f', white = '#fff4d6', red = '#ff5b78', green = '#67d96b', shadow = 'rgba(0,0,0,.25)';
      ctx.fillStyle = shadow;
      ctx.fillRect(dw * 0.2, dh * 0.15, dw * 0.6, dh * 0.08);
      ctx.fillStyle = white;
      ctx.beginPath();
      ctx.ellipse(dw * 0.5, dh * 0.11, dw * 0.22, dh * 0.05, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = gold;
      ctx.fillRect(dw * 0.48, dh * 0.05, dw * 0.04, dh * 0.06);
      ctx.fillStyle = red;
      ctx.fillRect(dw * 0.22, dh * 0.55, dw * 0.56, dh * 0.07);
      ctx.fillStyle = green;
      ctx.beginPath();
      ctx.moveTo(dw * 0.24, dh * 0.54);
      ctx.lineTo(dw * 0.86, dh * 0.41);
      ctx.lineTo(dw * 0.89, dh * 0.47);
      ctx.lineTo(dw * 0.28, dh * 0.60);
      ctx.closePath(); ctx.fill();
      ctx.fillStyle = gold;
      ctx.beginPath(); ctx.arc(dw * 0.55, dh * 0.45, Math.max(4, dh * 0.065), 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = 'rgba(255,210,63,.65)'; ctx.lineWidth = Math.max(1, dw * 0.018);
      for (let i = 0; i < 8; i++) {
        const a = i * Math.PI / 4;
        const x = dw * 0.55 + Math.cos(a) * dh * 0.095, y = dh * 0.45 + Math.sin(a) * dh * 0.095;
        ctx.beginPath(); ctx.moveTo(dw * 0.55, dh * 0.45); ctx.lineTo(x, y); ctx.stroke();
      }
      ctx.restore();
    }

    function drawKurdishMaleDetails(dx, dy, dw, dh, flip) {
      ctx.save();
      ctx.translate(Math.round(dx), Math.round(dy));
      if (flip) { ctx.translate(dw, 0); ctx.scale(-1, 1); }
      ctx.imageSmoothingEnabled = false;
      const gold = '#d8b04a', steel = '#8da3b8', red = '#b71c1c', green = '#1b5e20', shadow = 'rgba(38,24,32,.45)', white = '#ffffff', dark = '#1a120b';
      ctx.fillStyle = steel;
      ctx.fillRect(dw * 0.22, dh * 0.14, dw * 0.08, dh * 0.22);
      ctx.fillRect(dw * 0.70, dh * 0.14, dw * 0.08, dh * 0.22);
      ctx.fillStyle = steel;
      ctx.beginPath();
      ctx.moveTo(dw * 0.34, dh * 0.11);
      ctx.lineTo(dw * 0.50, dh * 0.01);
      ctx.lineTo(dw * 0.66, dh * 0.11);
      ctx.closePath(); ctx.fill();
      ctx.fillStyle = gold;
      ctx.fillRect(dw * 0.48, dh * 0.0, dw * 0.04, dh * 0.02);
      ctx.beginPath();
      ctx.moveTo(dw * 0.50, dh * 0.01);
      ctx.lineTo(dw * 0.50, dh * 0.11);
      ctx.strokeStyle = gold; ctx.lineWidth = Math.max(1, dw * 0.02); ctx.stroke();
      ctx.fillStyle = white;
      ctx.beginPath();
      ctx.ellipse(dw * 0.50, dh * 0.11, dw * 0.20, dh * 0.04, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = gold;
      ctx.fillRect(dw * 0.38, dh * 0.09, dw * 0.03, dh * 0.04);
      ctx.fillRect(dw * 0.48, dh * 0.09, dw * 0.04, dh * 0.04);
      ctx.fillRect(dw * 0.59, dh * 0.09, dw * 0.03, dh * 0.04);
      ctx.fillStyle = shadow;
      ctx.fillRect(dw * 0.27, dh * 0.16, dw * 0.46, Math.max(3, dh * 0.06));
      ctx.fillStyle = dark;
      ctx.beginPath();
      ctx.moveTo(dw * 0.29, dh * 0.16);
      ctx.quadraticCurveTo(dw * 0.26, dh * 0.30, dw * 0.35, dh * 0.37);
      ctx.lineTo(dw * 0.65, dh * 0.37);
      ctx.quadraticCurveTo(dw * 0.74, dh * 0.30, dw * 0.71, dh * 0.16);
      ctx.closePath(); ctx.fill();
      ctx.fillRect(dw * 0.35, dh * 0.35, dw * 0.30, Math.max(4, dh * 0.06));
      ctx.fillRect(dw * 0.34, dh * 0.22, dw * 0.32, Math.max(3, dh * 0.035));
      ctx.fillRect(dw * 0.40, dh * 0.28, dw * 0.20, Math.max(2, dh * 0.02));
      ctx.fillStyle = green;
      ctx.fillRect(dw * 0.16, dh * 0.38, dw * 0.68, Math.max(4, dh * 0.18));
      ctx.fillRect(dw * 0.22, dh * 0.56, dw * 0.56, Math.max(4, dh * 0.10));
      ctx.fillStyle = gold;
      ctx.fillRect(dw * 0.34, dh * 0.38, dw * 0.32, Math.max(5, dh * 0.16));
      ctx.strokeStyle = dark; ctx.lineWidth = 1;
      for (let r = 0; r < 3; r++) {
        for (let c = 0; c < 3; c++) {
          ctx.beginPath();
          ctx.arc(dw * 0.39 + c * dw * 0.075, dh * 0.42 + r * dh * 0.045, dw * 0.025, 0, Math.PI);
          ctx.stroke();
        }
      }
      ctx.fillStyle = red;
      ctx.fillRect(dw * 0.20, dh * 0.54, dw * 0.60, Math.max(4, dh * 0.08));
      ctx.fillStyle = gold;
      ctx.fillRect(dw * 0.26, dh * 0.55, dw * 0.04, dh * 0.06);
      ctx.fillRect(dw * 0.48, dh * 0.55, dw * 0.04, dh * 0.06);
      ctx.fillRect(dw * 0.70, dh * 0.55, dw * 0.04, dh * 0.06);
      ctx.fillStyle = green;
      ctx.fillRect(dw * 0.34, dh * 0.55, dw * 0.04, dh * 0.06);
      ctx.fillRect(dw * 0.60, dh * 0.55, dw * 0.04, dh * 0.06);
      ctx.strokeStyle = gold; ctx.lineWidth = Math.max(2, dw * 0.035);
      ctx.beginPath();
      ctx.moveTo(dw * 0.50, dh * 0.52);
      ctx.quadraticCurveTo(dw * 0.56, dh * 0.57, dw * 0.49, dh * 0.63);
      ctx.stroke();
      ctx.fillStyle = dark;
      ctx.fillRect(dw * 0.46, dh * 0.47, dw * 0.08, dh * 0.015);
      ctx.fillRect(dw * 0.48, dh * 0.485, dw * 0.04, dh * 0.035);
      ctx.strokeStyle = gold; ctx.lineWidth = Math.max(2, dw * 0.022);
      ctx.beginPath();
      ctx.moveTo(dw * 0.78, dh * 0.56);
      ctx.quadraticCurveTo(dw * 0.90, dh * 0.42, dw * 0.92, dh * 0.24);
      ctx.stroke();
      ctx.fillStyle = gold;
      ctx.fillRect(dw * 0.90, dh * 0.20, Math.max(2, dw * 0.04), Math.max(2, dh * 0.06));
      ctx.restore();
    }

    function drawSelectedPlayerFrame(name, dx, dy, dw, dh, flip) {
      ctx.save();
      ctx.translate(Math.round(dx), Math.round(dy));
      if (flip) { ctx.translate(dw, 0); ctx.scale(-1, 1); }
      const f = FRAMES[name];
      if (f) {
        ctx.drawImage(atlasImg, f[0], f[1], f[2], f[3], 0, 0, dw, dh);
      }
      ctx.restore();

      const char = propsRef.current.selectedCharacter;
      if (char === 'kurdish') {
        drawKurdishDetails(dx, dy, dw, dh, flip);
      } else if (char === 'kurdish-male') {
        drawKurdishMaleDetails(dx, dy, dw, dh, flip);
      }
    }

    function drawKurdishWarriorFrame(row, frame, cx, by, flip) {
      if (!kurdishWarriorSheet.complete || !kurdishWarriorSheet.naturalWidth) return false;

      const columns = 8;
      const rows = 3;
      const sw = kurdishWarriorSheet.naturalWidth / columns;
      const sh = kurdishWarriorSheet.naturalHeight / rows;
      const sx = frame * sw;
      const sy = row * sh;
      const dw = 104;
      const dh = 104;

      ctx.save();
      ctx.translate(Math.round(cx), Math.round(by));
      if (flip) ctx.scale(-1, 1);
      ctx.imageSmoothingEnabled = false;
      ctx.drawImage(kurdishWarriorSheet, sx, sy, sw, sh, -dw / 2, -dh, dw, dh);
      ctx.restore();
      return true;
    }

    function drawKazhalFrame(sheet, frame, cx, by, flip) {
      if (!sheet.complete || !sheet.naturalWidth) return false;

      const columns = 5;
      const cell = 128;
      const sx = (frame % columns) * cell;
      const sy = Math.floor(frame / columns) * cell;
      const drawWidth = 148;
      const drawHeight = 120;

      ctx.save();
      ctx.translate(Math.round(cx), Math.round(by));
      if (flip) ctx.scale(-1, 1);
      ctx.imageSmoothingEnabled = false;
      ctx.drawImage(
        sheet,
        sx,
        sy,
        cell,
        cell,
        -drawWidth / 2,
        -drawHeight,
        drawWidth,
        drawHeight
      );
      ctx.restore();
      return true;
    }

    const kurdishAssetContentCrops = {
      // The two block frames have generous transparent padding in the source
      // atlas. Crop to their painted borders so a 48px block fills its tile.
      4: { x: 57, y: 96, w: 142, h: 149 },
      5: { x: 54, y: 95, w: 148, h: 148 }
    };

    function drawKurdishAsset(frame, cx, by, width, height, flip = false, alpha = 1, cropContent = false) {
      if (!kurdishAssetsImg.complete || !kurdishAssetsImg.naturalWidth) return false;
      const cell = 256;
      const crop = cropContent ? kurdishAssetContentCrops[frame] : null;
      const sx = (frame % 4) * cell + (crop?.x || 0);
      const sy = Math.floor(frame / 4) * cell + (crop?.y || 0);
      const sw = crop?.w || cell;
      const sh = crop?.h || cell;
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.translate(Math.round(cx), Math.round(by));
      if (flip) ctx.scale(-1, 1);
      ctx.imageSmoothingEnabled = false;
      ctx.drawImage(kurdishAssetsImg, sx, sy, sw, sh, -width / 2, -height, width, height);
      ctx.restore();
      return true;
    }

    // Audio context setup
    let actx = null;
    const activeOscillators = new Set();
    let clearSoundPlayed = false;

    function stopAllTones() {
      for (const oscillator of activeOscillators) {
        try { oscillator.stop(); } catch (e) { }
        try { oscillator.disconnect(); } catch (e) { }
      }
      activeOscillators.clear();
    }

    function ensureAudio() {
      if (!actx) {
        try { actx = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { }
      }
      if (actx && actx.state === 'suspended') actx.resume();
    }

    function tone(freq, dur, type, vol, slideTo, delay) {
      if (propsRef.current.muted || !actx) return;
      const t0 = actx.currentTime + (delay || 0);
      const o = actx.createOscillator(), g = actx.createGain();
      o.type = type || 'square';
      o.frequency.setValueAtTime(freq, t0);
      if (slideTo) o.frequency.exponentialRampToValueAtTime(slideTo, t0 + dur);
      g.gain.setValueAtTime(0.0001, t0);
      g.gain.exponentialRampToValueAtTime(vol ?? 0.14, t0 + 0.012);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
      o.connect(g).connect(actx.destination);
      activeOscillators.add(o);
      o.onended = () => {
        activeOscillators.delete(o);
        try { o.disconnect(); } catch (e) { }
        try { g.disconnect(); } catch (e) { }
      };
      o.start(t0); o.stop(t0 + dur + 0.03);
    }

    function sfx(n) {
      if (propsRef.current.muted) return;
      ensureAudio();
      if (!actx) return;
      if (n === 'jump') tone(420, 0.16, 'square', 0.15, 840);
      else if (n === 'coin') { tone(988, 0.07, 'square', 0.13); tone(1319, 0.12, 'square', 0.13, null, 0.06); }
      else if (n === 'stomp') tone(300, 0.12, 'square', 0.16, 120);
      else if (n === 'bump') tone(170, 0.09, 'square', 0.11, 110);
      else if (n === 'hurt') tone(380, 0.32, 'sawtooth', 0.18, 90);
      else if (n === '1up') { [659, 784, 988, 1319].forEach((f, i) => tone(f, 0.12, 'square', 0.13, null, i * 0.09)); }
      else if (n === 'clear') {
        [523, 659, 784, 1047, 1319].forEach((f, i) =>
          tone(f, 0.09, 'triangle', 0.035, null, i * 0.08)
        );
      }
      else if (n === 'start') tone(523, 0.1, 'square', 0.13, 784);
      else if (n === 'gem') { tone(1175, 0.08, 'triangle', 0.13); tone(1568, 0.14, 'triangle', 0.13, null, 0.06); }
      else if (n === 'power') { [523, 659, 784, 1047, 1319].forEach((f, i) => tone(f, 0.10, 'square', 0.14, null, i * 0.06)); }
      else if (n === 'shoot') { tone(740, 0.08, 'square', 0.12, 1180); }
    }

    // Engine Constants
    const TILE = 48;
    const GRAVITY = 0.8, MAX_FALL = 17;
    const WALK_ACCEL = 0.7, RUN_ACCEL = 0.82; // Tuned down run acceleration for smoother feel
    const WALK_MAX = 4.6, RUN_MAX = 6.2;     // Tuned down run max speed for control
    const GROUND_DECEL = 0.6, AIR_DECEL = 0.18;
    const JUMP_VEL = -15.4, COYOTE = 7, JUMP_BUFFER = 8;
    const STOMP_BOUNCE = -11.5;
    const ENEMY_SPEED = 1.25;
    const PW = 34, PH = 42, EW = 38, EH = 34, COIN = 26;
    const ITEM = 30, STAR_TIME = 480;
    const PROJ = 18, PROJ_SPEED = 8.5, PROJ_LIFE = 70, PROJ_COOLDOWN = 16, PROJ_MAX = 3;
    const TIME_START = 250;
    const GROUND_ROW = 9;
    const LW = 168, LH = 11;
    const LEVEL_PX = LW * TILE;
    let GOAL_COL = 160;
    const SPAWN = { x: 2 * TILE, y: GROUND_ROW * TILE - PH };

    // Engine variables
    const tiles = new Map();
    const blockState = new Map();
    let coins = [];
    let coinInit = [];
    let items = [];
    let itemInit = [];
    let projs = [];
    let spikes = [];
    let enemySpawns = [];
    let enemies = [];
    let particles = [];
    let floats = [];

    // Kaizo/Troll level extra structures
    const fakeTiles = new Map();
    const invisibleBlocks = new Map();
    let fallingSpikes = [];
    let movingPlatforms = [];

    const key = (c, r) => c + ',' + r;
    function setTile(c, r, t) { tiles.set(key(c, r), { type: t }); }
    function getType(c, r) { const o = tiles.get(key(c, r)); return o ? o.type : null; }
    function isSolid(c, r) { return tiles.has(key(c, r)); }
    function rowRun(t, r, c0, c1) { for (let c = c0; c <= c1; c++) setTile(c, r, t); }
    function colRun(t, c, r0, r1) { for (let r = r0; r <= r1; r++) setTile(c, r, t); }
    function addCoin(c, r) { coinInit.push({ x: c * TILE + (TILE - COIN) / 2, y: r * TILE + (TILE - COIN) / 2 }); }
    function addItem(c, r, type) { itemInit.push({ x: c * TILE + (TILE - ITEM) / 2, y: r * TILE + (TILE - ITEM) / 2, type }); }
    function addBlock(c, r, n) { setTile(c, r, 'block'); blockState.set(key(c, r), { coins: n || 1, used: false, bump: 0, init: n || 1 }); }
    function addSpike(c) { spikes.push({ x: c * TILE + 9, y: (GROUND_ROW) * TILE - 26, w: TILE - 18, h: 26 }); }
    function addEnemy(c, r) { enemySpawns.push({ c, r: (r || GROUND_ROW) }); }

    const PITS = [[26, 28], [60, 63], [96, 98], [128, 129]];
    const inPit = c => PITS.some(p => c >= p[0] && c <= p[1]);

    function buildLevel() {
      tiles.clear(); blockState.clear(); fakeTiles.clear(); invisibleBlocks.clear(); fallingSpikes = []; movingPlatforms = []; coinInit = []; itemInit = []; spikes = []; enemySpawns = [];
      
      const level = propsRef.current.currentLevel;
      const generator = LEVELS[level];
      if (generator) {
        const api = {
          TILE, LW,
          setTile, rowRun, colRun,
          addCoin, addItem, addBlock, addSpike, addEnemy,
          tiles, blockState, fakeTiles, invisibleBlocks,
          fallingSpikes, movingPlatforms, coinInit, itemInit,
          spikes, enemySpawns,
          setGoalCol: (val) => { GOAL_COL = val; }
        };
        generator(api);
      }
    }

    // Engine entities setup
    function makeEnemy(s, index) {
      const level = propsRef.current.currentLevel;
      let variant = null;
      if (level === 7) variant = index % 2; // armored ram / snow leopard
      else if (level === 8) variant = 2;   // Hewraman stone golem
      else if (level === 9) variant = 3;   // Newroz fire spirit
      const themedSpeeds = [1.35, 1.7, 0.9, 1.45];
      const speed = variant == null ? ENEMY_SPEED : themedSpeeds[variant];
      return {
        x: s.c * TILE + (TILE - EW) / 2, y: s.r * TILE - EH, w: EW, h: EH,
        vx: -speed, vy: 0, dir: -1, onGround: false, dead: false,
        deadT: 0, anim: Math.random() * 6, variant, speed
      };
    }
    function resetEnemies() { enemies = enemySpawns.map(makeEnemy); }
    function resetCoins(full) {
      coins = coinInit.map((c, i) => ({
        x: c.x, y: c.y,
        collected: full ? false : (coins[i] ? coins[i].collected : false),
        phase: i * 0.7
      }));
    }
    function resetItems(full) {
      items = itemInit.map((it, i) => {
        // Level 4 troll gem: col 133 | Level 6 troll gem: col 80
        const isTrollGem =
          (propsRef.current.currentLevel === 3 && it.type === 'gem' && Math.floor(it.x / TILE) === 133) ||
          (propsRef.current.currentLevel === 6 && it.type === 'gem' && Math.floor(it.x / TILE) === 80);
        return {
          x: it.x, y: it.y, type: it.type,
          collected: full ? false : (items[i] ? items[i].collected : false),
          phase: i * 0.8,
          isTrollGem,
          triggered: false,
          vy: 0
        };
      });
    }
    function resetBlocks() {
      for (const [, bs] of blockState) { bs.coins = bs.init; bs.used = false; bs.bump = 0; }
    }

    const player = {
      x: SPAWN.x, y: SPAWN.y, w: PW, h: PH, vx: 0, vy: 0,
      onGround: false, facing: 1, coyote: 0, runPhase: 0,
      sx: 1, sy: 1, landSquash: 0, invul: 0, star: 0, maxHp: 3, hp: 3, hurtT: 0, shootCD: 0
    };

    function placePlayer() {
      player.x = SPAWN.x; player.y = SPAWN.y; player.vx = 0; player.vy = 0;
      player.onGround = false; player.facing = 1; player.coyote = 0;
      player.runPhase = 0; player.sx = 1; player.sy = 1; player.landSquash = 0; player.star = 0;
      player.hp = player.maxHp; player.hurtT = 0; player.shootCD = 0;
    }

    // Engine gameplay states
    let localState = 'title';
    let stateBeforePause = 'playing';
    let score = 0, coinCount = 0, lives = 3, timer = TIME_START, best = 0;
    let cameraX = 0, tick = 0, clearT = 0, jumpBuf = 0;

    function clampCam() {
      cameraX = Math.max(0, Math.min(player.x + PW / 2 - VIEW_W / 2, LEVEL_PX - VIEW_W));
    }

    function newGame() {
      stopAllTones();
      clearSoundPlayed = false;
      buildLevel(); resetEnemies(); resetCoins(true); resetItems(true); resetBlocks();
      placePlayer(); particles = []; floats = []; projs = [];
      score = 0; coinCount = 0; lives = 3; timer = TIME_START; player.invul = 40;
      clampCam(); localState = 'playing'; ensureAudio(); sfx('start');
      if (propsRef.current.currentLevel === 3) {
        addFloat(player.x, player.y - 40, propsRef.current.t.prepare_mind, "#ff5b78");
      } else if (propsRef.current.currentLevel === 4) {
        addFloat(player.x, player.y - 40, propsRef.current.t.pure_skill, "#ffd23f");
      } else if (propsRef.current.currentLevel === 5) {
        addFloat(player.x, player.y - 40, propsRef.current.t.tight_timing || "FORTRESS RUSH!", "#ff8c00");
      } else if (propsRef.current.currentLevel === 6) {
        addFloat(player.x, player.y - 40, propsRef.current.t.mind_lost || "MIND'S END!", "#ff3060");
      } else if (propsRef.current.currentLevel === 7) {
        addFloat(player.x, player.y - 40, propsRef.current.t.title_l8 || "ZAGROS STORM!", "#9fdcff");
      } else if (propsRef.current.currentLevel === 8) {
        addFloat(player.x, player.y - 40, propsRef.current.t.title_l9 || "HEWRAMAN MIST", "#d9f4dd");
      } else if (propsRef.current.currentLevel === 9) {
        addFloat(player.x, player.y - 40, propsRef.current.t.title_l10 || "NEWROZ FIRE!", "#ff9a3d");
      }
    }

    function respawn() {
      resetEnemies(); placePlayer(); particles = []; floats = []; projs = [];
      timer = TIME_START; player.invul = 120; clampCam(); localState = 'playing';
      // Reset Level 4 troll hazards on respawn to re-arm traps!
      if (propsRef.current.currentLevel === 3) {
        for (const ft of fakeTiles.values()) {
          ft.triggered = false;
        }
        fallingSpikes = [
          { x: 72 * TILE + 9, y: 1 * TILE, w: TILE - 18, h: 42, vy: 0, triggered: false },
          { x: 115 * TILE + 9, y: 1 * TILE, w: TILE - 18, h: 42, vy: 0, triggered: false },
          { x: 117 * TILE + 9, y: 1 * TILE, w: TILE - 18, h: 42, vy: 0, triggered: false }
        ];
        addFloat(player.x, player.y - 40, Math.random() > 0.5 ? propsRef.current.t.lol_try_again : propsRef.current.t.no_chance, "#ff5b78");
      } else if (propsRef.current.currentLevel === 4) {
        movingPlatforms = [
          { x: 22 * TILE, y: 7 * TILE, w: 2 * TILE, h: 20, vx: 1.8, vy: 0, dir: 1, vDir: 0, minX: 21.8 * TILE, maxX: 24.2 * TILE, minY: 7 * TILE, maxY: 7 * TILE },
          { x: 44 * TILE, y: 7 * TILE, w: 2 * TILE, h: 20, vx: 2.8, vy: 0, dir: 1, vDir: 0, minX: 43.8 * TILE, maxX: 47.2 * TILE, minY: 7 * TILE, maxY: 7 * TILE },
          { x: 73.5 * TILE, y: 7 * TILE, w: 2 * TILE, h: 20, vx: 0, vy: 1.5, dir: 0, vDir: 1, minX: 73.5 * TILE, maxX: 73.5 * TILE, minY: 5 * TILE, maxY: 8.5 * TILE },
          { x: 98 * TILE, y: 7 * TILE, w: 2 * TILE, h: 20, vx: 2.2, vy: 0, dir: 1, vDir: 0, minX: 97.8 * TILE, maxX: 101.2 * TILE, minY: 7 * TILE, maxY: 7 * TILE },
          { x: 126.5 * TILE, y: 8 * TILE, w: 2 * TILE, h: 20, vx: 0, vy: 2.0, dir: 0, vDir: 1, minX: 126.5 * TILE, maxX: 126.5 * TILE, minY: 5.5 * TILE, maxY: 8.5 * TILE }
        ];
        addFloat(player.x, player.y - 40, Math.random() > 0.5 ? propsRef.current.t.focus : propsRef.current.t.tight_timing, "#ffd23f");
      } else if (propsRef.current.currentLevel === 5) {
        // Fortress Rush: reset falling spikes and moving platforms on respawn
        fallingSpikes = [
          { x: 37 * TILE + 9, y: 1 * TILE, w: TILE - 18, h: 42, vy: 0, triggered: false },
          { x: 83 * TILE + 9, y: 1 * TILE, w: TILE - 18, h: 42, vy: 0, triggered: false },
          { x: 126 * TILE + 9, y: 1 * TILE, w: TILE - 18, h: 42, vy: 0, triggered: false }
        ];
        movingPlatforms = [
          { x: 14 * TILE, y: 7.2 * TILE, w: 2 * TILE, h: 20, vx: 2.2, vy: 0, dir: 1, vDir: 0, minX: 13.8 * TILE, maxX: 17.8 * TILE, minY: 7.2 * TILE, maxY: 7.2 * TILE },
          { x: 35 * TILE, y: 7 * TILE, w: Math.round(1.5 * TILE), h: 20, vx: 2.8, vy: 0, dir: 1, vDir: 0, minX: 34.8 * TILE, maxX: 41.2 * TILE, minY: 7 * TILE, maxY: 7 * TILE },
          { x: 68 * TILE, y: 5.5 * TILE, w: TILE, h: 20, vx: 0, vy: 2.0, dir: 0, vDir: 1, minX: 68 * TILE, maxX: 68 * TILE, minY: 3.5 * TILE, maxY: 8.5 * TILE },
          { x: 92 * TILE, y: 7.2 * TILE, w: TILE, h: 20, vx: 2.6, vy: 0, dir: 1, vDir: 0, minX: 91.8 * TILE, maxX: 95.8 * TILE, minY: 7.2 * TILE, maxY: 7.2 * TILE },
          { x: 97 * TILE, y: 7.2 * TILE, w: TILE, h: 20, vx: 2.6, vy: 0, dir: -1, vDir: 0, minX: 95.8 * TILE, maxX: 100 * TILE, minY: 7.2 * TILE, maxY: 7.2 * TILE },
          { x: 122 * TILE, y: 7 * TILE, w: TILE, h: 20, vx: 3.2, vy: 0, dir: 1, vDir: 0, minX: 121.8 * TILE, maxX: 129.2 * TILE, minY: 7 * TILE, maxY: 7 * TILE }
        ];
        addFloat(player.x, player.y - 40, Math.random() > 0.5 ? propsRef.current.t.focus : propsRef.current.t.try_harder || "KEEP GOING!", "#ff8c00");
      } else if (propsRef.current.currentLevel === 6) {
        // Reset Level 6 all hazards: fake tiles, invisible blocks, falling spikes, moving platforms, troll gem
        for (const ft of fakeTiles.values()) ft.triggered = false;
        for (const ib of invisibleBlocks.values()) ib.revealed = false;
        fallingSpikes = [
          { x: 40 * TILE + 9, y: 1 * TILE, w: TILE - 18, h: 42, vy: 0, triggered: false },
          { x: 48 * TILE + 9, y: 1 * TILE, w: TILE - 18, h: 42, vy: 0, triggered: false },
          { x: 53 * TILE + 9, y: 1 * TILE, w: TILE - 18, h: 42, vy: 0, triggered: false },
          { x: 58 * TILE + 9, y: 1 * TILE, w: TILE - 18, h: 42, vy: 0, triggered: false },
          { x: 80 * TILE + 9, y: 1 * TILE, w: TILE - 18, h: 42, vy: 0, triggered: false },
          { x: 114 * TILE + 9, y: 1 * TILE, w: TILE - 18, h: 42, vy: 0, triggered: false },
          { x: 120 * TILE + 9, y: 1 * TILE, w: TILE - 18, h: 42, vy: 0, triggered: false }
        ];
        movingPlatforms = [
          { x: 14 * TILE, y: 7.2 * TILE, w: TILE, h: 20, vx: 3.5, vy: 0, dir: 1, vDir: 0, minX: 13.8 * TILE, maxX: 18.2 * TILE, minY: 7.2 * TILE, maxY: 7.2 * TILE },
          { x: 38 * TILE, y: 6.8 * TILE, w: TILE, h: 20, vx: 4.2, vy: 0, dir: 1, vDir: 0, minX: 37.8 * TILE, maxX: 44.2 * TILE, minY: 6.8 * TILE, maxY: 6.8 * TILE },
          { x: 70 * TILE, y: 5 * TILE, w: TILE, h: 20, vx: 0, vy: 3.2, dir: 0, vDir: 1, minX: 70 * TILE, maxX: 70 * TILE, minY: 2.8 * TILE, maxY: 8.5 * TILE },
          { x: 96 * TILE, y: 7.2 * TILE, w: TILE, h: 20, vx: 2.8, vy: 0, dir: 1, vDir: 0, minX: 95.8 * TILE, maxX: 99.8 * TILE, minY: 7.2 * TILE, maxY: 7.2 * TILE },
          { x: 102 * TILE, y: 7.2 * TILE, w: TILE, h: 20, vx: 2.8, vy: 0, dir: -1, vDir: 0, minX: 100.2 * TILE, maxX: 104 * TILE, minY: 7.2 * TILE, maxY: 7.2 * TILE },
          { x: 128 * TILE, y: 7.2 * TILE, w: TILE, h: 20, vx: 3.0, vy: 0, dir: 1, vDir: 0, minX: 127.8 * TILE, maxX: 131.5 * TILE, minY: 7.2 * TILE, maxY: 7.2 * TILE },
          { x: 132.5 * TILE, y: 6 * TILE, w: TILE, h: 20, vx: 0, vy: 2.8, dir: 0, vDir: 1, minX: 132.5 * TILE, maxX: 132.5 * TILE, minY: 3.5 * TILE, maxY: 8.5 * TILE }
        ];
        resetItems(false);
        addFloat(player.x, player.y - 40, Math.random() > 0.5 ? propsRef.current.t.try_harder || "TRY HARDER!" : propsRef.current.t.no_chance, "#ff3060");
      }
    }

    function damage(srcX) {
      if (player.invul > 0 || player.star > 0 || localState !== 'playing') return;
      player.hp--; player.hurtT = 26; player.invul = 90; sfx('hurt');
      const dir = (player.x + PW / 2) < srcX ? -1 : 1;
      player.vx = dir * 5.5; player.vy = -7; player.onGround = false;
      for (let i = 0; i < 8; i++) particles.push(burst(player.x + PW / 2, player.y + PH / 2, '#ff7a8a'));
      addFloat(player.x, player.y - 10, '-1', '#ff8aa0');
      if (player.hp <= 0) loseLife();
    }

    function loseLife() {
      if (localState !== 'playing') return;
      lives--; sfx('hurt');
      for (let i = 0; i < 14; i++) particles.push(burst(player.x + PW / 2, player.y + PH / 2, '#fff4d6'));
      if (lives <= 0) {
        best = Math.max(best, score);
        onStateChange('over');
        localState = 'over';
      } else {
        respawn();
      }
    }

    // Particles
    function burst(x, y, color) {
      const a = Math.random() * Math.PI * 2, s = 2 + Math.random() * 4;
      return { x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s - 2, life: 1, color, g: 0.25, size: 3 + Math.random() * 3 };
    }
    function dust(x, y) {
      return { x, y, vx: (Math.random() - 0.5) * 2, vy: -Math.random() * 1.5, life: 0.6, color: '#ffffff', g: 0.06, size: 3 + Math.random() * 2 };
    }
    function coinPop(x, y) {
      return { x, y, vx: 0, vy: -5, life: 0.8, color: '#ffd23f', g: 0.32, size: 8, coin: true };
    }
    function addFloat(x, y, text, color) { floats.push({ x, y, text, color: color || '#fff4d6', life: 1 }); }

    // Projectiles & Shooting
    function shoot() {
      if (localState !== 'playing' || player.shootCD > 0 || projs.length >= PROJ_MAX) return;
      const dir = player.facing < 0 ? -1 : 1;
      projs.push({ x: player.x + PW / 2 + dir * 12, y: player.y + PH * 0.42, vx: dir * PROJ_SPEED, vy: 0, life: PROJ_LIFE, spin: 0 });
      player.shootCD = PROJ_COOLDOWN; sfx('shoot');
      for (let i = 0; i < 3; i++) particles.push({ x: player.x + PW / 2 + dir * 14, y: player.y + PH * 0.42, vx: dir * (1 + Math.random()), vy: (Math.random() - 0.5), life: 0.3, color: '#fff7c8', g: 0, size: 2 });
    }

    // Export shoot handler to parent Ref for mobile buttons
    shootTriggerRef.current = shoot;

    function solidsInRect(x, y, w, h) {
      const c0 = Math.floor(x / TILE), c1 = Math.floor((x + w - 1e-4) / TILE);
      const r0 = Math.floor(y / TILE), r1 = Math.floor((y + h - 1e-4) / TILE);
      const out = [];
      for (let r = r0; r <= r1; r++) for (let c = c0; c <= c1; c++) {
        if (isSolid(c, r)) out.push({ c, r, left: c * TILE, top: r * TILE });
      }
      return out;
    }
    function overlap(a, b) { return a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y; }

    function bumpBlock(c, r) {
      const bs = blockState.get(key(c, r)); if (!bs) return;
      bs.bump = 9;
      if (!bs.used && bs.coins > 0) {
        bs.coins--; coinCount++; score += 100;
        particles.push(coinPop(c * TILE + TILE / 2, r * TILE - 6));
        sfx('coin');
        if (bs.coins <= 0) bs.used = true;
        if (coinCount >= 100) { coinCount -= 100; lives++; sfx('1up'); addFloat(player.x, player.y - 10, '1UP', '#67d96b'); }
      } else {
        sfx('bump');
      }
    }

    function updatePlayer() {

      const isKazhal = propsRef.current.selectedCharacter === 'kazhal';
      const wantsRun = isKazhal ? !keys.run : keys.run;
      const maxS = wantsRun ? RUN_MAX : WALK_MAX;
      const acc = wantsRun ? RUN_ACCEL : WALK_ACCEL;
      let dir = (keys.right ? 1 : 0) - (keys.left ? 1 : 0);
      if (dir !== 0) {
        player.vx += dir * acc;
        if (player.vx > maxS) player.vx = maxS;
        if (player.vx < -maxS) player.vx = -maxS;
        player.facing = dir;
      } else {
        const d = player.onGround ? GROUND_DECEL : AIR_DECEL;
        if (player.vx > d) player.vx -= d; else if (player.vx < -d) player.vx += d; else player.vx = 0;
      }

      player.vy += GRAVITY; if (player.vy > MAX_FALL) player.vy = MAX_FALL;

      if (keys.jump) jumpBuf = JUMP_BUFFER;

      if (player.onGround) player.coyote = COYOTE; else if (player.coyote > 0) player.coyote--;
      if (jumpBuf > 0 && (player.onGround || player.coyote > 0)) {
        player.vy = JUMP_VEL; player.onGround = false; player.coyote = 0; jumpBuf = 0;
        sfx('jump');
        for (let i = 0; i < 5; i++) particles.push(dust(player.x + PW / 2, player.y + PH));
      }
      if (jumpBuf > 0) jumpBuf--;

      player.x += player.vx;
      let hit = solidsInRect(player.x, player.y, player.w, player.h);
      if (hit.length) {
        if (player.vx > 0) player.x = Math.min.apply(null, hit.map(o => o.left)) - player.w;
        else if (player.vx < 0) player.x = Math.max.apply(null, hit.map(o => o.left + TILE));
        player.vx = 0;
      }
      if (player.x < 0) player.x = 0;
      if (player.x > LEVEL_PX - player.w) player.x = LEVEL_PX - player.w;

      const wasAir = !player.onGround;
      player.y += player.vy;

      // --- Troll/Level 6 Invisible Blocks Head-Bump Check ---
      if (player.vy < 0 && (propsRef.current.currentLevel === 3 || propsRef.current.currentLevel === 6)) {
        const headRow = Math.floor(player.y / TILE);
        const colStart = Math.floor(player.x / TILE);
        const colEnd = Math.floor((player.x + PW - 0.01) / TILE);
        for (let c = colStart; c <= colEnd; c++) {
          const ibKey = key(c, headRow);
          if (invisibleBlocks.has(ibKey)) {
            const ib = invisibleBlocks.get(ibKey);
            if (!ib.revealed) {
              ib.revealed = true;
              setTile(c, headRow, 'brick'); // Turn into a solid brick
              sfx('bump');
              player.vy = 0;
              player.y = (headRow + 1) * TILE;
              addFloat(c * TILE, headRow * TILE - 16, Math.random() > 0.5 ? "GOTCHA!" : "NOPE!", "#ff5b78");
              for (let i = 0; i < 8; i++) particles.push(burst(c * TILE + TILE / 2, headRow * TILE + TILE / 2, '#fff4d6'));
              break;
            }
          }
        }
      }

      let v = solidsInRect(player.x, player.y, player.w, player.h);
      player.onGround = false;
      if (v.length) {
        if (player.vy > 0) {
          player.y = Math.min.apply(null, v.map(o => o.top)) - player.h;
          player.onGround = true;
          if (wasAir && player.vy > 6) {
            player.landSquash = 1;
            for (let i = 0; i < 4; i++) particles.push(dust(player.x + PW / 2, player.y + PH));
          }
        } else if (player.vy < 0) {
          player.y = Math.max.apply(null, v.map(o => o.top + TILE));
          for (const o of v) { if (getType(o.c, o.r) === 'block') bumpBlock(o.c, o.r); }
        }
        player.vy = 0;
      }

      // --- Moving Cloud Platforms Collision / Landing Lock ---
      if (player.vy >= 0 && movingPlatforms.length > 0) {
        for (const p of movingPlatforms) {
          const px = player.x + PW / 2;
          if (player.y + PH >= p.y - 12 && player.y + PH <= p.y + 12 && px >= p.x - 6 && px <= p.x + p.w + 6) {
            player.y = p.y - PH;
            player.vy = 0;
            player.onGround = true;
            if (wasAir && player.vy > 6) {
              player.landSquash = 1;
              for (let i = 0; i < 4; i++) particles.push(dust(player.x + PW / 2, player.y + PH));
            }
            break;
          }
        }
      }

      // --- Troll / Level 6 Fake Floor Fall-through Trigger ---
      if (propsRef.current.currentLevel === 3 || propsRef.current.currentLevel === 6) {
        const px = player.x + PW / 2;
        const py = player.y + PH / 2;
        const pc = Math.floor(px / TILE);
        const pr = Math.floor(py / TILE);
        const ftKey = key(pc, pr);
        if (fakeTiles.has(ftKey)) {
          const ft = fakeTiles.get(ftKey);
          if (!ft.triggered) {
            ft.triggered = true;
            sfx('bump');
            addFloat(pc * TILE, pr * TILE - 16, Math.random() > 0.5 ? "LOL!" : "FAKE PLATFORM!", "#ff5b78");
            for (let i = 0; i < 6; i++) particles.push(burst(pc * TILE + TILE / 2, pr * TILE + TILE / 2, '#ff5b78'));
          }
        }
      }

      if (player.onGround && Math.abs(player.vx) > 0.4) player.runPhase += Math.abs(player.vx) * 0.16;
      else player.runPhase += 0.05;
      if (player.landSquash > 0) player.landSquash -= 0.12;
      let tsx = 1, tsy = 1;
      if (!player.onGround) { if (player.vy < 0) { tsx = 0.86; tsy = 1.18; } else { tsx = 0.93; tsy = 1.09; } }
      else { const sq = Math.max(0, player.landSquash); tsy = 1 - sq * 0.22; tsx = 1 + sq * 0.22; }
      player.sx += (tsx - player.sx) * 0.3; player.sy += (tsy - player.sy) * 0.3;

      if (player.invul > 0) player.invul--;
      if (player.star > 0) player.star--;
      if (player.hurtT > 0) player.hurtT--;
      if (player.shootCD > 0) player.shootCD--;

      // Coins collect
      for (const c of coins) {
        if (c.collected) continue;
        if (overlap(player, { x: c.x, y: c.y, w: COIN, h: COIN })) {
          c.collected = true; coinCount++; score += 100; sfx('coin');
          addFloat(c.x, c.y - 6, '+100', '#ffd23f');
          particles.push(coinPop(c.x + COIN / 2, c.y));
          if (coinCount >= 100) { coinCount -= 100; lives++; sfx('1up'); addFloat(player.x, player.y - 10, '1UP', '#67d96b'); }
        }
      }

      // Items collect
      for (const it of items) {
        if (it.collected) continue;
        if (overlap(player, { x: it.x, y: it.y, w: ITEM, h: ITEM })) {
          if (it.isTrollGem && it.triggered) {
            damage(it.x + ITEM / 2);
            continue;
          }
          it.collected = true;
          if (it.type === 'gem') { score += 500; sfx('gem'); addFloat(it.x, it.y - 6, '+500', '#7fdcff'); for (let i = 0; i < 12; i++) particles.push(burst(it.x + ITEM / 2, it.y + ITEM / 2, '#7fdcff')); }
          else if (it.type === '1up') { lives++; sfx('1up'); addFloat(it.x, it.y - 6, '1UP', '#67d96b'); for (let i = 0; i < 10; i++) particles.push(burst(it.x + ITEM / 2, it.y + ITEM / 2, '#67d96b')); }
          else if (it.type === 'star') { player.star = STAR_TIME; sfx('power'); addFloat(it.x, it.y - 10, 'STAR!', '#ffe06a'); for (let i = 0; i < 16; i++) particles.push(burst(it.x + ITEM / 2, it.y + ITEM / 2, '#ffe06a')); }
        }
      }

      // Spikes collision
      for (const s of spikes) { if (overlap(player, s)) { damage(s.x + s.w / 2); break; } }

      // Enemies collision
      for (const e of enemies) {
        if (e.dead) continue;
        if (overlap(player, e)) {
          if (player.star > 0) {
            e.dead = true; e.deadT = 1; if (player.vy > -6) player.vy = -8; score += 200; sfx('stomp');
            addFloat(e.x, e.y - 4, '+200', '#ffe06a');
            for (let i = 0; i < 12; i++) particles.push(burst(e.x + e.w / 2, e.y + e.h / 2, '#ffd23f'));
            continue;
          }
          const stomp = player.vy >= 0 && (player.y + player.h) - e.y < 20;
          if (stomp) {
            e.dead = true; e.deadT = 1; player.vy = STOMP_BOUNCE; score += 100; sfx('stomp');
            addFloat(e.x, e.y - 4, '+100', '#fff4d6');
            for (let i = 0; i < 10; i++) particles.push(burst(e.x + e.w / 2, e.y + e.h / 2, '#8a6fd6'));
          } else {
            damage(e.x + e.w / 2);
          }
        }
      }

      if (player.y > VIEW_H + 120) { loseLife(); return; }

      // Flag Goal trigger
      const poleX = GOAL_COL * TILE + 18;
      if (player.x + PW / 2 >= poleX) {
        localState = 'clearing'; clearT = 0; player.vx = 0; keys.left = keys.right = false;
        if (!clearSoundPlayed) {
          clearSoundPlayed = true;
          sfx('clear');
        }
      }

      clampCam();
    }

    function updateEnemy(e) {
      if (e.dead) { e.deadT -= 0.05; return; }
      e.anim += 0.15;
      e.vy += GRAVITY; if (e.vy > MAX_FALL) e.vy = MAX_FALL;
      e.vx = e.dir * (e.speed || ENEMY_SPEED);
      e.x += e.vx;
      let hit = solidsInRect(e.x, e.y, e.w, e.h);
      if (hit.length) {
        if (e.vx > 0) e.x = Math.min.apply(null, hit.map(o => o.left)) - e.w;
        else if (e.vx < 0) e.x = Math.max.apply(null, hit.map(o => o.left + TILE));
        e.dir *= -1;
      }
      if (e.x < 0) { e.x = 0; e.dir = 1; }
      if (e.x > LEVEL_PX - e.w) { e.x = LEVEL_PX - e.w; e.dir = -1; }
      e.y += e.vy; e.onGround = false;
      let v = solidsInRect(e.x, e.y, e.w, e.h);
      if (v.length) {
        if (e.vy > 0) { e.y = Math.min.apply(null, v.map(o => o.top)) - e.h; e.onGround = true; }
        else if (e.vy < 0) { e.y = Math.max.apply(null, v.map(o => o.top + TILE)); }
        e.vy = 0;
      }
      if (e.onGround) {
        const aheadC = Math.floor((e.dir > 0 ? e.x + e.w + 2 : e.x - 2) / TILE);
        const belowR = Math.floor((e.y + e.h + 2) / TILE);
        if (!isSolid(aheadC, belowR)) e.dir *= -1;
      }
      if (e.y > VIEW_H + 200) e.dead = true;
    }

    function updateParticles() {
      for (const p of particles) { p.vy += p.g; p.x += p.vx; p.y += p.vy; p.life -= 0.03; }
      particles = particles.filter(p => p.life > 0);
      for (const f of floats) { f.y -= 1.1; f.life -= 0.022; }
      floats = floats.filter(f => f.life > 0);
      for (const bs of blockState.values()) { if (bs.bump > 0) bs.bump -= 1; }
      for (const c of coins) { c.phase += 0.12; }
      for (const it of items) { it.phase += 0.08; }
    }

    function updateClearing() {
      clearT++;
      const poleX = GOAL_COL * TILE + 18;
      player.x = poleX - PW / 2;
      const groundY = GROUND_ROW * TILE - PH;
      if (player.y < groundY) { player.y = Math.min(groundY, player.y + 6); }
      else if (clearT > 34) {
        const bonus = Math.ceil(timer) * 10;
        best = Math.max(best, score + bonus);
        stopAllTones();
        onStateChange('win');
        localState = 'win';
      }
      clampCam();
    }

    function updateProjs() {
      for (const p of projs) {
        p.life--; p.spin += 0.5; p.x += p.vx;
        if (p.life % 2 === 0) particles.push({ x: p.x, y: p.y, vx: 0, vy: 0, life: 0.25, color: '#fff7c8', g: 0, size: 2 });
        if (solidsInRect(p.x - PROJ / 2, p.y - PROJ / 2, PROJ, PROJ).length) { p.life = 0; for (let i = 0; i < 6; i++) particles.push(burst(p.x, p.y, '#ffe06a')); continue; }
        for (const e of enemies) {
          if (e.dead) continue;
          if (overlap({ x: p.x - PROJ / 2, y: p.y - PROJ / 2, w: PROJ, h: PROJ }, e)) {
            e.dead = true; e.deadT = 1; score += 100; sfx('stomp');
            addFloat(e.x, e.y - 4, '+100', '#ffe06a');
            for (let i = 0; i < 10; i++) particles.push(burst(e.x + e.w / 2, e.y + e.h / 2, '#ffd23f'));
            p.life = 0; break;
          }
        }
        if (p.x < -60 || p.x > LEVEL_PX + 60) p.life = 0;
      }
      projs = projs.filter(p => p.life > 0);
    }

    function updateFallingSpikes() {
      for (const s of fallingSpikes) {
        if (!s.triggered) {
          const px = player.x + PW / 2;
          const py = player.y + PH / 2;
          if (Math.abs(px - (s.x + s.w / 2)) < 96 && py > s.y) {
            s.triggered = true;
            sfx('bump');
            addFloat(s.x - 12, s.y + 48, "LOOK UP!", "#ff5b78");
          }
        } else {
          s.vy += 0.65;
          if (s.vy > 14) s.vy = 14;
          s.y += s.vy;
          
          const c = Math.floor((s.x + s.w / 2) / TILE);
          const r = Math.floor((s.y + s.h) / TILE);
          if (r >= 9 || isSolid(c, r)) {
            for (let i = 0; i < 4; i++) {
              particles.push(dust(s.x + s.w / 2, s.y + s.h));
            }
            s.vy = 0;
            const groundY = Math.min(9, r) * TILE;
            s.y = groundY - s.h;
          }
          
          if (overlap(player, { x: s.x, y: s.y, w: s.w, h: s.h })) {
            damage(s.x + s.w / 2);
          }
        }
      }
    }

    function updateMovingPlatforms() {
      for (const p of movingPlatforms) {
        // Horizontally moving platforms
        p.x += p.vx * p.dir;
        if (p.x > p.maxX) { p.x = p.maxX; p.dir = -1; }
        else if (p.x < p.minX) { p.x = p.minX; p.dir = 1; }
        
        // Vertically moving platforms
        p.y += p.vy * p.vDir;
        if (p.y > p.maxY) { p.y = p.maxY; p.vDir = -1; }
        else if (p.y < p.minY) { p.y = p.minY; p.vDir = 1; }
        
        // Carriage: carry the player horizontally and lock vertically
        const px = player.x + PW / 2;
        if (player.onGround && player.y + PH >= p.y - 6 && player.y + PH <= p.y + 6 && px >= p.x && px <= p.x + p.w) {
          player.x += p.vx * p.dir;
          player.y = p.y - PH;
        }
      }
    }

    function updateTrollGem() {
      for (const it of items) {
        if (it.type === 'gem' && it.isTrollGem && !it.collected) {
          if (!it.triggered) {
            const dx = Math.abs(player.x - it.x);
            if (dx < 120 && player.x < it.x) {
              it.triggered = true;
              it.vy = -8.5;
              sfx('hurt');
              addFloat(it.x - 24, it.y - 20, "IT'S A TRAP!", "#ff5b78");
            }
          } else {
            it.y += it.vy;
            if (it.y < 1 * TILE) {
              it.y = 1 * TILE;
              it.vy = 0;
            }
            if (overlap(player, { x: it.x, y: it.y, w: ITEM, h: ITEM })) {
              damage(it.x + ITEM / 2);
            }
          }
        }
      }
    }

    function update() {
      if (localState === 'playing') {
        updatePlayer();
        if (localState !== 'playing') return;
        for (const e of enemies) updateEnemy(e);
        updateProjs();
        if (fallingSpikes.length > 0) updateFallingSpikes();
        if (items.some(it => it.isTrollGem && !it.collected)) updateTrollGem();
        if (movingPlatforms.length > 0) updateMovingPlatforms();
        updateParticles();
        timer -= 1 / 60;
        if (timer <= 0) { timer = 0; loseLife(); }
      } else if (localState === 'clearing') {
        updateClearing(); updateParticles();
      } else {
        // Ambient loops (keeps title/pause/win menus interactive & floating gems bobbing)
        for (const c of coins) c.phase += 0.12;
        for (const it of items) it.phase += 0.08;
        updateParticles();
      }
    }

    // Reuse full-screen gradients instead of allocating them every frame.
    const backgroundGradient = ctx.createLinearGradient(0, 0, 0, VIEW_H);
    backgroundGradient.addColorStop(0, '#7ec8f2');
    backgroundGradient.addColorStop(0.6, '#bfe8ff');
    backgroundGradient.addColorStop(1, '#e7f6ff');
    const hewramanFogGradient = ctx.createLinearGradient(0, 0, VIEW_W, 0);
    hewramanFogGradient.addColorStop(0, 'rgba(210,238,224,.08)');
    hewramanFogGradient.addColorStop(0.5, 'rgba(225,246,237,.22)');
    hewramanFogGradient.addColorStop(1, 'rgba(195,229,218,.08)');

    // Drawing loops
    function drawSky() {
      const g = ctx.createLinearGradient(0, 0, 0, VIEW_H);
      g.addColorStop(0, '#3aa0e8'); g.addColorStop(0.55, '#9fdcff'); g.addColorStop(1, '#dff5ff');
      ctx.fillStyle = g; ctx.fillRect(0, 0, VIEW_W, VIEW_H);
      const sx = 120, sy = 96;
      const sg = ctx.createRadialGradient(sx, sy, 8, sx, sy, 90);
      sg.addColorStop(0, 'rgba(255,247,210,.95)'); sg.addColorStop(1, 'rgba(255,247,210,0)');
      ctx.fillStyle = sg; ctx.beginPath(); ctx.arc(sx, sy, 90, 0, 7); ctx.fill();
      ctx.fillStyle = '#fff7d2'; ctx.beginPath(); ctx.arc(sx, sy, 34, 0, 7); ctx.fill();
    }

    const clouds = [];
    for (let i = 0; i < 7; i++) clouds.push({ x: Math.random() * (VIEW_W + 400) - 200, y: 40 + Math.random() * 180, s: 0.6 + Math.random() * 0.9, sp: 0.15 + Math.random() * 0.25 });
    
    function drawClouds() {
      ctx.fillStyle = 'rgba(255,255,255,.9)';
      for (const c of clouds) {
        c.x -= c.sp; if (c.x < -200) c.x = VIEW_W + 200 + Math.random() * 100;
        const x = ((c.x - cameraX * 0.12) % (VIEW_W + 400) + (VIEW_W + 400)) % (VIEW_W + 400) - 200;
        const y = c.y, s = c.s;
        ctx.beginPath();
        ctx.arc(x, y, 22 * s, 0, 7); ctx.arc(x + 24 * s, y + 6 * s, 18 * s, 0, 7);
        ctx.arc(x - 24 * s, y + 6 * s, 16 * s, 0, 7); ctx.arc(x + 6 * s, y - 12 * s, 16 * s, 0, 7);
        ctx.fill();
      }
    }

    function drawBackground() {
      const source = backgroundImg;
      ctx.fillStyle = backgroundGradient;
      ctx.fillRect(0, 0, VIEW_W, VIEW_H);
      if (!source.width) return;
      const par = 0.35, scale = VIEW_H / source.height, tw = source.width * scale, scroll = cameraX * par;
      const i0 = Math.floor(scroll / tw) - 1;
      for (let i = i0; i * tw - scroll < VIEW_W; i++) {
        const x = i * tw - scroll, flip = (((i % 2) + 2) % 2) === 1;
        if (flip) {
          ctx.save(); ctx.translate(Math.round(x) + tw, 0); ctx.scale(-1, 1);
          ctx.drawImage(source, 0, 0, source.width, source.height, 0, 0, tw, VIEW_H); ctx.restore();
        }
        else ctx.drawImage(source, 0, 0, source.width, source.height, Math.round(x), 0, tw, VIEW_H);
      }
    }

    function drawTile(c, r) {
      const x = c * TILE, y = r * TILE, t = getType(c, r);
      if (t === 'ground') {
        blit(!isSolid(c, r - 1) ? 'tile_grass' : 'tile_dirt', x, y, TILE, TILE);
      } else if (t === 'brick') {
        blit('tile_stone', x, y, TILE, TILE);
      } else if (t === 'platform') {
        const l = getType(c - 1, r) === 'platform', rt = getType(c + 1, r) === 'platform';
        const name = (!l && rt) ? 'tile_cloudL' : (l && !rt) ? 'tile_cloudR' : 'tile_cloudM';
        blit(name, x, y - 3, TILE, TILE + 5);
      } else if (t === 'block') {
        const bs = blockState.get(key(c, r));
        const dy = bs && bs.bump > 0 ? -Math.sin(bs.bump / 9 * Math.PI) * 8 : 0;
        const level = propsRef.current.currentLevel;
        if (level >= 7) {
          const boxFrame = level === 8 ? 5 : 4;
          drawKurdishAsset(boxFrame, x + TILE / 2, y + dy + TILE, TILE + 1, TILE + 1, false, 1, true);
        } else {
          blit('tile_crate', x, y + dy, TILE, TILE);
        }
        if (bs && bs.used) { ctx.fillStyle = 'rgba(18,10,26,.42)'; ctx.fillRect(x, y + dy, TILE, TILE); }
        else { const bl = 0.5 + 0.5 * Math.sin(tick * 0.12 + c); ctx.fillStyle = 'rgba(255,244,180,' + (0.16 * bl) + ')'; ctx.fillRect(x + 4, y + dy + 4, TILE - 8, 5); }
      }
    }

    function drawSpike(s) {
      const groundTop = GROUND_ROW * TILE, w = TILE - 2, h = 42;
      const bx = Math.floor(s.x / TILE) * TILE + 1;
      blit('tile_spike', bx, groundTop - h, w, h);
    }

    function drawFallingSpike(s) {
      const w = TILE - 2, h = 42;
      const bx = Math.floor(s.x / TILE) * TILE + 1;
      ctx.save();
      ctx.translate(bx + w / 2, s.y + h / 2);
      ctx.scale(1, -1);
      const f = FRAMES['tile_spike'];
      if (f) {
        ctx.drawImage(atlasImg, f[0], f[1], f[2], f[3], -w / 2, -h / 2, w, h);
      }
      ctx.restore();
    }

    function drawMovingPlatform(p) {
      const cols = Math.round(p.w / TILE);
      for (let i = 0; i < cols; i++) {
        const x = p.x + i * TILE;
        const l = i === 0;
        const rt = i === cols - 1;
        const tileName = l ? 'tile_cloudL' : (rt ? 'tile_cloudR' : 'tile_cloudM');
        blit(tileName, x, p.y - 3, TILE, TILE + 5);
      }
    }

    function drawCoin(c) {
      if (c.collected) return;
      const cx = c.x + COIN / 2, cy = c.y + COIN / 2;
      const sw = Math.abs(Math.cos(c.phase));
      const baseW = COIN * 1.18, baseH = COIN * 1.18;
      const dw = Math.max(3, baseW * (0.18 + 0.82 * sw));
      const bob = Math.sin(c.phase * 0.5) * 1.5;
      blit('coin', cx - dw / 2, cy - baseH / 2 + bob, dw, baseH);
    }

    function drawItem(it) {
      if (it.collected) return;
      const cx = it.x + ITEM / 2, cy = it.y + ITEM / 2;
      const bob = Math.sin(it.phase) * 3;
      const name = it.type === 'gem' ? 'gem' : (it.type === '1up' ? 'apple' : 'amulet');
      const gc = it.type === 'gem' ? 'rgba(130,220,255,' : (it.type === '1up' ? 'rgba(120,230,140,' : 'rgba(255,224,120,');
      const pr = ITEM * 0.7 + Math.sin(it.phase * 2) * 3;
      const g = ctx.createRadialGradient(cx, cy + bob, 2, cx, cy + bob, pr);
      g.addColorStop(0, gc + '0.45)'); g.addColorStop(1, gc + '0)');
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx, cy + bob, pr, 0, 7); ctx.fill();
      const f = FRAMES[name]; if (!f) return;
      const k = 42 / f[3], dh = f[3] * k;
      blitAnchor(name, cx, cy + bob + dh / 2, k, false);
    }

    function drawProj(p) {
      const f = FRAMES['spark']; if (!f) return;
      const k = (PROJ * 1.6) / f[3], dw = f[2] * k, dh = f[3] * k;
      ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.spin);
      ctx.drawImage(atlasImg, f[0], f[1], f[2], f[3], -dw / 2, -dh / 2, dw, dh);
      ctx.restore();
    }

    function drawEnemy(e) {
      const cx = e.x + e.w / 2, by = e.y + e.h;
      const sh = FRAMES['snail_walk0'][3], k = 40 / sh;
      if (e.variant != null) {
        const pulse = 1 + Math.sin(e.anim * 1.6) * 0.035;
        const sizes = [72, 72, 66, 56];
        const size = sizes[e.variant] * pulse;
        // Generated frames do not all face the same way: the ram faces left,
        // while the leopard and golem face right. Compare the authored facing
        // with the enemy's actual travel direction so visuals and motion agree.
        const authoredFacing = [-1, 1, 1, 1][e.variant] || 1;
        const movementDirection = e.dir < 0 ? -1 : 1;
        const flipForMovement = movementDirection !== authoredFacing;
        if (e.variant === 3 && !e.dead) {
          const glow = ctx.createRadialGradient(cx, by - 27, 2, cx, by - 27, 34);
          glow.addColorStop(0, 'rgba(255,132,35,.36)');
          glow.addColorStop(1, 'rgba(255,80,10,0)');
          ctx.fillStyle = glow; ctx.beginPath(); ctx.arc(cx, by - 27, 34, 0, Math.PI * 2); ctx.fill();
        }
        if (e.dead) {
          if (e.deadT > 0) drawKurdishAsset(e.variant, cx, by, size * 1.08, size * 0.34, flipForMovement, Math.max(0, e.deadT));
          return;
        }
        drawKurdishAsset(e.variant, cx, by + 4, size, size, flipForMovement);
        return;
      }
      if (e.dead) {
        if (e.deadT > 0) { ctx.save(); ctx.globalAlpha = Math.max(0, e.deadT); blitAnchor('snail_squash', cx, by, k * 1.05, e.dir > 0); ctx.restore(); }
        return;
      }
      const seq = ['snail_walk0', 'snail_walk1', 'snail_walk2', 'snail_walk1'];
      const name = seq[Math.floor(e.anim * 1.1) % 4];
      blitAnchor(name, cx, by + 2, k, e.dir > 0);
    }

    function drawKurdishDecorations(c0, c1) {
      const level = propsRef.current.currentLevel;
      if (level < 7) return;
      for (let c = Math.max(0, c0); c <= Math.min(LW - 1, c1); c++) {
        if (!isSolid(c, 9) || isSolid(c, 8)) continue;
        if (level === 7 && c > 6 && c % 43 === 7) {
          drawKurdishAsset(7, c * TILE + 24, GROUND_ROW * TILE + 2, 76, 76);
        } else if (level === 8 && c > 8 && c % 31 === 11) {
          drawKurdishAsset(4, c * TILE + 24, GROUND_ROW * TILE + 2, 46, 46, false, 0.82);
        } else if (level === 9 && c > 5 && c % 17 === 6) {
          drawKurdishAsset(6, c * TILE + 24, GROUND_ROW * TILE + 3, 54, 54);
        }
      }
    }

    function drawWeather() {
      const level = propsRef.current.currentLevel;
      if (level === 7) {
        ctx.save();
        ctx.strokeStyle = 'rgba(175,220,255,.38)';
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        for (let i = 0; i < 72; i++) {
          const x = ((i * 137 + tick * 13) % (VIEW_W + 100)) - 50;
          const y = ((i * 83 + tick * 21) % (VIEW_H + 80)) - 40;
          ctx.moveTo(x, y);
          ctx.lineTo(x - 9, y + 23);
        }
        ctx.stroke();
        const flash = tick % 360;
        if (flash < 3 || (flash > 8 && flash < 11)) {
          ctx.fillStyle = `rgba(205,228,255,${flash < 3 ? 0.22 : 0.1})`;
          ctx.fillRect(0, 0, VIEW_W, VIEW_H);
        }
        ctx.restore();
      } else if (level === 8) {
        ctx.save();
        for (let i = 0; i < 4; i++) {
          const y = 90 + i * 105 + Math.sin(tick * 0.012 + i) * 18;
          ctx.fillStyle = hewramanFogGradient;
          ctx.fillRect(-40 + Math.sin(tick * 0.008 + i) * 55, y, VIEW_W + 80, 45);
        }
        ctx.restore();
      } else if (level === 9) {
        ctx.save();
        for (let i = 0; i < 48; i++) {
          const x = (i * 149 + Math.sin(i * 2.7) * 80) % VIEW_W;
          const y = VIEW_H - ((i * 71 + tick * (1.2 + (i % 4) * 0.28)) % (VIEW_H + 30));
          const a = 0.35 + (i % 3) * 0.18;
          ctx.fillStyle = i % 4 === 0 ? `rgba(255,231,116,${a})` : `rgba(255,108,38,${a})`;
          ctx.fillRect(x, y, i % 4 === 0 ? 3 : 2, i % 4 === 0 ? 3 : 2);
        }
        ctx.restore();
      }
    }

    function drawPlayer() {
      const cx = player.x + PW / 2, by = player.y + PH;
      if (player.star > 0) {
        const pulse = 0.35 + 0.3 * Math.sin(tick * 0.4);
        const gg = ctx.createRadialGradient(cx, by - 30, 4, cx, by - 30, 42);
        gg.addColorStop(0, 'rgba(255,224,120,' + pulse + ')'); gg.addColorStop(1, 'rgba(255,224,120,0)');
        ctx.fillStyle = gg; ctx.beginPath(); ctx.arc(cx, by - 30, 42, 0, 7); ctx.fill();
        if (tick % 3 === 0) particles.push({ x: cx + (Math.random() - 0.5) * 26, y: by - 18 - Math.random() * 34, vx: (Math.random() - 0.5) * 1.4, vy: -Math.random() * 1.4 - 0.4, life: 0.6, color: (tick % 2 ? '#ffe06a' : '#fff7c8'), g: 0.02, size: 2 + Math.random() * 2 });
      }
      if (player.invul > 0 && player.star <= 0 && Math.floor(tick / 4) % 2 === 0) return;
      const k = 64 / FRAMES['player_idle0'][3];
      let name, flip = player.facing < 0;
      if (localState === 'clearing' || localState === 'win') { name = 'player_win'; flip = false; }
      else if (!player.onGround) { name = player.vy < 0 ? 'player_jump' : 'player_fall'; }
      else if (Math.abs(player.vx) > 0.4) { const idx = ((Math.floor(player.runPhase * 0.955) % 6) + 6) % 6; name = 'player_run' + idx; }
      else { name = 'player_idle' + (Math.floor(tick / 16) % 3); }
      if (player.hurtT > 0 && localState !== 'clearing' && localState !== 'win') name = 'player_hurt';
      const f = FRAMES[name] || FRAMES['player_idle0'];
      const kx = k * player.sx, ky = k * player.sy;
      const dw = f[2] * kx, dh = f[3] * ky;
      let alpha = 1;
      if (player.star > 0) { alpha = player.star < 72 ? (0.5 + 0.5 * Math.abs(Math.sin(tick * 0.5))) : (0.88 + 0.12 * Math.sin(tick * 0.6)); }
      
      ctx.save();
      ctx.globalAlpha = alpha;
      
      let drawn = false;
      const char = propsRef.current.selectedCharacter;
      if (char === 'kurdish') {
        let row = 0;
        let frame = 0;

        if (!player.onGround) {
          row = 2;
          if (player.vy < -10) frame = 2;
          else if (player.vy < -4) frame = 3;
          else if (player.vy < 3) frame = 4;
          else frame = 5;
        } else if (player.landSquash > 0.55) {
          row = 2;
          frame = 6;
        } else if (player.landSquash > 0.05) {
          row = 2;
          frame = 7;
        } else if (Math.abs(player.vx) > 0.4) {
          row = keys.run ? 1 : 0;
          // runPhase already advances with velocity. Dividing here keeps the
          // authored sheet near 8 FPS walking and 16 FPS running instead of
          // racing through frames at 40-75 FPS.
          frame = ((Math.floor(player.runPhase / (keys.run ? 3.75 : 5.5)) % 8) + 8) % 8;
        } else if (localState === 'clearing' || localState === 'win') {
          frame = Math.floor(tick / 14) % 8;
        }

        drawn = drawKurdishWarriorFrame(row, frame, cx, by + 2, flip);
      } else if (char === 'kazhal') {
        let sheet = kazhalSheets.walk;
        let frame = 0;

        if (!player.onGround) {
          sheet = kazhalSheets.run;
          frame = player.vy < -4 ? 0 : 12;
        } else if (player.landSquash > 0.05) {
          sheet = kazhalSheets.run;
          frame = 11;
        } else if (Math.abs(player.vx) > 0.4) {
          const kazhalRunning = !keys.run;
          sheet = kazhalRunning ? kazhalSheets.run : kazhalSheets.walk;
          frame = ((Math.floor(player.runPhase / (kazhalRunning ? 3.3 : 3.7)) % 25) + 25) % 25;
        }

        drawn = drawKazhalFrame(sheet, frame, cx, by + 2, flip);
      } else if (char === 'kurdish-male') {
        let img;
        if (localState === 'clearing' || localState === 'win') {
          img = salahadinImages.idle[Math.floor(tick / 12) % 4];
        } else if (!player.onGround) {
          img = player.vy < 0 ? salahadinImages.jump[3] : salahadinImages.fall[0];
        } else if (Math.abs(player.vx) > 0.4) {
          const idx = ((Math.floor(player.runPhase * 0.955) % 8) + 8) % 8;
          img = salahadinImages.run[idx];
        } else {
          img = salahadinImages.idle[Math.floor(tick / 12) % 4];
        }

        if (img && img.complete && img.naturalWidth !== 0) {
          ctx.save();
          ctx.translate(Math.round(cx), Math.round(by));
          if (flip) { ctx.scale(-1, 1); }
          ctx.imageSmoothingEnabled = true;
          ctx.drawImage(img, -48, -80, 96, 96);
          ctx.restore();
          drawn = true;
        }
      }
      
      if (!drawn) {
        drawSelectedPlayerFrame(name, cx - dw / 2, by - dh, dw, dh, flip);
      }
      ctx.restore();
    }

    function toKurdishNums(val, lang) {
      if (lang !== 'ku') return String(val);
      const kurdishDigits = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];
      return String(val).replace(/[0-9]/g, (w) => kurdishDigits[+w]);
    }

    function drawGoal() {
      const baseX = GOAL_COL * TILE + 18, groundTop = GROUND_ROW * TILE;
      const k = (112 / FRAMES['flag'][3]) * (1 + Math.sin(tick * 0.08) * 0.015);
      const goalText = (propsRef.current.t.goal || 'GOAL').toUpperCase();
      ctx.font = '10px "Lalezar", system-ui, sans-serif'; ctx.textAlign = 'center';
      ctx.fillStyle = 'rgba(0,0,0,.45)'; ctx.fillText(goalText, baseX + 8, groundTop - 120);
      ctx.fillStyle = '#ffe88a'; ctx.fillText(goalText, baseX + 6, groundTop - 122);
      ctx.textAlign = 'left';
      blitAnchor('flag', baseX + 6, groundTop + 2, k, false);
    }

    function drawWorld() {
      ctx.save();
      ctx.translate(-Math.round(cameraX), 0);

      const c0 = Math.floor(cameraX / TILE) - 2, c1 = Math.floor((cameraX + VIEW_W) / TILE) + 2;
      for (let c = c0; c <= c1; c++) {
        if (c < 0 || c >= LW) continue;
        if (!inPit(c) && isSolid(c, 9) && !isSolid(c, 8)) {
          const h = ((c * 73) % 13 + 13) % 13;
          if (h === 0) blitAnchor('deco_grass_tuft', c * TILE + 24, GROUND_ROW * TILE + 3, 0.5, false);
          else if (h === 5) blitAnchor('deco_flower', c * TILE + 24, GROUND_ROW * TILE + 3, 0.5, false);
          else if (h === 9) blitAnchor('deco_pebbles', c * TILE + 24, GROUND_ROW * TILE + 3, 0.5, false);
        }
      }

      for (let r = 0; r < LH; r++) for (let c = c0; c <= c1; c++) {
        if (c >= 0 && c < LW) {
          if (isSolid(c, r)) {
            drawTile(c, r);
          } else if (fakeTiles.has(key(c, r))) {
            const ft = fakeTiles.get(key(c, r));
            const x = c * TILE, y = r * TILE;
            if (ft.type === 'platform') {
              const l = fakeTiles.has(key(c - 1, r)) || getType(c - 1, r) === 'platform';
              const rt = fakeTiles.has(key(c + 1, r)) || getType(c + 1, r) === 'platform';
              const name = (!l && rt) ? 'tile_cloudL' : (l && !rt) ? 'tile_cloudR' : 'tile_cloudM';
              blit(name, x, y - 3, TILE, TILE + 5);
            }
          }
        }
      }
      for (const s of spikes) drawSpike(s);
      for (const s of fallingSpikes) drawFallingSpike(s);
      if (movingPlatforms.length > 0) {
        for (const p of movingPlatforms) drawMovingPlatform(p);
      }
      drawKurdishDecorations(c0, c1);
      drawGoal();
      for (const c of coins) drawCoin(c);
      for (const it of items) drawItem(it);
      for (const e of enemies) drawEnemy(e);
      for (const p of projs) drawProj(p);
      if (localState !== 'over') drawPlayer();

      for (const p of particles) {
        ctx.save();
        ctx.globalAlpha = Math.max(0, p.life);
        if (p.coin) { ctx.fillStyle = '#ffd23f'; ctx.beginPath(); ctx.ellipse(p.x, p.y, p.size * 0.6, p.size, 0, 0, 7); ctx.fill(); }
        else { ctx.fillStyle = p.color; ctx.fillRect(p.x - p.size / 2, p.y - p.size / 2, p.size, p.size); }
        ctx.restore();
      }

      ctx.save();
      ctx.font = 'bold 16px "Lalezar", system-ui, sans-serif'; ctx.textAlign = 'center';
      for (const f of floats) {
        ctx.globalAlpha = Math.max(0, f.life);
        const text = toKurdishNums(f.text, propsRef.current.lang);
        ctx.fillStyle = 'rgba(0,0,0,.5)'; ctx.fillText(text, f.x + 2, f.y + 2);
        ctx.fillStyle = f.color; ctx.fillText(text, f.x, f.y);
      }
      ctx.restore();

      ctx.restore();
    }

    function drawLoading() {
      ctx.fillStyle = '#1a1230'; ctx.fillRect(0, 0, VIEW_W, VIEW_H);
      ctx.fillStyle = '#ffd23f'; ctx.font = '16px "Lalezar", system-ui, sans-serif';
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText('LOADING...', VIEW_W/2, VIEW_H/2);
      ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
    }

    function render() {
      if (!assetsReady) { drawLoading(); return; }
      drawBackground();
      drawWorld();
      drawWeather();
    }

    // React Stats Sync Ref Optimizers
    let lastScore = -1;
    let lastCoinCount = -1;
    let lastHp = -1;
    let lastLives = -1;
    let lastCeilTimer = -1;

    function syncStatsToReact() {
      if (score !== lastScore) { lastScore = score; onScoreChange(score); }
      if (coinCount !== lastCoinCount) { lastCoinCount = coinCount; onCoinChange(coinCount); }
      if (player.hp !== lastHp) { lastHp = player.hp; onHpChange(player.hp); }
      if (lives !== lastLives) { lastLives = lives; onLivesChange(lives); }
      const ceilTimer = Math.ceil(timer);
      if (ceilTimer !== lastCeilTimer) { lastCeilTimer = ceilTimer; onTimerChange(ceilTimer); }
    }

    // Main requestAnimationFrame Engine Loop
    let lastFrameTime = performance.now();
    let frameAcc = 0;
    const FRAME_STEP = 1000 / 60;
    let loopId = null;
    let lastAmbientTime = 0;
    let lastRenderTime = 0;

    function loop(now) {
      loopId = requestAnimationFrame(loop);

      if (propsRef.current.muted && activeOscillators.size > 0) {
        stopAllTones();
      }

      // Handle screen-state transitions dispatched from React
      const parentState = propsRef.current.gameState;
      if (parentState === 'playing' && localState !== 'playing') {
        if (localState === 'title' || localState === 'over' || localState === 'win') {
          newGame();
        } else if (localState === 'paused') {
          localState = stateBeforePause;
        }
      } else if (parentState === 'paused' && localState !== 'paused') {
        stateBeforePause = localState;
        localState = 'paused';
      } else if (parentState === 'title' && localState !== 'title') {
        stopAllTones();
        keys.left = keys.right = keys.jump = keys.run = false;
        localState = 'title';
        buildLevel(); resetEnemies(); resetCoins(true); resetItems(true); resetBlocks(); placePlayer(); clampCam();
      }

      const activeGameplay = localState === 'playing' || localState === 'clearing';
      frameAcc += now - lastFrameTime;
      lastFrameTime = now;
      if (frameAcc > 200) frameAcc = 200;

      if (activeGameplay) {
        let steps = 0;
        while (frameAcc >= FRAME_STEP && steps < 5) {
          update();
          frameAcc -= FRAME_STEP;
          steps++;
          tick++;
        }
      } else {
        frameAcc = 0;
        if (now - lastAmbientTime >= 50) {
          update();
          tick++;
          lastAmbientTime = now;
        }
      }

      // Menus and paused screens only need 20 FPS; gameplay stays full-rate.
      if (activeGameplay || now - lastRenderTime >= 50) {
        render();
        syncStatsToReact();
        lastRenderTime = now;
      }
    }

    // Bootstrap
    buildLevel(); resetEnemies(); resetCoins(true); resetItems(true); resetBlocks(); placePlayer(); clampCam();
    loopId = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(loopId);
      stopAllTones();
      shootTriggerRef.current = () => {};
      if (actx && actx.state !== 'closed') actx.close().catch(() => {});
    };
  }, [currentLevel, selectedCharacter]); // Rebuild only when the chosen stage or hero changes.

  return <canvas ref={canvasRef} id="game" width="960" height="528" />;
}
