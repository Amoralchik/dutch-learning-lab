/**
 * Curriculum schema. Modules, rules and exercise definitions are plain data:
 * no React, no store. The engine compiles definitions into playable exercises.
 */
import type {
  AnswerSpec,
  ComparisonPanel,
  Difficulty,
  ExerciseFormat,
  GrammarExample,
  HintSet,
  Illustration,
  InlineExplanation,
  AnswerLanguage,
} from '../types';

export type ModuleId =
  | 'perfectum'
  | 'family'
  | 'comparison'
  | 'house'
  | 'prepositions'
  | 'articles'
  | 'modals'
  | 'negation-weather';

export type StageId = 1 | 2 | 3 | 4 | 5;

/** Where a piece of content comes from. Textbook and app-written material never mix silently. */
export type ContentSource =
  | {
      type: 'workbook';
      /** Section heading as printed, e.g. "Lijst speciale verba". */
      section: string;
      pages?: number[];
      note?: string;
    }
  | {
      type: 'generated';
      note?: string;
    };

export const WORKBOOK_TITLE = 'NT2 Niveau 1.2 · Grammatica';

export interface StageMeta {
  id: StageId;
  title: string;
  dutchTitle: string;
  description: string;
}

export interface RuleExplanation {
  /** The rule itself, in one or two sentences. */
  rule: string;
  whenToUse: string;
  /** Construction steps, in order. */
  howToConstruct: string[];
  examples: GrammarExample[];
  commonMistakes: string[];
  exceptions: string[];
  relatedRuleIds: string[];
  /** Existing grammar-library topics with the long-form explanation. */
  grammarTopicIds?: string[];
}

export interface CurriculumRule {
  id: string;
  moduleId: ModuleId;
  topicId: string;
  title: string;
  /** Original Dutch terminology, e.g. "participium", "trappen van vergelijking". */
  dutchTerm: string;
  difficulty: Difficulty;
  source: ContentSource;
  /** Present when part of the rule could not be verified against the printed page. */
  reviewNote?: string;
  summary: string;
  explanation: RuleExplanation;
}

export interface CurriculumTopic {
  id: string;
  title: string;
  dutchTitle: string;
  ruleIds: string[];
  vocabIds: string[];
}

export interface PathStep {
  id: string;
  title: string;
  dutchTitle: string;
  description: string;
}

export interface CurriculumModule {
  id: ModuleId;
  order: number;
  stage: StageId;
  title: string;
  dutchTitle: string;
  /** Lucide icon name (see GameIcon). */
  icon: string;
  summary: string;
  objectives: string[];
  topics: CurriculumTopic[];
  /** The learning path, e.g. Infinitief → Stam → Participium → Hebben/Zijn → Zin. */
  path: PathStep[];
  source: ContentSource;
}

/**
 * An exercise as authored. `compileExercise` turns it into the shared
 * `Exercise` shape the session player already understands.
 */
export interface ExerciseDef {
  id: string;
  moduleId: ModuleId;
  topicId: string;
  ruleId: string;
  stepId: string;
  format: ExerciseFormat;
  difficulty: Difficulty;
  source: ContentSource;
  /** Specific location in the source, e.g. "nr. 9 doen". */
  sourceItem?: string;
  needsReview?: string;
  prompt: string;
  question: string;
  questionLanguage: AnswerLanguage;
  illustration?: Illustration;
  comparison?: ComparisonPanel[];
  answer: AnswerSpec;
  vocabIds: string[];
  /** Filled in from the rule when omitted. */
  hints?: HintSet;
  /** Merged over the rule's explanation when compiled. */
  explanation?: InlineExplanation;
  takeaway?: string;
  /** Preposition scene drawn instead of a single illustration. */
  scene?: PrepositionScene;
}

export type SceneRelation =
  | 'in'
  | 'op'
  | 'onder'
  | 'naast'
  | 'achter'
  | 'voor'
  | 'tussen'
  | 'boven'
  | 'tegen';

export interface PrepositionScene {
  figure: string;
  ground: string;
  /** Second ground object, only for tussen. */
  ground2?: string;
  relation: SceneRelation;
}

/** A finding from the workbook that a person should look at. */
export interface ReviewItem {
  id: string;
  moduleId: ModuleId;
  source: ContentSource;
  kind: 'handwriting' | 'printed-inconsistency' | 'missing-source' | 'unclear';
  /** What is on the page. */
  observed: string;
  /** What the app does with it. */
  resolution: string;
}
