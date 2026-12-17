import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Sparkles, ArrowRight, Dices, Shuffle, Layers, ChevronDown, Compass, HelpCircle } from 'lucide-react';
import { QUICK_QUESTIONS, SUIT_INFO } from '../data/tarotCards';
import { CELTIC_QUICK_QUESTIONS } from '../data/celticCross';
import { DeckMode, SpreadType } from '../types';
import { sound } from '../utils/audio';

interface HomeScreenProps {
  spreadType: SpreadType;
  setSpreadType: (spread: SpreadType) => void;
  question: string;
  setQuestion: (q: string) => void;
  deckMode: DeckMode;
  setDeckMode: (mode: DeckMode) => void;
  totalCardsInPool: number;
  onStartReading: () => void;
}

export const HomeScreen: React.FC<HomeScreenProps> = ({
  spreadType,
  setSpreadType,
  question,
  setQuestion,
  deckMode,
  setDeckMode,
  totalCardsInPool,
  onStartReading,
}) => {
  const [activeChip, setActiveChip] = useState<string | null>(null);
  const [showSuitsDropdown, setShowSuitsDropdown] = useState(false);

  const isCeltic = spreadType === 'celtic_cross';
  const questionsList = isCeltic ? CELTIC_QUICK_QUESTIONS : QUICK_QUESTIONS;

  const handleSelectSpread = (type: SpreadType) => {
    sound.playTap();
    setSpreadType(type);
    setActiveChip(null);
  };

  const handleSelectChip = (q: string) => {
    sound.playTap();
    setQuestion(q);
    setActiveChip(q);
  };

  const handleRandomQuestion = () => {
    sound.playTap();
    const randomIndex = Math.floor(Math.random() * questionsList.length);
    const chosen = questionsList[randomIndex];
    setQuestion(chosen);
    setActiveChip(chosen);
  };

  const handleSelectDeckMode = (mode: DeckMode) => {
    sound.playTap();
    setDeckMode(mode);
    setShowSuitsDropdown(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sound.playTap();
    onStartReading();
  };

  const getDeckTitle = () => {
    switch (deckMode) {
      case 'all':
        return 'Вся колода (78 карт)';
      case 'major':
        return 'Старші Аркани (22 карти)';
      case 'minor':
        return 'Молодші Аркани (56 карт)';
      case 'wands':
        return 'Масть Жезлів (14 карт)';
      case 'cups':
        return 'Масть Кубків (14 карт)';
      case 'swords':
        return 'Масть Мечів (14 карт)';
      case 'pentacles':
        return 'Масть Пентаклів (14 карт)';
      default:
        return 'Вся колода (78 карт)';
    }
  };

  return (
    <div className="flex-1 flex flex-col justify-between p-4 sm:p-5 text-slate-100 overflow-y-auto">
      {/* Top Banner / Concept */}
      <div className="flex flex-col items-center text-center mt-1">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-400/30 text-amber-300 text-xs font-medium mb-2 shadow-[0_0_15px_rgba(212,175,55,0.15)]"
        >
          <Sparkles className="w-3.5 h-3.5 text-amber-400" />
          <span>Таро Райдера-Вейта • 78 карт</span>
        </motion.div>

        <h1 className="font-cinzel text-2xl sm:text-3xl font-bold tracking-wide text-transparent bg-clip-text bg-gradient-to-r from-amber-100 via-amber-200 to-amber-400">
          {isCeltic ? 'Кельтський хрест' : 'Таро Так чи Ні'}
        </h1>
        <p className="text-xs text-slate-400 mt-1 max-w-xs leading-relaxed">
          {isCeltic
            ? 'Класичний розклад на 10 карт: минуле, теперішнє, приховані сили, виклики та підсумок'
            : 'Сформулюйте запитання, на яке можна відповісти: «Так» чи «Ні»'}
        </p>
      </div>

      {/* SPREAD TYPE SELECTOR (Так / Ні vs Кельтський хрест) */}
      <div className="my-2 flex flex-col items-center w-full">
        <div className="text-[11px] text-amber-300/80 font-semibold mb-1 flex items-center gap-1">
          <Layers className="w-3 h-3 text-amber-400" />
          <span>Оберіть тип розкладу:</span>
        </div>
        <div className="grid grid-cols-2 gap-1.5 p-1 bg-[#10121d] rounded-xl border border-amber-500/30 w-full max-w-sm shadow-md">
          <button
            type="button"
            onClick={() => handleSelectSpread('yes_no')}
            className={`py-2 px-2.5 rounded-lg text-left transition-all flex flex-col items-center justify-center ${
              spreadType === 'yes_no'
                ? 'bg-amber-500/20 text-amber-200 border border-amber-400/60 shadow-[0_0_12px_rgba(212,175,55,0.2)]'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/40'
            }`}
          >
            <div className="flex items-center gap-1 font-bold text-xs">
              <HelpCircle className="w-3.5 h-3.5 text-amber-400" />
              <span>Так / Ні</span>
            </div>
            <span className="text-[10px] opacity-80 mt-0.5">1 карта • Швидка відповідь</span>
          </button>

          <button
            type="button"
            onClick={() => handleSelectSpread('celtic_cross')}
            className={`py-2 px-2.5 rounded-lg text-left transition-all flex flex-col items-center justify-center ${
              spreadType === 'celtic_cross'
                ? 'bg-amber-500/20 text-amber-200 border border-amber-400/60 shadow-[0_0_12px_rgba(212,175,55,0.2)]'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/40'
            }`}
          >
            <div className="flex items-center gap-1 font-bold text-xs">
              <Compass className="w-3.5 h-3.5 text-amber-400" />
              <span>Кельтський хрест</span>
            </div>
            <span className="text-[10px] opacity-80 mt-0.5">10 карт • Глибокий аналіз</span>
          </button>
        </div>
      </div>

      {/* Deck Selection Tabs */}
      <div className="mb-2 flex flex-col items-center w-full">
        <div className="flex items-center justify-center gap-1 p-1 bg-[#10121d] rounded-xl border border-slate-800 text-xs w-full max-w-sm">
          <button
            type="button"
            onClick={() => handleSelectDeckMode('all')}
            className={`flex-1 py-1.5 px-2 rounded-lg font-medium transition-all ${
              deckMode === 'all'
                ? 'bg-amber-500/20 text-amber-200 border border-amber-400/50 shadow-sm'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Вся (78)
          </button>
          <button
            type="button"
            onClick={() => handleSelectDeckMode('major')}
            className={`flex-1 py-1.5 px-2 rounded-lg font-medium transition-all ${
              deckMode === 'major'
                ? 'bg-amber-500/20 text-amber-200 border border-amber-400/50 shadow-sm'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Старші (22)
          </button>
          <button
            type="button"
            onClick={() => handleSelectDeckMode('minor')}
            className={`flex-1 py-1.5 px-2 rounded-lg font-medium transition-all ${
              deckMode === 'minor'
                ? 'bg-amber-500/20 text-amber-200 border border-amber-400/50 shadow-sm'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Молодші (56)
          </button>

          {/* Suits Dropdown Toggle */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setShowSuitsDropdown(!showSuitsDropdown)}
              className={`py-1.5 px-2.5 rounded-lg font-medium transition-all flex items-center gap-1 ${
                ['wands', 'cups', 'swords', 'pentacles'].includes(deckMode)
                  ? 'bg-amber-500/20 text-amber-200 border border-amber-400/50'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <span>Масті</span>
              <ChevronDown className="w-3 h-3" />
            </button>

            {showSuitsDropdown && (
              <div className="absolute right-0 top-full mt-1.5 w-44 rounded-xl bg-[#121422] border border-amber-500/30 shadow-2xl p-1.5 z-30 flex flex-col gap-1">
                {(['wands', 'cups', 'swords', 'pentacles'] as const).map((suitKey) => (
                  <button
                    key={suitKey}
                    type="button"
                    onClick={() => handleSelectDeckMode(suitKey)}
                    className={`px-2.5 py-1.5 rounded-lg text-left text-xs flex items-center justify-between transition-colors ${
                      deckMode === suitKey
                        ? 'bg-amber-500/20 text-amber-200 font-semibold'
                        : 'text-slate-300 hover:bg-slate-800/80 hover:text-amber-100'
                    }`}
                  >
                    <span className="flex items-center gap-1.5">
                      <span>{SUIT_INFO[suitKey].icon}</span>
                      <span>{SUIT_INFO[suitKey].nameUk}</span>
                    </span>
                    <span className="text-[10px] text-amber-400/60 font-mono">14</span>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Central Interactive Deck Visual */}
      <div className="my-1.5 flex flex-col items-center justify-center relative">
        <div
          className="relative w-34 h-48 sm:w-38 sm:h-52 flex items-center justify-center group cursor-pointer"
          onClick={onStartReading}
        >
          {/* Subtle celestial aura glow */}
          <div className="absolute inset-0 bg-amber-500/15 rounded-2xl blur-xl transition-all group-hover:bg-amber-500/25" />

          {/* Stacked tarot cards creating a physical deck depth effect */}
          <div className="absolute w-32 h-44 sm:w-34 sm:h-48 rounded-xl border border-amber-500/20 bg-[#0e101b] -rotate-6 shadow-lg -translate-x-3 translate-y-1 transition-transform group-hover:-rotate-12" />
          <div className="absolute w-32 h-44 sm:w-34 sm:h-48 rounded-xl border border-amber-500/30 bg-[#121422] rotate-3 shadow-lg translate-x-2.5 -translate-y-0.5 transition-transform group-hover:rotate-6" />

          {/* Top Deck Card */}
          <motion.div
            whileHover={{ scale: 1.04, y: -4 }}
            whileTap={{ scale: 0.97 }}
            className="relative w-32 h-44 sm:w-34 sm:h-48 rounded-xl border-2 border-amber-400/70 bg-gradient-to-b from-[#161829] to-[#0c0e18] shadow-2xl p-2 sm:p-2.5 flex flex-col items-center justify-between"
          >
            <div className="w-full h-full rounded-lg border border-amber-500/40 relative flex flex-col items-center justify-center bg-[#090b14]/80 overflow-hidden text-center p-2">
              <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#d4af37_1px,transparent_1px)] [background-size:8px_8px]" />
              <div className="w-10 h-10 rounded-full border border-amber-400/50 flex items-center justify-center relative">
                {isCeltic ? (
                  <Compass className="w-5 h-5 text-amber-300 animate-spin-slow" />
                ) : (
                  <Shuffle className="w-5 h-5 text-amber-300 animate-pulse" />
                )}
              </div>
              <span className="mt-2 font-cinzel text-[10px] tracking-widest text-amber-200/90 font-semibold uppercase line-clamp-1">
                {isCeltic ? 'Кельтський хрест' : 'Таро Райдера-Вейта'}
              </span>
              <span className="text-[10px] text-amber-300/80 font-medium font-sans mt-0.5">
                {isCeltic ? '10 карт • Повний розклад' : `${totalCardsInPool} карт у колоді`}
              </span>
            </div>
          </motion.div>
        </div>

        <div className="mt-2 flex items-center gap-1.5 text-[11px] text-amber-300/75 font-medium">
          <Layers className="w-3 h-3 text-amber-400" />
          <span>{getDeckTitle()}</span>
        </div>
      </div>

      {/* Question Input Form & Fast Chips */}
      <form onSubmit={handleSubmit} className="w-full space-y-2 mt-1">
        <div className="relative">
          <input
            id="question-input"
            type="text"
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            placeholder={
              isCeltic
                ? 'Опишіть ситуацію чи тему для глибокого аналізу...'
                : 'Напишіть своє запитання (або залиште порожнім)...'
            }
            maxLength={140}
            className="w-full px-4 py-2.5 rounded-xl bg-[#121422] border border-amber-500/30 text-amber-100 placeholder-slate-500 text-sm focus:outline-none focus:border-amber-400 focus:ring-2 focus:ring-amber-500/20 transition-all pr-10 shadow-inner"
          />
          <button
            type="button"
            id="random-question-btn"
            onClick={handleRandomQuestion}
            className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1.5 text-slate-400 hover:text-amber-300 transition-colors"
            title="Випадкове запитання"
          >
            <Dices className="w-4 h-4" />
          </button>
        </div>

        {/* Quick Question Chips */}
        <div>
          <div className="text-[11px] font-medium text-slate-400 mb-1 px-0.5 flex items-center justify-between">
            <span>Швидкі {isCeltic ? 'теми розкладу' : 'запитання'}:</span>
            <span className="text-[10px] text-amber-400/60">натисніть для вибору</span>
          </div>
          <div className="flex gap-1.5 overflow-x-auto pb-1 scrollbar-none text-xs">
            {questionsList.slice(0, 4).map((q) => (
              <button
                key={q}
                type="button"
                onClick={() => handleSelectChip(q)}
                className={`shrink-0 px-3 py-1.5 rounded-lg border text-left transition-all ${
                  activeChip === q
                    ? 'bg-amber-500/20 border-amber-400 text-amber-200 shadow-sm'
                    : 'bg-[#10121d] border-slate-800 text-slate-300 hover:border-amber-500/40 hover:text-amber-100'
                }`}
              >
                {q}
              </button>
            ))}
          </div>
        </div>

        {/* Primary Start Action Button */}
        <motion.button
          whileHover={{ scale: 1.01 }}
          whileTap={{ scale: 0.98 }}
          type="submit"
          id="start-draw-button"
          className="w-full py-3.5 px-6 rounded-xl bg-gradient-to-r from-amber-500 via-amber-400 to-amber-500 text-[#0c0e18] font-bold text-sm tracking-wide shadow-[0_8px_25px_rgba(212,175,55,0.35)] hover:shadow-[0_10px_30px_rgba(212,175,55,0.45)] transition-all flex items-center justify-center gap-2 cursor-pointer"
        >
          <Sparkles className="w-4 h-4 text-[#0c0e18]" />
          <span>
            {isCeltic ? 'Розкласти Кельтський хрест (10 карт)' : `Розкласти карту (Так / Ні)`}
          </span>
          <ArrowRight className="w-4 h-4 text-[#0c0e18]" />
        </motion.button>
      </form>
    </div>
  );
};
