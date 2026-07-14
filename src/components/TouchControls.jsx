import React, { useEffect } from 'react';

export default function TouchControls({ isVisible, onTouchStateChange, onShoot }) {
  useEffect(() => () => {
    onTouchStateChange('left', false);
    onTouchStateChange('right', false);
    onTouchStateChange('jump', false);
  }, []);

  if (!isVisible) return null;

  const handleStart = (key, e) => {
    e.preventDefault();
    e.currentTarget.setPointerCapture?.(e.pointerId);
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
          type="button"
          aria-label="Move left"
          onPointerDown={(e) => handleStart('left', e)}
          onPointerUp={(e) => handleEnd('left', e)}
          onPointerCancel={(e) => handleEnd('left', e)}
          onLostPointerCapture={(e) => handleEnd('left', e)}
          onContextMenu={(e) => e.preventDefault()}
        >
          ◀
        </button>
        <button
          className="tbtn"
          id="t-right"
          type="button"
          aria-label="Move right"
          onPointerDown={(e) => handleStart('right', e)}
          onPointerUp={(e) => handleEnd('right', e)}
          onPointerCancel={(e) => handleEnd('right', e)}
          onLostPointerCapture={(e) => handleEnd('right', e)}
          onContextMenu={(e) => e.preventDefault()}
        >
          ▶
        </button>
      </div>

      <div className="pad action-pad">
        <button
          className="tbtn"
          id="t-shoot"
          type="button"
          aria-label="Shoot"
          onPointerDown={(e) => { e.preventDefault(); onShoot(); }}
          onContextMenu={(e) => e.preventDefault()}
        >
          ★
        </button>

        <button
          className="tbtn"
          id="t-jump"
          type="button"
          aria-label="Jump"
          onPointerDown={(e) => handleStart('jump', e)}
          onPointerUp={(e) => handleEnd('jump', e)}
          onPointerCancel={(e) => handleEnd('jump', e)}
          onLostPointerCapture={(e) => handleEnd('jump', e)}
          onContextMenu={(e) => e.preventDefault()}
        >
          JUMP
        </button>
      </div>
    </div>
  );
}
