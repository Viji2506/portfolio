import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export { gsap, ScrollTrigger };

/**
 * Shared global character animation state mutated smoothly by GSAP/ScrollTrigger
 * and read inside R3F useFrame without triggering React re-renders.
 */
export const characterStageState = {
  targetX: 1.55,
  targetY: -0.08,
  targetZ: 0,
  targetRotY: -0.28,
  targetRotX: 0.04,
  targetScale: 1.12,
  expression: 'idle', // 1st default state: 'idle' | 'greeting' | 'curious' | 'excited' | 'thinking' | 'celebrating'
  expressionImpulse: 0,
  hoverBoost: 0,
  pokeSpin: 0,
  scrollVelocity: 0,
  activeSection: 'home',
};

export const SECTION_CHARACTER_CHOREOGRAPHY = {
  home: {
    x: 1.55,
    y: -0.05,
    z: 0.1,
    rotY: -0.28,
    rotX: 0.02,
    scale: 1.1,
    expression: 'idle',
  },
  about: {
    x: -1.85,
    y: 0.06,
    z: 0,
    rotY: 0.36,
    rotX: 0.04,
    scale: 0.94,
    expression: 'curious',
  },
  skills: {
    x: 1.85,
    y: 0.12,
    z: -0.1,
    rotY: -0.34,
    rotX: -0.03,
    scale: 0.88,
    expression: 'excited',
  },
  projects: {
    x: -2.35,
    y: -0.62,
    z: -0.25,
    rotY: 0.44,
    rotX: 0.05,
    scale: 0.66,
    expression: 'thinking',
  },
  education: {
    x: 2.05,
    y: -0.12,
    z: -0.1,
    rotY: -0.38,
    rotX: 0.02,
    scale: 0.78,
    expression: 'curious',
  },
  experience: {
    x: -2.05,
    y: 0.08,
    z: -0.1,
    rotY: 0.34,
    rotX: 0.02,
    scale: 0.78,
    expression: 'excited',
  },
  contact: {
    x: 1.62,
    y: -0.05,
    z: 0.12,
    rotY: -0.25,
    rotX: 0.02,
    scale: 1.04,
    expression: 'greeting',
  },
};
