import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, ArrowLeft, ArrowRight, Layers, CheckCircle2, Shuffle, Eye } from 'lucide-react';
import { CelticCardPlacement } from '../types';
import { sound } from '../utils/audio';

interface CelticCrossDrawProps {
  question: string;
  cards: CelticCardPlacement[];
  onComplete: () => void;
  onCancel: () => void;
}

export const CelticCrossDraw: React.FC<CelticCrossDrawProps> = ({
  question,
  cards,
  onComplete,
  onCancel,
}) => {
  // Number of cards drawn so far (0 to 10)
  const [drawnCount, setDrawnCount] = useState<number>(0);
  const [isDrawing, setIsDrawing] = useState<boolean>(false);

  useEffect(() => {
    sound.playCardShuffle();
  }, []);

  const handleDrawNext = () => {
    if (drawnCount >= cards.length || isDrawing) return;
    setIsDrawing(true);
    sound.playTap();

    setTimeout(() => {
      sound.playCardReveal(true);
      setDrawnCount((prev) => prev + 1);
      setIsDrawing(false);
    }, 280);
  };

  const handleDrawAll = () => {
    if (drawnCount >= cards.length) return;
    sound.playCardShuffle();
    setIsDrawing(true);

    // Rapid sequential draw
    let current = drawnCount;
    const interval = setInterval(() => {
      current += 1;
      setDrawnCount(current);
      sound.playCardReveal(false);
      if (current >= cards.length) {
        clearInterval(interval);
        setIsDrawing(false);
        sound.playCardReveal(true);
      }
    }, 120);
  };

  const isAllDrawn = drawnCount >= cards.length;
  const lastDrawnCard = drawnCount > 0 ? cards[drawnCount - 1] : null;
  const nextPosition = drawnCount < cards.length ? cards[drawnCount] : null;

  return (
    <div className="flex-1 flex flex-col justify-between p-3.5 sm:p-4 text-slate-100 overflow-y-auto select-none">
      {/* Top Header */}
      <div>
        <div className="flex items-center justify-between w-full mb-2">
          <button
            type="button"
            onClick={() => {
              sound.playTap();
              onCancel();
            }}
            className="p-1.5 -ml-1 text-slate-400 hover:text-amber-200 rounded-lg transition-colors flex items-center gap-1 text-xs"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Назад</span>
          </button>

          <div className="flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-amber-500/10 border border-amber-400/30 text-amber-300 text-xs font-medium">
            <Layers className="w-3 h-3 text-amber-400" />
            <span>Витягування 10 карт</span>
          </div>

          <div className="text-right">
            <span className="text-xs font-mono font-bold text-amber-300">
              {drawnCount} / 10
            </span>
          </div>
        </div>

        {/* Question Banner */}
        {question && (
          <div className="w-full text-center px-3 py-1.5 rounded-lg bg-[#121422]/90 border border-amber-500/20 mb-2">
            <p className="text-[11px] text-slate-400 font-medium line-clamp-1">
              Тема: <span className="text-amber-200 italic">«{question}»</span>
            </p>
          </div>
        )}

        {/* Progress Bar */}
        <div className="w-full bg-slate-900 rounded-full h-1.5 mb-2 overflow-hidden border border-slate-800">
          <div
            className="bg-gradient-to-r from-amber-500 to-amber-300 h-full rounded-full transition-all duration-300"
            style={{ width: `${(drawnCount / 10) * 100}%` }}
          />
        </div>
      </div>

      {/* Central Interactive Deck Section */}
      <div className="my-auto flex flex-col items-center justify-center py-2">
        {!isAllDrawn ? (
          <div className="flex flex-col items-center">
            {/* Instruction Prompt */}
            <div className="text-center mb-3">
              <span className="text-[11px] text-amber-400 font-bold uppercase tracking-wider block">
                Крок {drawnCount + 1} з 10
              </span>
              <h2 className="text-sm sm:text-base font-bold text-amber-100 font-cinzel mt-0.5">
                Витягніть карту для позиції:
              </h2>
              {nextPosition && (
                <p className="text-xs text-amber-300/90 font-medium mt-0.5">
                  «{nextPosition.positionIndex}. {nextPosition.positionNameUk}»
                </p>
              )}
            </div>

            {/* The Deck of Tarot Cards */}
            <div
              onClick={handleDrawNext}
              className="relative w-32 h-44 sm:w-36 sm:h-50 flex items-center justify-center cursor-pointer group"
            >
              {/* Deck Aura */}
              <div className="absolute inset-0 bg-amber-500/15 rounded-2xl blur-xl group-hover:bg-amber-500/25 transition-all" />

              {/* Physical card stack layers underneath */}
              <div className="absolute w-30 h-42 sm:w-34 sm:h-46 rounded-xl border border-amber-500/20 bg-[#0c0e18] -rotate-6 shadow-md -translate-x-2 translate-y-1 group-hover:-rotate-8 transition-transform" />
              <div className="absolute w-30 h-42 sm:w-34 sm:h-46 rounded-xl border border-amber-500/30 bg-[#10121d] rotate-3 shadow-md translate-x-1.5 -translate-y-0.5 group-hover:rotate-5 transition-transform" />

              {/* Top card of the deck (Tap to draw) */}
              <motion.div
                whileHover={{ scale: 1.04, y: -4 }}
                whileTap={{ scale: 0.95 }}
                animate={isDrawing ? { y: -20, opacity: 0.7, scale: 1.08 } : { y: 0, opacity: 1, scale: 1 }}
                transition={{ duration: 0.2 }}
                className="relative w-30 h-42 sm:w-34 sm:h-46 rounded-xl border-2 border-amber-400/80 bg-gradient-to-b from-[#181a2e] to-[#0c0e18] shadow-2xl p-2 flex flex-col items-center justify-between"
              >
                <div className="w-full h-full rounded-lg border border-amber-500/40 relative flex flex-col items-center justify-center bg-[#090b14]/85 overflow-hidden text-center p-2">
                  <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#d4af37_1px,transparent_1px)] [background-size:8px_8px]" />
                  
                  <div className="w-10 h-10 rounded-full border border-amber-400/60 flex items-center justify-center relative mb-1">
                    <Shuffle className="w-5 h-5 text-amber-300 animate-pulse" />
                  </div>

                  <span className="font-cinzel text-[10px] tracking-wider text-amber-200 font-bold uppercase">
                    Колода Таро
                  </span>
                  <span className="text-[9px] text-amber-400/80 mt-1">
                    Торкніться, щоб витягнути
                  </span>
                </div>
              </motion.div>
            </div>

            {/* Last Drawn Card Toast */}
            {lastDrawnCard && (
              <motion.div
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                key={lastDrawnCard.positionIndex}
                className="mt-3 px-3 py-1.5 rounded-xl bg-[#121422] border border-amber-500/30 flex items-center gap-2 max-w-xs shadow-md"
              >
                <div className="w-7 h-10 rounded overflow-hidden border border-amber-400/60 shrink-0 bg-black">
                  <img
                    src={lastDrawnCard.card.imageUrl}
                    alt=""
                    className={`w-full h-full object-cover ${lastDrawnCard.isReversed ? 'rotate-180' : ''}`}
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="min-w-0 text-left">
                  <span className="text-[10px] text-amber-400 font-bold block">
                    Витягнуто #{lastDrawnCard.positionIndex} • {lastDrawnCard.positionNameUk}
                  </span>
                  <span className="text-xs font-bold text-amber-100 truncate block">
                    {lastDrawnCard.card.nameUk} {lastDrawnCard.isReversed ? '(перевернута)' : ''}
                  </span>
                </div>
              </motion.div>
            )}
          </div>
        ) : (
          /* All 10 Cards Drawn Celebration Banner */
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="flex flex-col items-center text-center p-4 rounded-2xl bg-gradient-to-b from-[#151829] to-[#0c0e18] border border-amber-400/50 shadow-2xl max-w-sm w-full my-2"
          >
            <div className="w-12 h-12 rounded-full bg-amber-500/20 border border-amber-400/60 flex items-center justify-center mb-2 shadow-[0_0_15px_rgba(212,175,55,0.3)]">
              <CheckCircle2 className="w-6 h-6 text-amber-300" />
            </div>
            <h3 className="font-cinzel text-base sm:text-lg font-bold text-amber-200">
              Всі 10 карт успішно витягнуто!
            </h3>
            <p className="text-xs text-slate-300 mt-1 max-w-xs leading-relaxed">
              Колоду розкладено за класичною схемою Кельтського хреста. Перейдіть до перегляду та розшифровки.
            </p>
          </motion.div>
        )}

        {/* Tray of 10 Drawn Slots */}
        <div className="w-full mt-3">
          <div className="flex items-center justify-between text-[10px] text-slate-400 mb-1.5 px-0.5">
            <span>Витягнуті карти розкладу ({drawnCount}/10):</span>
            <span className="text-amber-400/80 font-mono">1–10</span>
          </div>

          <div className="grid grid-cols-5 gap-1.5 sm:gap-2">
            {cards.map((item, idx) => {
              const isDrawn = idx < drawnCount;
              return (
                <div
                  key={idx}
                  className={`flex flex-col items-center transition-all ${
                    isDrawn ? 'opacity-100' : 'opacity-40'
                  }`}
                >
                  <div
                    className={`relative w-full aspect-[2/3] max-w-[58px] rounded-lg overflow-hidden border transition-all ${
                      isDrawn
                        ? 'border-amber-400/80 shadow-[0_0_10px_rgba(212,175,55,0.25)]'
                        : 'border-slate-800 bg-[#0d0e17]'
                    }`}
                  >
                    {isDrawn ? (
                      <div className={`w-full h-full relative ${item.isReversed ? 'rotate-180' : ''}`}>
                        <img
                          src={item.card.imageUrl}
                          alt={item.card.nameUk}
                          className="w-full h-full object-cover"
                          referrerPolicy="no-referrer"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />
                      </div>
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center p-1 relative text-center">
                        <span className="font-mono text-[10px] font-bold text-slate-500">
                          #{item.positionIndex}
                        </span>
                      </div>
                    )}

                    {/* Position Number Badge */}
                    <div className="absolute top-0.5 left-0.5 w-3.5 h-3.5 rounded-full bg-black/85 text-amber-300 text-[8px] font-bold flex items-center justify-center border border-amber-400/30">
                      {item.positionIndex}
                    </div>

                    {isDrawn && (
                      <div className="absolute bottom-0.5 right-0.5">
                        <CheckCircle2 className="w-3 h-3 text-amber-400 bg-black/60 rounded-full" />
                      </div>
                    )}
                  </div>

                  <span className="text-[9px] text-slate-300 font-medium mt-1 text-center truncate w-full">
                    {isDrawn ? item.card.nameUk : `${item.positionIndex}. ${item.positionSubtitleUk}`}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Bottom Action Controls */}
      <div className="w-full space-y-2 pt-2 border-t border-slate-800/80">
        {!isAllDrawn ? (
          <div className="flex gap-2">
            <motion.button
              whileTap={{ scale: 0.98 }}
              type="button"
              onClick={handleDrawNext}
              disabled={isDrawing}
              className="flex-1 py-3 px-4 rounded-xl bg-gradient-to-r from-amber-500 via-amber-400 to-amber-500 text-[#0c0e18] font-bold text-xs sm:text-sm tracking-wide shadow-[0_8px_20px_rgba(212,175,55,0.3)] hover:shadow-[0_10px_25px_rgba(212,175,55,0.4)] transition-all flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-50"
            >
              <Sparkles className="w-4 h-4 text-[#0c0e18]" />
              <span>Витягнути #{drawnCount + 1} карту</span>
            </motion.button>

            <button
              type="button"
              onClick={handleDrawAll}
              disabled={isDrawing}
              className="py-3 px-3.5 rounded-xl bg-[#141724] border border-slate-700 hover:border-amber-400/50 text-slate-300 hover:text-amber-200 text-xs font-semibold transition-all flex items-center gap-1 shrink-0 cursor-pointer disabled:opacity-50"
              title="Витягнути всі 10 карт одразу"
            >
              <Eye className="w-3.5 h-3.5 text-amber-400" />
              <span>Всі 10 карт</span>
            </button>
          </div>
        ) : (
          <motion.button
            initial={{ scale: 0.96, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            type="button"
            onClick={() => {
              sound.playTap();
              onComplete();
            }}
            className="w-full py-3.5 px-6 rounded-xl bg-gradient-to-r from-amber-500 via-amber-400 to-amber-500 text-[#0c0e18] font-bold text-sm tracking-wide shadow-[0_8px_25px_rgba(212,175,55,0.4)] hover:shadow-[0_10px_30px_rgba(212,175,55,0.5)] transition-all flex items-center justify-center gap-2 cursor-pointer"
          >
            <Sparkles className="w-4 h-4 text-[#0c0e18]" />
            <span>Відкрити класичний розклад</span>
            <ArrowRight className="w-4 h-4 text-[#0c0e18]" />
          </motion.button>
        )}
      </div>
    </div>
  );
};
