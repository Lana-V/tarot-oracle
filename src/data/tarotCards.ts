import { TarotCard, TarotSuit } from '../types';
import { MAJOR_ARCANA } from './majorArcana';
import { MINOR_ARCANA } from './minorArcana';

export { MAJOR_ARCANA } from './majorArcana';
export { MINOR_ARCANA } from './minorArcana';

// All 78 cards of the full Rider-Waite-Smith deck
export const TAROT_CARDS: TarotCard[] = [
  ...MAJOR_ARCANA,
  ...MINOR_ARCANA,
];

export const SUIT_INFO: Record<TarotSuit, { nameUk: string; elementUk: string; icon: string }> = {
  major: {
    nameUk: 'Старші Аркани',
    elementUk: 'Вищі сили',
    icon: '✨',
  },
  wands: {
    nameUk: 'Жезли',
    elementUk: 'Вогонь • Дія та пристрасть',
    icon: '🔥',
  },
  cups: {
    nameUk: 'Кубки',
    elementUk: 'Вода • Почуття та кохання',
    icon: '💧',
  },
  swords: {
    nameUk: 'Мечі',
    elementUk: 'Повітря • Розум та істина',
    icon: '⚔️',
  },
  pentacles: {
    nameUk: 'Пентаклі',
    elementUk: 'Земля • Гроші та добробут',
    icon: '🪙',
  },
};

export const QUICK_QUESTIONS: string[] = [
  'Чи здійсниться задумане найближчим часом?',
  'Чи варто мені починати нову справу зараз?',
  'Чи буде майбутня зустріч чи розмова вдалою?',
  'Чи щирі почуття та наміри цієї людини?',
  'Чи принесе це рішення фінансову користь?',
  'Чи настав час зробити рішучий крок уперед?',
];
