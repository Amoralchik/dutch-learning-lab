import type { CurriculumModule, CurriculumRule, ExerciseDef } from '../types';
import { choice, exerciseFactory, fixedChoice, free, generated, match, sort, text, tokens } from '../helpers';
import {
  perfectumTable,
  printedPatterns,
  PATTERNS_INTRO,
  SOURCE_PATTERNS,
  SOURCE_PERFECTUM_TABLE,
  SOURCE_SPECIAL_VERBS,
  SOURCE_WHITEBOARD,
  specialVerbByInfinitive,
  specialVerbList,
  whiteboardDrill,
  type PrintedPatternId,
} from '../workbook';
import { perfectumSentences } from '../../lessons';

const GEN = generated();

/* ------------------------------------------------------------------ module */

export const perfectumModule: CurriculumModule = {
  id: 'perfectum',
  order: 1,
  stage: 5,
  title: 'Verbs & Perfectum',
  dutchTitle: 'Verba & perfectum',
  icon: 'History',
  summary:
    'Talk about what happened: find the stam, build the participium, choose hebben or zijn and put the sentence together. Built on the workbook list of 54 speciale verba.',
  objectives: [
    'Find the stam of a regular verb, including spelling changes (maak, leef, reis).',
    'Build a regular participium with ge- + stam + t/d (’t kofschip).',
    'Recall the participium of the 54 speciale verba and recognise the vowel patterns ij → e, ie → o, i → o, e → o.',
    'Choose hebben or zijn as hulpwerkwoord.',
    'Put the hulpwerkwoord in second position and the participium at the end.',
    'Tell a short story about yesterday or last weekend in the perfectum.',
  ],
  topics: [
    {
      id: 'pf-t-stam',
      title: 'Stem and regular participle',
      dutchTitle: 'Stam & regelmatig participium',
      ruleIds: ['pf-stam', 'pf-regelmatig', 'pf-geen-ge'],
      vocabIds: ['werken', 'wonen', 'wandelen', 'koken', 'betalen', 'durven', 'blaffen', 'herhalen', 'gebruiken', 'kennen', 'praten'],
    },
    {
      id: 'pf-t-speciaal',
      title: 'Special verbs',
      dutchTitle: 'Speciale verba',
      ruleIds: ['pf-klinker', 'pf-ge-infinitief', 'pf-ocht-acht', 'pf-uit-het-hoofd'],
      vocabIds: specialVerbList.map((entry) => entry.infinitive),
    },
    {
      id: 'pf-t-hulp',
      title: 'Hebben or zijn',
      dutchTitle: 'Hebben of zijn',
      ruleIds: ['pf-hulpwerkwoord'],
      vocabIds: ['hebben', 'zijn', 'gaan', 'komen', 'blijven', 'vallen', 'vertrekken'],
    },
    {
      id: 'pf-t-zin',
      title: 'Perfectum in a sentence & storytelling',
      dutchTitle: 'Perfectum in de zin & vertellen',
      ruleIds: ['pf-zinsbouw'],
      vocabIds: ['doen', 'eten', 'kopen', 'gaan'],
    },
  ],
  path: [
    { id: 'infinitief', title: 'Infinitive → stem', dutchTitle: 'Infinitief → stam', description: 'Take -en off and fix the spelling.' },
    { id: 'participium', title: 'Stem → participle', dutchTitle: 'Stam → participium', description: 'ge- + stam + t/d, or the special form from the list.' },
    { id: 'hulpwerkwoord', title: 'Hebben or zijn', dutchTitle: 'Hebben / zijn', description: 'Pick the auxiliary and conjugate it.' },
    { id: 'zin', title: 'Complete sentence', dutchTitle: 'Complete zin', description: 'Auxiliary second, participle last — then tell a story.' },
  ],
  source: SOURCE_SPECIAL_VERBS,
};

/* ------------------------------------------------------------------- rules */

export const perfectumRules: CurriculumRule[] = [
  {
    id: 'pf-stam',
    moduleId: 'perfectum',
    topicId: 'pf-t-stam',
    title: 'The stem',
    dutchTerm: 'de stam',
    difficulty: 1,
    source: GEN,
    summary: 'Stam = infinitief − en, then keep the sound: maken → maak, bakken → bak, leven → leef, reizen → reis.',
    explanation: {
      rule: 'The stam is the infinitive without -en. The written form must keep the sound of the infinitive, so the spelling sometimes changes.',
      whenToUse: 'You need the stam for ik-forms in the present (ik werk) and to build a regular participium (ge + stam + t/d).',
      howToConstruct: [
        'Take -en off: werken → werk.',
        'Long vowel in an open syllable? Write it double: maken → maak, wonen → woon.',
        'Double consonant at the end? Write one: bakken → bak, blaffen → blaf.',
        'v becomes f and z becomes s at the end: leven → leef, reizen → reis.',
      ],
      examples: [
        { nl: 'werken → werk', en: 'to work → (I) work' },
        { nl: 'maken → maak', en: 'to make', note: 'Open syllable ma- has a long a: write aa.' },
        { nl: 'durven → durf', en: 'to dare', note: 'v → f at the end of the stam.' },
        { nl: 'praten → praat', en: 'to talk' },
      ],
      commonMistakes: ['“maakt” as the stam — the -t is the hij-ending, not part of the stam.', '“lev” for leven: v never ends a Dutch word, write leef.'],
      exceptions: ['gaan, staan, slaan, zien, doen: the stam is ga, sta, sla, zie, doe.'],
      relatedRuleIds: ['pf-regelmatig'],
      grammarTopicIds: ['present-tense'],
    },
  },
  {
    id: 'pf-regelmatig',
    moduleId: 'perfectum',
    topicId: 'pf-t-stam',
    title: 'Regular participle: ge + stam + t/d',
    dutchTerm: 'regelmatig participium (’t kofschip)',
    difficulty: 2,
    source: GEN,
    summary: 'ge + stam + t if the stam ends in a letter of ’t kofschip (t, k, f, s, ch, p), otherwise + d.',
    explanation: {
      rule: 'A regular participium is ge + stam + t or d. Use t when the last letter of the stam is in ’t kofschip (t, k, f, s, ch, p); otherwise use d.',
      whenToUse: 'For every regular (weak) verb in the perfectum.',
      howToConstruct: [
        'Find the stam: werken → werk.',
        'Check the last letter of the stam against ’t kofschip.',
        'k is in ’t kofschip → ge + werk + t = gewerkt.',
        'A stam that already ends in t or d gets nothing extra: praten → gepraat, antwoorden → geantwoord.',
      ],
      examples: [
        { nl: 'Ik heb hard gewerkt.', en: 'I worked hard.', note: 'werk ends in k → t' },
        { nl: 'Wij hebben in Gent gewoond.', en: 'We lived in Ghent.', note: 'woon ends in n → d' },
        { nl: 'De hond heeft geblaft.', en: 'The dog barked.', note: 'blaf ends in f → t' },
        { nl: 'U hebt het gedurfd.', en: 'You dared to do it.', note: 'Look at the infinitive: durven has v, not f → d' },
      ],
      commonMistakes: [
        '“gedurft”, “geleeft”: the f in the stam came from a v, so the ending is d (gedurfd, geleefd).',
        '“gepraatt”: never double the t.',
      ],
      exceptions: ['v → f and z → s verbs take d: leven → geleefd, reizen → gereisd.'],
      relatedRuleIds: ['pf-stam', 'pf-geen-ge'],
      grammarTopicIds: ['perfect-tense'],
    },
  },
  {
    id: 'pf-geen-ge',
    moduleId: 'perfectum',
    topicId: 'pf-t-stam',
    title: 'No ge- after be-, ge-, her-, ver-, ont-, er-',
    dutchTerm: 'onscheidbare voorvoegsels',
    difficulty: 2,
    source: generated('Examples bezocht, begrepen, begonnen, verkocht, vergeten, verstaan, vertrokken and opgestaan are from the workbook list.'),
    summary: 'Verbs starting with be-, ge-, her-, ver-, ont- or er- get no extra ge-: betaald, gebruikt, herhaald, verkocht. Separable verbs put ge- in the middle: opgestaan.',
    explanation: {
      rule: 'When a verb already starts with an unstressed prefix (be-, ge-, her-, ver-, ont-, er-), the participium does not get ge-. A separable verb (op-, uit-, mee-…) puts ge- between the prefix and the verb.',
      whenToUse: 'Every time you build the participium of a verb with a prefix.',
      howToConstruct: [
        'Is the first part be-, ge-, her-, ver-, ont- or er-? Then no ge-: betalen → betaald.',
        'Is it a separable prefix like op-, uit-, mee-, af-? Then prefix + ge + rest: opruimen → opgeruimd.',
      ],
      examples: [
        { nl: 'Ik heb al betaald.', en: 'I have already paid.' },
        { nl: 'Hij heeft mijn fiets gebruikt.', en: 'He used my bike.' },
        { nl: 'Wij hebben de kamer opgeruimd.', en: 'We tidied up the room.' },
        { nl: 'Ik ben om zeven uur opgestaan.', en: 'I got up at seven.' },
      ],
      commonMistakes: ['“gebetaald”, “geverkocht”: no ge- before be-/ver-.', '“geopruimd”: ge- goes inside a separable verb.'],
      exceptions: [],
      relatedRuleIds: ['pf-regelmatig'],
      grammarTopicIds: ['separable-verbs'],
    },
  },
  {
    id: 'pf-klinker',
    moduleId: 'perfectum',
    topicId: 'pf-t-speciaal',
    title: 'Vowel change: ij → e, ie → o, i → o, e → o',
    dutchTerm: 'speciaal participium (klinkerwisseling)',
    difficulty: 2,
    source: SOURCE_PATTERNS,
    summary: `${PATTERNS_INTRO} ij → e (kijken → gekeken), ie → o (kiezen → gekozen), i → o (drinken → gedronken), e → o (helpen → geholpen).`,
    explanation: {
      rule: 'Many special verbs change their vowel in the participium and end in -en. The workbook groups them by the vowel change.',
      whenToUse: 'With the speciale verba from the list; regular verbs never change their vowel.',
      howToConstruct: [
        'Recognise the vowel of the infinitive: ij, ie, i or e.',
        'ij → e: begrijpen → begrepen, kijken → gekeken.',
        'ie → o: kiezen → gekozen, vliegen → gevlogen.',
        'i → o: beginnen → begonnen, drinken → gedronken.',
        'e → o: helpen → geholpen, zwemmen → gezwommen.',
      ],
      examples: [
        { nl: 'Ik heb de rode appel gekozen.', en: 'I chose the red apple.', note: 'Workbook p. 15, nr. 18' },
        { nl: 'De vrouw heeft een flesje cola gedronken.', en: 'The woman drank a small bottle of cola.', note: 'Workbook p. 14, nr. 11' },
        { nl: 'Het meisje heeft de oude vrouw geholpen.', en: 'The girl helped the old woman.', note: 'Workbook p. 15, nr. 17' },
        { nl: 'Ze hebben gisteren naar de tv gekeken.', en: 'They watched TV yesterday.', note: 'Workbook p. 15, nr. 19' },
      ],
      commonMistakes: ['“gekijkt”, “gedrinkt”: special verbs do not take ge + stam + t.', '“gekiezen”: the vowel changes, ie → o.'],
      exceptions: [
        'Only verbs on the list change their vowel. A verb that is not on the list is regular: fietsen → gefietst, wandelen → gewandeld.',
        'winnen (gewonnen) and vechten (gevochten) follow the pattern but are not printed in the pattern table.',
      ],
      relatedRuleIds: ['pf-ge-infinitief', 'pf-ocht-acht', 'pf-uit-het-hoofd'],
      grammarTopicIds: ['perfect-tense'],
    },
  },
  {
    id: 'pf-ge-infinitief',
    moduleId: 'perfectum',
    topicId: 'pf-t-speciaal',
    title: 'ge + infinitive',
    dutchTerm: 'ge + infinitief',
    difficulty: 1,
    source: SOURCE_PATTERNS,
    summary: 'Some special verbs simply add ge- to the whole infinitive: bakken → gebakken, komen → gekomen, zien → gezien.',
    explanation: {
      rule: 'For this group the participium is ge + the complete infinitive, with no vowel change.',
      whenToUse: 'With the 15 verbs in the “ge + infinitief” column.',
      howToConstruct: ['Write ge-.', 'Add the infinitive unchanged: lachen → gelachen.'],
      examples: [
        { nl: 'De kinderen zijn naar school gegaan.', en: 'The children went to school.', note: 'Workbook p. 14, nr. 13' },
        { nl: 'Sofie heeft het schilderij aan de muur gehangen.', en: 'Sofie hung the painting on the wall.', note: 'Workbook p. 14, nr. 15' },
        { nl: 'De kinderen hebben de hele avond gelachen.', en: 'The children laughed all evening.', note: 'Workbook p. 15, nr. 23' },
      ],
      commonMistakes: ['“gelacht”: lachen is on the list — gelachen.', '“gedraagd”: dragen → gedragen.'],
      exceptions: ['gaan, staan, zien: the infinitive is short, but the rule still holds — gegaan, gestaan, gezien.'],
      relatedRuleIds: ['pf-klinker'],
      grammarTopicIds: ['perfect-tense'],
    },
  },
  {
    id: 'pf-ocht-acht',
    moduleId: 'perfectum',
    topicId: 'pf-t-speciaal',
    title: 'Last letters -ocht / -acht',
    dutchTerm: 'laatste letters: -ocht / -acht',
    difficulty: 2,
    source: SOURCE_PATTERNS,
    summary: 'bezoeken → bezocht, brengen → gebracht, denken → gedacht, kopen → gekocht, verkopen → verkocht, zoeken → gezocht.',
    explanation: {
      rule: 'Six verbs from the list end in -ocht or -acht in the participium.',
      whenToUse: 'With bezoeken, brengen, denken, kopen, verkopen and zoeken.',
      howToConstruct: [
        'zoeken, kopen and their compounds → -ocht: gezocht, gekocht, verkocht, bezocht.',
        'brengen and denken → -acht: gebracht, gedacht.',
        'No ge- for bezoeken and verkopen (be-, ver-).',
      ],
      examples: [
        { nl: 'Hij heeft een nieuwe auto gekocht.', en: 'He bought a new car.', note: 'Workbook p. 15, nr. 21' },
        { nl: 'Wij hebben het museum bezocht.', en: 'We visited the museum.' },
      ],
      commonMistakes: ['“gekoopt”, “gedenkt”, “gebrengd”.', '“gebezocht”: be- verbs get no ge-.'],
      exceptions: [],
      relatedRuleIds: ['pf-geen-ge', 'pf-klinker'],
      grammarTopicIds: ['perfect-tense'],
    },
  },
  {
    id: 'pf-uit-het-hoofd',
    moduleId: 'perfectum',
    topicId: 'pf-t-speciaal',
    title: 'Learn by heart',
    dutchTerm: 'uit het hoofd leren',
    difficulty: 3,
    source: SOURCE_SPECIAL_VERBS,
    reviewNote: 'These verbs are on the list but in no column of the pattern table.',
    summary: 'doen → gedaan, eten → gegeten, hebben → gehad, liggen → gelegen, zijn → geweest, zitten → gezeten, vergeten → vergeten, verstaan → verstaan, opstaan → opgestaan.',
    explanation: {
      rule: 'Some verbs on the list follow no pattern from the table. Learn them as a pair: infinitief + participium (+ hulpwerkwoord).',
      whenToUse: 'These are among the most frequent verbs, so you will need them every day.',
      howToConstruct: ['Learn the three forms together: zijn — geweest — zijn.', 'Say them aloud in a full sentence: Ik ben ziek geweest.'],
      examples: [
        { nl: 'Ik heb veel boodschappen gedaan.', en: 'I did a lot of shopping.', note: 'Workbook p. 14, nr. 9' },
        { nl: 'Hij heeft een hond gehad.', en: 'He had a dog.', note: 'Workbook p. 14, nr. 16' },
        { nl: 'Zij heeft een hamburger gegeten.', en: 'She ate a hamburger.', note: 'Workbook p. 14, nr. 12' },
      ],
      commonMistakes: ['“gezijnd”, “gehebt”, “geëet”.'],
      exceptions: ['vergeten and verstaan keep the infinitive form, without ge-.'],
      relatedRuleIds: ['pf-klinker', 'pf-hulpwerkwoord'],
      grammarTopicIds: ['perfect-tense'],
    },
  },
  {
    id: 'pf-hulpwerkwoord',
    moduleId: 'perfectum',
    topicId: 'pf-t-hulp',
    title: 'Hebben or zijn',
    dutchTerm: 'hulpwerkwoord: hebben / zijn',
    difficulty: 2,
    source: SOURCE_SPECIAL_VERBS,
    reviewNote: 'The list prints the auxiliary per verb; the explanation of when to use zijn is written by the app.',
    summary: 'Most verbs take hebben. Zijn is for movement to a place and change of state (gaan, komen, vallen, sterven) and for zijn and blijven.',
    explanation: {
      rule: 'The perfectum is hebben/zijn + participium. Most verbs use hebben. A verb that expresses a change of place or state uses zijn.',
      whenToUse: 'Every perfectum sentence needs one of the two. The list of speciale verba says which one.',
      howToConstruct: [
        'Look the verb up: does the list say (zijn)? Use zijn.',
        'Conjugate the auxiliary for the subject: ik heb / ben, jij hebt / bent, hij heeft / is, wij hebben / zijn.',
        'Verbs printed (hebben/zijn) — lopen, rijden, vliegen, zwemmen — take zijn with a destination and hebben for the activity itself.',
      ],
      examples: [
        { nl: 'De man is om 18.00 u thuis gekomen.', en: 'The man came home at 6 pm.', note: 'Workbook p. 15, nr. 20 — komen (zijn)' },
        { nl: 'Ik heb een cadeautje aan mijn broer gegeven.', en: 'I gave my brother a present.', note: 'Workbook p. 14, nr. 14 — geven (hebben)' },
        { nl: 'Ik ben naar het strand gezwommen.', en: 'I swam to the beach.', note: 'Destination → zijn' },
        { nl: 'Ik heb een uur gezwommen.', en: 'I swam for an hour.', note: 'Activity → hebben' },
      ],
      commonMistakes: ['“Ik heb naar huis gegaan”: gaan takes zijn.', '“Hij heeft gevallen”: vallen takes zijn.'],
      exceptions: ['vergeten: zijn (soms hebben), as printed on the list.', 'beginnen takes zijn: De film is begonnen.'],
      relatedRuleIds: ['pf-zinsbouw'],
      grammarTopicIds: ['perfect-tense'],
    },
  },
  {
    id: 'pf-zinsbouw',
    moduleId: 'perfectum',
    topicId: 'pf-t-zin',
    title: 'Perfectum word order',
    dutchTerm: 'perfectum: zinsbouw',
    difficulty: 2,
    source: SOURCE_PERFECTUM_TABLE,
    summary: 'Presens → perfectum: the conjugated verb becomes a form of hebben/zijn in position 2, and the participium goes to the very end.',
    explanation: {
      rule: 'In a main clause the conjugated hulpwerkwoord stands in second position and the participium closes the sentence. Everything else stays in between.',
      whenToUse: 'Whenever you tell what happened (gisteren, vorige week, al, net).',
      howToConstruct: [
        'Start from the presens: Ik doe veel boodschappen.',
        'Replace the verb with hebben/zijn, conjugated for the subject: Ik heb …',
        'Put the participium at the end: Ik heb veel boodschappen gedaan.',
        'With inversion the subject moves behind the auxiliary: Gisteren heb ik veel boodschappen gedaan.',
      ],
      examples: [
        { nl: 'Mijn dochter heeft een dik boek gelezen.', en: 'My daughter has read a thick book.', note: 'Workbook p. 15, nr. 24' },
        { nl: 'Mijn broer heeft een cadeautje gekregen.', en: 'My brother got a present.', note: 'Workbook p. 15, nr. 22' },
        { nl: 'Gisteren ben ik naar de markt gegaan.', en: 'Yesterday I went to the market.' },
      ],
      commonMistakes: ['“Hij heeft gekocht een auto”: the participium goes to the end.', 'Forgetting to make the auxiliary plural: “Ze heeft gekeken” for “Ze kijken”.'],
      exceptions: ['In a subordinate clause both verbs go to the end: …omdat ik een auto heb gekocht.'],
      relatedRuleIds: ['pf-hulpwerkwoord'],
      grammarTopicIds: ['perfect-tense', 'word-order', 'inversion'],
    },
  },
];

/* ------------------------------------------------------------- exercises */

const make = exerciseFactory('perfectum', GEN);

function auxForm(aux: 'hebben' | 'zijn', pronoun: string): string[] {
  const p = pronoun.replace(' pl.', '');
  if (aux === 'zijn') {
    if (p === 'ik') return ['ben'];
    if (p === 'jij' || p === 'u') return ['bent'];
    if (p === 'hij' || p === 'zij sg') return ['is'];
    return ['zijn'];
  }
  if (p === 'ik') return ['heb'];
  if (p === 'jij') return ['hebt'];
  if (p === 'u') return ['hebt', 'heeft'];
  if (p === 'hij') return ['heeft'];
  return ['hebben'];
}

interface RegularVerb {
  inf: string;
  stam: string;
  participle: string;
  aux: 'hebben' | 'zijn';
  note?: string;
  difficulty: 1 | 2 | 3;
}

const regularVerbs: RegularVerb[] = [
  { inf: 'werken', stam: 'werk', participle: 'gewerkt', aux: 'hebben', difficulty: 1 },
  { inf: 'koken', stam: 'kook', participle: 'gekookt', aux: 'hebben', note: 'Open syllable ko- → write oo.', difficulty: 1 },
  { inf: 'wonen', stam: 'woon', participle: 'gewoond', aux: 'hebben', note: 'Open syllable wo- → write oo.', difficulty: 1 },
  { inf: 'wandelen', stam: 'wandel', participle: 'gewandeld', aux: 'hebben', difficulty: 1 },
  { inf: 'praten', stam: 'praat', participle: 'gepraat', aux: 'hebben', note: 'Stam ends in t: no extra t.', difficulty: 2 },
  { inf: 'kennen', stam: 'ken', participle: 'gekend', aux: 'hebben', note: 'Double n → one n.', difficulty: 1 },
  { inf: 'blaffen', stam: 'blaf', participle: 'geblaft', aux: 'hebben', note: 'Double f → one f.', difficulty: 2 },
  { inf: 'durven', stam: 'durf', participle: 'gedurfd', aux: 'hebben', note: 'v → f in the stam, but the ending is d.', difficulty: 3 },
  { inf: 'betalen', stam: 'betaal', participle: 'betaald', aux: 'hebben', note: 'be- → no ge-.', difficulty: 2 },
  { inf: 'herhalen', stam: 'herhaal', participle: 'herhaald', aux: 'hebben', note: 'her- → no ge-.', difficulty: 2 },
  { inf: 'gebruiken', stam: 'gebruik', participle: 'gebruikt', aux: 'hebben', note: 'ge- already there → no extra ge-.', difficulty: 2 },
  { inf: 'maken', stam: 'maak', participle: 'gemaakt', aux: 'hebben', difficulty: 1 },
  { inf: 'leven', stam: 'leef', participle: 'geleefd', aux: 'hebben', note: 'v → f in the stam, ending d.', difficulty: 3 },
  { inf: 'reizen', stam: 'reis', participle: 'gereisd', aux: 'hebben', note: 'z → s in the stam, ending d.', difficulty: 3 },
  { inf: 'fietsen', stam: 'fiets', participle: 'gefietst', aux: 'hebben', difficulty: 2 },
  { inf: 'spelen', stam: 'speel', participle: 'gespeeld', aux: 'hebben', difficulty: 1 },
  { inf: 'stoppen', stam: 'stop', participle: 'gestopt', aux: 'hebben', difficulty: 1 },
  { inf: 'antwoorden', stam: 'antwoord', participle: 'geantwoord', aux: 'hebben', note: 'Stam ends in d: no extra d.', difficulty: 3 },
];

/* Step 1 — infinitief → stam */
const stamExercises: ExerciseDef[] = regularVerbs.slice(0, 14).map((verb) =>
  make({
    id: `stam-${verb.inf}`,
    topicId: 'pf-t-stam',
    ruleId: 'pf-stam',
    stepId: 'infinitief',
    format: 'word-transformation',
    difficulty: verb.difficulty,
    prompt: 'Write the stam',
    question: `${verb.inf} → stam?`,
    questionLanguage: 'nl',
    answer: text(verb.stam),
    vocabIds: [verb.inf],
    hints: { context: 'Take -en off, then keep the sound.', grammar: 'Double the vowel in an open syllable, one consonant at the end, v → f, z → s.' },
    explanation: { whyCorrect: `${verb.inf} − en → ${verb.stam}.${verb.note ? ` ${verb.note}` : ''}` },
  }),
);

stamExercises.push(
  make({
    id: 'stam-choice-leven',
    topicId: 'pf-t-stam',
    ruleId: 'pf-stam',
    stepId: 'infinitief',
    format: 'multiple-choice',
    difficulty: 2,
    prompt: 'Choose the correct stam',
    question: 'leven → ?',
    questionLanguage: 'nl',
    answer: choice(['leef', 'lev', 'leev', 'leve'], 'leef', 'stam-leven'),
    vocabIds: [],
    explanation: { whyCorrect: 'Open syllable le- → ee, and v becomes f at the end: leef.' },
  }),
  make({
    id: 'stam-choice-zitten',
    topicId: 'pf-t-stam',
    ruleId: 'pf-stam',
    stepId: 'infinitief',
    format: 'multiple-choice',
    difficulty: 1,
    prompt: 'Choose the correct stam',
    question: 'zitten → ?',
    questionLanguage: 'nl',
    answer: choice(['zit', 'zitt', 'ziet', 'zitte'], 'zit', 'stam-zitten'),
    vocabIds: ['zitten'],
    explanation: { whyCorrect: 'Double tt → one t: zit.' },
  }),
);

/* Step 2 — participium */
const regularParticiple: ExerciseDef[] = regularVerbs.map((verb) =>
  make({
    id: `ppreg-${verb.inf}`,
    topicId: 'pf-t-stam',
    ruleId: verb.participle.startsWith('ge') && !verb.inf.startsWith('ge') ? 'pf-regelmatig' : 'pf-geen-ge',
    stepId: 'participium',
    format: 'word-transformation',
    difficulty: verb.difficulty,
    prompt: 'Write the participium',
    question: `${verb.inf} (stam: ${verb.stam}) → participium?`,
    questionLanguage: 'nl',
    answer: text(verb.participle),
    vocabIds: [verb.inf],
    hints: { context: '’t kofschip: t, k, f, s, ch, p → t. Otherwise d.' },
    explanation: { whyCorrect: `${verb.stam} → ${verb.participle}.${verb.note ? ` ${verb.note}` : ''}` },
  }),
);

const kofschipSort = make({
  id: 'kofschip-sort',
  topicId: 'pf-t-stam',
  ruleId: 'pf-regelmatig',
  stepId: 'participium',
  format: 'drag-drop',
  difficulty: 2,
  prompt: 'Drag each verb to its ending',
  question: 'Does the participium end in -t or -d?',
  questionLanguage: 'en',
  answer: sort(
    [
      ['werken', 0],
      ['koken', 0],
      ['fietsen', 0],
      ['stoppen', 0],
      ['wonen', 1],
      ['spelen', 1],
      ['durven', 1],
      ['reizen', 1],
    ],
    ['ge…t', 'ge…d'],
    'kofschip',
  ),
  vocabIds: ['werken', 'koken', 'wonen', 'durven'],
  explanation: {
    whyCorrect: 'werk, kook, fiets, stop end in ’t kofschip letters → t. woon, speel → d. durven and reizen: the infinitive has v/z, so → d (gedurfd, gereisd).',
  },
});

function difficultyForSpecial(infinitive: string): 1 | 2 | 3 {
  const pattern = printedPatterns.find((entry) => entry.verbs.includes(infinitive));
  if (!pattern) return 3;
  return pattern.id === 'ge-infinitief' ? 1 : 2;
}

function ruleForSpecial(infinitive: string): string {
  const pattern = printedPatterns.find((entry) => entry.verbs.includes(infinitive));
  if (!pattern) return infinitive === 'winnen' || infinitive === 'vechten' ? 'pf-klinker' : 'pf-uit-het-hoofd';
  if (pattern.id === 'ge-infinitief') return 'pf-ge-infinitief';
  if (pattern.id === 'ocht-acht') return 'pf-ocht-acht';
  return 'pf-klinker';
}

const specialParticiple: ExerciseDef[] = specialVerbList.map((entry) =>
  make({
    id: `ppspec-${entry.infinitive}`,
    topicId: 'pf-t-speciaal',
    ruleId: ruleForSpecial(entry.infinitive),
    stepId: 'participium',
    format: 'word-transformation',
    difficulty: difficultyForSpecial(entry.infinitive),
    source: SOURCE_SPECIAL_VERBS,
    sourceItem: `nr. ${entry.nr}`,
    prompt: 'Write the participium',
    question: `${entry.infinitive} → participium?`,
    questionLanguage: 'nl',
    answer: text(entry.participle),
    vocabIds: [entry.infinitive],
    hints: { context: 'This verb is on the list of speciale verba.' },
    explanation: { whyCorrect: `Lijst speciale verba nr. ${entry.nr}: ${entry.infinitive} → ${entry.participle} (${entry.auxiliary}).` },
  }),
);

const patternMatches: ExerciseDef[] = printedPatterns.map((pattern) => {
  const verbs = pattern.verbs.slice(0, 6);
  return make({
    id: `match-${pattern.id}`,
    topicId: 'pf-t-speciaal',
    ruleId: pattern.id === 'ge-infinitief' ? 'pf-ge-infinitief' : pattern.id === 'ocht-acht' ? 'pf-ocht-acht' : 'pf-klinker',
    stepId: 'participium',
    format: 'matching-pairs',
    difficulty: pattern.id === 'ge-infinitief' ? 1 : 2,
    source: SOURCE_PATTERNS,
    sourceItem: pattern.heading,
    prompt: 'Match each infinitief with its participium',
    question: `Pattern: ${pattern.heading}`,
    questionLanguage: 'nl',
    answer: match(
      verbs.map((verb) => [verb, specialVerbByInfinitive.get(verb)?.participle ?? verb] as [string, string]),
      `pattern-${pattern.id}`,
    ),
    vocabIds: verbs,
    explanation: { whyCorrect: verbs.map((verb) => `${verb} → ${specialVerbByInfinitive.get(verb)?.participle}`).join(', ') },
  });
});

const vowelBuckets: PrintedPatternId[] = ['ij-e', 'ie-o', 'i-o', 'e-o'];
function vowelSort(id: string, verbs: string[], source = SOURCE_PATTERNS, needsReview?: string): ExerciseDef {
  return make({
    id,
    topicId: 'pf-t-speciaal',
    ruleId: 'pf-klinker',
    stepId: 'participium',
    format: 'drag-drop',
    difficulty: 2,
    source,
    needsReview,
    prompt: 'Drag each verb to its vowel pattern',
    question: 'Which vowel change happens in the participium?',
    questionLanguage: 'en',
    answer: sort(
      verbs.map((verb) => {
        const pattern = printedPatterns.find((entry) => entry.verbs.includes(verb));
        const index = pattern ? vowelBuckets.indexOf(pattern.id) : verb === 'winnen' ? 2 : 3;
        return [verb, index] as [string, number];
      }),
      ['ij → e', 'ie → o', 'i → o', 'e → o'],
      id,
    ),
    vocabIds: verbs,
    explanation: {
      whyCorrect: verbs.map((verb) => `${verb} → ${specialVerbByInfinitive.get(verb)?.participle}`).join(', '),
    },
  });
}

const patternSorts = [
  vowelSort('vowels-a', ['kijken', 'kiezen', 'drinken', 'helpen', 'schrijven', 'vliegen', 'zingen', 'spreken']),
  vowelSort('vowels-b', ['blijven', 'kiezen', 'beginnen', 'nemen', 'krijgen', 'vinden', 'zwemmen', 'rijden']),
  vowelSort('vowels-c', ['snijden', 'vliegen', 'winnen', 'vechten', 'strijken', 'breken'], generated(), undefined),
];

/* Step 3 — hebben / zijn */
const clearAux = specialVerbList.filter((entry) => entry.auxiliary === 'hebben' || entry.auxiliary === 'zijn');
const zijnVerbs = clearAux.filter((entry) => entry.auxiliary === 'zijn');

function auxSort(id: string, zijn: string[], hebben: string[]): ExerciseDef {
  return make({
    id,
    topicId: 'pf-t-hulp',
    ruleId: 'pf-hulpwerkwoord',
    stepId: 'hulpwerkwoord',
    format: 'drag-drop',
    difficulty: 2,
    source: SOURCE_SPECIAL_VERBS,
    prompt: 'Drag each verb to its hulpwerkwoord',
    question: 'Hebben or zijn in the perfectum?',
    questionLanguage: 'en',
    answer: sort(
      [...zijn.map((verb) => [verb, 1] as [string, number]), ...hebben.map((verb) => [verb, 0] as [string, number])],
      ['hebben', 'zijn'],
      id,
    ),
    vocabIds: [...zijn, ...hebben],
    explanation: { whyCorrect: `zijn: ${zijn.join(', ')}. hebben: ${hebben.join(', ')}.` },
  });
}

const auxSorts = [
  auxSort('aux-sort-a', ['gaan', 'komen', 'vallen', 'blijven'], ['eten', 'kopen', 'lezen', 'helpen']),
  auxSort('aux-sort-b', ['beginnen', 'sterven', 'vertrekken', 'opstaan'], ['drinken', 'slapen', 'zien', 'schrijven']),
  auxSort('aux-sort-c', ['zijn', 'scheiden', 'gaan', 'beginnen'], ['hebben', 'zitten', 'staan', 'liggen']),
];

const auxChoiceVerbs = [
  ...zijnVerbs.map((entry) => entry.infinitive),
  'staan', 'liggen', 'zitten', 'breken', 'hebben', 'eten',
  'lopen', 'rijden', 'vliegen', 'zwemmen', 'vergeten',
];
const auxChoices: ExerciseDef[] = auxChoiceVerbs.map((verb) => {
  const entry = specialVerbByInfinitive.get(verb)!;
  const both = entry.auxiliary === 'hebben/zijn' || entry.auxiliary === 'zijn (soms hebben)';
  const correct = both ? 'allebei' : entry.auxiliary;
  return make({
    id: `aux-choice-${verb}`,
    topicId: 'pf-t-hulp',
    ruleId: 'pf-hulpwerkwoord',
    stepId: 'hulpwerkwoord',
    format: 'multiple-choice',
    difficulty: both ? 3 : 2,
    source: SOURCE_SPECIAL_VERBS,
    sourceItem: `nr. ${entry.nr}`,
    prompt: 'Which hulpwerkwoord does the list give?',
    question: `${verb} → ${entry.participle}`,
    questionLanguage: 'nl',
    answer: fixedChoice(['hebben', 'zijn', 'allebei'], correct),
    vocabIds: [verb],
    explanation: {
      whyCorrect: `The list prints “${entry.participle} (${entry.auxiliary})”.`,
      exceptions: both ? ['zijn with a destination or change (Ik ben naar huis gelopen), hebben for the activity (Ik heb veel gelopen).'] : undefined,
    },
  });
});

const auxConjugation: Array<[string, string, string]> = [
  ['Wij ___ naar huis gegaan.', 'zijn', 'gaan → zijn; wij → zijn'],
  ['Jij ___ te laat gekomen.', 'bent', 'komen → zijn; jij → bent'],
  ['Mijn opa ___ in 2019 gestorven.', 'is', 'sterven → zijn; hij → is'],
  ['Ik ___ thuis gebleven.', 'ben', 'blijven → zijn; ik → ben'],
  ['Jullie ___ veel gelachen.', 'hebben', 'lachen → hebben; jullie → hebben'],
  ['Jij ___ de krant gelezen.', 'hebt', 'lezen → hebben; jij → hebt'],
  ['De film ___ om acht uur begonnen.', 'is', 'beginnen → zijn; de film = hij → is'],
  ['Ik ___ mijn sleutels gevonden.', 'heb', 'vinden → hebben; ik → heb'],
];
const auxFill: ExerciseDef[] = auxConjugation.map(([question, answer, why], index) =>
  make({
    id: `aux-fill-${index + 1}`,
    topicId: 'pf-t-hulp',
    ruleId: 'pf-hulpwerkwoord',
    stepId: 'hulpwerkwoord',
    format: 'fill-blank',
    difficulty: 2,
    prompt: 'Fill in the conjugated hulpwerkwoord',
    question,
    questionLanguage: 'nl',
    answer: text(answer),
    vocabIds: [answer === 'zijn' || answer === 'bent' || answer === 'is' || answer === 'ben' ? 'zijn' : 'hebben'],
    explanation: { whyCorrect: why },
  }),
);

/* Step 4 — complete sentence */
const tableFill: ExerciseDef[] = perfectumTable.map((row) =>
  make({
    id: `table-${row.nr}`,
    topicId: 'pf-t-zin',
    ruleId: 'pf-zinsbouw',
    stepId: 'zin',
    format: 'fill-blank',
    difficulty: row.auxiliary === 'zijn' || row.infinitive === 'kijken' ? 2 : 1,
    source: SOURCE_PERFECTUM_TABLE,
    sourceItem: `nr. ${row.nr} ${row.infinitive}`,
    prompt: 'Presens → perfectum: type both missing words',
    question: `${row.presens}\n${row.perfectumFrame}`,
    questionLanguage: 'nl',
    illustration: { glyph: row.picture, palette: row.nr % 8 },
    answer: text([`${row.blanks[0]} ${row.blanks[1]}`, `${row.blanks[0]}, ${row.blanks[1]}`], `${row.blanks[0]} … ${row.blanks[1]}`),
    vocabIds: [row.infinitive],
    hints: {
      context: `${row.infinitive} (${row.auxiliary}) — ${row.participle}`,
      grammar: 'Conjugate the hulpwerkwoord for the subject; the participium goes at the end.',
    },
    explanation: {
      whyCorrect: `${row.perfectumFrame.replace('___', row.blanks[0]).replace('___', row.blanks[1])}`,
      rule: `${row.infinitive} takes ${row.auxiliary} (workbook nr. ${row.nr}).`,
    },
  }),
);

const sentenceFor = (row: (typeof perfectumTable)[number]): string =>
  row.perfectumFrame.replace('___', row.blanks[0]).replace('___', row.blanks[1]);

const tableBuild: ExerciseDef[] = perfectumTable
  .filter((_, index) => index % 2 === 0)
  .map((row) =>
    make({
      id: `table-build-${row.nr}`,
      topicId: 'pf-t-zin',
      ruleId: 'pf-zinsbouw',
      stepId: 'zin',
      format: 'sentence-construction',
      difficulty: 2,
      source: SOURCE_PERFECTUM_TABLE,
      sourceItem: `nr. ${row.nr}`,
      prompt: 'Build the perfectum sentence',
      question: row.presens,
      questionLanguage: 'nl',
      answer: tokens(sentenceFor(row), `tb-${row.nr}`),
      vocabIds: [row.infinitive],
      hints: { context: 'Hulpwerkwoord in position 2, participium last.' },
      explanation: { whyCorrect: sentenceFor(row) },
    }),
  );

const tableInfinitives = new Set(perfectumTable.map((row) => row.infinitive));
const generatedSentences: ExerciseDef[] = perfectumSentences
  .filter((sentence) => !tableInfinitives.has(sentence.verbId))
  .map((sentence) => {
    const entry = specialVerbByInfinitive.get(sentence.verbId);
    return make({
      id: `gen-sentence-${sentence.verbId}`,
      topicId: 'pf-t-zin',
      ruleId: 'pf-zinsbouw',
      stepId: 'zin',
      format: 'word-transformation',
      difficulty: entry && entry.auxiliary !== 'hebben' ? 3 : 2,
      source: generated('Sentence written by the app: the workbook row for this verb was not photographed.'),
      prompt: 'Rewrite the sentence in the perfectum',
      question: sentence.present,
      questionLanguage: 'nl',
      answer: {
        mode: 'text',
        accept: [sentence.perfect, ...(sentence.accept ?? [])],
        display: sentence.perfect,
      },
      vocabIds: [sentence.verbId],
      hints: {
        translation: sentence.english,
        context: entry ? `${entry.infinitive} → ${entry.participle} (${entry.auxiliary})` : undefined,
      },
      explanation: { whyCorrect: sentence.perfect },
    });
  });

const drill: ExerciseDef[] = whiteboardDrill.map((item) => {
  const special = specialVerbByInfinitive.get(item.infinitive);
  const regular = regularVerbs.find((verb) => verb.inf === item.infinitive);
  const separable: Record<string, { participle: string; aux: 'hebben' | 'zijn' }> = {
    opruimen: { participle: 'opgeruimd', aux: 'hebben' },
    opstappen: { participle: 'opgestapt', aux: 'zijn' },
  };
  const participle = special?.participle ?? regular?.participle ?? separable[item.infinitive]?.participle ?? '';
  const aux: 'hebben' | 'zijn' =
    special?.auxiliary === 'zijn' ? 'zijn' : (separable[item.infinitive]?.aux ?? 'hebben');
  const pronoun = item.pronoun.replace(' pl.', '');
  const forms = auxForm(aux, item.pronoun);
  return make({
    id: `board-${item.nr}`,
    topicId: 'pf-t-zin',
    ruleId: 'pf-hulpwerkwoord',
    stepId: 'zin',
    format: 'verb-conjugation',
    difficulty: special ? 2 : 1,
    source: SOURCE_WHITEBOARD,
    sourceItem: `nr. ${item.nr}`,
    needsReview: item.nr === 15 || item.nr === 26 ? 'Handwriting on the board was hard to read.' : undefined,
    prompt: 'Put the verb in the perfectum for this person',
    question: `${item.infinitive} (${item.pronoun})`,
    questionLanguage: 'nl',
    answer: text(
      forms.map((form) => `${pronoun} ${form} ${participle}`),
      `${pronoun} ${forms[0]} ${participle}`,
    ),
    vocabIds: [item.infinitive],
    hints: { context: 'Write pronoun + hulpwerkwoord + participium.' },
    explanation: {
      whyCorrect: `${item.infinitive} → ${participle} (${aux}); ${pronoun} → ${forms.join(' / ')}.`,
    },
  });
});

const corrections: Array<[string, string, string, string]> = [
  ['Ik heb naar school gegaan.', 'Ik ben naar school gegaan.', 'pf-hulpwerkwoord', 'gaan takes zijn.'],
  ['Hij heeft gekocht een nieuwe auto.', 'Hij heeft een nieuwe auto gekocht.', 'pf-zinsbouw', 'The participium goes to the end.'],
  ['Wij hebben gisteren pizza gegeet.', 'Wij hebben gisteren pizza gegeten.', 'pf-uit-het-hoofd', 'eten → gegeten.'],
  ['Ik heb mijn oma gebezocht.', 'Ik heb mijn oma bezocht.', 'pf-geen-ge', 'be- verbs get no ge-.'],
  ['De trein heeft vertrokken.', 'De trein is vertrokken.', 'pf-hulpwerkwoord', 'vertrekken takes zijn (list nr. 44).'],
  ['Jij hebt de hele dag gewerkd.', 'Jij hebt de hele dag gewerkt.', 'pf-regelmatig', 'k is in ’t kofschip → t.'],
  ['De kinderen heeft naar de tv gekeken.', 'De kinderen hebben naar de tv gekeken.', 'pf-zinsbouw', 'de kinderen is plural → hebben.'],
  ['Zij heeft een brief geschrijft.', 'Zij heeft een brief geschreven.', 'pf-klinker', 'schrijven → geschreven (ij → e).'],
];
const correctionExercises: ExerciseDef[] = corrections.map(([wrong, right, ruleId, why], index) =>
  make({
    id: `correct-${index + 1}`,
    topicId: ruleId === 'pf-hulpwerkwoord' ? 'pf-t-hulp' : ruleId === 'pf-zinsbouw' ? 'pf-t-zin' : ruleId === 'pf-klinker' || ruleId === 'pf-uit-het-hoofd' ? 'pf-t-speciaal' : 'pf-t-stam',
    ruleId,
    stepId: 'zin',
    format: 'grammar-correction',
    difficulty: 2,
    prompt: 'This sentence has one mistake. Write it correctly.',
    question: wrong,
    questionLanguage: 'nl',
    answer: text(right),
    vocabIds: [],
    explanation: { whyCorrect: why },
  }),
);

const stories: ExerciseDef[] = [
  make({
    id: 'story-yesterday',
    topicId: 'pf-t-zin',
    ruleId: 'pf-zinsbouw',
    stepId: 'zin',
    format: 'contextual-production',
    difficulty: 2,
    prompt: 'Answer in one sentence in the perfectum',
    question: 'Wat heb je gisteren gegeten?',
    questionLanguage: 'nl',
    answer: free('Ik heb gisteren pasta gegeten.', ['heb', 'gegeten'], ['Ik heb gisteren pasta gegeten.', 'Gisteren heb ik pasta gegeten.']),
    vocabIds: ['eten'],
    hints: { context: 'Use heb + gegeten.', translation: 'What did you eat yesterday?' },
  }),
  make({
    id: 'story-weekend',
    topicId: 'pf-t-zin',
    ruleId: 'pf-hulpwerkwoord',
    stepId: 'zin',
    format: 'contextual-production',
    difficulty: 3,
    prompt: 'Tell a mini-story (2 sentences): use gaan and kopen',
    question: 'Wat heb je in het weekend gedaan?',
    questionLanguage: 'nl',
    answer: free(
      'Zaterdag ben ik naar de markt gegaan. Ik heb groenten gekocht.',
      ['gegaan', 'gekocht'],
      ['Zaterdag ben ik naar de markt gegaan. Ik heb groenten gekocht.'],
    ),
    vocabIds: ['gaan', 'kopen'],
    hints: { context: 'gaan → ben/is gegaan; kopen → heb/heeft gekocht.', translation: 'What did you do at the weekend?' },
  }),
  make({
    id: 'story-holiday',
    topicId: 'pf-t-zin',
    ruleId: 'pf-hulpwerkwoord',
    stepId: 'zin',
    format: 'contextual-production',
    difficulty: 3,
    prompt: 'Tell about a trip (2 sentences): use vliegen and zwemmen',
    question: 'Je bent op vakantie geweest. Vertel!',
    questionLanguage: 'nl',
    answer: free(
      'Ik ben naar Spanje gevlogen. Ik heb elke dag in de zee gezwommen.',
      ['gevlogen', 'gezwommen'],
    ),
    vocabIds: ['vliegen', 'zwemmen'],
    hints: { context: 'With a destination: ben gevlogen. The activity: heb gezwommen.' },
  }),
  make({
    id: 'story-morning',
    topicId: 'pf-t-zin',
    ruleId: 'pf-zinsbouw',
    stepId: 'zin',
    format: 'contextual-production',
    difficulty: 2,
    prompt: 'Describe your morning (2 sentences): use opstaan and drinken',
    question: 'Hoe was je ochtend?',
    questionLanguage: 'nl',
    answer: free('Ik ben om zeven uur opgestaan. Ik heb koffie gedronken.', ['opgestaan', 'gedronken']),
    vocabIds: ['opstaan', 'drinken'],
    hints: { context: 'opstaan → ben opgestaan; drinken → heb gedronken.' },
  }),
];

export const perfectumExercises: ExerciseDef[] = [
  ...stamExercises,
  ...regularParticiple,
  kofschipSort,
  ...specialParticiple,
  ...patternMatches,
  ...patternSorts,
  ...auxSorts,
  ...auxChoices,
  ...auxFill,
  ...tableFill,
  ...tableBuild,
  ...generatedSentences,
  ...drill,
  ...correctionExercises,
  ...stories,
];
