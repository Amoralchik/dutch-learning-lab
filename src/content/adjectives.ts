/** Adjective data, including the inflected, comparative and superlative forms. */

export interface AdjectiveEntry {
  /** Matches the vocabulary id so the dictionary and the game share records. */
  id: string;
  base: string;
  english: string;
  inflected: string;
  comparative: string;
  superlative: string;
  irregular?: boolean;
  comparativeExample: { nl: string; en: string };
  superlativeExample: { nl: string; en: string };
  note?: string;
}

export const adjectives: AdjectiveEntry[] = [
  {
    id: 'groot',
    base: 'groot',
    english: 'big',
    inflected: 'grote',
    comparative: 'groter',
    superlative: 'het grootst',
    comparativeExample: {
      nl: 'Dit huis is groter dan dat huis.',
      en: 'This house is bigger than that house.',
    },
    superlativeExample: {
      nl: 'Dat is het grootste huis van de straat.',
      en: 'That is the biggest house in the street.',
    },
    note: 'groot loses one o in the inflected and comparative forms: grote, groter.',
  },
  {
    id: 'klein',
    base: 'klein',
    english: 'small',
    inflected: 'kleine',
    comparative: 'kleiner',
    superlative: 'het kleinst',
    comparativeExample: {
      nl: 'Mijn kamer is kleiner dan jouw kamer.',
      en: 'My room is smaller than your room.',
    },
    superlativeExample: {
      nl: 'Deze beker is het kleinst.',
      en: 'This cup is the smallest.',
    },
  },
  {
    id: 'mooi',
    base: 'mooi',
    english: 'beautiful',
    inflected: 'mooie',
    comparative: 'mooier',
    superlative: 'het mooist',
    comparativeExample: {
      nl: 'Deze fiets is mooier dan die fiets.',
      en: 'This bike is more beautiful than that bike.',
    },
    superlativeExample: {
      nl: 'Dit is het mooiste uitzicht van Nederland.',
      en: 'This is the most beautiful view in the Netherlands.',
    },
  },
  {
    id: 'lelijk',
    base: 'lelijk',
    english: 'ugly',
    inflected: 'lelijke',
    comparative: 'lelijker',
    superlative: 'het lelijkst',
    comparativeExample: {
      nl: 'Dat gebouw is lelijker dan het oude station.',
      en: 'That building is uglier than the old station.',
    },
    superlativeExample: {
      nl: 'Dit is het lelijkste schilderij in het museum.',
      en: 'This is the ugliest painting in the museum.',
    },
  },
  {
    id: 'duur',
    base: 'duur',
    english: 'expensive',
    inflected: 'dure',
    comparative: 'duurder',
    superlative: 'het duurst',
    comparativeExample: {
      nl: 'De trein is duurder dan de bus.',
      en: 'The train is more expensive than the bus.',
    },
    superlativeExample: {
      nl: 'Amsterdam is de duurste stad van het land.',
      en: 'Amsterdam is the most expensive city in the country.',
    },
    note: 'duur drops one u before -e: dure kaas.',
  },
  {
    id: 'goedkoop',
    base: 'goedkoop',
    english: 'cheap',
    inflected: 'goedkope',
    comparative: 'goedkoper',
    superlative: 'het goedkoopst',
    comparativeExample: {
      nl: 'De markt is goedkoper dan de supermarkt.',
      en: 'The market is cheaper than the supermarket.',
    },
    superlativeExample: {
      nl: 'Dit is de goedkoopste optie.',
      en: 'This is the cheapest option.',
    },
  },
  {
    id: 'snel',
    base: 'snel',
    english: 'fast',
    inflected: 'snelle',
    comparative: 'sneller',
    superlative: 'het snelst',
    comparativeExample: {
      nl: 'De trein is sneller dan de bus.',
      en: 'The train is faster than the bus.',
    },
    superlativeExample: {
      nl: 'De fiets is het snelst in de stad.',
      en: 'The bike is the fastest in the city.',
    },
    note: 'Double the consonant before -er and -e: snel → sneller, snelle.',
  },
  {
    id: 'langzaam',
    base: 'langzaam',
    english: 'slow',
    inflected: 'langzame',
    comparative: 'langzamer',
    superlative: 'het langzaamst',
    comparativeExample: {
      nl: 'De bus is langzamer dan de trein.',
      en: 'The bus is slower than the train.',
    },
    superlativeExample: {
      nl: 'Deze route is het langzaamst.',
      en: 'This route is the slowest.',
    },
  },
  {
    id: 'warm',
    base: 'warm',
    english: 'warm',
    inflected: 'warme',
    comparative: 'warmer',
    superlative: 'het warmst',
    comparativeExample: {
      nl: 'Vandaag is het warmer dan gisteren.',
      en: 'Today it is warmer than yesterday.',
    },
    superlativeExample: {
      nl: 'Juli is de warmste maand.',
      en: 'July is the warmest month.',
    },
  },
  {
    id: 'koud',
    base: 'koud',
    english: 'cold',
    inflected: 'koude',
    comparative: 'kouder',
    superlative: 'het koudst',
    comparativeExample: {
      nl: 'De winter is kouder dan de herfst.',
      en: 'The winter is colder than the autumn.',
    },
    superlativeExample: {
      nl: 'Dit is de koudste nacht van het jaar.',
      en: 'This is the coldest night of the year.',
    },
    note: 'The d becomes a d in the spelling but sounds like "kout": koude, kouder.',
  },
  {
    id: 'oud',
    base: 'oud',
    english: 'old',
    inflected: 'oude',
    comparative: 'ouder',
    superlative: 'het oudst',
    comparativeExample: {
      nl: 'Mijn broer is ouder dan ik.',
      en: 'My brother is older than me.',
    },
    superlativeExample: {
      nl: 'Deze kerk is het oudste gebouw van het dorp.',
      en: 'This church is the oldest building in the village.',
    },
  },
  {
    id: 'jong',
    base: 'jong',
    english: 'young',
    inflected: 'jonge',
    comparative: 'jonger',
    superlative: 'het jongst',
    comparativeExample: {
      nl: 'Mijn zus is jonger dan mijn broer.',
      en: 'My sister is younger than my brother.',
    },
    superlativeExample: {
      nl: 'Zij is de jongste van de familie.',
      en: 'She is the youngest of the family.',
    },
  },
  {
    id: 'nieuw',
    base: 'nieuw',
    english: 'new',
    inflected: 'nieuwe',
    comparative: 'nieuwer',
    superlative: 'het nieuwst',
    comparativeExample: {
      nl: 'Mijn telefoon is nieuwer dan die van jou.',
      en: 'My phone is newer than yours.',
    },
    superlativeExample: {
      nl: 'Dit is de nieuwste fiets in de winkel.',
      en: 'This is the newest bike in the shop.',
    },
  },
  {
    id: 'schoon',
    base: 'schoon',
    english: 'clean',
    inflected: 'schone',
    comparative: 'schoner',
    superlative: 'het schoonst',
    comparativeExample: {
      nl: 'De keuken is schoner dan de badkamer.',
      en: 'The kitchen is cleaner than the bathroom.',
    },
    superlativeExample: {
      nl: 'Deze tafel is het schoonst.',
      en: 'This table is the cleanest.',
    },
  },
  {
    id: 'vies',
    base: 'vies',
    english: 'dirty',
    inflected: 'vieze',
    comparative: 'viezer',
    superlative: 'het viest',
    comparativeExample: {
      nl: 'Mijn schoenen zijn viezer dan die van jou.',
      en: 'My shoes are dirtier than yours.',
    },
    superlativeExample: {
      nl: 'Deze handdoek is het viest.',
      en: 'This towel is the dirtiest.',
    },
    note: 'The comparative keeps one s: viezer. The superlative is irregular-looking: het viest.',
  },
  {
    id: 'moeilijk',
    base: 'moeilijk',
    english: 'difficult',
    inflected: 'moeilijke',
    comparative: 'moeilijker',
    superlative: 'het moeilijkst',
    comparativeExample: {
      nl: 'Deze oefening is moeilijker dan de vorige.',
      en: 'This exercise is more difficult than the previous one.',
    },
    superlativeExample: {
      nl: 'Dat is de moeilijkste vraag van de toets.',
      en: 'That is the most difficult question of the test.',
    },
  },
  {
    id: 'makkelijk',
    base: 'makkelijk',
    english: 'easy',
    inflected: 'makkelijke',
    comparative: 'makkelijker',
    superlative: 'het makkelijkst',
    comparativeExample: {
      nl: 'Deze tekst is makkelijker dan die tekst.',
      en: 'This text is easier than that text.',
    },
    superlativeExample: {
      nl: 'Dit is de makkelijkste opdracht.',
      en: 'This is the easiest assignment.',
    },
  },
  {
    id: 'belangrijk',
    base: 'belangrijk',
    english: 'important',
    inflected: 'belangrijke',
    comparative: 'belangrijker',
    superlative: 'het belangrijkst',
    comparativeExample: {
      nl: 'Gezondheid is belangrijker dan geld.',
      en: 'Health is more important than money.',
    },
    superlativeExample: {
      nl: 'Dit is het belangrijkste nieuws van vandaag.',
      en: 'This is the most important news of today.',
    },
  },
  {
    id: 'leuk',
    base: 'leuk',
    english: 'fun, nice',
    inflected: 'leuke',
    comparative: 'leuker',
    superlative: 'het leukst',
    comparativeExample: {
      nl: 'Deze film is leuker dan die film.',
      en: 'This film is more fun than that film.',
    },
    superlativeExample: {
      nl: 'Dit is het leukste feest van het jaar.',
      en: 'This is the most fun party of the year.',
    },
  },
  {
    id: 'saai',
    base: 'saai',
    english: 'boring',
    inflected: 'saaie',
    comparative: 'saaier',
    superlative: 'het saaist',
    comparativeExample: {
      nl: 'De les is saaier dan gisteren.',
      en: 'The lesson is more boring than yesterday.',
    },
    superlativeExample: {
      nl: 'Dat is de saaiste film die ik ken.',
      en: 'That is the most boring film I know.',
    },
  },
  {
    id: 'interessant',
    base: 'interessant',
    english: 'interesting',
    inflected: 'interessante',
    comparative: 'interessanter',
    superlative: 'het interessantst',
    comparativeExample: {
      nl: 'Dit boek is interessanter dan dat boek.',
      en: 'This book is more interesting than that book.',
    },
    superlativeExample: {
      nl: 'Dit is het interessantste deel van de cursus.',
      en: 'This is the most interesting part of the course.',
    },
  },
  {
    id: 'druk',
    base: 'druk',
    english: 'busy',
    inflected: 'drukke',
    comparative: 'drukker',
    superlative: 'het drukst',
    comparativeExample: {
      nl: 'De markt is drukker dan de winkelstraat.',
      en: 'The market is busier than the shopping street.',
    },
    superlativeExample: {
      nl: 'Zaterdag is de drukste dag van de week.',
      en: 'Saturday is the busiest day of the week.',
    },
    note: 'Double the k before -e and -er: drukke, drukker.',
  },
  {
    id: 'stil',
    base: 'stil',
    english: 'quiet',
    inflected: 'stille',
    comparative: 'stiller',
    superlative: 'het stilste',
    comparativeExample: {
      nl: 'De bibliotheek is stiller dan het café.',
      en: 'The library is quieter than the café.',
    },
    superlativeExample: {
      nl: 'Deze kamer is het stilste van het huis.',
      en: 'This room is the quietest in the house.',
    },
  },
  {
    id: 'goed',
    base: 'goed',
    english: 'good',
    inflected: 'goede',
    comparative: 'beter',
    superlative: 'het best',
    irregular: true,
    comparativeExample: {
      nl: 'Dit brood is beter dan dat brood.',
      en: 'This bread is better than that bread.',
    },
    superlativeExample: {
      nl: 'Zij is de beste leerling van de klas.',
      en: 'She is the best pupil in the class.',
    },
    note: 'Irregular: goed → beter → het best.',
  },
  {
    id: 'veel',
    base: 'veel',
    english: 'much, many',
    inflected: 'vele',
    comparative: 'meer',
    superlative: 'het meest',
    irregular: true,
    comparativeExample: {
      nl: 'Ik drink meer koffie dan thee.',
      en: 'I drink more coffee than tea.',
    },
    superlativeExample: {
      nl: 'Zij leest het meest van allemaal.',
      en: 'She reads the most of all.',
    },
    note: 'Irregular and usually adverbial: veel → meer → het meest.',
  },
  {
    id: 'graag',
    base: 'graag',
    english: 'gladly',
    inflected: 'graag',
    comparative: 'liever',
    superlative: 'het liefst',
    irregular: true,
    comparativeExample: {
      nl: 'Ik drink liever thee dan koffie.',
      en: 'I would rather drink tea than coffee.',
    },
    superlativeExample: {
      nl: 'Ik eet het liefst pasta.',
      en: 'I like pasta best.',
    },
    note: 'Adverb of preference: graag → liever → het liefst.',
  },
  {
    id: 'weinig',
    base: 'weinig',
    english: 'little, few',
    inflected: 'weinige',
    comparative: 'minder',
    superlative: 'het minst',
    irregular: true,
    comparativeExample: {
      nl: 'Deze winkel is minder duur dan de andere.',
      en: 'This shop is less expensive than the other one.',
    },
    superlativeExample: {
      nl: 'Dit is het minst interessante boek.',
      en: 'This is the least interesting book.',
    },
    note: 'Irregular: weinig → minder → het minst.',
  },
];

export const adjectiveById = new Map(adjectives.map((entry) => [entry.id, entry]));
