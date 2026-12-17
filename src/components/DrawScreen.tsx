import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { TarotCard } from '../types';
import { TarotCardView } from './TarotCardView';
import { Sparkles, Hand, ArrowLeft } from 'lucide-react';
import { sound } from '../utils/audio';

interface DrawScreenProps {
  question: string;
  card: TarotCard;
  isReversed: boolean;
  onCardRevealed: () => void;
  onCancel: () => void;
}

export const DrawScreen: React.FC<DrawScreenProps> = ({
  question,
  card,
  isReversed,
  onCardRevealed,
  onCancel,
}) => {
  const [isFlipped, setIsFlipped] = useState(false);
  const [isDrawing, setIsDrawing] = useState(false);

  useEffect(() => {
    // Play card shuffle flutter upon entering draw screen
    sound.playCardShuffle();
  }, []);

  const handleFlipCard = () => {
    if (isDrawing || isFlipped) return;
    setIsDrawing(true);
    sound.playTap();

    // After brief lifting animation, flip the card
    setTimeout(() => {
      setIsFlipped(true);
      const isPositive = (isReversed ? card.reversedVerdict : card.uprightVerdict) === 'Так';
      sound.playCardReveal(isPositive);

      // Transition to result view after user enjoys the flip animation
      setTimeout(() => {
        onCardRevealed();
      }, 1400);
    }, 400);
  };

  return (
    <div className="flex-1 flex flex-col justify-between p-5 sm:p-6 text-slate-100 relative overflow-hidden">
      {/* Top Header info */}
      <div className="flex items-center justify-between w-full mb-1">
        <button
          type="button"
          onClick={() => {
            sound.playTap();
            onCancel();
          }}
          className="p-1.5 -ml-1 text-slate-400 hover:text-amber-200 rounded-lg transition-colors flex items-center gap-1 text-xs"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Назад</span>
        </button>

        <span className="text-[11px] font-medium uppercase tracking-widest text-amber-400/80">
          Крок 2: Витягування
        </span>
      </div>

      {/* Question Recall Banner */}
      <div className="text-center px-2 py-2.5 rounded-xl bg-[#121422]/80 border border-amber-500/20 backdrop-blur-sm">
        <div className="text-[10px] uppercase font-semibold text-amber-400/70 tracking-wider">
          Ваше запитання:
        </div>
        <p className="text-xs sm:text-sm text-amber-100 font-medium mt-0.5 line-clamp-2 italic">
          {question.trim() ? `«${question.trim()}»` : '«Що відкриють мені карти на це питання?»'}
        </p>
      </div>

      {/* Center Interactive Drawing Stage */}
      <div className="my-auto flex flex-col items-center justify-center py-4 relative">
        {/* Mystic concentric energy circles */}
        <div className="absolute w-72 h-72 rounded-full border border-amber-500/10 animate-pulse pointer-events-none" />
        <div className="absolute w-56 h-56 rounded-full border border-dashed border-amber-400/20 pointer-events-none" />

        <motion.div
          animate={
            isDrawing
              ? { scale: [1, 1.08, 1.02], y: [-5, -25, -10] }
              : { y: [-4, 4, -4] }
          }
          transition={{
            duration: isDrawing ? 0.8 : 3.5,
            repeat: isDrawing ? 0 : Infinity,
            ease: 'easeInOut',
          }}
          className="relative z-10"
        >
          <TarotCardView
            card={card}
            isReversed={isReversed}
            isFlipped={isFlipped}
            size="lg"
            interactive={!isDrawing && !isFlipped}
            onClick={handleFlipCard}
            showDetails={isFlipped}
          />
        </motion.div>

        {/* Action Prompt or Status */}
        <AnimatePresence mode="wait">
          {!isDrawing && !isFlipped ? (
            <motion.div
              key="tap-prompt"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="mt-6 flex flex-col items-center"
            >
              <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/15 border border-amber-400/40 text-amber-300 text-xs font-semibold animate-bounce">
                <Hand className="w-3.5 h-3.5 text-amber-400" />
                <span>Торкніться карти для відкриття</span>
              </div>
              <p className="text-[11px] text-slate-400 mt-2 text-center max-w-xs">
                Аркан відкриється у прямому або перевернутому положенні
              </p>
            </motion.div>
          ) : (
            <motion.div
              key="revealing-prompt"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="mt-6 flex items-center gap-2 text-amber-300 text-xs font-medium"
            >
              <Sparkles className="w-4 h-4 text-amber-400 animate-spin" />
              <span>Таємниця розкривається...</span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Manual button fallback for accessibility */}
      {!isDrawing && !isFlipped && (
        <button
          type="button"
          id="reveal-card-button"
          onClick={handleFlipCard}
          className="w-full py-3 rounded-xl border border-amber-500/40 bg-[#141624] hover:bg-[#1a1e32] text-amber-200 text-xs font-semibold tracking-wide transition-colors flex items-center justify-center gap-2"
        >
          <Sparkles className="w-3.5 h-3.5 text-amber-400" />
          <span>Перевернути карту</span>
        </button>
      )}
    </div>
  );
};
