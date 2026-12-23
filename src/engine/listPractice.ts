import type { Exercise } from '../content/types';
import { vocabularyVersion } from '../content';
import { allExercises } from './exercises';
import { mulberry32, shuffle } from '../lib/utils';

/** A way to practise the words of a list, e.g. "Perfectum" or "de/het". */
export interface ListPracticeType {
  id: string;
  title: string;
  description: string;
  /** Which word types this usually applies to, shown as a hint. */
  appliesTo: string;
  /** Whether an exercise trains this practice type for one particular word. */
  matches: (exercise: Exercise) => boolean;
}

const idStarts =
  (...prefixes: string[]) =>
  (exercise: Exercise) =>
    prefixes.some((prefix) => exercise.id.startsWith(prefix));

const CONTEXT_KINDS = new Set(['translation', 'sentence', 'next-step', 'situation']);

export const listPracticeTypes: ListPracticeType[] = [
  {
    id: 'meaning',
    title: 'Meaning',
    description: 'See the picture or the English, type the Dutch word.',
    appliesTo: 'all words',
    matches: idStarts('visual:'),
  },
  {
    id: 'listening',
    title: 'Listening',
    description: 'Hear the word, type it or pick its meaning.',
    appliesTo: 'all words',
    matches: idStarts('listening:'),
  },
  {
    id: 'article',
    title: 'de / het',
    description: 'Choose the right article.',
    appliesTo: 'nouns',
    matches: idStarts('article:'),
  },
  {
    id: 'plural',
    title: 'Plural',
    description: 'Type the plural form.',
    appliesTo: 'nouns',
    matches: idStarts('plural:'),
  },
  {
    id: 'present',
    title: 'Present tense',
    description: 'Conjugate for ik, jij, hij, wij…',
    appliesTo: 'verbs',
    matches: idStarts('verb:conj:'),
  },
  {
    id: 'imperfectum',
    title: 'Imperfectum',
    description: 'Simple past: werkte, liep, ging.',
    appliesTo: 'verbs',
    matches: idStarts('verb:past:'),
  },
  {
    id: 'perfectum',
    title: 'Perfectum',
    description: 'hebben/zijn + participle: ik heb gewerkt.',
    appliesTo: 'verbs',
    matches: idStarts('tense:perfect:', 'tense:participle:'),
  },
  {
    id: 'perfectum-sentences',
    title: 'Perfectum sentences',
    description: 'Whole sentences: Ik zoek mijn bril → Ik heb mijn bril gezocht.',
    appliesTo: 'special verbs',
    matches: idStarts('tense:sentence:'),
  },
  {
    id: 'futurum',
    title: 'Futurum',
    description: 'gaan/zullen + infinitive: ik ga werken.',
    appliesTo: 'verbs',
    matches: idStarts('tense:future:'),
  },
  {
    id: 'adjectives',
    title: 'Adjective forms',
    description: 'Comparative, superlative and the -e ending.',
    appliesTo: 'adjectives',
    matches: idStarts('adjective:'),
  },
  {
    id: 'context',
    title: 'In sentences',
    description: 'Translations and sentences that use the word.',
    appliesTo: 'words used in example sentences',
    matches: (exercise) => CONTEXT_KINDS.has(exercise.kind),
  },
];

export const MIXED_PRACTICE = 'mixed';

export function practiceTypeById(id: string): ListPracticeType | undefined {
  return listPracticeTypes.find((type) => type.id === id);
}

let byWord: Map<string, Exercise[]> | null = null;
let byWordVersion = -1;

function exercisesLinkedTo(wordId: string): Exercise[] {
  if (!byWord || byWordVersion !== vocabularyVersion()) {
    byWordVersion = vocabularyVersion();
    byWord = new Map();
    for (const exercise of allExercises()) {
      for (const id of exercise.vocabIds) {
        const bucket = byWord.get(id);
        if (bucket) bucket.push(exercise);
        else byWord.set(id, [exercise]);
      }
    }
  }
  return byWord.get(wordId) ?? [];
}

/** Exercises of one practice type for one word. */
export function exercisesForWord(wordId: string, type: ListPracticeType): Exercise[] {
  return exercisesLinkedTo(wordId).filter((exercise) => type.matches(exercise));
}

export interface PracticeCoverage {
  type: ListPracticeType;
  /** How many words in the list have at least one exercise of this type. */
  words: number;
}

/** For each practice type: how many of the list's words it can train. */
export function practiceCoverage(wordIds: string[]): PracticeCoverage[] {
  return listPracticeTypes.map((type) => ({
    type,
    words: wordIds.filter((id) => exercisesForWord(id, type).length > 0).length,
  }));
}

export interface ListSessionOptions {
  wordIds: string[];
  /** A practice type id, or "mixed" for a different type per exercise. */
  practice: string;
  /** Exercises per word. */
  perWord?: number;
  seed?: number;
}

/**
 * One (or more) exercises per word, each word in random order. Words the
 * chosen practice type cannot train are skipped. No exercise repeats.
 */
export function buildListSession({ wordIds, practice, perWord = 1, seed = Date.now() }: ListSessionOptions): Exercise[] {
  const random = mulberry32(seed);
  const used = new Set<string>();
  const picks: Exercise[] = [];
  const types =
    practice === MIXED_PRACTICE
      ? listPracticeTypes
      : listPracticeTypes.filter((type) => type.id === practice);
  if (!types.length) return [];

  for (let round = 0; round < perWord; round += 1) {
    for (const wordId of shuffle(wordIds, random)) {
      const candidates = shuffle(types, random)
        .map((type) => exercisesForWord(wordId, type).filter((exercise) => !used.has(exercise.id)))
        .find((options) => options.length > 0);
      if (!candidates) continue;
      const pick = candidates[Math.floor(random() * candidates.length)]!;
      used.add(pick.id);
      picks.push(pick);
    }
  }
  return picks;
}
