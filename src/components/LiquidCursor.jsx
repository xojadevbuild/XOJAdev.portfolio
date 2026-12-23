import { useEffect, useRef } from 'react';

export default function LiquidCursor() {
  const dropletRef = useRef(null);
  const coreRef = useRef(null);

  useEffect(() => {
    const fine = window.matchMedia('(pointer: fine)').matches;
    if (!fine) return undefined;

    let tx = window.innerWidth / 2;
    let ty = window.innerHeight / 2;
    let cx = tx;
    let cy = ty;
    let vx = 0;
    let vy = 0;
    let rafId = 0;
    let lastMode = 'default';
    let lastTarget = null;

    const onMove = (e) => {
      tx = e.clientX;
      ty = e.clientY;
      if (coreRef.current) {
        coreRef.current.style.transform = `translate3d(${tx}px, ${ty}px, 0)`;
      }
      if (e.target !== lastTarget) {
        lastTarget = e.target;
        const hit = e.target?.closest?.('[data-liquid]');
        const nextMode = hit ? hit.getAttribute('data-liquid') || 'default' : 'default';
        if (nextMode !== lastMode && dropletRef.current) {
          lastMode = nextMode;
          dropletRef.current.className = `lq-cursor-droplet mode-${nextMode}`;
        }
      }
    };

    const tick = () => {
      const dx = tx - cx;
      const dy = ty - cy;
      vx = dx * 0.22;
      vy = dy * 0.22;
      cx += vx;
      cy += vy;

      if (dropletRef.current && (Math.abs(dx) > 0.1 || Math.abs(dy) > 0.1)) {
        const speed = Math.min(14, Math.hypot(vx, vy));
        const angle = Math.atan2(vy, vx) * (180 / Math.PI);
        const sx = 1 + speed * 0.012;
        const sy = 1 - speed * 0.007;
        dropletRef.current.style.transform = `translate3d(${cx}px, ${cy}px, 0) rotate(${angle}deg) scale(${sx}, ${sy})`;
      }
      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    rafId = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('pointermove', onMove);
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <>
      <div className="lq-cursor-core" ref={coreRef} aria-hidden="true" />
      <div className="lq-cursor-droplet mode-default" ref={dropletRef} aria-hidden="true">
        <span className="lq-cursor-glare" />
      </div>
    </>
  );
}
