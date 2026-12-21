import {
  gsap,
  ScrollTrigger,
  characterStageState,
  SECTION_CHARACTER_CHOREOGRAPHY,
} from './gsapConfig';

/**
 * Coordinates smooth section-to-section 3D character choreography
 * and active navigation section detection via GSAP ScrollTrigger.
 */
export function initGlobalScrollChoreography({
  onSectionChange,
  onExpressionChange,
  reducedMotion = false,
}) {
  const sections = gsap.utils.toArray('[data-section]');
  if (!sections.length) return () => {};

  const ctx = gsap.context(() => {
    sections.forEach((sectionEl) => {
      const id = sectionEl.getAttribute('data-section');
      const pose = SECTION_CHARACTER_CHOREOGRAPHY[id];
      if (!id || !pose) return;

      const applySectionPose = () => {
        onSectionChange?.(id);
        onExpressionChange?.(pose.expression);

        if (reducedMotion) {
          characterStageState.targetX = pose.x;
          characterStageState.targetY = pose.y;
          characterStageState.targetZ = pose.z;
          characterStageState.targetRotY = pose.rotY;
          characterStageState.targetRotX = pose.rotX;
          characterStageState.targetScale = pose.scale;
        } else {
          gsap.to(characterStageState, {
            targetX: pose.x,
            targetY: pose.y,
            targetZ: pose.z,
            targetRotY: pose.rotY,
            targetRotX: pose.rotX,
            targetScale: pose.scale,
            duration: 0.95,
            ease: 'power3.out',
            overwrite: 'auto',
          });
        }
      };

      ScrollTrigger.create({
        trigger: sectionEl,
        start: 'top 52%',
        end: 'bottom 48%',
        onEnter: applySectionPose,
        onEnterBack: applySectionPose,
      });
    });
  });

  if (typeof document !== 'undefined' && document.fonts?.ready) {
    document.fonts.ready.then(() => {
      ScrollTrigger.refresh();
    });
  }

  return () => {
    ctx.revert();
  };
}
