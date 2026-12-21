import React, { useEffect } from 'react';
import { CharacterProvider, useCharacter } from './context/CharacterContext';
import { initGlobalScrollChoreography } from './animations/scrollAnimations';
import { useReducedMotion } from './hooks/useReducedMotion';
import Navbar from './components/Navbar/Navbar';
import ScrollProgress from './components/ScrollProgress/ScrollProgress';
import CustomCursor from './components/CustomCursor/CustomCursor';
import CharacterStage from './components/Character3D/CharacterStage';
import Hero from './components/Hero/Hero';
import About from './sections/About/About';
import Skills from './sections/Skills/Skills';
import Projects from './sections/Projects/Projects';
import Education from './sections/Education/Education';
import Experience from './sections/Experience/Experience';
import Contact from './sections/Contact/Contact';
import Footer from './components/Footer/Footer';

function PortfolioShell() {
  const { setActiveSection, setExpression } = useCharacter();
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const cleanup = initGlobalScrollChoreography({
      onSectionChange: setActiveSection,
      onExpressionChange: setExpression,
      reducedMotion,
    });
    return cleanup;
  }, [setActiveSection, setExpression, reducedMotion]);

  return (
    <div className="studio-grain relative min-h-screen bg-[#F7EAE4] text-[#29201E]">
      {/* Skip to main content for keyboard & screen-reader accessibility */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-[#29201E] focus:px-4 focus:py-2 focus:text-xs focus:font-bold focus:text-[#FFF9F5]"
      >
        Skip to content
      </a>

      <ScrollProgress />
      <CustomCursor />
      <Navbar />
      <CharacterStage />

      <main id="main-content">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Education />
        <Experience />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <CharacterProvider>
      <PortfolioShell />
    </CharacterProvider>
  );
}
