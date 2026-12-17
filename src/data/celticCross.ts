import { CelticCardPlacement, TarotCard } from '../types';

export interface CelticPositionDef {
  index: number; // 1 to 10
  id: string;
  nameUk: string;
  subtitleUk: string;
  questionUk: string;
  icon: string;
  descriptionUk: string;
}

export const CELTIC_POSITIONS: CelticPositionDef[] = [
  {
    index: 1,
    id: 'present',
    nameUk: 'Суть справи',
    subtitleUk: 'Теперішній стан',
    questionUk: 'Що відбувається зараз у центрі вашої ситуації?',
    icon: '📍',
    descriptionUk: 'Серце розкладу. Показує головну тему, стан душі та енергію, яка панує у вашому житті просто зараз.',
  },
  {
    index: 2,
    id: 'challenge',
    nameUk: 'Виклик і перешкода',
    subtitleUk: 'Хрест ситуації',
    questionUk: 'Яка сила протистоїть вам або створює напругу?',
    icon: '⚔️',
    descriptionUk: 'Перехресна карта. Вказує на бар’єр, випробування або фактор тертя, з яким необхідно впоратися.',
  },
  {
    index: 3,
    id: 'foundation',
    nameUk: 'Основа та коріння',
    subtitleUk: 'Підсвідоме / Корінь',
    questionUk: 'Яка глибинна передумова або основа цієї події?',
    icon: '🌱',
    descriptionUk: 'Фундамент ситуації. Приховані підсвідомі мотиви, минулі кармічні передумови або внутрішні переконання.',
  },
  {
    index: 4,
    id: 'past',
    nameUk: 'Минуле, що минає',
    subtitleUk: 'Що відходить',
    questionUk: 'Які нещодавні події втрачають свою силу?',
    icon: '⏳',
    descriptionUk: 'Енергія та обставини, які вже відходять на другий план, але ще залишили свій емоційний відбиток.',
  },
  {
    index: 5,
    id: 'crown',
    nameUk: 'Вінець та мета',
    subtitleUk: 'Найкращий результат',
    questionUk: 'До чого ви свідомо прагнете і що є найвищою метою?',
    icon: '👑',
    descriptionUk: 'Свідомі цілі, найвищий потенціал ситуації та найкращий результат, якого можна досягти за розумних дій.',
  },
  {
    index: 6,
    id: 'future',
    nameUk: 'Найближче майбутнє',
    subtitleUk: 'Перші зміни',
    questionUk: 'Які події розгорнуться найближчим часом?',
    icon: '🔮',
    descriptionUk: 'Наступний крок долі. Події, емоції чи люди, що з’являться на вашому горизонті найближчими тижнями.',
  },
  {
    index: 7,
    id: 'self',
    nameUk: 'Кверент (Ви)',
    subtitleUk: 'Внутрішня позиція',
    questionUk: 'Як ви самі сприймаєте ситуацію та дієте?',
    icon: '👤',
    descriptionUk: 'Ваша власна роль, ставлення, самовідчуття та готовність впливати на події або підкоритися їм.',
  },
  {
    index: 8,
    id: 'environment',
    nameUk: 'Оточення',
    subtitleUk: 'Зовнішній вплив',
    questionUk: 'Як впливають близькі, колеги чи обставини?',
    icon: '👥',
    descriptionUk: 'Зовнішній світ навколо вас: ставлення оточуючих, атмосфера на роботі чи вдома, зовнішні стимули або тиск.',
  },
  {
    index: 9,
    id: 'hopes_fears',
    nameUk: 'Надії та страхи',
    subtitleUk: 'Внутрішні сумніви',
    questionUk: 'Чого ви палко прагнете або найбільше боїтеся?',
    icon: '🎭',
    descriptionUk: 'Дзеркало підсвідомості. Ваші таємні очікування, бажання та глибинні тривоги, що формують ваші реакції.',
  },
  {
    index: 10,
    id: 'outcome',
    nameUk: 'Підсумок',
    subtitleUk: 'Остаточний результат',
    questionUk: 'Яким буде кінцевий підсумок і головний урок?',
    icon: '🏆',
    descriptionUk: 'Кульмінація всього розкладу. Підсумковий вектор розвитку, результат взаємодії всіх попередніх дев’яти сил.',
  },
];

export const CELTIC_QUICK_QUESTIONS: string[] = [
  'Глибинний аналіз моєї поточної життєвої ситуації',
  'Розвиток моїх стосунків та майбутнє з партнером',
  'Кар’єра, фінанси та професійні перспективи',
  'Яке правильне рішення прийняти на важливому роздоріжжі?',
  'Що заважає моєму розвитку і як це подолати?',
  'Куди веде мене мій новий життєвий задум?',
];

// Generate rich contextual interpretation for a card in its specific Celtic Cross position
export function generatePositionInterpretation(
  card: TarotCard,
  isReversed: boolean,
  position: CelticPositionDef
): string {
  const orientationStr = isReversed ? 'у перевернутому положенні' : 'у прямому положенні';
  const keywords = isReversed ? card.reversedKeywords.slice(0, 3).join(', ') : card.uprightKeywords.slice(0, 3).join(', ');
  const baseMeaning = isReversed ? card.reversedExplanation : card.uprightExplanation;

  switch (position.index) {
    case 1: // Present
      return isReversed
        ? `Зараз ви стикаєтеся з тимчасовим застоєм або внутрішньою непевністю. Енергія карти "${card.nameUk}" (${keywords}) вказує, що ситуація вимагає переосмислення та позбавлення від старих ілюзій.`
        : `У центрі вашої ситуації діє потужна енергія карти "${card.nameUk}". Це час, коли ключову роль відіграють ${keywords}. ${baseMeaning}`;

    case 2: // Challenge
      return isReversed
        ? `Головною перешкодою є внутрішнє небажання відпустити контроль або неприйняття змін (${keywords}). Карта радить не опиратися природному плину речей.`
        : `Вашим випробуванням є енергія карти "${card.nameUk}" (${keywords}). Необхідно проявити зрілість і терпіння, щоб цей бар’єр перетворився на сходинку для зростання.`;

    case 3: // Foundation
      return isReversed
        ? `Підґрунтям ситуації є застарілі страхи або невирішені конфлікти (${keywords}). Необхідно заглянути вглиб себе, щоб зцілити корінь проблеми.`
        : `Фундаментом того, що відбувається, є міцне підґрунтя, створене через ${keywords}. Це досвід, на який ви можете сміливо спиратися.`;

    case 4: // Past
      return isReversed
        ? `Минулий період приніс труднощі або втрати (${keywords}), але зараз їхній вплив слабшає. Настав час залишити цей тягар позаду.`
        : `У минулому ви пережили період, сповнений ${keywords}. Цей досвід сформував ваше поточне бачення і підготував до теперішніх викликів.`;

    case 5: // Crown / Best Outcome
      return isReversed
        ? `Ваші очікування можуть бути надто завищеними або дещо викривленими (${keywords}). Спрямуйте увагу на реалістичні та досяжні цілі.`
        : `Найкращий можливий результат ситуації — це досягнення стану карти "${card.nameUk}" (${keywords}). Ви можете здобути гармонію, якщо діятимете послідовно.`;

    case 6: // Near Future
      return isReversed
        ? `Найближчим часом можливі затримки або несподівані нюанси (${keywords}). Не поспішайте з радикальними кроками, дайте подіям дозріти.`
        : `Попереду на вас чекає приплив енергії карти "${card.nameUk}" (${keywords}). Незабаром обставини складуться так, що ви відчуєте позитивний рух уперед.`;

    case 7: // Self
      return isReversed
        ? `Ви відчуваєте певну невпевненість або опір тому, що відбувається (${keywords}). Варто відновити контакт зі своїм внутрішнім "я" та віднайти баланс.`
        : `Ваше ставлення характеризується як ${keywords}. Ви підходите до справи відповідально й усвідомлюєте свою силу.`;

    case 8: // Environment
      return isReversed
        ? `Зовнішнє середовище або люди поруч можуть виявляти пасивність або нерозуміння (${keywords}). Покладайтеся більше на власні сили.`
        : `Оточення, колеги чи близькі транслюють енергію ${keywords}. Ви можете розраховувати на щиру підтримку або сприятливі зовнішні умови.`;

    case 9: // Hopes & Fears
      return isReversed
        ? `У глибині душі вас турбує страх зіткнутися з ${keywords}. Визнайте цей страх — усвідомлення зніме з нього силу тяжіння.`
        : `Ваша найглибша надія пов’язана з прагненням до ${keywords}. Це бажання є вашим внутрішнім компасом у цій ситуації.`;

    case 10: // Outcome
      return isReversed
        ? `Підсумком буде необхідність переглянути підхід: карта "${card.nameUk}" ${orientationStr} (${keywords}) попереджає про важливість уроку та терпіння перед новим стартом.`
        : `Остаточний підсумок — торжество енергії "${card.nameUk}" (${keywords}). Це принесе завершеність, ясність та відчутний якісний результат.`;

    default:
      return `${card.nameUk} (${keywords}): ${baseMeaning}`;
  }
}

// Generate overall synthesis of the Celtic Cross 10-card spread
export function generateCelticSummary(cards: CelticCardPlacement[]): string {
  if (cards.length < 10) return 'Розклад перебуває у процесі формування.';

  const majorCount = cards.filter((c) => c.card.arcana === 'major').length;
  const reversedCount = cards.filter((c) => c.isReversed).length;

  const suitCounts: Record<string, number> = {
    wands: 0,
    cups: 0,
    swords: 0,
    pentacles: 0,
  };
  cards.forEach((c) => {
    if (c.card.suit !== 'major') {
      suitCounts[c.card.suit] = (suitCounts[c.card.suit] || 0) + 1;
    }
  });

  let dominantSuit = '';
  let maxSuitCount = 0;
  Object.entries(suitCounts).forEach(([suit, count]) => {
    if (count > maxSuitCount) {
      maxSuitCount = count;
      dominantSuit = suit;
    }
  });

  const suitNamesUk: Record<string, string> = {
    wands: 'Жезлів (стихія Вогню — активність, пристрасть, починання)',
    cups: 'Кубків (стихія Води — емоції, стосунки, інтуїція)',
    swords: 'Мечів (стихія Повітря — розум, аналітика, подолання криз)',
    pentacles: 'Пентаклів (стихія Землі — фінанси, здоров’я, матеріальні результати)',
  };

  const outcomeCard = cards[9]; // 10th card
  const presentCard = cards[0]; // 1st card

  let arcanaTone = '';
  if (majorCount >= 5) {
    arcanaTone = `У розкладі переважають Старші Аркани (${majorCount} з 10) — це свідчить про важливий кармічний та доленосний період, де задіяні сили вищого порядку.`;
  } else if (majorCount >= 3) {
    arcanaTone = `Присутність ${majorCount} Старших Арканів вказує на гармонійний баланс між зовнішніми життєвими уроками та вашим щоденним вибором.`;
  } else {
    arcanaTone = `Перевага Молодших Арканів свідчить, що ситуація повністю у ваших руках і залежить від конкретних практичних дій.`;
  }

  let suitTone = '';
  if (maxSuitCount >= 3 && dominantSuit) {
    suitTone = ` Домінуюча масть — ${suitNamesUk[dominantSuit]}, що підкреслює головну арену подій.`;
  }

  let balanceTone = '';
  if (reversedCount >= 5) {
    balanceTone = ` Велика кількість перевернутих карт (${reversedCount}) сигналізує про внутрішній опір або приховані затримки, які варто розплутати поступово.`;
  } else {
    balanceTone = ` Більшість карт у прямому положенні вказують на прямий і відкритий розвиток подій без прихованих пасток.`;
  }

  const conclusion = `Шлях від початкового стану (${presentCard.card.nameUk}) веде до підсумку в карті "${outcomeCard.card.nameUk}" (${outcomeCard.isReversed ? 'перевернута' : 'пряма'}), яка дає головну пораду: діяти усвідомлено, довіряючи внутрішньому знанню.`;

  return `${arcanaTone}${suitTone}${balanceTone} ${conclusion}`;
}
