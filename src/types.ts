export type Verdict = 'Так' | 'Ні' | 'Нейтрально';

export type ArcanaType = 'major' | 'minor';
export type TarotSuit = 'major' | 'wands' | 'cups' | 'swords' | 'pentacles';
export type DeckMode = 'all' | 'major' | 'minor' | 'wands' | 'cups' | 'swords' | 'pentacles';
export type SpreadType = 'yes_no' | 'celtic_cross';

export interface CelticCardPlacement {
  positionIndex: number; // 1 to 10
  positionNameUk: string;
  positionSubtitleUk: string;
  positionQuestionUk: string;
  card: TarotCard;
  isReversed: boolean;
  interpretation: string;
}

export interface TarotCard {
  id: string;
  number: number;
  romanNumeral: string;
  nameUk: string;
  nameEn: string;
  imageUrl: string;
  arcana: ArcanaType;
  suit: TarotSuit;
  uprightVerdict: Verdict;
  reversedVerdict: Verdict;
  uprightExplanation: string;
  reversedExplanation: string;
  uprightKeywords: string[];
  reversedKeywords: string[];
  symbolism: string;
  element: string;
}

export interface TarotReading {
  id: string;
  timestamp: number;
  spreadType?: SpreadType;
  question: string;
  // Fields for single-card / primary card (used by yes_no)
  cardId?: string;
  cardNameUk?: string;
  cardRomanNumeral?: string;
  cardImageUrl?: string;
  arcana?: ArcanaType;
  suit?: TarotSuit;
  isReversed?: boolean;
  verdict?: Verdict;
  explanation?: string;
  keywords?: string[];
  // Fields for Celtic Cross
  celticCards?: CelticCardPlacement[];
  overallSummary?: string;
}

export type ScreenState = 'home' | 'draw' | 'result' | 'history';

