import React, { useEffect, useRef } from 'react';
import { ArrowUpRight, Github, Linkedin, Mail } from 'lucide-react';
import { portfolioData } from '../../data/portfolioData';
import AnimatedText from '../../components/AnimatedText/AnimatedText';
import { CharacterCanvas } from '../../components/Character3D/CharacterStage';
import { gsap } from '../../animations/gsapConfig';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { useMediaQuery } from '../../hooks/useMediaQuery';
import { useCharacter } from '../../context/CharacterContext';

const CONTACT_ICONS = {
  github: Github,
  linkedin: Linkedin,
  mail: Mail,
};

export default function Contact() {
  const sectionRef = useRef(null);
  const reducedMotion = useReducedMotion();
  const isDesktop = useMediaQuery('(min-width: 1024px)');
  const { triggerHoverReaction, clearHoverReaction } = useCharacter();

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.contact-reveal',
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 76%',
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <div className="bg-[#29201E]">
      <section
        id="contact"
        ref={sectionRef}
        data-section="contact"
        className="relative z-20 rounded-t-[2.5rem] border-t border-[#E6CEC4] bg-[#FFF9F5] py-24 sm:rounded-t-[3.5rem] sm:py-32"
      >
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:items-center">
          {/* Left 7 Columns: Headline & 3 Direct Hyperlinks */}
          <div className="lg:col-span-7">
            <AnimatedText
              as="h2"
              text={portfolioData.contact.headline}
              accentWord="great"
              className="font-display text-3xl font-extrabold leading-tight text-[#29201E] sm:text-5xl"
            />

            <div className="mt-10 divide-y divide-[#E6CEC4] border-y border-[#E6CEC4]">
              {portfolioData.personal.socials.map((item) => {
                const Icon = CONTACT_ICONS[item.id] || Mail;
                const isExternal = item.url.startsWith('http');

                return (
                  <a
                    key={item.id}
                    href={item.url}
                    target={isExternal ? '_blank' : undefined}
                    rel={isExternal ? 'noreferrer noopener' : undefined}
                    onMouseEnter={() => triggerHoverReaction('greeting', item.label)}
                    onMouseLeave={() => clearHoverReaction('greeting')}
                    className="contact-reveal group flex items-center justify-between gap-4 py-6 px-3 transition-colors duration-300 hover:bg-[#F7EAE4]/60"
                  >
                    <div className="flex items-center gap-4">
                      <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-[#E5CDC3] bg-[#F7EAE4] text-[#EA5148] transition-all duration-300 group-hover:scale-105 group-hover:border-[#EA5148] group-hover:bg-[#EA5148] group-hover:text-[#FFF9F5]">
                        <Icon className="h-5 w-5" />
                      </span>
                      <div>
                        <span className="block font-display text-xl font-bold text-[#29201E] transition-colors group-hover:text-[#EA5148] sm:text-2xl">
                          {item.label}
                        </span>
                        <span className="block font-mono text-xs text-[#75615A] sm:text-sm">
                          {item.handle}
                        </span>
                      </div>
                    </div>

                    <ArrowUpRight className="h-5 w-5 shrink-0 text-[#75615A] transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-[#EA5148]" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Right 5 Columns: Kora Stage (Mobile inline / Desktop open stage) */}
          <div className="lg:col-span-5">
            {!isDesktop && (
              <div className="mx-auto h-[290px] w-full max-w-[340px] rounded-[2rem] border border-[#E6CEC4] bg-gradient-to-b from-[#F7EAE4] to-[#F8DCD4]">
                <CharacterCanvas mode="inline" overrideExpression="greeting" dprRange={[1, 1.35]} />
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
