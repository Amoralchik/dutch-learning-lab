/**
 * Literal transcriptions of the NT2 Niveau 1.2 workbook pages that were
 * photographed. Nothing in this file is written by the app: spelling,
 * auxiliaries and sentences are as printed. Handwritten answers are NOT
 * transcribed as truth; they are checked in `reviewItems` instead.
 */
import { workbook } from './helpers';
import type { ReviewItem } from './types';

export type PrintedAuxiliary = 'hebben' | 'zijn' | 'hebben/zijn' | 'zijn (soms hebben)';

export interface SpecialVerbEntry {
  /** Number as printed in the list (1–54). */
  nr: number;
  infinitive: string;
  participle: string;
  auxiliary: PrintedAuxiliary;
}

export const SOURCE_SPECIAL_VERBS = workbook('Lijst speciale verba', undefined, 'Gele bladzijde, 54 verba.');
export const SOURCE_PATTERNS = workbook('4. Het participium van speciale verba');
export const SOURCE_PERFECTUM_TABLE = workbook('Presens → Perfectum (oefentabel)', [14, 15]);
export const SOURCE_WHITEBOARD = workbook(
  'Klasoefening op het bord',
  undefined,
  'Handgeschreven door de docent, niet gedrukt in het werkboek.',
);

/** "Lijst speciale verba" — all 54 entries, in printed order. */
export const specialVerbList: SpecialVerbEntry[] = [
  { nr: 1, infinitive: 'bakken', participle: 'gebakken', auxiliary: 'hebben' },
  { nr: 2, infinitive: 'beginnen', participle: 'begonnen', auxiliary: 'zijn' },
  { nr: 3, infinitive: 'begrijpen', participle: 'begrepen', auxiliary: 'hebben' },
  { nr: 4, infinitive: 'bezoeken', participle: 'bezocht', auxiliary: 'hebben' },
  { nr: 5, infinitive: 'blijven', participle: 'gebleven', auxiliary: 'zijn' },
  { nr: 6, infinitive: 'breken', participle: 'gebroken', auxiliary: 'hebben' },
  { nr: 7, infinitive: 'brengen', participle: 'gebracht', auxiliary: 'hebben' },
  { nr: 8, infinitive: 'denken', participle: 'gedacht', auxiliary: 'hebben' },
  { nr: 9, infinitive: 'doen', participle: 'gedaan', auxiliary: 'hebben' },
  { nr: 10, infinitive: 'dragen', participle: 'gedragen', auxiliary: 'hebben' },
  { nr: 11, infinitive: 'drinken', participle: 'gedronken', auxiliary: 'hebben' },
  { nr: 12, infinitive: 'eten', participle: 'gegeten', auxiliary: 'hebben' },
  { nr: 13, infinitive: 'gaan', participle: 'gegaan', auxiliary: 'zijn' },
  { nr: 14, infinitive: 'geven', participle: 'gegeven', auxiliary: 'hebben' },
  { nr: 15, infinitive: 'hangen', participle: 'gehangen', auxiliary: 'hebben' },
  { nr: 16, infinitive: 'hebben', participle: 'gehad', auxiliary: 'hebben' },
  { nr: 17, infinitive: 'helpen', participle: 'geholpen', auxiliary: 'hebben' },
  { nr: 18, infinitive: 'kiezen', participle: 'gekozen', auxiliary: 'hebben' },
  { nr: 19, infinitive: 'kijken', participle: 'gekeken', auxiliary: 'hebben' },
  { nr: 20, infinitive: 'komen', participle: 'gekomen', auxiliary: 'zijn' },
  { nr: 21, infinitive: 'kopen', participle: 'gekocht', auxiliary: 'hebben' },
  { nr: 22, infinitive: 'krijgen', participle: 'gekregen', auxiliary: 'hebben' },
  { nr: 23, infinitive: 'lachen', participle: 'gelachen', auxiliary: 'hebben' },
  { nr: 24, infinitive: 'lezen', participle: 'gelezen', auxiliary: 'hebben' },
  { nr: 25, infinitive: 'liggen', participle: 'gelegen', auxiliary: 'hebben' },
  { nr: 26, infinitive: 'lopen', participle: 'gelopen', auxiliary: 'hebben/zijn' },
  { nr: 27, infinitive: 'nemen', participle: 'genomen', auxiliary: 'hebben' },
  { nr: 28, infinitive: 'opstaan', participle: 'opgestaan', auxiliary: 'zijn' },
  { nr: 29, infinitive: 'rijden', participle: 'gereden', auxiliary: 'hebben/zijn' },
  { nr: 30, infinitive: 'scheiden', participle: 'gescheiden', auxiliary: 'zijn' },
  { nr: 31, infinitive: 'schijnen', participle: 'geschenen', auxiliary: 'hebben' },
  { nr: 32, infinitive: 'schrijven', participle: 'geschreven', auxiliary: 'hebben' },
  { nr: 33, infinitive: 'slapen', participle: 'geslapen', auxiliary: 'hebben' },
  { nr: 34, infinitive: 'snijden', participle: 'gesneden', auxiliary: 'hebben' },
  { nr: 35, infinitive: 'spreken', participle: 'gesproken', auxiliary: 'hebben' },
  { nr: 36, infinitive: 'staan', participle: 'gestaan', auxiliary: 'hebben' },
  { nr: 37, infinitive: 'sterven', participle: 'gestorven', auxiliary: 'zijn' },
  { nr: 38, infinitive: 'strijken', participle: 'gestreken', auxiliary: 'hebben' },
  { nr: 39, infinitive: 'vallen', participle: 'gevallen', auxiliary: 'zijn' },
  { nr: 40, infinitive: 'vechten', participle: 'gevochten', auxiliary: 'hebben' },
  { nr: 41, infinitive: 'vergeten', participle: 'vergeten', auxiliary: 'zijn (soms hebben)' },
  { nr: 42, infinitive: 'verkopen', participle: 'verkocht', auxiliary: 'hebben' },
  { nr: 43, infinitive: 'verstaan', participle: 'verstaan', auxiliary: 'hebben' },
  { nr: 44, infinitive: 'vertrekken', participle: 'vertrokken', auxiliary: 'zijn' },
  { nr: 45, infinitive: 'vinden', participle: 'gevonden', auxiliary: 'hebben' },
  { nr: 46, infinitive: 'vliegen', participle: 'gevlogen', auxiliary: 'hebben/zijn' },
  { nr: 47, infinitive: 'wassen', participle: 'gewassen', auxiliary: 'hebben' },
  { nr: 48, infinitive: 'winnen', participle: 'gewonnen', auxiliary: 'hebben' },
  { nr: 49, infinitive: 'zien', participle: 'gezien', auxiliary: 'hebben' },
  { nr: 50, infinitive: 'zijn', participle: 'geweest', auxiliary: 'zijn' },
  { nr: 51, infinitive: 'zingen', participle: 'gezongen', auxiliary: 'hebben' },
  { nr: 52, infinitive: 'zitten', participle: 'gezeten', auxiliary: 'hebben' },
  { nr: 53, infinitive: 'zoeken', participle: 'gezocht', auxiliary: 'hebben' },
  { nr: 54, infinitive: 'zwemmen', participle: 'gezwommen', auxiliary: 'hebben/zijn' },
];

export const specialVerbByInfinitive = new Map(specialVerbList.map((entry) => [entry.infinitive, entry]));

export type PrintedPatternId = 'ij-e' | 'ie-o' | 'i-o' | 'e-o' | 'ge-infinitief' | 'ocht-acht';

export interface PrintedPattern {
  id: PrintedPatternId;
  /** Column heading exactly as printed. */
  heading: string;
  /** Verbs printed under the heading (duplicates removed, see reviewItems). */
  verbs: string[];
}

/** "4. Het participium van speciale verba" — "Dit kan je een beetje helpen:" */
export const printedPatterns: PrintedPattern[] = [
  {
    id: 'ij-e',
    heading: 'IJ → E',
    verbs: ['begrijpen', 'blijven', 'kijken', 'krijgen', 'rijden', 'schrijven', 'snijden', 'schijnen', 'strijken'],
  },
  { id: 'ie-o', heading: 'IE → O', verbs: ['kiezen', 'vliegen'] },
  { id: 'i-o', heading: 'I → O', verbs: ['beginnen', 'drinken', 'vinden', 'zingen'] },
  { id: 'e-o', heading: 'E → O', verbs: ['breken', 'helpen', 'spreken', 'sterven', 'nemen', 'vertrekken', 'zwemmen'] },
  {
    id: 'ge-infinitief',
    heading: 'ge + infinitief',
    verbs: [
      'bakken', 'dragen', 'gaan', 'geven', 'hangen', 'komen', 'lachen', 'lezen', 'lopen', 'scheiden', 'slapen',
      'staan', 'vallen', 'wassen', 'zien',
    ],
  },
  {
    id: 'ocht-acht',
    heading: 'laatste letters: -ocht / -acht',
    verbs: ['bezoeken', 'brengen', 'denken', 'kopen', 'verkopen', 'zoeken'],
  },
];

export const PATTERNS_INTRO = 'Veel verba hebben een speciaal participium. Dat moet je studeren.';

export interface PerfectumTableRow {
  nr: number;
  infinitive: string;
  auxiliary: 'hebben' | 'zijn';
  participle: string;
  presens: string;
  /** Printed perfectum line; ___ marks the two blanks the learner fills in. */
  perfectumFrame: string;
  /** The two blanks, in order: auxiliary form, participle. */
  blanks: [string, string];
  picture: string;
}

/**
 * Oefentabel p. 14–15, rows 9–24 (rows 1–8 and 25+ were not photographed).
 * The blank answers are derived from the printed infinitive, auxiliary and
 * participle columns, not from the handwriting on the page.
 */
export const perfectumTable: PerfectumTableRow[] = [
  { nr: 9, infinitive: 'doen', auxiliary: 'hebben', participle: 'gedaan', presens: 'Ik doe veel boodschappen.', perfectumFrame: 'Ik ___ veel boodschappen ___.', blanks: ['heb', 'gedaan'], picture: '📋' },
  { nr: 10, infinitive: 'dragen', auxiliary: 'hebben', participle: 'gedragen', presens: 'De man draagt een mondmasker.', perfectumFrame: 'De man ___ een mondmasker ___.', blanks: ['heeft', 'gedragen'], picture: '😷' },
  { nr: 11, infinitive: 'drinken', auxiliary: 'hebben', participle: 'gedronken', presens: 'De vrouw drinkt een flesje cola.', perfectumFrame: 'De vrouw ___ een flesje cola ___.', blanks: ['heeft', 'gedronken'], picture: '🥤' },
  { nr: 12, infinitive: 'eten', auxiliary: 'hebben', participle: 'gegeten', presens: 'Zij eet een hamburger.', perfectumFrame: 'Zij ___ een hamburger ___.', blanks: ['heeft', 'gegeten'], picture: '🍔' },
  { nr: 13, infinitive: 'gaan', auxiliary: 'zijn', participle: 'gegaan', presens: 'De kinderen gaan naar school.', perfectumFrame: 'De kinderen ___ naar school ___.', blanks: ['zijn', 'gegaan'], picture: '🎒' },
  { nr: 14, infinitive: 'geven', auxiliary: 'hebben', participle: 'gegeven', presens: 'Ik geef een cadeautje aan mijn broer.', perfectumFrame: 'Ik ___ een cadeautje aan mijn broer ___.', blanks: ['heb', 'gegeven'], picture: '🎁' },
  { nr: 15, infinitive: 'hangen', auxiliary: 'hebben', participle: 'gehangen', presens: 'Sofie hangt het schilderij aan de muur.', perfectumFrame: 'Sofie ___ het schilderij aan de muur ___.', blanks: ['heeft', 'gehangen'], picture: '🖼️' },
  { nr: 16, infinitive: 'hebben', auxiliary: 'hebben', participle: 'gehad', presens: 'Hij heeft een hond.', perfectumFrame: 'Hij ___ een hond ___.', blanks: ['heeft', 'gehad'], picture: '🐕' },
  { nr: 17, infinitive: 'helpen', auxiliary: 'hebben', participle: 'geholpen', presens: 'Het meisje helpt de oude vrouw.', perfectumFrame: 'Het meisje ___ de oude vrouw ___.', blanks: ['heeft', 'geholpen'], picture: '🤝' },
  { nr: 18, infinitive: 'kiezen', auxiliary: 'hebben', participle: 'gekozen', presens: 'Ik kies de rode appel.', perfectumFrame: 'Ik ___ de rode appel ___.', blanks: ['heb', 'gekozen'], picture: '🍎' },
  { nr: 19, infinitive: 'kijken', auxiliary: 'hebben', participle: 'gekeken', presens: 'Ze kijken naar de tv.', perfectumFrame: 'Ze ___ gisteren naar de tv ___.', blanks: ['hebben', 'gekeken'], picture: '📺' },
  { nr: 20, infinitive: 'komen', auxiliary: 'zijn', participle: 'gekomen', presens: 'De man komt om 18.00 u thuis.', perfectumFrame: 'De man ___ om 18.00 u thuis ___.', blanks: ['is', 'gekomen'], picture: '🏠' },
  { nr: 21, infinitive: 'kopen', auxiliary: 'hebben', participle: 'gekocht', presens: 'Hij koopt een nieuwe auto.', perfectumFrame: 'Hij ___ een nieuwe auto ___.', blanks: ['heeft', 'gekocht'], picture: '🛒' },
  { nr: 22, infinitive: 'krijgen', auxiliary: 'hebben', participle: 'gekregen', presens: 'Mijn broer krijgt een cadeautje.', perfectumFrame: 'Mijn broer ___ een cadeautje ___.', blanks: ['heeft', 'gekregen'], picture: '🎁' },
  { nr: 23, infinitive: 'lachen', auxiliary: 'hebben', participle: 'gelachen', presens: 'De kinderen lachen de hele avond.', perfectumFrame: 'De kinderen ___ de hele avond ___.', blanks: ['hebben', 'gelachen'], picture: '😂' },
  { nr: 24, infinitive: 'lezen', auxiliary: 'hebben', participle: 'gelezen', presens: 'Mijn dochter leest een dik boek.', perfectumFrame: 'Mijn dochter ___ een dik boek ___.', blanks: ['heeft', 'gelezen'], picture: '📖' },
];

/** The whiteboard drill: put each verb in the perfectum for the given person. */
export const whiteboardDrill: Array<{ nr: number; infinitive: string; pronoun: string }> = [
  { nr: 1, infinitive: 'wandelen', pronoun: 'zij pl.' },
  { nr: 2, infinitive: 'gaan', pronoun: 'ik' },
  { nr: 3, infinitive: 'durven', pronoun: 'u' },
  { nr: 4, infinitive: 'eten', pronoun: 'jij' },
  { nr: 5, infinitive: 'blaffen', pronoun: 'hij' },
  { nr: 6, infinitive: 'drinken', pronoun: 'wij' },
  { nr: 7, infinitive: 'herhalen', pronoun: 'jullie' },
  { nr: 8, infinitive: 'dragen', pronoun: 'zij pl.' },
  { nr: 9, infinitive: 'betalen', pronoun: 'ik' },
  { nr: 10, infinitive: 'doen', pronoun: 'jij' },
  { nr: 11, infinitive: 'werken', pronoun: 'u' },
  { nr: 12, infinitive: 'denken', pronoun: 'hij' },
  { nr: 13, infinitive: 'opruimen', pronoun: 'wij' },
  { nr: 14, infinitive: 'brengen', pronoun: 'jullie' },
  { nr: 15, infinitive: 'opstappen', pronoun: 'zij pl.' },
  { nr: 16, infinitive: 'breken', pronoun: 'ik' },
  { nr: 17, infinitive: 'wonen', pronoun: 'jij' },
  { nr: 18, infinitive: 'blijven', pronoun: 'u' },
  { nr: 19, infinitive: 'gebruiken', pronoun: 'hij' },
  { nr: 20, infinitive: 'bezoeken', pronoun: 'wij' },
  { nr: 21, infinitive: 'kennen', pronoun: 'jullie' },
  { nr: 22, infinitive: 'begrijpen', pronoun: 'zij pl.' },
  { nr: 23, infinitive: 'praten', pronoun: 'ik' },
  { nr: 24, infinitive: 'beginnen', pronoun: 'jij' },
  { nr: 25, infinitive: 'koken', pronoun: 'hij' },
  { nr: 26, infinitive: 'bakken', pronoun: 'u' },
];

/* -------------------------------------------------------------- review log */

export const workbookReviewItems: ReviewItem[] = [
  {
    id: 'rv-table-19',
    moduleId: 'perfectum',
    source: SOURCE_PERFECTUM_TABLE,
    kind: 'handwriting',
    observed:
      'Nr. 19 kijken: “Ze ___ gisteren naar de tv ___.” The handwritten answer first says “heeft”, crossed out and corrected to “hebben”.',
    resolution:
      'The presens line is “Ze kijken” (plural), so the auxiliary is “hebben”. The correction is right; the app accepts only “hebben”.',
  },
  {
    id: 'rv-table-19-gisteren',
    moduleId: 'perfectum',
    source: SOURCE_PERFECTUM_TABLE,
    kind: 'printed-inconsistency',
    observed: 'Nr. 19 adds “gisteren” in the perfectum line, which is not in the presens line.',
    resolution: 'Kept as printed. It does not change the answer.',
  },
  {
    id: 'rv-table-22',
    moduleId: 'perfectum',
    source: SOURCE_PERFECTUM_TABLE,
    kind: 'handwriting',
    observed: 'Nr. 22 krijgen: the handwritten participle is hard to read and looks like “gekraegen”.',
    resolution: 'The printed column says “gekregen” (ij → e pattern). The app uses the printed form.',
  },
  {
    id: 'rv-table-handwriting',
    moduleId: 'perfectum',
    source: SOURCE_PERFECTUM_TABLE,
    kind: 'handwriting',
    observed:
      'Rows 9–18, 20–21 and 23–24 have handwritten answers (heb/heeft/zijn/is/hebben + participle). Some spellings are hard to read (“gedronken”, “gegeten”).',
    resolution:
      'Every blank was re-derived from the printed infinitive, auxiliary and participle columns. All handwritten auxiliaries match those columns.',
  },
  {
    id: 'rv-table-right-column',
    moduleId: 'perfectum',
    source: SOURCE_PERFECTUM_TABLE,
    kind: 'unclear',
    observed: 'Each row ends with an empty line next to the picture. The instruction for that column is not on the photographed pages.',
    resolution: 'Not turned into an exercise. Needs the instruction from p. 13 to decide.',
  },
  {
    id: 'rv-table-missing-rows',
    moduleId: 'perfectum',
    source: SOURCE_PERFECTUM_TABLE,
    kind: 'missing-source',
    observed: 'Only rows 9–24 (p. 14–15) were photographed. Rows 1–8 and 25–54 are missing.',
    resolution: 'Rows 1–8 and 25–54 use app-written sentences, marked “generated”, until those pages are available.',
  },
  {
    id: 'rv-patterns-duplicate',
    moduleId: 'perfectum',
    source: SOURCE_PATTERNS,
    kind: 'printed-inconsistency',
    observed: 'The IJ → E column prints “schrijven → geschreven” twice.',
    resolution: 'Counted once.',
  },
  {
    id: 'rv-patterns-missing',
    moduleId: 'perfectum',
    source: SOURCE_PATTERNS,
    kind: 'printed-inconsistency',
    observed:
      'The pattern table leaves out some verbs from the list: winnen (fits I → O), vechten (fits E → O), and doen, eten, hebben, liggen, opstaan, vergeten, verstaan, zijn, zitten (no pattern).',
    resolution:
      'Pattern exercises marked “workbook” use only the printed verbs. winnen and vechten appear in pattern exercises marked “generated”.',
  },
  {
    id: 'rv-list-both',
    moduleId: 'perfectum',
    source: SOURCE_SPECIAL_VERBS,
    kind: 'unclear',
    observed:
      'lopen, rijden, vliegen and zwemmen are printed “(hebben/zijn)”; vergeten is printed “(zijn) (soms hebben)”. The list does not say when to use which.',
    resolution:
      'The app explains the usual rule (zijn with a destination or change, hebben for the activity) as generated text, and accepts both auxiliaries where both are possible.',
  },
  {
    id: 'rv-board-26',
    moduleId: 'perfectum',
    source: SOURCE_WHITEBOARD,
    kind: 'handwriting',
    observed: 'Whiteboard nr. 26 reads “bakker (u)”.',
    resolution: '“bakker” is a noun; read as the verb “bakken” → “u hebt/heeft gebakken”.',
  },
  {
    id: 'rv-board-15',
    moduleId: 'perfectum',
    source: SOURCE_WHITEBOARD,
    kind: 'handwriting',
    observed: 'Whiteboard nr. 15 is faint: read as “opstappen (zij pl.)”.',
    resolution: 'Used as opstappen → zij zijn opgestapt. Check against the original board if possible.',
  },
];
