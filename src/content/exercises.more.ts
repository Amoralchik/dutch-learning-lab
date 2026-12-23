/**
 * Second batch of hand-written seeds. Same types as exercises.ts, written as
 * compact rows because sentence practice needs volume.
 */
import type { CEFRLevel } from './types';
import type { ScenarioSeed, SentenceSeed, SituationSeed, TranslationSeed } from './exercises';

/** What each topic trains, reused as the rule line of every row. */
const RULES: Record<string, string> = {
  'word-order': 'Main clause: the finite verb is second, and time comes before place.',
  inversion: 'When something else comes first, the verb stays second and the subject follows it.',
  questions: 'Yes/no questions start with the verb; otherwise question word + verb + subject.',
  negation: 'Use geen for an indefinite noun and niet for everything else.',
  'subordinate-clauses': 'After omdat, dat, als and wanneer the verb goes to the end of the clause.',
  'separable-verbs': 'In a main clause the prefix of a separable verb goes to the end.',
  modals: 'The modal verb is second and the infinitive goes to the end, without te.',
  prepositions: 'Prepositions are fixed: learn them with the phrase.',
  'perfect-tense': 'hebben or zijn is second and the past participle closes the sentence.',
  'past-tense': 'Simple past: stem + te(n) or de(n), or an irregular form.',
  'future-tense': 'gaan or zullen is second and the infinitive goes to the end.',
  comparison: 'Comparative + dan; even … als for equal things.',
  'object-pronouns': 'Object pronouns: me, je, hem, haar, ons, jullie, ze.',
  imperative: 'The imperative is the bare stem, at the start of the sentence.',
  'reflexive-verbs': 'The reflexive pronoun matches the subject: me, je, zich, ons, je, zich.',
  er: 'Er introduces something new, replaces a place, or stands in for a counted noun.',
  'om-te': 'om … te + infinitive gives a purpose; the infinitive comes last.',
};

/* --------------------------------------------------------------- sentences */

type SentenceRow = [
  id: string,
  topicId: string,
  level: CEFRLevel,
  solution: string,
  english: string,
  note: string,
  vocabIds: string[],
  alternatives?: string[],
];

const sentenceRows: SentenceRow[] = [
  ['wo_coffee', 'word-order', 'A1', 'Wij drinken elke ochtend koffie.', 'We drink coffee every morning.', 'The time phrase stands between the verb and the object.', ['drinken', 'koffie', 'ochtend'], ['Elke ochtend drinken wij koffie.']],
  ['wo_library', 'word-order', 'A1', 'Mijn zus werkt in de bibliotheek.', 'My sister works in the library.', 'Subject, verb, place.', ['zus', 'bibliotheek', 'werken']],
  ['wo_train', 'word-order', 'A1', 'Ik ga vandaag met de trein naar mijn werk.', 'I am taking the train to work today.', 'Time, then manner, then place.', ['trein', 'werk', 'vandaag'], ['Vandaag ga ik met de trein naar mijn werk.']],
  ['wo_children', 'word-order', 'A1', 'De kinderen spelen na school in het park.', 'The children play in the park after school.', 'Time (na school) before place (in het park).', ['kind', 'park', 'school'], ['Na school spelen de kinderen in het park.']],
  ['wo_dinner', 'word-order', 'A1', 'Mijn vader kookt vanavond in de keuken.', 'My father is cooking in the kitchen tonight.', 'Time before place.', ['vader', 'koken', 'keuken'], ['Vanavond kookt mijn vader in de keuken.']],
  ['inv_weekend', 'inversion', 'A2', 'In het weekend slapen wij lang.', 'At the weekend we sleep in.', 'In het weekend counts as one first element, so slapen is second.', ['weekend', 'slapen'], ['Wij slapen lang in het weekend.', 'Wij slapen in het weekend lang.']],
  ['inv_yesterday', 'inversion', 'A2', 'Gisteren was het erg koud.', 'Yesterday it was very cold.', 'was het, not het was, after gisteren.', ['gisteren', 'koud'], ['Het was gisteren erg koud.']],
  ['inv_sometimes', 'inversion', 'A2', 'Soms neem ik de bus naar het station.', 'Sometimes I take the bus to the station.', 'Soms first, so the subject follows the verb.', ['nemen', 'bus', 'station'], ['Ik neem soms de bus naar het station.']],
  ['q_open', 'questions', 'A1', 'Hoe laat gaat de winkel open?', 'What time does the shop open?', 'Hoe laat is one question phrase; the verb comes right after it.', ['winkel', 'tijd']],
  ['q_cost', 'questions', 'A1', 'Hoeveel kost deze jas?', 'How much does this coat cost?', 'De jas, so deze jas.', ['jas', 'duur']],
  ['q_station', 'questions', 'A1', 'Weet jij waar het station is?', 'Do you know where the station is?', 'In the indirect question the verb goes to the end: waar het station is.', ['station', 'weten']],
  ['q_siblings', 'questions', 'A1', 'Heb je broers of zussen?', 'Do you have any brothers or sisters?', 'heb je: no -t when je follows the verb.', ['broer', 'zus', 'hebben']],
  ['neg_meat', 'negation', 'A1', 'Mijn vriendin eet geen vlees.', 'My girlfriend does not eat meat.', 'Vlees is indefinite, so geen.', ['vriendin', 'vlees', 'eten']],
  ['neg_home', 'negation', 'A2', 'Hij is vandaag niet thuis.', 'He is not at home today.', 'niet comes before a place such as thuis.', ['thuis', 'niet', 'vandaag'], ['Vandaag is hij niet thuis.']],
  ['neg_understand', 'negation', 'A1', 'Ik begrijp de vraag niet.', 'I do not understand the question.', 'With a definite object niet goes to the end.', ['begrijpen', 'niet']],
  ['sub_late', 'subordinate-clauses', 'A2', 'Ik ben te laat omdat de trein vertraging heeft.', 'I am late because the train is delayed.', 'omdat sends heeft to the end.', ['trein', 'vertraging']],
  ['sub_think', 'subordinate-clauses', 'A2', 'Ik denk dat het morgen gaat regenen.', 'I think it is going to rain tomorrow.', 'dat opens the clause; both verbs stand at the end.', ['denken', 'regen', 'morgen']],
  ['sub_if', 'subordinate-clauses', 'A2', 'Als het mooi weer is gaan we naar het strand.', 'If the weather is nice we will go to the beach.', 'The als-clause is the first element, so the main clause starts with gaan.', ['weer', 'strand', 'mooi'], ['We gaan naar het strand als het mooi weer is.']],
  ['sep_shoes', 'separable-verbs', 'A2', 'De kinderen trekken hun schoenen uit.', 'The children take off their shoes.', 'uittrekken: uit closes the sentence.', ['uittrekken', 'schoen', 'kind']],
  ['sep_change', 'separable-verbs', 'A2', 'Wij stappen in Utrecht over.', 'We change trains in Utrecht.', 'overstappen: over goes to the end.', ['overstappen', 'trein'], ['In Utrecht stappen wij over.']],
  ['mod_leave', 'modals', 'A1', 'Ik moet morgen vroeg opstaan.', 'I have to get up early tomorrow.', 'After a modal the separable verb stays together: opstaan.', ['moeten', 'opstaan', 'morgen'], ['Morgen moet ik vroeg opstaan.']],
  ['mod_swim', 'modals', 'A1', 'Kan jouw dochter al zwemmen?', 'Can your daughter swim yet?', 'Modal first, infinitive last.', ['kunnen', 'dochter', 'zwemmen']],
  ['prep_lamp', 'prepositions', 'A1', 'De lamp hangt boven de tafel.', 'The lamp hangs above the table.', 'Hanging above without touching: boven.', ['lamp', 'tafel', 'boven', 'hangen']],
  ['pf_book', 'perfect-tense', 'A2', 'Heb je dat boek al gelezen?', 'Have you read that book yet?', 'Participle last: gelezen.', ['boek', 'lezen']],
  ['pf_gone', 'perfect-tense', 'A2', 'Zij is gisteren naar Amsterdam gegaan.', 'She went to Amsterdam yesterday.', 'gaan takes zijn: is … gegaan.', ['gaan', 'gisteren'], ['Gisteren is zij naar Amsterdam gegaan.']],
  ['fut_visit', 'future-tense', 'A2', 'Volgende week gaan we mijn oma bezoeken.', 'Next week we are going to visit my grandma.', 'gaan is second, bezoeken is last.', ['bezoeken', 'oma', 'week'], ['We gaan volgende week mijn oma bezoeken.']],
  ['cmp_bike', 'comparison', 'A2', 'De fiets is goedkoper dan de auto.', 'The bike is cheaper than the car.', 'Comparative + dan.', ['fiets', 'auto', 'goedkoop']],
  ['obj_call', 'object-pronouns', 'A1', 'Ik bel je morgen.', 'I will call you tomorrow.', 'The short pronoun follows the verb directly.', ['bellen', 'morgen'], ['Morgen bel ik je.']],
  ['obj_see', 'object-pronouns', 'A1', 'Wij zien hem elke dag op kantoor.', 'We see him at the office every day.', 'The object form of hij is hem.', ['zien', 'kantoor', 'dag'], ['Elke dag zien wij hem op kantoor.']],
  ['obj_give', 'object-pronouns', 'A1', 'Kun je me het boek geven?', 'Can you give me the book?', 'The person comes before the thing.', ['geven', 'boek', 'kunnen']],
  ['imp_wait', 'imperative', 'A1', 'Wacht hier op de bus.', 'Wait here for the bus.', 'wachten op: to wait for.', ['bus', 'op']],
  ['imp_umbrella', 'imperative', 'A1', 'Neem je jas mee naar buiten.', 'Take your coat outside with you.', 'meenemen splits: neem … mee.', ['meenemen', 'jas']],
  ['imp_look', 'imperative', 'A1', 'Kijk eerst naar de tekst.', 'Look at the text first.', 'kijken naar: to look at.', ['kijken', 'naar']],
  ['imp_open', 'imperative', 'A1', 'Doe het raam alsjeblieft open.', 'Please open the window.', 'opendoen splits: doe … open.', ['raam', 'doen'], ['Doe alsjeblieft het raam open.']],
  ['refl_feel', 'reflexive-verbs', 'A2', 'Mijn moeder voelt zich vandaag beter.', 'My mother feels better today.', 'Third person: zich.', ['moeder', 'gevoel', 'vandaag'], ['Vandaag voelt mijn moeder zich beter.']],
  ['refl_hurry', 'reflexive-verbs', 'A2', 'Wij moeten ons haasten.', 'We have to hurry.', 'wij goes with ons.', ['moeten', 'tijd']],
  ['refl_remember', 'reflexive-verbs', 'A2', 'Ik herinner me zijn naam niet.', 'I do not remember his name.', 'zich herinneren is always reflexive.', ['vergeten', 'niet']],
  ['refl_wash', 'reflexive-verbs', 'A2', 'Hij wast zich in de badkamer.', 'He washes himself in the bathroom.', 'zich follows the verb.', ['wassen', 'badkamer'], ['In de badkamer wast hij zich.']],
  ['er_bikes', 'er', 'A2', 'Er staan veel fietsen voor het station.', 'There are many bikes in front of the station.', 'Plural subject, so staan.', ['fiets', 'station', 'staan'], ['Er staan voor het station veel fietsen.']],
  ['er_milk', 'er', 'A2', 'Is er nog melk in de koelkast?', 'Is there any milk left in the fridge?', 'In a question the verb comes first, then er.', ['melk', 'koelkast']],
  ['er_two', 'er', 'A2', 'Ik heb er twee gekocht.', 'I bought two of them.', 'er replaces the counted noun.', ['kopen', 'hebben']],
  ['er_live', 'er', 'A2', 'Mijn oom woont er al tien jaar.', 'My uncle has lived there for ten years.', 'er replaces a place; Dutch uses the present for something that still continues.', ['oom', 'wonen', 'jaar']],
  ['om_bread', 'om-te', 'A2', 'Ik ga naar de winkel om brood te kopen.', 'I am going to the shop to buy bread.', 'om opens and te kopen closes the phrase.', ['winkel', 'brood', 'kopen']],
  ['om_early', 'om-te', 'A2', 'Het is te vroeg om op te staan.', 'It is too early to get up.', 'opstaan becomes op te staan.', ['opstaan', 'ochtend']],
  ['om_study', 'om-te', 'A2', 'Zij gaat naar de bibliotheek om te studeren.', 'She goes to the library to study.', 'Without an object, om and te stand side by side.', ['bibliotheek', 'studeren']],
  ['om_time', 'om-te', 'A2', 'Heb je tijd om me te helpen?', 'Do you have time to help me?', 'The object me stands between om and te.', ['tijd', 'helpen']],
];

export const moreSentenceSeeds: SentenceSeed[] = sentenceRows.map(
  ([id, topicId, level, solution, english, note, vocabIds, alternatives]) => ({
    id: `sn2_${id}`,
    topicId,
    level,
    solution,
    english,
    note,
    vocabIds,
    alternatives,
    focus: RULES[topicId]!,
  }),
);

/* ------------------------------------------------------------ translations */

type TranslationRow = [
  id: string,
  topicId: string,
  level: CEFRLevel,
  source: string,
  /** First entry is the reference answer. */
  answers: string[],
  explanation: string,
  vocabIds: string[],
];

const translationRows: TranslationRow[] = [
  ['live', 'word-order', 'A1', 'We live in a small house.', ['We wonen in een klein huis.'], 'Het huis with een: klein has no -e.', ['wonen', 'klein', 'huis']],
  ['tea', 'word-order', 'A1', 'My mother drinks tea in the evening.', ['Mijn moeder drinkt ’s avonds thee.', 'Mijn moeder drinkt thee in de avond.', 'Mijn moeder drinkt in de avond thee.', '’s Avonds drinkt mijn moeder thee.'], '’s avonds means “in the evening” as a habit.', ['moeder', 'thee', 'avond']],
  ['bus_work', 'word-order', 'A1', 'He goes to work by bus.', ['Hij gaat met de bus naar zijn werk.', 'Hij gaat met de bus naar het werk.', 'Hij gaat naar zijn werk met de bus.'], 'Transport uses met de: met de bus, met de trein.', ['bus', 'werk', 'gaan']],
  ['weekend', 'inversion', 'A2', 'On Saturday I clean the house.', ['Op zaterdag maak ik het huis schoon.', 'Zaterdag maak ik het huis schoon.', 'Ik maak op zaterdag het huis schoon.', 'Ik maak het huis op zaterdag schoon.'], 'schoonmaken splits, and starting with the day causes inversion.', ['schoonmaken', 'huis', 'weekend']],
  ['evening_read', 'inversion', 'A2', 'In the evening I read a book.', ['’s Avonds lees ik een boek.', 'In de avond lees ik een boek.', 'Ik lees ’s avonds een boek.', 'Ik lees in de avond een boek.'], 'After a time phrase the verb comes before the subject: lees ik.', ['lezen', 'boek', 'avond']],
  ['name', 'questions', 'A1', 'What is your name?', ['Hoe heet je?', 'Hoe heet jij?', 'Wat is je naam?', 'Wat is jouw naam?', 'Hoe heet u?', 'Wat is uw naam?'], 'Hoe heet je? is the most natural question.', ['weten']],
  ['price', 'questions', 'A1', 'How much does the ticket cost?', ['Hoeveel kost het ticket?', 'Hoeveel kost het kaartje?', 'Wat kost het ticket?', 'Wat kost het kaartje?'], 'Both hoeveel kost and wat kost are normal.', ['ticket', 'duur']],
  ['time', 'questions', 'A1', 'When does the bus leave?', ['Wanneer vertrekt de bus?', 'Hoe laat vertrekt de bus?', 'Wanneer gaat de bus?', 'Hoe laat gaat de bus?'], 'Hoe laat asks for a clock time, wanneer for any moment.', ['vertrekken', 'bus']],
  ['fish', 'negation', 'A1', 'I do not eat fish.', ['Ik eet geen vis.'], 'Vis is indefinite here, so geen.', ['eten', 'vis', 'geen']],
  ['not_tired', 'negation', 'A1', 'She is not tired.', ['Ze is niet moe.'], 'niet stands before an adjective.', ['moe', 'niet']],
  ['no_car', 'negation', 'A1', 'We do not have a car.', ['We hebben geen auto.'], 'not a → geen, never niet een.', ['auto', 'geen', 'hebben']],
  ['because_rain', 'subordinate-clauses', 'A2', 'I am staying at home because it is raining.', ['Ik blijf thuis omdat het regent.', 'Ik blijf thuis want het regent.'], 'omdat puts the verb last; want keeps normal word order. Here both look the same.', ['thuis', 'regen', 'blijven']],
  ['think_ill', 'subordinate-clauses', 'A2', 'I think that he is ill.', ['Ik denk dat hij ziek is.'], 'dat sends is to the end.', ['denken', 'ziek']],
  ['know_where', 'subordinate-clauses', 'A2', 'I do not know where she lives.', ['Ik weet niet waar ze woont.', 'Ik weet niet waar zij woont.'], 'An indirect question ends with the verb.', ['weten', 'wonen', 'waar']],
  ['clean_up', 'separable-verbs', 'A2', 'We tidy up the kitchen.', ['We ruimen de keuken op.'], 'opruimen → ruimen … op.', ['opruimen', 'keuken']],
  ['take_bag', 'separable-verbs', 'A2', 'He is taking his bag with him.', ['Hij neemt zijn tas mee.'], 'meenemen → neemt … mee.', ['meenemen', 'tas']],
  ['must_work', 'modals', 'A1', 'I have to work tomorrow.', ['Ik moet morgen werken.', 'Morgen moet ik werken.'], 'moeten second, werken last.', ['moeten', 'werken', 'morgen']],
  ['may_pay', 'modals', 'A1', 'Can I pay by card?', ['Kan ik met pin betalen?', 'Kan ik pinnen?', 'Mag ik pinnen?', 'Mag ik met pin betalen?', 'Kan ik met de kaart betalen?', 'Kan ik met kaart betalen?'], 'Pinnen is the everyday verb for paying by card.', ['kunnen', 'betalen']],
  ['want_swim', 'modals', 'A1', 'The children want to swim.', ['De kinderen willen zwemmen.'], 'No te after a modal verb.', ['willen', 'zwemmen', 'kind']],
  ['cat_table', 'prepositions', 'A1', 'The bag is under the table.', ['De tas ligt onder de tafel.', 'De tas staat onder de tafel.', 'De tas is onder de tafel.'], 'Dutch prefers ligt or staat over is for the position of things.', ['tas', 'onder', 'tafel']],
  ['next_school', 'prepositions', 'A1', 'The library is next to the school.', ['De bibliotheek is naast de school.', 'De bibliotheek staat naast de school.', 'De bibliotheek ligt naast de school.'], 'next to = naast.', ['bibliotheek', 'naast', 'school']],
  ['bought_coat', 'perfect-tense', 'A2', 'I bought a new coat.', ['Ik heb een nieuwe jas gekocht.'], 'Spoken Dutch prefers the perfectum for a finished action.', ['kopen', 'nieuw', 'jas']],
  ['stayed_home', 'perfect-tense', 'A2', 'We stayed at home yesterday.', ['We zijn gisteren thuis gebleven.', 'Gisteren zijn we thuis gebleven.', 'Gisteren zijn wij thuis gebleven.', 'We zijn gisteren thuisgebleven.', 'We bleven gisteren thuis.'], 'blijven takes zijn: is/zijn gebleven.', ['blijven', 'thuis', 'gisteren']],
  ['was_nice', 'past-tense', 'A2', 'The weather was nice.', ['Het weer was mooi.', 'Het weer was lekker.', 'Het was mooi weer.', 'Het was lekker weer.'], 'Descriptions in the past use was and waren.', ['weer', 'mooi']],
  ['going_move', 'future-tense', 'A2', 'I am going to learn Dutch.', ['Ik ga Nederlands leren.'], 'gaan + infinitive for a plan.', ['gaan', 'studeren']],
  ['taller', 'comparison', 'A2', 'My brother is older than I am.', ['Mijn broer is ouder dan ik.', 'Mijn broer is ouder dan ik ben.'], 'dan ik: compare it with “ouder dan ik ben”.', ['broer', 'oud']],
  ['train_faster', 'comparison', 'A2', 'The train is faster than the bus.', ['De trein is sneller dan de bus.'], 'snel → sneller dan.', ['trein', 'snel', 'bus']],
  ['help_him', 'object-pronouns', 'A1', 'I am helping him.', ['Ik help hem.'], 'hij becomes hem as an object.', ['helpen']],
  ['know_her', 'object-pronouns', 'A1', 'Do you know her?', ['Ken je haar?', 'Ken jij haar?', 'Kent u haar?'], 'kennen is for people; weten is for facts.', ['kennen']],
  ['for_us', 'object-pronouns', 'A1', 'She cooks for us.', ['Ze kookt voor ons.'], 'After a preposition you also use the object form.', ['koken', 'voor']],
  ['shoes_them', 'object-pronouns', 'A1', 'I like the shoes. I am buying them.', ['Ik vind de schoenen mooi. Ik koop ze.', 'Ik vind de schoenen leuk. Ik koop ze.', 'De schoenen zijn mooi. Ik koop ze.'], 'Every plural becomes ze.', ['schoen', 'kopen', 'mooi']],
  ['come_in', 'imperative', 'A1', 'Come in!', ['Kom binnen!', 'Kom maar binnen!'], 'binnenkomen → kom binnen.', ['komen', 'binnengaan']],
  ['wait_moment', 'imperative', 'A1', 'Wait a moment, please.', ['Wacht even, alsjeblieft.', 'Wacht even alstublieft.', 'Wacht eventjes, alsjeblieft.', 'Een moment, alstublieft.', 'Een moment alsjeblieft.'], 'even makes the request friendly.', ['alstublieft', 'tijd']],
  ['second_street', 'imperative', 'A1', 'Take the second street on the left.', ['Neem de tweede straat links.', 'Neem de tweede straat aan de linkerkant.', 'Ga de tweede straat links.'], 'Directions use the imperative.', ['nemen', 'straat']],
  ['take_off', 'imperative', 'A1', 'Take off your coat.', ['Trek je jas uit.', 'Doe je jas uit.', 'Doe je jas maar uit.', 'Trek je jas maar uit.'], 'The prefix uit goes to the end.', ['uittrekken', 'jas']],
  ['feel_well', 'reflexive-verbs', 'A2', 'I do not feel well.', ['Ik voel me niet goed.', 'Ik voel mij niet goed.', 'Ik voel me niet lekker.', 'Ik voel mij niet lekker.'], 'zich voelen: ik voel me. Niet lekker is the everyday phrase for feeling unwell.', ['gevoel', 'ziek', 'niet']],
  ['hurry', 'reflexive-verbs', 'A2', 'He has to hurry.', ['Hij moet zich haasten.', 'Hij moet opschieten.'], 'hij goes with zich.', ['moeten', 'tijd']],
  ['mistaken', 'reflexive-verbs', 'A2', 'I made a mistake about the time.', ['Ik heb me vergist in de tijd.', 'Ik heb mij vergist in de tijd.', 'Ik heb me in de tijd vergist.', 'Ik heb mij in de tijd vergist.'], 'zich vergissen in, with hebben in the perfectum.', ['tijd', 'hebben']],
  ['feel_home', 'reflexive-verbs', 'A2', 'We feel at home here.', ['We voelen ons hier thuis.', 'Hier voelen we ons thuis.', 'Hier voelen wij ons thuis.'], 'wij goes with ons.', ['thuis', 'gevoel']],
  ['there_problem', 'er', 'A2', 'There is a problem.', ['Er is een probleem.'], 'A new, indefinite subject needs er.', ['zijn']],
  ['there_chairs', 'er', 'A2', 'There are four chairs in the kitchen.', ['Er staan vier stoelen in de keuken.', 'Er zijn vier stoelen in de keuken.', 'In de keuken staan vier stoelen.', 'In de keuken zijn vier stoelen.', 'In de keuken staan er vier stoelen.'], 'Plural subject: zijn or staan.', ['stoel', 'keuken', 'staan']],
  ['have_three', 'er', 'A2', 'How many bikes do you have? I have three.', ['Hoeveel fietsen heb je? Ik heb er drie.', 'Hoeveel fietsen heb jij? Ik heb er drie.', 'Hoeveel fietsen heeft u? Ik heb er drie.'], 'er stands for fietsen in the answer.', ['fiets', 'hebben']],
  ['is_there_bank', 'er', 'A2', 'Is there a supermarket nearby?', ['Is er een supermarkt in de buurt?', 'Is er hier een supermarkt in de buurt?', 'Is hier een supermarkt in de buurt?', 'Is er een supermarkt dichtbij?'], 'nearby = in de buurt.', ['winkel', 'waar']],
  ['to_sleep', 'om-te', 'A2', 'I am going home to sleep.', ['Ik ga naar huis om te slapen.'], 'A purpose: om te + infinitive.', ['slapen', 'huis']],
  ['fun_read', 'om-te', 'A2', 'The book is easy to read.', ['Het boek is makkelijk om te lezen.', 'Het boek is gemakkelijk om te lezen.', 'Het boek is makkelijk te lezen.', 'Het boek is gemakkelijk te lezen.'], 'After an adjective om may be left out, but te may not.', ['boek', 'makkelijk', 'lezen']],
  ['no_time_cook', 'om-te', 'A2', 'I have no time to cook.', ['Ik heb geen tijd om te koken.'], 'tijd om te + infinitive.', ['tijd', 'koken', 'geen']],
  ['work_here', 'om-te', 'A2', 'She is learning Dutch to work here.', ['Ze leert Nederlands om hier te werken.', 'Ze leert Nederlands om hier te kunnen werken.'], 'hier stands between om and te.', ['werken', 'studeren']],
];

/** "We …" and "Wij …" are equally right as a subject at the start of a sentence. */
function withStrongPronoun(answers: string[]): string[] {
  const strong: Record<string, string> = { We: 'Wij', Ze: 'Zij', Je: 'Jij' };
  return answers.flatMap((answer) => {
    const [first = '', ...rest] = answer.split(' ');
    return strong[first] ? [answer, [strong[first], ...rest].join(' ')] : [answer];
  });
}

export const moreTranslationSeeds: TranslationSeed[] = translationRows.map(
  ([id, topicId, level, source, answers, explanation, vocabIds]) => ({
    id: `tr2_${id}`,
    direction: 'en-nl',
    topicId,
    level,
    source,
    answer: answers[0]!,
    accept: withStrongPronoun(answers),
    context: 'Translate the meaning, not word for word.',
    grammar: RULES[topicId]!,
    explanation,
    vocabIds,
  }),
);

/* --------------------------------------------------------------- scenarios */

type ScenarioRow = [
  answer: string,
  level: CEFRLevel,
  prompt: string,
  before: string,
  after: string,
  distractors: string[],
  hint: string,
  explanation: string,
];

const scenarioRows: ScenarioRow[] = [
  ['opstaan', 'A1', 'The alarm rings and she gets out of bed. What does she do?', '🛏️', '🧍', ['slapen', 'liggen', 'zitten'], 'The first thing you do in the morning.', 'opstaan splits: Ze staat op.'],
  ['ontbijten', 'A1', 'It is eight in the morning and he eats bread with cheese. What is he doing?', '🌅', '🍞', ['koken', 'afwassen', 'winkelen'], 'The first meal of the day.', 'ontbijten means to have breakfast. It does not split: ik ontbijt.'],
  ['afwassen', 'A1', 'Dinner is over and the plates are dirty. What do they do now?', '🍽️', '🧽', ['koken', 'eten', 'bakken'], 'The plates need water and soap.', 'afwassen splits: Ze wassen af.'],
  ['uitstappen', 'A2', 'The bus stops at her stop and the doors open. What does she do?', '🚌', '🚶', ['instappen', 'overstappen', 'wonen'], 'She leaves the bus.', 'uitstappen is the opposite of instappen: Ze stapt uit.'],
  ['instappen', 'A2', 'The tram arrives and he was waiting for it. What does he do?', '🚏', '🚋', ['uitstappen', 'aankomen', 'uitrusten'], 'He enters the tram.', 'instappen splits: Hij stapt in.'],
  ['betalen', 'A1', 'She has chosen the shoes and goes to the till. What does she do?', '👟', '💳', ['verkopen', 'vergeten', 'zoeken'], 'Money or a card is involved.', 'betalen: Ze betaalt met pin.'],
  ['schoonmaken', 'A1', 'The floor is dirty, and an hour later it shines. What did he do?', '🧹', '✨', ['schrijven', 'slapen', 'breken'], 'The adjective schoon is part of the verb.', 'schoonmaken splits: Hij maakt de vloer schoon.'],
  ['opruimen', 'A2', 'There are toys everywhere, and then everything is back in the cupboard. What did they do?', '🧸', '🗄️', ['verliezen', 'kopen', 'vallen'], 'They put things back in their place.', 'opruimen means to tidy up: Ze ruimen de kamer op.'],
  ['uitrusten', 'A1', 'After a long day at work he lies on the sofa. What is he doing?', '💼', '🛋️', ['werken', 'sporten', 'rijden'], 'He is getting his energy back.', 'uitrusten splits: Hij rust uit.'],
  ['zoeken', 'A1', 'Her keys are gone and she looks in every pocket. What is she doing?', '🔑', '🔍', ['vinden', 'geven', 'dragen'], 'She has not found them yet.', 'zoeken is to look for, vinden is to find.'],
  ['vinden', 'A1', 'He looked everywhere, and there is his phone, under the sofa! What did he do?', '🔍', '📱', ['zoeken', 'verliezen', 'verkopen'], 'The search is over.', 'vinden: Hij heeft zijn telefoon gevonden.'],
  ['schrijven', 'A1', 'She takes a pen and an empty sheet of paper. What is she going to do?', '🖊️', '📝', ['lezen', 'zingen', 'koken'], 'A letter, perhaps.', 'schrijven: Ze schrijft een brief.'],
  ['bellen', 'A1', 'He picks up the phone and dials the number of the doctor. What is he doing?', '📱', '📞', ['kijken', 'lezen', 'schrijven'], 'He is going to talk to somebody.', 'bellen takes a direct object: Hij belt de dokter.'],
  ['bezoeken', 'A2', 'On Sunday they go to grandma with a bunch of flowers. What do they do?', '💐', '👵', ['zoeken', 'vergeten', 'verkopen'], 'They spend the afternoon at her place.', 'bezoeken means to visit: Ze bezoeken oma.'],
  ['vallen', 'A1', 'The glass stands on the edge of the table, and then it is on the floor. What happened to it?', '🥛', '💥', ['staan', 'hangen', 'vliegen'], 'Gravity did it.', 'vallen takes zijn in the perfectum: Het glas is gevallen.'],
  ['winnen', 'A2', 'The match is over and she holds the cup. What did she do?', '🎾', '🏆', ['verliezen', 'vechten', 'beginnen'], 'She was the best.', 'winnen is the opposite of verliezen: Ze heeft gewonnen.'],
  ['douchen', 'A1', 'He comes back from running and goes to the bathroom. What is he going to do?', '🏃', '🚿', ['zwemmen', 'afwassen', 'drinken'], 'He uses warm water and soap.', 'douchen: Hij doucht na het sporten.'],
  ['lachen', 'A1', 'His friend tells a joke. What does he do?', '💬', '😂', ['slapen', 'vechten', 'schrijven'], 'It was a good joke.', 'lachen: Hij lacht om de grap.'],
];

export const moreScenarioSeeds: ScenarioSeed[] = scenarioRows.map(
  ([answer, level, prompt, before, after, distractors, hint, explanation], index) => {
    // A fixed rotation keeps the right answer from always being first.
    const options = [...distractors];
    options.splice(index % 4, 0, answer);
    return {
      id: `sc2_${answer}`,
      prompt,
      before: { glyph: before, palette: index % 8 },
      after: { glyph: after, palette: (index + 3) % 8 },
      options,
      answer,
      level,
      vocabIds: [answer],
      hint,
      explanation,
    };
  },
);

/* --------------------------------------------------------------- situations */

export const moreSituationSeeds: SituationSeed[] = [
  {
    id: 'sit2_late', title: 'Running late', glyph: '⏰', level: 'A2', topicId: 'subordinate-clauses',
    setting: 'You have an appointment with a friend, but your train is delayed.',
    prompt: 'Tell your friend that you will be late, and why.',
    sample: 'Sorry, ik ben te laat omdat de trein vertraging heeft.',
    accept: ['Ik kom te laat omdat de trein vertraging heeft', 'Sorry ik kom te laat want de trein heeft vertraging', 'Ik ben te laat want mijn trein heeft vertraging'],
    keywords: ['laat', 'trein'], vocabulary: ['trein', 'vertraging'], vocabIds: ['trein', 'vertraging'],
    grammar: 'omdat puts the verb last; want keeps the normal order.',
    explanation: 'Te laat komen and te laat zijn both work. Say the reason straight away: Dutch speakers like it direct.',
  },
  {
    id: 'sit2_bakery', title: 'At the bakery', glyph: '🥖', level: 'A1', topicId: 'questions',
    setting: 'It is your turn at the bakery.',
    prompt: 'Ask for one loaf of bread and two apple turnovers (appelflappen).',
    sample: 'Mag ik een brood en twee appelflappen, alstublieft?',
    accept: ['Ik wil graag een brood en twee appelflappen', 'Een brood en twee appelflappen alstublieft', 'Mag ik een brood en twee appelflappen van u'],
    keywords: ['brood', 'appelflappen'], vocabulary: ['brood', 'alstublieft'], vocabIds: ['brood', 'alstublieft'],
    grammar: 'Mag ik …? is the standard way to ask for something in a shop.',
    explanation: 'You do not need “kan ik … hebben”. Mag ik …, alstublieft? is short and polite.',
  },
  {
    id: 'sit2_sick', title: 'Calling in sick', glyph: '🤒', level: 'A2', topicId: 'reflexive-verbs',
    setting: 'It is early morning, and you call your boss.',
    prompt: 'Say that you do not feel well and are not coming to work today.',
    sample: 'Ik voel me niet goed en ik kom vandaag niet werken.',
    accept: ['Ik voel me niet lekker en ik kom vandaag niet naar het werk', 'Ik ben ziek en ik voel me niet goed ik kom vandaag niet', 'Ik voel me niet lekker dus ik kom vandaag niet werken'],
    keywords: ['voel', 'niet', 'vandaag'], vocabulary: ['ziek', 'vandaag', 'werken'], vocabIds: ['ziek', 'werken', 'vandaag'],
    grammar: 'zich voelen: ik voel me.',
    explanation: 'Ik meld me ziek is the set phrase for reporting sick at work.',
  },
  {
    id: 'sit2_teacher', title: 'In class', glyph: '🏫', level: 'A1', topicId: 'modals',
    setting: 'Your teacher explains something too quickly.',
    prompt: 'Ask the teacher to repeat it.',
    sample: 'Kunt u dat herhalen, alstublieft?',
    accept: ['Kunt u het herhalen alstublieft', 'Kunt u dat nog een keer herhalen', 'Wilt u dat herhalen alstublieft', 'Kun je dat herhalen alsjeblieft'],
    keywords: ['herhalen'], vocabulary: ['leraar', 'herhalen'], vocabIds: ['leraar', 'herhalen'],
    grammar: 'Polite request: Kunt u + infinitive at the end.',
    explanation: 'Also useful: Kunt u iets langzamer praten?',
  },
  {
    id: 'sit2_shoes', title: 'The wrong size', glyph: '👞', level: 'A2', topicId: 'object-pronouns',
    setting: 'You try on shoes in a shop, but they are too small.',
    prompt: 'Say they are too small and ask for a bigger size (maat).',
    sample: 'Ze zijn te klein. Heeft u een grotere maat?',
    accept: ['De schoenen zijn te klein heeft u een grotere maat', 'Deze schoenen zijn te klein heeft u een maat groter', 'Ze zijn te klein heb je een grotere maat'],
    keywords: ['klein', 'maat'], vocabulary: ['schoen', 'klein', 'maat'], vocabIds: ['schoen', 'maat', 'klein'],
    grammar: 'Plural things become ze: de schoenen → ze.',
    explanation: 'te + adjective means “too”. Een maatje groter is what a shop assistant will say.',
  },
  {
    id: 'sit2_invite', title: 'An invitation', glyph: '🎂', level: 'A1', topicId: 'questions',
    setting: 'It is your birthday on Saturday.',
    prompt: 'Invite a colleague to your birthday (verjaardag) on Saturday.',
    sample: 'Kom je zaterdag op mijn verjaardag?',
    accept: ['Kom je zaterdag naar mijn verjaardag', 'Wil je zaterdag op mijn verjaardag komen', 'Heb je zin om zaterdag op mijn verjaardag te komen'],
    keywords: ['zaterdag', 'verjaardag'], vocabulary: ['collega', 'komen'], vocabIds: ['collega', 'komen'],
    grammar: 'Yes/no question: the verb comes first.',
    explanation: 'Dutch says op mijn verjaardag komen. Heb je zin om …? is a friendly alternative.',
  },
  {
    id: 'sit2_rent', title: 'Viewing a flat', glyph: '🏢', level: 'A2', topicId: 'er',
    setting: 'You are viewing a flat, and the landlord asks if you have any questions.',
    prompt: 'Ask whether there is a washing machine (wasmachine) in the flat.',
    sample: 'Is er een wasmachine in het appartement?',
    accept: ['Is er een wasmachine', 'Is er ook een wasmachine in het appartement', 'Is er een wasmachine in de woning', 'Staat er een wasmachine in het appartement'],
    keywords: ['er', 'wasmachine'], vocabulary: ['huis', 'badkamer'], vocabIds: ['huis', 'badkamer'],
    grammar: 'Something new and indefinite needs er: Is er een …?',
    explanation: 'In a question the order is verb + er + the thing you ask about.',
  },
  {
    id: 'sit2_reason', title: 'Why Dutch?', glyph: '🇳🇱', level: 'A2', topicId: 'om-te',
    setting: 'A neighbour asks why you are learning Dutch.',
    prompt: 'Give a reason with om … te.',
    sample: 'Ik leer Nederlands om hier te werken.',
    accept: ['Ik leer Nederlands om hier te kunnen werken', 'Ik leer Nederlands om met mijn collega’s te praten', 'Ik leer Nederlands om hier te studeren', 'Ik leer Nederlands om werk te vinden'],
    keywords: ['nederlands', 'om', 'te'], vocabulary: ['werken', 'studeren'], vocabIds: ['werken', 'studeren'],
    grammar: 'om … te + infinitive, with the infinitive last.',
    explanation: 'Your own reason counts too. If the structure is right, confirm it yourself.',
  },
  {
    id: 'sit2_way', title: 'Showing the way', glyph: '🗺️', level: 'A1', topicId: 'imperative',
    setting: 'A tourist asks how to get to the museum. It is straight on, then left.',
    prompt: 'Give directions.',
    sample: 'Ga rechtdoor en dan naar links.',
    accept: ['Ga rechtdoor en dan links', 'Loop rechtdoor en ga dan naar links', 'U gaat rechtdoor en dan naar links', 'Ga rechtdoor en sla dan links af'],
    keywords: ['rechtdoor', 'links'], vocabulary: ['museum', 'straat'], vocabIds: ['museum', 'straat'],
    grammar: 'Directions use the imperative: ga, loop, neem.',
    explanation: 'Afslaan is to turn: Sla links af.',
  },
  {
    id: 'sit2_weekend', title: 'Monday morning', glyph: '☕', level: 'A2', topicId: 'perfect-tense',
    setting: 'A colleague asks: “Wat heb je dit weekend gedaan?”',
    prompt: 'Say that you visited your parents.',
    sample: 'Ik heb mijn ouders bezocht.',
    accept: ['Ik heb dit weekend mijn ouders bezocht', 'Ik ben bij mijn ouders geweest', 'Ik ben naar mijn ouders gegaan'],
    keywords: ['ouders'], vocabulary: ['ouders', 'weekend'], vocabIds: ['ouders', 'bezoeken', 'weekend'],
    grammar: 'Answer a perfectum question in the perfectum.',
    explanation: 'Ik ben bij mijn ouders geweest is just as natural.',
  },
  {
    id: 'sit2_doctor', title: 'At the doctor’s', glyph: '🩺', level: 'A1', topicId: 'present-tense',
    setting: 'The doctor asks: “Wat kan ik voor u doen?”',
    prompt: 'Say that your back does not hurt, but your head does. Start with your headache.',
    sample: 'Ik heb hoofdpijn, maar geen rugpijn.',
    accept: ['Ik heb pijn in mijn hoofd maar niet in mijn rug', 'Mijn hoofd doet pijn maar mijn rug niet', 'Ik heb hoofdpijn maar ik heb geen rugpijn'],
    keywords: ['maar'], vocabulary: ['hoofd', 'pijn', 'dokter'], vocabIds: ['hoofd', 'pijn', 'dokter'],
    grammar: 'Body part + pijn is one word: hoofdpijn, rugpijn, buikpijn.',
    explanation: 'You have pain in Dutch: ik heb hoofdpijn.',
  },
  {
    id: 'sit2_restaurant', title: 'Paying the bill', glyph: '🧾', level: 'A1', topicId: 'modals',
    setting: 'You have finished dinner in a restaurant.',
    prompt: 'Ask the waiter for the bill (rekening).',
    sample: 'Mag ik de rekening, alstublieft?',
    accept: ['Mogen wij de rekening alstublieft', 'Mogen we de rekening', 'Kan ik betalen alstublieft', 'De rekening alstublieft'],
    keywords: ['rekening'], vocabulary: ['betalen', 'alstublieft'], vocabIds: ['betalen', 'alstublieft'],
    grammar: 'Mag ik + noun: no other verb needed.',
    explanation: 'Afrekenen is the other common word: Mogen we afrekenen?',
  },
];
