/**
 * Hand-authored exercise seeds. The exercise engine turns these into
 * playable exercises, so adding content never touches UI components.
 */
import type { CEFRLevel, Illustration } from './types';
import {
  moreScenarioSeeds,
  moreSentenceSeeds,
  moreSituationSeeds,
  moreTranslationSeeds,
} from './exercises.more';

export interface TranslationSeed {
  id: string;
  direction: 'en-nl' | 'nl-en';
  source: string;
  answer: string;
  accept: string[];
  level: CEFRLevel;
  topicId?: string;
  vocabIds?: string[];
  context: string;
  grammar: string;
  explanation: string;
}

export interface SituationSeed {
  id: string;
  title: string;
  setting: string;
  prompt: string;
  sample: string;
  accept: string[];
  keywords: string[];
  vocabulary: string[];
  grammar: string;
  explanation: string;
  level: CEFRLevel;
  topicId?: string;
  vocabIds?: string[];
  glyph: string;
}

export interface SentenceSeed {
  id: string;
  solution: string;
  english: string;
  focus: string;
  topicId: string;
  level: CEFRLevel;
  note: string;
  alternatives?: string[];
  vocabIds?: string[];
}

export interface ScenarioSeed {
  id: string;
  prompt: string;
  before: Illustration;
  after: Illustration;
  options: string[];
  answer: string;
  level: CEFRLevel;
  topicId?: string;
  vocabIds: string[];
  hint: string;
  explanation: string;
}

export interface VerbDrillSeed {
  id: string;
  verbId: string;
  question: string;
  answer: string;
  accept?: string[];
  label: string;
  context: string;
  grammar: string;
  explanation: string;
  level: CEFRLevel;
  topicId?: string;
}

/* ------------------------------------------------------------ translation */

export const translationSeeds: TranslationSeed[] = [
  {
    id: 'tr_school',
    direction: 'en-nl',
    source: 'I am going to school tomorrow.',
    answer: 'Ik ga morgen naar school.',
    accept: ['Ik ga morgen naar school', 'Morgen ga ik naar school'],
    level: 'A1',
    topicId: 'word-order',
    vocabIds: ['school'],
    context: 'Talk about your plans for tomorrow — the time word can go first or after the verb.',
    grammar: 'Main clause: subject + verb + time + place. If you start with "morgen", invert: Morgen ga ik…',
    explanation:
      'Dutch keeps the verb in second position. "Morgen ga ik naar school" and "Ik ga morgen naar school" are both correct; only the emphasis changes.',
  },
  {
    id: 'tr_family',
    direction: 'en-nl',
    source: 'I have a brother and a sister.',
    answer: 'Ik heb een broer en een zus.',
    accept: ['Ik heb een broer en een zus', 'Ik heb een broer en zus'],
    level: 'A1',
    vocabIds: ['broer', 'zus'],
    context: 'Introduce your siblings.',
    grammar: 'Indefinite nouns take "een": een broer, een zus.',
    explanation:
      'In Dutch "een" is the same for de- and het-words. The second "een" can be left out: een broer en zus.',
  },
  {
    id: 'tr_train_arrive',
    direction: 'en-nl',
    source: 'The train arrives at ten o’clock.',
    answer: 'De trein komt om tien uur aan.',
    accept: [
      'De trein komt om tien uur aan',
      'Om tien uur komt de trein aan',
      'De trein arriveert om tien uur',
    ],
    level: 'A2',
    topicId: 'separable-verbs',
    vocabIds: ['trein', 'aankomen', 'tijd'],
    context: 'You are at the station and want to say when the train arrives.',
    grammar: 'Separable verb: the prefix "aan" moves to the end of the main clause.',
    explanation:
      'Aankomen splits: "De trein komt … aan." With "om tien uur" the time phrase can also open the sentence, which triggers inversion: "Om tien uur komt de trein aan."',
  },
  {
    id: 'tr_jacket_on',
    direction: 'en-nl',
    source: 'She puts on her jacket.',
    answer: 'Ze trekt haar jas aan.',
    accept: ['Ze trekt haar jas aan', 'Zij trekt haar jas aan'],
    level: 'A2',
    topicId: 'separable-verbs',
    vocabIds: ['jas', 'aantrekken'],
    context: 'Someone is getting ready to go outside.',
    grammar: 'Aantrekken splits: onderwerp + trekt + object + aan.',
    explanation:
      '"Aantrekken" is separable, so the prefix "aan" lands at the end. The infinitive stays together after a modal: "Ze wil haar jas aantrekken."',
  },
  {
    id: 'tr_shoes_off',
    direction: 'en-nl',
    source: 'He takes off his shoes.',
    answer: 'Hij trekt zijn schoenen uit.',
    accept: ['Hij trekt zijn schoenen uit', 'Hij doet zijn schoenen uit'],
    level: 'A2',
    topicId: 'separable-verbs',
    vocabIds: ['schoen', 'uittrekken'],
    context: 'Someone enters a Dutch home, where shoes usually come off at the door.',
    grammar: 'Uittrekken splits the same way: trekt … uit.',
    explanation:
      '"Uittrekken" is the precise verb; "uitdoen" is the everyday alternative. Both put the prefix at the end of the main clause.',
  },
  {
    id: 'tr_bread_cheese',
    direction: 'en-nl',
    source: 'We are eating bread with cheese.',
    answer: 'Wij eten brood met kaas.',
    accept: ['Wij eten brood met kaas', 'We eten brood met kaas'],
    level: 'A1',
    vocabIds: ['brood', 'kaas'],
    context: 'Describe what you are having for lunch.',
    grammar: 'Present tense plural uses the infinitive: wij eten.',
    explanation:
      'Dutch uses the simple present for things happening now: "Wij eten brood" = we are eating bread. No progressive form is needed.',
  },
  {
    id: 'tr_coffee',
    direction: 'en-nl',
    source: 'I would like a cup of coffee, please.',
    answer: 'Ik wil graag een kopje koffie, alstublieft.',
    accept: [
      'Ik wil graag een kopje koffie alstublieft',
      'Mag ik een kopje koffie alstublieft',
      'Ik wil graag een koffie alstublieft',
    ],
    level: 'A1',
    vocabIds: ['koffie'],
    context: 'Ordering politely in a café.',
    grammar: '"Graag" softens a request; "alstublieft" closes it politely.',
    explanation:
      '"Ik wil graag…" is the standard polite request. "Mag ik…?" (may I) is even more formal and very common when ordering.',
  },
  {
    id: 'tr_house_garden',
    direction: 'en-nl',
    source: 'The house is big, but the garden is small.',
    answer: 'Het huis is groot, maar de tuin is klein.',
    accept: ['Het huis is groot maar de tuin is klein'],
    level: 'A1',
    vocabIds: ['huis', 'tuin', 'groot', 'klein'],
    context: 'Describe a house you have seen.',
    grammar: 'Adjectives after "is" take no -e: het huis is groot.',
    explanation:
      'Predicative adjectives stay bare. The article matters though: het huis, but de tuin. "Maar" is a coordinating conjunction, so the word order stays normal.',
  },
  {
    id: 'tr_where_live',
    direction: 'en-nl',
    source: 'Where do you live?',
    answer: 'Waar woon je?',
    accept: ['Waar woon je', 'Waar woon jij', 'Waar woont u'],
    level: 'A1',
    topicId: 'questions',
    vocabIds: ['wonen'],
    context: 'Getting to know someone.',
    grammar: 'Question word + verb + subject. No "do" helper in Dutch.',
    explanation:
      'Dutch questions invert subject and verb: "Waar woon je?" The formal version is "Waar woont u?" Note that "je" carries the -t form of "jij" without the t.',
  },
  {
    id: 'tr_no_time',
    direction: 'en-nl',
    source: 'I do not have time today.',
    answer: 'Ik heb vandaag geen tijd.',
    accept: ['Ik heb vandaag geen tijd', 'Vandaag heb ik geen tijd', 'Ik heb geen tijd vandaag'],
    level: 'A1',
    topicId: 'negation',
    vocabIds: ['tijd'],
    context: 'Declining an invitation.',
    grammar: '"Geen" negates an indefinite noun such as "tijd"; "niet" would negate the whole statement.',
    explanation:
      'Because "tijd" is an indefinite noun here, Dutch uses "geen", not "niet". "Ik heb geen tijd" is the fixed phrase.',
  },
  {
    id: 'tr_bike_market',
    direction: 'en-nl',
    source: 'We are going to the market by bike.',
    answer: 'Wij gaan met de fiets naar de markt.',
    accept: [
      'Wij gaan met de fiets naar de markt',
      'We gaan met de fiets naar de markt',
      'Wij gaan op de fiets naar de markt',
      'We gaan op de fiets naar de markt',
    ],
    level: 'A2',
    topicId: 'prepositions',
    vocabIds: ['fiets', 'markt', 'gaan'],
    context: 'Explaining how you get somewhere.',
    grammar: 'Means of transport: met de fiets, met de trein. Destination: naar de markt.',
    explanation:
      '"Met de fiets" and "op de fiets" are both natural. The order is manner before place: met de fiets naar de markt.',
  },
  {
    id: 'tr_rained',
    direction: 'en-nl',
    source: 'Yesterday it rained all day.',
    answer: 'Gisteren regende het de hele dag.',
    accept: ['Gisteren regende het de hele dag', 'Het regende gisteren de hele dag'],
    level: 'A2',
    topicId: 'past-tense',
    vocabIds: ['regen', 'gisteren'],
    context: 'Small talk about the weather.',
    grammar: 'Simple past of regular verbs: stem + de/te. Start with "gisteren" and invert.',
    explanation:
      '"Regenen" has a stem ending in -n, which is voiced, so the past takes -de: regende. Starting with "gisteren" puts the verb before "het".',
  },
  {
    id: 'tr_book_garden',
    direction: 'nl-en',
    source: 'Zij leest een boek in de tuin.',
    answer: 'She is reading a book in the garden.',
    accept: ['She is reading a book in the garden', 'She reads a book in the garden'],
    level: 'A1',
    vocabIds: ['lezen', 'tuin'],
    context: 'Describe what someone is doing right now.',
    grammar: 'Dutch simple present = English simple present or present continuous.',
    explanation:
      'Dutch has no -ing form in the present, so "Zij leest" can be either "she reads" or "she is reading". Both translations are correct.',
  },
  {
    id: 'tr_cold_today',
    direction: 'nl-en',
    source: 'Het is vandaag koud.',
    answer: 'It is cold today.',
    accept: ['It is cold today', "It's cold today", 'Today it is cold'],
    level: 'A1',
    vocabIds: ['koud', 'vandaag'],
    context: 'Talking about the weather.',
    grammar: 'Weather sentences start with "het": Het regent, het is koud.',
    explanation:
      '"Het" is the dummy subject for weather, just like English "it". "Koud" is an adjective with no ending after "is".',
  },
  {
    id: 'tr_get_up_early',
    direction: 'nl-en',
    source: 'Ik moet morgen vroeg opstaan.',
    answer: 'I have to get up early tomorrow.',
    accept: ['I have to get up early tomorrow', 'I must get up early tomorrow', 'Tomorrow I have to get up early'],
    level: 'A2',
    topicId: 'modals',
    vocabIds: ['moeten', 'opstaan', 'morgen'],
    context: 'Explaining your morning plans.',
    grammar: 'Modal + infinitive at the end: moet … opstaan.',
    explanation:
      'After a modal the separable verb stays together as an infinitive: "opstaan", not "staan op".',
  },
  {
    id: 'tr_children_outside',
    direction: 'nl-en',
    source: 'De kinderen spelen buiten.',
    answer: 'The children are playing outside.',
    accept: ['The children are playing outside', 'The children play outside'],
    level: 'A1',
    vocabIds: ['kind'],
    context: 'Describing what you see in the street.',
    grammar: 'Plural verb = infinitive form.',
    explanation:
      '"De kinderen" is plural, so the verb is "spelen". "Buiten" means outside, as opposed to "binnen".',
  },
  {
    id: 'tr_uncle',
    direction: 'en-nl',
    source: 'My mother’s brother is my uncle.',
    answer: 'De broer van mijn moeder is mijn oom.',
    accept: ['De broer van mijn moeder is mijn oom', 'Mijn oom is de broer van mijn moeder'],
    level: 'A2',
    vocabIds: ['moeder', 'broer', 'oom'],
    context: 'Explaining how someone is related to you.',
    grammar: 'Possession with "van": de broer van mijn moeder.',
    explanation:
      'Dutch uses "van" instead of an apostrophe-s: "my mother’s brother" = de broer van mijn moeder.',
  },
  {
    id: 'tr_help',
    direction: 'en-nl',
    source: 'Can you help me?',
    answer: 'Kun je mij helpen?',
    accept: ['Kun je mij helpen', 'Kan je mij helpen', 'Kun je me helpen', 'Kan je me helpen', 'Kunt u mij helpen'],
    level: 'A2',
    topicId: 'modals',
    vocabIds: ['kunnen', 'helpen'],
    context: 'Asking a stranger for help.',
    grammar: 'Modal + infinitive at the end; "je" after the verb loses the -t.',
    explanation:
      '"Kunnen" becomes "kun" before "je/jij" in inversion. "Kunt u" is the formal option. The object can be "mij" (stressed) or "me" (unstressed).',
  },
  ...moreTranslationSeeds,
];

/* -------------------------------------------------------------- situations */

export const situationSeeds: SituationSeed[] = [
  {
    id: 'sit_cafe',
    title: 'Ordering in a café',
    setting: 'A small café in Utrecht. The waiter comes to your table.',
    prompt: 'Order a coffee and an apple pie, politely.',
    sample: 'Mag ik een koffie en een stuk appeltaart, alstublieft?',
    accept: [
      'Mag ik een koffie en een stuk appeltaart alstublieft',
      'Ik wil graag een koffie en een stuk appeltaart alstublieft',
      'Een koffie en een stuk appeltaart alstublieft',
      'Ik neem graag een koffie en een appeltaart',
    ],
    keywords: ['koffie', 'appeltaart'],
    vocabulary: ['koffie', 'alstublieft', 'graag'],
    grammar: 'Use "Mag ik…?" or "Ik wil graag…" and finish with "alstublieft".',
    explanation:
      'A Dutch order usually names the item(s) and closes with "alstublieft". "Een stuk appeltaart" (a piece) is more natural than "een appeltaart", which sounds like a whole pie.',
    level: 'A1',
    topicId: 'questions',
    vocabIds: ['koffie', 'taart', 'alstublieft'],
    glyph: '☕',
  },
  {
    id: 'sit_directions',
    title: 'Asking for directions',
    setting: 'You are lost near the station and approach a passer-by.',
    prompt: 'Ask politely where the station is.',
    sample: 'Pardon, waar is het station?',
    accept: [
      'Pardon waar is het station',
      'Waar is het station',
      'Kunt u mij vertellen waar het station is',
      'Weet u waar het station is',
    ],
    keywords: ['waar', 'station'],
    vocabulary: ['waar', 'station', 'pardon'],
    grammar: 'Question word + verb + subject: Waar is het station?',
    explanation:
      'Start with "Pardon" or "Sorry" to get attention, then ask the question. "Kunt u mij vertellen waar…" adds politeness but keeps the question word order inside the clause.',
    level: 'A1',
    topicId: 'questions',
    vocabIds: ['station', 'waar'],
    glyph: '🧭',
  },
  {
    id: 'sit_clothes',
    title: 'Shopping for clothes',
    setting: 'A clothing shop in Amsterdam. You are holding a jacket in the wrong size.',
    prompt: 'Ask if they have this jacket in a larger size.',
    sample: 'Hebt u deze jas in een grotere maat?',
    accept: [
      'Hebt u deze jas in een grotere maat',
      'Heb je deze jas in een grotere maat',
      'Heeft u deze jas in een grotere maat',
      'Hebt u deze jas ook in maat large',
    ],
    keywords: ['jas', 'maat'],
    vocabulary: ['jas', 'maat', 'groter'],
    grammar: 'Adjective with -e before a de-word: een grotere maat.',
    explanation:
      '"Maat" is a de-word, so the adjective takes -e: een grotere maat. "Hebt u…?" is the formal form; "Heb je…?" is the informal one.',
    level: 'A2',
    topicId: 'adjective-endings',
    vocabIds: ['jas', 'maat', 'groot'],
    glyph: '👕',
  },
  {
    id: 'sit_introduce',
    title: 'Introducing yourself',
    setting: 'A neighbour knocks on your door to welcome you to the street.',
    prompt: 'Say your name, that you are new here, and that you come from England.',
    sample: 'Hallo, ik ben Sam. Ik ben nieuw hier. Ik kom uit Engeland.',
    accept: [
      'Hallo ik ben Sam Ik ben nieuw hier Ik kom uit Engeland',
      'Ik ben Sam en ik kom uit Engeland',
      'Ik heet Sam ik ben nieuw hier ik kom uit Engeland',
    ],
    keywords: ['ik', 'nieuw', 'kom'],
    vocabulary: ['naam', 'nieuw', 'komen'],
    grammar: '"Ik kom uit…" for origin; "Ik ben nieuw hier" for being new.',
    explanation:
      'Dutch introduces with "Ik ben + name" or "Ik heet + name". "Ik kom uit Engeland" is the natural way to state where you are from.',
    level: 'A1',
    vocabIds: ['nieuw', 'komen'],
    glyph: '🤝',
  },
  {
    id: 'sit_appointment',
    title: 'Making an appointment',
    setting: 'You call the doctor’s office. You need an appointment this week.',
    prompt: 'Ask for an appointment on Thursday.',
    sample: 'Kan ik een afspraak maken voor donderdag?',
    accept: [
      'Kan ik een afspraak maken voor donderdag',
      'Ik wil graag een afspraak maken voor donderdag',
      'Kan ik donderdag een afspraak maken',
      'Ik wil een afspraak maken voor donderdag',
    ],
    keywords: ['afspraak', 'donderdag'],
    vocabulary: ['afspraak', 'maken', 'donderdag'],
    grammar: 'Modal + infinitive at the end: kan … maken.',
    explanation:
      '"Een afspraak maken" is the fixed collocation for booking an appointment. "Voor donderdag" specifies the day.',
    level: 'A2',
    topicId: 'modals',
    vocabIds: ['afspraak', 'maken', 'donderdag'],
    glyph: '📅',
  },
  {
    id: 'sit_train',
    title: 'Travelling by train',
    setting: 'At Utrecht Centraal you need to know which platform the train to Groningen leaves from.',
    prompt: 'Ask from which platform the train to Groningen leaves.',
    sample: 'Van welk perron vertrekt de trein naar Groningen?',
    accept: [
      'Van welk perron vertrekt de trein naar Groningen',
      'Welk perron vertrekt de trein naar Groningen',
      'Vanaf welk perron vertrekt de trein naar Groningen',
      'Waar vertrekt de trein naar Groningen',
    ],
    keywords: ['perron', 'trein', 'groningen'],
    vocabulary: ['perron', 'trein', 'vertrekken'],
    grammar: 'Question word + verb + subject: Welk perron vertrekt de trein…?',
    explanation:
      '"Van welk perron" is the precise phrasing. "Vertrekken" is the standard verb for a departing train. Groningen is pronounced with a hard g at both ends.',
    level: 'A2',
    topicId: 'questions',
    vocabIds: ['perron', 'trein', 'vertrekken'],
    glyph: '🚆',
  },
  {
    id: 'sit_family',
    title: 'Talking about your family',
    setting: 'A colleague asks about your family during lunch.',
    prompt: 'Say that you have two brothers and one sister, and that your sister lives in Leiden.',
    sample: 'Ik heb twee broers en een zus. Mijn zus woont in Leiden.',
    accept: [
      'Ik heb twee broers en een zus Mijn zus woont in Leiden',
      'Ik heb twee broers en één zus Mijn zus woont in Leiden',
      'Ik heb twee broers en een zus Zij woont in Leiden',
    ],
    keywords: ['twee', 'broers', 'zus', 'leiden'],
    vocabulary: ['broer', 'zus', 'wonen'],
    grammar: 'Plural after a number: twee broers. "Mijn zus" for a definite family member.',
    explanation:
      'Numbers take the plural noun without an article: twee broers, een zus. Note the plural of "broer" is "broers" and of "zus" is "zussen" (but here it stays singular).',
    level: 'A1',
    vocabIds: ['broer', 'zus', 'wonen'],
    glyph: '👪',
  },
  {
    id: 'sit_supermarket',
    title: 'At the supermarket',
    setting: 'You cannot find the milk and ask an employee.',
    prompt: 'Ask where the milk is.',
    sample: 'Pardon, waar staat de melk?',
    accept: [
      'Pardon waar staat de melk',
      'Waar staat de melk',
      'Waar kan ik de melk vinden',
      'Waar vind ik de melk',
    ],
    keywords: ['waar', 'melk'],
    vocabulary: ['melk', 'waar', 'staan'],
    grammar: 'Dutch uses "staan" for products on a shelf: Waar staat de melk?',
    explanation:
      'Things standing on a shelf "staan", things lying down "liggen". That is why the natural question is "Waar staat de melk?" rather than "is".',
    level: 'A1',
    topicId: 'questions',
    vocabIds: ['melk', 'waar'],
    glyph: '🛒',
  },
  {
    id: 'sit_neighbour_noise',
    title: 'A noisy neighbour',
    setting: 'Your upstairs neighbour is having a party at 1 a.m. You knock on the door.',
    prompt: 'Politely ask them to be quieter because you have to work tomorrow.',
    sample: 'Sorry, kunnen jullie wat stiller zijn? Ik moet morgen vroeg werken.',
    accept: [
      'Sorry kunnen jullie wat stiller zijn Ik moet morgen vroeg werken',
      'Kunnen jullie alsjeblieft wat stiller zijn Ik moet morgen werken',
      'Het is heel laat Kunnen jullie wat stiller zijn',
    ],
    keywords: ['stiller', 'morgen', 'werken'],
    vocabulary: ['stil', 'morgen', 'werken'],
    grammar: 'Comparative "stiller"; modal "moeten" + infinitive at the end.',
    explanation:
      '"Wat stiller" softens the request — literally "a bit quieter". Adding a reason ("Ik moet morgen werken") makes it sound friendly rather than angry.',
    level: 'A2',
    topicId: 'comparison',
    vocabIds: ['stil', 'morgen', 'werken'],
    glyph: '🔇',
  },
  {
    id: 'sit_doctor',
    title: 'At the doctor',
    setting: 'You feel ill and visit the doctor.',
    prompt: 'Say that you have a headache and a sore throat since yesterday.',
    sample: 'Ik heb hoofdpijn en keelpijn sinds gisteren.',
    accept: [
      'Ik heb hoofdpijn en keelpijn sinds gisteren',
      'Ik heb sinds gisteren hoofdpijn en keelpijn',
      'Ik heb hoofdpijn en mijn keel doet pijn sinds gisteren',
    ],
    keywords: ['hoofdpijn', 'keelpijn', 'gisteren'],
    vocabulary: ['hoofd', 'pijn', 'gisteren'],
    grammar: 'Dutch compounds pain into one word: hoofdpijn, keelpijn, buikpijn.',
    explanation:
      '"Pijn" combines with the body part: hoofdpijn (headache), keelpijn (sore throat), buikpijn (stomach ache). "Sinds gisteren" means since yesterday.',
    level: 'A2',
    vocabIds: ['hoofd', 'pijn', 'gisteren'],
    glyph: '🩺',
  },
  ...moreSituationSeeds,
];

/* ---------------------------------------------------------------- sentences */

export const sentenceSeeds: SentenceSeed[] = [
  {
    id: 'sn_school',
    solution: 'Ik ga morgen naar school.',
    english: 'I am going to school tomorrow.',
    focus: 'Subject, then verb, then time, then place.',
    topicId: 'word-order',
    level: 'A1',
    note: 'The finite verb stays second; time comes before place.',
    alternatives: ['Morgen ga ik naar school.'],
    vocabIds: ['school', 'gaan'],
  },
  {
    id: 'sn_inversion',
    solution: 'Morgen ga ik naar school.',
    english: 'Tomorrow I am going to school.',
    focus: 'Starting with time forces inversion: ga ik instead of ik ga.',
    topicId: 'inversion',
    level: 'A2',
    note: 'Time first → verb second → subject third.',
    alternatives: ['Ik ga morgen naar school.'],
    vocabIds: ['school', 'gaan'],
  },
  {
    id: 'sn_today_works',
    solution: 'Vandaag werkt hij thuis.',
    english: 'Today he is working from home.',
    focus: 'Inversion after a time expression.',
    topicId: 'inversion',
    level: 'A2',
    note: '"Werkt hij" — the verb keeps its -t because it comes before the subject.',
    vocabIds: ['werken', 'thuis'],
  },
  {
    id: 'sn_where_live',
    solution: 'Waar woon jij?',
    english: 'Where do you live?',
    focus: 'Question word + verb + subject.',
    topicId: 'questions',
    level: 'A1',
    note: 'No "do" in Dutch questions: Waar woon jij?',
    alternatives: ['Waar woon je?'],
    vocabIds: ['wonen'],
  },
  {
    id: 'sn_what_eat',
    solution: 'Wat eet je vanavond?',
    english: 'What are you eating tonight?',
    focus: 'Question word first, then the verb without -t before "je".',
    topicId: 'questions',
    level: 'A1',
    note: '"Eet je", not "eet jij" in this inversion — the t disappears with je/jij.',
    alternatives: ['Wat eet jij vanavond?'],
    vocabIds: ['eten', 'vanavond'],
  },
  {
    id: 'sn_no_coffee',
    solution: 'Ik drink geen koffie.',
    english: 'I do not drink coffee.',
    focus: 'geen + indefinite noun.',
    topicId: 'negation',
    level: 'A1',
    note: 'Use "geen" because coffee is an indefinite noun here, not "niet".',
    vocabIds: ['drinken', 'koffie'],
  },
  {
    id: 'sn_no_time',
    solution: 'Wij hebben geen tijd.',
    english: 'We do not have time.',
    focus: 'geen before an indefinite noun.',
    topicId: 'negation',
    level: 'A1',
    note: '"Geen tijd" is a fixed phrase; "niet tijd" is wrong.',
    vocabIds: ['hebben', 'tijd'],
  },
  {
    id: 'sn_because_tired',
    solution: 'Ik ga naar bed omdat ik moe ben.',
    english: 'I am going to bed because I am tired.',
    focus: 'After "omdat" all verbs move to the end: ik moe ben.',
    topicId: 'subordinate-clauses',
    level: 'A2',
    note: 'Main clause first, then omdat + subject + … + verb.',
    vocabIds: ['moe', 'gaan'],
  },
  {
    id: 'sn_because_sick',
    solution: 'Ik blijf thuis omdat ik ziek ben.',
    english: 'I am staying home because I am sick.',
    focus: 'omdat sends "ben" to the end of the clause.',
    topicId: 'subordinate-clauses',
    level: 'A2',
    note: '"Want" would keep the normal order: Ik blijf thuis, want ik ben ziek.',
    vocabIds: ['blijven', 'ziek'],
  },
  {
    id: 'sn_jacket',
    solution: 'Hij trekt zijn jas aan.',
    english: 'He puts on his jacket.',
    focus: 'Separable verb: prefix "aan" at the end.',
    topicId: 'separable-verbs',
    level: 'A2',
    note: 'The prefix splits off in a main clause.',
    vocabIds: ['jas', 'aantrekken'],
  },
  {
    id: 'sn_get_up',
    solution: 'Zij staat om zeven uur op.',
    english: 'She gets up at seven o’clock.',
    focus: 'opstaan splits: staat … op.',
    topicId: 'separable-verbs',
    level: 'A2',
    note: 'The time phrase sits between the verb and the prefix.',
    vocabIds: ['opstaan', 'tijd'],
  },
  {
    id: 'sn_help_me',
    solution: 'Kun je mij helpen?',
    english: 'Can you help me?',
    focus: 'Modal + infinitive at the end.',
    topicId: 'modals',
    level: 'A2',
    note: '"Kun je" — the -t of "kunt" drops before je.',
    alternatives: ['Kan je mij helpen?', 'Kunt u mij helpen?'],
    vocabIds: ['kunnen', 'helpen'],
  },
  {
    id: 'sn_tea',
    solution: 'Ik wil graag thee drinken.',
    english: 'I would like to drink tea.',
    focus: 'Modal + infinitive at the end; "graag" softens it.',
    topicId: 'modals',
    level: 'A2',
    note: '"Willen" means want; "graag" adds politeness.',
    vocabIds: ['thee', 'drinken'],
  },
  {
    id: 'sn_cat_sofa',
    solution: 'De kat slaapt op de bank.',
    english: 'The cat is sleeping on the sofa.',
    focus: 'Position: op de bank.',
    topicId: 'prepositions',
    level: 'A1',
    note: 'Sitting or sleeping on furniture uses "op".',
    vocabIds: ['slapen', 'bank'],
  },
  {
    id: 'sn_train_utrecht',
    solution: 'Wij gaan met de trein naar Utrecht.',
    english: 'We are going to Utrecht by train.',
    focus: 'Manner (met de trein) before destination (naar Utrecht).',
    topicId: 'word-order',
    level: 'A1',
    note: 'Means of transport uses "met de".',
    vocabIds: ['trein', 'gaan'],
  },
  {
    id: 'sn_book_table',
    solution: 'Het boek ligt op de tafel.',
    english: 'The book is lying on the table.',
    focus: 'liggen for things lying flat; op de tafel.',
    topicId: 'prepositions',
    level: 'A2',
    note: 'Dutch distinguishes liggen (lying), staan (standing) and zitten (sitting).',
    vocabIds: ['boek', 'tafel'],
  },
  {
    id: 'sn_called_mother',
    solution: 'Gisteren heb ik mijn moeder gebeld.',
    english: 'Yesterday I called my mother.',
    focus: 'Perfect tense with inversion: heb ik … gebeld.',
    topicId: 'perfect-tense',
    level: 'A2',
    note: 'The past participle goes to the end of the sentence.',
    alternatives: ['Ik heb gisteren mijn moeder gebeld.'],
    vocabIds: ['moeder', 'bellen', 'gisteren'],
  },
  {
    id: 'sn_homework',
    solution: 'Ik heb mijn huiswerk gemaakt.',
    english: 'I have done my homework.',
    focus: 'hebben + past participle with ge- at the end.',
    topicId: 'perfect-tense',
    level: 'A2',
    note: 'Regular past participle: ge + stem + t (maken → gemaakt).',
    vocabIds: ['maken'],
  },
  ...moreSentenceSeeds,
];

/* ---------------------------------------------------------------- scenarios */

export const scenarioSeeds: ScenarioSeed[] = [
  {
    id: 'sc_arrive',
    prompt: 'The train rolls into the station and stops. What is happening?',
    before: { glyph: '🚆', palette: 4 },
    after: { glyph: '🛤️', palette: 5 },
    options: ['aankomen', 'vertrekken', 'overstappen', 'instappen'],
    answer: 'aankomen',
    level: 'A2',
    topicId: 'separable-verbs',
    vocabIds: ['aankomen', 'trein'],
    hint: 'The journey ends here — the opposite of leaving.',
    explanation:
      '"Aankomen" means to arrive: "De trein komt aan." Its prefix "aan" splits off in a main clause. "Vertrekken" is the opposite: to depart.',
  },
  {
    id: 'sc_depart',
    prompt: 'The doors close, the whistle sounds and the train leaves the platform. What is happening?',
    before: { glyph: '🚉', palette: 4 },
    after: { glyph: '💨', palette: 6 },
    options: ['vertrekken', 'aankomen', 'binnengaan', 'blijven'],
    answer: 'vertrekken',
    level: 'A2',
    topicId: 'separable-verbs',
    vocabIds: ['vertrekken', 'trein'],
    hint: 'The train starts its journey — the opposite of arriving.',
    explanation:
      '"Vertrekken" means to depart: "De trein vertrekt om 10 uur." Unlike aankomen, it is not separable.',
  },
  {
    id: 'sc_board_train',
    prompt: 'You are on the platform, the doors open and you step into the train. What are you doing?',
    before: { glyph: '🚉', palette: 3 },
    after: { glyph: '🚪', palette: 7 },
    options: ['instappen', 'uitstappen', 'overstappen', 'weggaan'],
    answer: 'instappen',
    level: 'A2',
    topicId: 'separable-verbs',
    vocabIds: ['instappen', 'trein'],
    hint: 'Step into the vehicle.',
    explanation:
      '"Instappen" = to get in/on (train, bus, car). "Uitstappen" is to get out. Both split: "Ik stap in."',
  },
  {
    id: 'sc_change',
    prompt: 'You get off one train and walk to another platform to continue your journey. What are you doing?',
    before: { glyph: '🚆', palette: 5 },
    after: { glyph: '🔁', palette: 2 },
    options: ['overstappen', 'instappen', 'aankomen', 'opstaan'],
    answer: 'overstappen',
    level: 'A2',
    topicId: 'separable-verbs',
    vocabIds: ['overstappen', 'perron'],
    hint: 'You change from one train to another at the same station.',
    explanation:
      '"Overstappen" = to change trains/buses. "U moet in Utrecht overstappen" is a sentence you will hear on Dutch trains.',
  },
  {
    id: 'sc_enter_shop',
    prompt: 'You open the door and walk into a shop. What are you doing?',
    before: { glyph: '🚪', palette: 1 },
    after: { glyph: '🏪', palette: 6 },
    options: ['binnengaan', 'weggaan', 'uitstappen', 'vertrekken'],
    answer: 'binnengaan',
    level: 'A2',
    topicId: 'separable-verbs',
    vocabIds: ['binnengaan', 'winkel'],
    hint: 'Going in, not out.',
    explanation:
      '"Binnengaan" = to go inside: "Hij gaat de winkel binnen." The opposite is "weggaan" (to leave) or "naar buiten gaan".',
  },
  {
    id: 'sc_leave_house',
    prompt: 'You put on your coat, open the front door and leave. What are you doing?',
    before: { glyph: '🧥', palette: 0 },
    after: { glyph: '🚶', palette: 3 },
    options: ['weggaan', 'binnengaan', 'opstaan', 'blijven'],
    answer: 'weggaan',
    level: 'A2',
    topicId: 'separable-verbs',
    vocabIds: ['weggaan', 'huis'],
    hint: 'Leaving a place.',
    explanation:
      '"Weggaan" = to go away/leave. "Ik ga nu weg" is what you say when you head out. In a main clause the prefix "weg" goes to the end.',
  },
  {
    id: 'sc_put_on',
    prompt: 'It is cold outside, so you pick up your jacket and put it on. What are you doing?',
    before: { glyph: '🧥', palette: 2 },
    after: { glyph: '🧍', palette: 4 },
    options: ['aantrekken', 'uittrekken', 'opstaan', 'meenemen'],
    answer: 'aantrekken',
    level: 'A1',
    topicId: 'separable-verbs',
    vocabIds: ['aantrekken', 'jas'],
    hint: 'Getting clothes onto your body.',
    explanation:
      '"Aantrekken" = to put on. The opposite is "uittrekken" (to take off). Both are separable: "Ik trek mijn jas aan."',
  },
  {
    id: 'sc_take_off',
    prompt: 'You come home, it is warm inside, so you remove your jacket. What are you doing?',
    before: { glyph: '🧍', palette: 6 },
    after: { glyph: '🧥', palette: 1 },
    options: ['uittrekken', 'aantrekken', 'binnengaan', 'uitstappen'],
    answer: 'uittrekken',
    level: 'A1',
    topicId: 'separable-verbs',
    vocabIds: ['uittrekken', 'jas'],
    hint: 'The opposite of putting clothes on.',
    explanation:
      '"Uittrekken" = to take off: "Hij trekt zijn schoenen uit." For a whole outfit you can say "zich uitkleden" (to undress).',
  },
  {
    id: 'sc_wake_up',
    prompt: 'The alarm rings at 6:30. You get out of bed. What are you doing?',
    before: { glyph: '😴', palette: 7 },
    after: { glyph: '⏰', palette: 2 },
    options: ['opstaan', 'slapen', 'blijven', 'uitstappen'],
    answer: 'opstaan',
    level: 'A1',
    topicId: 'separable-verbs',
    vocabIds: ['opstaan', 'slapen'],
    hint: 'Getting out of bed in the morning.',
    explanation:
      '"Opstaan" = to get up: "Zij staat om zeven uur op." The opposite is "blijven liggen" (stay in bed) or "slapen".',
  },
  {
    id: 'sc_bring_bag',
    prompt: 'You leave for school and take your bag with you. What are you doing with the bag?',
    before: { glyph: '🎒', palette: 5 },
    after: { glyph: '🚶‍♀️', palette: 3 },
    options: ['meenemen', 'achterlaten', 'aantrekken', 'uittrekken'],
    answer: 'meenemen',
    level: 'A2',
    topicId: 'separable-verbs',
    vocabIds: ['meenemen', 'tas'],
    hint: 'Take it along with you.',
    explanation:
      '"Meenemen" = to take along: "Ik neem mijn tas mee." "Brengen" is to bring something to someone, "meenemen" is to carry it with you.',
  },
  {
    id: 'sc_come_back',
    prompt: 'After a long day you return home. What are you doing?',
    before: { glyph: '🏃', palette: 0 },
    after: { glyph: '🏠', palette: 4 },
    options: ['terugkomen', 'weggaan', 'vertrekken', 'binnengaan'],
    answer: 'terugkomen',
    level: 'A2',
    topicId: 'separable-verbs',
    vocabIds: ['terugkomen', 'huis'],
    hint: 'Coming back to where you started.',
    explanation:
      '"Terugkomen" = to come back: "Ik kom om zes uur terug." "Terug" means back, so the prefix tells you the direction.',
  },
  ...moreScenarioSeeds,
];

/* --------------------------------------------------------------- verb drills */

export const verbDrillSeeds: VerbDrillSeed[] = [
  {
    id: 'vd_gaan_ik',
    verbId: 'gaan',
    question: 'Ik ___ morgen naar Amsterdam.',
    answer: 'ga',
    label: 'present · ik',
    context: 'Talking about a plan for tomorrow.',
    grammar: 'The ik-form is the stem of the verb: gaan → ga.',
    explanation: 'For "ik" you use the bare stem without -t: ik ga.',
    level: 'A1',
    topicId: 'present-tense',
  },
  {
    id: 'vd_gaan_past',
    verbId: 'gaan',
    question: 'Gisteren ___ ik naar school.',
    answer: 'ging',
    label: 'past · ik',
    context: 'A memory of yesterday.',
    grammar: 'Gaan is irregular in the simple past: ging / gingen.',
    explanation: 'The verb is already in the past because of "gisteren": ging.',
    level: 'A1',
    topicId: 'past-tense',
  },
  {
    id: 'vd_blijven_past',
    verbId: 'blijven',
    question: 'Wij ___ gisteren thuis.',
    answer: 'bleven',
    label: 'past · wij',
    context: 'Staying home yesterday.',
    grammar: 'Blijven is strong: bleef / bleven.',
    explanation: 'Plural past of blijven is "bleven", with one long e sound written as ee in the singular.',
    level: 'A2',
    topicId: 'past-tense',
  },
  {
    id: 'vd_drinken_hij',
    verbId: 'drinken',
    question: 'Hij ___ elke dag koffie.',
    answer: 'drinkt',
    label: 'present · hij',
    context: 'A daily habit.',
    grammar: 'Stem + t for hij/zij: drink + t.',
    explanation: 'The stem "drink" plus -t gives "drinkt". Note the single k.',
    level: 'A1',
    topicId: 'present-tense',
  },
  {
    id: 'vd_hebben_ik',
    verbId: 'hebben',
    question: 'Ik ___ een broer en een zus.',
    answer: 'heb',
    label: 'present · ik',
    context: 'Introducing your family.',
    grammar: 'Hebben is irregular: ik heb, jij hebt, hij heeft.',
    explanation: 'The ik-form of hebben is "heb" — no -t.',
    level: 'A1',
    topicId: 'present-tense',
  },
  {
    id: 'vd_zijn_wij',
    verbId: 'zijn',
    question: 'Wij ___ vandaag thuis.',
    answer: 'zijn',
    label: 'present · wij',
    context: 'Saying where you are.',
    grammar: 'Zijn is irregular: ik ben, jij bent, hij is, wij zijn.',
    explanation: 'The plural form of zijn is the infinitive itself: wij zijn.',
    level: 'A1',
    topicId: 'present-tense',
  },
  {
    id: 'vd_uittrekken_perfect',
    verbId: 'uittrekken',
    question: 'Ik heb mijn jas ___.',
    answer: 'uitgetrokken',
    accept: ['uitgetrokken'],
    label: 'perfect · separable',
    context: 'You took off your jacket when you came home.',
    grammar: 'Separable past participle: uit + ge + trokken.',
    explanation:
      'The ge- sits inside the separable verb: uitgetrokken. In the sentence the whole participle goes to the end.',
    level: 'A2',
    topicId: 'perfect-tense',
  },
  {
    id: 'vd_opstaan_zij',
    verbId: 'opstaan',
    question: 'Zij ___ om zeven uur op.',
    answer: 'staat',
    label: 'present · separable',
    context: 'A morning routine.',
    grammar: 'Opstaan splits: zij staat … op.',
    explanation:
      'The prefix "op" is already at the end, so the blank only needs the finite form "staat".',
    level: 'A1',
    topicId: 'separable-verbs',
  },
  {
    id: 'vd_kopen_zij',
    verbId: 'kopen',
    question: 'Zij ___ een nieuwe fiets.',
    answer: 'koopt',
    label: 'present · zij',
    context: 'Buying something new.',
    grammar: 'Stem + t: koop + t.',
    explanation: 'For a singular third person you add -t to the stem: koopt.',
    level: 'A1',
    topicId: 'present-tense',
  },
  {
    id: 'vd_reizen_perfect',
    verbId: 'reizen',
    question: 'Wij zijn gisteren naar Utrecht ___.',
    answer: 'gereisd',
    accept: ['gereisd'],
    label: 'perfect · wij',
    context: 'A trip yesterday.',
    grammar: 'Reizen takes zijn and the participle ends in -d after a voiced stem.',
    explanation:
      'The stem "reis" ends in a voiced s sound (z), so the participle is "gereisd", not "gereist". Motion uses "zijn": wij zijn gereisd.',
    level: 'A2',
    topicId: 'perfect-tense',
  },
  {
    id: 'vd_aantrekken_modal',
    verbId: 'aantrekken',
    question: 'Ik wil mijn jas ___.',
    answer: 'aantrekken',
    label: 'modal · infinitive',
    context: 'You are about to leave.',
    grammar: 'After a modal the separable verb stays together as an infinitive.',
    explanation:
      'With "wil" the infinitive keeps its prefix: "wil … aantrekken". It only splits in a main clause without a modal.',
    level: 'A2',
    topicId: 'modals',
  },
  {
    id: 'vd_moeten_opstaan',
    verbId: 'opstaan',
    question: 'Wij moeten morgen vroeg ___.',
    answer: 'opstaan',
    label: 'modal · infinitive',
    context: 'An early start tomorrow.',
    grammar: 'Modal + infinitive at the end, prefix attached.',
    explanation: 'After "moeten" the whole infinitive "opstaan" moves to the end.',
    level: 'A2',
    topicId: 'modals',
  },
  {
    id: 'vd_eten_past',
    verbId: 'eten',
    question: 'Wij ___ gisteren pasta.',
    answer: 'aten',
    label: 'past · wij',
    context: 'Dinner yesterday.',
    grammar: 'Eten is strong: at / aten.',
    explanation: 'The plural past of eten is "aten" — one t, long a sound.',
    level: 'A2',
    topicId: 'past-tense',
  },
  {
    id: 'vd_nemen_hij',
    verbId: 'nemen',
    question: 'Hij ___ de trein van acht uur.',
    answer: 'neemt',
    label: 'present · hij',
    context: 'Choosing a train.',
    grammar: 'Nemen is irregular in the present: neem / neemt.',
    explanation: 'The hij-form is "neemt" (stem neem + t, written with one m before t).',
    level: 'A1',
    topicId: 'present-tense',
  },
  {
    id: 'vd_geven_jij',
    verbId: 'geven',
    question: '___ je mij het boek?',
    answer: 'Geef',
    accept: ['Geef', 'geef'],
    label: 'question · jij',
    context: 'Asking someone to hand you something.',
    grammar: 'Inversion with je/jij: the -t disappears, so geef je.',
    explanation:
      'In a question the verb comes before "je", and then the -t is dropped: "Geef je…?" instead of "Geeft je…".',
    level: 'A2',
    topicId: 'questions',
  },
];
