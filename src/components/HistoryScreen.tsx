import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { TarotReading, Verdict } from '../types';
import { SUIT_INFO } from '../data/tarotCards';
import {
  History,
  Trash2,
  ArrowLeft,
  ChevronDown,
  ChevronUp,
  Clock,
  Compass,
  CheckCircle2,
  XCircle,
  HelpCircle,
  RotateCcw,
  Layers,
  Sparkles,
  Eye,
} from 'lucide-react';
import { sound } from '../utils/audio';

interface HistoryScreenProps {
  readings: TarotReading[];
  onBack: () => void;
  onDeleteReading: (id: string) => void;
  onClearAll: () => void;
  onStartNew: () => void;
  onViewReading?: (reading: TarotReading) => void;
}

export const HistoryScreen: React.FC<HistoryScreenProps> = ({
  readings,
  onBack,
  onDeleteReading,
  onClearAll,
  onStartNew,
  onViewReading,
}) => {
  const [spreadFilter, setSpreadFilter] = useState<'all' | 'yes_no' | 'celtic_cross'>('all');
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [showClearConfirm, setShowClearConfirm] = useState(false);

  const filteredReadings = readings.filter((r) => {
    if (spreadFilter === 'all') return true;
    const readingType = r.spreadType || 'yes_no';
    return readingType === spreadFilter;
  });

  const formatDate = (timestamp: number) => {
    const d = new Date(timestamp);
    return d.toLocaleDateString('uk-UA', {
      day: 'numeric',
      month: 'short',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const getVerdictBadge = (verdict?: Verdict) => {
    if (!verdict) return null;
    switch (verdict) {
      case 'Так':
        return (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/40">
            <CheckCircle2 className="w-3 h-3 text-emerald-400" />
            ТАК
          </span>
        );
      case 'Ні':
        return (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-rose-500/20 text-rose-300 border border-rose-500/40">
            <XCircle className="w-3 h-3 text-rose-400" />
            НІ
          </span>
        );
      case 'Нейтрально':
        return (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-500/20 text-amber-300 border border-amber-500/40">
            <HelpCircle className="w-3 h-3 text-amber-400" />
            НЕЙТРАЛЬНО
          </span>
        );
    }
  };

  return (
    <div className="flex-1 flex flex-col justify-between p-4 sm:p-5 text-slate-100 overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between pb-2.5 border-b border-amber-500/15 shrink-0">
        <button
          type="button"
          onClick={() => {
            sound.playTap();
            onBack();
          }}
          className="p-1.5 -ml-1 text-slate-400 hover:text-amber-200 rounded-lg transition-colors flex items-center gap-1 text-xs"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Назад</span>
        </button>

        <div className="flex items-center gap-1.5 text-xs font-semibold text-amber-200">
          <History className="w-4 h-4 text-amber-400" />
          <span>Історія розкладів ({readings.length})</span>
        </div>

        {readings.length > 0 ? (
          <button
            type="button"
            onClick={() => setShowClearConfirm(true)}
            className="p-1.5 text-slate-400 hover:text-rose-400 rounded-lg transition-colors"
            title="Очистити історію"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        ) : (
          <div className="w-7" />
        )}
      </div>

      {/* Clear Confirmation Modal / Banner */}
      <AnimatePresence>
        {showClearConfirm && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="p-3 my-2 rounded-xl bg-rose-950/80 border border-rose-500/40 text-rose-200 text-xs shrink-0 flex items-center justify-between gap-2 shadow-lg"
          >
            <span>Очистити всю історію розкладів?</span>
            <div className="flex gap-1.5">
              <button
                type="button"
                onClick={() => {
                  sound.playTap();
                  onClearAll();
                  setShowClearConfirm(false);
                }}
                className="px-2.5 py-1 rounded bg-rose-600 hover:bg-rose-500 text-white font-bold"
              >
                Так
              </button>
              <button
                type="button"
                onClick={() => setShowClearConfirm(false)}
                className="px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-200"
              >
                Скасувати
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Filter Tabs by Spread Type */}
      <div className="flex items-center justify-center gap-1 p-1 bg-[#10121d] rounded-xl border border-slate-800 text-xs my-2.5 shrink-0">
        <button
          type="button"
          onClick={() => {
            sound.playTap();
            setSpreadFilter('all');
          }}
          className={`flex-1 py-1.5 px-2 rounded-lg font-medium transition-all ${
            spreadFilter === 'all'
              ? 'bg-amber-500/20 text-amber-200 border border-amber-400/50 shadow-sm'
              : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          Всі ({readings.length})
        </button>
        <button
          type="button"
          onClick={() => {
            sound.playTap();
            setSpreadFilter('yes_no');
          }}
          className={`flex-1 py-1.5 px-2 rounded-lg font-medium transition-all ${
            spreadFilter === 'yes_no'
              ? 'bg-amber-500/20 text-amber-200 border border-amber-400/50 shadow-sm'
              : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          Так / Ні
        </button>
        <button
          type="button"
          onClick={() => {
            sound.playTap();
            setSpreadFilter('celtic_cross');
          }}
          className={`flex-1 py-1.5 px-2 rounded-lg font-medium transition-all ${
            spreadFilter === 'celtic_cross'
              ? 'bg-amber-500/20 text-amber-200 border border-amber-400/50 shadow-sm'
              : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          Кельтський хрест
        </button>
      </div>

      {/* Scrollable list */}
      <div className="flex-1 overflow-y-auto space-y-2.5 pr-0.5 scrollbar-thin">
        {readings.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-center p-6 text-slate-400">
            <div className="w-12 h-12 rounded-full border border-amber-500/30 flex items-center justify-center mb-3 bg-[#111320]">
              <History className="w-6 h-6 text-amber-400/60" />
            </div>
            <p className="text-sm font-semibold text-slate-300">Історія порожня</p>
            <p className="text-xs text-slate-500 mt-1 max-w-xs">
              Розкладіть карту на запитання або спробуйте Кельтський хрест, і результат збережеться тут.
            </p>
          </div>
        ) : filteredReadings.length === 0 ? (
          <div className="text-center py-12 text-slate-500 text-xs">
            Немає розкладів для обраного фільтра
          </div>
        ) : (
          filteredReadings.map((reading) => {
            const isExpanded = expandedId === reading.id;
            const isCeltic = reading.spreadType === 'celtic_cross';

            if (isCeltic && reading.celticCards) {
              // CELTIC CROSS ITEM
              const outcomeCard = reading.celticCards[9] || reading.celticCards[0];
              return (
                <div
                  key={reading.id}
                  className="rounded-xl bg-[#111320] border border-amber-500/30 overflow-hidden transition-all hover:border-amber-400/50"
                >
                  <div
                    onClick={() => {
                      sound.playTap();
                      setExpandedId(isExpanded ? null : reading.id);
                    }}
                    className="p-3 flex items-center gap-3 cursor-pointer select-none"
                  >
                    {/* Outcome card thumbnail */}
                    <div className="w-11 h-16 rounded-md overflow-hidden border border-amber-400/60 bg-slate-950 shrink-0 relative flex items-center justify-center">
                      <img
                        src={outcomeCard.card.imageUrl}
                        alt=""
                        referrerPolicy="no-referrer"
                        className={`w-full h-full object-cover ${outcomeCard.isReversed ? 'rotate-180' : ''}`}
                        loading="lazy"
                      />
                      <span className="absolute bottom-0.5 right-0.5 bg-black/80 text-amber-300 text-[8px] font-bold px-1 rounded">
                        10
                      </span>
                    </div>

                    {/* Details */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-1 mb-0.5">
                        <span className="inline-flex items-center gap-1 text-[10px] font-bold text-amber-300 uppercase tracking-wide">
                          <Compass className="w-3 h-3 text-amber-400" />
                          Кельтський хрест
                        </span>
                        <span className="text-[10px] font-mono text-amber-400/80 bg-amber-500/10 px-1.5 py-0.2 rounded border border-amber-500/20">
                          10 карт
                        </span>
                      </div>

                      <p className="text-xs text-slate-200 font-bold truncate">
                        {reading.question.trim() ? reading.question : 'Загальний аналіз ситуації'}
                      </p>

                      <div className="flex items-center justify-between text-[10px] text-slate-400 mt-1">
                        <span className="flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {formatDate(reading.timestamp)}
                        </span>
                        <span className="text-amber-300/80">
                          Підсумок: {outcomeCard.card.nameUk}
                        </span>
                      </div>
                    </div>

                    <div className="text-slate-500 shrink-0">
                      {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                    </div>
                  </div>

                  {/* Expanded Celtic details */}
                  <AnimatePresence>
                    {isExpanded && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="px-3 pb-3 pt-1 text-xs text-slate-300 border-t border-slate-800/80 bg-[#0d0e18]"
                      >
                        {/* 10 cards mini grid */}
                        <div className="grid grid-cols-5 gap-1.5 my-2">
                          {reading.celticCards.map((c, i) => (
                            <div key={i} className="flex flex-col items-center">
                              <div className="w-full aspect-[2/3] rounded overflow-hidden border border-slate-700 relative bg-black">
                                <img
                                  src={c.card.imageUrl}
                                  alt=""
                                  className={`w-full h-full object-cover ${c.isReversed ? 'rotate-180' : ''}`}
                                  referrerPolicy="no-referrer"
                                />
                                <span className="absolute top-0.5 left-0.5 bg-black/80 text-amber-300 text-[7px] font-bold px-0.5 rounded">
                                  {c.positionIndex}
                                </span>
                              </div>
                              <span className="text-[8px] text-slate-400 truncate w-full text-center mt-0.5">
                                {c.card.nameUk}
                              </span>
                            </div>
                          ))}
                        </div>

                        {reading.overallSummary && (
                          <div className="mt-2 p-2 rounded-lg bg-[#121422] border border-amber-500/20 text-[11px] text-slate-300 leading-relaxed">
                            <span className="font-semibold text-amber-300">Підсумок: </span>
                            {reading.overallSummary}
                          </div>
                        )}

                        <div className="mt-2.5 pt-2 border-t border-slate-800/60 flex items-center justify-between">
                          {onViewReading && (
                            <button
                              type="button"
                              onClick={() => onViewReading(reading)}
                              className="text-[11px] text-amber-400 hover:text-amber-300 flex items-center gap-1 font-semibold"
                            >
                              <Eye className="w-3.5 h-3.5" />
                              <span>Відкрити повний розклад</span>
                            </button>
                          )}
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              onDeleteReading(reading.id);
                            }}
                            className="text-[11px] text-rose-400/80 hover:text-rose-300 flex items-center gap-1 transition-colors ml-auto"
                          >
                            <Trash2 className="w-3 h-3" />
                            <span>Видалити</span>
                          </button>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            }

            // SINGLE CARD (YES / NO) ITEM
            return (
              <div
                key={reading.id}
                className="rounded-xl bg-[#111320] border border-amber-500/20 overflow-hidden transition-all hover:border-amber-400/40"
              >
                {/* Item header */}
                <div
                  onClick={() => {
                    sound.playTap();
                    setExpandedId(isExpanded ? null : reading.id);
                  }}
                  className="p-3 flex items-center gap-3 cursor-pointer select-none"
                >
                  {/* Card thumbnail with orientation */}
                  <div className="w-11 h-16 rounded-md overflow-hidden border border-amber-400/40 bg-slate-950 shrink-0 relative flex items-center justify-center">
                    <img
                      src={reading.cardImageUrl}
                      alt={reading.cardNameUk}
                      referrerPolicy="no-referrer"
                      className={`w-full h-full object-cover ${reading.isReversed ? 'rotate-180' : ''}`}
                      loading="lazy"
                    />
                  </div>

                  {/* Details */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-1 mb-0.5">
                      <div className="flex items-center gap-1.5 min-w-0">
                        <span className="font-cinzel text-xs font-bold text-amber-100 truncate">
                          {reading.cardNameUk}
                        </span>
                        <span className="text-[10px] text-amber-400/70 font-mono">
                          {reading.cardRomanNumeral}
                        </span>
                        {reading.suit && reading.suit !== 'major' && (
                          <span className="text-[9px] px-1.5 py-0.2 rounded bg-slate-800/90 text-amber-300/80 border border-slate-700/60 shrink-0">
                            {SUIT_INFO[reading.suit]?.icon} {SUIT_INFO[reading.suit]?.nameUk}
                          </span>
                        )}
                        {reading.arcana === 'major' && (
                          <span className="text-[9px] px-1.5 py-0.2 rounded bg-amber-500/10 text-amber-300/80 border border-amber-500/20 shrink-0">
                            Старший
                          </span>
                        )}
                      </div>
                      {getVerdictBadge(reading.verdict)}
                    </div>

                    <p className="text-xs text-slate-300 font-medium truncate">
                      {reading.question.trim() ? reading.question : 'Загальний оракул'}
                    </p>

                    <div className="flex items-center justify-between text-[10px] text-slate-500 mt-1">
                      <span className="flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {formatDate(reading.timestamp)}
                      </span>
                      <span className="flex items-center gap-1 text-slate-400">
                        <Compass className={`w-3 h-3 ${reading.isReversed ? 'rotate-180 text-rose-400' : 'text-amber-400'}`} />
                        {reading.isReversed ? 'Перевернута' : 'Пряма'}
                      </span>
                    </div>
                  </div>

                  <div className="text-slate-500 shrink-0">
                    {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                  </div>
                </div>

                {/* Expanded explanation details */}
                <AnimatePresence>
                  {isExpanded && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="px-3.5 pb-3.5 pt-1 text-xs text-slate-300 border-t border-slate-800/80 bg-[#0d0e18]"
                    >
                      <div className="text-[11px] font-semibold text-amber-300 mb-1">
                        Пояснення значення:
                      </div>
                      <p className="text-[12px] leading-relaxed text-slate-300">
                        {reading.explanation}
                      </p>
                      
                      {reading.keywords && reading.keywords.length > 0 && (
                        <div className="flex flex-wrap gap-1 mt-2">
                          {reading.keywords.map((k) => (
                            <span
                              key={k}
                              className="text-[9px] px-1.5 py-0.5 rounded bg-slate-800/80 text-slate-300"
                            >
                              #{k}
                            </span>
                          ))}
                        </div>
                      )}

                      <div className="mt-2.5 pt-2 border-t border-slate-800/60 flex items-center justify-between">
                        {onViewReading && (
                          <button
                            type="button"
                            onClick={() => onViewReading(reading)}
                            className="text-[11px] text-amber-400 hover:text-amber-300 flex items-center gap-1 font-semibold"
                          >
                            <Eye className="w-3.5 h-3.5" />
                            <span>Переглянути карту</span>
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            onDeleteReading(reading.id);
                          }}
                          className="text-[11px] text-rose-400/80 hover:text-rose-300 flex items-center gap-1 transition-colors ml-auto"
                        >
                          <Trash2 className="w-3 h-3" />
                          <span>Видалити запис</span>
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })
        )}
      </div>

      {/* Bottom Action */}
      <div className="pt-2 shrink-0 border-t border-amber-500/10">
        <button
          type="button"
          onClick={() => {
            sound.playTap();
            onStartNew();
          }}
          className="w-full py-3 rounded-xl bg-gradient-to-r from-amber-500 to-amber-400 text-[#0c0e18] text-xs font-bold transition-all shadow-[0_4px_15px_rgba(212,175,55,0.3)] flex items-center justify-center gap-1.5"
        >
          <RotateCcw className="w-4 h-4 text-[#0c0e18]" />
          <span>Новий розклад</span>
        </button>
      </div>
    </div>
  );
};
