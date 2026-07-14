import React, { useState, useEffect, useRef } from 'react';
import TitleScreen from './components/TitleScreen';
import HUD from './components/HUD';
import TouchControls from './components/TouchControls';
import GameCanvas from './components/GameCanvas';
import { PauseOverlay, GameOverOverlay, WinOverlay } from './components/Overlays';

const TRANSLATIONS = {
  ku: {
    subtitle: "گەشتی لێف و سوپەر کوردۆ",
    kicker: "دوژمنەکان بشکێنە بە بازدان یان بە تەقاندنی پریشک، کۆین کۆبکەرەوە و بگە بە ئاڵای کۆتایی بۆ سەرکەوتن!",
    ctrls_move: "ڕۆیشتن",
    ctrls_jump: "بازدان",
    ctrls_dash: "ڕاکردنی خێرا",
    ctrls_attack: "هێرشکردن (پریشک)",
    ctrls_pause: "وەستاندنی کاتی",
    ctrls_mute: "دەنگ",
    tab_stages: "قۆناغەکان",
    tab_heroes: "پاڵەوانەکان",
    select_hero: "پاڵەوانێک هەڵبژێرە",
    select_level: "قۆناغێک هەڵبژێرە",
    start_btn: "دەستپێکردن ▶",
    paused: "وەستێنراوە",
    resume: "بەردەوامبوون",
    restart: "دووبارە دەستپێکردنەوە",
    game_over: "یارییەکە کۆتایی هات",
    score: "خاڵ",
    coins: "کۆین",
    best: "باشترین",
    retry: "دووبارە هەوڵبدەرەوە",
    clear: "قۆناغەکە تەواو بوو!",
    time_bonus: "پاداشتی کات",
    total_score: "کۆی خاڵەکان",
    main_menu: "پەڕەی سەرەکی",
    menu_short: "مێنیو",
    next_level: "قۆناغی داهاتوو",
    goal: "ئامانج",
    lives: "ژیان",
    hp: "تەندروستی",
    time: "کات",
    character_desc_leaf: "پاڵەوانی کلاسیک",
    character_desc_kurdish: "شەڕڤانی کوردی",
    character_desc_kazhal: "تیرهاوێژی خێرا",
    character_desc_saladin: "پاڵەوانی ئەیوبی",
    badge_l1: "قۆناغی ١",
    title_l1: "گردەکان",
    level_desc_hills: "سەرکەوتن بەسەر گردە سەوزەکاندا",
    badge_l2: "قۆناغی ٢",
    title_l2: "دارستانەکە",
    level_desc_forest: "بازدان بەسەر چاڵە قووڵەکاندا",
    badge_l3: "قۆناغی ٣",
    title_l3: "لووتکەی قەڵا",
    level_desc_citadel: "قەڵای بەرز و سەخت",
    badge_l4: "قۆناغی ٤ [تەڵە]",
    title_l4: "تەڵەستان",
    level_desc_troll: "تەڵە و بەربەستی شاراوە",
    badge_l5: "قۆناغی ٥ [سەخت]",
    title_l5: "فوریەی قەڵا",
    level_desc_hard: "بەهرەی تەواو. بێ تەڵەی شاراوە",
    badge_l6: "قۆناغی ٦ [سەخت]",
    title_l6: "ڕووداوی قەڵا",
    level_desc_fortress: "پەڕێنە دەگرەکانی بزینتر. پەیدەویشت.",
    badge_l7: "قۆناغی ٧ [دیوانەکار]",
    title_l7: "کۆتایی هۆش",
    level_desc_mindend: "هەموو تەڵەکان یەکجار. ئایا دەتوانیت؟",
    badge_l8: "قۆناغی ٨ [بروسکە]",
    title_l8: "دەربەندی بروسکەی زاگرۆس",
    level_desc_zagros_storm: "ڕام و پڵنگی بەفراوی لە ناو زریاندا",
    badge_l9: "قۆناغی ٩ [تەم]",
    title_l9: "گوندی تەم‌گرتووی هەورامان",
    level_desc_hewraman_mist: "سەربانی بەردین و غۆڵی شاخستان",
    badge_l10: "قۆناغی ١٠ [ئاگر]",
    title_l10: "قەڵای ئاگری نەورۆز",
    level_desc_newroz_fire: "ڕێگای مەشخەڵەکان و ڕۆحی ئاگر",
    prepare_mind: "ئاگاداربە! تەڵەکان لێرەن!",
    pure_skill: "تەنها بەهرە! بێ تەڵە!",
    lol_try_again: "هاها! دووبارە هەوڵبدەرەوە!",
    no_chance: "هیچ چانسێک نییە!",
    focus: "سەرنج بدە!",
    tight_timing: "کاتی زۆر کەمە!",
    mind_lost: "هۆشت دەچێت! ئامادەبە!",
    try_harder: "دووبارە! باشتر بکە!"
  },
  ja: {
    subtitle: "LEAF & SUPER KURDO ADVENTURE",
    kicker: "踏む・スパークで敵を倒し、コインを集めて旗のゴールを目指す横スクロールアクション！",
    ctrls_move: "いどう",
    ctrls_jump: "ジャンプ",
    ctrls_dash: "ダッシュ",
    ctrls_attack: "こうげき（スパーク）",
    ctrls_pause: "ポーズ",
    ctrls_mute: "サウンド",
    tab_stages: "ステージ",
    tab_heroes: "ヒーロー",
    select_hero: "ヒーローせんたく",
    select_level: "ステージせんたく",
    start_btn: "スタート ▶",
    paused: "ポーズ中",
    resume: "さいかい",
    restart: "はじめから",
    game_over: "ゲームオーバー",
    score: "スコア",
    coins: "コイン",
    best: "ベスト",
    retry: "リトライ",
    clear: "ステージクリア!",
    time_bonus: "タイムボーナス",
    total_score: "トータルスコア",
    main_menu: "タイトルへ",
    menu_short: "メニュー",
    next_level: "つぎのステージ",
    goal: "ゴール",
    lives: "ライフ",
    hp: "HP",
    time: "タイム",
    character_desc_leaf: "クラシックヒーロー",
    character_desc_kurdish: "クルドの女戦士",
    character_desc_kazhal: "俊足の槍戦士",
    character_desc_saladin: "アイユーブ朝の英雄",
    badge_l1: "Level 1",
    title_l1: "草原の丘",
    level_desc_hills: "緑豊かな草原を進め",
    badge_l2: "Level 2",
    title_l2: "深い森",
    level_desc_forest: "深い穴を飛び越えろ",
    badge_l3: "Level 3",
    title_l3: "アイユーブ砦",
    level_desc_citadel: "アイユーブの砦を制覇せよ",
    badge_l4: "Level 4 [罠]",
    title_l4: "マインドベンダー",
    level_desc_troll: "トリッキーな罠が満載",
    badge_l5: "Level 5 [強]",
    title_l5: "シタデルの怒り",
    level_desc_hard: "純粋な実力勝負。罠なし",
    badge_l6: "Level 6 [強]",
    title_l6: "要岈突破作戦",
    level_desc_fortress: "高速足場と強敵のコンビネーション！",
    badge_l7: "Level 7 [狂]",
    title_l7: "精神崩壊",
    level_desc_mindend: "全ての罠が同時に。できるか？",
    badge_l8: "Level 8 [雷]",
    title_l8: "ザグロス雷峠",
    level_desc_zagros_storm: "嵐の中で山羊と氷豹に挑め",
    badge_l9: "Level 9 [霧]",
    title_l9: "霧のハウラマン村",
    level_desc_hewraman_mist: "石造りの屋根と山のゴーレム",
    badge_l10: "Level 10 [炎]",
    title_l10: "ネウロズ炎の城塞",
    level_desc_newroz_fire: "松明の道と炎の精霊",
    prepare_mind: "罠に注意しろ！",
    pure_skill: "純粋な技術！罠なし！",
    lol_try_again: "ハハ！もう一回！",
    no_chance: "無理ゲー！",
    focus: "集中しろ！",
    tight_timing: "シビアなタイミング！",
    mind_lost: "頭がおかしくなる！準備はいいか！",
    try_harder: "もっと頑張れ！"
  },
  en: {
    subtitle: "LEAF & SUPER KURDO ADVENTURE",
    kicker: "Stomp enemies, shoot sparks, collect coins, and reach the flagpole goal in this retro platform adventure!",
    ctrls_move: "Move",
    ctrls_jump: "Jump",
    ctrls_dash: "Dash",
    ctrls_attack: "Attack (Spark)",
    ctrls_pause: "Pause",
    ctrls_mute: "Mute",
    tab_stages: "STAGES",
    tab_heroes: "HEROES",
    select_hero: "SELECT HERO",
    select_level: "SELECT LEVEL",
    start_btn: "START ▶",
    paused: "PAUSED",
    resume: "Resume",
    restart: "Restart",
    game_over: "GAME OVER",
    score: "SCORE",
    coins: "COINS",
    best: "BEST",
    retry: "Retry",
    clear: "STAGE CLEAR!",
    time_bonus: "Time Bonus",
    total_score: "Total Score",
    main_menu: "Main Menu",
    menu_short: "MENU",
    next_level: "Next Level",
    goal: "GOAL",
    lives: "Lives",
    hp: "HP",
    time: "Time",
    character_desc_leaf: "Classic hero",
    character_desc_kurdish: "Kurdish sun warrior",
    character_desc_kazhal: "Swift spear warrior",
    character_desc_saladin: "Ayyubid hero",
    badge_l1: "Level 1",
    title_l1: "The Hills",
    level_desc_hills: "Climb grassy mounds",
    badge_l2: "Level 2",
    title_l2: "The Forest",
    level_desc_forest: "Leap between deep pits",
    badge_l3: "Level 3",
    title_l3: "Citadel Peak",
    level_desc_citadel: "Conquer Ayyubid heights",
    badge_l4: "Level 4 [TROLL]",
    title_l4: "Mind-Bender",
    level_desc_troll: "Hidden traps and drops",
    badge_l5: "Level 5 [HARD]",
    title_l5: "Citadel Fury",
    level_desc_hard: "Pure skill. No hidden traps",
    badge_l6: "Level 6 [HARD+]",
    title_l6: "Fortress Rush",
    level_desc_fortress: "Faster platforms, tighter gaps. Fair but tough.",
    badge_l7: "Level 7 [INSANE]",
    title_l7: "Mind's End",
    level_desc_mindend: "Every trap at once. Can you survive?",
    badge_l8: "Level 8 [STORM]",
    title_l8: "Zagros Thunder Pass",
    level_desc_zagros_storm: "Armored rams and ice leopards in the storm",
    badge_l9: "Level 9 [MIST]",
    title_l9: "Hewraman Mist Village",
    level_desc_hewraman_mist: "Stone rooftops and mountain golems",
    badge_l10: "Level 10 [FIRE]",
    title_l10: "Newroz Fire Citadel",
    level_desc_newroz_fire: "A torchlit road through fire spirits",
    prepare_mind: "Watch out! Traps are here!",
    pure_skill: "Pure skill! No traps!",
    lol_try_again: "Haha! Try again!",
    no_chance: "No chance!",
    focus: "Focus!",
    tight_timing: "Tight timing!",
    mind_lost: "Your mind WILL break! Good luck!",
    try_harder: "Try harder next time!"
  }
};

export default function App() {
  const [lang, setLang] = useState('ku'); // Defaults to Kurdish Sorani!
  const t = TRANSLATIONS[lang];

  const [selectedCharacter, setSelectedCharacter] = useState('kurdish'); // Showcase Rojin, the Kurdish warrior.
  const [currentLevel, setCurrentLevel] = useState(0);
  const [gameState, setGameState] = useState('title'); // title | playing | paused | win | over

  // Stats overlays state
  const [score, setScore] = useState(0);
  const [coinCount, setCoinCount] = useState(0);
  const [lives, setLives] = useState(3);
  const [hp, setHp] = useState(3);
  const [maxHp] = useState(3);
  const [timer, setTimer] = useState(250);
  const [bestScore, setBestScore] = useState(0);

  const [muted, setMuted] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isTouchDevice, setIsTouchDevice] = useState(false);

  // Performance keys ref - mutates cleanly without triggering React re-renders
  const keysRef = useRef({ left: false, right: false, jump: false, run: false });
  const shootTriggerRef = useRef(() => {});

  // Detect touch capability
  useEffect(() => {
    const coarsePointer = window.matchMedia?.('(pointer: coarse)');
    const updateTouchCapability = () => {
      setIsTouchDevice(Boolean(
        'ontouchstart' in window ||
        navigator.maxTouchPoints > 0 ||
        coarsePointer?.matches
      ));
    };

    updateTouchCapability();
    coarsePointer?.addEventListener?.('change', updateTouchCapability);
    return () => coarsePointer?.removeEventListener?.('change', updateTouchCapability);
  }, []);

  // Never leave a movement key held when the tab/app loses focus.
  useEffect(() => {
    const releaseInputs = () => {
      keysRef.current.left = false;
      keysRef.current.right = false;
      keysRef.current.jump = false;
      keysRef.current.run = false;
    };
    const handleVisibility = () => {
      if (!document.hidden) return;
      releaseInputs();
      setGameState(state => state === 'playing' ? 'paused' : state);
    };

    window.addEventListener('blur', releaseInputs);
    document.addEventListener('visibilitychange', handleVisibility);
    return () => {
      window.removeEventListener('blur', releaseInputs);
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, []);

  // Keyboard handlers
  useEffect(() => {
    const handleKeyDown = (e) => {
      const k = e.code;
      if (['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Space'].includes(k)) {
        e.preventDefault();
      }
      if (k === 'ArrowLeft' || k === 'KeyA') keysRef.current.left = true;
      else if (k === 'ArrowRight' || k === 'KeyD') keysRef.current.right = true;
      else if (k === 'ArrowUp' || k === 'KeyW' || k === 'Space') keysRef.current.jump = true;
      else if (k === 'ShiftLeft' || k === 'ShiftRight') keysRef.current.run = true;
      else if (k === 'KeyP' || k === 'Escape') togglePause();
      else if (k === 'KeyM') toggleMute();
      else if (k === 'KeyJ' || k === 'KeyX' || k === 'KeyF') shootTriggerRef.current();

      // Menu Space key confirms
      if (k === 'Space' || k === 'Enter') {
        if (document.activeElement && document.activeElement.dataset && document.activeElement.dataset.character) return;
        if (gameState === 'title' || gameState === 'win' || gameState === 'over') {
          startGame();
        }
      }
    };

    const handleKeyUp = (e) => {
      const k = e.code;
      if (k === 'ArrowLeft' || k === 'KeyA') keysRef.current.left = false;
      else if (k === 'ArrowRight' || k === 'KeyD') keysRef.current.right = false;
      else if (k === 'ArrowUp' || k === 'KeyW' || k === 'Space') keysRef.current.jump = false;
      else if (k === 'ShiftLeft' || k === 'ShiftRight') keysRef.current.run = false;
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, [gameState]);

  // Fullscreen controller
  const toggleFullscreen = () => {
    const wrap = document.querySelector('.wrap');
    if (!wrap) return;
    const isNativeFs = document.fullscreenElement || document.webkitFullscreenElement || document.mozFullScreenElement || document.msFullscreenElement;
    const isPseudoFs = wrap.classList.contains('pseudo-fullscreen');

    if (!isNativeFs && !isPseudoFs) {
      if (wrap.requestFullscreen) {
        wrap.requestFullscreen().catch(err => {
          console.warn("Native fullscreen failed, using pseudo-fullscreen fallback:", err);
          enablePseudoFullscreen(wrap);
        });
      } else if (wrap.webkitRequestFullscreen) {
        wrap.webkitRequestFullscreen();
      } else {
        enablePseudoFullscreen(wrap);
      }
    } else {
      if (isNativeFs) {
        if (document.exitFullscreen) {
          document.exitFullscreen();
        } else if (document.webkitExitFullscreen) {
          document.webkitExitFullscreen();
        }
      }
      disablePseudoFullscreen(wrap);
    }
  };

  const enablePseudoFullscreen = (wrap) => {
    wrap.classList.add('pseudo-fullscreen');
    document.body.style.overflow = 'hidden';
    document.documentElement.style.overflow = 'hidden';
    setIsFullscreen(true);
  };

  const disablePseudoFullscreen = (wrap) => {
    wrap.classList.remove('pseudo-fullscreen');
    document.body.style.overflow = '';
    document.documentElement.style.overflow = '';
    setIsFullscreen(false);
  };

  // Keep fullscreen states synchronized
  useEffect(() => {
    const onFsChange = () => {
      const isFs = document.fullscreenElement || document.webkitFullscreenElement;
      if (!isFs) {
        const wrap = document.querySelector('.wrap');
        if (wrap) disablePseudoFullscreen(wrap);
      } else {
        setIsFullscreen(true);
      }
    };
    document.addEventListener('fullscreenchange', onFsChange);
    document.addEventListener('webkitfullscreenchange', onFsChange);
    return () => {
      document.removeEventListener('fullscreenchange', onFsChange);
      document.removeEventListener('webkitfullscreenchange', onFsChange);
    };
  }, []);

  const togglePause = () => {
    if (gameState === 'playing') setGameState('paused');
    else if (gameState === 'paused') setGameState('playing');
  };

  const toggleMute = () => {
    setMuted(m => !m);
  };

  const startGame = () => {
    setGameState('playing');
  };

  const restartGame = () => {
    // A brief title transition gives the canvas engine an explicit reset signal.
    setGameState('title');
    window.requestAnimationFrame(() => setGameState('playing'));
  };

  const returnToMenu = () => {
    keysRef.current.left = false;
    keysRef.current.right = false;
    keysRef.current.jump = false;
    keysRef.current.run = false;
    setGameState('title');
  };

  const handleStateChange = (newState) => {
    if (newState === 'win' || newState === 'over') {
      setBestScore(prev => Math.max(prev, score));
    }
    setGameState(newState);
  };

  // Mobile virtual buttons callbacks
  const handleTouchStateChange = (key, isPressed) => {
    if (key === 'left') keysRef.current.left = isPressed;
    else if (key === 'right') keysRef.current.right = isPressed;
    else if (key === 'jump') keysRef.current.jump = isPressed;
  };

  return (
    <div className={`wrap state-${gameState} ${isTouchDevice ? 'has-touch' : ''}`}>
      <div className="titlebar">
        <h1>{lang === 'ku' ? 'گەشتی لێف و سوپەر کوردۆ' : (lang === 'ja' ? 'リーフのだいぼうけん' : 'Leaf & Super Kurdo Adventure')}</h1>
        <span>— {lang === 'ku' ? 'سەرکێشییەکی بچووکی سەکۆیی' : (lang === 'ja' ? 'ちいさなプラットフォーム・アドベンチャー' : 'a tiny platform adventure')}</span>
      </div>

      <div id="frame">
        <GameCanvas
          selectedCharacter={selectedCharacter}
          currentLevel={currentLevel}
          gameState={gameState}
          keys={keysRef.current}
          shootTriggerRef={shootTriggerRef}
          muted={muted}
          onScoreChange={setScore}
          onCoinChange={setCoinCount}
          onLivesChange={setLives}
          onHpChange={setHp}
          onTimerChange={setTimer}
          onStateChange={handleStateChange}
          t={t}
          lang={lang}
        />

        <div id="scanlines" />
        <div id="vignette" />

        {/* Global Sound, Pause, and Fullscreen top control button row */}
        <div id="top-buttons">
          {gameState === 'title' && (
            <div className="lang-selector" aria-label="Language">
              <button className={lang === 'ku' ? 'active' : ''} onClick={() => setLang('ku')}>سۆرانی</button>
              <button className={lang === 'en' ? 'active' : ''} onClick={() => setLang('en')}>EN</button>
              <button className={lang === 'ja' ? 'active' : ''} onClick={() => setLang('ja')}>日本語</button>
            </div>
          )}

          {gameState !== 'title' && (
            <button
              className="iconbtn menu-iconbtn"
              id="btn-menu"
              type="button"
              title={t.main_menu}
              aria-label={t.main_menu}
              onClick={returnToMenu}
            >
              {t.menu_short}
            </button>
          )}

          <button
            className="iconbtn"
            id="btn-mute"
            type="button"
            title={t.ctrls_mute}
            aria-label={t.ctrls_mute}
            aria-pressed={muted}
            onClick={toggleMute}
          >
            {muted ? '×' : '♪'}
          </button>
          {(gameState === 'playing' || gameState === 'paused') && (
            <button
              className="iconbtn"
              id="btn-pause"
              type="button"
              title={gameState === 'paused' ? t.resume : t.ctrls_pause}
              aria-label={gameState === 'paused' ? t.resume : t.ctrls_pause}
              aria-pressed={gameState === 'paused'}
              onClick={togglePause}
            >
              {gameState === 'paused' ? '▶' : 'II'}
            </button>
          )}
          <button
            className="iconbtn"
            id="btn-fullscreen"
            type="button"
            title="Fullscreen"
            aria-label="Fullscreen"
            aria-pressed={isFullscreen}
            onClick={toggleFullscreen}
          >
            ⛶
          </button>
        </div>

        {/* Modular Screen Overlays */}
        {gameState === 'title' && (
          <TitleScreen
            selectedCharacter={selectedCharacter}
            setSelectedCharacter={setSelectedCharacter}
            currentLevel={currentLevel}
            setCurrentLevel={setCurrentLevel}
            onStartGame={startGame}
            t={t}
            lang={lang}
          />
        )}

        {gameState === 'paused' && (
          <PauseOverlay
            onResume={togglePause}
            onRestart={restartGame}
            onMenu={returnToMenu}
            t={t}
            lang={lang}
          />
        )}

        {gameState === 'over' && (
          <GameOverOverlay
            score={score}
            coinCount={coinCount}
            bestScore={bestScore}
            onRetry={startGame}
            onMenu={returnToMenu}
            t={t}
            lang={lang}
          />
        )}

        {gameState === 'win' && (
          <WinOverlay
            score={score}
            coinCount={coinCount}
            timer={timer}
            bestScore={bestScore}
            onAgain={startGame}
            onMenu={returnToMenu}
            t={t}
            lang={lang}
          />
        )}

        {/* React absolute HUD overlay */}
        {gameState !== 'title' && (
          <HUD
            score={score}
            coinCount={coinCount}
            timer={timer}
            hp={hp}
            maxHp={maxHp}
            lives={lives}
            t={t}
            lang={lang}
          />
        )}
      </div>

      <TouchControls
        isVisible={isTouchDevice && gameState === 'playing'}
        onTouchStateChange={handleTouchStateChange}
        onShoot={() => shootTriggerRef.current()}
      />

      <p className="hint">{lang === 'ku' ? 'کیبۆرد (← → یان A D) یان دوگمەکانی سەر شاشە بەکاربهێنە بۆ جوڵە' : (lang === 'ja' ? 'キーボードの←→・スマホはタッチボタンで操作してください' : 'Use arrow keys / A D or mobile virtual controls to move')}</p>
    </div>
  );
}
