import type { ExerciseSet } from './types';

export const exerciseSets: ExerciseSet[] = [
  {
    id: 'visual',
    kind: 'visual',
    title: 'Visual Vocabulary',
    dutchTitle: 'Beeldwoorden',
    description:
      'See an illustration, produce the Dutch word. No English prompt, no stock photos.',
    icon: 'image',
    levels: ['A1', 'A2'],
    tags: ['Vocabulary', 'Active recall'],
    instructions: [
      'Look at the illustration. Nothing is labelled — the picture has to carry the meaning.',
      'Type the Dutch word (or verb infinitive) in the answer box. Spelling is checked generously; close answers go to review instead of being marked wrong.',
      'Press Enter to check. Use the information icon for the full explanation, or open a hint if your assistance level allows it.',
    ],
    trains: 'Active recall from images: meaning → Dutch, without an English prompt in the way.',
  },
  {
    id: 'next-step',
    kind: 'next-step',
    title: 'What Happens Next?',
    dutchTitle: 'Wat gebeurt er?',
    description:
      'Read a small situation in two pictures and pick the Dutch action that describes it.',
    icon: 'arrow-right',
    levels: ['A1', 'A2'],
    tags: ['Verbs', 'Context'],
    instructions: [
      'Two pictures show a situation before and after an action.',
      'Choose the Dutch verb or expression that describes what happened.',
      'Read the explanation afterwards: it tells you whether the prefix splits and how the verb behaves in a sentence.',
    ],
    trains: 'Contextual verb meaning, especially the separable verbs that trip up learners.',
  },
  {
    id: 'verb',
    kind: 'verb',
    title: 'Verb Challenge',
    dutchTitle: 'Werkwoorden',
    description:
      'Conjugate, choose the right tense and keep separable verbs together — or split them.',
    icon: 'zap',
    levels: ['A1', 'A2'],
    tags: ['Verbs', 'Grammar'],
    instructions: [
      'Each exercise asks for one form: present tense, simple past, past participle, or a separable verb in a full sentence.',
      'Type the missing form, or choose it from four options depending on the exercise.',
      'The present-tense table is always available in the explanation.',
    ],
    trains: 'Conjugation, tense choice and separable-verb behaviour.',
  },
  {
    id: 'adjective',
    kind: 'adjective',
    title: 'Adjective Challenge',
    dutchTitle: 'Bijvoeglijke naamwoorden',
    description:
      'Comparatives, superlatives and the -e ending, with the irregulars that everyone mixes up.',
    icon: 'palette',
    levels: ['A1', 'A2'],
    tags: ['Adjectives', 'Comparison'],
    instructions: [
      'Comparatives, superlatives and the -e ending, generated from a 27-adjective set.',
      'Irregulars such as goed → beter → het best appear alongside the rules.',
      'Where a sentence is used, fill in the form that makes the comparison correct.',
    ],
    trains: 'Adjective forms and agreement, including the irregulars.',
  },
  {
    id: 'tense',
    kind: 'tense',
    title: 'Tense Challenge',
    dutchTitle: 'Futurum & perfectum',
    description:
      'Build the future with gaan and zullen, and the perfectum with hebben or zijn plus the participle.',
    icon: 'clock',
    levels: ['A1', 'A2'],
    tags: ['Tenses', 'Verbs'],
    instructions: [
      'Each exercise is either futurum (future) or perfectum (perfect tense).',
      'Type the missing form, rewrite the sentence, or pick the correct one when options are shown.',
      'The explanation gives the rule, the full corrected sentence and the trap behind the item.',
    ],
    trains: 'Future with gaan, zullen and the present, plus perfectum auxiliaries and participle order.',
  },
  {
    id: 'family',
    kind: 'family',
    title: 'Family & Relationships',
    dutchTitle: 'Familie',
    description:
      'Read a real family tree and answer questions about parents, cousins and in-laws.',
    icon: 'users',
    levels: ['A1', 'A2'],
    tags: ['Vocabulary', 'Context'],
    instructions: [
      'Study the family tree: names only, no roles printed.',
      'Answer the Dutch question with the name of the right person.',
      'The tree highlights the person in the question and, after you answer, the person who is the answer.',
    ],
    trains: 'Family vocabulary in a real relationship network, not a word list.',
  },
  {
    id: 'sentence',
    kind: 'sentence',
    title: 'Sentence Builder',
    dutchTitle: 'Zinnen bouwen',
    description:
      'Put shuffled Dutch words in the right order: main clauses, inversion, negation and bijzinnen.',
    icon: 'blocks',
    levels: ['A1', 'A2'],
    tags: ['Word order', 'Grammar'],
    instructions: [
      'A bank of Dutch words is shuffled below the English sentence.',
      'Tap the words in the right order. Tap a chosen word to remove it, or use Undo.',
      'When you check, punctuation and capitals are ignored; alternative valid orders are accepted.',
    ],
    trains: 'Dutch word order: verb second, inversion, negation and subordinate clauses.',
  },
  {
    id: 'article',
    kind: 'article',
    title: 'Article Challenge',
    dutchTitle: 'De of het?',
    description:
      'Train the de/het reflex on real nouns, with the patterns that make some articles predictable.',
    icon: 'layers',
    levels: ['A1', 'A2'],
    tags: ['Articles', 'Vocabulary'],
    instructions: [
      'A Dutch noun appears with a blank where de or het should be.',
      'Choose the article. Every answer comes with the pattern behind it and the correct plural.',
      'The plural drill is available through the grammar topic Plurals.',
    ],
    trains: 'The de/het reflex, plus the gender patterns you can actually use.',
  },
  {
    id: 'listening',
    kind: 'listening',
    title: 'Listening Challenge',
    dutchTitle: 'Luisteren',
    description:
      'Dutch speech from your browser: recognise the word or the meaning, and replay as often as you need.',
    icon: 'headphones',
    levels: ['A1', 'A2'],
    tags: ['Listening', 'Pronunciation'],
    instructions: [
      "Press Listen to hear a Dutch word or sentence from your browser's speech engine.",
      'Type the word you hear, or choose the correct English meaning depending on the exercise.',
      'Replay as often as you like. Playing audio never costs points.',
    ],
    trains: 'Listening discrimination and sound-to-spelling mapping.',
  },
  {
    id: 'translation',
    kind: 'translation',
    title: 'Translation Challenge',
    dutchTitle: 'Vertalen',
    description:
      'Translate short sentences both ways. Natural alternatives count; close answers get a review instead of a zero.',
    icon: 'languages',
    levels: ['A1', 'A2'],
    tags: ['Production', 'Grammar'],
    instructions: [
      'Translate a short sentence: English → Dutch or Dutch → English.',
      'Several natural phrasings are accepted; the validator checks normalised answers and flags close ones for your review.',
      'The explanation shows why the phrasing is natural, plus alternatives.',
    ],
    trains: 'Producing natural Dutch rather than word-for-word translations.',
  },
  {
    id: 'situation',
    kind: 'situation',
    title: 'Situation Simulator',
    dutchTitle: 'Situaties',
    description:
      'Order, ask, introduce, complain. Write a full Dutch answer and get concrete feedback.',
    icon: 'message-square',
    levels: ['A1', 'A2'],
    tags: ['Production', 'Real life'],
    instructions: [
      'A real situation is described in English: a café, a station, a shop, a doctor.',
      'Write a full Dutch answer — as much as you would actually say.',
      'The checker looks for the key words and a plausible structure. If your answer is close, you confirm it yourself.',
    ],
    trains: 'Free production in everyday scenarios, with feedback on wording and phrasing.',
  },
];

export const gameById = new Map(exerciseSets.map((game) => [game.id, game]));

export function gameForKind(kind: string): ExerciseSet | undefined {
  return exerciseSets.find((game) => game.kind === kind);
}
