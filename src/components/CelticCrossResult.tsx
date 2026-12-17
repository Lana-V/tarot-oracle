import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Sparkles,
  ArrowLeft,
  RotateCcw,
  Compass,
  ChevronLeft,
  ChevronRight,
  Share2,
  Check,
  Layers,
  BookOpen,
  HelpCircle,
} from 'lucide-react';
import { CelticCardPlacement } from '../types';
import { SUIT_INFO } from '../data/tarotCards';
import { sound } from '../utils/audio';

interface CelticCrossResultProps {
  question: string;
  cards: CelticCardPlacement[];
  overallSummary: string;
  onNewReading: () => void;
}

export const CelticCrossResult: React.FC<CelticCrossResultProps> = ({
  question,
  cards,
  overallSummary,
  onNewReading,
}) => {
  const [selectedIdx, setSelectedIdx] = useState<number>(0);
  const [copied, setCopied] = useState(false);
  const explanationRefs = useRef<(HTMLDivElement | null)[]>([]);

  const activePlacement = cards[selectedIdx] || cards[0];

  const handleSelectCard = (idx: number, scrollIntoView = false) => {
    sound.playTap();
    setSelectedIdx(idx);
    if (scrollIntoView && explanationRefs.current[idx]) {
      explanationRefs.current[idx]?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  };

  const handlePrev = () => {
    sound.playTap();
    const nextIdx = selectedIdx > 0 ? selectedIdx - 1 : cards.length - 1;
    setSelectedIdx(nextIdx);
    explanationRefs.current[nextIdx]?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  };

  const handleNext = () => {
    sound.playTap();
    const nextIdx = selectedIdx < cards.length - 1 ? selectedIdx + 1 : 0;
    setSelectedIdx(nextIdx);
    explanationRefs.current[nextIdx]?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  };

  const handleCopySummary = async () => {
    sound.playTap();
    const text =
      `🔮 Розклад Таро «Кельтський хрест»\n` +
      `Тема: ${question || 'Загальний стан'}\n\n` +
      `КЛАСИЧНИЙ РОЗКЛАД НА 10 КАРТ:\n` +
      cards
        .map(
          (c) =>
            `${c.positionIndex}. ${c.positionNameUk}: ${c.card.nameUk} (${
              c.isReversed ? 'перевернута' : 'пряма'
            })\n   Значення: ${c.interpretation}`
        )
        .join('\n\n') +
      `\n\n✨ Загальний висновок: ${overallSummary}`;

    try {
      if (navigator.clipboard) {
        await navigator.clipboard.writeText(text);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      }
    } catch {
      // Fallback
    }
  };

  // Metrics
  const majorCount = cards.filter((c) => c.card.arcana === 'major').length;
  const minorCount = 10 - majorCount;
  const reversedCount = cards.filter((c) => c.isReversed).length;

  return (
    <div className="flex-1 flex flex-col justify-between p-3 sm:p-4 text-slate-100 overflow-y-auto select-none">
      {/* Top Header Bar */}
      <div>
        <div className="flex items-center justify-between mb-2">
          <button
            type="button"
            onClick={() => {
              sound.playTap();
              onNewReading();
            }}
            className="p-1.5 -ml-1 text-slate-400 hover:text-amber-200 rounded-lg transition-colors flex items-center gap-1 text-xs"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Новий розклад</span>
          </button>

          <div className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-amber-500/10 border border-amber-400/30 text-amber-300 text-xs font-medium">
            <Compass className="w-3 h-3 text-amber-400" />
            <span>Кельтський хрест</span>
          </div>

          <button
            type="button"
            onClick={handleCopySummary}
            className="p-1.5 text-slate-400 hover:text-amber-300 rounded-lg transition-colors text-xs flex items-center gap-1"
            title="Скопіювати розклад"
          >
            {copied ? (
              <Check className="w-3.5 h-3.5 text-emerald-400" />
            ) : (
              <Share2 className="w-3.5 h-3.5" />
            )}
          </button>
        </div>

        {/* Question Header */}
        {question && (
          <div className="w-full text-center px-3 py-1.5 rounded-lg bg-[#121422] border border-amber-500/20 mb-2.5">
            <span className="text-[11px] text-slate-400">Запитання: </span>
            <span className="text-xs text-amber-200 font-semibold italic">«{question}»</span>
          </div>
        )}
      </div>

      {/* Main Content: Classic Spread on Top, Explanations Below */}
      <div className="space-y-3">
        {/* ================= SECTION 1: CLASSIC SPREAD DIAGRAM ================= */}
        <div className="w-full bg-[#080a12] border border-amber-500/25 rounded-2xl p-2.5 sm:p-3 shadow-2xl relative">
          {/* Subtle occult background pattern */}
          <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#d4af37_1px,transparent_1px)] [background-size:10px_10px] pointer-events-none rounded-2xl" />

          {/* Section title */}
          <div className="flex items-center justify-between px-1 mb-2">
            <span className="text-[11px] font-cinzel font-bold text-amber-300/90 tracking-wider uppercase flex items-center gap-1.5">
              <Compass className="w-3.5 h-3.5 text-amber-400" />
              <span>Класичний розклад (10 карт)</span>
            </span>
            <span className="text-[10px] text-amber-400/70 font-mono">
              Райдер-Вейт
            </span>
          </div>

          {/* The Classic Visual Altar (Left: The Cross, Right: The Column) */}
          <div className="flex items-center justify-between gap-1.5 relative z-10 max-w-[340px] mx-auto py-1">
            {/* THE CROSS (3x3 Formation) */}
            <div className="flex-1 flex flex-col items-center justify-center">
              {/* Row 1: Top / Crown -> Card 5 */}
              <div className="mb-1 flex flex-col items-center">
                <MiniSpreadCard
                  placement={cards[4]}
                  isSelected={selectedIdx === 4}
                  onClick={() => handleSelectCard(4, true)}
                />
                <span className="text-[8px] text-amber-400/70 font-semibold mt-0.5">5. Вінець</span>
              </div>

              {/* Row 2: Past (4) - Center (1 & 2) - Future (6) */}
              <div className="flex items-center justify-center gap-1 my-0.5">
                {/* Left: Card 4 (Past) */}
                <div className="flex flex-col items-center">
                  <MiniSpreadCard
                    placement={cards[3]}
                    isSelected={selectedIdx === 3}
                    onClick={() => handleSelectCard(3, true)}
                  />
                  <span className="text-[8px] text-amber-400/70 font-semibold mt-0.5">4. Минуле</span>
                </div>

                {/* Center Cluster: Card 1 (Base/Significator) + Card 2 (Crossed Horizontally) */}
                <div className="flex flex-col items-center">
                  <div className="relative w-14 h-18 sm:w-15 sm:h-19 flex items-center justify-center">
                    {/* Card 1: Base vertical card */}
                    <button
                      type="button"
                      onClick={() => handleSelectCard(0, true)}
                      className={`absolute w-10 h-14 sm:w-11 sm:h-15 rounded-md overflow-hidden border transition-all z-10 ${
                        selectedIdx === 0
                          ? 'border-amber-400 ring-2 ring-amber-400/90 shadow-[0_0_15px_rgba(212,175,55,0.7)] scale-105'
                          : 'border-amber-500/40 opacity-90'
                      }`}
                      title="1. Суть ситуації"
                    >
                      <img
                        src={cards[0]?.card.imageUrl}
                        alt=""
                        className={`w-full h-full object-cover ${cards[0]?.isReversed ? 'rotate-180' : ''}`}
                        referrerPolicy="no-referrer"
                      />
                      <span className="absolute top-0.5 left-0.5 w-3.5 h-3.5 rounded-full bg-black/90 text-amber-300 text-[8px] font-bold flex items-center justify-center border border-amber-400/40">
                        1
                      </span>
                    </button>

                    {/* Card 2: Crossed horizontally across Card 1 */}
                    <button
                      type="button"
                      onClick={() => handleSelectCard(1, true)}
                      className={`absolute w-10 h-14 sm:w-11 sm:h-15 rounded-md overflow-hidden border transition-all z-20 rotate-90 shadow-md ${
                        selectedIdx === 1
                          ? 'border-amber-400 ring-2 ring-amber-400/90 shadow-[0_0_15px_rgba(212,175,55,0.8)] scale-110'
                          : 'border-amber-500/60 opacity-95'
                      }`}
                      title="2. Виклик та перешкода"
                    >
                      <img
                        src={cards[1]?.card.imageUrl}
                        alt=""
                        className={`w-full h-full object-cover ${cards[1]?.isReversed ? 'rotate-180' : ''}`}
                        referrerPolicy="no-referrer"
                      />
                      <span className="absolute top-0.5 left-0.5 w-3.5 h-3.5 rounded-full bg-black/90 text-amber-300 text-[8px] font-bold flex items-center justify-center border border-amber-400/40 -rotate-90">
                        2
                      </span>
                    </button>
                  </div>
                  <span className="text-[8px] text-amber-300 font-bold mt-0.5">1-2. Центр</span>
                </div>

                {/* Right: Card 6 (Near Future) */}
                <div className="flex flex-col items-center">
                  <MiniSpreadCard
                    placement={cards[5]}
                    isSelected={selectedIdx === 5}
                    onClick={() => handleSelectCard(5, true)}
                  />
                  <span className="text-[8px] text-amber-400/70 font-semibold mt-0.5">6. Майбутнє</span>
                </div>
              </div>

              {/* Row 3: Bottom / Foundation -> Card 3 */}
              <div className="mt-1 flex flex-col items-center">
                <MiniSpreadCard
                  placement={cards[2]}
                  isSelected={selectedIdx === 2}
                  onClick={() => handleSelectCard(2, true)}
                />
                <span className="text-[8px] text-amber-400/70 font-semibold mt-0.5">3. Основа</span>
              </div>
            </div>

            {/* Vertical Golden Altar Divider */}
            <div className="w-[1px] h-48 bg-gradient-to-b from-transparent via-amber-500/35 to-transparent self-center mx-1" />

            {/* THE COLUMN / STAFF (Cards 10, 9, 8, 7 from Top to Bottom) */}
            <div className="flex flex-col items-center justify-between gap-1.5 py-0.5">
              {/* Card 10 (Outcome) */}
              <div className="flex flex-col items-center">
                <MiniSpreadCard
                  placement={cards[9]}
                  isSelected={selectedIdx === 9}
                  onClick={() => handleSelectCard(9, true)}
                  isOutcome
                />
                <span className="text-[8px] text-amber-300 font-bold mt-0.5">10. Підсумок</span>
              </div>

              {/* Card 9 (Hopes & Fears) */}
              <div className="flex flex-col items-center">
                <MiniSpreadCard
                  placement={cards[8]}
                  isSelected={selectedIdx === 8}
                  onClick={() => handleSelectCard(8, true)}
                />
                <span className="text-[8px] text-amber-400/70 font-semibold mt-0.5">9. Надії</span>
              </div>

              {/* Card 8 (Environment) */}
              <div className="flex flex-col items-center">
                <MiniSpreadCard
                  placement={cards[7]}
                  isSelected={selectedIdx === 7}
                  onClick={() => handleSelectCard(7, true)}
                />
                <span className="text-[8px] text-amber-400/70 font-semibold mt-0.5">8. Оточення</span>
              </div>

              {/* Card 7 (Self / Querent) */}
              <div className="flex flex-col items-center">
                <MiniSpreadCard
                  placement={cards[6]}
                  isSelected={selectedIdx === 6}
                  onClick={() => handleSelectCard(6, true)}
                />
                <span className="text-[8px] text-amber-400/70 font-semibold mt-0.5">7. Запитувач</span>
              </div>
            </div>
          </div>

          <div className="mt-2 pt-1 border-t border-slate-800 text-center text-[10px] text-slate-400 flex items-center justify-center gap-1">
            <Sparkles className="w-3 h-3 text-amber-400" />
            <span>Торкніться будь-якої карти на схемі, щоб перейти до розшифровки</span>
          </div>
        </div>

        {/* ================= SECTION 2: SPOTLIGHT OF CURRENTLY SELECTED CARD ================= */}
        <div className="rounded-xl bg-[#111322] border border-amber-500/35 p-3 shadow-lg">
          {/* Header with Prev/Next controls */}
          <div className="flex items-center justify-between mb-2">
            <button
              type="button"
              onClick={handlePrev}
              className="p-1 text-slate-400 hover:text-amber-200 rounded transition-colors flex items-center gap-0.5 text-xs"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Попередня</span>
            </button>

            <div className="text-center">
              <div className="text-[10px] text-amber-400 font-bold uppercase tracking-wider">
                Позиція {activePlacement.positionIndex} з 10 • {activePlacement.positionSubtitleUk}
              </div>
              <div className="text-sm font-bold text-amber-100 font-cinzel">
                {activePlacement.positionNameUk}
              </div>
            </div>

            <button
              type="button"
              onClick={handleNext}
              className="p-1 text-slate-400 hover:text-amber-200 rounded transition-colors flex items-center gap-0.5 text-xs"
            >
              <span>Наступна</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          {/* Focused Card Detail Body */}
          <div className="flex items-start gap-3 bg-[#080910] rounded-xl p-2.5 border border-slate-800">
            <div className="w-13 h-19 sm:w-14 sm:h-20 rounded-lg overflow-hidden border-2 border-amber-400/80 shrink-0 bg-black shadow-md">
              <img
                src={activePlacement.card.imageUrl}
                alt={activePlacement.card.nameUk}
                className={`w-full h-full object-cover ${activePlacement.isReversed ? 'rotate-180' : ''}`}
                referrerPolicy="no-referrer"
              />
            </div>

            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between gap-1">
                <span className="text-xs sm:text-sm font-bold text-amber-200 truncate font-cinzel">
                  {activePlacement.card.nameUk}
                </span>
                <span
                  className={`text-[9px] px-1.5 py-0.5 rounded font-medium shrink-0 ${
                    activePlacement.isReversed
                      ? 'bg-rose-500/20 text-rose-300 border border-rose-500/30'
                      : 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                  }`}
                >
                  {activePlacement.isReversed ? 'Перевернута' : 'Пряма'}
                </span>
              </div>

              <p className="text-[10px] text-amber-400/80 font-mono mt-0.5">
                {activePlacement.card.romanNumeral} •{' '}
                {activePlacement.card.arcana === 'major'
                  ? 'Старший Аркан'
                  : `${SUIT_INFO[activePlacement.card.suit]?.icon} ${SUIT_INFO[activePlacement.card.suit]?.nameUk}`}
              </p>

              <p className="text-[10px] text-slate-400 italic mt-0.5">
                «{activePlacement.positionQuestionUk}»
              </p>

              <p className="text-xs text-slate-200 mt-2 leading-relaxed bg-[#10121e] p-2 rounded-lg border border-amber-500/15">
                {activePlacement.interpretation}
              </p>
            </div>
          </div>
        </div>

        {/* ================= SECTION 3: FULL EXPLANATIONS OF ALL 10 CARDS (РОЗШИФРОВКА КАРТ ЗНИЗУ) ================= */}
        <div className="space-y-2">
          <div className="flex items-center justify-between px-1">
            <h3 className="text-xs font-bold text-amber-300 uppercase tracking-wider flex items-center gap-1.5 font-cinzel">
              <BookOpen className="w-3.5 h-3.5 text-amber-400" />
              <span>Повна розшифровка карт (1–10)</span>
            </h3>
            <span className="text-[10px] text-slate-400">
              10 карт за порядком
            </span>
          </div>

          <div className="space-y-2">
            {cards.map((c, idx) => {
              const isSelected = selectedIdx === idx;
              return (
                <div
                  key={idx}
                  ref={(el) => {
                    explanationRefs.current[idx] = el;
                  }}
                  onClick={() => handleSelectCard(idx)}
                  className={`p-3 rounded-xl border transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-[#151829] border-amber-400 shadow-[0_0_15px_rgba(212,175,55,0.2)] ring-1 ring-amber-400/60'
                      : 'bg-[#0f111c] border-slate-800 hover:border-amber-500/40'
                  }`}
                >
                  <div className="flex items-start gap-2.5">
                    {/* Thumbnail */}
                    <div className="w-11 h-16 rounded-md overflow-hidden border border-amber-400/50 shrink-0 bg-black relative">
                      <img
                        src={c.card.imageUrl}
                        alt=""
                        className={`w-full h-full object-cover ${c.isReversed ? 'rotate-180' : ''}`}
                        referrerPolicy="no-referrer"
                      />
                      <span className="absolute top-0.5 left-0.5 w-3.5 h-3.5 rounded-full bg-black/90 text-amber-300 text-[8px] font-bold flex items-center justify-center border border-amber-400/30">
                        {c.positionIndex}
                      </span>
                    </div>

                    {/* Card Content */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-1 mb-0.5">
                        <span className="text-[10px] font-bold text-amber-400 uppercase tracking-wide truncate">
                          {c.positionIndex}. {c.positionNameUk}
                        </span>
                        <span
                          className={`text-[9px] px-1.5 py-0.2 rounded shrink-0 font-medium ${
                            c.isReversed
                              ? 'text-rose-300 bg-rose-500/15'
                              : 'text-emerald-300 bg-emerald-500/15'
                          }`}
                        >
                          {c.isReversed ? 'перевернута' : 'пряма'}
                        </span>
                      </div>

                      <div className="flex items-center gap-1.5">
                        <p className="text-xs font-bold text-amber-100 font-cinzel truncate">
                          {c.card.nameUk}
                        </p>
                        <span className="text-[10px] text-amber-400/70 font-mono">
                          ({c.card.romanNumeral})
                        </span>
                      </div>

                      <p className="text-[10px] text-slate-400 italic mt-0.5">
                        {c.positionSubtitleUk}
                      </p>

                      <p className="text-[11px] text-slate-200 mt-1.5 leading-relaxed">
                        {c.interpretation}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* ================= SECTION 4: OVERALL SUMMARY & SYNTHESIS ================= */}
        <div className="space-y-2.5 pt-2">
          {/* Quick Metrics */}
          <div className="grid grid-cols-3 gap-2">
            <div className="p-2.5 rounded-xl bg-[#10121d] border border-amber-500/20 text-center">
              <span className="text-[10px] text-slate-400 block">Старші Аркани</span>
              <p className="text-sm sm:text-base font-bold text-amber-300 font-mono mt-0.5">
                {majorCount} <span className="text-[10px] text-slate-500 font-normal">/ 10</span>
              </p>
            </div>
            <div className="p-2.5 rounded-xl bg-[#10121d] border border-amber-500/20 text-center">
              <span className="text-[10px] text-slate-400 block">Молодші Аркани</span>
              <p className="text-sm sm:text-base font-bold text-amber-300 font-mono mt-0.5">
                {minorCount} <span className="text-[10px] text-slate-500 font-normal">/ 10</span>
              </p>
            </div>
            <div className="p-2.5 rounded-xl bg-[#10121d] border border-amber-500/20 text-center">
              <span className="text-[10px] text-slate-400 block">Перевернутих</span>
              <p className="text-sm sm:text-base font-bold text-amber-300 font-mono mt-0.5">
                {reversedCount} <span className="text-[10px] text-slate-500 font-normal">/ 10</span>
              </p>
            </div>
          </div>

          {/* Key Outcome Highlight */}
          <div className="p-3 rounded-xl bg-gradient-to-r from-amber-500/15 via-[#121422] to-amber-500/15 border border-amber-400/40 flex items-center gap-3">
            <div className="w-11 h-16 rounded-md overflow-hidden border border-amber-400/80 shrink-0 bg-black shadow-md">
              <img
                src={cards[9]?.card.imageUrl}
                alt=""
                className={`w-full h-full object-cover ${cards[9]?.isReversed ? 'rotate-180' : ''}`}
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="flex-1 min-w-0">
              <span className="text-[10px] font-bold text-amber-400 uppercase tracking-wider block">
                Кінцевий підсумок (Позиція 10)
              </span>
              <p className="text-xs sm:text-sm font-bold text-amber-100 truncate mt-0.5 font-cinzel">
                {cards[9]?.card.nameUk} {cards[9]?.isReversed ? '(перевернута)' : ''}
              </p>
              <p className="text-[11px] text-slate-300 line-clamp-2 mt-0.5 leading-snug">
                {cards[9]?.interpretation}
              </p>
            </div>
          </div>

          {/* Deep Synthesis Text */}
          <div className="p-3.5 rounded-xl bg-[#10121e] border border-slate-800 space-y-1.5">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-amber-300 font-cinzel">
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              <span>Загальний синтез та мудрість розкладу</span>
            </div>
            <p className="text-xs text-slate-200 leading-relaxed text-justify">
              {overallSummary}
            </p>
          </div>
        </div>
      </div>

      {/* Bottom Floating Action Bar */}
      <div className="pt-3 mt-3 border-t border-slate-800 flex gap-2">
        <motion.button
          whileHover={{ scale: 1.01 }}
          whileTap={{ scale: 0.98 }}
          type="button"
          onClick={() => {
            sound.playTap();
            onNewReading();
          }}
          className="flex-1 py-3 px-4 rounded-xl bg-gradient-to-r from-amber-500 via-amber-400 to-amber-500 text-[#0c0e18] font-bold text-xs sm:text-sm tracking-wide shadow-[0_6px_20px_rgba(212,175,55,0.3)] transition-all flex items-center justify-center gap-2 cursor-pointer"
        >
          <RotateCcw className="w-4 h-4 text-[#0c0e18]" />
          <span>Створити новий розклад</span>
        </motion.button>
      </div>
    </div>
  );
};

interface MiniSpreadCardProps {
  placement: CelticCardPlacement;
  isSelected: boolean;
  onClick: () => void;
  isOutcome?: boolean;
}

const MiniSpreadCard: React.FC<MiniSpreadCardProps> = ({
  placement,
  isSelected,
  onClick,
  isOutcome,
}) => {
  if (!placement) return null;

  return (
    <button
      type="button"
      onClick={onClick}
      className={`relative w-10 h-14 sm:w-11 sm:h-15 rounded-md overflow-hidden border transition-all ${
        isSelected
          ? 'border-amber-400 ring-2 ring-amber-400/90 shadow-[0_0_12px_rgba(212,175,55,0.7)] scale-105 z-20'
          : isOutcome
          ? 'border-amber-400/70 shadow-[0_0_8px_rgba(212,175,55,0.3)] hover:border-amber-400'
          : 'border-slate-700 hover:border-amber-400/60 opacity-90'
      }`}
    >
      <img
        src={placement.card.imageUrl}
        alt={placement.card.nameUk}
        className={`w-full h-full object-cover ${placement.isReversed ? 'rotate-180' : ''}`}
        referrerPolicy="no-referrer"
      />
      {/* Position index indicator badge */}
      <span className="absolute top-0.5 left-0.5 w-3.5 h-3.5 rounded-full bg-black/90 text-amber-300 text-[8px] font-bold flex items-center justify-center border border-amber-400/40">
        {placement.positionIndex}
      </span>
    </button>
  );
};
