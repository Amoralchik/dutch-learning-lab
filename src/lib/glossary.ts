/** Meaning of a tapped word in a reading text. */
import { allVocabulary, vocabularyVersion } from '../content';
import type { VocabularyItem } from '../content/types';
import { commonGlossary, type ReadingText } from '../content/reading';

export interface WordLookup {
  meaning: string;
  /** Set when the word is in the vocabulary, so the reader can open or save it. */
  word?: VocabularyItem;
}

let index: Map<string, VocabularyItem> | null = null;
let indexVersion = -1;

/** Every surface form we know: lemma, plural and conjugated verb forms. */
function formIndex(): Map<string, VocabularyItem> {
  if (index && indexVersion === vocabularyVersion()) return index;
  index = new Map();
  indexVersion = vocabularyVersion();
  // Lemmas win over inflected forms of other words.
  for (const word of allVocabulary) {
    if (!index.has(word.lemma.toLowerCase())) index.set(word.lemma.toLowerCase(), word);
  }
  for (const word of allVocabulary) {
    const forms = [word.plural, ...(word.verb ? [...Object.values(word.verb.present), word.verb.past.singular, word.verb.past.plural] : [])];
    for (const form of forms) {
      if (form && !index.has(form.toLowerCase())) index.set(form.toLowerCase(), word);
    }
  }
  return index;
}

export function bareWord(token: string): string {
  return token.toLowerCase().replace(/^[^\p{L}’']+|[^\p{L}]+$/gu, '');
}

export function lookupWord(token: string, text: ReadingText): WordLookup | null {
  const key = bareWord(token);
  if (!key) return null;
  const word = formIndex().get(key);
  const meaning = text.glossary[key] ?? commonGlossary[key] ?? word?.english;
  if (!meaning) return null;
  return { meaning, word };
}
