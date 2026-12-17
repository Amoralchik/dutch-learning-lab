import type { CurriculumModule, CurriculumRule, ExerciseDef } from '../types';
import { choice, exerciseFactory, fixedChoice, free, generated, match, sort, text, tokens } from '../helpers';
import { adjectives } from '../../adjectives';

const GEN = generated('Workbook pages for this module were not supplied; content is app-written A1–A2 material.');

export const comparisonModule: CurriculumModule = {
  id: 'comparison',
  order: 3,
  stage: 4,
  title: 'Comparatives & Superlatives',
  dutchTitle: 'Trappen van vergelijking',
  icon: 'Scale',
  summary: 'Compare people, prices and places: groot → groter → het grootst, dan vs. als, and the four irregular adjectives.',
  objectives: [
    'Make the vergrotende trap with -er (and -der after r).',
    'Make the overtreffende trap with -st, as “het …st” or “de/het …ste”.',
    'Apply the spelling rules (groot → groter, dik → dikker, vies → viezer).',
    'Use dan for difference and even … als for equality.',
    'Use goed, veel, weinig and graag correctly.',
    'Compare two pictures in a full sentence.',
  ],
  topics: [
    {
      id: 'cmp-t-vormen',
      title: 'Forms',
      dutchTitle: 'Vormen',
      ruleIds: ['cmp-vergrotend', 'cmp-overtreffend', 'cmp-spelling', 'cmp-onregelmatig'],
      vocabIds: adjectives.map((entry) => entry.id),
    },
    {
      id: 'cmp-t-zin',
      title: 'Comparing in a sentence',
      dutchTitle: 'Vergelijken in een zin',
      ruleIds: ['cmp-dan-als'],
      vocabIds: ['groot', 'duur', 'snel', 'oud'],
    },
  ],
  path: [
    { id: 'bijvoeglijk', title: 'Adjective', dutchTitle: 'Bijvoeglijk naamwoord', description: 'Know the base form and its meaning.' },
    { id: 'vergrotend', title: 'Comparative', dutchTitle: 'Vergrotende trap', description: '-er / -der, spelling.' },
    { id: 'overtreffend', title: 'Superlative', dutchTitle: 'Overtreffende trap', description: 'het …st / de …ste.' },
    { id: 'zin', title: 'Sentence', dutchTitle: 'Toepassing in de zin', description: 'dan, even … als, compare pictures.' },
  ],
  source: GEN,
};

export const comparisonRules: CurriculumRule[] = [
  {
    id: 'cmp-vergrotend',
    moduleId: 'comparison',
    topicId: 'cmp-t-vormen',
    title: 'Comparative: -er',
    dutchTerm: 'vergrotende trap',
    difficulty: 1,
    source: GEN,
    summary: 'Adjective + er: klein → kleiner. After r add -der: duur → duurder, lekker → lekkerder.',
    explanation: {
      rule: 'The vergrotende trap is the adjective + -er. If the adjective ends in -r, add -der.',
      whenToUse: 'To say that one thing has more of a quality than another, followed by dan.',
      howToConstruct: ['Take the base: snel.', 'Add -er (spelling rules apply): sneller.', 'Ends in r? Add -der: duurder.', 'Compare with dan: Een trein is sneller dan een bus.'],
      examples: [
        { nl: 'Mijn broer is ouder dan ik.', en: 'My brother is older than me.' },
        { nl: 'Dit huis is duurder dan dat huis.', en: 'This house is more expensive than that house.' },
      ],
      commonMistakes: ['“meer duur”: Dutch adds -er, also to long adjectives (interessanter).', '“duurer”: after r → -der.'],
      exceptions: ['goed, veel, weinig, graag are irregular (beter, meer, minder, liever).'],
      relatedRuleIds: ['cmp-spelling', 'cmp-overtreffend', 'cmp-dan-als'],
      grammarTopicIds: ['comparison'],
    },
  },
  {
    id: 'cmp-overtreffend',
    moduleId: 'comparison',
    topicId: 'cmp-t-vormen',
    title: 'Superlative: -st',
    dutchTerm: 'overtreffende trap',
    difficulty: 2,
    source: GEN,
    summary: 'Adjective + st: groot → het grootst. Before a noun: de grootste stad, het grootste huis.',
    explanation: {
      rule: 'The overtreffende trap is the adjective + -st. After the verb you say “het …st”; before a noun you add -e and the article of the noun: de grootste stad, het grootste huis.',
      whenToUse: 'To say that something has the most of a quality in a group.',
      howToConstruct: ['Base + st: snel → snelst.', 'After zijn/worden: … is het snelst.', 'Before a noun: de snelste trein.', 'Adjective ending in -s: only add -t: vies → viest.'],
      examples: [
        { nl: 'De trein is het snelst.', en: 'The train is the fastest.' },
        { nl: 'Gent is de mooiste stad van België.', en: 'Ghent is the most beautiful city in Belgium.' },
      ],
      commonMistakes: ['“het meest mooi”: say het mooist.', '“de grootst stad”: before a noun add -e: grootste.'],
      exceptions: ['het best, het meest, het minst, het liefst.'],
      relatedRuleIds: ['cmp-vergrotend', 'cmp-onregelmatig'],
      grammarTopicIds: ['comparison', 'adjective-endings'],
    },
  },
  {
    id: 'cmp-spelling',
    moduleId: 'comparison',
    topicId: 'cmp-t-vormen',
    title: 'Spelling changes',
    dutchTerm: 'spelling bij -er',
    difficulty: 2,
    source: GEN,
    summary: 'Keep the sound: groot → groter (one o), dik → dikker (double k), vies → viezer (s → z), lief → liever (f → v).',
    explanation: {
      rule: 'Adding -er creates a new syllable, so the normal Dutch spelling rules apply.',
      whenToUse: 'Every time you add -er or -e to an adjective.',
      howToConstruct: [
        'Double vowel before one consonant → write one vowel: groot → groter, goedkoop → goedkoper.',
        'Short vowel + one consonant → double the consonant: dik → dikker, snel → sneller.',
        's → z and f → v when the sound is voiced: vies → viezer, lief → liever.',
      ],
      examples: [
        { nl: 'Het boek is dikker dan het schrift.', en: 'The book is thicker than the notebook.' },
        { nl: 'Mijn auto is groter dan jouw auto.', en: 'My car is bigger than your car.' },
      ],
      commonMistakes: ['“grooter”, “snellerr”, “dikere”.'],
      exceptions: ['duur keeps uu because -der is added: duurder.'],
      relatedRuleIds: ['cmp-vergrotend'],
      grammarTopicIds: ['adjective-endings'],
    },
  },
  {
    id: 'cmp-onregelmatig',
    moduleId: 'comparison',
    topicId: 'cmp-t-vormen',
    title: 'Irregular comparison',
    dutchTerm: 'onregelmatige trappen',
    difficulty: 2,
    source: GEN,
    summary: 'goed – beter – het best, veel – meer – het meest, weinig – minder – het minst, graag – liever – het liefst.',
    explanation: {
      rule: 'Four very common words change completely. Learn the three forms together.',
      whenToUse: 'Every day: Ik drink liever thee. Dit is het beste plan.',
      howToConstruct: ['goed → beter → het best', 'veel → meer → het meest', 'weinig → minder → het minst', 'graag → liever → het liefst'],
      examples: [
        { nl: 'Ik spreek beter Nederlands dan vorig jaar.', en: 'I speak better Dutch than last year.' },
        { nl: 'Ik drink liever thee dan koffie.', en: 'I prefer tea to coffee.' },
      ],
      commonMistakes: ['“goeder”, “meest goed”, “graagder”.'],
      exceptions: [],
      relatedRuleIds: ['cmp-vergrotend', 'cmp-overtreffend'],
      grammarTopicIds: ['comparison'],
    },
  },
  {
    id: 'cmp-dan-als',
    moduleId: 'comparison',
    topicId: 'cmp-t-zin',
    title: 'dan or als',
    dutchTerm: 'vergelijken: dan / even … als',
    difficulty: 2,
    source: GEN,
    summary: 'Different: comparative + dan (groter dan). Equal: even/net zo + base + als (even groot als).',
    explanation: {
      rule: 'After a vergrotende trap use dan. To say two things are the same, use even (or net zo) + the base form + als.',
      whenToUse: 'Whenever you compare two things in one sentence.',
      howToConstruct: ['Different: Anna is ouder dan Jan.', 'Equal: Anna is even oud als Jan.', 'Not equal: Anna is niet zo oud als Jan.'],
      examples: [
        { nl: 'De fiets is goedkoper dan de auto.', en: 'The bike is cheaper than the car.' },
        { nl: 'Tom is even groot als Lisa.', en: 'Tom is as tall as Lisa.' },
      ],
      commonMistakes: ['“groter als”: in standard Dutch the comparative takes dan.', '“even groter als”: even takes the base form.'],
      exceptions: [],
      relatedRuleIds: ['cmp-vergrotend'],
      grammarTopicIds: ['comparison'],
    },
  },
];

const make = exerciseFactory('comparison', GEN);
const regular = adjectives.filter((entry) => !entry.irregular);

const comparatives: ExerciseDef[] = adjectives.map((entry) => {
  const spelling = !entry.irregular && entry.comparative !== `${entry.base}er` && !entry.base.endsWith('r');
  return make({
    id: `cmpv-${entry.id}`,
    topicId: 'cmp-t-vormen',
    ruleId: entry.irregular ? 'cmp-onregelmatig' : spelling ? 'cmp-spelling' : 'cmp-vergrotend',
    stepId: 'vergrotend',
    format: 'word-transformation',
    difficulty: entry.irregular || spelling ? 2 : 1,
    prompt: 'Write the vergrotende trap',
    question: `${entry.base} (${entry.english}) → ?`,
    questionLanguage: 'nl',
    answer: text(entry.comparative),
    vocabIds: [entry.id],
    hints: { example: entry.comparativeExample.nl },
    explanation: { whyCorrect: `${entry.base} → ${entry.comparative}. ${entry.note ?? ''}`.trim(), everyday: entry.comparativeExample.nl },
  });
});

const superlatives: ExerciseDef[] = adjectives.map((entry) => {
  const bare = entry.superlative.replace(/^het /, '');
  return make({
    id: `cmpo-${entry.id}`,
    topicId: 'cmp-t-vormen',
    ruleId: entry.irregular ? 'cmp-onregelmatig' : 'cmp-overtreffend',
    stepId: 'overtreffend',
    format: 'word-transformation',
    difficulty: entry.irregular ? 3 : 2,
    prompt: 'Write the overtreffende trap (het …st)',
    question: `${entry.base} → ${entry.comparative} → ?`,
    questionLanguage: 'nl',
    answer: text([entry.superlative, bare], entry.superlative),
    vocabIds: [entry.id],
    hints: { example: entry.superlativeExample.nl },
    explanation: { whyCorrect: `${entry.base} → ${entry.comparative} → ${entry.superlative}.`, everyday: entry.superlativeExample.nl },
  });
});

const ladderMatch = [
  make({
    id: 'match-irregular',
    topicId: 'cmp-t-vormen',
    ruleId: 'cmp-onregelmatig',
    stepId: 'vergrotend',
    format: 'matching-pairs',
    difficulty: 2,
    prompt: 'Match the base with its vergrotende trap',
    question: 'Irregular forms',
    questionLanguage: 'nl',
    answer: match([['goed', 'beter'], ['veel', 'meer'], ['weinig', 'minder'], ['graag', 'liever']], 'cmp-irr'),
    vocabIds: ['goed', 'veel', 'weinig', 'graag'],
  }),
  make({
    id: 'match-superlative',
    topicId: 'cmp-t-vormen',
    ruleId: 'cmp-overtreffend',
    stepId: 'overtreffend',
    format: 'matching-pairs',
    difficulty: 2,
    prompt: 'Match the comparative with its superlative',
    question: 'vergrotend ↔ overtreffend',
    questionLanguage: 'nl',
    answer: match([['groter', 'het grootst'], ['duurder', 'het duurst'], ['beter', 'het best'], ['viezer', 'het viest'], ['liever', 'het liefst']], 'cmp-sup'),
    vocabIds: ['groot', 'duur', 'goed', 'vies', 'graag'],
  }),
  make({
    id: 'match-meaning',
    topicId: 'cmp-t-vormen',
    ruleId: 'cmp-vergrotend',
    stepId: 'bijvoeglijk',
    format: 'matching-pairs',
    difficulty: 1,
    prompt: 'Match the opposites',
    question: 'tegenstellingen',
    questionLanguage: 'nl',
    answer: match([['groot', 'klein'], ['duur', 'goedkoop'], ['snel', 'langzaam'], ['oud', 'jong'], ['schoon', 'vies'], ['moeilijk', 'makkelijk']], 'cmp-opp'),
    vocabIds: ['groot', 'klein', 'duur', 'goedkoop', 'snel', 'langzaam', 'oud', 'jong', 'schoon', 'vies', 'moeilijk', 'makkelijk'],
  }),
  make({
    id: 'sort-spelling',
    topicId: 'cmp-t-vormen',
    ruleId: 'cmp-spelling',
    stepId: 'vergrotend',
    format: 'drag-drop',
    difficulty: 2,
    prompt: 'How is the comparative spelled?',
    question: 'Drag each adjective to the rule its comparative follows.',
    questionLanguage: 'en',
    answer: sort(
      [['klein', 0], ['warm', 0], ['groot', 1], ['goedkoop', 1], ['snel', 2], ['druk', 2], ['duur', 3], ['lekker', 3]],
      ['just + er', 'one vowel less', 'double consonant', 'r → + der'],
      'cmp-spell',
    ),
    vocabIds: ['klein', 'warm', 'groot', 'goedkoop', 'snel', 'druk', 'duur'],
    explanation: { whyCorrect: 'kleiner, warmer · groter, goedkoper · sneller, drukker · duurder, lekkerder' },
  }),
];

interface Comparison {
  id: string;
  left: { glyph: string; label: string; facts: string[] };
  right: { glyph: string; label: string; facts: string[] };
  question: string;
  answer: string[];
  display?: string;
  options?: string[];
  ruleId: string;
  vocabIds: string[];
  why: string;
}

const pictures: Comparison[] = [
  {
    id: 'houses-price',
    left: { glyph: '🏠', label: 'Huis A', facts: ['€ 250 000', '3 kamers'] },
    right: { glyph: '🏡', label: 'Huis B', facts: ['€ 400 000', '5 kamers'] },
    question: 'Huis B is ___ dan huis A. (duur)',
    answer: ['duurder'],
    ruleId: 'cmp-vergrotend',
    vocabIds: ['duur', 'huis'],
    why: '€ 400 000 > € 250 000; duur ends in r → duurder.',
  },
  {
    id: 'houses-size',
    left: { glyph: '🏠', label: 'Huis A', facts: ['€ 250 000', '3 kamers'] },
    right: { glyph: '🏡', label: 'Huis B', facts: ['€ 400 000', '5 kamers'] },
    question: 'Welk huis is groter?',
    answer: ['Huis B'],
    options: ['Huis A', 'Huis B', 'Ze zijn even groot'],
    ruleId: 'cmp-vergrotend',
    vocabIds: ['groot', 'huis'],
    why: 'Huis B has 5 kamers, huis A 3 → huis B is groter.',
  },
  {
    id: 'transport-speed',
    left: { glyph: '🚲', label: 'de fiets', facts: ['20 km/u'] },
    right: { glyph: '🚆', label: 'de trein', facts: ['140 km/u'] },
    question: 'De fiets is ___ dan de trein. (langzaam)',
    answer: ['langzamer'],
    ruleId: 'cmp-spelling',
    vocabIds: ['langzaam', 'fiets', 'trein'],
    why: 'langzaam + er → langzamer (one a in the open syllable).',
  },
  {
    id: 'people-age',
    left: { glyph: '👵', label: 'oma Maria', facts: ['78 jaar'] },
    right: { glyph: '👧', label: 'Lisa', facts: ['9 jaar'] },
    question: 'Oma Maria is ___ dan Lisa. (oud)',
    answer: ['ouder'],
    ruleId: 'cmp-vergrotend',
    vocabIds: ['oud', 'oma'],
    why: 'oud + er → ouder.',
  },
  {
    id: 'people-same',
    left: { glyph: '🧍‍♂️', label: 'Tom', facts: ['1,40 m'] },
    right: { glyph: '🧍‍♀️', label: 'Lisa', facts: ['1,40 m'] },
    question: 'Tom is even groot ___ Lisa.',
    answer: ['als'],
    ruleId: 'cmp-dan-als',
    vocabIds: ['groot'],
    why: 'Same height → even groot als.',
  },
  {
    id: 'weather-temp',
    left: { glyph: '☀️', label: 'Madrid', facts: ['32 °C'] },
    right: { glyph: '🌧️', label: 'Amsterdam', facts: ['14 °C'] },
    question: 'Het is in Madrid ___ dan in Amsterdam. (warm)',
    answer: ['warmer'],
    ruleId: 'cmp-vergrotend',
    vocabIds: ['warm'],
    why: 'warm + er → warmer.',
  },
  {
    id: 'shops-price',
    left: { glyph: '👟', label: 'schoen A', facts: ['€ 120'] },
    right: { glyph: '👞', label: 'schoen B', facts: ['€ 45'] },
    question: 'Welke schoen is het goedkoopst?',
    answer: ['schoen B'],
    options: ['schoen A', 'schoen B'],
    ruleId: 'cmp-overtreffend',
    vocabIds: ['goedkoop', 'schoen'],
    why: '€ 45 is the lowest price.',
  },
  {
    id: 'rooms-clean',
    left: { glyph: '🧹', label: 'de keuken', facts: ['net gepoetst'] },
    right: { glyph: '🗑️', label: 'de garage', facts: ['veel stof'] },
    question: 'De garage is ___ dan de keuken. (vies)',
    answer: ['viezer'],
    ruleId: 'cmp-spelling',
    vocabIds: ['vies', 'keuken'],
    why: 'vies → viezer: s becomes z between vowels.',
  },
];

const pictureExercises: ExerciseDef[] = pictures.map((p, index) =>
  make({
    id: `pic-${p.id}`,
    topicId: p.ruleId === 'cmp-dan-als' ? 'cmp-t-zin' : 'cmp-t-vormen',
    ruleId: p.ruleId,
    stepId: 'zin',
    format: 'picture-comparison',
    difficulty: p.options ? 1 : 2,
    prompt: p.options ? 'Compare the two pictures' : 'Compare the pictures and fill in the blank',
    question: p.question,
    questionLanguage: 'nl',
    comparison: [
      { illustration: { glyph: p.left.glyph, palette: index % 8 }, label: p.left.label, facts: p.left.facts },
      { illustration: { glyph: p.right.glyph, palette: (index + 3) % 8 }, label: p.right.label, facts: p.right.facts },
    ],
    answer: p.options ? choice(p.options, p.answer[0]!, `pic-${p.id}`) : text(p.answer),
    vocabIds: p.vocabIds,
    explanation: { whyCorrect: p.why },
  }),
);

const danAls: Array<[string, string]> = [
  ['Mijn broer is ouder ___ ik.', 'dan'],
  ['Deze jas is even duur ___ die jas.', 'als'],
  ['Thee is gezonder ___ cola.', 'dan'],
  ['Antwerpen is niet zo groot ___ Brussel.', 'als'],
  ['Ik werk liever thuis ___ op kantoor.', 'dan'],
  ['Lisa is net zo slim ___ haar broer.', 'als'],
];
const danAlsExercises: ExerciseDef[] = danAls.map(([question, answer], index) =>
  make({
    id: `danals-${index + 1}`,
    topicId: 'cmp-t-zin',
    ruleId: 'cmp-dan-als',
    stepId: 'zin',
    format: 'multiple-choice',
    difficulty: 1,
    prompt: 'dan or als?',
    question,
    questionLanguage: 'nl',
    answer: fixedChoice(['dan', 'als'], answer),
    vocabIds: [],
    explanation: { whyCorrect: answer === 'dan' ? 'Comparative (… -er / liever) → dan.' : 'even / net zo / niet zo + base → als.' },
  }),
);

const corrections: Array<[string, string, string, string]> = [
  ['Mijn huis is meer groot dan jouw huis.', 'Mijn huis is groter dan jouw huis.', 'cmp-vergrotend', 'Add -er instead of “meer”.'],
  ['De trein is sneller als de bus.', 'De trein is sneller dan de bus.', 'cmp-dan-als', 'Comparative → dan.'],
  ['Dit is het duurer restaurant van de stad.', 'Dit is het duurste restaurant van de stad.', 'cmp-overtreffend', 'Superlative before a noun: duurste.'],
  ['Ik vind koffie goeder dan thee.', 'Ik vind koffie beter dan thee.', 'cmp-onregelmatig', 'goed → beter.'],
  ['Mijn auto is grooter dan jouw auto.', 'Mijn auto is groter dan jouw auto.', 'cmp-spelling', 'groot → groter: one o in an open syllable.'],
  ['Tom is even groter als Lisa.', 'Tom is even groot als Lisa.', 'cmp-dan-als', 'even + base form + als.'],
];
const correctionExercises: ExerciseDef[] = corrections.map(([wrong, right, ruleId, why], index) =>
  make({
    id: `correct-${index + 1}`,
    topicId: ruleId === 'cmp-dan-als' ? 'cmp-t-zin' : 'cmp-t-vormen',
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
  ['De trein is sneller dan de bus.', 'The train is faster than the bus.', 'cmp-vergrotend'],
  ['Gent is de mooiste stad van België.', 'Ghent is the most beautiful city in Belgium.', 'cmp-overtreffend'],
  ['Ik drink liever thee dan koffie.', 'I prefer tea to coffee.', 'cmp-onregelmatig'],
  ['Mijn zus is even oud als mijn neef.', 'My sister is as old as my cousin.', 'cmp-dan-als'],
];
const buildExercises: ExerciseDef[] = builds.map(([nl, en, ruleId], index) =>
  make({
    id: `build-${index + 1}`,
    topicId: ruleId === 'cmp-dan-als' ? 'cmp-t-zin' : 'cmp-t-vormen',
    ruleId,
    stepId: 'zin',
    format: 'sentence-construction',
    difficulty: 2,
    prompt: 'Build the Dutch sentence',
    question: en,
    questionLanguage: 'en',
    answer: tokens(nl, `cmp-build-${index}`, undefined, index === 0 ? ['als'] : []),
    vocabIds: [],
  }),
);

const baseRecognition: ExerciseDef[] = regular.slice(0, 6).map((entry) =>
  make({
    id: `base-${entry.id}`,
    topicId: 'cmp-t-vormen',
    ruleId: 'cmp-vergrotend',
    stepId: 'bijvoeglijk',
    format: 'multiple-choice',
    difficulty: 1,
    prompt: 'What is the base form?',
    question: `${entry.comparative} → ?`,
    questionLanguage: 'nl',
    answer: choice(
      [entry.base, ...regular.filter((other) => other.id !== entry.id).slice(0, 3).map((other) => other.base)],
      entry.base,
      `base-${entry.id}`,
    ),
    vocabIds: [entry.id],
    explanation: { whyCorrect: `${entry.comparative} comes from ${entry.base} (${entry.english}).` },
  }),
);

const production: ExerciseDef[] = [
  make({
    id: 'prod-cities',
    topicId: 'cmp-t-zin',
    ruleId: 'cmp-dan-als',
    stepId: 'zin',
    format: 'contextual-production',
    difficulty: 3,
    prompt: 'Compare your city with another city in one sentence',
    question: 'Is jouw stad groter of kleiner dan Amsterdam?',
    questionLanguage: 'nl',
    answer: free('Mijn stad is kleiner dan Amsterdam.', ['dan']),
    vocabIds: ['groot', 'klein'],
    hints: { context: 'Use a comparative + dan.' },
  }),
  make({
    id: 'prod-prefer',
    topicId: 'cmp-t-vormen',
    ruleId: 'cmp-onregelmatig',
    stepId: 'zin',
    format: 'contextual-production',
    difficulty: 2,
    prompt: 'Answer with liever',
    question: 'Wat drink je liever: koffie of thee?',
    questionLanguage: 'nl',
    answer: free('Ik drink liever thee dan koffie.', ['liever']),
    vocabIds: ['graag', 'koffie', 'thee'],
  }),
  make({
    id: 'prod-best',
    topicId: 'cmp-t-vormen',
    ruleId: 'cmp-overtreffend',
    stepId: 'zin',
    format: 'contextual-production',
    difficulty: 3,
    prompt: 'Answer with a superlative before a noun (de/het …ste)',
    question: 'Wat is de mooiste stad die je kent?',
    questionLanguage: 'nl',
    answer: free('Brugge is de mooiste stad die ik ken.', ['mooiste']),
    vocabIds: ['mooi', 'stad'],
  }),
];

export const comparisonExercises: ExerciseDef[] = [
  ...baseRecognition,
  ...comparatives,
  ...superlatives,
  ...ladderMatch,
  ...pictureExercises,
  ...danAlsExercises,
  ...correctionExercises,
  ...buildExercises,
  ...production,
];
