import React from 'react';
import { ArrowUp } from 'lucide-react';
import { portfolioData } from '../../data/portfolioData';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { useCharacter } from '../../context/CharacterContext';

export default function Footer() {
  const reducedMotion = useReducedMotion();
  const { setActiveSection, setExpression } = useCharacter();

  const scrollToTop = () => {
    setActiveSection('home');
    setExpression('idle');
    window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
  };

  const handleLinkClick = (e, id) => {
    e.preventDefault();
    setActiveSection(id);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' });
    }
  };

  return (
    <footer className="relative z-20 bg-[#29201E] pt-16 pb-10 text-[#FFF9F5]">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-8 border-b border-white/10 pb-12 md:flex-row md:items-end">
          <div>
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#EA5148] font-display text-sm font-extrabold text-[#FFF9F5]">
                {portfolioData.meta.monogram}
              </span>
              <div>
                <p className="font-display text-2xl font-extrabold tracking-tight">
                  {portfolioData.personal.name}
                </p>
                <p className="font-mono text-xs text-[#F7C5B4]">{portfolioData.personal.role}</p>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="group inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-5 py-2.5 font-mono text-xs font-bold text-[#FFF9F5] transition-all hover:-translate-y-0.5 hover:border-[#EA5148] hover:bg-[#EA5148]"
            >
              <span>Back to Top</span>
              <ArrowUp className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5" />
            </button>
          </div>
        </div>

        <div className="mt-8 flex flex-col justify-between gap-4 text-xs text-[#B5A199] sm:flex-row sm:items-center">
          <div className="flex flex-wrap gap-x-5 gap-y-2">
            {portfolioData.navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => handleLinkClick(e, item.id)}
                className="transition-colors hover:text-[#FFF9F5]"
              >
                {item.label}
              </a>
            ))}
          </div>

          <p className="font-mono text-[11px]">
            © {new Date().getFullYear()} {portfolioData.personal.name} · Built with React, Three.js & GSAP
          </p>
        </div>
      </div>
    </footer>
  );
}
