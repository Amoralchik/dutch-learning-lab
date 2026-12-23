/** Shared content schema. Content files stay independent from UI components. */

export type CEFRLevel = 'A1' | 'A2' | 'B1';

export type CategoryId =
  | 'family'
  | 'food'
  | 'clothing'
  | 'house'
  | 'travel'
  | 'places'
  | 'daily'
  | 'work'
  | 'nature'
  | 'time'
  | 'body'
  | 'feelings'
  | 'adjectives'
  | 'verbs'
  | 'prepositions'
  /** Words the learner added; never used by built-in content. */
  | 'custom';

export type WordType =
  | 'noun'
  | 'verb'
  | 'adjective'
  | 'adverb'
  | 'preposition'
  | 'expression'
  | 'pronoun'
  | 'conjunction'
  | 'interjection';

export type Article = 'de' | 'het';

/** A single illustrated scene used instead of stock photography. */
export interface Illustration {
  /** Emoji glyph drawn inside the illustration frame. */
  glyph: string;
  /** 0-7 chooses one of the built-in gradient palettes. */
  palette?: number;
  /** Optional short scene caption in Dutch for extra context. */
  caption?: string;
}

export interface VerbForms {
  infinitive: string;
  english: string;
  /** Present tense, in the order ik / jij / hij / wij / jullie / zij. */
  present: {
    ik: string;
    jij: string;
    hij: string;
    wij: string;
    jullie: string;
    zij: string;
  };
  /** Simple past (imperfectum). */
  past: { singular: string; plural: string };
  /** Present perfect with the auxiliary, e.g. "heeft gedaan". */
  perfect: string;
  auxiliary: 'hebben' | 'zijn';
  /** Second auxiliary that is also correct, e.g. zijn for lopen with a destination. */
  auxiliaryAlso?: 'hebben' | 'zijn';
  separable?: { prefix: string; base: string };
  irregular?: boolean;
}

export interface ExampleSentence {
  nl: string;
  en: string;
  /** The part of the Dutch sentence the learner should focus on. */
  focus?: string;
}

export interface VocabularyItem {
  id: string;
  /** Display form, including the article for nouns: "het huis". */
  dutch: string;
  /** Bare lemma without article: "huis". */
  lemma: string;
  english: string;
  category: CategoryId;
  type: WordType;
  article?: Article;
  plural?: string;
  level: CEFRLevel;
  illustration: Illustration;
  example: ExampleSentence;
  /** Short English explanation of when and why this word is used. */
  usage?: string;
  /** Traps and exceptions worth knowing. */
  watchOut?: string;
  related?: string[];
  opposites?: string[];
  tags?: string[];
  verb?: VerbForms;
  /** Relative who this word describes, used by the family-tree game. */
  familyRole?: FamilyRole;
  /** Optional recorded audio; falls back to browser speech synthesis. */
  audio?: string;
}

export type FamilyRole =
  | 'vader'
  | 'moeder'
  | 'zoon'
  | 'dochter'
  | 'broer'
  | 'zus'
  | 'opa'
  | 'oma'
  | 'oom'
  | 'tante'
  | 'neef'
  | 'nicht'
  | 'schoonvader'
  | 'schoonmoeder'
  | 'man'
  | 'vrouw';

export type GrammarTag =
  | 'word-order'
  | 'inversion'
  | 'questions'
  | 'negation'
  | 'articles'
  | 'plurals'
  | 'verb-tense'
  | 'adjectives'
  | 'comparison'
  | 'pronouns'
  | 'prepositions'
  | 'separable-verbs'
  | 'modals'
  | 'subordinate-clauses';

export interface GrammarExample extends ExampleSentence {
  note?: string;
}

export interface GrammarSection {
  heading: string;
  body: string;
  examples?: GrammarExample[];
}

export interface GrammarTopic {
  id: string;
  title: string;
  dutchTitle: string;
  level: CEFRLevel;
  tags: GrammarTag[];
  summary: string;
  sections: GrammarSection[];
  rules?: string[];
  commonMistakes?: string[];
  relatedVocab?: string[];
}

export type ExerciseKind =
  | 'visual'
  | 'next-step'
  | 'verb'
  | 'adjective'
  | 'tense'
  | 'family'
  | 'sentence'
  | 'article'
  | 'listening'
  | 'translation'
  | 'situation'
  | 'reading'
  | 'module';

export type AssistanceLevel = 0 | 1 | 2 | 3;

export type AnswerLanguage = 'nl' | 'en' | 'none';

/** How an exercise is answered and validated. */
export type AnswerSpec =
  | {
      mode: 'text';
      /** Every accepted surface form; validation is normalised and fuzzy. */
      accept: string[];
      /** Canonical answer shown in feedback. */
      display: string;
      /** Words that may be left out without changing meaning. */
      optional?: string[];
    }
  | {
      mode: 'choice';
      options: string[];
      correct: number;
    }
  | {
      mode: 'tokens';
      /** Word bank in the order it is shown (already shuffled deterministically). */
      tokens: string[];
      solution: string;
      /** Alternative correct orderings. */
      accept?: string[];
    }
  | {
      mode: 'match';
      /** Left column, in display order. */
      left: string[];
      /** Right column, in display order (already shuffled deterministically). */
      right: string[];
      /** For every left entry, the index of its partner in `right`. */
      pairs: number[];
    }
  | {
      mode: 'sort';
      /** Cards the learner drags into a bucket, in display order. */
      items: string[];
      /** Bucket labels, e.g. ["de", "het"] or ["hebben", "zijn"]. */
      buckets: string[];
      /** For every item, the index of its correct bucket. */
      solution: number[];
    }
  | {
      mode: 'free';
      /** Natural phrasings that count as correct without review. */
      accept: string[];
      /** Content words that must appear for a heuristic "close" result. */
      keywords: string[];
      sample: string;
    };

export interface HintSet {
  /** Level 1+ — a nudge without giving the answer away. */
  context?: string;
  /** Level 2+ — English translation of the target. */
  translation?: string;
  /** Level 2+ — the rule or pattern that applies. */
  grammar?: string;
  /** Level 3 — an example sentence using the target. */
  example?: string;
  /** Level 3 — vocabulary breakdown. */
  vocabulary?: string[];
}

export interface InlineExplanation {
  meaning?: string;
  whenToUse?: string;
  whyCorrect?: string;
  rule?: string;
  commonMistakes?: string[];
  exceptions?: string[];
  similar?: string[];
  opposites?: string[];
  everyday?: string;
}

export interface Exercise {
  id: string;
  kind: ExerciseKind;
  level: CEFRLevel;
  /** Grammar focus, links the attempt to a grammar mastery record. */
  topicId?: string;
  /** Vocabulary touched by this exercise, used by SRS + mastery. */
  vocabIds: string[];
  /** English instruction line, e.g. "Type the Dutch word for this illustration." */
  prompt: string;
  /** The question itself, in Dutch or English. */
  question: string;
  questionLanguage: AnswerLanguage;
  illustration?: Illustration;
  /** Optional sequence of illustrations (What Happens Next?). */
  sequence?: Illustration[];
  /** Dutch text the player button speaks, used by listening exercises. */
  audio?: { text: string };
  answer: AnswerSpec;
  hints: HintSet;
  explanation: InlineExplanation;
  /** Reading text this question belongs to; the session shows it above the question. */
  passageId?: string;
  /** Extra context shown after answering. */
  takeaway?: string;
  /** Two pictures shown side by side (picture comparison exercises). */
  comparison?: ComparisonPanel[];
  /** Present on exercises that belong to a curriculum module. */
  curriculum?: CurriculumMeta;
  /** Figure/ground picture for preposition exercises. */
  scene?: {
    figure: string;
    ground: string;
    ground2?: string;
    relation: 'in' | 'op' | 'onder' | 'naast' | 'achter' | 'voor' | 'tussen' | 'boven' | 'tegen';
  };
}

export interface ComparisonPanel {
  illustration: Illustration;
  label: string;
  /** Short facts printed under the picture, e.g. "€ 300 000" or "3 kamers". */
  facts?: string[];
}

export type ExerciseFormat =
  | 'image-to-word'
  | 'multiple-choice'
  | 'fill-blank'
  | 'word-transformation'
  | 'sentence-construction'
  | 'drag-drop'
  | 'matching-pairs'
  | 'family-tree'
  | 'picture-comparison'
  | 'verb-conjugation'
  | 'grammar-correction'
  | 'contextual-production';

/** 1 = basis, 2 = gevorderd, 3 = uitdaging. */
export type Difficulty = 1 | 2 | 3;

export interface CurriculumMeta {
  moduleId: string;
  topicId: string;
  /** Curriculum rule this exercise practises; also used as the grammar SRS key. */
  ruleId: string;
  /** Learning-path step, e.g. "stam" or "participium". */
  stepId: string;
  format: ExerciseFormat;
  difficulty: Difficulty;
  /** Whether the item itself comes from the workbook or was written for the app. */
  origin: 'workbook' | 'generated';
  /** Human-readable source reference, e.g. "NT2 Niveau 1.2 · Grammatica p. 14, nr. 9". */
  sourceRef?: string;
  /** Set when the source was unclear and the item should be checked by a person. */
  needsReview?: string;
}

export interface ExerciseSet {
  id: string;
  kind: ExerciseKind;
  title: string;
  dutchTitle: string;
  description: string;
  icon: string;
  levels: CEFRLevel[];
  tags: string[];
  /** How to play, shown on the game intro screen. */
  instructions: string[];
  /** What the game trains, in one or two sentences. */
  trains: string;
}
