import React from 'react';

export function toKurdishNums(val, lang) {
  if (lang !== 'ku') return String(val);
  const kurdishDigits = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];
  return String(val).replace(/[0-9]/g, (w) => kurdishDigits[+w]);
}

export default function HUD({
  score,
  coinCount,
  timer,
  hp,
  maxHp,
  lives,
  t,
  lang
}) {
  const pad = (n, len = 6) => {
    return ('000000' + Math.floor(n)).slice(-len);
  };

  const renderHearts = () => {
    const hearts = [];
    for (let i = 0; i < maxHp; i++) {
      const isFull = i < hp;
      hearts.push(
        <div
          key={i}
          className={`hud-heart ${isFull ? 'full' : 'empty'}`}
          title={isFull ? 'Heart' : 'Empty Heart'}
        />
      );
    }
    return hearts;
  };

  return (
    <div className="react-hud">
      <div className="hud-group">
        <div className="hud-item hud-score" title="Score">
          {t.score.toUpperCase()} <span className="v">{toKurdishNums(pad(score), lang)}</span>
        </div>
        <div className="hud-item hud-coins" title="Coins">
          <span className="hud-coin-icon" />
          <span className="v">×{toKurdishNums(pad(coinCount, 2), lang)}</span>
        </div>
      </div>

      <div className="hud-item hud-time" title="Time Remaining">
        {t.time.toUpperCase()} <span className="v">{toKurdishNums(pad(Math.ceil(timer), 3), lang)}</span>
      </div>

      <div className="hud-group">
        <div className="hud-item hud-health" style={{ gap: '3px' }} title="Health Points">
          {renderHearts()}
        </div>
        <div className="hud-item hud-lives" title="Lives">
          <div className="hud-life-icon" />
          <span className="v">×{toKurdishNums(lives, lang)}</span>
        </div>
      </div>
    </div>
  );
}
