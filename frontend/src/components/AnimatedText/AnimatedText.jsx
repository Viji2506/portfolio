import React, { useEffect, useRef } from 'react';
import { gsap } from '../../animations/gsapConfig';
import { useReducedMotion } from '../../hooks/useReducedMotion';

/**
 * Editorial masked word/line reveal.
 * Renders real accessible text while animating inner spans via GSAP ScrollTrigger.
 */
export default function AnimatedText({
  text,
  as: Tag = 'h2',
  className = '',
  accentWord = null,
  immediate = false,
  delay = 0,
}) {
  const containerRef = useRef(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const el = containerRef.current;
    if (!el || reducedMotion) return;

    const words = el.querySelectorAll('.anim-word');
    if (!words.length) return;

    const ctx = gsap.context(() => {
      if (immediate) {
        gsap.fromTo(
          words,
          { yPercent: 115, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 0.85,
            stagger: 0.045,
            delay,
            ease: 'power4.out',
          }
        );
      } else {
        gsap.fromTo(
          words,
          { yPercent: 110, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 0.78,
            stagger: 0.04,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 86%',
              once: true,
            },
          }
        );
      }
    }, containerRef);

    return () => ctx.revert();
  }, [immediate, delay, reducedMotion, text]);

  const tokens = text.split(' ');

  return (
    <Tag ref={containerRef} className={className} aria-label={text}>
      {tokens.map((word, idx) => {
        const clean = word.replace(/[^a-zA-Z0-9]/g, '').toLowerCase();
        const isAccent = accentWord && clean === accentWord.toLowerCase();
        return (
          <span key={`${word}-${idx}`} className="reveal-mask mr-[0.26em] last:mr-0">
            <span
              className={`anim-word inline-block will-change-transform ${
                isAccent ? 'font-serif italic font-normal text-[#EA5148]' : ''
              }`}
            >
              {word}
            </span>
          </span>
        );
      })}
    </Tag>
  );
}
