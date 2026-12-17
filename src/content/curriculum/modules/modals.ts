import type { CurriculumModule, CurriculumRule, ExerciseDef } from '../types';
import { choice, exerciseFactory, free, generated, match, sort, text, tokens } from '../helpers';

const GEN = generated('Workbook pages for this module were not supplied; content is app-written A1–A2 material.');

export const modalsModule: CurriculumModule = {
  id: 'modals',
  order: 7,
  stage: 3,
  title: 'Modal Verbs',
  dutchTitle: 'Modale werkwoorden',
  icon: 'KeyRound',
  summary: 'kunnen, moeten, mogen, willen (and zullen): their irregular forms, what they mean and how they push the infinitive to the end.',
  objectives: [
    'Conjugate kunnen, moeten, mogen, willen and zullen.',
    'Choose the modal that fits the meaning: ability, obligation, permission or wish.',
    'Put the infinitive at the end, without te.',
    'Ask polite questions: Mag ik …? Kunt u …? Wil je …?',
  ],
  topics: [
    {
      id: 'mod-t-vormen',
      title: 'Forms',
      dutchTitle: 'Vervoeging',
      ruleIds: ['mod-vervoeging'],
      vocabIds: ['kunnen', 'moeten', 'mogen', 'willen'],
    },
    {
      id: 'mod-t-gebruik',
      title: 'Meaning and word order',
      dutchTitle: 'Betekenis en zinsbouw',
      ruleIds: ['mod-betekenis', 'mod-infinitief', 'mod-vraag'],
      vocabIds: ['kunnen', 'moeten', 'mogen', 'willen'],
    },
  ],
  path: [
    { id: 'vervoegen', title: 'Conjugate', dutchTitle: 'Vervoegen', description: 'ik kan, jij kunt, hij kan…' },
    { id: 'betekenis', title: 'Meaning', dutchTitle: 'Betekenis', description: 'Can, must, may or want?' },
    { id: 'zinsbouw', title: 'Word order', dutchTitle: 'Zinsbouw', description: 'Modal second, infinitive last.' },
    { id: 'vragen', title: 'Questions', dutchTitle: 'Vragen stellen', description: 'Polite requests and permission.' },
  ],
  source: GEN,
};

export const modalsRules: CurriculumRule[] = [
  {
    id: 'mod-vervoeging',
    moduleId: 'modals',
    topicId: 'mod-t-vormen',
    title: 'Forms of the modal verbs',
    dutchTerm: 'vervoeging van de modale werkwoorden',
    difficulty: 2,
    source: GEN,
    summary: 'ik kan, jij kunt, hij kan · ik wil, jij wilt, hij wil · ik mag, jij mag, hij mag · ik moet, jij moet, hij moet. Plural = infinitive.',
    explanation: {
      rule: 'Modal verbs are irregular in the singular. Hij/zij/het never take -t (hij kan, hij wil, hij mag). Jij takes -t only with kunnen and willen (jij kunt, jij wilt). The plural is the infinitive.',
      whenToUse: 'Every time a modal is the conjugated verb.',
      howToConstruct: [
        'kunnen: ik kan · jij/u kunt · hij kan · wij/jullie/zij kunnen',
        'willen: ik wil · jij/u wilt · hij wil · wij willen',
        'mogen: ik/jij/hij mag · wij mogen',
        'moeten: ik/jij/hij moet · wij moeten',
        'zullen: ik zal · jij zult · hij zal · wij zullen',
      ],
      examples: [
        { nl: 'Hij kan goed koken.', en: 'He can cook well.' },
        { nl: 'Jij wilt een nieuwe fiets.', en: 'You want a new bike.' },
      ],
      commonMistakes: ['“hij kant”, “hij wilt”, “hij magt”.', '“jij mogt”.'],
      exceptions: ['In speech jij kan is common; jij kunt is the standard form.'],
      relatedRuleIds: ['mod-infinitief', 'mod-vraag'],
      grammarTopicIds: ['modals'],
    },
  },
  {
    id: 'mod-betekenis',
    moduleId: 'modals',
    topicId: 'mod-t-gebruik',
    title: 'What each modal means',
    dutchTerm: 'betekenis van de modale werkwoorden',
    difficulty: 1,
    source: GEN,
    summary: 'kunnen = can (able/possible), moeten = must/have to, mogen = may (allowed), willen = want, zullen = will/shall.',
    explanation: {
      rule: 'A modal adds a meaning to the main verb: ability, obligation, permission, wish or future/offer.',
      whenToUse: 'To ask permission (mogen), make a request (kunnen), say what is necessary (moeten) or what you want (willen).',
      howToConstruct: ['Ability or possibility → kunnen.', 'Necessity or rule → moeten.', 'Permission → mogen. Not allowed → niet mogen.', 'Wish → willen.', 'Offer or promise → zullen: Zal ik helpen?'],
      examples: [
        { nl: 'Je mag hier niet roken.', en: 'You are not allowed to smoke here.' },
        { nl: 'Ik moet om acht uur werken.', en: 'I have to work at eight.' },
        { nl: 'Zal ik de deur openen?', en: 'Shall I open the door?' },
      ],
      commonMistakes: ['“niet moeten” for “not allowed”: Je mag niet roken (not: je moet niet roken).'],
      exceptions: ['niet hoeven te = not have to: Je hoeft niet te komen.'],
      relatedRuleIds: ['mod-vraag'],
      grammarTopicIds: ['modals'],
    },
  },
  {
    id: 'mod-infinitief',
    moduleId: 'modals',
    topicId: 'mod-t-gebruik',
    title: 'Infinitive at the end, no te',
    dutchTerm: 'modaal werkwoord + infinitief',
    difficulty: 2,
    source: GEN,
    summary: 'Modal in position 2, the other verb as an infinitive at the very end: Ik wil morgen een boek kopen.',
    explanation: {
      rule: 'The modal is the conjugated verb (position 2). The main verb becomes an infinitive and goes to the end, with no te.',
      whenToUse: 'In every sentence with a modal.',
      howToConstruct: ['Subject + modal: Ik wil …', 'Middle part: morgen een boek …', 'Infinitive last: kopen.', 'niet goes before the infinitive: Ik kan morgen niet komen.'],
      examples: [
        { nl: 'Wij moeten vandaag boodschappen doen.', en: 'We have to do the shopping today.' },
        { nl: 'Mijn dochter mag niet alleen fietsen.', en: 'My daughter is not allowed to cycle alone.' },
      ],
      commonMistakes: ['“Ik wil te zwemmen”.', '“Ik kan spreken goed Nederlands” — the infinitive goes last.'],
      exceptions: ['The infinitive can be left out when it is clear: Ik moet naar huis (gaan). Ik kan Nederlands (spreken).'],
      relatedRuleIds: ['mod-vervoeging', 'neg-niet-plaats'],
      grammarTopicIds: ['modals', 'word-order'],
    },
  },
  {
    id: 'mod-vraag',
    moduleId: 'modals',
    topicId: 'mod-t-gebruik',
    title: 'Questions with a modal',
    dutchTerm: 'vragen met een modaal werkwoord',
    difficulty: 2,
    source: GEN,
    summary: 'Modal first, subject second, infinitive last: Mag ik hier zitten? Kun je me helpen? Jij loses the -t: Wil je …? Kun jij …?',
    explanation: {
      rule: 'In a yes/no question the modal comes first. When jij/je follows the verb, the -t disappears: jij kunt → kun jij, jij wilt → wil jij.',
      whenToUse: 'Asking permission, making polite requests or offers.',
      howToConstruct: ['Modal + subject: Mag ik …', 'Rest of the sentence: … een glas water …', 'Infinitive last: … hebben?'],
      examples: [
        { nl: 'Mag ik een glas water?', en: 'May I have a glass of water?' },
        { nl: 'Kunt u dat herhalen?', en: 'Could you repeat that?' },
        { nl: 'Wil je koffie?', en: 'Do you want coffee?' },
      ],
      commonMistakes: ['“Kunt jij …?” → Kun jij …?', '“Ik mag een koffie?” → Mag ik een koffie?'],
      exceptions: ['With u the -t stays: Kunt u …? Wilt u …?'],
      relatedRuleIds: ['mod-vervoeging', 'mod-betekenis'],
      grammarTopicIds: ['modals', 'questions'],
    },
  },
];

const make = exerciseFactory('modals', GEN);

const conjugations: Array<[string, string, string, number]> = [
  ['Ik ___ goed zwemmen. (kunnen)', 'kan', 'kunnen', 1],
  ['Jij ___ morgen werken. (moeten)', 'moet', 'moeten', 1],
  ['Hij ___ een nieuwe auto kopen. (willen)', 'wil', 'willen', 2],
  ['Jij ___ een ijsje. (willen)', 'wilt', 'willen', 2],
  ['Wij ___ hier niet parkeren. (mogen)', 'mogen', 'mogen', 1],
  ['Zij (sg) ___ vandaag vroeg naar huis. (mogen)', 'mag', 'mogen', 1],
  ['Jullie ___ goed Nederlands spreken. (kunnen)', 'kunnen', 'kunnen', 1],
  ['Jij ___ mooi zingen. (kunnen)', 'kunt', 'kunnen', 2],
  ['Mijn broer ___ niet koken. (kunnen)', 'kan', 'kunnen', 2],
  ['U ___ hier betalen. (moeten)', 'moet', 'moeten', 1],
  ['Ik ___ je morgen bellen. (zullen)', 'zal', 'zullen', 2],
  ['Het kind ___ een koekje. (willen)', 'wil', 'willen', 2],
];
const conjugationExercises: ExerciseDef[] = conjugations.map(([question, answer, verb, difficulty], index) =>
  make({
    id: `conj-${index + 1}`,
    topicId: 'mod-t-vormen',
    ruleId: 'mod-vervoeging',
    stepId: 'vervoegen',
    format: 'verb-conjugation',
    difficulty: difficulty as 1 | 2,
    prompt: 'Conjugate the modal verb',
    question,
    questionLanguage: 'nl',
    answer: text(answer === 'kunt' ? ['kunt', 'kan'] : answer),
    vocabIds: verb === 'zullen' ? [] : [verb],
    explanation: {
      whyCorrect: answer === 'kunt' ? 'Standard form: jij kunt (jij kan is common in speech).' : `${question.replace('___', answer).replace(/ \(.*\)$/, '')}`,
    },
  }),
);

const meanings: Array<[string, string, string]> = [
  ['You ask the teacher for permission to leave early. ___ ik vroeg weg?', 'Mag', 'Permission → mogen.'],
  ['You ask a stranger to help you. ___ u me helpen?', 'Kunt', 'Polite request → kunnen.'],
  ['The doctor says you need rest. Je ___ veel slapen.', 'moet', 'Necessity → moeten.'],
  ['Your son wants a dog. Hij ___ een hond.', 'wil', 'Wish → willen.'],
  ['Smoking is forbidden here. Je ___ hier niet roken.', 'mag', 'Not allowed → niet mogen.'],
  ['You offer to carry a bag. ___ ik je tas dragen?', 'Zal', 'Offer → zullen.'],
];
const meaningExercises: ExerciseDef[] = meanings.map(([question, answer, why], index) => {
  const options = index === 0 || index === 1 || index === 5 ? ['Mag', 'Kunt', 'Moet', 'Zal'] : ['moet', 'mag', 'wil', 'kan'];
  return make({
    id: `meaning-${index + 1}`,
    topicId: 'mod-t-gebruik',
    ruleId: 'mod-betekenis',
    stepId: 'betekenis',
    format: 'multiple-choice',
    difficulty: index === 4 || index === 5 ? 2 : 1,
    prompt: 'Which modal fits the situation?',
    question,
    questionLanguage: 'nl',
    answer: choice(options, answer, `meaning-${index}`),
    vocabIds: [],
    explanation: { whyCorrect: why },
  });
});

const matchAndSort: ExerciseDef[] = [
  make({
    id: 'match-meaning',
    topicId: 'mod-t-gebruik',
    ruleId: 'mod-betekenis',
    stepId: 'betekenis',
    format: 'matching-pairs',
    difficulty: 1,
    prompt: 'Match the modal with its meaning',
    question: 'werkwoord ↔ betekenis',
    questionLanguage: 'nl',
    answer: match([['kunnen', 'to be able to'], ['moeten', 'to have to'], ['mogen', 'to be allowed to'], ['willen', 'to want to'], ['zullen', 'shall / will']], 'mod-meaning'),
    vocabIds: ['kunnen', 'moeten', 'mogen', 'willen'],
  }),
  make({
    id: 'sort-situations',
    topicId: 'mod-t-gebruik',
    ruleId: 'mod-betekenis',
    stepId: 'betekenis',
    format: 'drag-drop',
    difficulty: 2,
    prompt: 'Which modal would you use?',
    question: 'Drag each situation to the right modal.',
    questionLanguage: 'en',
    answer: sort(
      [
        ['a rule at work', 1],
        ['a doctor’s order', 1],
        ['asking permission', 2],
        ['something allowed', 2],
        ['a talent you have', 0],
        ['something possible', 0],
        ['a wish', 3],
        ['what you would like to do', 3],
      ],
      ['kunnen', 'moeten', 'mogen', 'willen'],
      'mod-situations',
    ),
    vocabIds: ['kunnen', 'moeten', 'mogen', 'willen'],
  }),
];

const builds: Array<[string, string, string]> = [
  ['Ik wil morgen een boek kopen.', 'I want to buy a book tomorrow.', 'mod-infinitief'],
  ['Wij moeten vandaag boodschappen doen.', 'We have to do the shopping today.', 'mod-infinitief'],
  ['Mijn zus kan heel goed zingen.', 'My sister can sing very well.', 'mod-infinitief'],
  ['Mag ik hier zitten?', 'May I sit here?', 'mod-vraag'],
  ['Kunt u dat herhalen?', 'Could you repeat that?', 'mod-vraag'],
  ['Wil je een kopje koffie?', 'Would you like a cup of coffee?', 'mod-vraag'],
];
const buildExercises: ExerciseDef[] = builds.map(([nl, en, ruleId], index) =>
  make({
    id: `build-${index + 1}`,
    topicId: 'mod-t-gebruik',
    ruleId,
    stepId: ruleId === 'mod-vraag' ? 'vragen' : 'zinsbouw',
    format: 'sentence-construction',
    difficulty: 2,
    prompt: 'Build the Dutch sentence',
    question: en,
    questionLanguage: 'en',
    answer: tokens(nl, `mod-build-${index}`, undefined, index < 3 ? ['te'] : []),
    vocabIds: [],
    hints: { context: ruleId === 'mod-vraag' ? 'Modal first, infinitive last.' : 'Modal second, infinitive last — no te.' },
  }),
);

const corrections: Array<[string, string, string, string]> = [
  ['Ik wil te zwemmen.', 'Ik wil zwemmen.', 'mod-infinitief', 'No te after a modal.'],
  ['Hij kant goed koken.', 'Hij kan goed koken.', 'mod-vervoeging', 'hij kan — no -t.'],
  ['Ik kan spreken goed Nederlands.', 'Ik kan goed Nederlands spreken.', 'mod-infinitief', 'The infinitive goes to the end.'],
  ['Kunt jij me helpen?', 'Kun jij me helpen?', 'mod-vraag', 'After inversion jij loses the -t: kun jij.'],
  ['Hij wilt naar huis gaan.', 'Hij wil naar huis gaan.', 'mod-vervoeging', 'hij wil — no -t.'],
];
const correctionExercises: ExerciseDef[] = corrections.map(([wrong, right, ruleId, why], index) =>
  make({
    id: `correct-${index + 1}`,
    topicId: ruleId === 'mod-vervoeging' ? 'mod-t-vormen' : 'mod-t-gebruik',
    ruleId,
    stepId: ruleId === 'mod-vervoeging' ? 'vervoegen' : ruleId === 'mod-vraag' ? 'vragen' : 'zinsbouw',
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

const production: ExerciseDef[] = [
  make({
    id: 'prod-restaurant',
    topicId: 'mod-t-gebruik',
    ruleId: 'mod-vraag',
    stepId: 'vragen',
    format: 'contextual-production',
    difficulty: 2,
    prompt: 'You are in a restaurant and want to pay. Ask the waiter.',
    question: 'In het restaurant …',
    questionLanguage: 'nl',
    answer: free('Mag ik betalen?', ['betalen'], ['Mag ik betalen?', 'Mag ik afrekenen?', 'Kan ik betalen?']),
    vocabIds: ['mogen', 'betalen'],
  }),
  make({
    id: 'prod-ability',
    topicId: 'mod-t-gebruik',
    ruleId: 'mod-infinitief',
    stepId: 'zinsbouw',
    format: 'contextual-production',
    difficulty: 2,
    prompt: 'Say one thing you can do well',
    question: 'Wat kun je goed?',
    questionLanguage: 'nl',
    answer: free('Ik kan goed koken.', ['kan']),
    vocabIds: ['kunnen'],
  }),
  make({
    id: 'prod-weekend',
    topicId: 'mod-t-gebruik',
    ruleId: 'mod-infinitief',
    stepId: 'zinsbouw',
    format: 'contextual-production',
    difficulty: 3,
    prompt: 'Tell what you must do and what you want to do this weekend (2 sentences)',
    question: 'Wat moet je dit weekend doen? En wat wil je doen?',
    questionLanguage: 'nl',
    answer: free('Ik moet mijn huis schoonmaken. Ik wil naar de film gaan.', ['moet', 'wil']),
    vocabIds: ['moeten', 'willen'],
  }),
  make({
    id: 'prod-help',
    topicId: 'mod-t-gebruik',
    ruleId: 'mod-vraag',
    stepId: 'vragen',
    format: 'contextual-production',
    difficulty: 2,
    prompt: 'You did not understand the teacher. Ask politely to repeat it.',
    question: 'In de klas …',
    questionLanguage: 'nl',
    answer: free('Kunt u dat herhalen?', ['herhalen'], ['Kunt u dat herhalen?', 'Kunt u dat nog een keer zeggen?', 'Wilt u dat herhalen?']),
    vocabIds: ['kunnen', 'herhalen'],
  }),
];

export const modalsExercises: ExerciseDef[] = [
  ...conjugationExercises,
  ...meaningExercises,
  ...matchAndSort,
  ...buildExercises,
  ...correctionExercises,
  ...production,
];
