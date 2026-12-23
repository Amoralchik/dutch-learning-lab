/** Short texts and dialogues with comprehension questions and word-by-word help. */
import type { CEFRLevel } from './types';

export interface ReadingLine {
  speaker?: string;
  nl: string;
  en: string;
}

export interface ReadingQuestion {
  /** Asked in Dutch, answered from the text. */
  question: string;
  options: string[];
  answer: string;
  explanation: string;
  vocabIds: string[];
}

export interface ReadingText {
  id: string;
  title: string;
  english: string;
  kind: 'text' | 'dialogue';
  level: CEFRLevel;
  glyph: string;
  lines: ReadingLine[];
  /** Words whose meaning here is not in the shared list below or the vocabulary. */
  glossary: Record<string, string>;
  questions: ReadingQuestion[];
}

/** Small and frequent words shared by all texts. Keys are lower case. */
export const commonGlossary: Record<string, string> = {
  ik: 'I', je: 'you / your', jij: 'you', u: 'you (formal)', hij: 'he', ze: 'she / they', zij: 'she / they', we: 'we', wij: 'we',
  jullie: 'you (plural)', het: 'the / it', de: 'the', een: 'a / an', me: 'me', mij: 'me', hem: 'him / it', haar: 'her', ons: 'us / our', hen: 'them',
  mijn: 'my', jouw: 'your', uw: 'your (formal)', zijn: 'to be / his', hun: 'their', onze: 'our',
  is: 'is', ben: 'am', bent: 'are', was: 'was', waren: 'were', heb: 'have', hebt: 'have', heeft: 'has', hebben: 'have',
  gaat: 'goes', ga: 'go', kan: 'can', kunt: 'can', kun: 'can', moet: 'must', wil: 'want', wilt: 'want', mag: 'may', wordt: 'becomes', komt: 'comes',
  en: 'and', of: 'or', maar: 'but', want: 'because', omdat: 'because', dus: 'so', dat: 'that', dan: 'then / than', als: 'if / when', ook: 'also',
  niet: 'not', geen: 'no, not any', nog: 'still, yet', al: 'already', wel: 'indeed, rather', erg: 'very', heel: 'very', te: 'too / to', om: 'at (time) / in order to',
  in: 'in', op: 'on', aan: 'on, to', bij: 'at, near', met: 'with', voor: 'for / in front of', na: 'after', naar: 'to', van: 'of, from', uit: 'out of, from', over: 'about / over',
  door: 'through, by', tot: 'until', onder: 'under', naast: 'next to', tegen: 'against', er: 'there', hier: 'here', daar: 'there', waar: 'where',
  wat: 'what', wie: 'who', wanneer: 'when', hoe: 'how', hoeveel: 'how much', waarom: 'why', welke: 'which',
  dit: 'this', deze: 'this / these', die: 'that / those', alle: 'all', elke: 'every', andere: 'other', veel: 'much, many', meer: 'more', weinig: 'little, few',
  ja: 'yes', nee: 'no', goed: 'good, well', graag: 'gladly, please', even: 'for a moment', nu: 'now', soms: 'sometimes', vaak: 'often', altijd: 'always',
  twee: 'two', drie: 'three', vier: 'four', vijf: 'five', zes: 'six', zeven: 'seven', acht: 'eight', negen: 'nine', tien: 'ten', twintig: 'twenty',
  maandag: 'Monday', dinsdag: 'Tuesday', woensdag: 'Wednesday', donderdag: 'Thursday', vrijdag: 'Friday', zaterdag: 'Saturday', zondag: 'Sunday',
  uur: 'o’clock, hour', half: 'half', kwart: 'quarter', per: 'per', euro: 'euro', mevrouw: 'madam, Mrs', meneer: 'sir, Mr', hoi: 'hi', dag: 'day / bye', dank: 'thanks',
};

export const readingTexts: ReadingText[] = [
  {
    id: 'ochtend-sara', title: 'De ochtend van Sara', english: 'Sara’s morning', kind: 'text', level: 'A1', glyph: '🌅',
    lines: [
      { nl: 'Sara woont in een klein appartement in Utrecht.', en: 'Sara lives in a small flat in Utrecht.' },
      { nl: 'Elke ochtend staat ze om zeven uur op.', en: 'Every morning she gets up at seven.' },
      { nl: 'Eerst doucht ze en dan drinkt ze een kop koffie.', en: 'First she takes a shower and then she drinks a cup of coffee.' },
      { nl: 'Ze eet twee boterhammen met kaas.', en: 'She eats two cheese sandwiches.' },
      { nl: 'Om acht uur gaat ze met de fiets naar haar werk.', en: 'At eight she goes to work by bike.' },
      { nl: 'Als het regent, neemt ze de bus.', en: 'When it rains, she takes the bus.' },
      { nl: 'Vandaag schijnt de zon, dus Sara is blij.', en: 'Today the sun is shining, so Sara is happy.' },
    ],
    glossary: { appartement: 'flat, apartment', staat: 'stands (staat … op: gets up)', eerst: 'first', kop: 'cup', regent: 'is raining', schijnt: 'shines' },
    questions: [
      { question: 'Hoe laat staat Sara op?', options: ['Om zes uur', 'Om zeven uur', 'Om acht uur'], answer: 'Om zeven uur', explanation: '“Elke ochtend staat ze om zeven uur op.” At eight she leaves for work.', vocabIds: ['opstaan'] },
      { question: 'Wat eet Sara?', options: ['Boterhammen met kaas', 'Een appel', 'Een ei'], answer: 'Boterhammen met kaas', explanation: '“Ze eet twee boterhammen met kaas.”', vocabIds: ['boterham', 'kaas'] },
      { question: 'Hoe gaat Sara vandaag naar haar werk?', options: ['Met de bus', 'Met de fiets', 'Met de trein'], answer: 'Met de fiets', explanation: 'She takes the bus only when it rains, and today the sun is shining.', vocabIds: ['fiets'] },
    ],
  },
  {
    id: 'op-de-markt', title: 'Op de markt', english: 'At the market', kind: 'dialogue', level: 'A1', glyph: '🧺',
    lines: [
      { speaker: 'Verkoper', nl: 'Goedemorgen mevrouw, wat mag het zijn?', en: 'Good morning madam, what would you like?' },
      { speaker: 'Lina', nl: 'Goedemorgen. Ik wil graag een kilo appels.', en: 'Good morning. I would like a kilo of apples.' },
      { speaker: 'Verkoper', nl: 'Rode of groene appels?', en: 'Red or green apples?' },
      { speaker: 'Lina', nl: 'Rode, alstublieft. Hoeveel kosten de tomaten?', en: 'Red, please. How much are the tomatoes?' },
      { speaker: 'Verkoper', nl: 'Twee euro per kilo. Ze zijn heel vers.', en: 'Two euros a kilo. They are very fresh.' },
      { speaker: 'Lina', nl: 'Dan neem ik ook een halve kilo tomaten.', en: 'Then I will take half a kilo of tomatoes too.' },
      { speaker: 'Verkoper', nl: 'Anders nog iets?', en: 'Anything else?' },
      { speaker: 'Lina', nl: 'Nee, dank u. Kan ik pinnen?', en: 'No, thank you. Can I pay by card?' },
      { speaker: 'Verkoper', nl: 'Natuurlijk. Dat is vier euro.', en: 'Of course. That is four euros.' },
    ],
    glossary: { goedemorgen: 'good morning', kilo: 'kilo', rode: 'red', groene: 'green', kosten: 'cost', tomaten: 'tomatoes', vers: 'fresh', halve: 'half', anders: 'else, otherwise', iets: 'something', pinnen: 'to pay by card', natuurlijk: 'of course' },
    questions: [
      { question: 'Welke appels koopt Lina?', options: ['Groene appels', 'Rode appels', 'Geen appels'], answer: 'Rode appels', explanation: 'The seller asks “Rode of groene?” and she answers “Rode, alstublieft”.', vocabIds: ['appel'] },
      { question: 'Hoeveel tomaten neemt Lina?', options: ['Een halve kilo', 'Een kilo', 'Twee kilo'], answer: 'Een halve kilo', explanation: 'Two euros is the price per kilo; she takes “een halve kilo”.', vocabIds: ['kopen'] },
      { question: 'Hoe betaalt Lina?', options: ['Met pin', 'Met contant geld', 'Zij betaalt niet'], answer: 'Met pin', explanation: '“Kan ik pinnen?” asks if she can pay by card.', vocabIds: ['betalen'] },
    ],
  },
  {
    id: 'familie-tom', title: 'De familie van Tom', english: 'Tom’s family', kind: 'text', level: 'A1', glyph: '👨‍👩‍👧‍👦',
    lines: [
      { nl: 'Tom heeft een grote familie.', en: 'Tom has a big family.' },
      { nl: 'Hij heeft twee broers en een zus.', en: 'He has two brothers and a sister.' },
      { nl: 'Zijn zus heet Eva en zij is de oudste.', en: 'His sister is called Eva and she is the eldest.' },
      { nl: 'Eva is getrouwd en heeft een dochter van drie jaar.', en: 'Eva is married and has a three-year-old daughter.' },
      { nl: 'De ouders van Tom wonen in een dorp, dicht bij de zee.', en: 'Tom’s parents live in a village, close to the sea.' },
      { nl: 'Op zondag gaat de hele familie naar hun huis.', en: 'On Sunday the whole family goes to their house.' },
      { nl: 'Zijn vader kookt en de kinderen spelen in de tuin.', en: 'His father cooks and the children play in the garden.' },
    ],
    glossary: { grote: 'big', heet: 'is called', oudste: 'eldest', getrouwd: 'married', dicht: 'close', hele: 'whole', spelen: 'play' },
    questions: [
      { question: 'Hoeveel broers heeft Tom?', options: ['Een', 'Twee', 'Drie'], answer: 'Twee', explanation: '“Hij heeft twee broers en een zus.”', vocabIds: ['broer'] },
      { question: 'Wie is de dochter van Eva voor Tom?', options: ['Zijn zus', 'Zijn nicht', 'Zijn tante'], answer: 'Zijn nicht', explanation: 'The daughter of your sister is your nicht. Dutch uses the same word for a female cousin.', vocabIds: ['nicht'] },
      { question: 'Wat doet de vader van Tom op zondag?', options: ['Hij kookt', 'Hij werkt', 'Hij speelt in de tuin'], answer: 'Hij kookt', explanation: 'The children play in the garden; “zijn vader kookt”.', vocabIds: ['koken', 'vader'] },
    ],
  },
  {
    id: 'nieuwe-buren', title: 'Nieuwe buren', english: 'New neighbours', kind: 'dialogue', level: 'A1', glyph: '🏘️',
    lines: [
      { speaker: 'Amir', nl: 'Hoi, ik ben Amir. Ik woon hier sinds gisteren.', en: 'Hi, I am Amir. I have lived here since yesterday.' },
      { speaker: 'Els', nl: 'Welkom! Ik ben Els. Ik woon op nummer twaalf.', en: 'Welcome! I am Els. I live at number twelve.' },
      { speaker: 'Amir', nl: 'Leuk! Is er een supermarkt in de buurt?', en: 'Nice! Is there a supermarket nearby?' },
      { speaker: 'Els', nl: 'Ja, naast het station. Het is vijf minuten lopen.', en: 'Yes, next to the station. It is a five-minute walk.' },
      { speaker: 'Amir', nl: 'En waar kan ik de bus nemen?', en: 'And where can I take the bus?' },
      { speaker: 'Els', nl: 'Voor de school, aan het einde van de straat.', en: 'In front of the school, at the end of the street.' },
      { speaker: 'Amir', nl: 'Dank je wel. Heb je zin in een kop thee?', en: 'Thank you. Do you feel like a cup of tea?' },
      { speaker: 'Els', nl: 'Graag, maar ik moet nu werken. Morgen misschien?', en: 'I would love to, but I have to work now. Tomorrow perhaps?' },
    ],
    glossary: { sinds: 'since', welkom: 'welcome', nummer: 'number', twaalf: 'twelve', supermarkt: 'supermarket', buurt: 'neighbourhood (in de buurt: nearby)', minuten: 'minutes', einde: 'end', zin: 'desire (zin in: to feel like)', kop: 'cup', misschien: 'perhaps' },
    questions: [
      { question: 'Waar is de supermarkt?', options: ['Naast het station', 'Voor de school', 'Op nummer twaalf'], answer: 'Naast het station', explanation: 'The bus stop is in front of the school; the supermarket is “naast het station”.', vocabIds: ['station', 'naast'] },
      { question: 'Waarom drinkt Els nu geen thee?', options: ['Zij vindt thee niet lekker', 'Zij moet werken', 'Zij gaat naar het station'], answer: 'Zij moet werken', explanation: '“Graag, maar ik moet nu werken.” So she would like to.', vocabIds: ['werken', 'thee'] },
      { question: 'Hoe lang woont Amir in het huis?', options: ['Sinds gisteren', 'Vijf jaar', 'Twaalf dagen'], answer: 'Sinds gisteren', explanation: '“Ik woon hier sinds gisteren.” Twelve is the house number of Els.', vocabIds: ['gisteren', 'wonen'] },
    ],
  },
  {
    id: 'trein-vertraging', title: 'De trein heeft vertraging', english: 'The train is delayed', kind: 'text', level: 'A2', glyph: '🚆',
    lines: [
      { nl: 'Gisteren moest Karim om negen uur op zijn werk in Den Haag zijn.', en: 'Yesterday Karim had to be at work in The Hague at nine.' },
      { nl: 'Hij was op tijd op het station, maar de trein had twintig minuten vertraging.', en: 'He was at the station on time, but the train was twenty minutes late.' },
      { nl: 'Er stonden veel mensen op het perron en het was koud.', en: 'There were many people on the platform and it was cold.' },
      { nl: 'Karim belde zijn baas om te zeggen dat hij later kwam.', en: 'Karim called his boss to say that he would be late.' },
      { nl: 'Zijn baas was niet boos, want zij zat zelf ook in een trein met vertraging.', en: 'His boss was not angry, because she was on a delayed train herself.' },
      { nl: 'Om half tien kwamen ze samen op kantoor aan.', en: 'At half past nine they arrived at the office together.' },
      { nl: 'Ze hebben eerst koffie gedronken en daarna zijn ze begonnen met de vergadering.', en: 'They had coffee first and then they started the meeting.' },
    ],
    glossary: { moest: 'had to', den: 'the (old form, in place names)', haag: 'The Hague', had: 'had', minuten: 'minutes', stonden: 'stood', mensen: 'people', belde: 'called', zeggen: 'to say', later: 'later', kwam: 'came', zat: 'sat', zelf: 'herself', kwamen: 'came (kwamen … aan: arrived)', samen: 'together', eerst: 'first', gedronken: 'drunk', daarna: 'after that', begonnen: 'started' },
    questions: [
      { question: 'Waarom kwam Karim te laat?', options: ['Hij stond te laat op', 'De trein had vertraging', 'Hij was ziek'], answer: 'De trein had vertraging', explanation: 'He was at the station on time, but the train was twenty minutes late.', vocabIds: ['vertraging', 'trein'] },
      { question: 'Waarom was zijn baas niet boos?', options: ['Zij was op vakantie', 'Zij had zelf ook vertraging', 'Karim was op tijd'], answer: 'Zij had zelf ook vertraging', explanation: '“… want zij zat zelf ook in een trein met vertraging.”', vocabIds: ['baas', 'boos'] },
      { question: 'Hoe laat waren ze op kantoor?', options: ['Om negen uur', 'Om half tien', 'Om half elf'], answer: 'Om half tien', explanation: 'Half tien is 9:30, half an hour before ten.', vocabIds: ['kantoor', 'tijd'] },
    ],
  },
  {
    id: 'bij-de-dokter', title: 'Bij de dokter', english: 'At the doctor’s', kind: 'dialogue', level: 'A2', glyph: '🩺',
    lines: [
      { speaker: 'Dokter', nl: 'Komt u binnen. Gaat u zitten. Wat kan ik voor u doen?', en: 'Come in. Have a seat. What can I do for you?' },
      { speaker: 'Meneer Bos', nl: 'Ik voel me al een week niet goed. Ik heb hoofdpijn en ik ben erg moe.', en: 'I have not felt well for a week. I have a headache and I am very tired.' },
      { speaker: 'Dokter', nl: 'Heeft u ook koorts?', en: 'Do you have a fever too?' },
      { speaker: 'Meneer Bos', nl: 'Nee, maar ik slaap slecht, omdat ik veel moet werken.', en: 'No, but I sleep badly because I have to work a lot.' },
      { speaker: 'Dokter', nl: 'Hoeveel koffie drinkt u op een dag?', en: 'How much coffee do you drink in a day?' },
      { speaker: 'Meneer Bos', nl: 'Zes of zeven koppen, denk ik.', en: 'Six or seven cups, I think.' },
      { speaker: 'Dokter', nl: 'Dat is te veel. Drink meer water en neem na drie uur geen koffie meer.', en: 'That is too much. Drink more water and have no more coffee after three.' },
      { speaker: 'Dokter', nl: 'Voelt u zich volgende week niet beter? Maak dan een nieuwe afspraak.', en: 'Do you not feel better next week? Then make a new appointment.' },
    ],
    glossary: { binnen: 'inside (komt … binnen: come in)', voel: 'feel', voelt: 'feel', hoofdpijn: 'headache', koorts: 'fever', slecht: 'badly', koppen: 'cups', zich: 'yourself (reflexive)', volgende: 'next', beter: 'better', nieuwe: 'new' },
    questions: [
      { question: 'Welke klacht heeft meneer Bos?', options: ['Hoofdpijn', 'Koorts', 'Buikpijn'], answer: 'Hoofdpijn', explanation: 'He has a headache and is tired. To “Heeft u ook koorts?” he answers no.', vocabIds: ['hoofd', 'pijn'] },
      { question: 'Waarom slaapt hij slecht?', options: ['Omdat hij koorts heeft', 'Omdat hij veel moet werken', 'Omdat het warm is'], answer: 'Omdat hij veel moet werken', explanation: '“Ik slaap slecht, omdat ik veel moet werken.”', vocabIds: ['slapen', 'werken'] },
      { question: 'Welk advies geeft de dokter?', options: ['Geen koffie na drie uur', 'Zes koppen koffie per dag', 'Een week vakantie'], answer: 'Geen koffie na drie uur', explanation: '“Drink meer water en neem na drie uur geen koffie meer.”', vocabIds: ['dokter', 'koffie'] },
    ],
  },
  {
    id: 'weekend-texel', title: 'Een weekend op Texel', english: 'A weekend on Texel', kind: 'text', level: 'A2', glyph: '🏖️',
    lines: [
      { nl: 'Vorig weekend zijn Noor en haar vriend naar Texel gegaan.', en: 'Last weekend Noor and her boyfriend went to Texel.' },
      { nl: 'Texel is een eiland in het noorden van Nederland.', en: 'Texel is an island in the north of the Netherlands.' },
      { nl: 'Ze zijn met de trein en daarna met de boot gereisd.', en: 'They travelled by train and then by boat.' },
      { nl: 'Op zaterdag hebben ze fietsen gehuurd om het eiland te zien.', en: 'On Saturday they rented bikes to see the island.' },
      { nl: 'Er was veel wind, dus fietsen was moeilijker dan thuis.', en: 'There was a lot of wind, so cycling was harder than at home.' },
      { nl: 'Op zondag heeft het de hele dag geregend.', en: 'On Sunday it rained all day.' },
      { nl: 'Daarom zijn ze naar een museum gegaan en hebben ze taart gegeten.', en: 'That is why they went to a museum and ate cake.' },
      { nl: 'Noor vond het zo leuk dat ze volgend jaar terug wil.', en: 'Noor liked it so much that she wants to go back next year.' },
    ],
    glossary: { vorig: 'last', gegaan: 'gone', texel: 'Texel (island)', eiland: 'island', noorden: 'north', nederland: 'the Netherlands', daarna: 'after that', boot: 'boat', gereisd: 'travelled', fietsen: 'bikes / to cycle', gehuurd: 'rented', moeilijker: 'more difficult', hele: 'whole', geregend: 'rained', daarom: 'that is why', gegeten: 'eaten', vond: 'found (vond het leuk: liked it)', zo: 'so', volgend: 'next', terug: 'back' },
    questions: [
      { question: 'Hoe zijn ze naar Texel gereisd?', options: ['Met de auto', 'Met de trein en de boot', 'Met de fiets'], answer: 'Met de trein en de boot', explanation: 'They rented bikes only once they were on the island.', vocabIds: ['reizen', 'trein'] },
      { question: 'Waarom was fietsen moeilijk?', options: ['Omdat het regende', 'Omdat er veel wind was', 'Omdat de fietsen oud waren'], answer: 'Omdat er veel wind was', explanation: 'The rain came on Sunday; they cycled on Saturday, in the wind.', vocabIds: ['wind', 'moeilijk'] },
      { question: 'Wat hebben ze op zondag gedaan?', options: ['Ze zijn naar een museum gegaan', 'Ze hebben gezwommen', 'Ze hebben fietsen gehuurd'], answer: 'Ze zijn naar een museum gegaan', explanation: 'It rained all day, “daarom zijn ze naar een museum gegaan”.', vocabIds: ['museum', 'regen'] },
    ],
  },
  {
    id: 'huis-zoeken', title: 'Een huis zoeken', english: 'Looking for a home', kind: 'dialogue', level: 'A2', glyph: '🔑',
    lines: [
      { speaker: 'Mila', nl: 'Goedemiddag, ik bel over het appartement in de Kerkstraat. Is het nog vrij?', en: 'Good afternoon, I am calling about the flat in the Kerkstraat. Is it still available?' },
      { speaker: 'Verhuurder', nl: 'Ja, het is vrij vanaf een mei. Voor hoeveel personen is het?', en: 'Yes, it is available from the first of May. For how many people is it?' },
      { speaker: 'Mila', nl: 'Voor twee: mijn man en ik. Hoeveel kamers zijn er?', en: 'For two: my husband and me. How many rooms are there?' },
      { speaker: 'Verhuurder', nl: 'Er is een woonkamer met een open keuken, en er zijn twee slaapkamers.', en: 'There is a living room with an open kitchen, and there are two bedrooms.' },
      { speaker: 'Mila', nl: 'En de huur? Is dat inclusief gas en water?', en: 'And the rent? Does that include gas and water?' },
      { speaker: 'Verhuurder', nl: 'De huur is negenhonderd euro, maar gas en water moet u zelf betalen.', en: 'The rent is nine hundred euros, but you have to pay for gas and water yourself.' },
      { speaker: 'Mila', nl: 'Het is duurder dan ons huis nu, maar wel groter. Mogen we komen kijken?', en: 'It is more expensive than our home now, but it is bigger. May we come and have a look?' },
      { speaker: 'Verhuurder', nl: 'Natuurlijk. Schikt donderdag om zes uur?', en: 'Of course. Does Thursday at six suit you?' },
    ],
    glossary: { goedemiddag: 'good afternoon', bel: 'am calling', appartement: 'flat, apartment', kerkstraat: 'Church Street', vrij: 'free, available', vanaf: 'from', mei: 'May', personen: 'people', kamers: 'rooms', open: 'open', huur: 'rent', inclusief: 'including', gas: 'gas', negenhonderd: 'nine hundred', zelf: 'yourself', duurder: 'more expensive', groter: 'bigger', mogen: 'may', natuurlijk: 'of course', schikt: 'suits, is convenient' },
    questions: [
      { question: 'Hoeveel slaapkamers heeft het appartement?', options: ['Een', 'Twee', 'Drie'], answer: 'Twee', explanation: '“… en er zijn twee slaapkamers.”', vocabIds: ['slaapkamer'] },
      { question: 'Wat moet Mila zelf betalen?', options: ['Gas en water', 'Alleen de huur', 'De keuken'], answer: 'Gas en water', explanation: 'They come on top of the rent: “gas en water moet u zelf betalen”.', vocabIds: ['betalen', 'water'] },
      { question: 'Hoe is het appartement, vergeleken met haar huis nu?', options: ['Goedkoper en kleiner', 'Duurder en groter', 'Goedkoper en groter'], answer: 'Duurder en groter', explanation: '“Het is duurder dan ons huis nu, maar wel groter.”', vocabIds: ['duur', 'groot'] },
    ],
  },
];

export const readingById = new Map(readingTexts.map((text) => [text.id, text]));

/** The whole text, one line per sentence or turn, for the speech engine. */
export function readingAudio(text: ReadingText): string {
  return text.lines.map((line) => line.nl).join('\n');
}
