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
import { grammarTopics } from './grammar';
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
export const allVocabulary: VocabularyItem[] = (() => {
  const seen = new Set<string>();
  const result: VocabularyItem[] = [];
  for (const item of vocabularyGroups.flat()) {
    if (seen.has(item.id)) continue;
    seen.add(item.id);
    result.push(item);
  }
  return result;
})();

export const vocabularyById = new Map(allVocabulary.map((item) => [item.id, item]));

export const nouns = allVocabulary.filter((item) => item.type === 'noun');

export const verbs = allVocabulary.filter((item) => item.verb);

export const nounsWithArticle = nouns.filter((item) => item.article);

export const nounsWithPlural = nouns.filter((item) => item.plural);

export function vocabularyForCategory(category: CategoryId): VocabularyItem[] {
  return allVocabulary.filter((item) => item.category === category);
}

export const grammarById = new Map(grammarTopics.map((topic) => [topic.id, topic]));

export function grammarTitle(id: string | undefined): string {
  if (!id) return '';
  return grammarById.get(id)?.title ?? id;
}

export { grammarTopics, adjectives };
export type { Exercise, GrammarTopic, VocabularyItem };
