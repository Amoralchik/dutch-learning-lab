/**
 * Material from the NT2 1.2 perfectum lessons: the special-verb list, the
 * vowel patterns behind it, a present → perfectum sentence per verb and the
 * classroom drill with a fixed pronoun per verb.
 */

export type DrillPronoun = 'ik' | 'jij' | 'u' | 'hij' | 'wij' | 'jullie' | 'zij';

/* ---------------------------------------------------------------- patterns */

export interface ParticiplePattern {
  id: string;
  label: string;
  /** One-line rule, shown as a hint and after answering. */
  rule: string;
  verbIds: string[];
}

/** Every special verb belongs to exactly one pattern. */
export const participlePatterns: ParticiplePattern[] = [
  {
    id: 'ij-e',
    label: 'ij → e',
    rule: 'Special participle: ij becomes e, like kijken → gekeken.',
    verbIds: ['begrijpen', 'blijven', 'kijken', 'krijgen', 'rijden', 'schrijven', 'snijden', 'schijnen', 'strijken'],
  },
  {
    id: 'ie-o',
    label: 'ie → o',
    rule: 'Special participle: ie becomes o, like kiezen → gekozen.',
    verbIds: ['kiezen', 'vliegen'],
  },
  {
    id: 'i-o',
    label: 'i → o',
    rule: 'Special participle: i becomes o, like drinken → gedronken.',
    verbIds: ['beginnen', 'drinken', 'vinden', 'winnen', 'zingen'],
  },
  {
    id: 'e-o',
    label: 'e → o',
    rule: 'Special participle: e becomes o, like helpen → geholpen.',
    verbIds: ['breken', 'helpen', 'nemen', 'spreken', 'sterven', 'vechten', 'vertrekken', 'zwemmen'],
  },
  {
    id: 'ge-infinitive',
    label: 'ge + infinitive',
    rule: 'Special participle: ge + the whole infinitive, like komen → gekomen.',
    verbIds: [
      'bakken', 'dragen', 'gaan', 'geven', 'hangen', 'komen', 'lachen', 'lezen', 'lopen', 'scheiden', 'slapen',
      'staan', 'vallen', 'wassen', 'zien',
    ],
  },
  {
    id: 'ocht-acht',
    label: '-ocht / -acht',
    rule: 'Special participle ending in -ocht or -acht, like kopen → gekocht and denken → gedacht.',
    verbIds: ['bezoeken', 'brengen', 'denken', 'kopen', 'verkopen', 'zoeken'],
  },
  {
    id: 'other',
    label: 'Learn by heart',
    rule: 'This participle follows no pattern: learn it together with the verb.',
    verbIds: ['doen', 'eten', 'hebben', 'liggen', 'opstaan', 'vergeten', 'verstaan', 'zijn', 'zitten'],
  },
];

export const patternByVerbId = new Map(
  participlePatterns.flatMap((pattern) => pattern.verbIds.map((id) => [id, pattern] as const)),
);

/** The full list of special verbs, alphabetical. */
export const specialVerbIds: string[] = participlePatterns.flatMap((pattern) => pattern.verbIds).sort();

/* --------------------------------------------------------------- sentences */

export interface PerfectumSentence {
  verbId: string;
  present: string;
  perfect: string;
  english: string;
  /** Other correct versions, e.g. the second auxiliary of vergeten. */
  accept?: string[];
}

export const perfectumSentences: PerfectumSentence[] = [
  { verbId: 'bakken', present: 'Mijn oma bakt koekjes.', perfect: 'Mijn oma heeft koekjes gebakken.', english: 'My grandmother has baked cookies.' },
  { verbId: 'beginnen', present: 'De film begint te laat.', perfect: 'De film is te laat begonnen.', english: 'The film started too late.' },
  { verbId: 'begrijpen', present: 'Ik begrijp de oefening.', perfect: 'Ik heb de oefening begrepen.', english: 'I have understood the exercise.' },
  { verbId: 'bezoeken', present: 'De toeristen bezoeken het kasteel.', perfect: 'De toeristen hebben het kasteel bezocht.', english: 'The tourists have visited the castle.' },
  { verbId: 'blijven', present: 'Mijn zus blijft thuis.', perfect: 'Mijn zus is thuis gebleven.', english: 'My sister stayed at home.' },
  { verbId: 'breken', present: 'Het kind breekt een bord.', perfect: 'Het kind heeft een bord gebroken.', english: 'The child has broken a plate.' },
  { verbId: 'brengen', present: 'De postbode brengt een pakje.', perfect: 'De postbode heeft een pakje gebracht.', english: 'The postman has brought a parcel.' },
  { verbId: 'denken', present: 'Ik denk aan jou.', perfect: 'Ik heb aan jou gedacht.', english: 'I thought about you.' },
  { verbId: 'doen', present: 'Ik doe mijn huiswerk.', perfect: 'Ik heb mijn huiswerk gedaan.', english: 'I have done my homework.' },
  { verbId: 'dragen', present: 'De bruid draagt een witte jurk.', perfect: 'De bruid heeft een witte jurk gedragen.', english: 'The bride wore a white dress.' },
  { verbId: 'drinken', present: 'De gasten drinken koffie.', perfect: 'De gasten hebben koffie gedronken.', english: 'The guests have drunk coffee.' },
  { verbId: 'eten', present: 'Mijn vader eet een boterham.', perfect: 'Mijn vader heeft een boterham gegeten.', english: 'My father has eaten a sandwich.' },
  { verbId: 'gaan', present: 'Mijn ouders gaan naar de markt.', perfect: 'Mijn ouders zijn naar de markt gegaan.', english: 'My parents have gone to the market.' },
  { verbId: 'geven', present: 'De leraar geeft een voorbeeld.', perfect: 'De leraar heeft een voorbeeld gegeven.', english: 'The teacher has given an example.' },
  { verbId: 'hangen', present: 'Ik hang mijn jas in de kast.', perfect: 'Ik heb mijn jas in de kast gehangen.', english: 'I have hung my coat in the wardrobe.' },
  { verbId: 'hebben', present: 'Mijn broer heeft hoofdpijn.', perfect: 'Mijn broer heeft hoofdpijn gehad.', english: 'My brother has had a headache.' },
  { verbId: 'helpen', present: 'De buurman helpt mijn moeder.', perfect: 'De buurman heeft mijn moeder geholpen.', english: 'The neighbour has helped my mother.' },
  { verbId: 'kiezen', present: 'De klant kiest een blauwe trui.', perfect: 'De klant heeft een blauwe trui gekozen.', english: 'The customer has chosen a blue sweater.' },
  { verbId: 'kijken', present: 'De kinderen kijken naar een film.', perfect: 'De kinderen hebben naar een film gekeken.', english: 'The children have watched a film.' },
  { verbId: 'komen', present: 'De bus komt te laat.', perfect: 'De bus is te laat gekomen.', english: 'The bus came too late.' },
  { verbId: 'kopen', present: 'Mijn ouders kopen een huis.', perfect: 'Mijn ouders hebben een huis gekocht.', english: 'My parents have bought a house.' },
  { verbId: 'krijgen', present: 'Ik krijg een mooie kaart.', perfect: 'Ik heb een mooie kaart gekregen.', english: 'I have received a nice card.' },
  { verbId: 'lachen', present: 'De studenten lachen heel hard.', perfect: 'De studenten hebben heel hard gelachen.', english: 'The students laughed very loudly.' },
  { verbId: 'lezen', present: 'Mijn opa leest de krant.', perfect: 'Mijn opa heeft de krant gelezen.', english: 'My grandfather has read the newspaper.' },
  { verbId: 'liggen', present: 'De kat ligt in de zon.', perfect: 'De kat heeft in de zon gelegen.', english: 'The cat has been lying in the sun.' },
  { verbId: 'lopen', present: 'Het meisje loopt naar het park.', perfect: 'Het meisje is naar het park gelopen.', english: 'The girl has walked to the park.' },
  { verbId: 'nemen', present: 'Ik neem de trein.', perfect: 'Ik heb de trein genomen.', english: 'I took the train.' },
  { verbId: 'opstaan', present: 'De kinderen staan vroeg op.', perfect: 'De kinderen zijn vroeg opgestaan.', english: 'The children got up early.' },
  { verbId: 'rijden', present: 'Mijn oom rijdt naar Antwerpen.', perfect: 'Mijn oom is naar Antwerpen gereden.', english: 'My uncle has driven to Antwerp.' },
  { verbId: 'scheiden', present: 'Mijn buren scheiden.', perfect: 'Mijn buren zijn gescheiden.', english: 'My neighbours have got divorced.' },
  { verbId: 'schijnen', present: 'De zon schijnt de hele dag.', perfect: 'De zon heeft de hele dag geschenen.', english: 'The sun has shone all day.' },
  { verbId: 'schrijven', present: 'Mijn nicht schrijft een lange brief.', perfect: 'Mijn nicht heeft een lange brief geschreven.', english: 'My cousin has written a long letter.' },
  { verbId: 'slapen', present: 'De baby slaapt heel goed.', perfect: 'De baby heeft heel goed geslapen.', english: 'The baby slept very well.' },
  { verbId: 'snijden', present: 'De kok snijdt de groenten.', perfect: 'De kok heeft de groenten gesneden.', english: 'The cook has cut the vegetables.' },
  { verbId: 'spreken', present: 'De dokter spreekt Nederlands.', perfect: 'De dokter heeft Nederlands gesproken.', english: 'The doctor spoke Dutch.' },
  { verbId: 'staan', present: 'De auto staat in de garage.', perfect: 'De auto heeft in de garage gestaan.', english: 'The car has been in the garage.' },
  { verbId: 'sterven', present: 'De oude hond sterft.', perfect: 'De oude hond is gestorven.', english: 'The old dog has died.' },
  { verbId: 'strijken', present: 'Mijn man strijkt de kleren.', perfect: 'Mijn man heeft de kleren gestreken.', english: 'My husband has ironed the clothes.' },
  { verbId: 'vallen', present: 'De jongen valt van zijn fiets.', perfect: 'De jongen is van zijn fiets gevallen.', english: 'The boy has fallen off his bike.' },
  { verbId: 'vechten', present: 'De honden vechten op straat.', perfect: 'De honden hebben op straat gevochten.', english: 'The dogs have fought in the street.' },
  { verbId: 'vergeten', present: 'Ik vergeet mijn paraplu.', perfect: 'Ik ben mijn paraplu vergeten.', english: 'I have forgotten my umbrella.', accept: ['Ik heb mijn paraplu vergeten.'] },
  { verbId: 'verkopen', present: 'Mijn tante verkoopt haar auto.', perfect: 'Mijn tante heeft haar auto verkocht.', english: 'My aunt has sold her car.' },
  { verbId: 'verstaan', present: 'Ik versta de vraag niet.', perfect: 'Ik heb de vraag niet verstaan.', english: 'I did not catch the question.' },
  { verbId: 'vertrekken', present: 'De trein vertrekt op tijd.', perfect: 'De trein is op tijd vertrokken.', english: 'The train has left on time.' },
  { verbId: 'vinden', present: 'Het meisje vindt haar sleutel.', perfect: 'Het meisje heeft haar sleutel gevonden.', english: 'The girl has found her key.' },
  { verbId: 'vliegen', present: 'Het vliegtuig vliegt naar Spanje.', perfect: 'Het vliegtuig is naar Spanje gevlogen.', english: 'The plane has flown to Spain.' },
  { verbId: 'wassen', present: 'Ik was mijn handen.', perfect: 'Ik heb mijn handen gewassen.', english: 'I have washed my hands.' },
  { verbId: 'winnen', present: 'Ons team wint de wedstrijd.', perfect: 'Ons team heeft de wedstrijd gewonnen.', english: 'Our team has won the match.' },
  { verbId: 'zien', present: 'Ik zie een vogel.', perfect: 'Ik heb een vogel gezien.', english: 'I have seen a bird.' },
  { verbId: 'zijn', present: 'Mijn collega is ziek.', perfect: 'Mijn collega is ziek geweest.', english: 'My colleague has been ill.' },
  { verbId: 'zingen', present: 'De kinderen zingen een liedje.', perfect: 'De kinderen hebben een liedje gezongen.', english: 'The children have sung a song.' },
  { verbId: 'zitten', present: 'Mijn opa zit in de tuin.', perfect: 'Mijn opa heeft in de tuin gezeten.', english: 'My grandfather has been sitting in the garden.' },
  { verbId: 'zoeken', present: 'Ik zoek mijn bril.', perfect: 'Ik heb mijn bril gezocht.', english: 'I have looked for my glasses.' },
  { verbId: 'zwemmen', present: 'Ik zwem een uur.', perfect: 'Ik heb een uur gezwommen.', english: 'I swam for an hour.' },
];

/* --------------------------------------------------------- classroom drill */

/** The whiteboard exercise: put each verb in the perfectum for this person. */
export const classroomDrill: Array<{ verbId: string; pronoun: DrillPronoun }> = [
  { verbId: 'wandelen', pronoun: 'zij' },
  { verbId: 'gaan', pronoun: 'ik' },
  { verbId: 'durven', pronoun: 'u' },
  { verbId: 'eten', pronoun: 'jij' },
  { verbId: 'blaffen', pronoun: 'hij' },
  { verbId: 'drinken', pronoun: 'wij' },
  { verbId: 'herhalen', pronoun: 'jullie' },
  { verbId: 'dragen', pronoun: 'zij' },
  { verbId: 'betalen', pronoun: 'ik' },
  { verbId: 'doen', pronoun: 'jij' },
  { verbId: 'werken', pronoun: 'u' },
  { verbId: 'denken', pronoun: 'hij' },
  { verbId: 'opruimen', pronoun: 'wij' },
  { verbId: 'brengen', pronoun: 'jullie' },
  { verbId: 'opstappen', pronoun: 'zij' },
  { verbId: 'breken', pronoun: 'ik' },
  { verbId: 'wonen', pronoun: 'jij' },
  { verbId: 'blijven', pronoun: 'u' },
  { verbId: 'gebruiken', pronoun: 'hij' },
  { verbId: 'bezoeken', pronoun: 'wij' },
  { verbId: 'kennen', pronoun: 'jullie' },
  { verbId: 'begrijpen', pronoun: 'zij' },
  { verbId: 'praten', pronoun: 'ik' },
  { verbId: 'beginnen', pronoun: 'jij' },
  { verbId: 'koken', pronoun: 'hij' },
  { verbId: 'bakken', pronoun: 'u' },
];
