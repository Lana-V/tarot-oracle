import React, { useState } from 'react';
import { motion } from 'motion/react';
import { TarotCard, Verdict } from '../types';
import { SUIT_INFO } from '../data/tarotCards';
import { TarotCardView } from './TarotCardView';
import {
  CheckCircle2,
  XCircle,
  HelpCircle,
  RotateCcw,
  Share2,
  Copy,
  BookmarkCheck,
  Compass,
  Sparkles,
} from 'lucide-react';
import { sound } from '../utils/audio';

interface ResultScreenProps {
  question: string;
  card: TarotCard;
  isReversed: boolean;
  verdict: Verdict;
  explanation: string;
  onNewReading: () => void;
}

export const ResultScreen: React.FC<ResultScreenProps> = ({
  question,
  card,
  isReversed,
  verdict,
  explanation,
  onNewReading,
}) => {
  const [copied, setCopied] = useState(false);

  // Verdict style configurations
  const verdictConfig = {
    Так: {
      label: 'ТАК',
      badgeClass: 'bg-emerald-500/20 text-emerald-300 border-emerald-400/50 shadow-[0_0_20px_rgba(16,185,129,0.3)]',
      icon: <CheckCircle2 className="w-6 h-6 text-emerald-400" />,
      accentColor: 'text-emerald-400',
    },
    Ні: {
      label: 'НІ',
      badgeClass: 'bg-rose-500/20 text-rose-300 border-rose-400/50 shadow-[0_0_20px_rgba(244,63,94,0.3)]',
      icon: <XCircle className="w-6 h-6 text-rose-400" />,
      accentColor: 'text-rose-400',
    },
    Нейтрально: {
      label: 'НЕЙТРАЛЬНО',
      badgeClass: 'bg-amber-500/20 text-amber-300 border-amber-400/50 shadow-[0_0_20px_rgba(245,158,11,0.3)]',
      icon: <HelpCircle className="w-6 h-6 text-amber-400" />,
      accentColor: 'text-amber-400',
    },
  }[verdict];

  const keywords = isReversed ? card.reversedKeywords : card.uprightKeywords;

  const handleCopy = async () => {
    sound.playTap();
    const shareText = `🔮 Таро Так / Ні:
Запитання: ${question.trim() ? question : 'Загальний розклад'}
Карта: ${card.nameUk} (${card.romanNumeral}) — ${isReversed ? 'Перевернута' : 'Пряма'}
Відповідь: ${verdict}
Пояснення: ${explanation}`;

    try {
      if (navigator.clipboard) {
        await navigator.clipboard.writeText(shareText);
        setCopied(true);
        setTimeout(() => setCopied(false), 2500);
      }
    } catch {
      // Fallback
    }
  };

  return (
    <div className="flex-1 flex flex-col justify-between p-4 sm:p-5 text-slate-100 overflow-y-auto">
      {/* Top Question banner */}
      <div className="text-center px-3 py-2 rounded-xl bg-[#111320] border border-amber-500/20 mb-3 shrink-0">
        <div className="text-[10px] uppercase font-semibold text-amber-400/70 tracking-wider">
          Питання:
        </div>
        <p className="text-xs sm:text-sm text-amber-100 font-medium line-clamp-1 italic">
          {question.trim() ? `«${question.trim()}»` : '«Загальний оракул»'}
        </p>
      </div>

      {/* Main Result Card Showcase */}
      <div className="flex flex-col items-center my-auto py-1">
        {/* BIG CLEAR VERDICT BADGE */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', damping: 14, stiffness: 200 }}
          className={`px-6 py-2 rounded-2xl border-2 flex items-center gap-2.5 mb-4 ${verdictConfig.badgeClass}`}
        >
          {verdictConfig.icon}
          <div className="flex flex-col text-left">
            <span className="text-[10px] tracking-widest font-semibold uppercase opacity-80 leading-none">
              Відповідь
            </span>
            <span className="font-cinzel text-xl sm:text-2xl font-black tracking-wider leading-tight">
              {verdictConfig.label}
            </span>
          </div>
        </motion.div>

        {/* The Card View */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.1, duration: 0.5 }}
          className="relative flex justify-center"
        >
          <TarotCardView
            card={card}
            isReversed={isReversed}
            isFlipped={true}
            size="md"
            showDetails={true}
          />
        </motion.div>

        {/* Card Name & Orientation Info */}
        <div className="text-center mt-3.5">
          <div className="flex items-center justify-center gap-1.5 text-[11px] text-amber-400 font-semibold tracking-wide uppercase">
            <Sparkles className="w-3 h-3 text-amber-400" />
            <span>
              {card.arcana === 'major'
                ? `${card.romanNumeral} Старший Аркан`
                : `${SUIT_INFO[card.suit]?.icon || '✨'} Молодший Аркан • ${SUIT_INFO[card.suit]?.nameUk || ''} (${card.romanNumeral})`}
            </span>
          </div>
          <h2 className="font-cinzel text-xl font-bold text-amber-100 tracking-wide mt-0.5">
            {card.nameUk}
          </h2>
          <div className="flex items-center justify-center gap-2 mt-1">
            <span className="text-[11px] px-2 py-0.5 rounded-md bg-[#161928] border border-amber-500/20 text-slate-300">
              {card.nameEn}
            </span>
            <span className="flex items-center gap-1 text-[11px] px-2 py-0.5 rounded-md bg-amber-500/10 border border-amber-500/30 text-amber-200">
              <Compass className={`w-3 h-3 ${isReversed ? 'rotate-180 text-rose-400' : 'text-amber-400'}`} />
              {isReversed ? 'Перевернуте положення' : 'Пряме положення'}
            </span>
          </div>
        </div>

        {/* Keywords tags */}
        <div className="flex flex-wrap justify-center gap-1 mt-2.5 max-w-xs">
          {keywords.map((kw) => (
            <span
              key={kw}
              className="text-[10px] px-2 py-0.5 rounded-full bg-[#151726] border border-slate-700/60 text-slate-300"
            >
              #{kw}
            </span>
          ))}
        </div>

        {/* 2-3 Sentence Clear Explanation Box */}
        <div className="mt-3.5 w-full p-3.5 rounded-2xl bg-[#111320] border border-amber-500/25 relative shadow-inner">
          <div className="text-[11px] font-semibold text-amber-300/80 mb-1 flex items-center justify-between">
            <span>Тлумачення карти для «{verdict}»:</span>
            <span className="flex items-center gap-1 text-[10px] text-emerald-400">
              <BookmarkCheck className="w-3 h-3" />
              <span>Збережено в історію</span>
            </span>
          </div>
          <p className="text-xs sm:text-[13px] leading-relaxed text-slate-200">
            {explanation}
          </p>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="grid grid-cols-2 gap-2 mt-3 shrink-0">
        <button
          type="button"
          id="copy-reading-button"
          onClick={handleCopy}
          className="py-3 px-3 rounded-xl bg-[#141624] hover:bg-[#1a1e32] border border-amber-500/30 text-amber-200 text-xs font-semibold transition-colors flex items-center justify-center gap-1.5"
        >
          {copied ? (
            <>
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>Скопійовано!</span>
            </>
          ) : (
            <>
              <Copy className="w-4 h-4 text-amber-400" />
              <span>Скопіювати</span>
            </>
          )}
        </button>

        <button
          type="button"
          id="new-reading-button"
          onClick={() => {
            sound.playTap();
            onNewReading();
          }}
          className="py-3 px-3 rounded-xl bg-gradient-to-r from-amber-500 to-amber-400 hover:from-amber-400 hover:to-amber-500 text-[#0c0e18] text-xs font-bold transition-all shadow-[0_4px_15px_rgba(212,175,55,0.3)] flex items-center justify-center gap-1.5"
        >
          <RotateCcw className="w-4 h-4 text-[#0c0e18]" />
          <span>Нове запитання</span>
        </button>
      </div>
    </div>
  );
};
