/** Single entry point for all learning content. UI code never imports a category file directly. */
import type { CategoryId, Exercise, GrammarTopic, VocabularyItem } from './types';
import { familyVocabulary } from './vocabulary.family';
import { foodVocabulary } from './vocabulary.food';
import { clothingVocabulary } from './vocabulary.clothing';
import { houseVocabulary } from './vocabulary.house';
import { travelVocabulary } from './vocabulary.travel';
import { placesVocabulary } from './vocabulary.places';
import { natureVocabulary } from './vocabulary.nature';
import { dailyVocabulary } from './vocabulary.daily';
import { workVocabulary } from './vocabulary.work';
import { timeVocabulary } from './vocabulary.time';
import { bodyVocabulary } from './vocabulary.body';
import { feelingsVocabulary } from './vocabulary.feelings';
import { verbsVocabulary } from './vocabulary.verbs';
import { lessonVerbsVocabulary } from './vocabulary.lessonverbs';
import { motionVocabulary } from './vocabulary.motion';
import { prepositionsVocabulary } from './vocabulary.prepositions';
import { adjectivesVocabulary } from './vocabulary.adjectives';
import { extrasVocabulary } from './vocabulary.extras';
import { curriculumVocabulary } from './vocabulary.curriculum';
import { grammarTopics as coreGrammarTopics } from './grammar';
import { moreGrammarTopics } from './grammar.more';
import { adjectives } from './adjectives';

const vocabularyGroups: VocabularyItem[][] = [
  familyVocabulary,
  foodVocabulary,
  clothingVocabulary,
  houseVocabulary,
  travelVocabulary,
  placesVocabulary,
  natureVocabulary,
  dailyVocabulary,
  workVocabulary,
  timeVocabulary,
  bodyVocabulary,
  feelingsVocabulary,
  verbsVocabulary,
  lessonVerbsVocabulary,
  motionVocabulary,
  prepositionsVocabulary,
  adjectivesVocabulary,
  extrasVocabulary,
  curriculumVocabulary,
];

/** Deduplicated once at module load; duplicates would break SRS keys. */
const builtInVocabulary: VocabularyItem[] = (() => {
  const seen = new Set<string>();
  const result: VocabularyItem[] = [];
  for (const item of vocabularyGroups.flat()) {
    if (seen.has(item.id)) continue;
    seen.add(item.id);
    result.push(item);
  }
  return result;
})();

/** Built-in words plus the learner's own; see setCustomVocabulary. */
export const allVocabulary: VocabularyItem[] = [...builtInVocabulary];

export const vocabularyById = new Map(allVocabulary.map((item) => [item.id, item]));

let version = 0;

/** Changes whenever the learner's own words change, so derived pools can be rebuilt. */
export function vocabularyVersion(): number {
  return version;
}

/** Replaces the learner's own words. The array and map keep their identity for importers. */
export function setCustomVocabulary(items: VocabularyItem[]): void {
  const builtInIds = new Set(builtInVocabulary.map((item) => item.id));
  const own = items.filter((item) => !builtInIds.has(item.id));
  allVocabulary.splice(0, allVocabulary.length, ...builtInVocabulary, ...own);
  vocabularyById.clear();
  for (const item of allVocabulary) vocabularyById.set(item.id, item);
  version += 1;
}

export const nouns = builtInVocabulary.filter((item) => item.type === 'noun');

export const verbs = builtInVocabulary.filter((item) => item.verb);

export const nounsWithArticle = nouns.filter((item) => item.article);

export const nounsWithPlural = nouns.filter((item) => item.plural);

export function vocabularyForCategory(category: CategoryId): VocabularyItem[] {
  return allVocabulary.filter((item) => item.category === category);
}

export const grammarTopics: GrammarTopic[] = [...coreGrammarTopics, ...moreGrammarTopics];

export const grammarById = new Map(grammarTopics.map((topic) => [topic.id, topic]));

export function grammarTitle(id: string | undefined): string {
  if (!id) return '';
  return grammarById.get(id)?.title ?? id;
}

export { adjectives };
export type { Exercise, GrammarTopic, VocabularyItem };
