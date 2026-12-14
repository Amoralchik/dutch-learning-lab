import type { GrammarTopic } from './types';

export const grammarTopics: GrammarTopic[] = [
  {
    id: 'de-het',
    title: 'Articles: de, het, een',
    dutchTitle: 'Lidwoorden',
    level: 'A1',
    tags: ['articles'],
    summary:
      "Dutch nouns are either de-words or het-words, and the article is part of the word, not a choice you make. About two out of three nouns take de, so de is a safe guess, but the article also decides how adjectives behave later.",
    sections: [
      {
        heading: 'De, het and the 2/3 rule',
        body: "Dutch has two words for 'the': de and het, and every noun belongs to one of the two groups. The difference is not about meaning — de tafel and het huis are both plain, everyday words — so you learn the article together with the noun. About two out of three nouns are de-words, which makes de the safer guess when you do not know. For 'a' or 'an' there is only one form, een, used with both groups.",
        examples: [
          {
            nl: 'de man',
            en: 'the man',
            note: 'A de-word. About two thirds of Dutch nouns work like this.',
          },
          {
            nl: 'het kind',
            en: 'the child',
            note: 'A het-word. There is no meaning-based rule; you simply remember it.',
          },
          {
            nl: 'een fiets',
            en: 'a bicycle',
            note: 'een is the same for de-words and het-words: een fiets, een huis.',
          },
        ],
      },
      {
        heading: 'Het-words you can recognise',
        body: "Some groups of het-words do follow a pattern, and they are worth learning as shortcuts. Diminutives ending in -je are always het: het meisje, het kopje, het boekje. Words that begin with ge-, be- or ver- are usually het too: het verhaal, het begin, het gesprek. The same goes for words ending in -isme, -ment or -um, and for verbs used as nouns: het eten, het werken.",
        examples: [
          {
            nl: 'Het meisje leest een boek.',
            en: 'The girl is reading a book.',
            note: 'Diminutive in -je: always het, even when it means a person.',
          },
          {
            nl: 'Het verhaal is lang.',
            en: 'The story is long.',
            note: 'Words starting with ver- are usually het-words.',
          },
          {
            nl: 'Het eten is klaar.',
            en: 'The food is ready.',
            note: 'A verb used as a noun is always het: het eten, het werken.',
          },
          {
            nl: 'Het document ligt op tafel.',
            en: 'The document is on the table.',
            note: '-ment words are het-words.',
          },
        ],
      },
      {
        heading: 'Plurals always take de',
        body: "Whatever the singular is, the plural uses de: het kind becomes de kinderen and het huis becomes de huizen. This is good news, because in a plural you never have to choose between de and het again. The indefinite article een stays the same as well, so een huis and een kaas cause no trouble at all.",
        examples: [
          {
            nl: 'De huizen zijn duur.',
            en: 'The houses are expensive.',
            note: 'het huis, but de huizen.',
          },
          {
            nl: 'De kinderen spelen buiten.',
            en: 'The children are playing outside.',
            note: 'het kind, but de kinderen.',
          },
          {
            nl: 'Wij kopen een kaas en een brood.',
            en: 'We are buying a cheese and a loaf of bread.',
            note: 'een works for both groups.',
          },
        ],
      },
      {
        heading: 'What to do when you are unsure',
        body: "If you do not know the article, say de first: you will be right two times out of three. Always store new words with the article and the plural — write 'het huis, de huizen', not just 'huis'. In a compound the last part decides: the deur gives de keukendeur, and the boek (het boek) gives het schoolboek. A dictionary settles the rest, and a wrong article is a small mistake Dutch speakers still understand.",
        examples: [
          {
            nl: 'de keukendeur',
            en: 'the kitchen door',
            note: 'The last part, deur, decides: the whole word is a de-word.',
          },
          {
            nl: 'het schoolboek',
            en: 'the school book',
            note: 'boek is a het-word, so the compound is het too.',
          },
          {
            nl: 'De deur van het huis is open.',
            en: 'The door of the house is open.',
            note: 'Two nouns, two articles: de deur and het huis.',
          },
        ],
      },
    ],
    rules: [
      'Learn every noun with its article: het huis, de kaas.',
      'Guess de when you are unsure: two out of three nouns are de-words.',
      'Use het for every diminutive in -je: het meisje, het kopje.',
      'Use de for every plural: de huizen, de kinderen.',
      'Use een for both groups: een huis, een fiets.',
      'Look at the last part of a compound: deur gives de keukendeur.',
    ],
    commonMistakes: [
      '~~De huis is groot~~ -> Het huis is groot.',
      '~~Het kaas is lekker~~ -> De kaas is lekker.',
      '~~De meisje lacht~~ -> Het meisje lacht.',
      '~~Het huizen zijn duur~~ -> De huizen zijn duur.',
      '~~Ik koop een het boek~~ -> Ik koop een boek.',
    ],
    relatedVocab: ['huis', 'kaas', 'kind', 'boek', 'deur', 'raam'],
  },
  {
    id: 'plurals',
    title: 'Plurals',
    dutchTitle: 'Meervoud',
    level: 'A1',
    tags: ['plurals'],
    summary:
      "Most Dutch nouns take -en in the plural and a smaller group takes -s, and the spelling inside the word often changes. Every plural uses de, so learning plurals also takes care of half your article problems.",
    sections: [
      {
        heading: '-en is the default',
        body: "Most nouns simply add -en: de deur becomes de deuren and het boek becomes de boeken. Nouns ending in an unstressed -e, -el, -er, -en or -je usually take -s instead: de tafel wordt de tafels, de kamer wordt de kamers, het meisje wordt de meisjes. Words ending in a vowel that must stay long take ’s, with an apostrophe: de auto wordt de auto’s.",
        examples: [
          {
            nl: 'De deuren zijn dicht.',
            en: 'The doors are closed.',
            note: 'deur + en = deuren.',
          },
          {
            nl: 'De tafels zijn groot.',
            en: 'The tables are big.',
            note: 'tafel ends in -el, so it takes -s.',
          },
          {
            nl: 'Wij hebben twee auto’s.',
            en: 'We have two cars.',
            note: 'The apostrophe keeps the o long: auto’s, not autos.',
          },
        ],
      },
      {
        heading: 'Spelling changes inside the plural',
        body: "When -en is added, s and f often become z and v so that the long vowel stays long: huis becomes huizen, kaas becomes kazen, brief becomes brieven. A short vowel needs a doubled consonant instead: man becomes mannen, kop becomes koppen. A few words also change the vowel itself: stad becomes steden and glas becomes glazen.",
        examples: [
          {
            nl: 'De huizen in deze straat zijn oud.',
            en: 'The houses in this street are old.',
            note: 's becomes z: huis, huizen.',
          },
          {
            nl: 'De kazen liggen in de winkel.',
            en: 'The cheeses are in the shop.',
            note: 's becomes z: kaas, kazen.',
          },
          {
            nl: 'Ik schrijf twee brieven.',
            en: 'I am writing two letters.',
            note: 'f becomes v: brief, brieven.',
          },
          {
            nl: 'De mannen werken buiten.',
            en: 'The men are working outside.',
            note: 'A doubled n keeps the a short: man, mannen.',
          },
        ],
      },
      {
        heading: 'Long endings: -heden, -teiten, -iën',
        body: "Nouns ending in -heid make their plural with -heden: de mogelijkheid becomes de mogelijkheden and de waarheid becomes de waarheden. Nouns in -teit take -teiten: de universiteit becomes de universiteiten. Nouns in -ie take -iën, with two dots to show that a new syllable starts: de fantasie becomes de fantasieën.",
        examples: [
          {
            nl: 'Er zijn veel mogelijkheden.',
            en: 'There are many possibilities.',
            note: '-heid becomes -heden.',
          },
          {
            nl: 'Nederland heeft veel universiteiten.',
            en: 'The Netherlands has many universities.',
            note: '-teit becomes -teiten.',
          },
          {
            nl: 'Kinderen hebben veel fantasieën.',
            en: 'Children have many fantasies.',
            note: '-ie becomes -iën, with a diaeresis.',
          },
        ],
      },
      {
        heading: 'Irregular plurals you simply learn',
        body: "A small group of very common words ignores the patterns. het kind becomes de kinderen, het ei becomes de eieren and het blad becomes de bladeren. Uncountable nouns such as melk and koffie have no plural at all: you say twee glazen melk, not two milks. Learn these words as pairs, exactly the way you learn the article.",
        examples: [
          {
            nl: 'De kinderen spelen in de tuin.',
            en: 'The children are playing in the garden.',
            note: 'kind becomes kinderen, never kinders.',
          },
          {
            nl: 'Ik koop zes eieren.',
            en: 'I am buying six eggs.',
            note: 'ei becomes eieren.',
          },
          {
            nl: 'Twee glazen melk, alstublieft.',
            en: 'Two glasses of milk, please.',
            note: 'melk has no plural of its own.',
          },
        ],
      },
    ],
    rules: [
      'Add -en to most nouns: de deur -> de deuren.',
      'Add -s after -el, -er, -en and after -je: de tafels, de kamers, de meisjes.',
      'Write ’s after a vowel that must stay long: de auto’s, de oma’s.',
      'Change s to z and f to v: huizen, kazen, brieven.',
      'Double the consonant after a short vowel: de mannen, de koppen.',
      'Use de with every plural: de huizen, de kinderen.',
    ],
    commonMistakes: [
      '~~De autos zijn duur~~ -> De auto’s zijn duur.',
      '~~De kinders spelen buiten~~ -> De kinderen spelen buiten.',
      '~~De huisen zijn oud~~ -> De huizen zijn oud.',
      '~~De tafelen zijn groot~~ -> De tafels zijn groot.',
      '~~De mans werken hier~~ -> De mannen werken hier.',
    ],
    relatedVocab: ['huis', 'kaas', 'kind', 'man', 'stad', 'deur'],
  },
  {
    id: 'word-order',
    title: 'Word order in main clauses',
    dutchTitle: 'Woordvolgorde',
    level: 'A1',
    tags: ['word-order'],
    summary:
      "A Dutch main clause has a fixed skeleton: the subject first and the finite verb in the second slot, then time, manner and place. If you keep that frame, you can build long sentences without losing the verb.",
    sections: [
      {
        heading: 'The skeleton: subject, verb, rest',
        body: "In a normal Dutch statement the subject comes first, the finite verb second, and everything else follows. This is stricter than English, where the verb can move around more freely: Ik woon in Utrecht, De man koopt brood. If you remember one thing about Dutch word order, remember that the verb wants the second slot.",
        examples: [
          {
            nl: 'Ik woon in Utrecht.',
            en: 'I live in Utrecht.',
            note: 'Subject, verb, place.',
          },
          {
            nl: 'De man koopt brood.',
            en: 'The man buys bread.',
            note: 'Subject, verb, object.',
          },
          {
            nl: 'Mijn zus werkt in een ziekenhuis.',
            en: 'My sister works in a hospital.',
          },
        ],
      },
      {
        heading: 'Time, manner, place',
        body: "When a sentence carries more than one extra piece of information, the neutral order is time (when), then manner (how), then place (where). Ik ga morgen met de trein naar school follows that order exactly, and so does Zij werkt elke dag hard op kantoor. You can change the order and stay understandable, but the sentence then sounds marked, as if you are stressing one detail.",
        examples: [
          {
            nl: 'Ik ga morgen met de trein naar school.',
            en: 'Tomorrow I am going to school by train.',
            note: 'Time (morgen), manner (met de trein), place (naar school).',
          },
          {
            nl: 'Zij werkt elke dag hard op kantoor.',
            en: 'She works hard at the office every day.',
            note: 'Time (elke dag), manner (hard), place (op kantoor).',
          },
          {
            nl: 'Wij eten vanavond thuis.',
            en: 'We are eating at home tonight.',
            note: 'Time comes before place.',
          },
        ],
      },
      {
        heading: 'The second verb goes to the end',
        body: "With a modal or a perfect tense, only the finite verb stays in slot two and the other verb moves to the very end. Ik wil morgen een boek kopen puts the modal second and kopen last; Hij heeft gisteren een fiets gekocht works the same way. This is the frame that 'verbs at the end' means, and it is not optional.",
        examples: [
          {
            nl: 'Ik wil morgen een boek kopen.',
            en: 'I want to buy a book tomorrow.',
            note: 'wil is second, kopen is last.',
          },
          {
            nl: 'Hij heeft gisteren een fiets gekocht.',
            en: 'He bought a bicycle yesterday.',
            note: 'heeft is second, gekocht is last.',
          },
          {
            nl: 'Wij moeten vandaag hard werken.',
            en: 'We have to work hard today.',
            note: 'moeten is second, werken is last.',
          },
        ],
      },
      {
        heading: 'The verb stays in slot two',
        body: "The second-slot rule survives long subjects and fronted time words. In Mijn broer en ik gaan vandaag naar de stad the verb is still second, and in Elke ochtend fiets ik naar mijn werk the verb comes right after the time word. When something other than the subject opens the sentence, the subject moves behind the verb; that movement is called inversion.",
        examples: [
          {
            nl: 'Mijn broer en ik gaan vandaag naar de stad.',
            en: 'My brother and I are going to the city today.',
          },
          {
            nl: 'Elke ochtend fiets ik naar mijn werk.',
            en: 'Every morning I cycle to work.',
            note: 'The time word is first, so the verb comes before ik.',
          },
          {
            nl: 'Vandaag moet ik werken.',
            en: 'Today I have to work.',
            note: 'Two verbs: moet second, werken last.',
          },
        ],
      },
    ],
    rules: [
      'Put the subject first and the finite verb second: Ik koop brood.',
      'Order the rest as time, manner, place: Ik ga morgen met de trein naar school.',
      'Send the second verb to the end: Ik wil een boek kopen.',
      'Keep the verb in slot two even when the first part is long: Mijn broer en ik gaan vandaag...',
      'Do not copy English word order: not ~~Ik heb gekocht een fiets~~ but Ik heb een fiets gekocht.',
    ],
    commonMistakes: [
      '~~Ik heb gekocht een fiets~~ -> Ik heb een fiets gekocht.',
      '~~Ik wil kopen een boek~~ -> Ik wil een boek kopen.',
      '~~Wij gaan met de fiets morgen naar de stad~~ -> Wij gaan morgen met de fiets naar de stad.',
      '~~Zij werkt hard altijd~~ -> Zij werkt altijd hard.',
      '~~Hij heeft een fiets gekocht gisteren~~ -> Hij heeft gisteren een fiets gekocht.',
    ],
    relatedVocab: ['gaan', 'kopen', 'werk', 'trein', 'boek', 'school'],
  },
  {
    id: 'inversion',
    title: 'Inversion',
    dutchTitle: 'Inversie',
    level: 'A2',
    tags: ['inversion'],
    summary:
      "When a Dutch sentence starts with something other than the subject, the subject moves behind the finite verb. Inversion is automatic after a time word, a place or an object, so Morgen ga ik is normal Dutch and Morgen ik ga is wrong.",
    sections: [
      {
        heading: 'Something else in front, subject behind the verb',
        body: "Dutch keeps the finite verb in the second slot, so if a time word or a place opens the sentence, the subject has to move behind the verb. Morgen ga ik naar de markt and In Utrecht woont mijn oma are the neutral order, not a special style. The two words simply swap places: the fronted word takes slot one and the verb stays in slot two.",
        examples: [
          {
            nl: 'Morgen ga ik naar de markt.',
            en: 'Tomorrow I am going to the market.',
            note: 'Morgen is slot one, ga is slot two, ik follows.',
          },
          {
            nl: 'In Utrecht woont mijn oma.',
            en: 'My grandmother lives in Utrecht.',
            note: 'The place is first, so woont comes before mijn oma.',
          },
          {
            nl: 'Vandaag werkt hij thuis.',
            en: 'Today he is working at home.',
          },
        ],
      },
      {
        heading: 'Time words at the front',
        body: "Time words are the most common trigger for inversion: vandaag, morgen, gisteren, nu, daarna, elke dag. Put one first when you want to set the scene, and the subject follows the verb. Elke ochtend fiets ik naar mijn werk and Daarna gingen wij naar huis use exactly the same pattern, with the second verb still at the end.",
        examples: [
          {
            nl: 'Elke ochtend fiets ik naar mijn werk.',
            en: 'Every morning I cycle to work.',
          },
          {
            nl: 'Gisteren heeft zij een nieuwe jas gekocht.',
            en: 'Yesterday she bought a new coat.',
            note: 'heeft is second; the participle stays at the end.',
          },
          {
            nl: 'Nu moet ik gaan.',
            en: 'Now I have to go.',
          },
        ],
      },
      {
        heading: 'Objects and other words at the front',
        body: "An object can open a sentence too, usually because you want to contrast or emphasise it. Dat boek lees ik niet and Die fiets heb ik gisteren gekocht both put the object first and the subject after the verb. The rule does not care what stands in slot one: as long as it is not the subject, the subject moves back.",
        examples: [
          {
            nl: 'Dat boek lees ik niet.',
            en: 'I am not reading that book.',
          },
          {
            nl: 'Die fiets heb ik gisteren gekocht.',
            en: 'I bought that bicycle yesterday.',
          },
          {
            nl: 'Mijn jas hang ik in de kast.',
            en: 'I hang my coat in the cupboard.',
            note: 'The object mijn jas is first, so ik comes after hang.',
          },
        ],
      },
      {
        heading: 'Inversion is not the same as a question',
        body: "Questions use the same swap, but a statement with inversion stays a statement: Morgen ga ik naar school is not a question, while Ga ik morgen naar school? is. You hear the difference in intonation, and in writing the question mark does the work. Inversion is also required rather than optional: after a fronted word the subject must follow the verb.",
        examples: [
          {
            nl: 'Morgen ga ik naar school.',
            en: 'Tomorrow I am going to school.',
            note: 'A statement with inversion.',
          },
          {
            nl: 'Ga ik morgen naar school?',
            en: 'Am I going to school tomorrow?',
            note: 'The same words as a question: verb first, question mark.',
          },
          {
            nl: 'Ik ga morgen naar school.',
            en: 'I am going to school tomorrow.',
            note: 'No fronted word, so no inversion.',
          },
        ],
      },
    ],
    rules: [
      'Front a time or place word? Put the verb straight after it: Morgen ga ik...',
      'Let the subject follow the verb: In Utrecht woont mijn oma.',
      'Keep the second verb at the end: Gisteren heeft zij een jas gekocht.',
      'Never leave the subject in front: ~~Morgen ik ga~~ -> Morgen ga ik.',
      'Invert only in main clauses: ...omdat ik morgen naar school ga.',
    ],
    commonMistakes: [
      '~~Morgen ik ga naar de stad~~ -> Morgen ga ik naar de stad.',
      '~~Gisteren hij heeft gewerkt~~ -> Gisteren heeft hij gewerkt.',
      '~~In Amsterdam mijn zus woont~~ -> In Amsterdam woont mijn zus.',
      '~~Vandaag ik moet werken~~ -> Vandaag moet ik werken.',
      '~~Dat boek ik lees niet~~ -> Dat boek lees ik niet.',
    ],
    relatedVocab: ['gaan', 'komen', 'werk', 'stad', 'trein', 'dag'],
  },
  {
    id: 'questions',
    title: 'Questions',
    dutchTitle: 'Vragen',
    level: 'A1',
    tags: ['questions'],
    summary:
      "Dutch makes yes/no questions by putting the finite verb first, and WH questions by putting the question word first and the verb second. The one extra detail is that the -t disappears when jij or je stands after the verb.",
    sections: [
      {
        heading: 'Yes/no questions: verb first',
        body: "To turn a statement into a yes/no question, swap the subject and the finite verb: Jij woont in Leiden becomes Woon jij in Leiden? The -t of woont disappears, because jij and je only take -t when they come before the verb. Answer with ja or nee and repeat the subject and verb: Ja, ik woon in Leiden.",
        examples: [
          {
            nl: 'Kom je uit Nederland?',
            en: 'Are you from the Netherlands?',
            note: 'kom, not komt, because je follows the verb.',
          },
          {
            nl: 'Heb je een fiets?',
            en: 'Do you have a bicycle?',
          },
          {
            nl: 'Is het huis groot?',
            en: 'Is the house big?',
          },
        ],
      },
      {
        heading: 'WH questions',
        body: "WH questions start with the question word, then the verb, then the subject: Waar woon je? The important words are wie (who), wat (what), waar (where), wanneer (when), waarom (why), hoe (how) and welke (which). The verb behaves as in a yes/no question, so jij and je lose their -t again: Waar werk jij?",
        examples: [
          {
            nl: 'Waar woon je?',
            en: 'Where do you live?',
          },
          {
            nl: 'Wanneer komt de trein?',
            en: 'When does the train come?',
            note: 'The subject is de trein, so komt keeps its -t.',
          },
          {
            nl: 'Waarom werk jij op zondag?',
            en: 'Why do you work on Sunday?',
            note: 'jij follows the verb, so werk drops the -t.',
          },
          {
            nl: 'Welke fiets is van jou?',
            en: 'Which bicycle is yours?',
          },
        ],
      },
      {
        heading: 'waar + preposition, or preposition + wie',
        body: "For things, waar joins the preposition to make one word: waarop, waarmee, waarvoor, waarin, waarover. For people the preposition stays in front of wie: met wie, van wie, aan wie. In fast speech you will also hear Waar wacht je op?, but the written standard keeps the preposition attached: Waarop wacht je?",
        examples: [
          {
            nl: 'Waarop wacht je?',
            en: 'What are you waiting for?',
          },
          {
            nl: 'Met wie ga je naar de stad?',
            en: 'Who are you going to the city with?',
          },
          {
            nl: 'Waarmee schrijf je dat?',
            en: 'What are you writing that with?',
          },
        ],
      },
      {
        heading: 'Short questions in daily conversation',
        body: "Everyday questions are often just a few words, and a handful of fixed ones come back all the time: Hoe gaat het? Hoe heet je? Wat kost het? For a polite question use u instead of je and keep the -t: Woont u in Utrecht? A question can also contain a negative, which turns it into an invitation or a check: Kom je niet mee?",
        examples: [
          {
            nl: 'Hoe heet je?',
            en: 'What is your name?',
          },
          {
            nl: 'Woont u in Utrecht?',
            en: 'Do you live in Utrecht?',
            note: 'u keeps the -t.',
          },
          {
            nl: 'Kom je niet mee?',
            en: 'Aren’t you coming along?',
            note: 'A negative question often invites a yes.',
          },
          {
            nl: 'Wat kost een koffie?',
            en: 'How much is a coffee?',
          },
        ],
      },
    ],
    rules: [
      'Put the finite verb before the subject: Woon je in Utrecht?',
      'Drop the -t when jij or je follows the verb: Woon jij..., Kom je...',
      'Start WH questions with the question word, then the verb: Waar woon je?',
      'Use waar + preposition for things: Waarop wacht je?',
      'Use preposition + wie for people: Met wie praat je?',
      'Use u with the -t: Woont u hier?',
    ],
    commonMistakes: [
      '~~Jij woont waar?~~ -> Waar woon jij?',
      '~~Waar je woont?~~ -> Waar woon je?',
      '~~Woont jij in Leiden?~~ -> Woon jij in Leiden?',
      '~~Wie ga je mee?~~ -> Met wie ga je?',
      '~~Wat je doet?~~ -> Wat doe je?',
    ],
    relatedVocab: ['trein', 'werk', 'fiets', 'koffie', 'school', 'komen'],
  },
  {
    id: 'negation',
    title: 'Negation: niet and geen',
    dutchTitle: 'Ontkenning',
    level: 'A2',
    tags: ['negation'],
    summary:
      "Dutch says 'not' in two ways: geen before an indefinite noun and niet everywhere else. Choosing the wrong one, or putting niet where English puts it, is one of the most common mistakes at this level.",
    sections: [
      {
        heading: 'geen or niet?',
        body: "Use geen when the thing you deny is an indefinite noun: een fiets, or a noun with no article at all. Ik heb geen fiets means I do not have a bicycle, and Ik drink geen koffie means I do not drink coffee. Use niet for everything else: verbs, adjectives, definite nouns and names. Ik werk niet, Het huis is niet groot, Ik ken de man niet.",
        examples: [
          {
            nl: 'Ik heb geen fiets.',
            en: 'I do not have a bicycle.',
            note: 'een fiets becomes geen fiets.',
          },
          {
            nl: 'Zij drinkt geen koffie.',
            en: 'She does not drink coffee.',
            note: 'An uncountable noun with no article also takes geen.',
          },
          {
            nl: 'Het huis is niet groot.',
            en: 'The house is not big.',
            note: 'An adjective takes niet.',
          },
          {
            nl: 'Ik ken de man niet.',
            en: 'I do not know the man.',
            note: 'A definite noun takes niet, and niet goes at the end.',
          },
        ],
      },
      {
        heading: 'Where niet goes',
        body: "Niet likes the end of the sentence: after the verb and after the object. It stands before a prepositional phrase and before a second verb at the end of the clause. Compare Ik zie hem niet with Hij komt niet naar het feest and Ik kan vandaag niet komen; in all three, niet sits as late as it can.",
        examples: [
          {
            nl: 'Ik zie hem niet.',
            en: 'I do not see him.',
            note: 'niet comes after the object.',
          },
          {
            nl: 'Hij komt niet naar het feest.',
            en: 'He is not coming to the party.',
            note: 'niet comes before the place phrase.',
          },
          {
            nl: 'Ik kan vandaag niet komen.',
            en: 'I cannot come today.',
            note: 'niet comes before the final verb.',
          },
          {
            nl: 'Wij wonen niet in Amsterdam.',
            en: 'We do not live in Amsterdam.',
          },
        ],
      },
      {
        heading: 'Words that already say no',
        body: "Nooit (never), niemand (nobody), niets (nothing) and nergens (nowhere) already make a sentence negative, so Dutch does not add niet. Ik heb nooit tijd and Zij ziet niemand are complete and correct on their own. English speakers often add a second negative out of habit, but in Dutch that sounds wrong.",
        examples: [
          {
            nl: 'Ik heb nooit tijd.',
            en: 'I never have time.',
            note: 'No extra niet is needed.',
          },
          {
            nl: 'Zij ziet niemand.',
            en: 'She sees nobody.',
          },
          {
            nl: 'Wij gaan nergens heen.',
            en: 'We are not going anywhere.',
            note: 'nergens plus heen, without niet.',
          },
        ],
      },
      {
        heading: 'niet ... maar: correcting something',
        body: "When you correct a wrong idea, put niet or geen directly in front of the word you deny and continue with maar: Ik ga niet naar Utrecht, maar naar Leiden. With an indefinite noun the correction uses geen: Zij drinkt geen koffie, maar thee. The word after maar replaces the denied word, so both sides should have the same kind of form.",
        examples: [
          {
            nl: 'Ik ga niet naar Utrecht, maar naar Leiden.',
            en: 'I am not going to Utrecht, but to Leiden.',
          },
          {
            nl: 'Zij drinkt geen koffie, maar thee.',
            en: 'She does not drink coffee, but tea.',
          },
          {
            nl: 'Het is niet koud, maar warm.',
            en: 'It is not cold, but warm.',
          },
        ],
      },
    ],
    rules: [
      'Use geen before an indefinite noun: Ik heb geen tijd.',
      'Use niet for verbs, adjectives and definite nouns: Ik werk niet, Ik ken de man niet.',
      'Put niet as late as possible: Ik zie hem niet, Ik kan niet komen.',
      'Do not add niet to nooit, niemand, niets or nergens.',
      'Use niet ... maar or geen ... maar to correct: niet naar Utrecht, maar naar Leiden.',
    ],
    commonMistakes: [
      '~~Ik heb niet een fiets~~ -> Ik heb geen fiets.',
      '~~Ik heb geen tijd niet~~ -> Ik heb geen tijd.',
      '~~Ik ken niet hem~~ -> Ik ken hem niet.',
      '~~Hij is geen thuis~~ -> Hij is niet thuis.',
      '~~Ik heb nooit geen tijd~~ -> Ik heb nooit tijd.',
    ],
    relatedVocab: ['fiets', 'tijd', 'koffie', 'gaan', 'hebben', 'werk'],
  },
  {
    id: 'present-tense',
    title: 'Present tense',
    dutchTitle: 'Tegenwoordige tijd',
    level: 'A1',
    tags: ['verb-tense'],
    summary:
      "The present tense is built from the stem of the verb: the ik-form is the stem, jij and hij add -t, and the plural uses the whole infinitive. Only zijn and hebben are truly irregular and need to be learned by heart.",
    sections: [
      {
        heading: 'Find the stem',
        body: "Take the infinitive and remove -en: wonen gives woon, werken gives werk, maken gives maak. Watch the spelling, because the stem keeps the long vowel of the infinitive: maken has a double a, and huren becomes huur. A short vowel keeps its double consonant in the plural forms, which is why pakken gives wij pakken but ik pak.",
        examples: [
          {
            nl: 'Ik woon in Utrecht.',
            en: 'I live in Utrecht.',
            note: 'wonen -> woon.',
          },
          {
            nl: 'Ik maak een foto.',
            en: 'I am taking a photo.',
            note: 'maken -> maak, with a double a.',
          },
          {
            nl: 'Wij pakken de trein.',
            en: 'We are taking the train.',
            note: 'The ik-form is pak; the double k only returns in the plural.',
          },
        ],
      },
      {
        heading: 'ik, jij, hij, wij',
        body: "The endings are simple: ik takes the stem, jij and hij add -t, and wij, jullie and zij take the whole infinitive. There is only one -t, never two: hij woont, not hij wooont. Once you know the stem you already know four of the six forms, so this is the cheapest grammar in Dutch.",
        examples: [
          {
            nl: 'Jij werkt bij een bank.',
            en: 'You work at a bank.',
            note: 'werk plus t.',
          },
          {
            nl: 'Hij woont in Delft.',
            en: 'He lives in Delft.',
          },
          {
            nl: 'Wij wonen in Utrecht.',
            en: 'We live in Utrecht.',
            note: 'The plural is the infinitive.',
          },
          {
            nl: 'Zij werken vandaag thuis.',
            en: 'They are working at home today.',
          },
        ],
      },
      {
        heading: 'jij after the verb: no -t',
        body: "When jij or je stands after the verb, the -t drops: Jij woont in Utrecht becomes Woon jij in Utrecht? and Kom je mee? The same happens when a fronted word pushes jij back: Morgen werk jij thuis. Hij and zij keep their -t in that position, so Morgen werkt hij thuis stays correct.",
        examples: [
          {
            nl: 'Woon je in Utrecht?',
            en: 'Do you live in Utrecht?',
            note: 'je follows the verb, so no -t.',
          },
          {
            nl: 'Morgen werk jij thuis.',
            en: 'Tomorrow you are working at home.',
            note: 'jij follows the verb: werk, not werkt.',
          },
          {
            nl: 'Morgen werkt hij thuis.',
            en: 'Tomorrow he is working at home.',
            note: 'hij keeps the -t.',
          },
          {
            nl: 'Woont je vader in Utrecht?',
            en: 'Does your father live in Utrecht?',
            note: 'The subject is je vader, so the -t stays.',
          },
        ],
      },
      {
        heading: 'zijn and hebben',
        body: "Zijn (to be) and hebben (to have) are irregular and used constantly, so learn the whole pattern. Zijn goes ik ben, jij bent, hij is, wij zijn; hebben goes ik heb, jij hebt, hij heeft, wij hebben. Age uses zijn in Dutch: Ik ben twintig jaar, never Ik heb twintig jaar.",
        examples: [
          {
            nl: 'Ik ben moe.',
            en: 'I am tired.',
          },
          {
            nl: 'Hij heeft een auto.',
            en: 'He has a car.',
          },
          {
            nl: 'Wij zijn twintig jaar.',
            en: 'We are twenty years old.',
            note: 'Age takes zijn, not hebben.',
          },
          {
            nl: 'Heb je een boek?',
            en: 'Do you have a book?',
            note: 'heb, because je follows the verb.',
          },
        ],
      },
    ],
    rules: [
      'Take the infinitive, drop -en and use that for ik: wonen -> ik woon.',
      'Add -t for jij and hij: jij woont, hij woont.',
      'Use the whole infinitive for wij, jullie and zij: wij wonen.',
      'Drop the -t when jij or je follows the verb: Woon je in Utrecht?',
      'Learn zijn and hebben by heart: ik ben, jij bent, hij is; ik heb, jij hebt, hij heeft.',
    ],
    commonMistakes: [
      '~~Ik woont in Utrecht~~ -> Ik woon in Utrecht.',
      '~~Hij wonen in Delft~~ -> Hij woont in Delft.',
      '~~Woont jij in Leiden?~~ -> Woon jij in Leiden?',
      '~~Ik is moe~~ -> Ik ben moe.',
      '~~Hij heeft twintig jaar~~ -> Hij is twintig jaar.',
    ],
    relatedVocab: ['zijn', 'hebben', 'maken', 'kopen', 'gaan', 'komen'],
  },
  {
    id: 'past-tense',
    title: 'Simple past',
    dutchTitle: 'Verleden tijd',
    level: 'A2',
    tags: ['verb-tense'],
    summary:
      "Regular verbs form the simple past with -te or -de, chosen by the last sound of the stem, while strong verbs change their vowel. The simple past is the natural tense for stories and descriptions, which is why it is worth practising separately from the perfect tense.",
    sections: [
      {
        heading: '-te or -de?',
        body: "Weak (regular) verbs take -te or -de after the stem, and the plural adds -n: werkte, werkten, woonde, woonden. The choice depends on the last sound of the stem, not on the infinitive. If that sound is t, k, f, s, ch or p, use -te; for every other sound use -de.",
        examples: [
          {
            nl: 'Ik woonde in Delft.',
            en: 'I lived in Delft.',
            note: 'woon ends in n, so woonde.',
          },
          {
            nl: 'Hij werkte gisteren.',
            en: 'He worked yesterday.',
            note: 'werk ends in k, so werkte.',
          },
          {
            nl: 'Wij maakten een taart.',
            en: 'We made a cake.',
            note: 'maak plus te plus n.',
          },
          {
            nl: 'Zij speelden buiten.',
            en: 'They were playing outside.',
            note: 'speel ends in l, so speelde.',
          },
        ],
      },
      {
        heading: '’t kofschip in practice',
        body: "The rule is often taught with the nonsense word ’t kofschip, or ’t fokschaap: those letters are exactly the ones that take -te. Always test the last letter of the stem as you hear it, so leven gives leefde (f) and reizen gives reisde (s). Praten already ends in a t, so it becomes praatte, spelled with a double t.",
        examples: [
          {
            nl: 'Wij leefden lang in het buitenland.',
            en: 'We lived abroad for a long time.',
            note: 'The stem is leef, so leefde.',
          },
          {
            nl: 'Zij reisde met de trein.',
            en: 'She travelled by train.',
            note: 'The stem is reis, so reisde.',
          },
          {
            nl: 'Hij praatte met de buurman.',
            en: 'He talked to the neighbour.',
            note: 'The stem praat ends in t, so praatte.',
          },
        ],
      },
      {
        heading: 'Strong verbs change their vowel',
        body: "Strong verbs do not take -te or -de at all; they change their vowel and have to be learned one by one. Lopen becomes liep, zien becomes zag, komen becomes kwam, gaan becomes ging, and zijn and hebben become was and had. The plural is usually the same form with -en: liepen, zagen, kwamen.",
        examples: [
          {
            nl: 'Gisteren ging ik naar de markt.',
            en: 'Yesterday I went to the market.',
          },
          {
            nl: 'Wij zagen een mooie film.',
            en: 'We saw a good film.',
          },
          {
            nl: 'Zij waren thuis.',
            en: 'They were at home.',
            note: 'zijn becomes was or waren.',
          },
          {
            nl: 'Ik had geen tijd.',
            en: 'I had no time.',
            note: 'hebben becomes had or hadden.',
          },
        ],
      },
      {
        heading: 'Imperfectum or perfectum?',
        body: "Use the simple past (imperfectum) for background, descriptions and stories: Toen ik klein was, woonde ik in Delft. Use the perfect tense (perfectum) for one finished action, especially in conversation: Ik heb gisteren gewerkt. Both are often correct, and in speech the perfect tense is very common, but a longer story sounds far better in the simple past.",
        examples: [
          {
            nl: 'Toen ik klein was, woonde ik in Delft.',
            en: 'When I was little, I lived in Delft.',
            note: 'Background: simple past.',
          },
          {
            nl: 'Ik heb gisteren gewerkt.',
            en: 'I worked yesterday.',
            note: 'One finished action: perfect tense.',
          },
          {
            nl: 'Het was koud en het regende.',
            en: 'It was cold and it was raining.',
            note: 'Description: simple past.',
          },
        ],
      },
    ],
    rules: [
      'Add -te or -de to the stem: werkte, woonde.',
      'Use -te when the stem ends in t, k, f, s, ch or p (’t kofschip).',
      'Add -n for the plural: wij werkten, zij woonden.',
      'Learn strong verbs as pairs: lopen - liep, zien - zag, gaan - ging.',
      'Use the simple past for stories and descriptions, the perfect tense for finished actions.',
    ],
    commonMistakes: [
      '~~Hij werkde gisteren~~ -> Hij werkte gisteren.',
      '~~Zij woonte in Delft~~ -> Zij woonde in Delft.',
      '~~Zij maakde een taart~~ -> Zij maakte een taart.',
      '~~Ik gingde naar school~~ -> Ik ging naar school.',
      '~~Wij werkte de hele dag~~ -> Wij werkten de hele dag.',
    ],
    relatedVocab: ['zijn', 'hebben', 'maken', 'gaan', 'komen', 'werk'],
  },
  {
    id: 'perfect-tense',
    title: 'Perfect tense',
    dutchTitle: 'Voltooide tijd',
    level: 'A2',
    tags: ['verb-tense'],
    summary:
      "The perfect tense is hebben or zijn plus a past participle at the end of the sentence. Getting the auxiliary right and remembering where ge- goes decide whether the sentence sounds Dutch or foreign.",
    sections: [
      {
        heading: 'hebben or zijn?',
        body: "Most verbs take hebben: Ik heb een boek gekocht, Wij hebben gewerkt. Zijn is used with verbs that describe a movement from one place to another or a change of state, such as gaan, komen, vertrekken, aankomen, opstaan and worden, and also with blijven and zijn itself. The participle always stands at the end of the sentence.",
        examples: [
          {
            nl: 'Ik heb een boek gekocht.',
            en: 'I have bought a book.',
            note: 'kopen takes hebben.',
          },
          {
            nl: 'Wij zijn naar Amsterdam gegaan.',
            en: 'We have gone to Amsterdam.',
            note: 'Movement from place to place: zijn.',
          },
          {
            nl: 'Zij is in Utrecht gebleven.',
            en: 'She has stayed in Utrecht.',
            note: 'blijven takes zijn.',
          },
        ],
      },
      {
        heading: 'Regular participles: ge- + stem + t or d',
        body: "For regular verbs the participle is ge- plus the stem plus -t or -d, and ’t kofschip decides which. Werken gives gewerkt, wonen gives gewoond, maken gives gemaakt. The participle moves to the end of the sentence, so the auxiliary carries the second slot: Ik heb de hele dag gewerkt.",
        examples: [
          {
            nl: 'Hij heeft de hele dag gewerkt.',
            en: 'He has worked all day.',
            note: 'The stem werk takes -t.',
          },
          {
            nl: 'Wij hebben in Utrecht gewoond.',
            en: 'We lived in Utrecht.',
            note: 'The stem woon takes -d.',
          },
          {
            nl: 'Zij hebben een taart gemaakt.',
            en: 'They have made a cake.',
            note: 'maken keeps its long a and takes -t.',
          },
        ],
      },
      {
        heading: 'No ge- with be-, ver-, ge-, ont-, her-',
        body: "Verbs with the inseparable prefixes be-, ver-, ge-, ont-, her- and er- never take ge- in the participle: vergeten stays vergeten, ontmoeten becomes ontmoet, herhalen becomes herhaald. Strong verbs do keep the ge-, but they change their vowel and usually end in -en: kopen gives gekocht, lezen gives gelezen. So the prefix tells you that the ge- goes nowhere.",
        examples: [
          {
            nl: 'Ik ben mijn sleutels vergeten.',
            en: 'I have forgotten my keys.',
            note: 'The ver- prefix means no ge-.',
          },
          {
            nl: 'Wij hebben hem nooit ontmoet.',
            en: 'We have never met him.',
            note: 'The ont- prefix means no ge-.',
          },
          {
            nl: 'Ik heb dat boek gelezen.',
            en: 'I have read that book.',
            note: 'Strong verb: ge- plus lezen gives gelezen.',
          },
        ],
      },
      {
        heading: 'Special participles: look for the pattern',
        body: "Many common verbs have a special participle that you have to learn, but most fall into a few groups. ij becomes e (kijken, gekeken), ie becomes o (kiezen, gekozen), i becomes o (drinken, gedronken) and e becomes o (helpen, geholpen). Some verbs simply put ge- in front of the infinitive (komen, gekomen), and a small group ends in -ocht or -acht (kopen, gekocht; denken, gedacht). The word lists page has a ready-made list for each group.",
        examples: [
          {
            nl: 'De kinderen hebben naar een film gekeken.',
            en: 'The children have watched a film.',
            note: 'ij becomes e: kijken, gekeken.',
          },
          {
            nl: 'Wij hebben een liedje gezongen.',
            en: 'We have sung a song.',
            note: 'i becomes o: zingen, gezongen.',
          },
          {
            nl: 'De postbode heeft een pakje gebracht.',
            en: 'The postman has brought a parcel.',
            note: 'Ends in -acht: brengen, gebracht.',
          },
        ],
      },
      {
        heading: 'Separable verbs: ge- inside the word',
        body: "With a separable verb, ge- does not go in front of the whole verb but between the prefix and the rest: aankomen gives aangekomen, opstaan gives opgestaan, aantrekken gives aangetrokken. In the sentence the participle still stands at the end: De trein is om negen uur aangekomen. Here zijn is the auxiliary, because arriving and getting up are movements and changes.",
        examples: [
          {
            nl: 'De trein is om negen uur aangekomen.',
            en: 'The train arrived at nine o’clock.',
            note: 'aan plus ge plus komen.',
          },
          {
            nl: 'Ik ben om zeven uur opgestaan.',
            en: 'I got up at seven o’clock.',
            note: 'op plus ge plus staan.',
          },
          {
            nl: 'Hij heeft zijn jas aangedaan.',
            en: 'He has put on his coat.',
            note: 'aan plus ge plus daan.',
          },
        ],
      },
    ],
    rules: [
      'Use hebben with most verbs and zijn with movement, change and blijven.',
      'Put the past participle at the end of the sentence.',
      'Form regular participles with ge- + stem + t or d: gewerkt, gewoond, gemaakt.',
      'Add no ge- after be-, ver-, ge-, ont-, her- or er-: vergeten, ontmoet, begonnen.',
      'Keep ge- inside a separable verb: aangekomen, opgestaan, aangedaan.',
      'Learn strong participles with their verb: kopen - gekocht, lezen - gelezen.',
    ],
    commonMistakes: [
      '~~Ik heb naar school gegaan~~ -> Ik ben naar school gegaan.',
      '~~Ik ben een boek gekocht~~ -> Ik heb een boek gekocht.',
      '~~Hij heeft het gevergeten~~ -> Hij heeft het vergeten.',
      '~~De trein is geaankomen~~ -> De trein is aangekomen.',
      '~~Wij hebben naar huis gegaan~~ -> Wij zijn naar huis gegaan.',
    ],
    relatedVocab: ['kopen', 'gaan', 'aankomen', 'opstaan', 'hebben', 'zijn'],
  },
  {
    id: 'modals',
    title: 'Modal verbs',
    dutchTitle: 'Modale werkwoorden',
    level: 'A2',
    tags: ['modals'],
    summary:
      "Kunnen, moeten, mogen, willen and zullen sit in the second slot and push the infinitive to the end, with no te in between. Their singular forms are irregular, so they are best learned as one small set.",
    sections: [
      {
        heading: 'The five modals and what they mean',
        body: "Dutch has five common modal verbs: kunnen (can, be able to), moeten (must, have to), mogen (may, be allowed to), willen (want to) and zullen (will, shall). They say how possible, necessary or allowed something is, and they are followed by another verb. Mag ik hier zitten? asks for permission, while Ik moet hier zitten states an obligation.",
        examples: [
          {
            nl: 'Ik kan goed zwemmen.',
            en: 'I can swim well.',
          },
          {
            nl: 'Wij moeten vandaag werken.',
            en: 'We have to work today.',
          },
          {
            nl: 'Mag ik hier zitten?',
            en: 'May I sit here?',
          },
        ],
      },
      {
        heading: 'The infinitive goes to the end, without te',
        body: "When a modal is in the sentence, the other verb becomes an infinitive and moves to the end. There is no te between them: Ik wil een boek kopen, never Ik wil te kopen. This is the same second-verb-to-the-end pattern you already know from the perfect tense.",
        examples: [
          {
            nl: 'Ik wil een boek kopen.',
            en: 'I want to buy a book.',
          },
          {
            nl: 'Hij moet naar school gaan.',
            en: 'He has to go to school.',
          },
          {
            nl: 'Wij kunnen morgen niet komen.',
            en: 'We cannot come tomorrow.',
            note: 'niet stands before the final infinitive.',
          },
        ],
      },
      {
        heading: 'The forms: mostly no -t',
        body: "Modals are irregular in the singular: ik kan, jij kunt, hij kan, wij kunnen; ik moet, hij moet; ik mag, hij mag; ik zal, hij zal. Notice that hij and zij never add a -t to a modal: hij kan, hij moet, hij wil. Only willen keeps a -t in the second person: jij wilt, but hij wil. In speech you will also hear jij kan, but the form with -t is safer in writing.",
        examples: [
          {
            nl: 'Ik kan vandaag niet komen.',
            en: 'I cannot come today.',
          },
          {
            nl: 'Zij wil een nieuwe fiets.',
            en: 'She wants a new bicycle.',
            note: 'willen: hij and zij take wil, without -t.',
          },
          {
            nl: 'Jij kunt goed koken.',
            en: 'You can cook well.',
            note: 'kunnen: jij kunt.',
          },
          {
            nl: 'Wij mogen hier niet roken.',
            en: 'We are not allowed to smoke here.',
          },
        ],
      },
      {
        heading: 'Modals without a second verb',
        body: "A modal can stand alone when the second verb is obvious from the situation: Ik moet weg, Ik kan niet, Hij wil niet. Zullen is used for plans and suggestions: Ik zal je morgen bellen, and Zullen we koffie drinken? means shall we have coffee. Remember that moeten is strong: it means you really have to, not that you probably should.",
        examples: [
          {
            nl: 'Ik moet weg.',
            en: 'I have to go.',
            note: 'gaan is understood.',
          },
          {
            nl: 'Zullen we koffie drinken?',
            en: 'Shall we have coffee?',
            note: 'A suggestion, not a question about the future.',
          },
          {
            nl: 'Ik zal je morgen bellen.',
            en: 'I will call you tomorrow.',
          },
        ],
      },
    ],
    rules: [
      'Put the infinitive at the end and leave out te: Ik wil een boek kopen.',
      'Keep the modal in the second slot: Ik kan morgen niet komen.',
      'Use kunnen for ability, moeten for necessity, mogen for permission, willen for wishes and zullen for plans.',
      'Never add -t to hij or zij after a modal: hij kan, hij moet, hij wil.',
      'Use zullen in questions for suggestions: Zullen we gaan?',
    ],
    commonMistakes: [
      '~~Ik wil te kopen een boek~~ -> Ik wil een boek kopen.',
      '~~Hij kannt zwemmen~~ -> Hij kan zwemmen.',
      '~~Ik moog naar huis~~ -> Ik mag naar huis.',
      '~~Wij kunnen niet te komen~~ -> Wij kunnen niet komen.',
      '~~Ik moet te werken vandaag~~ -> Ik moet vandaag werken.',
    ],
    relatedVocab: ['gaan', 'komen', 'kopen', 'werk', 'blijven', 'maken'],
  },
  {
    id: 'separable-verbs',
    title: 'Separable verbs',
    dutchTitle: 'Scheidbare werkwoorden',
    level: 'A2',
    tags: ['separable-verbs'],
    summary:
      "Many Dutch verbs are a stressed prefix plus a verb, and in a main clause that prefix jumps to the end of the sentence. With a modal, with te and in the perfect tense the two parts stay together, which is where the spelling gets interesting.",
    sections: [
      {
        heading: 'Prefix plus verb',
        body: "Verbs such as opstaan (to get up), aankomen (to arrive), aantrekken (to put on) and uittrekken (to take off) are built from a stressed prefix and an ordinary verb. The prefix changes the meaning completely, and in the dictionary the parts are written as one word. In a main clause with no other verb, the prefix leaves the verb and travels to the end.",
        examples: [
          {
            nl: 'Ik sta om zeven uur op.',
            en: 'I get up at seven o’clock.',
            note: 'opstaan: op goes to the end.',
          },
          {
            nl: 'De trein komt om negen uur aan.',
            en: 'The train arrives at nine o’clock.',
            note: 'aankomen: aan goes to the end.',
          },
          {
            nl: 'Hij trekt zijn jas aan.',
            en: 'He puts on his coat.',
          },
        ],
      },
      {
        heading: 'The prefix at the end of the sentence',
        body: "When the prefix splits off, the rest of the sentence stands between the verb and the prefix: Ik trek mijn schoenen aan, Wij komen morgen om acht uur aan. The prefix never stays next to the verb, and that is the mistake to watch for. Read to the end of the sentence before you decide where the verb finishes.",
        examples: [
          {
            nl: 'Ik trek mijn schoenen aan.',
            en: 'I put on my shoes.',
            note: 'Not ~~Ik aantrek mijn schoenen~~.',
          },
          {
            nl: 'Wij komen morgen om acht uur aan.',
            en: 'We arrive tomorrow at eight o’clock.',
          },
          {
            nl: 'Zij staat elke dag om zes uur op.',
            en: 'She gets up at six o’clock every day.',
          },
        ],
      },
      {
        heading: 'Together again: with a modal, with te, in a subclause',
        body: "As soon as another verb joins the sentence, the separable verb stays whole and both parts go to the end. That happens with a modal (Ik wil vroeg opstaan), with te (Ik probeer vroeg op te staan) and in a subordinate clause (...omdat ik vroeg opsta). With te, the little word te slips in between the two parts.",
        examples: [
          {
            nl: 'Ik wil morgen vroeg opstaan.',
            en: 'I want to get up early tomorrow.',
          },
          {
            nl: 'Ik probeer om zeven uur op te staan.',
            en: 'I am trying to get up at seven o’clock.',
            note: 'te goes between op and staan.',
          },
          {
            nl: 'Hij zegt dat hij om zes uur opstaat.',
            en: 'He says that he gets up at six o’clock.',
          },
        ],
      },
      {
        heading: 'Past participle: ge- in the middle',
        body: "In the perfect tense ge- does not go in front of the verb but between the prefix and the rest: opgestaan, aangekomen, aangetrokken, uitgetrokken. The participle still stands at the end of the sentence, so the prefix reappears there in a new shape: Ik ben om zeven uur opgestaan. Watch out for verbs with be-, ver-, ge-, ont- or her-: those prefixes are not separable, so vertrekken never splits.",
        examples: [
          {
            nl: 'Ik ben om zeven uur opgestaan.',
            en: 'I got up at seven o’clock.',
            note: 'op plus ge plus staan.',
          },
          {
            nl: 'De trein is om negen uur aangekomen.',
            en: 'The train arrived at nine o’clock.',
          },
          {
            nl: 'Zij heeft haar schoenen aangetrokken.',
            en: 'She has put on her shoes.',
          },
          {
            nl: 'Wij zijn gisteren vertrokken.',
            en: 'We left yesterday.',
            note: 'ver- is not a separable prefix: vertrokken, with no ge- and no split.',
          },
        ],
      },
    ],
    rules: [
      'Split the prefix off in a main clause and put it at the end: Ik sta om zeven uur op.',
      'Keep the verb whole with a modal: Ik wil vroeg opstaan.',
      'Put te between prefix and verb: Ik probeer vroeg op te staan.',
      'Put ge- between prefix and verb: opgestaan, aangekomen, aangetrokken.',
      'Never split verbs with be-, ver-, ge-, ont- or her-: vertrekken, vertrokken.',
    ],
    commonMistakes: [
      '~~Ik opsta om zeven uur~~ -> Ik sta om zeven uur op.',
      '~~Ik wil om zeven uur opsta~~ -> Ik wil om zeven uur opstaan.',
      '~~Ik ben geopstaan~~ -> Ik ben opgestaan.',
      '~~De trein is gekomen aan~~ -> De trein is aangekomen.',
      '~~Wij aantrekken onze jas~~ -> Wij trekken onze jas aan.',
    ],
    relatedVocab: ['aankomen', 'opstaan', 'aantrekken', 'uittrekken', 'vertrekken', 'jas'],
  },
  {
    id: 'adjective-endings',
    title: 'Adjective endings',
    dutchTitle: 'Bijvoeglijke naamwoorden',
    level: 'A2',
    tags: ['adjectives'],
    summary:
      "An adjective before a noun usually takes an -e, except after een with a het-word. After zijn, worden or blijven the adjective never takes -e, and material adjectives such as houten keep the same form everywhere.",
    sections: [
      {
        heading: '-e with de-words',
        body: "When an adjective stands directly before a de-word, it takes -e: de grote man, de kleine fiets, de nieuwe auto. This is the default shape of the adjective, and it is safe in almost every position. Think of it as adjective plus e plus the noun, and only worry about the exceptions later.",
        examples: [
          {
            nl: 'De grote man woont hier.',
            en: 'The big man lives here.',
          },
          {
            nl: 'Ik koop een nieuwe fiets.',
            en: 'I am buying a new bicycle.',
            note: 'fiets is a de-word, so nieuw becomes nieuwe.',
          },
          {
            nl: 'De oude school is mooi.',
            en: 'The old school is beautiful.',
          },
        ],
      },
      {
        heading: 'Plurals always take -e',
        body: "Every plural takes -e, whether the singular is a de-word or a het-word: het grote huis becomes de grote huizen, and het kleine kind becomes de kleine kinderen. The plural article is de anyway, so the two rules point in the same direction. This is the one place where you never have to think about de or het.",
        examples: [
          {
            nl: 'De grote huizen zijn duur.',
            en: 'The big houses are expensive.',
          },
          {
            nl: 'De kleine kinderen spelen buiten.',
            en: 'The small children are playing outside.',
          },
          {
            nl: 'Wij hebben twee nieuwe boeken.',
            en: 'We have two new books.',
          },
        ],
      },
      {
        heading: 'No -e after een with a het-word',
        body: "With a het-word and the indefinite article een, the adjective has no ending: een groot huis, een klein kind, een mooi boek. The same happens after geen: geen groot huis. But as soon as the word in front is definite or possessive, the -e returns: het grote huis, mijn grote huis, dit grote huis.",
        examples: [
          {
            nl: 'Wij hebben een groot huis.',
            en: 'We have a big house.',
            note: 'het huis after een: no -e.',
          },
          {
            nl: 'Zij heeft een klein kind.',
            en: 'She has a small child.',
            note: 'het kind after een: no -e.',
          },
          {
            nl: 'Ik lees een mooi boek.',
            en: 'I am reading a beautiful book.',
          },
          {
            nl: 'Mijn grote huis staat in Utrecht.',
            en: 'My big house is in Utrecht.',
            note: 'mijn brings the -e back, even for het huis.',
          },
        ],
      },
      {
        heading: 'Predicative and material adjectives',
        body: "After zijn, worden, blijven and lijken the adjective is not followed by a noun, and then it never takes -e: Het huis is groot, De man is aardig, De huizen zijn oud. Adjectives made from a material also keep their own form before a noun, because they already end in -en or are borrowed words: de houten tafel, een gouden ring, een plastic tas.",
        examples: [
          {
            nl: 'Het huis is groot.',
            en: 'The house is big.',
            note: 'After zijn: no -e.',
          },
          {
            nl: 'De houten tafel is oud.',
            en: 'The wooden table is old.',
            note: 'A material adjective takes no extra -e.',
          },
          {
            nl: 'Wij hebben een plastic tafel.',
            en: 'We have a plastic table.',
          },
          {
            nl: 'De man is aardig.',
            en: 'The man is nice.',
          },
        ],
      },
    ],
    rules: [
      'Add -e before a de-word: de grote man.',
      'Add -e before every plural: de grote huizen, de kleine kinderen.',
      'Leave out -e after een or geen with a het-word: een groot huis.',
      'Add -e after het, deze, die, mijn, jouw: het grote huis, mijn grote huis.',
      'Never add -e after zijn, worden, blijven: Het huis is groot.',
      'Material adjectives stay the same: de houten tafel, een plastic tas.',
    ],
    commonMistakes: [
      '~~een grote huis~~ -> een groot huis.',
      '~~de groot man~~ -> de grote man.',
      '~~Het huis is grote~~ -> Het huis is groot.',
      '~~de houtene tafel~~ -> de houten tafel.',
      '~~een kleine kind~~ -> een klein kind.',
    ],
    relatedVocab: ['huis', 'tafel', 'deur', 'raam', 'schoen', 'auto'],
  },
  {
    id: 'comparison',
    title: 'Comparative and superlative',
    dutchTitle: 'Trappen van vergelijking',
    level: 'A2',
    tags: ['comparison'],
    summary:
      "Dutch compares with -er and -st, and uses dan where English uses 'than'. A few very common words are irregular, and the superlative takes -e whenever it stands before a noun.",
    sections: [
      {
        heading: '-er and -st',
        body: "Most adjectives add -er for the comparative and -st for the superlative: groot becomes groter and grootst, klein becomes kleiner and kleinst. Adjectives ending in -r take -der, so duur becomes duurder, and an adjective ending in a vowel simply adds -er: mooi becomes mooier. Watch the spelling of groot: groter has one o, because the syllable is now open.",
        examples: [
          {
            nl: 'Dit huis is groter dan dat huis.',
            en: 'This house is bigger than that house.',
          },
          {
            nl: 'Mijn fiets is sneller.',
            en: 'My bicycle is faster.',
          },
          {
            nl: 'Deze auto is duurder.',
            en: 'This car is more expensive.',
            note: 'duur plus der.',
          },
        ],
      },
      {
        heading: 'dan means than',
        body: "After a comparative you use dan: Hij is groter dan ik. For 'as ... as' Dutch uses (net) zo ... als: Zij is zo oud als ik, Dit boek is net zo duur als dat boek. To say 'not as ... as', make the sentence negative: De trein is niet zo snel als de auto.",
        examples: [
          {
            nl: 'Zij is ouder dan ik.',
            en: 'She is older than me.',
          },
          {
            nl: 'Hij is even groot als zijn vader.',
            en: 'He is as tall as his father.',
            note: 'even ... als works as well as net zo ... als.',
          },
          {
            nl: 'De trein is niet zo snel als de auto.',
            en: 'The train is not as fast as the car.',
          },
        ],
      },
      {
        heading: 'Irregular comparisons',
        body: "Some very common adjectives are irregular and are best learned as a set: goed - beter - best, veel - meer - meest, weinig - minder - minst, graag - liever - liefst. Graag is an adverb meaning 'gladly', and its comparative liever is everywhere: Ik drink liever koffie. With long adjectives you can also use meer or minder instead of an ending: meer interessant.",
        examples: [
          {
            nl: 'Dit boek is beter dan dat boek.',
            en: 'This book is better than that book.',
          },
          {
            nl: 'Ik drink liever koffie.',
            en: 'I would rather drink coffee.',
            note: 'graag becomes liever.',
          },
          {
            nl: 'Zij heeft de meeste boeken.',
            en: 'She has the most books.',
          },
        ],
      },
      {
        heading: 'The superlative before a noun',
        body: "When the superlative stands before a noun it takes the normal adjective ending, so usually -e: de grootste stad, het mooiste huis, de beste school. Without a noun it stays bare: Dit huis is het grootst. Fixed phrases such as het liefst and het best are extremely frequent in speech: Ik werk het liefst thuis.",
        examples: [
          {
            nl: 'Amsterdam is de grootste stad van Nederland.',
            en: 'Amsterdam is the biggest city in the Netherlands.',
          },
          {
            nl: 'Dit is het mooiste huis.',
            en: 'This is the most beautiful house.',
          },
          {
            nl: 'Ik werk het liefst thuis.',
            en: 'I prefer to work at home.',
            note: 'The fixed superlative of graag.',
          },
          {
            nl: 'Welke fiets is het snelst?',
            en: 'Which bicycle is the fastest?',
            note: 'No noun after the superlative, so no -e.',
          },
        ],
      },
    ],
    rules: [
      'Add -er for the comparative and -st for the superlative: groot - groter - grootst.',
      'Use dan after a comparative: Hij is groter dan ik.',
      'Use (net) zo ... als for equality: Zij is zo oud als ik.',
      'Learn the irregulars: goed - beter - best, veel - meer - meest, graag - liever - liefst.',
      'Add -e when the superlative stands before a noun: de grootste stad.',
    ],
    commonMistakes: [
      '~~Hij is groter als ik~~ -> Hij is groter dan ik.',
      '~~Dit is het meest grootste huis~~ -> Dit is het grootste huis.',
      '~~Zij is meer oud dan ik~~ -> Zij is ouder dan ik.',
      '~~Ik lees graagst~~ -> Ik lees het liefst.',
      '~~Deze auto is duurder als die~~ -> Deze auto is duurder dan die.',
    ],
    relatedVocab: ['huis', 'stad', 'boek', 'auto', 'dag', 'tijd'],
  },
  {
    id: 'subordinate-clauses',
    title: 'Subordinate clauses',
    dutchTitle: 'Bijzinnen',
    level: 'A2',
    tags: ['subordinate-clauses'],
    summary:
      "After words like omdat, dat, als, toen and wanneer all the verbs move to the end of the clause. The word want works differently: it keeps normal main-clause order, and that contrast is the whole trick.",
    sections: [
      {
        heading: 'All verbs to the end',
        body: "A subordinate clause starts with a word such as omdat, dat, als, toen, wanneer, terwijl or hoewel, and then the finite verb goes to the very end. Ik blijf thuis omdat ik ziek ben ends in ben, and Hij zegt dat hij moe is ends in is. This is the mirror image of a main clause, where the verb insists on the second slot.",
        examples: [
          {
            nl: 'Ik blijf thuis omdat ik ziek ben.',
            en: 'I am staying home because I am sick.',
          },
          {
            nl: 'Hij zegt dat hij moe is.',
            en: 'He says that he is tired.',
          },
          {
            nl: 'Zij werkt hier omdat zij van de stad houdt.',
            en: 'She works here because she loves the city.',
          },
        ],
      },
      {
        heading: 'Two verbs? Both go to the end',
        body: "When the subordinate clause has a modal or a perfect tense, the second verb goes to the end and the finite verb comes right before it. ...omdat hij een boek wil kopen ends in wil kopen, and ...omdat zij gisteren heeft gewerkt ends in heeft gewerkt. That order inside the pair never changes.",
        examples: [
          {
            nl: 'Ik denk dat hij een boek wil kopen.',
            en: 'I think that he wants to buy a book.',
          },
          {
            nl: 'Zij zegt dat zij gisteren heeft gewerkt.',
            en: 'She says that she worked yesterday.',
          },
          {
            nl: 'Wij blijven thuis omdat het gaat regenen.',
            en: 'We are staying home because it is going to rain.',
          },
        ],
      },
      {
        heading: 'want is different',
        body: "Want also means 'because', but it is a coordinating word, so the normal main-clause order stays: subject, then verb, then the rest. Compare Ik blijf thuis omdat ik ziek ben with Ik blijf thuis, want ik ben ziek; both are correct, and only omdat sends the verb to the end. As a rule of thumb, want joins two equal sentences and is preceded by a comma.",
        examples: [
          {
            nl: 'Ik blijf thuis, want ik ben ziek.',
            en: 'I am staying home, because I am sick.',
            note: 'Subject then verb: normal main-clause order.',
          },
          {
            nl: 'Zij gaat niet mee, want zij heeft geen tijd.',
            en: 'She is not coming along, because she has no time.',
          },
          {
            nl: 'Ik neem de fiets, want de bus is te laat.',
            en: 'I am taking the bicycle, because the bus is late.',
          },
        ],
      },
      {
        heading: 'als, toen and wanneer',
        body: "Toen is for one moment or period in the past: Toen ik klein was, woonde ik in Delft. Als is for things that repeat or happen in the future: Als het regent, blijf ik thuis, Als je klaar bent, bel je me. Wanneer asks about time and means 'when' in questions: Wanneer komt de trein? After a fronted als or toen clause the main clause inverts: Als het regent, blijf ik thuis.",
        examples: [
          {
            nl: 'Toen ik klein was, woonde ik in Delft.',
            en: 'When I was little, I lived in Delft.',
            note: 'One period in the past: toen, with was at the end.',
          },
          {
            nl: 'Als het regent, blijf ik thuis.',
            en: 'When it rains, I stay home.',
            note: 'A habit: als. The main clause inverts after the comma.',
          },
          {
            nl: 'Ik bel je als ik klaar ben.',
            en: 'I will call you when I am done.',
          },
          {
            nl: 'Wanneer komt de trein?',
            en: 'When does the train come?',
            note: 'A question about time: wanneer.',
          },
        ],
      },
    ],
    rules: [
      'Send the finite verb to the end after omdat, dat, als, toen and wanneer.',
      'Put the second verb before the finite verb: ...omdat hij een boek wil kopen.',
      'Keep normal order after want: ...want ik ben ziek.',
      'Use toen for one moment in the past and als for habits or the future.',
      'Invert the main clause after a fronted clause: Als het regent, blijf ik thuis.',
    ],
    commonMistakes: [
      '~~Ik blijf thuis omdat ik ben ziek~~ -> Ik blijf thuis omdat ik ziek ben.',
      '~~Hij zegt dat hij is moe~~ -> Hij zegt dat hij moe is.',
      '~~Ik blijf thuis want ik ziek ben~~ -> Ik blijf thuis, want ik ben ziek.',
      '~~Toen ik ben klein, woonde ik in Delft~~ -> Toen ik klein was, woonde ik in Delft.',
      '~~Omdat ik wil slapen, ik ga naar bed~~ -> Omdat ik wil slapen, ga ik naar bed.',
    ],
    relatedVocab: ['zijn', 'blijven', 'gaan', 'werk', 'kind', 'dag'],
  },
  {
    id: 'prepositions',
    title: 'Prepositions of place and time',
    dutchTitle: 'Voorzetsels',
    level: 'A2',
    tags: ['prepositions'],
    summary:
      "Dutch prepositions rarely map one-to-one onto English. A surface is 'op', something hanging is 'aan', and many verbs come with a fixed preposition you have to learn as part of the word.",
    sections: [
      {
        heading: 'Place: op, in, aan, bij',
        body:
          "Choose the preposition by the kind of contact. 'Op' is for a horizontal surface you stand or lie on. 'In' is inside something, or inside a city or country. 'Aan' is for contact with a vertical surface or something attached: a picture on the wall, a coat on a hook. 'Bij' means near or at someone's place.",
        examples: [
          { nl: 'Het boek ligt op de tafel.', en: 'The book is lying on the table.', note: 'A horizontal surface takes op.' },
          { nl: 'De sleutels zitten in mijn tas.', en: 'The keys are in my bag.', note: 'Inside a container takes in.' },
          { nl: 'De foto hangt aan de muur.', en: 'The photo hangs on the wall.', note: 'Attached to a vertical surface takes aan.' },
          { nl: 'Ik ben bij de dokter.', en: 'I am at the doctor’s.', note: 'Bij marks proximity or a person’s location.' },
        ],
      },
      {
        heading: 'Movement and transport: naar, van, uit, met',
        body:
          "'Naar' is towards a destination, 'van' is from a starting point, and 'uit' is out of or originally from. For means of transport Dutch uses 'met' for the vehicle, or 'op' for bikes and feet.",
        examples: [
          { nl: 'Wij gaan morgen naar Utrecht.', en: 'We are going to Utrecht tomorrow.' },
          { nl: 'Zij komt uit Engeland.', en: 'She comes from England.' },
          { nl: 'Ik reis met de trein van Amsterdam naar Rotterdam.', en: 'I travel by train from Amsterdam to Rotterdam.' },
          { nl: 'Hij gaat op de fiets naar zijn werk.', en: 'He goes to work by bike.', note: 'Bikes use op de fiets as well as met de fiets.' },
        ],
      },
      {
        heading: 'Time: om, op, in, sinds, tijdens',
        body:
          "Clock times take 'om'. Days and dates take 'op'. Months, years and seasons take 'in'. 'Sinds' means since a point in time, and 'tijdens' means during an event.",
        examples: [
          { nl: 'De trein vertrekt om tien uur.', en: 'The train departs at ten o’clock.' },
          { nl: 'Op maandag werk ik thuis.', en: 'On Mondays I work from home.' },
          { nl: 'In juli ga ik op vakantie.', en: 'In July I am going on holiday.' },
          { nl: 'Ik woon sinds 2021 in Leiden.', en: 'I have lived in Leiden since 2021.' },
        ],
      },
      {
        heading: 'Verbs with a fixed preposition',
        body:
          "Many Dutch verbs carry a preposition that English does not use, or uses a different one. These are not optional: you learn the verb together with its preposition. Questions are built with waar + preposition: wachten op becomes waarop wacht je?",
        examples: [
          { nl: 'Ik wacht op de bus.', en: 'I am waiting for the bus.', note: 'wachten op, not wachten voor.' },
          { nl: 'Zij houdt van koffie.', en: 'She loves coffee.', note: 'houden van = to love.' },
          { nl: 'Wij praten over het weer.', en: 'We are talking about the weather.', note: 'praten over, not praten van.' },
          { nl: 'Waar denk je aan?', en: 'What are you thinking about?', note: 'denken aan; the question splits waar + aan.' },
        ],
      },
    ],
    rules: [
      'Learn a noun with its preposition: op de tafel, aan de muur, in de kast.',
      'Use op for a horizontal surface, aan for something attached, in for inside.',
      'Use om for clock time, op for days and dates, in for months and seasons.',
      'Naar is direction, van is origin, uit is from inside or from a country.',
      'Learn fixed verb + preposition pairs as one chunk: wachten op, denken aan, houden van.',
      'Do not translate English prepositions word for word; check the Dutch chunk.',
    ],
    commonMistakes: [
      '~~Ik ga naar thuis~~ -> Ik ga naar huis (or: Ik ben thuis).',
      '~~De foto hangt op de muur~~ -> De foto hangt aan de muur.',
      '~~In maandag begin ik~~ -> Op maandag begin ik.',
      '~~Ik wacht voor de bus~~ -> Ik wacht op de bus.',
      '~~Wij praten van het weer~~ -> Wij praten over het weer.',
    ],
    relatedVocab: ['huis', 'tafel', 'trein', 'station', 'markt', 'tijd', 'gisteren', 'thuis'],
  },
  {
    id: 'future-tense',
    title: 'The future: gaan, zullen and the present',
    dutchTitle: 'Toekomende tijd',
    level: 'A2',
    tags: ['verb-tense'],
    summary:
      "Dutch has no single future tense. Fixed plans use the present with a time word, intentions use gaan + infinitive, and zullen is for predictions, promises and formal announcements.",
    sections: [
      {
        heading: 'Plans: the present + a time word',
        body:
          "For something that is arranged, Dutch normally keeps the present tense and adds a time expression. 'Morgen ga ik naar Amsterdam' is the everyday future; no auxiliary is needed. This works with almost any verb, as long as the time word makes the future clear.",
        examples: [
          { nl: 'Morgen ga ik naar Amsterdam.', en: 'Tomorrow I am going to Amsterdam.', note: 'Present tense + morgen: the normal way to state a plan.' },
          { nl: 'Volgende week begin ik met de cursus.', en: 'Next week I am starting the course.' },
          { nl: 'Om acht uur vertrekt de trein.', en: 'The train leaves at eight.', note: 'A timetable is always present tense.' },
        ],
      },
      {
        heading: 'Intention and near future: gaan + infinitive',
        body:
          "Gaan + infinitive presents something as about to happen or as an intention. It is common with weather, plans and things you are starting right now. The infinitive always goes to the end of the sentence.",
        examples: [
          { nl: 'Het gaat vanavond regenen.', en: 'It is going to rain tonight.' },
          { nl: 'Ik ga een boek lezen.', en: 'I am going to read a book.' },
          { nl: 'Wij gaan morgen vroeg vertrekken.', en: 'We are going to leave early tomorrow.', note: 'Time word between gaan and the infinitive.' },
        ],
      },
      {
        heading: 'Prediction, promise and formality: zullen + infinitive',
        body:
          "Zullen is not the default future. It expresses a prediction, a promise, an offer or a formal announcement. The forms are ik zal, jij zult, hij zal, wij/jullie/zij zullen; after je in inversion the -t disappears: zul je.",
        examples: [
          { nl: 'Ik zal je morgen bellen.', en: 'I will call you tomorrow.', note: 'A promise.' },
          { nl: 'Het zal wel meevallen.', en: 'It will probably be fine.', note: 'A prediction with uncertainty.' },
          { nl: 'Zul je voorzichtig zijn?', en: 'Will you be careful?', note: 'Inversion: zul je, not zult je.' },
          { nl: 'Morgen zal de minister een toespraak houden.', en: 'Tomorrow the minister will give a speech.', note: 'Formal announcement.' },
        ],
      },
      {
        heading: 'Word order and the future perfect',
        body:
          "The finite verb (ga or zal) comes second; the infinitive closes the sentence. Time and place information sits between them. For an action that will be finished before a future moment, use the future perfect: zullen + past participle + hebben.",
        examples: [
          { nl: 'Ik zal morgen naar school gaan.', en: 'I will go to school tomorrow.', note: 'zal … gaan; morgen in the middle.' },
          { nl: '~~Ik zal naar school gaan morgen~~ -> Ik ga morgen naar school.', en: 'The time word does not go after the infinitive.' },
          { nl: 'Volgende week zal ik het boek gelezen hebben.', en: 'Next week I will have read the book.', note: 'Future perfect, mostly written or formal.' },
        ],
      },
    ],
    rules: [
      'Use the present tense + a time word for fixed plans and timetables.',
      'Use gaan + infinitive for intentions and things about to happen.',
      'Use zullen + infinitive for predictions, promises and formal announcements.',
      'The finite verb is second; the infinitive goes to the end of the sentence.',
      'Do not put a time word after the final infinitive: Ik ga morgen naar school.',
      'Future perfect: zal/zullen + past participle + hebben.',
    ],
    commonMistakes: [
      '~~Morgen ik ga naar school~~ -> Morgen ga ik naar school.',
      '~~Ik zal graag een koffie~~ -> Ik wil graag een koffie (willen = want).',
      '~~Ik ga morgen naar Amsterdam gaan~~ -> Ik ga morgen naar Amsterdam.',
      '~~Wij zullen morgen gaan naar de markt~~ -> Wij zullen morgen naar de markt gaan.',
      '~~Zult je me helpen?~~ -> Zul je me helpen?',
    ],
    relatedVocab: ['gaan', 'komen', 'reizen', 'trein', 'morgen', 'afspraak', 'regen', 'betalen'],
  },
];
