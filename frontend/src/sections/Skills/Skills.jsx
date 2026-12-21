import React, { useEffect, useRef, useState } from 'react';
import { Layers, Sparkles } from 'lucide-react';
import { portfolioData } from '../../data/portfolioData';
import AnimatedText from '../../components/AnimatedText/AnimatedText';
import { useCharacter } from '../../context/CharacterContext';
import { gsap } from '../../animations/gsapConfig';
import { useReducedMotion } from '../../hooks/useReducedMotion';

export default function Skills() {
  const sectionRef = useRef(null);
  const [activeCategoryId, setActiveCategoryId] = useState(portfolioData.skills.categories[0].id);
  const [showAll, setShowAll] = useState(false);
  const { triggerHoverReaction, clearHoverReaction } = useCharacter();
  const reducedMotion = useReducedMotion();

  const activeCategory =
    portfolioData.skills.categories.find((c) => c.id === activeCategoryId) ||
    portfolioData.skills.categories[0];

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.skill-cluster-panel',
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 75%',
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  // Kinetic node re-entrance when switching category
  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;
    const nodes = sectionRef.current.querySelectorAll('.constellation-node');
    if (!nodes.length) return;
    gsap.fromTo(
      nodes,
      { scale: 0.84, opacity: 0, y: 12 },
      { scale: 1, opacity: 1, y: 0, duration: 0.45, stagger: 0.05, ease: 'back.out(1.4)' }
    );
  }, [activeCategoryId, showAll, reducedMotion]);

  return (
    <section
      id="skills"
      ref={sectionRef}
      data-section="skills"
      className="relative z-20 overflow-hidden bg-[#F8DCD4] py-24 sm:py-32"
    >
      {/* Decorative Constellation Rings */}
      <div className="pointer-events-none absolute -left-24 top-1/2 -translate-y-1/2 opacity-30" aria-hidden="true">
        <svg width="420" height="420" viewBox="0 0 420 420" fill="none">
          <circle cx="210" cy="210" r="190" stroke="#EA5148" strokeWidth="1" strokeDasharray="5 8" />
          <circle cx="210" cy="210" r="125" stroke="#29201E" strokeWidth="1" strokeDasharray="3 6" />
        </svg>
      </div>

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
          {/* Left 8 Columns: Interactive Skill Constellation */}
          <div className="lg:col-span-8">
            <AnimatedText
              as="h2"
              text={portfolioData.skills.headline}
              accentWord="MERN"
              className="font-display text-3xl font-extrabold leading-tight text-[#29201E] sm:text-5xl"
            />

            {/* Category Pills + View All Toggle */}
            <div className="mt-8 flex flex-wrap items-center gap-2">
              {portfolioData.skills.categories.map((cat) => {
                const selected = !showAll && cat.id === activeCategoryId;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => {
                      setShowAll(false);
                      setActiveCategoryId(cat.id);
                      triggerHoverReaction('excited', `Exploring ${cat.label}`);
                    }}
                    className={`rounded-full px-4 py-2 text-xs font-bold transition-all duration-200 ${
                      selected
                        ? 'bg-[#29201E] text-[#FFF9F5] shadow-studio'
                        : 'bg-[#FFF9F5]/85 text-[#29201E] hover:bg-[#FFF9F5] hover:text-[#EA5148]'
                    }`}
                  >
                    {cat.label}
                  </button>
                );
              })}
              <button
                type="button"
                onClick={() => setShowAll((v) => !v)}
                className={`inline-flex items-center gap-1.5 rounded-full border px-4 py-2 font-mono text-xs font-semibold transition-all ${
                  showAll
                    ? 'border-[#EA5148] bg-[#EA5148] text-[#FFF9F5]'
                    : 'border-[#29201E]/25 bg-transparent text-[#29201E] hover:border-[#29201E]'
                }`}
              >
                <Layers className="h-3.5 w-3.5" />
                <span>{showAll ? 'Focus Cluster' : 'All Clusters'}</span>
              </button>
            </div>

            {/* Kinetic Constellation Canvas */}
            {!showAll ? (
              <div className="skill-cluster-panel relative mt-8 overflow-hidden rounded-[2rem] border border-[#E6CEC4] bg-[#FFF9F5] p-6 shadow-studio sm:p-8">
                {/* Subtle SVG connecting lines */}
                <svg
                  className="pointer-events-none absolute inset-0 h-full w-full opacity-25"
                  aria-hidden="true"
                >
                  <line x1="15%" y1="30%" x2="50%" y2="50%" stroke="#EA5148" strokeWidth="1.5" strokeDasharray="4 4" />
                  <line x1="82%" y1="28%" x2="50%" y2="50%" stroke="#EA5148" strokeWidth="1.5" strokeDasharray="4 4" />
                  <line x1="25%" y1="78%" x2="50%" y2="50%" stroke="#29201E" strokeWidth="1.2" strokeDasharray="4 4" />
                  <line x1="76%" y1="76%" x2="50%" y2="50%" stroke="#29201E" strokeWidth="1.2" strokeDasharray="4 4" />
                </svg>

                <div className="relative z-10 flex flex-col justify-between gap-4 border-b border-[#F2E2DB] pb-5 sm:flex-row sm:items-center">
                  <div>
                    <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#EA5148]">
                      Active Orbit
                    </span>
                    <h3 className="mt-1 font-display text-2xl font-bold text-[#29201E]">
                      {activeCategory.label}
                    </h3>
                  </div>
                  <p className="max-w-xs text-xs leading-relaxed text-[#75615A]">
                    {activeCategory.description}
                  </p>
                </div>

                <div className="relative z-10 mt-7 flex flex-wrap gap-3.5">
                  {activeCategory.items.map((skill, idx) => (
                    <div
                      key={skill.name}
                      onMouseEnter={() =>
                        triggerHoverReaction('excited', `${skill.name} — ${skill.tag}`)
                      }
                      onMouseLeave={() => clearHoverReaction('excited')}
                      className="constellation-node group relative flex cursor-default items-center gap-3 rounded-2xl border border-[#E6CEC4] bg-[#F7EAE4]/60 px-4 py-3 transition-all duration-300 hover:-translate-y-1 hover:border-[#EA5148] hover:bg-[#FFF9F5] hover:shadow-pill"
                    >
                      <span
                        className="flex h-8 w-8 items-center justify-center rounded-xl font-mono text-xs font-bold text-[#FFF9F5] transition-transform duration-300 group-hover:rotate-6"
                        style={{ backgroundColor: activeCategory.accent }}
                      >
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <div>
                        <div className="font-display text-sm font-bold text-[#29201E]">
                          {skill.name}
                        </div>
                        <div className="font-mono text-[11px] text-[#75615A]">{skill.tag}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {portfolioData.skills.categories.map((cat) => (
                  <div
                    key={cat.id}
                    className="constellation-node rounded-3xl border border-[#E6CEC4] bg-[#FFF9F5] p-5 shadow-sm"
                  >
                    <div className="flex items-center justify-between">
                      <h3 className="font-display text-base font-bold text-[#29201E]">
                        {cat.label}
                      </h3>
                      <Sparkles className="h-4 w-4 text-[#EA5148]" />
                    </div>
                    <div className="mt-3.5 flex flex-wrap gap-2">
                      {cat.items.map((skill) => (
                        <span
                          key={skill.name}
                          onMouseEnter={() =>
                            triggerHoverReaction('excited', `${skill.name} (${cat.label})`)
                          }
                          onMouseLeave={() => clearHoverReaction('excited')}
                          className="rounded-full border border-[#E6CEC4] bg-[#F7EAE4]/70 px-3 py-1 text-xs font-semibold text-[#29201E] transition-colors hover:border-[#EA5148]"
                        >
                          {skill.name}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Right 4 Columns: Breathing Stage for Persistent Kora */}
          <div className="hidden lg:col-span-4 lg:block" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}
