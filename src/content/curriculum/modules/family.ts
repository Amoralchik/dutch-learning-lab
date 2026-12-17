import type { CurriculumModule, CurriculumRule, ExerciseDef } from '../types';
import { choice, exerciseFactory, free, generated, match, sort, text, tokens } from '../helpers';

const GEN = generated('Workbook pages for this module were not supplied; content is app-written A1–A2 material.');

export const familyModule: CurriculumModule = {
  id: 'family',
  order: 2,
  stage: 2,
  title: 'Family & Relationships',
  dutchTitle: 'Familie & relaties',
  icon: 'Users',
  summary: 'Name every relative in a family tree, say whose they are (van, ’s, mijn, ons/onze) and talk about your own family.',
  objectives: [
    'Name family members in male/female pairs (vader – moeder, neef – nicht).',
    'Identify relationships in a family tree, including schoon- and klein- words.',
    'Show possession with van, with ’s and with bezittelijke voornaamwoorden.',
    'Choose ons or onze correctly.',
    'Describe your own family in a few sentences.',
  ],
  topics: [
    {
      id: 'fam-t-woorden',
      title: 'Family words',
      dutchTitle: 'Familiewoorden',
      ruleIds: ['fam-paren', 'fam-schoon-klein'],
      vocabIds: [
        'vader', 'moeder', 'broer', 'zus', 'zoon', 'dochter', 'opa', 'oma', 'oom', 'tante', 'neef', 'nicht',
        'schoonvader', 'schoonmoeder', 'man', 'vrouw', 'gezin', 'ouders', 'kleinzoon', 'kleindochter', 'grootouders',
        'schoonzus', 'schoonzoon',
      ],
    },
    {
      id: 'fam-t-bezit',
      title: 'Whose is it?',
      dutchTitle: 'Bezit',
      ruleIds: ['fam-van', 'fam-bezittelijk'],
      vocabIds: ['familie', 'kind'],
    },
  ],
  path: [
    { id: 'woorden', title: 'Words', dutchTitle: 'Woorden', description: 'Learn the relatives in pairs.' },
    { id: 'stamboom', title: 'Family tree', dutchTitle: 'Stamboom', description: 'Read relationships from the tree.' },
    { id: 'bezit', title: 'Possession', dutchTitle: 'Bezit', description: 'van, ’s, mijn, ons/onze.' },
    { id: 'zin', title: 'Your family', dutchTitle: 'Mijn familie', description: 'Describe a family in sentences.' },
  ],
  source: GEN,
};

export const familyRules: CurriculumRule[] = [
  {
    id: 'fam-paren',
    moduleId: 'family',
    topicId: 'fam-t-woorden',
    title: 'Family words come in pairs',
    dutchTerm: 'familieleden',
    difficulty: 1,
    source: GEN,
    summary: 'vader – moeder, zoon – dochter, broer – zus, opa – oma, oom – tante, neef – nicht, man – vrouw.',
    explanation: {
      rule: 'Most family words have a male and a female form. Learn them as pairs. All of them are de-words.',
      whenToUse: 'To say who someone is: Jan is de vader van Lisa.',
      howToConstruct: ['Pick the pair: oom – tante.', 'Pick the form for the person: Sanne is a woman → tante.', 'Add van + the other person: de tante van Tom.'],
      examples: [
        { nl: 'Kees is de oom van Lisa.', en: 'Kees is Lisa’s uncle.' },
        { nl: 'Eva is de nicht van Tom.', en: 'Eva is Tom’s cousin.' },
        { nl: 'Mijn ouders zijn mijn vader en mijn moeder.', en: 'My parents are my father and my mother.' },
      ],
      commonMistakes: ['“de familie” means the wider family; “het gezin” is parents + children at home.', 'Mixing up neef and nicht: neef is male, nicht is female.'],
      exceptions: ['neef/nicht mean both cousin and nephew/niece.', 'man/vrouw also mean husband/wife: mijn man = my husband.'],
      relatedRuleIds: ['fam-schoon-klein'],
    },
  },
  {
    id: 'fam-schoon-klein',
    moduleId: 'family',
    topicId: 'fam-t-woorden',
    title: 'schoon- and klein-',
    dutchTerm: 'schoonfamilie & kleinkinderen',
    difficulty: 2,
    source: GEN,
    summary: 'schoon- = in-law (schoonmoeder, schoonzoon, schoonzus); klein- = grandchild (kleinzoon, kleindochter).',
    explanation: {
      rule: 'Put schoon- before a family word for your partner’s family (in-laws). Put klein- before zoon/dochter/kind for grandchildren.',
      whenToUse: 'When a relationship goes through a marriage (schoon-) or skips a generation (klein-, groot-).',
      howToConstruct: ['Through a marriage? schoon + word: schoonvader.', 'Child of your child? klein + word: kleindochter.', 'Parents of your parents together: grootouders.'],
      examples: [
        { nl: 'Willem is de schoonvader van Jan.', en: 'Willem is Jan’s father-in-law.' },
        { nl: 'Tom is de kleinzoon van Piet en Maria.', en: 'Tom is Piet and Maria’s grandson.' },
      ],
      commonMistakes: ['“grootvader” and “opa” are the same person; opa is more informal.'],
      exceptions: ['schoonzus is also the wife of your brother.'],
      relatedRuleIds: ['fam-paren'],
    },
  },
  {
    id: 'fam-van',
    moduleId: 'family',
    topicId: 'fam-t-bezit',
    title: 'Possession with van and ’s',
    dutchTerm: 'bezit: van / ’s',
    difficulty: 2,
    source: GEN,
    summary: 'de vader van Lisa = Lisa’s vader. Names ending in a long vowel take ’s (Eva’s), others take s without apostrophe (Toms).',
    explanation: {
      rule: 'Dutch shows possession with “van + person” or, with names, with an s. After a, e, i, o, u, y write an apostrophe: Eva’s. After a consonant just add s: Toms. After s, x, z only the apostrophe: Kees’.',
      whenToUse: 'van works everywhere; the s-form is for names and short family words (vaders, moeders).',
      howToConstruct: ['thing + van + person: de fiets van Eva.', 'or person + s + thing: Eva’s fiets.'],
      examples: [
        { nl: 'De vrouw van Kees heet Sanne.', en: 'Kees’s wife is called Sanne.' },
        { nl: 'Eva’s broer heet Bram.', en: 'Eva’s brother is called Bram.' },
        { nl: 'Toms zus heet Lisa.', en: 'Tom’s sister is called Lisa.' },
      ],
      commonMistakes: ['“Tom’s fiets”: no apostrophe after a consonant in Dutch.', '“de Lisa vader”: you need van or s.'],
      exceptions: ['Kees’ auto: after s only an apostrophe.'],
      relatedRuleIds: ['fam-bezittelijk'],
    },
  },
  {
    id: 'fam-bezittelijk',
    moduleId: 'family',
    topicId: 'fam-t-bezit',
    title: 'Possessive pronouns, ons or onze',
    dutchTerm: 'bezittelijke voornaamwoorden',
    difficulty: 2,
    source: GEN,
    summary: 'mijn, jouw/je, uw, zijn, haar, ons/onze, jullie, hun. ons before a het-word, onze before a de-word or plural.',
    explanation: {
      rule: 'Each person has a possessive: ik → mijn, jij → jouw/je, u → uw, hij → zijn, zij → haar, wij → ons/onze, jullie → jullie, zij (pl.) → hun.',
      whenToUse: 'Before a noun to say whose it is: mijn moeder, haar broer.',
      howToConstruct: ['Choose the owner: wij.', 'For wij check the noun: het huis → ons huis; de tuin → onze tuin; kinderen → onze kinderen.'],
      examples: [
        { nl: 'Ons huis is klein, maar onze tuin is groot.', en: 'Our house is small, but our garden is big.' },
        { nl: 'Anna en Jan wonen in Gent. Hun kinderen heten Lisa en Tom.', en: 'Anna and Jan live in Ghent. Their children are called Lisa and Tom.' },
      ],
      commonMistakes: ['“onze huis”: huis is a het-word → ons huis.', '“zij broer” for her brother → haar broer.'],
      exceptions: ['jullie stays jullie for every noun.'],
      relatedRuleIds: ['fam-van'],
      grammarTopicIds: ['de-het'],
    },
  },
];

const make = exerciseFactory('family', GEN);

/** Relationships read from the app's family tree (see content/familyTree.ts). */
const treeQuestions: Array<{ who: string; of: string; role: string; ruleId: string; en: string }> = [
  { who: 'Maria', of: 'Tom', role: 'oma', ruleId: 'fam-paren', en: 'grandmother' },
  { who: 'Piet', of: 'Lisa', role: 'opa', ruleId: 'fam-paren', en: 'grandfather' },
  { who: 'Kees', of: 'Lisa', role: 'oom', ruleId: 'fam-paren', en: 'uncle' },
  { who: 'Sanne', of: 'Tom', role: 'tante', ruleId: 'fam-paren', en: 'aunt' },
  { who: 'Bram', of: 'Lisa', role: 'neef', ruleId: 'fam-paren', en: 'cousin (m)' },
  { who: 'Eva', of: 'Tom', role: 'nicht', ruleId: 'fam-paren', en: 'cousin (f)' },
  { who: 'Lisa', of: 'Tom', role: 'zus', ruleId: 'fam-paren', en: 'sister' },
  { who: 'Jan', of: 'Kees', role: 'broer', ruleId: 'fam-paren', en: 'brother' },
  { who: 'Anna', of: 'Jan', role: 'vrouw', ruleId: 'fam-paren', en: 'wife' },
  { who: 'Jan', of: 'Lisa', role: 'vader', ruleId: 'fam-paren', en: 'father' },
  { who: 'Sanne', of: 'Eva', role: 'moeder', ruleId: 'fam-paren', en: 'mother' },
  { who: 'Bram', of: 'Kees', role: 'zoon', ruleId: 'fam-paren', en: 'son' },
  { who: 'Els', of: 'Jan', role: 'schoonmoeder', ruleId: 'fam-schoon-klein', en: 'mother-in-law' },
  { who: 'Willem', of: 'Jan', role: 'schoonvader', ruleId: 'fam-schoon-klein', en: 'father-in-law' },
  { who: 'Jan', of: 'Willem', role: 'schoonzoon', ruleId: 'fam-schoon-klein', en: 'son-in-law' },
  { who: 'Tom', of: 'Piet', role: 'kleinzoon', ruleId: 'fam-schoon-klein', en: 'grandson' },
  { who: 'Eva', of: 'Maria', role: 'kleindochter', ruleId: 'fam-schoon-klein', en: 'granddaughter' },
  { who: 'Anna', of: 'Kees', role: 'schoonzus', ruleId: 'fam-schoon-klein', en: 'sister-in-law' },
  { who: 'Lisa', of: 'Kees', role: 'nicht', ruleId: 'fam-paren', en: 'niece' },
  { who: 'Tom', of: 'Sanne', role: 'neef', ruleId: 'fam-paren', en: 'nephew' },
];

const treeExercises: ExerciseDef[] = treeQuestions.map((q) =>
  make({
    id: `tree-${q.who}-${q.of}`.toLowerCase(),
    topicId: 'fam-t-woorden',
    ruleId: q.ruleId,
    stepId: 'stamboom',
    format: 'family-tree',
    difficulty: q.ruleId === 'fam-schoon-klein' ? 3 : q.role === 'neef' || q.role === 'nicht' ? 2 : 1,
    prompt: 'Look at the family tree and complete the sentence',
    question: `${q.who} is de ___ van ${q.of}.`,
    questionLanguage: 'nl',
    answer: text([q.role, `de ${q.role}`], q.role),
    vocabIds: [q.role],
    hints: { translation: `${q.who} is ${q.of}’s ${q.en}.` },
    explanation: { whyCorrect: `${q.who} is de ${q.role} van ${q.of}.` },
  }),
);

const nameQuestions: Array<[string, string[], string]> = [
  ['Wie is de oom van Bram?', ['Jan'], 'Jan is the brother of Kees, Bram’s father.'],
  ['Wie is de tante van Eva?', ['Anna'], 'Anna is married to Jan, the brother of Eva’s father.'],
  ['Wie zijn de grootouders van Bram?', ['Piet en Maria', 'Maria en Piet'], 'Piet and Maria are Kees’s parents.'],
  ['Wie is de zus van Bram?', ['Eva'], 'Bram and Eva have the same parents.'],
];
const nameExercises: ExerciseDef[] = nameQuestions.map(([question, answers, why], index) =>
  make({
    id: `tree-name-${index + 1}`,
    topicId: 'fam-t-woorden',
    ruleId: 'fam-paren',
    stepId: 'stamboom',
    format: 'family-tree',
    difficulty: 2,
    prompt: 'Find the person in the family tree',
    question,
    questionLanguage: 'nl',
    answer: text(answers),
    vocabIds: [],
    explanation: { whyCorrect: why },
  }),
);

const pairs = [
  make({
    id: 'pairs-a',
    topicId: 'fam-t-woorden',
    ruleId: 'fam-paren',
    stepId: 'woorden',
    format: 'matching-pairs',
    difficulty: 1,
    prompt: 'Match each man with the woman of the same pair',
    question: 'man ↔ vrouw',
    questionLanguage: 'nl',
    answer: match([['vader', 'moeder'], ['broer', 'zus'], ['zoon', 'dochter'], ['opa', 'oma'], ['oom', 'tante'], ['neef', 'nicht']], 'fam-pairs-a'),
    vocabIds: ['vader', 'moeder', 'broer', 'zus', 'zoon', 'dochter', 'opa', 'oma', 'oom', 'tante', 'neef', 'nicht'],
  }),
  make({
    id: 'pairs-b',
    topicId: 'fam-t-woorden',
    ruleId: 'fam-paren',
    stepId: 'woorden',
    format: 'matching-pairs',
    difficulty: 1,
    prompt: 'Match the Dutch word with the English meaning',
    question: 'Nederlands ↔ English',
    questionLanguage: 'nl',
    answer: match([['de oom', 'uncle'], ['de tante', 'aunt'], ['de nicht', 'cousin (female)'], ['het gezin', 'household family'], ['de ouders', 'parents'], ['de schoonmoeder', 'mother-in-law']], 'fam-pairs-b'),
    vocabIds: ['oom', 'tante', 'nicht', 'gezin', 'ouders', 'schoonmoeder'],
  }),
  make({
    id: 'sort-gender',
    topicId: 'fam-t-woorden',
    ruleId: 'fam-paren',
    stepId: 'woorden',
    format: 'drag-drop',
    difficulty: 1,
    prompt: 'Drag each word to man or vrouw',
    question: 'Is this relative a man or a woman?',
    questionLanguage: 'en',
    answer: sort([['neef', 0], ['nicht', 1], ['schoonzus', 1], ['kleinzoon', 0], ['tante', 1], ['schoonvader', 0], ['kleindochter', 1], ['oom', 0]], ['man', 'vrouw'], 'fam-gender'),
    vocabIds: ['neef', 'nicht', 'schoonzus', 'kleinzoon', 'tante', 'schoonvader', 'kleindochter', 'oom'],
  }),
];

const riddles: Array<[string, string, string[], string]> = [
  ['De moeder van mijn moeder is mijn …', 'oma', ['tante', 'nicht', 'schoonmoeder'], 'fam-paren'],
  ['De broer van mijn vader is mijn …', 'oom', ['neef', 'opa', 'schoonvader'], 'fam-paren'],
  ['De dochter van mijn tante is mijn …', 'nicht', ['zus', 'neef', 'kleindochter'], 'fam-paren'],
  ['De vader van mijn vrouw is mijn …', 'schoonvader', ['opa', 'oom', 'schoonzoon'], 'fam-schoon-klein'],
  ['De zoon van mijn dochter is mijn …', 'kleinzoon', ['neef', 'schoonzoon', 'broer'], 'fam-schoon-klein'],
  ['Mijn vader en mijn moeder zijn mijn …', 'ouders', ['grootouders', 'gezin', 'familie'], 'fam-paren'],
];
const riddleExercises: ExerciseDef[] = riddles.map(([question, correct, wrong, ruleId], index) =>
  make({
    id: `riddle-${index + 1}`,
    topicId: 'fam-t-woorden',
    ruleId,
    stepId: 'woorden',
    format: 'multiple-choice',
    difficulty: ruleId === 'fam-schoon-klein' ? 2 : 1,
    prompt: 'Complete the sentence',
    question,
    questionLanguage: 'nl',
    answer: choice([correct, ...wrong], correct, `riddle-${index}`),
    vocabIds: [correct],
    explanation: { whyCorrect: `${question.replace('…', correct)}` },
  }),
);

const possessives: Array<[string, string, string]> = [
  ['Wij hebben een huis. ___ huis is klein.', 'Ons', 'huis is a het-word → ons.'],
  ['Wij hebben een tuin. ___ tuin is groot.', 'Onze', 'tuin is a de-word → onze.'],
  ['Wij hebben twee kinderen. ___ kinderen zijn tien en twaalf.', 'Onze', 'Plural → onze.'],
  ['Lisa heeft een broer. ___ broer heet Tom.', 'Haar', 'Lisa is a woman → haar.'],
  ['Kees heeft een vrouw. ___ vrouw heet Sanne.', 'Zijn', 'Kees is a man → zijn.'],
  ['Anna en Jan hebben een dochter. ___ dochter heet Lisa.', 'Hun', 'Owners are plural (zij) → hun.'],
  ['Mevrouw, is dit ___ jas?', 'uw', 'Polite form u → uw.'],
  ['Jullie hebben een hond. Hoe heet ___ hond?', 'jullie', 'jullie stays jullie.'],
];
const possessiveExercises: ExerciseDef[] = possessives.map(([question, answer, why], index) =>
  make({
    id: `poss-${index + 1}`,
    topicId: 'fam-t-bezit',
    ruleId: 'fam-bezittelijk',
    stepId: 'bezit',
    format: 'fill-blank',
    difficulty: index < 3 ? 2 : 1,
    prompt: 'Fill in the bezittelijk voornaamwoord',
    question,
    questionLanguage: 'nl',
    answer: text(answer),
    vocabIds: [],
    explanation: { whyCorrect: why },
  }),
);

const vanExercises: ExerciseDef[] = [
  make({
    id: 'van-1',
    topicId: 'fam-t-bezit',
    ruleId: 'fam-van',
    stepId: 'bezit',
    format: 'word-transformation',
    difficulty: 2,
    prompt: 'Rewrite with s: de broer van Eva → …',
    question: 'de broer van Eva',
    questionLanguage: 'nl',
    answer: text(['Eva’s broer', "Eva's broer"], 'Eva’s broer'),
    vocabIds: ['broer'],
    explanation: { whyCorrect: 'Eva ends in a vowel → apostrophe + s.' },
  }),
  make({
    id: 'van-2',
    topicId: 'fam-t-bezit',
    ruleId: 'fam-van',
    stepId: 'bezit',
    format: 'word-transformation',
    difficulty: 2,
    prompt: 'Rewrite with s: de zus van Tom → …',
    question: 'de zus van Tom',
    questionLanguage: 'nl',
    answer: text('Toms zus'),
    vocabIds: ['zus'],
    explanation: { whyCorrect: 'Tom ends in a consonant → s without apostrophe: Toms zus.' },
  }),
  make({
    id: 'van-3',
    topicId: 'fam-t-bezit',
    ruleId: 'fam-van',
    stepId: 'bezit',
    format: 'word-transformation',
    difficulty: 1,
    prompt: 'Rewrite with van: Lisa’s vader → …',
    question: 'Lisa’s vader',
    questionLanguage: 'nl',
    answer: text('de vader van Lisa'),
    vocabIds: ['vader'],
  }),
];

const corrections: Array<[string, string, string, string]> = [
  ['Onze huis is groot.', 'Ons huis is groot.', 'fam-bezittelijk', 'huis is a het-word → ons.'],
  ['Tom’s zus heet Lisa.', 'Toms zus heet Lisa.', 'fam-van', 'After a consonant: s without apostrophe.'],
  ['Eva is de neef van Tom.', 'Eva is de nicht van Tom.', 'fam-paren', 'Eva is female → nicht.'],
  ['Lisa en Tom zijn de kinderen van Anna. Zij moeder heet Anna.', 'Lisa en Tom zijn de kinderen van Anna. Hun moeder heet Anna.', 'fam-bezittelijk', 'Owners are plural → hun.'],
];
const correctionExercises: ExerciseDef[] = corrections.map(([wrong, right, ruleId, why], index) =>
  make({
    id: `correct-${index + 1}`,
    topicId: ruleId === 'fam-paren' ? 'fam-t-woorden' : 'fam-t-bezit',
    ruleId,
    stepId: 'bezit',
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

const sentences: Array<[string, string, string]> = [
  ['Mijn zus heeft twee kinderen.', 'My sister has two children.', 'fam-paren'],
  ['Onze kinderen spelen bij hun opa.', 'Our children are playing at their grandpa’s.', 'fam-bezittelijk'],
  ['De vrouw van mijn broer is mijn schoonzus.', 'My brother’s wife is my sister-in-law.', 'fam-schoon-klein'],
  ['Hoe heet de vader van Eva?', 'What is Eva’s father called?', 'fam-van'],
];
const buildExercises: ExerciseDef[] = sentences.map(([nl, en, ruleId], index) =>
  make({
    id: `build-${index + 1}`,
    topicId: ruleId === 'fam-van' || ruleId === 'fam-bezittelijk' ? 'fam-t-bezit' : 'fam-t-woorden',
    ruleId,
    stepId: 'zin',
    format: 'sentence-construction',
    difficulty: 2,
    prompt: 'Build the Dutch sentence',
    question: en,
    questionLanguage: 'en',
    answer: tokens(nl, `fam-build-${index}`),
    vocabIds: [],
  }),
);

const production: ExerciseDef[] = [
  make({
    id: 'prod-1',
    topicId: 'fam-t-woorden',
    ruleId: 'fam-paren',
    stepId: 'zin',
    format: 'contextual-production',
    difficulty: 2,
    prompt: 'Answer in a full sentence',
    question: 'Hoeveel broers en zussen heb je?',
    questionLanguage: 'nl',
    answer: free('Ik heb een broer en twee zussen.', ['ik', 'heb']),
    vocabIds: ['broer', 'zus'],
    hints: { translation: 'How many brothers and sisters do you have?', context: 'Ik heb … / Ik heb geen …' },
  }),
  make({
    id: 'prod-2',
    topicId: 'fam-t-bezit',
    ruleId: 'fam-bezittelijk',
    stepId: 'zin',
    format: 'contextual-production',
    difficulty: 3,
    prompt: 'Describe this person in two sentences: name + relationship',
    question: 'Vertel over je moeder of je vader.',
    questionLanguage: 'nl',
    answer: free('Mijn moeder heet Maria. Zij woont in Gent.', ['mijn']),
    vocabIds: ['moeder', 'vader'],
    hints: { context: 'Mijn moeder heet … Zij woont in …' },
  }),
  make({
    id: 'prod-3',
    topicId: 'fam-t-woorden',
    ruleId: 'fam-paren',
    stepId: 'zin',
    format: 'contextual-production',
    difficulty: 2,
    prompt: 'Look at the tree: who is Kees for Bram? Write a full sentence.',
    question: 'Wie is Kees?',
    questionLanguage: 'nl',
    answer: free('Kees is de vader van Bram.', ['kees', 'vader'], ['Kees is de vader van Bram.', 'Kees is Brams vader.']),
    vocabIds: ['vader'],
  }),
];

export const familyExercises: ExerciseDef[] = [
  ...pairs,
  ...riddleExercises,
  ...treeExercises,
  ...nameExercises,
  ...possessiveExercises,
  ...vanExercises,
  ...correctionExercises,
  ...buildExercises,
  ...production,
];
