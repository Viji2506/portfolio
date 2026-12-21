import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Download, Menu, X } from 'lucide-react';
import { portfolioData } from '../../data/portfolioData';
import { useCharacter } from '../../context/CharacterContext';
import { useReducedMotion } from '../../hooks/useReducedMotion';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { activeSection, setActiveSection, triggerHoverReaction, clearHoverReaction } = useCharacter();
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleNavClick = (e, id) => {
    e.preventDefault();
    setMobileOpen(false);
    setActiveSection(id);
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({
        behavior: reducedMotion ? 'auto' : 'smooth',
        block: 'start',
      });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled ? 'py-2.5 px-3 sm:px-6' : 'py-4 px-4 sm:px-8'
        }`}
      >
        <nav
          aria-label="Primary Navigation"
          className={`mx-auto flex max-w-7xl items-center justify-between rounded-full transition-all duration-500 ${
            scrolled
              ? 'border border-[#E5CDC3]/90 bg-[#FFF9F5]/92 px-4 py-2 shadow-studio backdrop-blur-md'
              : 'border border-transparent bg-[#F7EAE4]/70 px-3 py-2 backdrop-blur-sm'
          }`}
        >
          {/* Personal Monogram & Brand */}
          <a
            href="#home"
            onClick={(e) => handleNavClick(e, 'home')}
            onMouseEnter={() => triggerHoverReaction('greeting', 'Back to the top!')}
            onMouseLeave={() => clearHoverReaction()}
            className="group flex items-center gap-2.5 rounded-full pr-2 focus-visible:outline-none"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#EA5148] font-display text-xs font-extrabold tracking-tight text-[#FFF9F5] shadow-sm transition-transform duration-300 group-hover:rotate-[-8deg] group-hover:scale-105">
              {portfolioData.meta.monogram}
            </span>
            <span className="font-display text-sm font-bold tracking-tight text-[#29201E] sm:text-base">
              {portfolioData.personal.name}
            </span>
          </a>

          {/* Desktop Nav Items */}
          <ul className="hidden lg:flex items-center gap-0.5 rounded-full bg-[#F8DCD4]/55 p-1 border border-[#E6CEC4]/70">
            {portfolioData.navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.id} className="relative">
                  <a
                    href={`#${item.id}`}
                    onClick={(e) => handleNavClick(e, item.id)}
                    aria-current={isActive ? 'location' : undefined}
                    className={`relative z-10 block rounded-full px-3 py-1.5 text-xs font-semibold transition-colors duration-200 ${
                      isActive
                        ? 'text-[#FFF9F5]'
                        : 'text-[#5C4A44] hover:text-[#29201E]'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-pill"
                        transition={
                          reducedMotion
                            ? { duration: 0 }
                            : { type: 'spring', stiffness: 420, damping: 32 }
                        }
                        className="absolute inset-0 -z-10 rounded-full bg-[#29201E]"
                      />
                    )}
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>

          {/* Resume Download + Mobile Toggle */}
          <div className="flex items-center gap-2">
            <a
              href={portfolioData.personal.resumeUrl}
              download={portfolioData.personal.resumeFileName}
              onMouseEnter={() => triggerHoverReaction('excited', 'Grabbing the resume template!')}
              onMouseLeave={() => clearHoverReaction()}
              className="group inline-flex items-center gap-2 rounded-full bg-[#EA5148] px-4 py-2 text-xs font-bold text-[#FFF9F5] shadow-coral transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#C93A32] active:translate-y-0"
            >
              <span>Resume</span>
              <Download className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-y-0.5" />
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[#E5CDC3] bg-[#FFF9F5] text-[#29201E] transition-colors hover:border-[#EA5148] lg:hidden"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile Animated Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-nav-drawer"
            initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -16 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-x-3 top-20 z-50 rounded-3xl border border-[#E5CDC3] bg-[#FFF9F5]/98 p-5 shadow-studio backdrop-blur-lg lg:hidden"
          >
            <div className="mb-3 flex items-center justify-between border-b border-[#F0DDD5] pb-2.5">
              <span className="font-mono text-[11px] font-semibold uppercase tracking-widest text-[#75615A]">
                Explore Sections
              </span>
              <span className="font-mono text-[11px] text-[#EA5148]">
                {String(portfolioData.navItems.length).padStart(2, '0')} Stops
              </span>
            </div>
            <ul className="grid grid-cols-2 gap-2 sm:grid-cols-3">
              {portfolioData.navItems.map((item, idx) => {
                const isActive = activeSection === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      onClick={(e) => handleNavClick(e, item.id)}
                      className={`flex items-center justify-between rounded-2xl px-3.5 py-2.5 text-sm font-semibold transition-colors ${
                        isActive
                          ? 'bg-[#29201E] text-[#FFF9F5]'
                          : 'bg-[#F7EAE4]/70 text-[#29201E] hover:bg-[#F8DCD4]'
                      }`}
                    >
                      <span>{item.label}</span>
                      <span className="font-mono text-[10px] opacity-60">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
