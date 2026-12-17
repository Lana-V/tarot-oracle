import React, { useState } from 'react';
import { motion } from 'motion/react';
import { TarotCard } from '../types';
import { Sparkles, Compass } from 'lucide-react';

interface TarotCardViewProps {
  card?: TarotCard;
  isReversed?: boolean;
  isFlipped?: boolean; // true = showing face, false = showing back
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  onClick?: () => void;
  interactive?: boolean;
  showDetails?: boolean;
  priority?: boolean;
}

export const TarotCardView: React.FC<TarotCardViewProps> = ({
  card,
  isReversed = false,
  isFlipped = true,
  size = 'lg',
  onClick,
  interactive = false,
  showDetails = false,
}) => {
  const [imageError, setImageError] = useState(false);

  // Dimensions based on standard 1 : 1.75 tarot ratio
  const sizeClasses = {
    xs: 'w-16 h-28 text-[9px] rounded-lg',
    sm: 'w-24 h-40 text-xs rounded-xl',
    md: 'w-44 h-72 text-sm rounded-2xl',
    lg: 'w-60 h-[380px] text-base rounded-2xl',
    xl: 'w-72 h-[450px] text-base rounded-2xl',
  }[size];

  return (
    <div
      onClick={interactive ? onClick : undefined}
      className={`perspective-1000 select-none relative ${sizeClasses} ${
        interactive ? 'cursor-pointer transform transition-transform active:scale-95' : ''
      }`}
    >
      <div
        className={`w-full h-full relative transform-style-3d transition-transform duration-700 ${
          isFlipped ? '' : 'rotate-y-180'
        }`}
      >
        {/* FRONT OF CARD (Face) */}
        <div
          className={`absolute inset-0 backface-hidden rounded-[inherit] overflow-hidden border-2 shadow-2xl bg-[#131520] ${
            isReversed ? 'border-amber-600/70 shadow-amber-950/40' : 'border-amber-400/80 shadow-amber-500/20'
          } flex flex-col justify-between p-2 sm:p-2.5`}
        >
          {/* Inner decorative vintage gold frame */}
          <div className="absolute inset-1 rounded-[inherit] border border-amber-500/30 pointer-events-none z-10" />

          {/* Orientation label banner */}
          {showDetails && card && (
            <div className="absolute top-2.5 left-1/2 -translate-x-1/2 z-20 px-2.5 py-0.5 rounded-full bg-[#0c0d14]/90 border border-amber-400/50 backdrop-blur-sm flex items-center gap-1 shadow-md">
              <Compass className={`w-3 h-3 ${isReversed ? 'text-rose-400 rotate-180' : 'text-amber-400'}`} />
              <span className="text-[10px] font-medium tracking-wide text-amber-200">
                {isReversed ? 'Перевернута' : 'Пряма'}
              </span>
            </div>
          )}

          {/* Artwork Container */}
          <div
            className={`w-full h-full rounded-lg overflow-hidden relative flex items-center justify-center bg-[#0a0c13] transition-transform duration-500 ${
              isReversed ? 'rotate-180' : ''
            }`}
          >
            {card && !imageError ? (
              <img
                src={card.imageUrl}
                alt={card.nameUk}
                onError={() => setImageError(true)}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center filter saturate-[1.1] contrast-[1.05]"
                loading="eager"
              />
            ) : (
              /* High-fidelity procedural SVG Tarot Art Fallback */
              <div className="w-full h-full flex flex-col items-center justify-between p-4 bg-gradient-to-b from-[#1c1d2e] via-[#0f111c] to-[#0a0a12] text-amber-300">
                <div className="text-center font-cinzel font-bold text-base tracking-widest text-amber-400">
                  {card?.romanNumeral ?? 'I'}
                </div>
                <div className="my-auto flex flex-col items-center">
                  <div className="w-20 h-20 rounded-full border-2 border-dashed border-amber-500/40 flex items-center justify-center p-3 relative">
                    <Sparkles className="w-10 h-10 text-amber-400 animate-pulse" />
                    <div className="absolute inset-0 rounded-full border border-amber-400/20" />
                  </div>
                  <span className="mt-3 font-cinzel text-xs text-amber-200 text-center font-semibold px-2">
                    {card?.nameUk}
                  </span>
                  <span className="text-[10px] text-amber-400/60 font-sans tracking-wide">
                    {card?.element}
                  </span>
                </div>
                <div className="text-[9px] font-sans text-amber-400/40 tracking-wider uppercase">
                  Rider-Waite Tarot
                </div>
              </div>
            )}
          </div>
        </div>

        {/* BACK OF CARD */}
        <div
          className="absolute inset-0 backface-hidden rotate-y-180 rounded-[inherit] overflow-hidden border-2 border-amber-400/60 shadow-2xl bg-gradient-to-br from-[#121422] via-[#0b0c16] to-[#151726] flex items-center justify-center p-2.5 sm:p-3"
        >
          {/* Detailed esoteric card back pattern */}
          <div className="w-full h-full rounded-lg border border-amber-500/40 relative overflow-hidden flex flex-col items-center justify-center p-2 bg-[#0d0e19]">
            {/* Pattern background */}
            <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#d4af37_1px,transparent_1px)] [background-size:12px_12px]" />
            
            {/* Corner ornaments */}
            <div className="absolute top-1.5 left-1.5 w-4 h-4 border-t-2 border-l-2 border-amber-400/70" />
            <div className="absolute top-1.5 right-1.5 w-4 h-4 border-t-2 border-r-2 border-amber-400/70" />
            <div className="absolute bottom-1.5 left-1.5 w-4 h-4 border-b-2 border-l-2 border-amber-400/70" />
            <div className="absolute bottom-1.5 right-1.5 w-4 h-4 border-b-2 border-r-2 border-amber-400/70" />

            {/* Central Mystical Symbol */}
            <div className="relative z-10 flex flex-col items-center justify-center">
              <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full border border-amber-400/60 flex items-center justify-center relative">
                <div className="absolute inset-1 rounded-full border border-amber-400/30" />
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-amber-500/10 flex items-center justify-center">
                  <Sparkles className="w-6 h-6 text-amber-300 animate-spin" style={{ animationDuration: '12s' }} />
                </div>
                {/* 4 cardinal points */}
                <div className="absolute -top-1 w-2 h-2 bg-amber-400 rotate-45" />
                <div className="absolute -bottom-1 w-2 h-2 bg-amber-400 rotate-45" />
                <div className="absolute -left-1 w-2 h-2 bg-amber-400 rotate-45" />
                <div className="absolute -right-1 w-2 h-2 bg-amber-400 rotate-45" />
              </div>
              <div className="mt-3 font-cinzel text-[10px] tracking-[0.25em] text-amber-300/80 uppercase font-semibold">
                TAROT
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
