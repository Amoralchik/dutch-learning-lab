/**
 * Words added for the curriculum modules (family, house, prepositions,
 * negation & weather, articles). App-written, not transcribed from the workbook.
 */
import type { VocabularyItem } from './types';

type Seed = Omit<VocabularyItem, 'lemma' | 'dutch'> & { dutch?: string; lemma?: string };

function noun(seed: Seed & { article: 'de' | 'het' }): VocabularyItem {
  const lemma = seed.lemma ?? seed.id;
  return { ...seed, lemma, dutch: seed.dutch ?? `${seed.article} ${lemma}` };
}

function word(seed: Seed): VocabularyItem {
  const lemma = seed.lemma ?? seed.id;
  return { ...seed, lemma, dutch: seed.dutch ?? lemma };
}

export const curriculumVocabulary: VocabularyItem[] = [
  /* family */
  noun({
    id: 'kleinzoon', article: 'de', plural: 'kleinzonen', english: 'grandson', category: 'family', type: 'noun', level: 'A2',
    illustration: { glyph: '👦', palette: 2 },
    example: { nl: 'Opa speelt elke zondag met zijn kleinzoon.', en: 'Grandpa plays with his grandson every Sunday.', focus: 'kleinzoon' },
    usage: 'The son of your son or daughter.', related: ['kleindochter', 'opa', 'oma'],
  }),
  noun({
    id: 'kleindochter', article: 'de', plural: 'kleindochters', english: 'granddaughter', category: 'family', type: 'noun', level: 'A2',
    illustration: { glyph: '👧', palette: 3 },
    example: { nl: 'Oma bakt een taart voor haar kleindochter.', en: 'Grandma is baking a cake for her granddaughter.', focus: 'kleindochter' },
    related: ['kleinzoon', 'oma'],
  }),
  noun({
    id: 'grootouders', article: 'de', lemma: 'grootouders', english: 'grandparents', category: 'family', type: 'noun', level: 'A2',
    illustration: { glyph: '👴👵', palette: 4 },
    example: { nl: 'Mijn grootouders wonen in Brugge.', en: 'My grandparents live in Bruges.', focus: 'grootouders' },
    usage: 'Opa and oma together. Always plural here.', related: ['opa', 'oma'],
  }),
  noun({
    id: 'schoonzus', article: 'de', plural: 'schoonzussen', english: 'sister-in-law', category: 'family', type: 'noun', level: 'A2',
    illustration: { glyph: '👩', palette: 5 },
    example: { nl: 'Mijn schoonzus is de vrouw van mijn broer.', en: 'My sister-in-law is my brother’s wife.', focus: 'schoonzus' },
    usage: 'The sister of your partner, or the wife of your brother.', related: ['schoonmoeder', 'zus'],
  }),
  noun({
    id: 'schoonzoon', article: 'de', plural: 'schoonzonen', english: 'son-in-law', category: 'family', type: 'noun', level: 'A2',
    illustration: { glyph: '🤵', palette: 6 },
    example: { nl: 'Jan is de schoonzoon van Willem en Els.', en: 'Jan is Willem and Els’s son-in-law.', focus: 'schoonzoon' },
    related: ['schoonvader', 'zoon'],
  }),
  /* house */
  noun({
    id: 'woonkamer', article: 'de', plural: 'woonkamers', english: 'living room', category: 'house', type: 'noun', level: 'A1',
    illustration: { glyph: '🛋️', palette: 1 },
    example: { nl: 'In de woonkamer staat een grote bank.', en: 'There is a big sofa in the living room.', focus: 'woonkamer' },
    usage: 'The main room where you sit, talk and watch tv.', related: ['bank', 'keuken'],
  }),
  noun({
    id: 'toilet', article: 'het', plural: 'toiletten', english: 'toilet', category: 'house', type: 'noun', level: 'A1',
    illustration: { glyph: '🚽', palette: 2 },
    example: { nl: 'Het toilet is naast de badkamer.', en: 'The toilet is next to the bathroom.', focus: 'Het toilet' },
    watchOut: 'A het-word. In Dutch homes the toilet is usually a separate small room.', related: ['badkamer'],
  }),
  noun({
    id: 'gang', article: 'de', plural: 'gangen', english: 'hallway', category: 'house', type: 'noun', level: 'A2',
    illustration: { glyph: '🚪', palette: 3 },
    example: { nl: 'Mijn jas hangt in de gang.', en: 'My coat is hanging in the hallway.', focus: 'in de gang' },
    related: ['deur', 'trap'],
  }),
  noun({
    id: 'zolder', article: 'de', plural: 'zolders', english: 'attic', category: 'house', type: 'noun', level: 'A2',
    illustration: { glyph: '🏚️', palette: 4 },
    example: { nl: 'De oude dozen staan op de zolder.', en: 'The old boxes are in the attic.', focus: 'op de zolder' },
    watchOut: 'Dutch says “op zolder” (on the attic), not “in de zolder”.', related: ['trap'],
  }),
  noun({
    id: 'trap', article: 'de', plural: 'trappen', english: 'stairs', category: 'house', type: 'noun', level: 'A1',
    illustration: { glyph: '🪜', palette: 5 },
    example: { nl: 'De kat zit boven aan de trap.', en: 'The cat is sitting at the top of the stairs.', focus: 'trap' },
    usage: 'One word for the whole staircase: de trap.', related: ['zolder', 'gang'],
  }),
  noun({
    id: 'douche', article: 'de', plural: 'douches', english: 'shower', category: 'house', type: 'noun', level: 'A1',
    illustration: { glyph: '🚿', palette: 6 },
    example: { nl: 'De douche is in de badkamer.', en: 'The shower is in the bathroom.', focus: 'douche' },
    related: ['badkamer', 'douchen'],
  }),
  noun({
    id: 'muur', article: 'de', plural: 'muren', english: 'wall', category: 'house', type: 'noun', level: 'A1',
    illustration: { glyph: '🧱', palette: 7 },
    example: { nl: 'Sofie hangt het schilderij aan de muur.', en: 'Sofie hangs the painting on the wall.', focus: 'aan de muur' },
    watchOut: 'Things hang “aan de muur”, not “op de muur”.', related: ['vloer'],
  }),
  noun({
    id: 'vloer', article: 'de', plural: 'vloeren', english: 'floor', category: 'house', type: 'noun', level: 'A2',
    illustration: { glyph: '🟫', palette: 0 },
    example: { nl: 'Het speelgoed ligt op de vloer.', en: 'The toys are lying on the floor.', focus: 'op de vloer' },
    related: ['muur'],
  }),
  /* prepositions */
  word({
    id: 'naast', english: 'next to', category: 'prepositions', type: 'preposition', level: 'A1',
    illustration: { glyph: '↔️', palette: 1 },
    example: { nl: 'De lamp staat naast het bed.', en: 'The lamp is next to the bed.', focus: 'naast het bed' },
    usage: 'Side by side, touching or close.', related: ['bij', 'tussen'],
  }),
  word({
    id: 'boven', english: 'above', category: 'prepositions', type: 'preposition', level: 'A1',
    illustration: { glyph: '⏫', palette: 2 },
    example: { nl: 'De lamp hangt boven de tafel.', en: 'The lamp hangs above the table.', focus: 'boven de tafel' },
    watchOut: 'boven = higher, not touching. op = touching the top.', related: ['op', 'onder'], opposites: ['onder'],
  }),
  word({
    id: 'tegen', english: 'against', category: 'prepositions', type: 'preposition', level: 'A2',
    illustration: { glyph: '🧱', palette: 3 },
    example: { nl: 'De fiets staat tegen de muur.', en: 'The bike is leaning against the wall.', focus: 'tegen de muur' },
    related: ['naast', 'aan'],
  }),
  /* weather */
  word({
    id: 'bewolkt', english: 'cloudy', category: 'nature', type: 'adjective', level: 'A1',
    illustration: { glyph: '☁️', palette: 4 },
    example: { nl: 'Het is vandaag bewolkt.', en: 'It is cloudy today.', focus: 'bewolkt' },
    related: ['wolk', 'zon'],
  }),
  noun({
    id: 'onweer', article: 'het', english: 'thunderstorm', category: 'nature', type: 'noun', level: 'A2',
    illustration: { glyph: '⛈️', palette: 5 },
    example: { nl: 'Er is onweer: blijf binnen!', en: 'There is a thunderstorm: stay inside!', focus: 'onweer' },
    usage: 'As a verb: het onweert.', related: ['storm', 'regen'],
  }),
  noun({
    id: 'mist', article: 'de', english: 'fog', category: 'nature', type: 'noun', level: 'A2',
    illustration: { glyph: '🌫️', palette: 6 },
    example: { nl: 'Er is veel mist op de snelweg.', en: 'There is a lot of fog on the motorway.', focus: 'mist' },
    usage: 'Adjective: het is mistig.', related: ['wolk'],
  }),
  /* negation */
  word({
    id: 'niet', english: 'not', category: 'daily', type: 'adverb', level: 'A1',
    illustration: { glyph: '🚫', palette: 7 },
    example: { nl: 'Het regent vandaag niet.', en: 'It is not raining today.', focus: 'niet' },
    usage: 'Negates verbs, adjectives, names and the-nouns.', related: ['geen', 'nooit'],
  }),
  word({
    id: 'geen', english: 'no, not a', category: 'daily', type: 'adverb', level: 'A1',
    illustration: { glyph: '⭕', palette: 0 },
    example: { nl: 'Ik heb geen paraplu.', en: 'I do not have an umbrella.', focus: 'geen paraplu' },
    usage: 'Replaces een, or stands before a noun without article.', related: ['niet'],
  }),
  /* articles */
  noun({
    id: 'meisje', article: 'het', plural: 'meisjes', english: 'girl', category: 'family', type: 'noun', level: 'A1',
    illustration: { glyph: '👧', palette: 1 },
    example: { nl: 'Het meisje helpt de oude vrouw.', en: 'The girl helps the old woman.', focus: 'Het meisje' },
    watchOut: 'Ends in -je, so it is a het-word, even though it means a girl.', related: ['jongen'],
  }),
  noun({
    id: 'jongen', article: 'de', plural: 'jongens', english: 'boy', category: 'family', type: 'noun', level: 'A1',
    illustration: { glyph: '👦', palette: 2 },
    example: { nl: 'De jongen valt van zijn fiets.', en: 'The boy falls off his bike.', focus: 'De jongen' },
    related: ['meisje'],
  }),
  noun({
    id: 'jasje', article: 'het', plural: 'jasjes', english: 'jacket (small coat)', category: 'clothing', type: 'noun', level: 'A2',
    illustration: { glyph: '🧥', palette: 3 },
    example: { nl: 'Het jasje is te klein.', en: 'The jacket is too small.', focus: 'Het jasje' },
    watchOut: 'de jas, but het jasje: every diminutive in -je is a het-word.', related: ['jas'],
  }),
];
