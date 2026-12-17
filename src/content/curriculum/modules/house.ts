import type { CurriculumModule, CurriculumRule, ExerciseDef } from '../types';
import { choice, exerciseFactory, fixedChoice, free, generated, match, sort, text, tokens } from '../helpers';

const GEN = generated('Workbook pages for this module were not supplied; content is app-written A1–A2 material.');

export const houseModule: CurriculumModule = {
  id: 'house',
  order: 4,
  stage: 2,
  title: 'House & Rooms',
  dutchTitle: 'Het huis & de kamers',
  icon: 'House',
  summary: 'Rooms, furniture and what you do where: er is / er zijn, and the place-first word order “In de keuken kook ik”.',
  objectives: [
    'Name the rooms and the main furniture with de or het.',
    'Say what you do in each room.',
    'Describe a house with er is / er zijn.',
    'Start a sentence with a place and invert subject and verb.',
  ],
  topics: [
    {
      id: 'huis-t-kamers',
      title: 'Rooms and furniture',
      dutchTitle: 'Kamers en meubels',
      ruleIds: ['huis-kamers'],
      vocabIds: [
        'huis', 'keuken', 'badkamer', 'slaapkamer', 'woonkamer', 'toilet', 'gang', 'zolder', 'trap', 'tuin',
        'tafel', 'stoel', 'bed', 'deur', 'raam', 'kast', 'koelkast', 'bank', 'lamp', 'douche', 'muur', 'vloer',
      ],
    },
    {
      id: 'huis-t-beschrijven',
      title: 'Describing a house',
      dutchTitle: 'Een huis beschrijven',
      ruleIds: ['huis-er-is', 'huis-inversie'],
      vocabIds: ['koken', 'douchen', 'slapen'],
    },
  ],
  path: [
    { id: 'woorden', title: 'Words', dutchTitle: 'Woorden', description: 'Rooms and furniture from the picture.' },
    { id: 'functie', title: 'What happens where', dutchTitle: 'Wat doe je waar?', description: 'Match activities and rooms.' },
    { id: 'beschrijven', title: 'Describe', dutchTitle: 'Beschrijven', description: 'er is / er zijn, place first.' },
  ],
  source: GEN,
};

export const houseRules: CurriculumRule[] = [
  {
    id: 'huis-kamers',
    moduleId: 'house',
    topicId: 'huis-t-kamers',
    title: 'Rooms: -kamer words are de-words',
    dutchTerm: 'de kamers van het huis',
    difficulty: 1,
    source: GEN,
    summary: 'Every …kamer is a de-word (de woonkamer, de slaapkamer, de badkamer). Watch out: het huis, het toilet, het raam, het bed.',
    explanation: {
      rule: 'A compound noun takes the article of its last part: de kamer → de woonkamer, de slaapkamer, de badkamer.',
      whenToUse: 'When you name the rooms of a house or say where something is.',
      howToConstruct: ['Find the last part of the word: slaap + kamer.', 'Use its article: de kamer → de slaapkamer.', 'Learn the het-words separately: het huis, het toilet, het raam, het bed.'],
      examples: [
        { nl: 'De woonkamer is groot en licht.', en: 'The living room is big and bright.' },
        { nl: 'Het toilet is naast de badkamer.', en: 'The toilet is next to the bathroom.' },
      ],
      commonMistakes: ['“het keuken”: keuken is a de-word.', '“de bed”: bed is a het-word.'],
      exceptions: ['het huis, het toilet, het raam, het bed are het-words.'],
      relatedRuleIds: ['huis-er-is', 'art-de-het'],
      grammarTopicIds: ['de-het'],
    },
  },
  {
    id: 'huis-er-is',
    moduleId: 'house',
    topicId: 'huis-t-beschrijven',
    title: 'er is / er zijn',
    dutchTerm: 'er is / er zijn',
    difficulty: 1,
    source: GEN,
    summary: 'Er is + one thing, er zijn + more things: Er is een tuin. Er zijn drie slaapkamers.',
    explanation: {
      rule: 'Use er is / er zijn to say that something exists somewhere. The verb agrees with what follows: singular → is, plural → zijn.',
      whenToUse: 'To describe a house, a room or a town: what is there?',
      howToConstruct: ['One thing → Er is een …', 'More things → Er zijn twee/drie …', 'Add the place: Er is een bank in de woonkamer.', 'Place first → inversion: In de woonkamer is er een bank / staat een bank.'],
      examples: [
        { nl: 'Er is een grote tuin achter het huis.', en: 'There is a big garden behind the house.' },
        { nl: 'Er zijn twee badkamers.', en: 'There are two bathrooms.' },
      ],
      commonMistakes: ['“Er is drie kamers”: plural → er zijn.', '“Het is een tuin” means “It is a garden”, not “there is”.'],
      exceptions: ['With geen: Er is geen tuin. Er zijn geen kinderen.'],
      relatedRuleIds: ['huis-inversie', 'neg-geen'],
    },
  },
  {
    id: 'huis-inversie',
    moduleId: 'house',
    topicId: 'huis-t-beschrijven',
    title: 'Place first: inversion',
    dutchTerm: 'inversie na een plaats',
    difficulty: 2,
    source: GEN,
    summary: 'The verb stays in position 2. Start with a place and the subject moves behind the verb: In de keuken kook ik.',
    explanation: {
      rule: 'In a Dutch main clause the conjugated verb is always the second element. If you start with something other than the subject, the subject comes right after the verb.',
      whenToUse: 'Whenever you start a sentence with a place, a time or another element.',
      howToConstruct: ['Normal order: Ik kook in de keuken.', 'Move the place to the front: In de keuken …', 'Keep the verb second: In de keuken kook …', 'Subject after the verb: In de keuken kook ik.'],
      examples: [
        { nl: 'In de slaapkamer staat een groot bed.', en: 'In the bedroom there is a big bed.' },
        { nl: 'Op zolder speelt mijn zoon.', en: 'My son plays in the attic.' },
      ],
      commonMistakes: ['“In de keuken ik kook”: the verb must be second.'],
      exceptions: ['jij loses the -t after inversion: In de tuin werk jij.'],
      relatedRuleIds: ['huis-er-is'],
      grammarTopicIds: ['inversion', 'word-order'],
    },
  },
];

const make = exerciseFactory('house', GEN);

const pictureWords: Array<[string, string, 'de' | 'het', string]> = [
  ['keuken', '🍳', 'de', 'kitchen'],
  ['badkamer', '🛁', 'de', 'bathroom'],
  ['slaapkamer', '🛏️', 'de', 'bedroom'],
  ['woonkamer', '🛋️', 'de', 'living room'],
  ['toilet', '🚽', 'het', 'toilet'],
  ['trap', '🪜', 'de', 'stairs'],
  ['douche', '🚿', 'de', 'shower'],
  ['tuin', '🌳', 'de', 'garden'],
  ['koelkast', '🧊', 'de', 'fridge'],
  ['lamp', '💡', 'de', 'lamp'],
  ['raam', '🪟', 'het', 'window'],
  ['deur', '🚪', 'de', 'door'],
  ['stoel', '🪑', 'de', 'chair'],
  ['zolder', '🏚️', 'de', 'attic'],
];

const imageExercises: ExerciseDef[] = pictureWords.map(([word, glyph, article, english], index) =>
  make({
    id: `img-${word}`,
    topicId: 'huis-t-kamers',
    ruleId: 'huis-kamers',
    stepId: 'woorden',
    format: 'image-to-word',
    difficulty: index < 8 ? 1 : 2,
    prompt: 'What is this? Type the Dutch word with de or het',
    question: '',
    questionLanguage: 'none',
    illustration: { glyph, palette: index % 8 },
    answer: text([`${article} ${word}`, word], `${article} ${word}`),
    vocabIds: [word],
    hints: { translation: english, context: `It starts with “${word[0]}”.` },
    explanation: { whyCorrect: `${article} ${word} = ${english}.` },
  }),
);

const functionExercises: ExerciseDef[] = [
  make({
    id: 'match-activity',
    topicId: 'huis-t-kamers',
    ruleId: 'huis-kamers',
    stepId: 'functie',
    format: 'matching-pairs',
    difficulty: 1,
    prompt: 'Where do you do this? Match the activity and the room',
    question: 'Wat doe je waar?',
    questionLanguage: 'nl',
    answer: match(
      [['koken', 'de keuken'], ['slapen', 'de slaapkamer'], ['douchen', 'de badkamer'], ['tv kijken', 'de woonkamer'], ['bloemen water geven', 'de tuin']],
      'house-activity',
    ),
    vocabIds: ['keuken', 'slaapkamer', 'badkamer', 'woonkamer', 'tuin'],
  }),
  make({
    id: 'sort-furniture',
    topicId: 'huis-t-kamers',
    ruleId: 'huis-kamers',
    stepId: 'functie',
    format: 'drag-drop',
    difficulty: 1,
    prompt: 'Drag each thing to the room where it belongs',
    question: 'Waar staat het meestal?',
    questionLanguage: 'nl',
    answer: sort(
      [['het bed', 0], ['het nachtkastje', 0], ['de koelkast', 1], ['het fornuis', 1], ['de bank', 2], ['de tv', 2], ['de douche', 3], ['de wastafel', 3]],
      ['slaapkamer', 'keuken', 'woonkamer', 'badkamer'],
      'house-furniture',
    ),
    vocabIds: ['bed', 'koelkast', 'bank', 'douche'],
  }),
  make({
    id: 'match-english',
    topicId: 'huis-t-kamers',
    ruleId: 'huis-kamers',
    stepId: 'woorden',
    format: 'matching-pairs',
    difficulty: 1,
    prompt: 'Match Dutch and English',
    question: 'Nederlands ↔ English',
    questionLanguage: 'nl',
    answer: match([['de gang', 'hallway'], ['de zolder', 'attic'], ['de muur', 'wall'], ['de vloer', 'floor'], ['het raam', 'window'], ['de kast', 'cupboard']], 'house-en'),
    vocabIds: ['gang', 'zolder', 'muur', 'vloer', 'raam', 'kast'],
  }),
];

const erIs: Array<[string, string]> = [
  ['___ een grote tuin achter het huis.', 'Er is'],
  ['___ drie slaapkamers boven.', 'Er zijn'],
  ['___ geen garage.', 'Er is'],
  ['___ twee ramen in de keuken.', 'Er zijn'],
  ['___ een lamp boven de tafel.', 'Er is'],
  ['___ veel boeken op zolder.', 'Er zijn'],
];
const erIsExercises: ExerciseDef[] = erIs.map(([question, answer], index) =>
  make({
    id: `eris-${index + 1}`,
    topicId: 'huis-t-beschrijven',
    ruleId: 'huis-er-is',
    stepId: 'beschrijven',
    format: 'multiple-choice',
    difficulty: 1,
    prompt: 'Er is or er zijn?',
    question,
    questionLanguage: 'nl',
    answer: fixedChoice(['Er is', 'Er zijn'], answer),
    vocabIds: [],
    explanation: { whyCorrect: answer === 'Er is' ? 'One thing (or geen + singular) → er is.' : 'More than one → er zijn.' },
  }),
);

const inversion: Array<[string, string, string]> = [
  ['In de keuken ___ ik. (koken)', 'kook', 'koken'],
  ['In de badkamer ___ mijn zus. (douchen)', 'doucht', 'douchen'],
  ['In de slaapkamer ___ de kinderen. (slapen)', 'slapen', 'slapen'],
  ['In de tuin ___ jij. (werken)', 'werk', 'werken'],
  ['Op zolder ___ mijn vader. (wonen)', 'woont', 'wonen'],
];
const inversionExercises: ExerciseDef[] = inversion.map(([question, answer, verb], index) =>
  make({
    id: `inv-${index + 1}`,
    topicId: 'huis-t-beschrijven',
    ruleId: 'huis-inversie',
    stepId: 'beschrijven',
    format: 'verb-conjugation',
    difficulty: answer === 'werk' ? 3 : 2,
    prompt: 'Conjugate the verb (the subject comes after it)',
    question,
    questionLanguage: 'nl',
    answer: text(answer),
    vocabIds: [verb],
    explanation: {
      whyCorrect: answer === 'werk' ? 'After inversion jij loses the -t: werk jij.' : `${question.replace('___', answer).replace(/ \(.*\)/, '')}`,
    },
  }),
);

const builds: Array<[string, string, string]> = [
  ['In de woonkamer staat een grote bank.', 'In the living room there is a big sofa.', 'huis-inversie'],
  ['Er zijn twee slaapkamers boven.', 'There are two bedrooms upstairs.', 'huis-er-is'],
  ['In de keuken kook ik elke avond.', 'I cook in the kitchen every evening.', 'huis-inversie'],
  ['Het toilet is naast de badkamer.', 'The toilet is next to the bathroom.', 'huis-kamers'],
];
const buildExercises: ExerciseDef[] = builds.map(([nl, en, ruleId], index) =>
  make({
    id: `build-${index + 1}`,
    topicId: ruleId === 'huis-kamers' ? 'huis-t-kamers' : 'huis-t-beschrijven',
    ruleId,
    stepId: 'beschrijven',
    format: 'sentence-construction',
    difficulty: 2,
    prompt: 'Build the Dutch sentence',
    question: en,
    questionLanguage: 'en',
    answer: tokens(nl, `house-build-${index}`),
    vocabIds: [],
  }),
);

const corrections: Array<[string, string, string, string]> = [
  ['In de keuken ik kook.', 'In de keuken kook ik.', 'huis-inversie', 'The verb is always in position 2.'],
  ['Er is twee slaapkamers.', 'Er zijn twee slaapkamers.', 'huis-er-is', 'Plural → er zijn.'],
  ['Het keuken is groot.', 'De keuken is groot.', 'huis-kamers', 'keuken is a de-word.'],
  ['Er zijn een tuin achter het huis.', 'Er is een tuin achter het huis.', 'huis-er-is', 'One garden → er is.'],
];
const correctionExercises: ExerciseDef[] = corrections.map(([wrong, right, ruleId, why], index) =>
  make({
    id: `correct-${index + 1}`,
    topicId: ruleId === 'huis-kamers' ? 'huis-t-kamers' : 'huis-t-beschrijven',
    ruleId,
    stepId: 'beschrijven',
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

const compare = make({
  id: 'pic-flats',
  topicId: 'huis-t-beschrijven',
  ruleId: 'huis-er-is',
  stepId: 'beschrijven',
  format: 'picture-comparison',
  difficulty: 2,
  prompt: 'Look at both flats',
  question: 'In welk appartement is er een tuin?',
  questionLanguage: 'nl',
  comparison: [
    { illustration: { glyph: '🏢', palette: 2 }, label: 'Appartement A', facts: ['2 slaapkamers', 'een balkon', 'geen tuin'] },
    { illustration: { glyph: '🏘️', palette: 5 }, label: 'Appartement B', facts: ['1 slaapkamer', 'een kleine tuin', 'geen balkon'] },
  ],
  answer: choice(['Appartement A', 'Appartement B', 'In allebei'], 'Appartement B', 'flats'),
  vocabIds: ['tuin'],
  explanation: { whyCorrect: 'Appartement B heeft een kleine tuin: er is een tuin.' },
});

const compare2 = make({
  id: 'pic-flats-rooms',
  topicId: 'huis-t-beschrijven',
  ruleId: 'huis-er-is',
  stepId: 'beschrijven',
  format: 'picture-comparison',
  difficulty: 2,
  prompt: 'Look at both flats and complete the sentence',
  question: 'In appartement A ___ twee slaapkamers.',
  questionLanguage: 'nl',
  comparison: [
    { illustration: { glyph: '🏢', palette: 2 }, label: 'Appartement A', facts: ['2 slaapkamers', 'een balkon', 'geen tuin'] },
    { illustration: { glyph: '🏘️', palette: 5 }, label: 'Appartement B', facts: ['1 slaapkamer', 'een kleine tuin', 'geen balkon'] },
  ],
  answer: text(['zijn er', 'zijn'], 'zijn er'),
  vocabIds: ['slaapkamer'],
  explanation: { whyCorrect: 'Place first → inversion: In appartement A zijn er twee slaapkamers.' },
});

const production: ExerciseDef[] = [
  make({
    id: 'prod-rooms',
    topicId: 'huis-t-beschrijven',
    ruleId: 'huis-er-is',
    stepId: 'beschrijven',
    format: 'contextual-production',
    difficulty: 2,
    prompt: 'Describe your home in one sentence with er is / er zijn',
    question: 'Hoeveel kamers zijn er in jouw huis?',
    questionLanguage: 'nl',
    answer: free('Er zijn vier kamers in mijn huis.', ['er']),
    vocabIds: ['huis'],
  }),
  make({
    id: 'prod-kitchen',
    topicId: 'huis-t-beschrijven',
    ruleId: 'huis-inversie',
    stepId: 'beschrijven',
    format: 'contextual-production',
    difficulty: 3,
    prompt: 'Start your answer with “In de keuken …”',
    question: 'Wat doe je in de keuken?',
    questionLanguage: 'nl',
    answer: free('In de keuken kook ik.', ['keuken', 'ik'], ['In de keuken kook ik.', 'In de keuken eet ik.']),
    vocabIds: ['keuken'],
  }),
];

export const houseExercises: ExerciseDef[] = [
  ...imageExercises,
  ...functionExercises,
  ...erIsExercises,
  ...inversionExercises,
  ...buildExercises,
  ...correctionExercises,
  compare,
  compare2,
  ...production,
];
