import React from 'react';
import { useCharacter } from '../../context/CharacterContext';

export default function StudioButton({
  children,
  variant = 'primary',
  href,
  onClick,
  type = 'button',
  className = '',
  reactionExpression = 'excited',
  reactionText = null,
  ...rest
}) {
  const { triggerHoverReaction, clearHoverReaction } = useCharacter();

  const base =
    'group relative inline-flex items-center justify-center gap-2.5 overflow-hidden rounded-full px-6 py-3.5 text-sm font-bold tracking-tight transition-all duration-300 active:scale-[0.97]';

  const variants = {
    primary:
      'bg-[#EA5148] text-[#FFF9F5] shadow-coral hover:-translate-y-0.5 hover:bg-[#C93A32]',
    secondary:
      'border border-[#29201E]/20 bg-[#FFF9F5] text-[#29201E] shadow-pill hover:-translate-y-0.5 hover:border-[#EA5148] hover:text-[#EA5148]',
    dark:
      'bg-[#29201E] text-[#FFF9F5] shadow-studio hover:-translate-y-0.5 hover:bg-[#EA5148]',
  };

  const handlers = {
    onMouseEnter: () => triggerHoverReaction(reactionExpression, reactionText),
    onMouseLeave: () => clearHoverReaction(),
    'data-cursor': 'interactive',
  };

  if (href) {
    return (
      <a href={href} className={`${base} ${variants[variant]} ${className}`} {...handlers} {...rest}>
        {children}
      </a>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      className={`${base} ${variants[variant]} ${className}`}
      {...handlers}
      {...rest}
    >
      {children}
    </button>
  );
}
