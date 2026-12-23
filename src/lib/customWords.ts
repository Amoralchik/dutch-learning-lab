/** The learner's own words: parsing, validation and conversion to vocabulary. */
import type { Article, VocabularyItem, WordType } from '../content/types';

export type CustomWordType = Extract<WordType, 'noun' | 'verb' | 'adjective' | 'expression'>;

export interface CustomWordDraft {
  /** Without the article: "huis". */
  lemma: string;
  english: string;
  type: CustomWordType;
  article?: Article;
  plural?: string;
  example?: string;
  exampleEnglish?: string;
}

export interface CustomWord extends CustomWordDraft {
  id: string;
  createdAt: number;
}

const TYPES: CustomWordType[] = ['noun', 'verb', 'adjective', 'expression'];

const clean = (value: unknown): string => (typeof value === 'string' ? value.replace(/\s+/g, ' ').trim() : '');

/**
 * Tidies a draft: "het huis" becomes article + lemma, and noun-only fields are
 * dropped for other types. Returns null when the Dutch or English is missing,
 * or a noun has no article.
 */
export function normalizeDraft(draft: CustomWordDraft): CustomWordDraft | null {
  let lemma = clean(draft.lemma);
  let article = draft.article;
  const type = TYPES.includes(draft.type) ? draft.type : 'expression';
  const match = lemma.match(/^(de|het) (.+)$/i);
  if (match && type === 'noun') {
    article = match[1]!.toLowerCase() as Article;
    lemma = match[2]!;
  }
  const english = clean(draft.english);
  if (!lemma || !english) return null;
  if (type === 'noun' && article !== 'de' && article !== 'het') return null;
  const noun = type === 'noun';
  return {
    lemma,
    english,
    type,
    article: noun ? article : undefined,
    plural: noun ? clean(draft.plural).replace(/^de /i, '') || undefined : undefined,
    example: clean(draft.example) || undefined,
    exampleEnglish: clean(draft.exampleEnglish) || undefined,
  };
}

export function sanitizeCustomWords(value: unknown): CustomWord[] {
  if (!Array.isArray(value)) return [];
  const seen = new Set<string>();
  return value.flatMap((entry: Partial<CustomWord> | null) => {
    if (!entry || typeof entry !== 'object' || typeof entry.id !== 'string' || seen.has(entry.id)) return [];
    const draft = normalizeDraft(entry as CustomWordDraft);
    if (!draft) return [];
    seen.add(entry.id);
    return [{ ...draft, id: entry.id, createdAt: typeof entry.createdAt === 'number' ? entry.createdAt : Date.now() }];
  });
}

export function toVocabularyItem(word: CustomWord): VocabularyItem {
  return {
    id: word.id,
    dutch: word.article ? `${word.article} ${word.lemma}` : word.lemma,
    lemma: word.lemma,
    english: word.english,
    category: 'custom',
    type: word.type,
    article: word.article,
    plural: word.plural,
    // A1 keeps own words in practice whatever level is selected.
    level: 'A1',
    illustration: { glyph: '✏️', palette: 7 },
    example: { nl: word.example ?? '', en: word.exampleEnglish ?? '' },
  };
}

export interface ParsedLine {
  line: string;
  draft: CustomWordDraft | null;
}

/**
 * Reads pasted notes, one word per line: "het raam - the window". Tabs, "=",
 * ";", ":" and spaced dashes separate Dutch from English, so words copied from
 * a spreadsheet work too. A line with de/het is a noun, and "to …" marks a verb.
 */
export function parseWordLines(text: string): ParsedLine[] {
  return text
    .split(/\r?\n/)
    .map((line) => line.replace(/^\s*(?:[-*•]\s+|\d+[.)]\s+)/, '').trim())
    .filter(Boolean)
    .map((line) => {
      const match = line.match(/^(.+?)(?:\t+|\s*=\s*|\s*;\s*|\s*:\s+|\s+[-–—]\s+)(.+)$/);
      if (!match) return { line, draft: null };
      const lemma = match[1]!.trim();
      const english = match[2]!.trim();
      const type: CustomWordType = /^(de|het) \S/i.test(lemma)
        ? 'noun'
        : /^to \S/i.test(english) && !lemma.includes(' ')
          ? 'verb'
          : 'expression';
      return { line, draft: normalizeDraft({ lemma, english, type }) };
    });
}

/** Finds an existing word with the same Dutch, so class notes do not create duplicates. */
export function findExisting(draft: CustomWordDraft, words: VocabularyItem[]): VocabularyItem | undefined {
  const lemma = draft.lemma.toLowerCase();
  return words.find(
    (word) => word.lemma.toLowerCase() === lemma && (!draft.article || !word.article || word.article === draft.article),
  );
}
