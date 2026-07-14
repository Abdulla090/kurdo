import React from 'react';
import { toKurdishNums } from './HUD';

const pad = (n) => ('000000' + Math.floor(n)).slice(-6);

export function PauseOverlay({ onResume, onRestart, onMenu, t }) {
  return (
    <div className="overlay" id="ov-pause">
      <h2 style={{ fontSize: '22px', color: 'var(--gold)' }}>{t.paused}</h2>
      <div className="row">
        <button className="btn" id="btn-resume" onClick={onResume}>
          {t.resume} ▶
        </button>
        <button className="btn ghost" id="btn-restart-p" onClick={onRestart}>
          {t.restart}
        </button>
        <button className="btn ghost" id="btn-menu-p" onClick={onMenu}>
          {t.main_menu}
        </button>
      </div>
    </div>
  );
}

export function GameOverOverlay({ score, coinCount, bestScore, onRetry, onMenu, t, lang }) {
  return (
    <div className="overlay over" id="ov-over">
      <h2 style={{ fontSize: '30px' }}>{t.game_over}</h2>
      <div className="scorecard" id="over-card">
        {t.score}&nbsp;&nbsp;<span className="v">{toKurdishNums(pad(score), lang)}</span><br />
        {t.coins}&nbsp;&nbsp;<span className="v">{toKurdishNums(coinCount, lang)}</span><br />
        {t.best}&nbsp;&nbsp;<span className="v">{toKurdishNums(pad(bestScore), lang)}</span>
      </div>
      <div className="row">
        <button className="btn" id="btn-retry" onClick={onRetry}>
          {t.retry} ▶
        </button>
        <button className="btn ghost" id="btn-menu-over" onClick={onMenu}>
          {t.main_menu}
        </button>
      </div>
    </div>
  );
}

export function WinOverlay({ score, coinCount, timer, bestScore, onAgain, onMenu, t, lang }) {
  const timeBonus = Math.ceil(timer) * 10;
  const finalScore = score + timeBonus;

  return (
    <div className="overlay win" id="ov-win">
      <h2 style={{ fontSize: '30px' }}>{t.clear}</h2>
      <div className="scorecard" id="win-card">
        {t.score}&nbsp;&nbsp;<span className="v">{toKurdishNums(pad(finalScore), lang)}</span><br />
        {t.coins}&nbsp;&nbsp;<span className="v">{toKurdishNums(coinCount, lang)}</span><br />
        {t.time_bonus}&nbsp;&nbsp;<span className="v">+{toKurdishNums(timeBonus, lang)}</span><br />
        {t.best}&nbsp;&nbsp;<span className="v">{toKurdishNums(pad(Math.max(bestScore, finalScore)), lang)}</span>
      </div>
      <div className="row">
        <button className="btn" id="btn-again" onClick={onAgain}>
          {t.retry} ▶
        </button>
        <button className="btn ghost" id="btn-menu-win" onClick={onMenu}>
          {t.main_menu}
        </button>
      </div>
    </div>
  );
}
