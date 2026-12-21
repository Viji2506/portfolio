import React, { Suspense, useEffect, useRef, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { ContactShadows, Environment, Lightformer } from '@react-three/drei';
import { Sparkles } from 'lucide-react';
import KoraModel from './KoraModel';
import { useCharacter, EXPRESSION_META } from '../../context/CharacterContext';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { useMediaQuery } from '../../hooks/useMediaQuery';

function StudioScene({ pointerRef, reducedMotion, mode, overrideExpression }) {
  return (
    <>
      {/* Warm Editorial Three-Point Lighting */}
      <ambientLight intensity={0.75} color="#FFF3EC" />
      <directionalLight
        position={[4, 6, 5]}
        intensity={1.65}
        color="#FFF9F5"
        castShadow={false}
      />
      <directionalLight position={[-5, 2, -3]} intensity={0.95} color="#F7B7A3" />
      <pointLight position={[0, -3, 3]} intensity={0.65} color="#EA5148" distance={10} />

      {/* Local Procedural Studio Reflections (zero external HDRI fetch) */}
      <Environment resolution={128} frames={1}>
        <Lightformer
          form="circle"
          intensity={2.4}
          color="#FFF9F5"
          scale={[5, 5, 1]}
          position={[3, 4, 4]}
        />
        <Lightformer
          form="ring"
          intensity={1.5}
          color="#F16C5D"
          scale={4}
          position={[-4, 1, -2]}
        />
        <Lightformer
          form="rect"
          intensity={1.1}
          color="#F8DCD4"
          scale={[6, 2, 1]}
          position={[0, -3, 2]}
          rotation={[-Math.PI / 2, 0, 0]}
        />
      </Environment>

      <KoraModel
        pointerRef={pointerRef}
        reducedMotion={reducedMotion}
        mode={mode}
        overrideExpression={overrideExpression}
      />

      {mode !== 'stage' && (
        <ContactShadows
          position={[0, -1.08, 0]}
          opacity={0.28}
          scale={4.2}
          blur={2.4}
          far={2.5}
          color="#4A2C26"
        />
      )}
    </>
  );
}

/**
 * Shared pointer-tracked 3D Canvas wrapper.
 */
export function CharacterCanvas({
  mode = 'stage',
  className = '',
  overrideExpression = null,
  dprRange = [1, 1.75],
}) {
  const pointerRef = useRef({ x: 0, y: 0 });
  const reducedMotion = useReducedMotion();
  const [pageHidden, setPageHidden] = useState(false);

  useEffect(() => {
    const onPointerMove = (e) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = -(e.clientY / window.innerHeight) * 2 + 1;
      pointerRef.current.x = nx;
      pointerRef.current.y = ny;
    };

    const onVisibility = () => {
      setPageHidden(document.hidden);
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, []);

  return (
    <Canvas
      dpr={dprRange}
      camera={{ position: [0, 0.15, mode === 'stage' ? 5.2 : 3.55], fov: mode === 'stage' ? 38 : 36 }}
      frameloop={pageHidden ? 'never' : 'always'}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      className={className}
    >
      <Suspense fallback={null}>
        <StudioScene
          pointerRef={pointerRef}
          reducedMotion={reducedMotion}
          mode={mode}
          overrideExpression={overrideExpression}
        />
      </Suspense>
    </Canvas>
  );
}

/**
 * Persistent Desktop Stage + Interactive Companion HUD
 */
export default function CharacterStage() {
  const isDesktop = useMediaQuery('(min-width: 1024px)');
  const { expression, reactionMessage, triggerPoke } = useCharacter();

  return (
    <>
      {/* Desktop: Persistent full-viewport WebGL stage so Kora glides continuously across sections */}
      {isDesktop && (
        <div
          className="fixed inset-0 z-10 pointer-events-none select-none"
          aria-hidden="true"
        >
          <CharacterCanvas mode="stage" dprRange={[1, 1.75]} />
        </div>
      )}

      {/* Interactive Kora Mood & Poke Pill (Desktop & Mobile) */}
      <div className="fixed bottom-5 right-5 z-40 flex items-center gap-2">
        <button
          type="button"
          onClick={triggerPoke}
          aria-label={`Interact with Kora mascot. Current mood: ${EXPRESSION_META[expression]?.label}. Click to cycle expression.`}
          className="group flex items-center gap-2.5 rounded-full border border-[#E5CDC3] bg-[#FFF9F5]/95 px-3.5 py-2 text-left shadow-pill backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-[#EA5148] hover:shadow-coral active:scale-95"
        >
          <span className="relative flex h-7 w-7 items-center justify-center rounded-full bg-[#EA5148] text-[#FFF9F5] transition-transform duration-300 group-hover:rotate-12">
            <Sparkles className="h-3.5 w-3.5" />
          </span>
          <span className="hidden sm:block pr-1">
            <span className="block font-mono text-[10px] font-semibold uppercase tracking-widest text-[#EA5148]">
              Kora · {EXPRESSION_META[expression]?.label}
            </span>
            <span className="block max-w-[180px] truncate text-xs font-medium text-[#75615A]">
              {reactionMessage}
            </span>
          </span>
          <span className="sm:hidden font-mono text-[11px] font-semibold text-[#29201E]">
            Poke Kora
          </span>
        </button>
      </div>
    </>
  );
}
