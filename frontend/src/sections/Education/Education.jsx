import React, { useEffect, useRef } from 'react';
import { GraduationCap } from 'lucide-react';
import { portfolioData } from '../../data/portfolioData';
import AnimatedText from '../../components/AnimatedText/AnimatedText';
import { gsap } from '../../animations/gsapConfig';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { useCharacter } from '../../context/CharacterContext';

export default function Education() {
  const sectionRef = useRef(null);
  const lineRef = useRef(null);
  const reducedMotion = useReducedMotion();
  const { triggerHoverReaction, clearHoverReaction } = useCharacter();

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      if (lineRef.current) {
        const len = lineRef.current.getTotalLength();
        gsap.set(lineRef.current, { strokeDasharray: len, strokeDashoffset: len });
        gsap.to(lineRef.current, {
          strokeDashoffset: 0,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 65%',
            end: 'bottom 75%',
            scrub: 0.7,
          },
        });
      }

      gsap.fromTo(
        '.edu-milestone',
        { x: -28, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.75,
          stagger: 0.18,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 72%',
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      id="education"
      ref={sectionRef}
      data-section="education"
      className="relative z-20 rounded-t-[2.5rem] border-t border-[#E6CEC4] bg-[#FFF9F5] py-24 sm:rounded-t-[3.5rem] sm:py-32"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-5 sm:px-8 lg:grid-cols-12">
        {/* Left 8 Columns: Drawn Timeline */}
        <div className="lg:col-span-8">
          <AnimatedText
            as="h2"
            text={portfolioData.education.headline}
            accentWord="Engineering"
            className="font-display text-3xl font-extrabold leading-tight text-[#29201E] sm:text-5xl"
          />

          <div className="relative mt-12 pl-10 sm:pl-14">
            {/* Animated Vertical SVG Timeline Spine */}
            <svg
              className="pointer-events-none absolute left-2.5 top-2 h-[calc(100%-1rem)] w-4 sm:left-4"
              viewBox="0 0 16 400"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <line
                x1="8"
                y1="0"
                x2="8"
                y2="400"
                stroke="#E6CEC4"
                strokeWidth="2"
                strokeDasharray="4 6"
              />
              <line
                ref={lineRef}
                x1="8"
                y1="0"
                x2="8"
                y2="400"
                stroke="#EA5148"
                strokeWidth="2.5"
              />
            </svg>

            <div className="space-y-10">
              {portfolioData.education.items.map((edu) => (
                <div
                  key={edu.id}
                  onMouseEnter={() => triggerHoverReaction('curious', edu.degree)}
                  onMouseLeave={() => clearHoverReaction('curious')}
                  className="edu-milestone group relative rounded-3xl border border-[#E6CEC4] bg-[#F7EAE4]/55 p-6 transition-all duration-300 hover:border-[#EA5148] hover:bg-[#FFF9F5] hover:shadow-pill sm:p-8"
                >
                  {/* Timeline Node Marker */}
                  <span className="absolute -left-[2.65rem] top-8 flex h-7 w-7 items-center justify-center rounded-full border-2 border-[#EA5148] bg-[#FFF9F5] text-[#EA5148] transition-transform duration-300 group-hover:scale-110 sm:-left-[3.3rem]">
                    <GraduationCap className="h-3.5 w-3.5" />
                  </span>

                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded-full bg-[#29201E] px-3.5 py-1 font-mono text-xs font-bold text-[#FFF9F5]">
                      {edu.period}
                    </span>
                    <span className="font-mono text-xs font-semibold text-[#EA5148]">
                      {edu.score}
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-xl font-bold text-[#29201E] sm:text-2xl">
                    {edu.degree}
                  </h3>
                  <p className="mt-1 text-sm font-semibold text-[#5D4C46]">{edu.institution}</p>
                  <p className="font-mono text-xs text-[#75615A]">{edu.department}</p>

                  <ul className="mt-4 space-y-1.5 border-t border-[#E6CEC4]/70 pt-4">
                    {edu.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-xs leading-relaxed text-[#75615A] sm:text-sm">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#EA5148]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right 4 Columns: Breathing Room for Desktop Kora */}
        <div className="hidden lg:col-span-4 lg:block" aria-hidden="true" />
      </div>
    </section>
  );
}
