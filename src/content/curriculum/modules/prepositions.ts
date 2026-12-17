import type { CurriculumModule, CurriculumRule, ExerciseDef, SceneRelation } from '../types';
import { choice, exerciseFactory, free, generated, match, sort, text, tokens } from '../helpers';

const GEN = generated('Workbook pages for this module were not supplied; content is app-written A1–A2 material.');

export const prepositionsModule: CurriculumModule = {
  id: 'prepositions',
  order: 5,
  stage: 2,
  title: 'Prepositions of Place',
  dutchTitle: 'Voorzetsels van plaats',
  icon: 'MapPin',
  summary: 'See it, name it, say it: in, op, onder, naast, achter, voor, tussen, boven, tegen — with staan, liggen, zitten and hangen.',
  objectives: [
    'Recognise nine prepositions of place in a picture.',
    'Choose between op, aan and boven.',
    'Use tussen … en … .',
    'Use the position verbs staan, liggen, zitten and hangen.',
    'Build and write sentences that say where something is.',
  ],
  topics: [
    {
      id: 'prep-t-plaats',
      title: 'Where is it?',
      dutchTitle: 'Waar is het?',
      ruleIds: ['prep-plaats', 'prep-op-aan-boven', 'prep-tussen'],
      vocabIds: ['in', 'op', 'aan', 'onder', 'tussen', 'achter', 'voor', 'naast', 'boven', 'tegen', 'bij'],
    },
    {
      id: 'prep-t-werkwoorden',
      title: 'Position verbs',
      dutchTitle: 'Staan, liggen, zitten, hangen',
      ruleIds: ['prep-positie'],
      vocabIds: ['staan', 'liggen', 'zitten', 'hangen'],
    },
  ],
  path: [
    { id: 'visueel', title: 'Visual recognition', dutchTitle: 'Zien', description: 'Pick the preposition that matches the picture.' },
    { id: 'woord', title: 'Word identification', dutchTitle: 'Benoemen', description: 'Type the preposition yourself.' },
    { id: 'zin', title: 'Sentence construction', dutchTitle: 'Zinnen maken', description: 'Build the full sentence with the right verb.' },
  ],
  source: GEN,
};

export const prepositionsRules: CurriculumRule[] = [
  {
    id: 'prep-plaats',
    moduleId: 'prepositions',
    topicId: 'prep-t-plaats',
    title: 'Prepositions of place',
    dutchTerm: 'voorzetsels van plaats',
    difficulty: 1,
    source: GEN,
    summary: 'in (inside), op (on top, touching), onder (under), naast (next to), achter (behind), voor (in front of), tussen (between), boven (above), tegen (against).',
    explanation: {
      rule: 'A preposition of place says where the figure is compared with a reference object. It comes before the noun group: op de tafel.',
      whenToUse: 'Answering “Waar is …?” and describing a room or a picture.',
      howToConstruct: ['Find the reference object: de doos.', 'Pick the relation: inside → in.', 'preposition + article + noun: in de doos.'],
      examples: [
        { nl: 'De kat zit in de doos.', en: 'The cat is in the box.' },
        { nl: 'De bal ligt onder het bed.', en: 'The ball is under the bed.' },
        { nl: 'De hond zit achter de boom.', en: 'The dog is sitting behind the tree.' },
      ],
      commonMistakes: ['“naast van”: naast takes no van.', '“in de tweede verdieping”: floors take op.'],
      exceptions: ['op straat, op school, op kantoor, op de bank (sofa) — Dutch uses op where English says in/at.'],
      relatedRuleIds: ['prep-op-aan-boven', 'prep-tussen', 'prep-positie'],
      grammarTopicIds: ['prepositions'],
    },
  },
  {
    id: 'prep-op-aan-boven',
    moduleId: 'prepositions',
    topicId: 'prep-t-plaats',
    title: 'op, aan or boven',
    dutchTerm: 'op / aan / boven',
    difficulty: 2,
    source: GEN,
    summary: 'op = lying on a horizontal surface; aan = attached to a vertical surface (aan de muur); boven = higher, not touching.',
    explanation: {
      rule: 'English “on” has two Dutch forms: op for horizontal surfaces and aan for things fixed to a wall, a hook or a ceiling. Boven means above, without contact.',
      whenToUse: 'Whenever English would say “on” or “above”.',
      howToConstruct: ['Touching from above? → op de tafel.', 'Fixed to the side? → aan de muur.', 'Higher, not touching? → boven de tafel.'],
      examples: [
        { nl: 'Het schilderij hangt aan de muur.', en: 'The painting hangs on the wall.' },
        { nl: 'De lamp hangt boven de tafel.', en: 'The lamp hangs above the table.' },
        { nl: 'Het boek ligt op de tafel.', en: 'The book is on the table.' },
      ],
      commonMistakes: ['“op de muur” for a painting.', '“op de tafel” for a lamp above it.'],
      exceptions: [],
      relatedRuleIds: ['prep-plaats'],
      grammarTopicIds: ['prepositions'],
    },
  },
  {
    id: 'prep-tussen',
    moduleId: 'prepositions',
    topicId: 'prep-t-plaats',
    title: 'tussen … en …',
    dutchTerm: 'tussen … en …',
    difficulty: 2,
    source: GEN,
    summary: 'tussen needs two things (or a plural): tussen de stoel en de tafel, tussen de bomen.',
    explanation: {
      rule: 'tussen places the figure in the space between two reference objects, joined with en.',
      whenToUse: 'When something has a thing on each side.',
      howToConstruct: ['tussen + first object + en + second object.', 'Or tussen + a plural: tussen de bomen.'],
      examples: [{ nl: 'De bal ligt tussen de stoel en de doos.', en: 'The ball is between the chair and the box.' }],
      commonMistakes: ['“tussen de stoel” with only one object.'],
      exceptions: [],
      relatedRuleIds: ['prep-plaats'],
      grammarTopicIds: ['prepositions'],
    },
  },
  {
    id: 'prep-positie',
    moduleId: 'prepositions',
    topicId: 'prep-t-werkwoorden',
    title: 'staan, liggen, zitten, hangen',
    dutchTerm: 'positiewerkwoorden',
    difficulty: 3,
    source: GEN,
    summary: 'Dutch shows the position: upright → staat, flat → ligt, inside/sitting → zit, hanging → hangt. “Is” is possible but sounds less natural.',
    explanation: {
      rule: 'Instead of “is”, Dutch normally uses a position verb that describes how the thing is placed.',
      whenToUse: 'Describing where objects are: in a room, on a table, in a bag.',
      howToConstruct: [
        'Upright, on its base (bottle, chair, house, bike against a wall) → staan.',
        'Flat (book, phone, keys, a person in bed) → liggen.',
        'Sitting, or inside something closed (people, animals, keys in a bag) → zitten.',
        'Fixed at the top (lamp, painting, coat) → hangen.',
      ],
      examples: [
        { nl: 'De fles staat op de tafel.', en: 'The bottle is on the table.' },
        { nl: 'Mijn telefoon ligt op het bed.', en: 'My phone is on the bed.' },
        { nl: 'De sleutels zitten in mijn tas.', en: 'The keys are in my bag.' },
        { nl: 'De jas hangt aan de kapstok.', en: 'The coat is on the coat rack.' },
      ],
      commonMistakes: ['“Het boek staat op de tafel” for a book lying flat.', '“De lamp ligt boven de tafel”.'],
      exceptions: ['A town or house staat: Het huis staat aan het water. A town ligt: Gent ligt in België.'],
      relatedRuleIds: ['prep-plaats', 'prep-op-aan-boven'],
      grammarTopicIds: ['prepositions'],
    },
  },
];

const make = exerciseFactory('prepositions', GEN);

interface SceneSeed {
  relation: SceneRelation;
  figure: [string, string];
  ground: [string, string];
  ground2?: [string, string];
  verb: string;
}

const englishOf: Record<SceneRelation, string> = {
  in: 'in', op: 'on', onder: 'under', naast: 'next to', achter: 'behind', voor: 'in front of', tussen: 'between', boven: 'above', tegen: 'against',
};

const recognitionScenes: SceneSeed[] = [
  { relation: 'in', figure: ['🐈', 'de kat'], ground: ['📦', 'de doos'], verb: 'zit' },
  { relation: 'op', figure: ['🐈', 'de kat'], ground: ['📦', 'de doos'], verb: 'zit' },
  { relation: 'onder', figure: ['⚽', 'de bal'], ground: ['🛏️', 'het bed'], verb: 'ligt' },
  { relation: 'naast', figure: ['🐕', 'de hond'], ground: ['🏠', 'het huis'], verb: 'zit' },
  { relation: 'achter', figure: ['🐕', 'de hond'], ground: ['🌳', 'de boom'], verb: 'zit' },
  { relation: 'voor', figure: ['🚲', 'de fiets'], ground: ['🏠', 'het huis'], verb: 'staat' },
  { relation: 'tussen', figure: ['⚽', 'de bal'], ground: ['🪑', 'de stoel'], ground2: ['📦', 'de doos'], verb: 'ligt' },
  { relation: 'boven', figure: ['💡', 'de lamp'], ground: ['🛋️', 'de bank'], verb: 'hangt' },
  { relation: 'tegen', figure: ['🚲', 'de fiets'], ground: ['🧱', 'de muur'], verb: 'staat' },
];

const identifyScenes: SceneSeed[] = [
  { relation: 'in', figure: ['🐦', 'de vogel'], ground: ['🌳', 'de boom'], verb: 'zit' },
  { relation: 'op', figure: ['📚', 'het boek'], ground: ['🪑', 'de stoel'], verb: 'ligt' },
  { relation: 'onder', figure: ['🐈', 'de kat'], ground: ['🚗', 'de auto'], verb: 'zit' },
  { relation: 'naast', figure: ['🪑', 'de stoel'], ground: ['🛏️', 'het bed'], verb: 'staat' },
  { relation: 'achter', figure: ['🚗', 'de auto'], ground: ['🏠', 'het huis'], verb: 'staat' },
  { relation: 'voor', figure: ['🐕', 'de hond'], ground: ['🚪', 'de deur'], verb: 'zit' },
  { relation: 'tussen', figure: ['🧸', 'de beer'], ground: ['🛋️', 'de bank'], ground2: ['🪑', 'de stoel'], verb: 'ligt' },
  { relation: 'boven', figure: ['🐦', 'de vogel'], ground: ['🏠', 'het huis'], verb: 'vliegt' },
  { relation: 'tegen', figure: ['🪜', 'de trap'], ground: ['🌳', 'de boom'], verb: 'staat' },
];

function phrase(seed: SceneSeed): string {
  const [, ground] = seed.ground;
  return seed.relation === 'tussen' && seed.ground2 ? `tussen ${ground} en ${seed.ground2[1]}` : `${seed.relation} ${ground}`;
}

function sentence(seed: SceneSeed): string {
  const subject = seed.figure[1].charAt(0).toUpperCase() + seed.figure[1].slice(1);
  return `${subject} ${seed.verb} ${phrase(seed)}.`;
}

function ruleFor(relation: SceneRelation): string {
  if (relation === 'tussen') return 'prep-tussen';
  if (relation === 'boven' || relation === 'op') return 'prep-op-aan-boven';
  return 'prep-plaats';
}

function scene(seed: SceneSeed) {
  return { figure: seed.figure[0], ground: seed.ground[0], ground2: seed.ground2?.[0], relation: seed.relation };
}

const relations: SceneRelation[] = ['in', 'op', 'onder', 'naast', 'achter', 'voor', 'tussen', 'boven', 'tegen'];

const recognition: ExerciseDef[] = recognitionScenes.map((seed, index) => {
  const distractors = relations.filter((relation) => relation !== seed.relation);
  const options = [seed.relation, ...distractors.slice(index % 5, (index % 5) + 3)];
  return make({
    id: `see-${seed.relation}`,
    topicId: 'prep-t-plaats',
    ruleId: ruleFor(seed.relation),
    stepId: 'visueel',
    format: 'multiple-choice',
    difficulty: 1,
    prompt: 'Look at the picture: where is it?',
    question: `Waar ${seed.verb} ${seed.figure[1]}? ${seed.figure[1].charAt(0).toUpperCase()}${seed.figure[1].slice(1)} ${seed.verb} ___ ${seed.relation === 'tussen' && seed.ground2 ? `${seed.ground[1]} en ${seed.ground2[1]}` : seed.ground[1]}.`,
    questionLanguage: 'nl',
    scene: scene(seed),
    answer: choice(options, seed.relation, `see-${seed.relation}`),
    vocabIds: [seed.relation],
    hints: { translation: englishOf[seed.relation] },
    explanation: { whyCorrect: sentence(seed) },
  });
});

const identification: ExerciseDef[] = identifyScenes.map((seed) =>
  make({
    id: `name-${seed.relation}`,
    topicId: 'prep-t-plaats',
    ruleId: ruleFor(seed.relation),
    stepId: 'woord',
    format: 'image-to-word',
    difficulty: 2,
    prompt: 'Type the preposition that matches the picture',
    question: `${seed.figure[1].charAt(0).toUpperCase()}${seed.figure[1].slice(1)} ${seed.verb} ___ ${seed.relation === 'tussen' && seed.ground2 ? `${seed.ground[1]} en ${seed.ground2[1]}` : seed.ground[1]}.`,
    questionLanguage: 'nl',
    scene: scene(seed),
    answer: text([seed.relation, phrase(seed)], seed.relation),
    vocabIds: [seed.relation],
    hints: { translation: englishOf[seed.relation] },
    explanation: { whyCorrect: sentence(seed) },
  }),
);

const construction: ExerciseDef[] = recognitionScenes.slice(0, 7).map((seed, index) =>
  make({
    id: `build-${seed.relation}`,
    topicId: 'prep-t-plaats',
    ruleId: ruleFor(seed.relation),
    stepId: 'zin',
    format: 'sentence-construction',
    difficulty: 2,
    prompt: 'Build the sentence that describes the picture',
    question: 'Waar is het?',
    questionLanguage: 'nl',
    scene: scene(identifyScenes[index]!),
    answer: tokens(sentence(identifyScenes[index]!), `prep-build-${index}`, undefined, [relations[(index + 3) % relations.length]!]),
    vocabIds: [identifyScenes[index]!.relation],
    explanation: { whyCorrect: sentence(identifyScenes[index]!) },
  }),
);

const positionFill: Array<[string, string, string]> = [
  ['Het boek ___ op de tafel. (flat)', 'ligt', 'liggen'],
  ['De fles ___ op de tafel. (upright)', 'staat', 'staan'],
  ['Het schilderij ___ aan de muur.', 'hangt', 'hangen'],
  ['De sleutels ___ in mijn tas.', 'zitten', 'zitten'],
  ['De fiets ___ tegen de muur.', 'staat', 'staan'],
  ['De lamp ___ boven de tafel.', 'hangt', 'hangen'],
  ['Mijn telefoon ___ op het bed.', 'ligt', 'liggen'],
];
const positionExercises: ExerciseDef[] = positionFill.map(([question, answer, verb], index) =>
  make({
    id: `pos-${index + 1}`,
    topicId: 'prep-t-werkwoorden',
    ruleId: 'prep-positie',
    stepId: 'zin',
    format: 'fill-blank',
    difficulty: 3,
    prompt: 'Fill in staan, liggen, zitten or hangen (conjugated)',
    question,
    questionLanguage: 'nl',
    answer: text(answer),
    vocabIds: [verb],
    explanation: { whyCorrect: `${question.replace('___', answer).replace(/ \(.*\)/, '')}` },
  }),
);

const extras: ExerciseDef[] = [
  make({
    id: 'match-english',
    topicId: 'prep-t-plaats',
    ruleId: 'prep-plaats',
    stepId: 'woord',
    format: 'matching-pairs',
    difficulty: 1,
    prompt: 'Match the Dutch preposition with English',
    question: 'Nederlands ↔ English',
    questionLanguage: 'nl',
    answer: match([['onder', 'under'], ['naast', 'next to'], ['achter', 'behind'], ['tussen', 'between'], ['boven', 'above'], ['tegen', 'against']], 'prep-en'),
    vocabIds: ['onder', 'naast', 'achter', 'tussen', 'boven', 'tegen'],
  }),
  make({
    id: 'sort-position',
    topicId: 'prep-t-werkwoorden',
    ruleId: 'prep-positie',
    stepId: 'zin',
    format: 'drag-drop',
    difficulty: 3,
    prompt: 'Which position verb fits?',
    question: 'Drag each object to staan, liggen or hangen.',
    questionLanguage: 'en',
    answer: sort(
      [['de vaas op de tafel', 0], ['de fiets tegen de muur', 0], ['het boek op de tafel', 1], ['de sleutels op de vloer', 1], ['de lamp boven de tafel', 2], ['de jas aan de kapstok', 2]],
      ['staan', 'liggen', 'hangen'],
      'prep-position',
    ),
    vocabIds: ['staan', 'liggen', 'hangen'],
    explanation: { whyCorrect: 'Upright → staat, flat → ligt, fixed at the top → hangt.' },
  }),
  make({
    id: 'aan-op-boven',
    topicId: 'prep-t-plaats',
    ruleId: 'prep-op-aan-boven',
    stepId: 'woord',
    format: 'multiple-choice',
    difficulty: 2,
    prompt: 'Choose op, aan or boven',
    question: 'Het schilderij hangt ___ de muur.',
    questionLanguage: 'nl',
    answer: { mode: 'choice', options: ['op', 'aan', 'boven'], correct: 1 },
    vocabIds: ['aan'],
    explanation: { whyCorrect: 'Fixed to a vertical surface → aan de muur.' },
  }),
];

const corrections: Array<[string, string, string, string]> = [
  ['Het schilderij hangt op de muur.', 'Het schilderij hangt aan de muur.', 'prep-op-aan-boven', 'Attached to a wall → aan.'],
  ['De kat zit naast van de tafel.', 'De kat zit naast de tafel.', 'prep-plaats', 'naast takes no van.'],
  ['De lamp hangt op de tafel.', 'De lamp hangt boven de tafel.', 'prep-op-aan-boven', 'Not touching → boven.'],
  ['Ik woon in de tweede verdieping.', 'Ik woon op de tweede verdieping.', 'prep-plaats', 'Floors take op.'],
];
const correctionExercises: ExerciseDef[] = corrections.map(([wrong, right, ruleId, why], index) =>
  make({
    id: `correct-${index + 1}`,
    topicId: 'prep-t-plaats',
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

const production: ExerciseDef[] = [
  make({
    id: 'prod-bed',
    topicId: 'prep-t-werkwoorden',
    ruleId: 'prep-positie',
    stepId: 'zin',
    format: 'contextual-production',
    difficulty: 3,
    prompt: 'Answer with a position verb and a preposition',
    question: 'Waar staat jouw bed?',
    questionLanguage: 'nl',
    answer: free('Mijn bed staat naast het raam.', ['staat']),
    vocabIds: ['bed', 'staan'],
  }),
  make({
    id: 'prod-keys',
    topicId: 'prep-t-werkwoorden',
    ruleId: 'prep-positie',
    stepId: 'zin',
    format: 'contextual-production',
    difficulty: 3,
    prompt: 'Your friend is looking for your keys. Tell them where they are.',
    question: 'Waar zijn je sleutels?',
    questionLanguage: 'nl',
    answer: free('Mijn sleutels liggen op de tafel.', ['sleutels']),
    vocabIds: ['liggen'],
  }),
];

export const prepositionsExercises: ExerciseDef[] = [
  ...recognition,
  ...identification,
  ...extras,
  ...construction,
  ...positionExercises,
  ...correctionExercises,
  ...production,
];
