import type { VocabularyItem } from './types';
import { adjectives } from './adjectives';

interface AdjectiveMeta {
  glyph: string;
  palette: number;
  level: 'A1' | 'A2';
  usage: string;
  watchOut?: string;
  opposites?: string[];
  related?: string[];
}

/** Illustrations and usage notes keyed by adjective id. */
const meta: Record<string, AdjectiveMeta> = {
  groot: {
    glyph: '🏔️',
    palette: 0,
    level: 'A1',
    usage: 'Use it for size and importance: een groot huis, een grote stad.',
    watchOut: 'Before a de-word or plural it becomes grote: de grote stad.',
    opposites: ['klein'],
  },
  klein: {
    glyph: '🐜',
    palette: 1,
    level: 'A1',
    usage: 'Small in size, also used for little children: een klein kind.',
    opposites: ['groot'],
  },
  mooi: {
    glyph: '🌷',
    palette: 3,
    level: 'A1',
    usage: 'Beautiful or nice to look at; also used for weather and views.',
    watchOut: 'For “nice” in the sense of pleasant, Dutch often prefers “leuk”.',
    opposites: ['lelijk'],
  },
  lelijk: {
    glyph: '🗿',
    palette: 6,
    level: 'A2',
    usage: 'Ugly or unpleasant to look at.',
    opposites: ['mooi'],
  },
  duur: {
    glyph: '💶',
    palette: 2,
    level: 'A1',
    usage: 'Expensive. The opposite is goedkoop.',
    watchOut: 'The inflected form drops one u: een dure auto.',
    opposites: ['goedkoop'],
  },
  goedkoop: {
    glyph: '🏷️',
    palette: 1,
    level: 'A1',
    usage: 'Cheap in price, without the negative English connotation.',
    opposites: ['duur'],
  },
  snel: {
    glyph: '💨',
    palette: 5,
    level: 'A1',
    usage: 'Fast. Used for people, vehicles and processes.',
    watchOut: 'Double the l before -e and -er: snelle trein, sneller.',
    opposites: ['langzaam'],
  },
  langzaam: {
    glyph: '🐌',
    palette: 4,
    level: 'A1',
    usage: 'Slow. Also used for slow speech: Spreek alstublieft langzaam.',
    opposites: ['snel'],
  },
  warm: {
    glyph: '🔥',
    palette: 0,
    level: 'A1',
    usage: 'Warm, both weather and objects: het is warm, een warme trui.',
    opposites: ['koud'],
  },
  koud: {
    glyph: '🧊',
    palette: 5,
    level: 'A1',
    usage: 'Cold. Weather uses “het is koud”, with no subject noun.',
    opposites: ['warm'],
  },
  oud: {
    glyph: '👴',
    palette: 6,
    level: 'A1',
    usage: 'Old, for people and things. Also “former”: mijn oude school.',
    opposites: ['jong', 'nieuw'],
  },
  jong: {
    glyph: '👶',
    palette: 2,
    level: 'A1',
    usage: 'Young, for people and animals.',
    opposites: ['oud'],
  },
  nieuw: {
    glyph: '✨',
    palette: 4,
    level: 'A1',
    usage: 'New, meaning recently made or recently acquired.',
    watchOut: 'For “new to you” Dutch also uses “ander”: een andere baan.',
    opposites: ['oud'],
  },
  schoon: {
    glyph: '🧼',
    palette: 1,
    level: 'A2',
    usage: 'Clean. In the phrase “schone lucht” it also means pure.',
    watchOut: '“Schoon” can mean beautiful in fixed expressions, but “mooi” is the everyday word.',
    opposites: ['vies'],
  },
  vies: {
    glyph: '🦠',
    palette: 6,
    level: 'A1',
    usage: 'Dirty or disgusting.',
    opposites: ['schoon'],
  },
  moeilijk: {
    glyph: '🧩',
    palette: 2,
    level: 'A1',
    usage: 'Difficult. Used for tasks, languages and people.',
    opposites: ['makkelijk'],
  },
  makkelijk: {
    glyph: '✅',
    palette: 1,
    level: 'A1',
    usage: 'Easy. The opposite of moeilijk.',
    opposites: ['moeilijk'],
  },
  belangrijk: {
    glyph: '❗',
    palette: 0,
    level: 'A2',
    usage: 'Important. Very common in work and study contexts.',
    related: ['moeilijk'],
  },
  leuk: {
    glyph: '😄',
    palette: 3,
    level: 'A1',
    usage: 'Fun, nice, pleasant. The default positive reaction in Dutch conversation.',
    watchOut: '“Leuk” is about enjoyment, not beauty — use “mooi” for looks.',
    opposites: ['saai'],
  },
  saai: {
    glyph: '😴',
    palette: 4,
    level: 'A2',
    usage: 'Boring. Also used for dull people or lessons.',
    opposites: ['leuk'],
  },
  interessant: {
    glyph: '🤔',
    palette: 5,
    level: 'A2',
    usage: 'Interesting. Spelled with double s and double a.',
    related: ['belangrijk'],
  },
  druk: {
    glyph: '🚦',
    palette: 7,
    level: 'A2',
    usage: 'Busy, both for people and places. “Ik ben druk” means I have a lot to do.',
    watchOut: 'Double the k: het is druk, een drukke dag.',
    opposites: ['stil'],
  },
  stil: {
    glyph: '🤫',
    palette: 4,
    level: 'A1',
    usage: 'Quiet or silent. Also used for sound: een stil huis.',
    opposites: ['druk'],
  },
  goed: {
    glyph: '👍',
    palette: 1,
    level: 'A1',
    usage: 'Good. One of the most frequent words in Dutch.',
    watchOut: 'Irregular comparison: goed → beter → het best.',
    opposites: ['saai'],
  },
  veel: {
    glyph: '🔢',
    palette: 2,
    level: 'A1',
    usage: 'Much or many. “Veel” before a noun is usually uninflected.',
    watchOut: 'Irregular: veel → meer → het meest.',
  },
  weinig: {
    glyph: '🫙',
    palette: 5,
    level: 'A1',
    usage: 'Little or few. The opposite of veel.',
    watchOut: 'Irregular: weinig → minder → het minst.',
  },
  graag: {
    glyph: '💛',
    palette: 3,
    level: 'A1',
    usage: 'Gladly. “Ik drink graag koffie” = I like drinking coffee.',
    watchOut: 'Do not confuse “graag” (gladly) with “graag gedaan” (you’re welcome).',
  },
};

export const adjectivesVocabulary: VocabularyItem[] = adjectives.map((entry) => {
  const info = meta[entry.id];
  return {
    id: entry.id,
    dutch: entry.base,
    lemma: entry.base,
    english: entry.english,
    category: 'adjectives',
    type: entry.id === 'veel' || entry.id === 'weinig' || entry.id === 'graag' ? 'adverb' : 'adjective',
    level: info?.level ?? 'A1',
    illustration: { glyph: info?.glyph ?? '📘', palette: info?.palette ?? 0 },
    example: {
      nl: entry.comparativeExample.nl,
      en: entry.comparativeExample.en,
      focus: entry.comparative,
    },
    usage: info?.usage,
    watchOut: info?.watchOut,
    related: info?.related,
    opposites: info?.opposites,
  };
});
