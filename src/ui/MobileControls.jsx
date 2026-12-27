import React, { useState, useRef, useEffect } from 'react';

export function MobileControls({ joystickRef, onInteract }) {
  const [isTouch, setIsTouch] = useState(false);
  const [knob, setKnob] = useState({ x: 0, y: 0 });
  const padRef = useRef();

  useEffect(() => {
    const check = () => setIsTouch('ontouchstart' in window || window.innerWidth <= 820);
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  if (!isTouch) return null;

  const updateStick = (clientX, clientY) => {
    const rect = padRef.current?.getBoundingClientRect();
    if (!rect) return;
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const maxR = rect.width * 0.36;
    let dx = clientX - cx;
    let dy = clientY - cy;
    const d = Math.hypot(dx, dy);
    if (d > maxR) {
      dx = (dx / d) * maxR;
      dy = (dy / d) * maxR;
    }
    setKnob({ x: dx, y: dy });
    joystickRef.current = { x: dx / maxR, y: dy / maxR };
  };

  const resetStick = () => {
    setKnob({ x: 0, y: 0 });
    joystickRef.current = { x: 0, y: 0 };
  };

  return (
    <>
      <div
        ref={padRef}
        className="mobile-joystick"
        onTouchStart={(e) => updateStick(e.touches[0].clientX, e.touches[0].clientY)}
        onTouchMove={(e) => updateStick(e.touches[0].clientX, e.touches[0].clientY)}
        onTouchEnd={resetStick}
        onTouchCancel={resetStick}
      >
        <div
          className="mobile-knob"
          style={{ transform: `translate(${knob.x}px, ${knob.y}px)` }}
        />
      </div>

      <button className="mobile-interact-btn" onClick={onInteract}>
        TAP<br />ACT
      </button>
    </>
  );
}
