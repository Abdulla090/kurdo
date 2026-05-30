import React from 'react';

export default function TouchControls({ isVisible, onTouchStateChange, onShoot }) {
  if (!isVisible) return null;

  const handleStart = (key, e) => {
    e.preventDefault();
    onTouchStateChange(key, true);
  };

  const handleEnd = (key, e) => {
    e.preventDefault();
    onTouchStateChange(key, false);
  };

  return (
    <div id="touch" className="show">
      <div className="pad">
        <button
          className="tbtn"
          id="t-left"
          onTouchStart={(e) => handleStart('left', e)}
          onTouchEnd={(e) => handleEnd('left', e)}
          onTouchCancel={(e) => handleEnd('left', e)}
          onMouseDown={(e) => { e.preventDefault(); onTouchStateChange('left', true); }}
          onMouseUp={(e) => { e.preventDefault(); onTouchStateChange('left', false); }}
          onMouseLeave={(e) => { e.preventDefault(); onTouchStateChange('left', false); }}
        >
          ◀
        </button>
        <button
          className="tbtn"
          id="t-right"
          onTouchStart={(e) => handleStart('right', e)}
          onTouchEnd={(e) => handleEnd('right', e)}
          onTouchCancel={(e) => handleEnd('right', e)}
          onMouseDown={(e) => { e.preventDefault(); onTouchStateChange('right', true); }}
          onMouseUp={(e) => { e.preventDefault(); onTouchStateChange('right', false); }}
          onMouseLeave={(e) => { e.preventDefault(); onTouchStateChange('right', false); }}
        >
          ▶
        </button>
      </div>

      <button
        className="tbtn"
        id="t-shoot"
        onTouchStart={(e) => { e.preventDefault(); onShoot(); }}
        onMouseDown={(e) => { e.preventDefault(); onShoot(); }}
      >
        ★
      </button>

      <button
        className="tbtn"
        id="t-jump"
        onTouchStart={(e) => handleStart('jump', e)}
        onTouchEnd={(e) => handleEnd('jump', e)}
        onTouchCancel={(e) => handleEnd('jump', e)}
        onMouseDown={(e) => { e.preventDefault(); onTouchStateChange('jump', true); }}
        onMouseUp={(e) => { e.preventDefault(); onTouchStateChange('jump', false); }}
        onMouseLeave={(e) => { e.preventDefault(); onTouchStateChange('jump', false); }}
      >
        JUMP
      </button>
    </div>
  );
}
