import type { CategoryId, CEFRLevel } from './types';

export interface CategoryMeta {
  id: CategoryId;
  label: string;
  dutch: string;
  description: string;
  glyph: string;
  palette: number;
}

export const categories: CategoryMeta[] = [
  {
    id: 'family',
    label: 'Family & relationships',
    dutch: 'Familie',
    description: 'Relatives, partners and the people you live with.',
    glyph: '👪',
    palette: 0,
  },
  {
    id: 'food',
    label: 'Food & drinks',
    dutch: 'Eten en drinken',
    description: 'Everything on a Dutch table, from brood to koffie.',
    glyph: '🍽️',
    palette: 1,
  },
  {
    id: 'clothing',
    label: 'Clothing',
    dutch: 'Kleding',
    description: 'Clothes, shoes and accessories.',
    glyph: '👕',
    palette: 2,
  },
  {
    id: 'house',
    label: 'House & furniture',
    dutch: 'Huis en meubels',
    description: 'Rooms, furniture and the objects in your home.',
    glyph: '🏠',
    palette: 3,
  },
  {
    id: 'travel',
    label: 'Travel & transport',
    dutch: 'Reizen en vervoer',
    description: 'Trains, bikes, tickets and everything that moves.',
    glyph: '🚆',
    palette: 4,
  },
  {
    id: 'places',
    label: 'Cities & places',
    dutch: 'Steden en plekken',
    description: 'Places in a town and out in the world.',
    glyph: '🏙️',
    palette: 5,
  },
  {
    id: 'daily',
    label: 'Daily activities',
    dutch: 'Dagelijkse bezigheden',
    description: 'Your routine: getting up, cooking, tidying up.',
    glyph: '🕰️',
    palette: 6,
  },
  {
    id: 'work',
    label: 'Work & education',
    dutch: 'Werk en onderwijs',
    description: 'Jobs, meetings, school and studying.',
    glyph: '💼',
    palette: 7,
  },
  {
    id: 'nature',
    label: 'Weather & nature',
    dutch: 'Weer en natuur',
    description: 'Dutch weather, landscapes and seasons.',
    glyph: '🌦️',
    palette: 0,
  },
  {
    id: 'time',
    label: 'Time & dates',
    dutch: 'Tijd en datums',
    description: 'Days, moments and words that put events in order.',
    glyph: '📅',
    palette: 1,
  },
  {
    id: 'body',
    label: 'Body & health',
    dutch: 'Lichaam en gezondheid',
    description: 'The body and talking about feeling unwell.',
    glyph: '🫀',
    palette: 2,
  },
  {
    id: 'feelings',
    label: 'Feelings & emotions',
    dutch: 'Gevoelens',
    description: 'Say how you feel, not just "goed".',
    glyph: '💬',
    palette: 3,
  },
  {
    id: 'adjectives',
    label: 'Adjectives',
    dutch: 'Bijvoeglijke naamwoorden',
    description: 'Describe people and things, plus their comparative forms.',
    glyph: '🎨',
    palette: 4,
  },
  {
    id: 'verbs',
    label: 'Verbs',
    dutch: 'Werkwoorden',
    description: 'The engine of every Dutch sentence.',
    glyph: '⚡',
    palette: 5,
  },
  {
    id: 'prepositions',
    label: 'Prepositions',
    dutch: 'Voorzetsels',
    description: 'in, op, aan, bij — the small words that place everything.',
    glyph: '🧭',
    palette: 6,
  },
];

/** Kept out of `categories`: it is only shown once the learner has added words. */
export const customCategory: CategoryMeta = {
  id: 'custom',
  label: 'My words',
  dutch: 'Mijn woorden',
  description: 'Words you added yourself.',
  glyph: '✏️',
  palette: 7,
};

export const categoryById = new Map<CategoryId, CategoryMeta>(
  [...categories, customCategory].map((category) => [category.id, category]),
);

export const categoryLabel = (id: CategoryId): string =>
  categoryById.get(id)?.label ?? id;

export const levels: CEFRLevel[] = ['A1', 'A2', 'B1'];
