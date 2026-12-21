import React, { useEffect, useRef } from 'react';
import { Briefcase } from 'lucide-react';
import { portfolioData } from '../../data/portfolioData';
import AnimatedText from '../../components/AnimatedText/AnimatedText';
import { gsap } from '../../animations/gsapConfig';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { useCharacter } from '../../context/CharacterContext';

export default function Experience() {
  const sectionRef = useRef(null);
  const reducedMotion = useReducedMotion();
  const { triggerHoverReaction, clearHoverReaction } = useCharacter();

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.exp-track-card',
        { y: 36, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.78,
          stagger: 0.16,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 74%',
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      id="experience"
      ref={sectionRef}
      data-section="experience"
      className="relative z-20 overflow-hidden bg-[#29201E] py-24 text-[#FFF9F5] sm:py-32"
    >
      {/* Subtle Warm Ambient Glow */}
      <div className="pointer-events-none absolute right-0 top-0 h-80 w-80 rounded-full bg-[#EA5148]/15 blur-3xl" aria-hidden="true" />

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 gap-12 px-5 sm:px-8 lg:grid-cols-12">
        {/* Left 4 Columns: Breathing Stage for Kora against Espresso Contrast */}
        <div className="lg:col-span-4">
          <AnimatedText
            as="h2"
            text={portfolioData.experience.headline}
            accentWord="internships"
            className="font-display text-3xl font-extrabold leading-tight text-[#FFF9F5] sm:text-4xl"
          />
        </div>

        {/* Right 8 Columns: Connected Experience Tracks */}
        <div className="space-y-6 lg:col-span-8">
          {portfolioData.experience.items.map((exp, idx) => (
            <article
              key={exp.id}
              onMouseEnter={() => triggerHoverReaction('excited', exp.role)}
              onMouseLeave={() => clearHoverReaction('excited')}
              className="exp-track-card group relative rounded-[2rem] border border-white/12 bg-[#342927] p-6 transition-all duration-300 hover:border-[#EA5148]/70 hover:bg-[#3A2E2B] sm:p-8"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#EA5148] text-[#FFF9F5]">
                    <Briefcase className="h-4 w-4" />
                  </span>
                  <span className="rounded-full bg-white/10 px-3 py-1 font-mono text-[11px] font-semibold text-[#F7C5B4]">
                    {exp.type}
                  </span>
                </div>
                <span className="font-mono text-xs text-[#D8C5BE]">{exp.duration}</span>
              </div>

              <div className="mt-5 flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-display text-xl font-bold text-[#FFF9F5] sm:text-2xl">
                  {exp.role}
                </h3>
                <span className="font-mono text-xs font-bold text-[#EA5148]">0{idx + 1}</span>
              </div>
              <p className="mt-1 text-sm font-semibold text-[#F7C5B4]">{exp.company}</p>

              <ul className="mt-5 space-y-2 border-t border-white/10 pt-4">
                {exp.responsibilities.map((resp) => (
                  <li key={resp} className="flex items-start gap-2.5 text-xs leading-relaxed text-[#E7D8D3] sm:text-sm">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#EA5148]" />
                    <span>{resp}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-4">
                <div className="flex flex-wrap gap-2">
                  {exp.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-white/15 bg-white/5 px-3 py-1 font-mono text-[11px] text-[#FFF9F5]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                {exp.outcome && (
                  <span className="font-mono text-[11px] text-[#F7C5B4]">{exp.outcome}</span>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
