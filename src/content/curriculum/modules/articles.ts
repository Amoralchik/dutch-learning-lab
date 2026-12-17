import type { CurriculumModule, CurriculumRule, ExerciseDef } from '../types';
import { exerciseFactory, fixedChoice, free, generated, match, sort, text, tokens } from '../helpers';

const GEN = generated('Workbook pages for this module were not supplied; content is app-written A1–A2 material.');

export const articlesModule: CurriculumModule = {
  id: 'articles',
  order: 6,
  stage: 1,
  title: 'Articles & Vocabulary',
  dutchTitle: 'Lidwoorden & woordenschat',
  icon: 'Shirt',
  summary: 'Every noun with its article: de or het, -je words, plurals, deze/dit and the adjective -e — practised with clothing.',
  objectives: [
    'Learn every noun together with de or het.',
    'Know that every diminutive (-je) is a het-word and every plural takes de.',
    'Form plurals with -en and -s.',
    'Choose deze/die or dit/dat.',
    'Add -e to an adjective in the right places (een rode jas, een rood shirt).',
    'Name clothes and say what you are wearing.',
  ],
  topics: [
    {
      id: 'art-t-lidwoord',
      title: 'de or het',
      dutchTitle: 'De of het',
      ruleIds: ['art-de-het', 'art-je'],
      vocabIds: ['shirt', 'broek', 'jas', 'schoen', 'sok', 'trui', 'rok', 'jurk', 'hoed', 'sjaal', 'handschoen', 'bril', 'tas', 'overhemd', 'meisje', 'jongen', 'jasje'],
    },
    {
      id: 'art-t-meervoud',
      title: 'Plurals',
      dutchTitle: 'Meervoud',
      ruleIds: ['art-meervoud'],
      vocabIds: ['schoen', 'sok', 'jas', 'kind', 'huis'],
    },
    {
      id: 'art-t-zin',
      title: 'In a sentence',
      dutchTitle: 'In de zin',
      ruleIds: ['art-deze-dit', 'art-adjectief'],
      vocabIds: ['shirt', 'jas'],
    },
  ],
  path: [
    { id: 'zelfstandig', title: 'Noun', dutchTitle: 'Zelfstandig naamwoord', description: 'Name the thing from the picture.' },
    { id: 'lidwoord', title: 'De / Het', dutchTitle: 'De / het', description: 'Pick the article; -je is always het.' },
    { id: 'meervoud', title: 'Plural', dutchTitle: 'Meervoud', description: '-en or -s, and always de.' },
    { id: 'zin', title: 'Sentence', dutchTitle: 'Toepassing in de zin', description: 'deze/dit and adjective endings.' },
  ],
  source: GEN,
};

export const articlesRules: CurriculumRule[] = [
  {
    id: 'art-de-het',
    moduleId: 'articles',
    topicId: 'art-t-lidwoord',
    title: 'de or het',
    dutchTerm: 'lidwoorden: de / het / een',
    difficulty: 1,
    source: GEN,
    summary: 'About 2/3 of nouns take de. Learn each noun with its article. een is the same for both.',
    explanation: {
      rule: 'Every Dutch noun is a de-word or a het-word. The article belongs to the word, so you learn it together with the noun.',
      whenToUse: 'Every time you say “the”. For “a” it is always een.',
      howToConstruct: ['Learn the pair: de jas, het shirt.', 'Not sure? de is the better guess.', 'Compound words take the article of the last part: de broekzak, het overhemd.'],
      examples: [
        { nl: 'de jas — een jas', en: 'the coat — a coat' },
        { nl: 'het shirt — een shirt', en: 'the shirt — a shirt' },
      ],
      commonMistakes: ['“het broek”: broek is a de-word.', '“de overhemd”: overhemd is a het-word.'],
      exceptions: ['People are usually de (de man, de vrouw) — but het kind, het meisje.'],
      relatedRuleIds: ['art-je', 'art-meervoud', 'art-adjectief'],
      grammarTopicIds: ['de-het'],
    },
  },
  {
    id: 'art-je',
    moduleId: 'articles',
    topicId: 'art-t-lidwoord',
    title: 'Diminutives are always het',
    dutchTerm: 'verkleinwoorden (-je)',
    difficulty: 1,
    source: GEN,
    summary: 'Every word ending in -je, -tje, -pje is a het-word: de jas → het jasje, de tas → het tasje.',
    explanation: {
      rule: 'A diminutive (verkleinwoord) is always a het-word, whatever the article of the original noun.',
      whenToUse: 'With every small or affectionate form: het jasje, het huisje, het meisje.',
      howToConstruct: ['Add -je (or -tje, -pje): jas → jasje.', 'Use het: het jasje.'],
      examples: [{ nl: 'Het jasje is te klein.', en: 'The little jacket is too small.' }],
      commonMistakes: ['“de meisje”.'],
      exceptions: [],
      relatedRuleIds: ['art-de-het'],
      grammarTopicIds: ['de-het'],
    },
  },
  {
    id: 'art-meervoud',
    moduleId: 'articles',
    topicId: 'art-t-meervoud',
    title: 'Plurals: -en or -s, always de',
    dutchTerm: 'meervoud',
    difficulty: 2,
    source: GEN,
    summary: 'Most nouns add -en (schoenen, jassen); nouns in -el, -er, -je and many loanwords add -s (meisjes, shirts). Every plural takes de.',
    explanation: {
      rule: 'Most plurals add -en, with the usual spelling rules. Words ending in unstressed -el, -er, -en, -em, -je and many loanwords add -s. The article of every plural is de.',
      whenToUse: 'For more than one: de schoenen, de jassen.',
      howToConstruct: ['Default: + en (broek → broeken).', 'Short vowel + one consonant → double it: jas → jassen, rok → rokken.', 'Double vowel before one consonant → one vowel: been → benen, but oe and ie stay: hoed → hoeden.', 'Ends in -el/-er/-je or a loanword: + s (sjaal → sjaals, meisje → meisjes).', 'Always de: het shirt → de shirts.'],
      examples: [
        { nl: 'de jas → de jassen', en: 'coat → coats' },
        { nl: 'het meisje → de meisjes', en: 'girl → girls' },
        { nl: 'het huis → de huizen', en: 'house → houses', note: 's → z' },
      ],
      commonMistakes: ['“het shirts”: plurals are always de.', '“jasen”: short a → double s.'],
      exceptions: ['het kind → de kinderen.', 'de trui → de truien.'],
      relatedRuleIds: ['art-de-het'],
      grammarTopicIds: ['plurals'],
    },
  },
  {
    id: 'art-deze-dit',
    moduleId: 'articles',
    topicId: 'art-t-zin',
    title: 'deze / die and dit / dat',
    dutchTerm: 'aanwijzende voornaamwoorden',
    difficulty: 2,
    source: GEN,
    summary: 'de-words and plurals: deze (here) / die (there). het-words: dit (here) / dat (there).',
    explanation: {
      rule: 'The demonstrative follows the article: de → deze/die, het → dit/dat. Plurals are de-words, so deze/die.',
      whenToUse: 'Pointing at things, for example in a shop: Ik neem deze jas.',
      howToConstruct: ['Check the article: het shirt.', 'Near → dit, far → dat: dit shirt.'],
      examples: [
        { nl: 'Deze broek is te lang.', en: 'These trousers are too long.' },
        { nl: 'Dat overhemd is mooi.', en: 'That shirt is nice.' },
        { nl: 'Die schoenen zijn duur.', en: 'Those shoes are expensive.' },
      ],
      commonMistakes: ['“dit schoenen”: plural → deze.'],
      exceptions: ['Dit is / dat is + anything: Dit is mijn jas. Dat zijn mijn schoenen.'],
      relatedRuleIds: ['art-de-het'],
      grammarTopicIds: ['de-het'],
    },
  },
  {
    id: 'art-adjectief',
    moduleId: 'articles',
    topicId: 'art-t-zin',
    title: 'Adjective + e',
    dutchTerm: 'buigings-e van het bijvoeglijk naamwoord',
    difficulty: 3,
    source: GEN,
    summary: 'Before a noun the adjective gets -e, except with een + a het-word: een rode jas, de rode jas, het rode shirt, but een rood shirt.',
    explanation: {
      rule: 'An adjective before a noun ends in -e. The only exception is een (or geen, no article) + a singular het-word.',
      whenToUse: 'Describing a noun directly: een warme trui.',
      howToConstruct: ['Is the noun a het-word, singular, with een/geen/no article? → no -e: een wit shirt.', 'Otherwise → -e: de witte jas, het witte shirt, witte sokken.'],
      examples: [
        { nl: 'Ik draag een rode jas en een wit shirt.', en: 'I am wearing a red coat and a white shirt.' },
        { nl: 'Het witte shirt is schoon.', en: 'The white shirt is clean.' },
      ],
      commonMistakes: ['“een witte shirt”.', '“de rood jas”.'],
      exceptions: ['After the verb there is no -e: De jas is rood.'],
      relatedRuleIds: ['art-de-het', 'cmp-spelling'],
      grammarTopicIds: ['adjective-endings'],
    },
  },
];

const make = exerciseFactory('articles', GEN);

const clothes: Array<[string, string, 'de' | 'het', string, string]> = [
  ['shirt', '👕', 'het', 'shirts', 'T-shirt'],
  ['broek', '👖', 'de', 'broeken', 'trousers'],
  ['jas', '🧥', 'de', 'jassen', 'coat'],
  ['schoen', '👟', 'de', 'schoenen', 'shoe'],
  ['sok', '🧦', 'de', 'sokken', 'sock'],
  ['jurk', '👗', 'de', 'jurken', 'dress'],
  ['hoed', '🎩', 'de', 'hoeden', 'hat'],
  ['sjaal', '🧣', 'de', 'sjaals', 'scarf'],
  ['handschoen', '🧤', 'de', 'handschoenen', 'glove'],
  ['bril', '👓', 'de', 'brillen', 'glasses'],
  ['tas', '👜', 'de', 'tassen', 'bag'],
  ['overhemd', '👔', 'het', 'overhemden', 'shirt (formal)'],
];

const images: ExerciseDef[] = clothes.map(([word, glyph, article, , english], index) =>
  make({
    id: `img-${word}`,
    topicId: 'art-t-lidwoord',
    ruleId: 'art-de-het',
    stepId: 'zelfstandig',
    format: 'image-to-word',
    difficulty: index < 6 ? 1 : 2,
    prompt: 'What is this? Type the word with de or het',
    question: '',
    questionLanguage: 'none',
    illustration: { glyph, palette: index % 8 },
    answer: text([`${article} ${word}`], `${article} ${word}`),
    vocabIds: [word],
    hints: { translation: english, context: `It starts with “${word[0]}”.` },
    explanation: { whyCorrect: `${article} ${word} = ${english}.` },
  }),
);

const articleChoices: Array<[string, 'de' | 'het', string]> = [
  ['shirt', 'het', 'art-de-het'],
  ['broek', 'de', 'art-de-het'],
  ['overhemd', 'het', 'art-de-het'],
  ['jasje', 'het', 'art-je'],
  ['meisje', 'het', 'art-je'],
  ['trui', 'de', 'art-de-het'],
  ['kind', 'het', 'art-de-het'],
  ['jongen', 'de', 'art-de-het'],
  ['schoenen', 'de', 'art-meervoud'],
  ['shirts', 'de', 'art-meervoud'],
];
const choiceExercises: ExerciseDef[] = articleChoices.map(([word, article, ruleId]) =>
  make({
    id: `art-${word}`,
    topicId: ruleId === 'art-meervoud' ? 'art-t-meervoud' : 'art-t-lidwoord',
    ruleId,
    stepId: ruleId === 'art-meervoud' ? 'meervoud' : 'lidwoord',
    format: 'multiple-choice',
    difficulty: ruleId === 'art-de-het' ? 1 : 2,
    prompt: 'de or het?',
    question: `___ ${word}`,
    questionLanguage: 'nl',
    answer: fixedChoice(['de', 'het'], article),
    vocabIds: [({ schoenen: 'schoen', shirts: 'shirt' } as Record<string, string>)[word] ?? word],
    explanation: {
      whyCorrect:
        ruleId === 'art-je' ? `${word} ends in -je → het.` : ruleId === 'art-meervoud' ? 'Plural → always de.' : `${article} ${word}.`,
    },
  }),
);

const sorts: ExerciseDef[] = [
  make({
    id: 'sort-clothes',
    topicId: 'art-t-lidwoord',
    ruleId: 'art-de-het',
    stepId: 'lidwoord',
    format: 'drag-drop',
    difficulty: 1,
    prompt: 'Drag each word to de or het',
    question: 'Kleding',
    questionLanguage: 'nl',
    answer: sort([['shirt', 1], ['broek', 0], ['overhemd', 1], ['jas', 0], ['jasje', 1], ['jurk', 0], ['sjaal', 0], ['tasje', 1]], ['de', 'het'], 'art-sort-a'),
    vocabIds: ['shirt', 'broek', 'overhemd', 'jas', 'jasje', 'jurk', 'sjaal'],
  }),
  make({
    id: 'sort-mixed',
    topicId: 'art-t-lidwoord',
    ruleId: 'art-de-het',
    stepId: 'lidwoord',
    format: 'drag-drop',
    difficulty: 2,
    prompt: 'Drag each word to de or het',
    question: 'Mensen en dingen',
    questionLanguage: 'nl',
    answer: sort([['meisje', 1], ['jongen', 0], ['kind', 1], ['huis', 1], ['keuken', 0], ['raam', 1], ['schoenen', 0], ['bed', 1]], ['de', 'het'], 'art-sort-b'),
    vocabIds: ['meisje', 'jongen', 'kind', 'huis', 'keuken', 'raam', 'bed'],
  }),
];

const plurals: ExerciseDef[] = clothes.slice(0, 10).map(([word, , article, plural]) =>
  make({
    id: `pl-${word}`,
    topicId: 'art-t-meervoud',
    ruleId: 'art-meervoud',
    stepId: 'meervoud',
    format: 'word-transformation',
    difficulty: plural.endsWith('s') || /(.)\1en$/.test(plural) ? 2 : 1,
    prompt: 'Write the plural with its article',
    question: `${article} ${word} → ?`,
    questionLanguage: 'nl',
    answer: text([`de ${plural}`], `de ${plural}`),
    vocabIds: [word],
    hints: { context: 'Every plural takes de.' },
    explanation: { whyCorrect: `${article} ${word} → de ${plural}.` },
  }),
);

plurals.push(
  make({
    id: 'pl-kind',
    topicId: 'art-t-meervoud',
    ruleId: 'art-meervoud',
    stepId: 'meervoud',
    format: 'word-transformation',
    difficulty: 3,
    prompt: 'Write the plural with its article',
    question: 'het kind → ?',
    questionLanguage: 'nl',
    answer: text(['de kinderen']),
    vocabIds: ['kind'],
    explanation: { whyCorrect: 'Irregular: het kind → de kinderen.' },
  }),
  make({
    id: 'pl-huis',
    topicId: 'art-t-meervoud',
    ruleId: 'art-meervoud',
    stepId: 'meervoud',
    format: 'word-transformation',
    difficulty: 2,
    prompt: 'Write the plural with its article',
    question: 'het huis → ?',
    questionLanguage: 'nl',
    answer: text(['de huizen']),
    vocabIds: ['huis'],
    explanation: { whyCorrect: 's → z between vowels: huizen.' },
  }),
  make({
    id: 'pl-match',
    topicId: 'art-t-meervoud',
    ruleId: 'art-meervoud',
    stepId: 'meervoud',
    format: 'matching-pairs',
    difficulty: 2,
    prompt: 'Match singular and plural',
    question: 'enkelvoud ↔ meervoud',
    questionLanguage: 'nl',
    answer: match([['het meisje', 'de meisjes'], ['de rok', 'de rokken'], ['de trui', 'de truien'], ['het shirt', 'de shirts'], ['het kind', 'de kinderen']], 'art-plural-match'),
    vocabIds: ['meisje', 'rok', 'trui', 'shirt', 'kind'],
  }),
);

const demonstratives: Array<[string, string, string]> = [
  ['___ broek is te lang. (here)', 'Deze', 'de broek → deze.'],
  ['___ shirt is te klein. (here)', 'Dit', 'het shirt → dit.'],
  ['___ schoenen zijn duur. (there)', 'Die', 'Plural → die.'],
  ['___ overhemd is mooi. (there)', 'Dat', 'het overhemd → dat.'],
  ['Ik neem ___ jas. (here)', 'deze', 'de jas → deze.'],
  ['Hoeveel kost ___ jasje? (there)', 'dat', 'het jasje → dat.'],
];
const demoExercises: ExerciseDef[] = demonstratives.map(([question, answer, why], index) =>
  make({
    id: `demo-${index + 1}`,
    topicId: 'art-t-zin',
    ruleId: 'art-deze-dit',
    stepId: 'zin',
    format: 'fill-blank',
    difficulty: 2,
    prompt: 'Fill in deze, die, dit or dat',
    question,
    questionLanguage: 'nl',
    answer: text(answer),
    vocabIds: [],
    explanation: { whyCorrect: why },
  }),
);

const adjectiveFill: Array<[string, string, string]> = [
  ['Ik draag een ___ jas. (rood)', 'rode', 'de jas → -e.'],
  ['Ik draag een ___ shirt. (wit)', 'wit', 'een + het-word → no -e.'],
  ['Het ___ overhemd is schoon. (wit)', 'witte', 'het + noun → -e.'],
  ['Zij koopt ___ sokken. (warm)', 'warme', 'Plural → -e.'],
  ['De broek is ___. (blauw)', 'blauw', 'After the verb → no -e.'],
  ['Hij heeft geen ___ jasje. (nieuw)', 'nieuw', 'geen + het-word → no -e.'],
];
const adjectiveExercises: ExerciseDef[] = adjectiveFill.map(([question, answer, why], index) =>
  make({
    id: `adj-${index + 1}`,
    topicId: 'art-t-zin',
    ruleId: 'art-adjectief',
    stepId: 'zin',
    format: 'fill-blank',
    difficulty: 3,
    prompt: 'Write the adjective with or without -e',
    question,
    questionLanguage: 'nl',
    answer: text(answer),
    vocabIds: [],
    explanation: { whyCorrect: why },
  }),
);

const corrections: Array<[string, string, string, string]> = [
  ['Het broek is te kort.', 'De broek is te kort.', 'art-de-het', 'broek is a de-word.'],
  ['De meisje draagt een jurk.', 'Het meisje draagt een jurk.', 'art-je', '-je → het.'],
  ['Ik heb een witte shirt.', 'Ik heb een wit shirt.', 'art-adjectief', 'een + het-word → no -e.'],
  ['Dit schoenen zijn nieuw.', 'Deze schoenen zijn nieuw.', 'art-deze-dit', 'Plural → deze.'],
];
const correctionExercises: ExerciseDef[] = corrections.map(([wrong, right, ruleId, why], index) =>
  make({
    id: `correct-${index + 1}`,
    topicId: ruleId === 'art-de-het' || ruleId === 'art-je' ? 'art-t-lidwoord' : 'art-t-zin',
    ruleId,
    stepId: 'zin',
    format: 'grammar-correction',
    difficulty: 2,
    prompt: 'Correct the mistake',
    question: wrong,
    questionLanguage: 'nl',
    answer: text(right),
    vocabIds: [],
    explanation: { whyCorrect: why },
  }),
);

const builds: Array<[string, string, string]> = [
  ['Ik draag een rode jas en een wit shirt.', 'I am wearing a red coat and a white shirt.', 'art-adjectief'],
  ['Deze schoenen zijn te klein.', 'These shoes are too small.', 'art-deze-dit'],
  ['Het meisje heeft een nieuwe jurk.', 'The girl has a new dress.', 'art-je'],
];
const buildExercises: ExerciseDef[] = builds.map(([nl, en, ruleId], index) =>
  make({
    id: `build-${index + 1}`,
    topicId: ruleId === 'art-je' ? 'art-t-lidwoord' : 'art-t-zin',
    ruleId,
    stepId: 'zin',
    format: 'sentence-construction',
    difficulty: 2,
    prompt: 'Build the Dutch sentence',
    question: en,
    questionLanguage: 'en',
    answer: tokens(nl, `art-build-${index}`, undefined, index === 0 ? ['witte'] : index === 1 ? ['dit'] : ['de']),
    vocabIds: [],
  }),
);

const production: ExerciseDef[] = [
  make({
    id: 'prod-wear',
    topicId: 'art-t-zin',
    ruleId: 'art-adjectief',
    stepId: 'zin',
    format: 'contextual-production',
    difficulty: 3,
    prompt: 'Describe what you are wearing (use two colours)',
    question: 'Wat draag je vandaag?',
    questionLanguage: 'nl',
    answer: free('Ik draag een blauwe broek en een wit shirt.', ['draag']),
    vocabIds: ['broek', 'shirt'],
    hints: { context: 'Ik draag een … en een …' },
  }),
  make({
    id: 'prod-shop',
    topicId: 'art-t-zin',
    ruleId: 'art-deze-dit',
    stepId: 'zin',
    format: 'contextual-production',
    difficulty: 2,
    prompt: 'You are in a shop. Ask the price of the coat in front of you.',
    question: 'In de winkel …',
    questionLanguage: 'nl',
    answer: free('Hoeveel kost deze jas?', ['deze', 'jas'], ['Hoeveel kost deze jas?', 'Wat kost deze jas?']),
    vocabIds: ['jas'],
  }),
];

export const articlesExercises: ExerciseDef[] = [
  ...images,
  ...choiceExercises,
  ...sorts,
  ...plurals,
  ...demoExercises,
  ...adjectiveExercises,
  ...correctionExercises,
  ...buildExercises,
  ...production,
];
