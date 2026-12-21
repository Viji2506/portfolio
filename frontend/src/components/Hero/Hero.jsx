import React, { useEffect, useRef } from 'react';
import { ArrowDown, ArrowUpRight, Sparkles } from 'lucide-react';
import { portfolioData } from '../../data/portfolioData';
import AnimatedText from '../AnimatedText/AnimatedText';
import StudioButton from '../Buttons/StudioButton';
import { CharacterCanvas } from '../Character3D/CharacterStage';
import { useCharacter, EXPRESSIONS, EXPRESSION_META } from '../../context/CharacterContext';
import { gsap } from '../../animations/gsapConfig';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { useMediaQuery } from '../../hooks/useMediaQuery';

export default function Hero() {
  const sectionRef = useRef(null);
  const floatBadgesRef = useRef(null);
  const { expression, setExpression } = useCharacter();
  const reducedMotion = useReducedMotion();
  const isDesktop = useMediaQuery('(min-width: 1024px)');

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.hero-stagger',
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.09,
          delay: 0.15,
          ease: 'power3.out',
        }
      );

      gsap.fromTo(
        '.hero-float-pill',
        { scale: 0.85, opacity: 0, y: 18 },
        {
          scale: 1,
          opacity: 1,
          y: 0,
          duration: 0.75,
          stagger: 0.12,
          delay: 0.45,
          ease: 'back.out(1.6)',
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="home"
      ref={sectionRef}
      data-section="home"
      className="relative min-h-[100svh] overflow-hidden bg-[#F7EAE4] pt-28 pb-16 sm:pt-32 lg:flex lg:items-center lg:pt-24 lg:pb-12"
    >
      {/* Layered Warm Organic Backdrop Shapes */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="absolute -right-28 top-16 h-[460px] w-[460px] rounded-full bg-[#F8DCD4] opacity-85 blur-[2px] lg:h-[620px] lg:w-[620px]" />
        <div className="absolute -left-24 bottom-10 h-72 w-72 rounded-full bg-[#F7C5B4]/45" />
        <svg
          className="absolute right-[8%] top-[18%] hidden h-64 w-64 text-[#EA5148]/15 lg:block"
          viewBox="0 0 200 200"
          fill="none"
        >
          <circle cx="100" cy="100" r="92" stroke="currentColor" strokeWidth="1.5" strokeDasharray="6 8" />
        </svg>
      </div>

      {/* Desktop 3D Mascot Rig Badge — Top-Right Corner of Screen */}
      {isDesktop && (
        <div
          className="hero-float-pill pointer-events-none absolute right-6 top-24 z-30 hidden rounded-2xl border border-[#E5CDC3] bg-[#FFF9F5]/95 px-4 py-2.5 shadow-pill backdrop-blur-sm lg:block"
          aria-hidden="true"
        >
          <span className="block font-mono text-[10px] font-bold uppercase tracking-widest text-[#EA5148]">
            3D Mascot Rig
          </span>
          <span className="text-xs font-semibold text-[#29201E]">
            Cursor-tracked & Scroll-reactive
          </span>
        </div>
      )}

      <div className="relative z-20 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:gap-8">
        {/* Left Editorial Column */}
        <div className="lg:col-span-7">
          <div className="hero-stagger mb-5 flex flex-wrap items-center gap-2.5">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#E5CDC3] bg-[#FFF9F5] px-3.5 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#29201E] shadow-sm">
              <span className="h-2 w-2 rounded-full bg-[#EA5148]" />
              {portfolioData.personal.heroBadge}
            </span>
            <span className="rounded-full bg-[#F8DCD4] px-3 py-1 font-mono text-[11px] font-medium text-[#75615A]">
              Editable Starter Template
            </span>
          </div>

          <p className="hero-stagger mb-3 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#EA5148] sm:text-sm">
            {portfolioData.personal.name} · {portfolioData.personal.role}
          </p>

          <h1 className="font-display text-4xl font-extrabold leading-[1.02] tracking-tight text-[#29201E] sm:text-6xl xl:text-[4.65rem]">
            <AnimatedText
              as="span"
              text={portfolioData.personal.heroHeadlineLines[0]}
              accentWord={portfolioData.personal.heroAccentWord}
              immediate
              delay={0.05}
              className="block"
            />
            <AnimatedText
              as="span"
              text={portfolioData.personal.heroHeadlineLines[1]}
              immediate
              delay={0.18}
              className="block"
            />
            <AnimatedText
              as="span"
              text={portfolioData.personal.heroHeadlineLines[2]}
              immediate
              delay={0.3}
              className="block"
            />
          </h1>

          <p className="hero-stagger mt-6 max-w-xl text-base leading-relaxed text-[#75615A] sm:text-lg">
            {portfolioData.personal.shortBio}
          </p>

          {/* Primary CTAs */}
          <div className="hero-stagger mt-8 flex flex-wrap items-center gap-3.5">
            <StudioButton
              variant="primary"
              onClick={() => scrollToSection('projects')}
              reactionExpression="excited"
              reactionText="Let’s inspect the projects!"
            >
              <span>View Projects</span>
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </StudioButton>

            <StudioButton
              variant="secondary"
              onClick={() => scrollToSection('contact')}
              reactionExpression="greeting"
              reactionText="Say hello anytime!"
            >
              <span>Contact Me</span>
            </StudioButton>
          </div>

          {/* Interactive Mascot Expression Strip */}
          <div className="hero-stagger mt-9 border-t border-[#E6CEC4] pt-5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="mr-1 inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#75615A]">
                <Sparkles className="h-3.5 w-3.5 text-[#EA5148]" />
                Play with Kora:
              </span>
              {EXPRESSIONS.map((expr) => {
                const active = expression === expr;
                return (
                  <button
                    key={expr}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setExpression(expr, null, true)}
                    className={`rounded-full px-3.5 py-1.5 font-mono text-[11px] font-semibold transition-all duration-200 active:scale-95 ${
                      active
                        ? 'scale-105 bg-[#EA5148] text-[#FFF9F5] shadow-coral ring-2 ring-[#EA5148]/25'
                        : 'bg-[#FFF9F5]/90 text-[#75615A] hover:-translate-y-0.5 hover:bg-[#F8DCD4] hover:text-[#29201E]'
                    }`}
                  >
                    {EXPRESSION_META[expr].label}
                  </button>
                );
              })}
            </div>
            <p className="mt-2 font-mono text-[11px] text-[#75615A]" aria-live="polite">
              Current state: <span className="font-bold text-[#29201E]">{EXPRESSION_META[expression]?.label}</span> — {EXPRESSION_META[expression]?.hint}
            </p>
          </div>
        </div>

        {/* Right 3D Stage Zone */}
        <div ref={floatBadgesRef} className="relative lg:col-span-5">
          {/* Mobile / Tablet Dedicated 3D Stage */}
          {!isDesktop && (
            <div className="relative mx-auto h-[320px] w-full max-w-[380px] rounded-[2.25rem] border border-[#E5CDC3] bg-gradient-to-b from-[#FFF9F5] to-[#F8DCD4]/70 shadow-studio sm:h-[380px]">
              <CharacterCanvas mode="inline" dprRange={[1, 1.35]} />
              <div className="pointer-events-none absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full bg-[#FFF9F5]/90 px-3.5 py-1 font-mono text-[11px] font-semibold text-[#29201E] shadow-sm">
                Kora · Interactive 3D Mascot
              </div>
            </div>
          )}

          {/* Desktop Open 3D Stage Breathing Room */}
          {isDesktop && <div className="relative hidden h-[480px] w-full lg:block" aria-hidden="true" />}
        </div>
      </div>

      {/* Scroll Cue */}
      <button
        type="button"
        onClick={() => scrollToSection('about')}
        aria-label="Scroll down to About section"
        className="hero-stagger absolute bottom-6 left-1/2 z-20 hidden -translate-x-1/2 items-center gap-2 rounded-full border border-[#E5CDC3] bg-[#FFF9F5]/90 px-4 py-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#29201E] shadow-sm transition-transform hover:-translate-y-0.5 sm:inline-flex"
      >
        <span>Scroll Story</span>
        <ArrowDown className="h-3.5 w-3.5 text-[#EA5148]" />
      </button>
    </section>
  );
}
