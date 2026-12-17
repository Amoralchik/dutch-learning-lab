import type { CurriculumModule, CurriculumRule, ExerciseDef } from '../types';
import { choice, exerciseFactory, fixedChoice, free, generated, match, sort, text, tokens } from '../helpers';

const GEN = generated('Workbook pages for this module were not supplied; content is app-written A1–A2 material.');

export const negationWeatherModule: CurriculumModule = {
  id: 'negation-weather',
  order: 8,
  stage: 3,
  title: 'Negation & Weather',
  dutchTitle: 'Ontkenning & het weer',
  icon: 'CloudRain',
  summary: 'Talk about the weather (het regent, de zon schijnt) and say what is not so: niet or geen, and where niet goes.',
  objectives: [
    'Name weather types and use the weather expressions with het.',
    'Choose geen before een-nouns and nouns without an article, niet elsewhere.',
    'Put niet in the right place: at the end, or before an adjective, a preposition or the second verb.',
    'Give a short weather report and say what you will not do because of the weather.',
  ],
  topics: [
    {
      id: 'neg-t-weer',
      title: 'Weather',
      dutchTitle: 'Het weer',
      ruleIds: ['weer-uitdrukkingen'],
      vocabIds: ['weer', 'zon', 'regen', 'wind', 'sneeuw', 'wolk', 'storm', 'bewolkt', 'onweer', 'mist', 'warm', 'koud'],
    },
    {
      id: 'neg-t-ontkenning',
      title: 'Negation',
      dutchTitle: 'Ontkenning',
      ruleIds: ['neg-geen', 'neg-niet', 'neg-niet-plaats'],
      vocabIds: ['niet', 'geen', 'nooit'],
    },
  ],
  path: [
    { id: 'weer', title: 'Weather words', dutchTitle: 'Weerwoorden', description: 'From picture to word and expression.' },
    { id: 'niet-geen', title: 'niet or geen', dutchTitle: 'Niet of geen', description: 'Choose the right negation.' },
    { id: 'plaats', title: 'Where niet goes', dutchTitle: 'Plaats van niet', description: 'End, or before what it negates.' },
    { id: 'weerbericht', title: 'Weather report', dutchTitle: 'Weerbericht', description: 'Combine weather and negation.' },
  ],
  source: GEN,
};

export const negationWeatherRules: CurriculumRule[] = [
  {
    id: 'weer-uitdrukkingen',
    moduleId: 'negation-weather',
    topicId: 'neg-t-weer',
    title: 'Weather expressions with het',
    dutchTerm: 'het weer',
    difficulty: 1,
    source: GEN,
    summary: 'Het regent, het sneeuwt, het waait, het onweert, het vriest. De zon schijnt. Het is warm / koud / bewolkt.',
    explanation: {
      rule: 'Weather verbs use het as an empty subject: het regent. With an adjective you use het is: het is koud. The sun is a real subject: de zon schijnt.',
      whenToUse: 'Small talk, a weather report, explaining why plans change.',
      howToConstruct: ['Weather verb: het + verb-t: het regent, het waait.', 'Description: het is + adjective: het is bewolkt.', 'Something present: er is + noun: er is mist, er is veel wind.'],
      examples: [
        { nl: 'Het regent al de hele dag.', en: 'It has been raining all day.' },
        { nl: 'De zon schijnt en het is warm.', en: 'The sun is shining and it is warm.' },
        { nl: 'Hoe is het weer vandaag?', en: 'What is the weather like today?' },
      ],
      commonMistakes: ['“Het is regen” → het regent.', '“Er regent” → het regent.'],
      exceptions: ['schijnen: de zon schijnt → de zon heeft geschenen (workbook list nr. 31).'],
      relatedRuleIds: ['neg-niet'],
    },
  },
  {
    id: 'neg-geen',
    moduleId: 'negation-weather',
    topicId: 'neg-t-ontkenning',
    title: 'geen',
    dutchTerm: 'ontkenning met geen',
    difficulty: 1,
    source: GEN,
    summary: 'geen replaces een, and negates a noun without an article: Ik heb een paraplu → Ik heb geen paraplu. Er is zon → Er is geen zon.',
    explanation: {
      rule: 'Use geen to negate a noun that has een or no article at all. geen takes the place of een.',
      whenToUse: 'Saying you do not have, want or see something.',
      howToConstruct: ['Find the noun group: een paraplu / regen / kinderen.', 'Does it have een or no article? → put geen in front: geen paraplu.'],
      examples: [
        { nl: 'Ik heb geen jas bij me.', en: 'I do not have a coat with me.' },
        { nl: 'Vandaag is er geen wind.', en: 'There is no wind today.' },
      ],
      commonMistakes: ['“niet een paraplu”.', '“Ik heb niet tijd” → geen tijd.'],
      exceptions: ['With de/het/mijn + noun use niet: Ik zie de zon niet.'],
      relatedRuleIds: ['neg-niet'],
      grammarTopicIds: ['negation'],
    },
  },
  {
    id: 'neg-niet',
    moduleId: 'negation-weather',
    topicId: 'neg-t-ontkenning',
    title: 'niet',
    dutchTerm: 'ontkenning met niet',
    difficulty: 1,
    source: GEN,
    summary: 'niet negates verbs, adjectives, adverbs and nouns with de/het/mijn or a name: Het regent niet. Het is niet koud.',
    explanation: {
      rule: 'Use niet for everything that is not an een-noun or a noun without article.',
      whenToUse: 'Negating an action, a quality or a specific thing.',
      howToConstruct: ['Is it een + noun or a bare noun? → geen.', 'Everything else → niet.'],
      examples: [
        { nl: 'Het sneeuwt niet.', en: 'It is not snowing.' },
        { nl: 'Ik vind de regen niet leuk.', en: 'I do not like the rain.' },
      ],
      commonMistakes: ['“Het is geen koud” → niet koud.'],
      exceptions: [],
      relatedRuleIds: ['neg-geen', 'neg-niet-plaats'],
      grammarTopicIds: ['negation'],
    },
  },
  {
    id: 'neg-niet-plaats',
    moduleId: 'negation-weather',
    topicId: 'neg-t-ontkenning',
    title: 'Where niet goes',
    dutchTerm: 'plaats van niet',
    difficulty: 2,
    source: GEN,
    summary: 'niet goes at the end of the main clause, but before an adjective, a preposition group and the second verb (infinitive or participle).',
    explanation: {
      rule: 'By default niet closes the sentence (after the object and time). It moves forward to stand right before an adjective, a preposition group or a final verb.',
      whenToUse: 'Every sentence with niet.',
      howToConstruct: [
        'Default: at the end — Ik zie de zon niet.',
        'Before an adjective: Het is niet warm.',
        'Before a preposition group: Ik ga niet naar het strand.',
        'Before the second verb: Ik kan niet komen. Het heeft niet geregend.',
      ],
      examples: [
        { nl: 'Wij gaan vandaag niet fietsen.', en: 'We are not going cycling today.' },
        { nl: 'Het heeft gisteren niet gesneeuwd.', en: 'It did not snow yesterday.' },
      ],
      commonMistakes: ['“Ik niet ga” → Ik ga niet.', '“Het is warm niet” → Het is niet warm.'],
      exceptions: [],
      relatedRuleIds: ['neg-niet', 'mod-infinitief', 'pf-zinsbouw'],
      grammarTopicIds: ['negation', 'word-order'],
    },
  },
];

const make = exerciseFactory('negation-weather', GEN);

const weatherWords: Array<[string, string, string, 'de' | 'het']> = [
  ['zon', '☀️', 'sun', 'de'],
  ['regen', '🌧️', 'rain', 'de'],
  ['sneeuw', '❄️', 'snow', 'de'],
  ['wind', '💨', 'wind', 'de'],
  ['wolk', '☁️', 'cloud', 'de'],
  ['onweer', '⛈️', 'thunderstorm', 'het'],
  ['mist', '🌫️', 'fog', 'de'],
];
const weatherImages: ExerciseDef[] = weatherWords.map(([word, glyph, english, article], index) =>
  make({
    id: `img-${word}`,
    topicId: 'neg-t-weer',
    ruleId: 'weer-uitdrukkingen',
    stepId: 'weer',
    format: 'image-to-word',
    difficulty: index < 4 ? 1 : 2,
    prompt: 'What is this? Type the weather word',
    question: '',
    questionLanguage: 'none',
    illustration: { glyph, palette: index % 8 },
    answer: text([word, `${article} ${word}`], `${article} ${word}`),
    vocabIds: [word],
    hints: { translation: english },
  }),
);

const expressions: Array<[string, string, string[]]> = [
  ['🌧️', 'Het regent.', ['Het sneeuwt.', 'Het waait.', 'De zon schijnt.']],
  ['❄️', 'Het sneeuwt.', ['Het regent.', 'Het is warm.', 'Het onweert.']],
  ['☀️', 'De zon schijnt.', ['Het regent.', 'Het is bewolkt.', 'Het sneeuwt.']],
  ['💨', 'Het waait.', ['Het sneeuwt.', 'De zon schijnt.', 'Het is mistig.']],
  ['⛈️', 'Het onweert.', ['Het waait niet.', 'De zon schijnt.', 'Het is warm.']],
  ['☁️', 'Het is bewolkt.', ['Het regent.', 'De zon schijnt.', 'Het onweert.']],
];
const expressionExercises: ExerciseDef[] = expressions.map(([glyph, correct, wrong], index) =>
  make({
    id: `expr-${index + 1}`,
    topicId: 'neg-t-weer',
    ruleId: 'weer-uitdrukkingen',
    stepId: 'weer',
    format: 'multiple-choice',
    difficulty: 1,
    prompt: 'Hoe is het weer? Choose the sentence that matches the picture',
    question: '',
    questionLanguage: 'none',
    illustration: { glyph, palette: (index + 2) % 8 },
    answer: choice([correct, ...wrong], correct, `expr-${index}`),
    vocabIds: [],
    explanation: { whyCorrect: correct },
  }),
);

const weatherMatch = make({
  id: 'match-weather',
  topicId: 'neg-t-weer',
  ruleId: 'weer-uitdrukkingen',
  stepId: 'weer',
  format: 'matching-pairs',
  difficulty: 1,
  prompt: 'Match the Dutch expression with English',
  question: 'Hoe is het weer?',
  questionLanguage: 'nl',
  answer: match([['het waait', 'it is windy'], ['het vriest', 'it is freezing'], ['het is bewolkt', 'it is cloudy'], ['er is mist', 'it is foggy'], ['het onweert', 'there is a thunderstorm']], 'neg-weather-match'),
  vocabIds: ['wind', 'bewolkt', 'mist', 'onweer'],
});

const nietGeen: Array<[string, 'niet' | 'geen', string]> = [
  ['Ik heb ___ paraplu.', 'geen', 'een paraplu → geen paraplu.'],
  ['Het regent ___.', 'niet', 'Negating the verb → niet, at the end.'],
  ['Het is ___ koud vandaag.', 'niet', 'Before an adjective → niet.'],
  ['Er is vandaag ___ zon.', 'geen', 'Bare noun → geen.'],
  ['Ik zie de zon ___.', 'niet', 'de + noun → niet.'],
  ['Wij hebben ___ tijd.', 'geen', 'Bare noun → geen.'],
  ['Ik ga ___ naar het strand.', 'niet', 'Before a preposition group → niet.'],
  ['Zij heeft ___ kinderen.', 'geen', 'Plural without article → geen.'],
  ['Mijn broer is ___ thuis.', 'niet', 'Before an adverb of place → niet.'],
  ['Dat is ___ goed idee.', 'geen', 'een goed idee → geen goed idee.'],
];
const nietGeenExercises: ExerciseDef[] = nietGeen.map(([question, answer, why], index) =>
  make({
    id: `nietgeen-${index + 1}`,
    topicId: 'neg-t-ontkenning',
    ruleId: answer === 'geen' ? 'neg-geen' : 'neg-niet',
    stepId: 'niet-geen',
    format: 'multiple-choice',
    difficulty: index < 6 ? 1 : 2,
    prompt: 'niet or geen?',
    question,
    questionLanguage: 'nl',
    answer: fixedChoice(['niet', 'geen'], answer),
    vocabIds: [answer],
    explanation: { whyCorrect: why },
  }),
);

const sortNegation = make({
  id: 'sort-niet-geen',
  topicId: 'neg-t-ontkenning',
  ruleId: 'neg-geen',
  stepId: 'niet-geen',
  format: 'drag-drop',
  difficulty: 2,
  prompt: 'Which negation does each phrase need?',
  question: 'Drag each phrase to niet or geen.',
  questionLanguage: 'en',
  answer: sort(
    [['een jas', 1], ['sneeuw', 1], ['zin', 1], ['mijn fiets', 0], ['warm', 0], ['de bus', 0], ['naar school', 0], ['vrienden', 1]],
    ['niet', 'geen'],
    'neg-sort',
  ),
  vocabIds: ['niet', 'geen'],
  explanation: { whyCorrect: 'geen: een jas, sneeuw, zin, vrienden (een or no article). niet: warm, de bus, naar school, mijn fiets (adjective, de/mijn + noun, preposition group).' },
});

const transformations: Array<[string, string, string]> = [
  ['Ik heb een paraplu.', 'Ik heb geen paraplu.', 'neg-geen'],
  ['Het regent.', 'Het regent niet.', 'neg-niet'],
  ['Het is warm.', 'Het is niet warm.', 'neg-niet-plaats'],
  ['Er is wind.', 'Er is geen wind.', 'neg-geen'],
  ['Wij gaan naar het park.', 'Wij gaan niet naar het park.', 'neg-niet-plaats'],
  ['Ik kan morgen komen.', 'Ik kan morgen niet komen.', 'neg-niet-plaats'],
  ['Het heeft gisteren gesneeuwd.', 'Het heeft gisteren niet gesneeuwd.', 'neg-niet-plaats'],
  ['Ik zie de zon.', 'Ik zie de zon niet.', 'neg-niet-plaats'],
];
const transformationExercises: ExerciseDef[] = transformations.map(([positive, negative, ruleId], index) =>
  make({
    id: `neg-${index + 1}`,
    topicId: 'neg-t-ontkenning',
    ruleId,
    stepId: ruleId === 'neg-niet-plaats' ? 'plaats' : 'niet-geen',
    format: 'word-transformation',
    difficulty: ruleId === 'neg-niet-plaats' ? 2 : 1,
    prompt: 'Make the sentence negative',
    question: positive,
    questionLanguage: 'nl',
    answer: text(negative),
    vocabIds: [ruleId === 'neg-geen' ? 'geen' : 'niet'],
    explanation: { whyCorrect: negative },
  }),
);

const builds: Array<[string, string]> = [
  ['Het regent vandaag niet.', 'It is not raining today.'],
  ['Wij gaan niet fietsen.', 'We are not going cycling.'],
  ['Ik heb geen jas bij me.', 'I do not have a coat with me.'],
  ['Het is niet koud buiten.', 'It is not cold outside.'],
  ['De zon heeft niet geschenen.', 'The sun has not shone.'],
];
const buildExercises: ExerciseDef[] = builds.map(([nl, en], index) =>
  make({
    id: `build-${index + 1}`,
    topicId: 'neg-t-ontkenning',
    ruleId: nl.includes('geen') ? 'neg-geen' : 'neg-niet-plaats',
    stepId: 'plaats',
    format: 'sentence-construction',
    difficulty: 2,
    prompt: 'Build the Dutch sentence',
    question: en,
    questionLanguage: 'en',
    answer: tokens(nl, `neg-build-${index}`, undefined, [nl.includes('geen') ? 'niet' : 'geen']),
    vocabIds: [],
  }),
);

const corrections: Array<[string, string, string, string]> = [
  ['Ik heb niet een paraplu.', 'Ik heb geen paraplu.', 'neg-geen', 'een + noun → geen.'],
  ['Het is geen koud.', 'Het is niet koud.', 'neg-niet', 'Adjective → niet.'],
  ['Het is regen.', 'Het regent.', 'weer-uitdrukkingen', 'Weather verb: het regent.'],
  ['Ik niet ga naar school.', 'Ik ga niet naar school.', 'neg-niet-plaats', 'The verb stays second; niet before the preposition group.'],
  ['Wij kunnen komen niet.', 'Wij kunnen niet komen.', 'neg-niet-plaats', 'niet before the infinitive.'],
];
const correctionExercises: ExerciseDef[] = corrections.map(([wrong, right, ruleId, why], index) =>
  make({
    id: `correct-${index + 1}`,
    topicId: ruleId === 'weer-uitdrukkingen' ? 'neg-t-weer' : 'neg-t-ontkenning',
    ruleId,
    stepId: ruleId === 'weer-uitdrukkingen' ? 'weer' : 'plaats',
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

const forecast = make({
  id: 'pic-forecast',
  topicId: 'neg-t-weer',
  ruleId: 'weer-uitdrukkingen',
  stepId: 'weerbericht',
  format: 'picture-comparison',
  difficulty: 2,
  prompt: 'Compare the forecast for two days',
  question: 'Op welke dag regent het niet?',
  questionLanguage: 'nl',
  comparison: [
    { illustration: { glyph: '🌧️', palette: 4 }, label: 'zaterdag', facts: ['12 °C', 'regen'] },
    { illustration: { glyph: '🌤️', palette: 3 }, label: 'zondag', facts: ['19 °C', 'zon en wolken'] },
  ],
  answer: choice(['zaterdag', 'zondag'], 'zondag', 'forecast'),
  vocabIds: ['regen', 'zon'],
  explanation: { whyCorrect: 'Op zondag regent het niet: de zon schijnt.' },
});

const production: ExerciseDef[] = [
  make({
    id: 'prod-weather',
    topicId: 'neg-t-weer',
    ruleId: 'weer-uitdrukkingen',
    stepId: 'weerbericht',
    format: 'contextual-production',
    difficulty: 2,
    prompt: 'Describe today’s weather in one or two sentences',
    question: 'Hoe is het weer vandaag?',
    questionLanguage: 'nl',
    answer: free('Het regent en het is koud.', ['het']),
    vocabIds: ['weer'],
  }),
  make({
    id: 'prod-bike',
    topicId: 'neg-t-ontkenning',
    ruleId: 'neg-niet-plaats',
    stepId: 'weerbericht',
    format: 'contextual-production',
    difficulty: 3,
    prompt: 'Answer no and give the weather as the reason (want …)',
    question: 'Ga je vandaag fietsen?',
    questionLanguage: 'nl',
    answer: free('Nee, ik ga vandaag niet fietsen, want het regent.', ['niet', 'want']),
    vocabIds: ['niet'],
  }),
  make({
    id: 'prod-umbrella',
    topicId: 'neg-t-ontkenning',
    ruleId: 'neg-geen',
    stepId: 'weerbericht',
    format: 'contextual-production',
    difficulty: 2,
    prompt: 'It starts to rain. Say you do not have an umbrella.',
    question: 'Oei, het regent!',
    questionLanguage: 'nl',
    answer: free('Ik heb geen paraplu.', ['geen', 'paraplu'], ['Ik heb geen paraplu.', 'Ik heb geen paraplu bij me.']),
    vocabIds: ['geen'],
  }),
];

export const negationWeatherExercises: ExerciseDef[] = [
  ...weatherImages,
  ...expressionExercises,
  weatherMatch,
  ...nietGeenExercises,
  sortNegation,
  ...transformationExercises,
  ...buildExercises,
  ...correctionExercises,
  forecast,
  ...production,
];
