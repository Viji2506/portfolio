import React, { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from '../../hooks/useReducedMotion';

export default function CustomCursor() {
  const ringRef = useRef(null);
  const dotRef = useRef(null);
  const [enabled, setEnabled] = useState(false);
  const [hoverText, setHoverText] = useState('');
  const [cursorVariant, setCursorVariant] = useState('default'); // 'default' | 'interactive' | 'project'
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (typeof window === 'undefined' || reducedMotion) {
      setEnabled(false);
      return;
    }
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    if (!finePointer) {
      setEnabled(false);
      return;
    }
    setEnabled(true);

    const pos = { x: -100, y: -100 };
    const ring = { x: -100, y: -100 };
    let rafId = null;

    const onMove = (e) => {
      pos.x = e.clientX;
      pos.y = e.clientY;
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0)`;
      }
      const interactive = e.target?.closest?.(
        'a, button, input, textarea, [data-cursor]'
      );
      if (interactive) {
        const mode = interactive.getAttribute('data-cursor') || 'interactive';
        const label = interactive.getAttribute('data-cursor-label') || '';
        setCursorVariant(mode);
        setHoverText(label);
      } else {
        setCursorVariant('default');
        setHoverText('');
      }
    };

    const tick = () => {
      ring.x += (pos.x - ring.x) * 0.18;
      ring.y += (pos.y - ring.y) * 0.18;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ring.x}px, ${ring.y}px, 0)`;
      }
      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    rafId = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('pointermove', onMove);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [reducedMotion]);

  if (!enabled) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[70] hidden lg:block" aria-hidden="true">
      <div
        ref={ringRef}
        className={`-ml-5 -mt-5 flex h-10 w-10 items-center justify-center rounded-full border transition-[width,height,margin,background-color,border-color] duration-200 ${
          cursorVariant === 'project'
            ? '-ml-10 -mt-10 h-20 w-20 border-[#EA5148] bg-[#EA5148]/15 backdrop-blur-[1px]'
            : cursorVariant === 'interactive'
              ? '-ml-6 -mt-6 h-12 w-12 border-[#EA5148]/80 bg-[#EA5148]/10'
              : 'border-[#29201E]/35 bg-transparent'
        }`}
      >
        {hoverText && (
          <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#29201E]">
            {hoverText}
          </span>
        )}
      </div>
      <div
        ref={dotRef}
        className={`-ml-1 -mt-1 h-2 w-2 rounded-full transition-transform duration-150 ${
          cursorVariant !== 'default' ? 'scale-0 bg-[#EA5148]' : 'scale-100 bg-[#EA5148]'
        }`}
      />
    </div>
  );
}
