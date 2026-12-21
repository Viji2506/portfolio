import React, { createContext, useCallback, useContext, useMemo, useRef, useState } from 'react';
import { characterStageState } from '../animations/gsapConfig';

const CharacterContext = createContext(null);

export const EXPRESSIONS = ['idle', 'greeting', 'curious', 'excited', 'thinking', 'celebrating'];

export const EXPRESSION_META = {
  idle: { label: 'Chilling', hint: 'Default idle — click a mood or poke Kora!' },
  greeting: { label: 'Greeting', hint: 'Hey there! Waving hello' },
  curious: { label: 'Curious', hint: 'Tilting in to inspect' },
  excited: { label: 'Excited', hint: 'Bouncing with energy!' },
  thinking: { label: 'Thinking', hint: 'Reviewing the architecture' },
  celebrating: { label: 'Celebrating', hint: 'Twirling & celebrating!' },
};

export function CharacterProvider({ children }) {
  // Always start in the 1st state ('idle') until the user interacts or scrolls
  const [expression, setExpressionState] = useState('idle');
  const [activeSection, setActiveSectionState] = useState('home');
  const [reactionMessage, setReactionMessage] = useState(EXPRESSION_META.idle.hint);
  const userPlayedHeroRef = useRef(false);
  const reactionTimerRef = useRef(null);

  const setExpression = useCallback((nextExpr, customMessage, fromUser = false) => {
    const valid = EXPRESSIONS.includes(nextExpr) ? nextExpr : 'idle';
    if (fromUser) {
      userPlayedHeroRef.current = true;
      characterStageState.expressionImpulse = 1;
      if (valid === 'celebrating') {
        characterStageState.pokeSpin = 1;
      }
    }
    characterStageState.expression = valid;
    setExpressionState(valid);
    if (customMessage) {
      setReactionMessage(customMessage);
    } else if (EXPRESSION_META[valid]) {
      setReactionMessage(EXPRESSION_META[valid].hint);
    }
  }, []);

  const setActiveSection = useCallback((sectionId) => {
    characterStageState.activeSection = sectionId;
    setActiveSectionState(sectionId);
    if (sectionId !== 'home') {
      userPlayedHeroRef.current = false;
    }
  }, []);

  const triggerHoverReaction = useCallback((expr = 'excited', message = null) => {
    characterStageState.hoverBoost = 1;
    // On the opening Hero screen, keep Kora in the user's chosen/default 1st state
    if (characterStageState.activeSection === 'home') {
      return;
    }
    if (expr) {
      characterStageState.expression = expr;
      characterStageState.expressionImpulse = 0.45;
      setExpressionState(expr);
    }
    if (message) {
      setReactionMessage(message);
    }
    if (reactionTimerRef.current) clearTimeout(reactionTimerRef.current);
  }, []);

  const clearHoverReaction = useCallback((fallbackExpr) => {
    characterStageState.hoverBoost = 0;
    if (characterStageState.activeSection === 'home') {
      return;
    }
    if (fallbackExpr) {
      characterStageState.expression = fallbackExpr;
      setExpressionState(fallbackExpr);
      setReactionMessage(EXPRESSION_META[fallbackExpr]?.hint || '');
    }
  }, []);

  const triggerPoke = useCallback(() => {
    userPlayedHeroRef.current = true;
    characterStageState.pokeSpin = 1;
    characterStageState.expressionImpulse = 1;
    const currentIdx = EXPRESSIONS.indexOf(characterStageState.expression);
    const nextExpr = EXPRESSIONS[(currentIdx + 1) % EXPRESSIONS.length];
    characterStageState.expression = nextExpr;
    setExpressionState(nextExpr);
    setReactionMessage(`${EXPRESSION_META[nextExpr].label}: ${EXPRESSION_META[nextExpr].hint}`);
  }, []);

  const value = useMemo(
    () => ({
      expression,
      activeSection,
      reactionMessage,
      userPlayedHeroRef,
      setExpression,
      setActiveSection,
      triggerHoverReaction,
      clearHoverReaction,
      triggerPoke,
    }),
    [
      expression,
      activeSection,
      reactionMessage,
      setExpression,
      setActiveSection,
      triggerHoverReaction,
      clearHoverReaction,
      triggerPoke,
    ]
  );

  return <CharacterContext.Provider value={value}>{children}</CharacterContext.Provider>;
}

export function useCharacter() {
  const ctx = useContext(CharacterContext);
  if (!ctx) {
    throw new Error('useCharacter must be used inside CharacterProvider');
  }
  return ctx;
}
