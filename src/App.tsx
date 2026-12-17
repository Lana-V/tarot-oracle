/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  DeckMode,
  ScreenState,
  SpreadType,
  TarotCard,
  TarotReading,
  Verdict,
  CelticCardPlacement,
} from './types';
import { TAROT_CARDS, MAJOR_ARCANA, MINOR_ARCANA } from './data/tarotCards';
import { CELTIC_POSITIONS, generatePositionInterpretation, generateCelticSummary } from './data/celticCross';
import { getStoredReadings, saveReading, deleteReading, clearAllReadings } from './utils/storage';
import { AndroidFrame } from './components/AndroidFrame';
import { HomeScreen } from './components/HomeScreen';
import { DrawScreen } from './components/DrawScreen';
import { ResultScreen } from './components/ResultScreen';
import { CelticCrossDraw } from './components/CelticCrossDraw';
import { CelticCrossResult } from './components/CelticCrossResult';
import { HistoryScreen } from './components/HistoryScreen';

export default function App() {
  const [screen, setScreen] = useState<ScreenState>('home');
  const [spreadType, setSpreadType] = useState<SpreadType>('yes_no');
  const [question, setQuestion] = useState<string>('');
  const [deckMode, setDeckMode] = useState<DeckMode>('all');

  // Single card state (for yes/no)
  const [selectedCard, setSelectedCard] = useState<TarotCard>(TAROT_CARDS[0]);
  const [isReversed, setIsReversed] = useState<boolean>(false);

  // Celtic Cross state (for 10 cards)
  const [celticCards, setCelticCards] = useState<CelticCardPlacement[]>([]);
  const [celticSummary, setCelticSummary] = useState<string>('');

  const [readings, setReadings] = useState<TarotReading[]>([]);

  // Load readings from localStorage on mount
  useEffect(() => {
    const loaded = getStoredReadings();
    setReadings(loaded);
  }, []);

  // Filter pool of cards based on selected deck mode
  const getCardPool = (mode: DeckMode): TarotCard[] => {
    switch (mode) {
      case 'major':
        return MAJOR_ARCANA;
      case 'minor':
        return MINOR_ARCANA;
      case 'wands':
        return MINOR_ARCANA.filter((c) => c.suit === 'wands');
      case 'cups':
        return MINOR_ARCANA.filter((c) => c.suit === 'cups');
      case 'swords':
        return MINOR_ARCANA.filter((c) => c.suit === 'swords');
      case 'pentacles':
        return MINOR_ARCANA.filter((c) => c.suit === 'pentacles');
      case 'all':
      default:
        return TAROT_CARDS;
    }
  };

  // Fisher-Yates draw 10 unique cards for Celtic Cross
  const drawCelticCrossCards = (pool: TarotCard[]): CelticCardPlacement[] => {
    const shuffled = [...pool];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    const selectedTen = shuffled.slice(0, 10);
    return selectedTen.map((card, idx) => {
      const pos = CELTIC_POSITIONS[idx] || CELTIC_POSITIONS[0];
      const rev = Math.random() < 0.35;
      const interpretation = generatePositionInterpretation(card, rev, pos);
      return {
        positionIndex: pos.index,
        positionNameUk: pos.nameUk,
        positionSubtitleUk: pos.subtitleUk,
        positionQuestionUk: pos.questionUk,
        card,
        isReversed: rev,
        interpretation,
      };
    });
  };

  // Prepare cards based on spread and start draw
  const handleStartReading = () => {
    const pool = getCardPool(deckMode);

    if (spreadType === 'celtic_cross') {
      const placements = drawCelticCrossCards(pool);
      const summary = generateCelticSummary(placements);
      setCelticCards(placements);
      setCelticSummary(summary);
      setScreen('draw');
    } else {
      const randomIndex = Math.floor(Math.random() * pool.length);
      const card = pool[randomIndex] || TAROT_CARDS[0];
      const reversed = Math.random() < 0.35;

      setSelectedCard(card);
      setIsReversed(reversed);
      setScreen('draw');
    }
  };

  // Called when card is revealed in draw screen for Yes/No
  const handleCardRevealed = () => {
    const verdict: Verdict = isReversed ? selectedCard.reversedVerdict : selectedCard.uprightVerdict;
    const explanation = isReversed ? selectedCard.reversedExplanation : selectedCard.uprightExplanation;
    const keywords = isReversed ? selectedCard.reversedKeywords : selectedCard.uprightKeywords;

    const newReading: TarotReading = {
      id: `reading_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
      timestamp: Date.now(),
      spreadType: 'yes_no',
      question: question.trim(),
      cardId: selectedCard.id,
      cardNameUk: selectedCard.nameUk,
      cardRomanNumeral: selectedCard.romanNumeral,
      cardImageUrl: selectedCard.imageUrl,
      arcana: selectedCard.arcana,
      suit: selectedCard.suit,
      isReversed,
      verdict,
      explanation,
      keywords,
    };

    // Save to local storage
    const updated = saveReading(newReading);
    setReadings(updated);

    // Switch to result screen
    setScreen('result');
  };

  // Called when Celtic Cross cards are fully revealed
  const handleCelticComplete = () => {
    const newReading: TarotReading = {
      id: `celtic_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
      timestamp: Date.now(),
      spreadType: 'celtic_cross',
      question: question.trim(),
      celticCards,
      overallSummary: celticSummary,
    };

    const updated = saveReading(newReading);
    setReadings(updated);
    setScreen('result');
  };

  const handleNewReading = () => {
    setQuestion('');
    setScreen('home');
  };

  const handleDeleteReading = (id: string) => {
    const updated = deleteReading(id);
    setReadings(updated);
  };

  const handleClearAllHistory = () => {
    clearAllReadings();
    setReadings([]);
  };

  const handleViewReading = (reading: TarotReading) => {
    if (reading.spreadType === 'celtic_cross' && reading.celticCards) {
      setSpreadType('celtic_cross');
      setQuestion(reading.question || '');
      setCelticCards(reading.celticCards);
      setCelticSummary(reading.overallSummary || '');
      setScreen('result');
    } else if (reading.cardId) {
      setSpreadType('yes_no');
      setQuestion(reading.question || '');
      const foundCard = TAROT_CARDS.find((c) => c.id === reading.cardId) || {
        id: reading.cardId,
        number: 0,
        romanNumeral: reading.cardRomanNumeral || '0',
        nameUk: reading.cardNameUk || 'Карта',
        nameEn: '',
        imageUrl: reading.cardImageUrl || '',
        arcana: reading.arcana || 'major',
        suit: reading.suit || 'major',
        uprightVerdict: reading.verdict || 'Так',
        reversedVerdict: reading.verdict || 'Так',
        uprightExplanation: reading.explanation || '',
        reversedExplanation: reading.explanation || '',
        uprightKeywords: reading.keywords || [],
        reversedKeywords: reading.keywords || [],
        symbolism: '',
        element: '',
      };
      setSelectedCard(foundCard);
      setIsReversed(!!reading.isReversed);
      setScreen('result');
    }
  };

  const currentVerdict: Verdict = isReversed ? selectedCard.reversedVerdict : selectedCard.uprightVerdict;
  const currentExplanation = isReversed ? selectedCard.reversedExplanation : selectedCard.uprightExplanation;

  return (
    <AndroidFrame
      activeScreen={screen}
      onOpenHistory={() => setScreen('history')}
      onGoHome={() => setScreen('home')}
      historyCount={readings.length}
    >
      <AnimatePresence mode="wait">
        {screen === 'home' && (
          <motion.div
            key="home"
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -10 }}
            transition={{ duration: 0.25 }}
            className="flex-1 flex flex-col"
          >
            <HomeScreen
              spreadType={spreadType}
              setSpreadType={setSpreadType}
              question={question}
              setQuestion={setQuestion}
              deckMode={deckMode}
              setDeckMode={setDeckMode}
              totalCardsInPool={getCardPool(deckMode).length}
              onStartReading={handleStartReading}
            />
          </motion.div>
        )}

        {screen === 'draw' && (
          <motion.div
            key="draw"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.25 }}
            className="flex-1 flex flex-col"
          >
            {spreadType === 'celtic_cross' ? (
              <CelticCrossDraw
                question={question}
                cards={celticCards}
                onComplete={handleCelticComplete}
                onCancel={() => setScreen('home')}
              />
            ) : (
              <DrawScreen
                question={question}
                card={selectedCard}
                isReversed={isReversed}
                onCardRevealed={handleCardRevealed}
                onCancel={() => setScreen('home')}
              />
            )}
          </motion.div>
        )}

        {screen === 'result' && (
          <motion.div
            key="result"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.28 }}
            className="flex-1 flex flex-col"
          >
            {spreadType === 'celtic_cross' ? (
              <CelticCrossResult
                question={question}
                cards={celticCards}
                overallSummary={celticSummary}
                onNewReading={handleNewReading}
              />
            ) : (
              <ResultScreen
                question={question}
                card={selectedCard}
                isReversed={isReversed}
                verdict={currentVerdict}
                explanation={currentExplanation}
                onNewReading={handleNewReading}
              />
            )}
          </motion.div>
        )}

        {screen === 'history' && (
          <motion.div
            key="history"
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 10 }}
            transition={{ duration: 0.25 }}
            className="flex-1 flex flex-col"
          >
            <HistoryScreen
              readings={readings}
              onBack={() => setScreen('home')}
              onDeleteReading={handleDeleteReading}
              onClearAll={handleClearAllHistory}
              onStartNew={handleNewReading}
              onViewReading={handleViewReading}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </AndroidFrame>
  );
}
