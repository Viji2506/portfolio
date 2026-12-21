import React, { useEffect, useRef } from 'react';
import { portfolioData } from '../../data/portfolioData';
import AnimatedText from '../../components/AnimatedText/AnimatedText';
import { gsap } from '../../animations/gsapConfig';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { useCharacter } from '../../context/CharacterContext';

export default function About() {
  const sectionRef = useRef(null);
  const reducedMotion = useReducedMotion();
  const { triggerHoverReaction, clearHoverReaction } = useCharacter();

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.about-reveal',
        { y: 32, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 76%',
            once: true,
          },
        }
      );

      gsap.to('.about-parallax-tag', {
        y: -26,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      id="about"
      ref={sectionRef}
      data-section="about"
      className="relative z-20 rounded-t-[2.5rem] border-t border-[#E6CEC4] bg-[#FFF9F5] py-24 sm:rounded-t-[3.5rem] sm:py-32"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:items-start">
        {/* Left Breathing Stage for Desktop Kora + Tactile Editorial Stat Plaque */}
        <div className="lg:col-span-5 lg:pt-8">
          <div className="about-reveal relative rounded-[2rem] border border-[#E6CEC4] bg-[#F7EAE4]/70 p-6 sm:p-8 lg:mt-48">
            <span className="about-parallax-tag inline-block rounded-full bg-[#EA5148] px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-widest text-[#FFF9F5]">
              Engineering Philosophy
            </span>
            <p className="mt-4 font-serif text-2xl italic leading-snug text-[#29201E] sm:text-3xl">
              {portfolioData.about.philosophyQuote}
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {portfolioData.about.interests.map((item) => (
                <span
                  key={item}
                  onMouseEnter={() => triggerHoverReaction('curious', `Interested in ${item}`)}
                  onMouseLeave={() => clearHoverReaction('curious')}
                  className="cursor-default rounded-full border border-[#E5CDC3] bg-[#FFF9F5] px-3 py-1.5 text-xs font-semibold text-[#29201E] transition-colors hover:border-[#EA5148] hover:text-[#EA5148]"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Right Editorial Bio */}
        <div className="lg:col-span-7">
          <AnimatedText
            as="h2"
            text={portfolioData.about.headline}
            accentWord="intelligent"
            className="font-display text-3xl font-extrabold leading-[1.08] text-[#29201E] sm:text-5xl"
          />

          <div className="about-reveal mt-7 space-y-4 text-base leading-relaxed text-[#75615A] sm:text-lg">
            {portfolioData.about.paragraphs.map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
