import type { GrammarTopic } from './types';

/** Topics added after the first sixteen: pronouns, commands, er and om … te. */
export const moreGrammarTopics: GrammarTopic[] = [
  {
    id: 'object-pronouns',
    title: 'Object pronouns: me, je, hem, haar',
    dutchTitle: 'Persoonlijke voornaamwoorden als object',
    level: 'A1',
    tags: ['pronouns'],
    summary:
      'Ik, jij and hij are for the person who does something. For the person or thing it happens to, Dutch uses me, je, hem, haar, ons, jullie and ze.',
    sections: [
      {
        heading: 'Subject form or object form',
        body: 'The subject does the action, the object receives it. Dutch changes the pronoun just like English changes I to me and he to him. The pairs are ik – mij/me, jij – jou/je, hij – hem, zij – haar, wij – ons, jullie – jullie and zij – hen/hun/ze.',
        examples: [
          { nl: 'Ik bel hem.', en: 'I call him.', note: 'ik is the subject, hem the object.' },
          { nl: 'Hij belt mij.', en: 'He calls me.', note: 'The same two people, with the roles swapped.' },
          { nl: 'Zij helpt ons.', en: 'She helps us.' },
        ],
      },
      {
        heading: 'Short and long forms',
        body: 'Me, je and ze are the short, unstressed forms and by far the most common in speech. Use the long forms mij and jou when the person is important or contrasted with somebody else. After a preposition both are possible: voor mij, voor me.',
        examples: [
          { nl: 'Kun je me helpen?', en: 'Can you help me?', note: 'Neutral, so the short form.' },
          { nl: 'Dit cadeau is voor jou, niet voor hem.', en: 'This present is for you, not for him.', note: 'Contrast, so the long form.' },
        ],
      },
      {
        heading: 'Talking about things: hem, het, ze',
        body: 'Things also get a pronoun, and it depends on the article. A de-word becomes hem, a het-word becomes het and every plural becomes ze. English uses it for the first two, so hem for a table feels strange at first.',
        examples: [
          { nl: 'Waar is de sleutel? Ik zie hem niet.', en: 'Where is the key? I do not see it.', note: 'de sleutel → hem.' },
          { nl: 'Heb je het boek? Ik zoek het.', en: 'Do you have the book? I am looking for it.', note: 'het boek → het.' },
          { nl: 'Mooie schoenen! Waar heb je ze gekocht?', en: 'Nice shoes! Where did you buy them?', note: 'Plural → ze.' },
        ],
      },
    ],
    rules: [
      'Use me, je, hem, haar, ons, jullie and ze for the object.',
      'Use mij and jou for emphasis or contrast.',
      'Replace a de-word with hem and a het-word with het.',
      'Replace every plural with ze.',
    ],
    commonMistakes: [
      '~~Ik zie hij~~ -> Ik zie hem.',
      '~~Kun je ik helpen?~~ -> Kun je me helpen?',
      '~~De jas is duur. Ik koop het niet~~ -> De jas is duur. Ik koop hem niet.',
    ],
    relatedVocab: ['helpen', 'zien', 'bellen', 'geven', 'zoeken'],
  },
  {
    id: 'imperative',
    title: 'The imperative: Kom binnen!',
    dutchTitle: 'Gebiedende wijs',
    level: 'A1',
    tags: ['verb-tense'],
    summary:
      'For commands, instructions and invitations Dutch uses the bare stem of the verb. Small words such as maar, even and eens make it friendly.',
    sections: [
      {
        heading: 'Use the stem',
        body: 'The imperative is the ik-form without a subject: luister, kom, wacht. It is the same for one person and for a group, and for friends and strangers. The verb comes first in the sentence.',
        examples: [
          { nl: 'Wacht hier.', en: 'Wait here.', note: 'ik wacht → wacht.' },
          { nl: 'Neem de trein naar Utrecht.', en: 'Take the train to Utrecht.' },
          { nl: 'Wees voorzichtig!', en: 'Be careful!', note: 'zijn is irregular: wees.' },
        ],
      },
      {
        heading: 'Separable verbs split',
        body: 'With a separable verb the stem comes first and the prefix goes to the end, exactly as in a normal main clause. Everything else, such as the object, stands between the two parts.',
        examples: [
          { nl: 'Doe je jas uit.', en: 'Take off your coat.', note: 'uitdoen → doe … uit.' },
          { nl: 'Neem een paraplu mee.', en: 'Take an umbrella with you.', note: 'meenemen → neem … mee.' },
        ],
      },
      {
        heading: 'Sounding friendly or formal',
        body: 'A bare imperative can sound sharp. Even, maar and eens soften it, and alstublieft makes it polite. For formal instructions you may add u, and then the verb gets a -t. Signs often use the infinitive instead of the stem.',
        examples: [
          { nl: 'Kom maar binnen.', en: 'Do come in.', note: 'maar turns the command into an invitation.' },
          { nl: 'Wacht even, alstublieft.', en: 'Wait a moment, please.' },
          { nl: 'Gaat u zitten.', en: 'Please sit down.', note: 'Formal: with u and -t.' },
          { nl: 'Niet roken.', en: 'No smoking.', note: 'A sign uses the infinitive.' },
        ],
      },
    ],
    rules: [
      'Use the stem (the ik-form) without a subject.',
      'Put the verb first in the sentence.',
      'Move the prefix of a separable verb to the end.',
      'Add even, maar or eens to sound friendly.',
    ],
    commonMistakes: [
      '~~Komen binnen!~~ -> Kom binnen!',
      '~~Uitdoe je jas~~ -> Doe je jas uit.',
      '~~Ben voorzichtig!~~ -> Wees voorzichtig!',
    ],
    relatedVocab: ['komen', 'nemen', 'meenemen', 'geven', 'kijken', 'instappen'],
  },
  {
    id: 'reflexive-verbs',
    title: 'Reflexive verbs: zich voelen',
    dutchTitle: 'Wederkerende werkwoorden',
    level: 'A2',
    tags: ['pronouns', 'word-order'],
    summary:
      'Some Dutch verbs always travel with a pronoun that points back to the subject: ik voel me, jij voelt je, hij voelt zich. English often has no pronoun at all.',
    sections: [
      {
        heading: 'The pronouns',
        body: 'The reflexive pronoun changes with the subject: ik – me, jij – je, hij/zij/het – zich, wij – ons, jullie – je and zij – zich. With u you will mostly hear zich, although u is also correct. Only the third person has its own special form, zich.',
        examples: [
          { nl: 'Ik voel me goed.', en: 'I feel well.' },
          { nl: 'Zij voelt zich ziek.', en: 'She feels ill.', note: 'Third person: zich.' },
          { nl: 'Wij vergissen ons.', en: 'We are mistaken.' },
        ],
      },
      {
        heading: 'Always, or only sometimes',
        body: 'Some verbs are always reflexive, such as zich vergissen, zich herinneren and zich haasten. Others can also have a normal object: you can wash yourself, or wash the car. Learn the first group together with zich.',
        examples: [
          { nl: 'Hij haast zich naar het station.', en: 'He is hurrying to the station.', note: 'Always reflexive.' },
          { nl: 'Ik was me elke ochtend.', en: 'I wash every morning.', note: 'Reflexive: I wash myself.' },
          { nl: 'Ik was de auto.', en: 'I am washing the car.', note: 'Not reflexive: another object.' },
        ],
      },
      {
        heading: 'Where the pronoun goes',
        body: 'In a normal main clause the pronoun follows the verb. With inversion it comes after the subject. With a modal verb it stays near the front, while the infinitive goes to the end. In the perfectum these verbs use hebben.',
        examples: [
          { nl: 'Vandaag voel ik me beter.', en: 'Today I feel better.', note: 'Inversion: verb, subject, pronoun.' },
          { nl: 'Je moet je haasten.', en: 'You have to hurry.', note: 'je (subject) … je (reflexive).' },
          { nl: 'Ik heb me vergist.', en: 'I made a mistake.', note: 'Perfectum with hebben.' },
        ],
      },
    ],
    rules: [
      'Match the pronoun to the subject: me, je, zich, ons, je, zich.',
      'Place it after the verb, or after the subject with inversion.',
      'Use hebben in the perfectum: ik heb me vergist.',
      'Learn the verb together with zich: zich voelen, zich haasten.',
    ],
    commonMistakes: [
      '~~Ik voel goed~~ -> Ik voel me goed.',
      '~~Hij voelt hem ziek~~ -> Hij voelt zich ziek.',
      '~~Vandaag voel me ik beter~~ -> Vandaag voel ik me beter.',
    ],
    relatedVocab: ['wassen', 'gevoel', 'ziek', 'blij', 'douchen'],
  },
  {
    id: 'er',
    title: 'Er: there is, there, and counting',
    dutchTitle: 'Het woordje er',
    level: 'A2',
    tags: ['word-order'],
    summary:
      'Er is a small word with several jobs. The most useful are introducing something new (er is een probleem), replacing a place (ik ben er) and counting (ik heb er twee).',
    sections: [
      {
        heading: 'Introducing something new',
        body: 'Use er with an indefinite subject: something with een, geen, a number or no article. Er takes the first place and the real subject follows the verb, so the verb agrees with that subject. With a definite subject you normally do not need er.',
        examples: [
          { nl: 'Er is een probleem.', en: 'There is a problem.' },
          { nl: 'Er staan twee fietsen buiten.', en: 'There are two bikes outside.', note: 'Plural subject, so staan.' },
          { nl: 'De fiets staat buiten.', en: 'The bike is outside.', note: 'Definite subject: no er.' },
        ],
      },
      {
        heading: 'Replacing a place',
        body: 'Er can stand for a place that was already mentioned, like an unstressed there. Because it has no stress it does not open the sentence. For emphasis, or at the start, use daar.',
        examples: [
          { nl: 'Ken je Leiden? Ik woon er al jaren.', en: 'Do you know Leiden? I have lived there for years.' },
          { nl: 'Daar woon ik.', en: 'That is where I live.', note: 'First position and stress: daar.' },
        ],
      },
      {
        heading: 'Counting',
        body: 'When you leave out a noun after a number or a word such as veel or geen, er takes its place. English simply drops the noun, or says of them, but in Dutch er is required.',
        examples: [
          { nl: 'Hoeveel kinderen heb je? Ik heb er drie.', en: 'How many children do you have? I have three.' },
          { nl: 'Zijn er nog appels? Nee, er zijn er geen meer.', en: 'Are there any apples left? No, there are none left.', note: 'Two different uses in one sentence.' },
        ],
      },
      {
        heading: 'With a preposition',
        body: 'A preposition plus it becomes er plus the preposition when you talk about things: over het becomes erover. The two parts often split, with other words between them. For people you keep the normal pronoun: over hem.',
        examples: [
          { nl: 'Ik denk er vaak aan.', en: 'I often think about it.', note: 'eraan, split by vaak.' },
          { nl: 'Wij praten erover.', en: 'We are talking about it.' },
          { nl: 'Wij praten over hem.', en: 'We are talking about him.', note: 'A person: no er.' },
        ],
      },
    ],
    rules: [
      'Start with er when the subject is new and indefinite.',
      'Let the verb agree with the real subject: er is één, er zijn twee.',
      'Use daar, not er, for a stressed place.',
      'Add er when you count without the noun: ik heb er twee.',
    ],
    commonMistakes: [
      '~~Er is twee stoelen~~ -> Er zijn twee stoelen.',
      '~~Ik heb twee~~ -> Ik heb er twee.',
      '~~Is een bank hier?~~ -> Is er hier een bank?',
    ],
    relatedVocab: ['zijn', 'staan', 'liggen', 'hebben', 'fiets'],
  },
  {
    id: 'om-te',
    title: 'Om … te + infinitive',
    dutchTitle: 'Om … te + infinitief',
    level: 'A2',
    tags: ['word-order', 'subordinate-clauses'],
    summary:
      'Om … te says why you do something: ik ga naar de winkel om brood te kopen. Om opens the phrase, and te plus the infinitive closes it.',
    sections: [
      {
        heading: 'Saying what something is for',
        body: 'Use om … te for a purpose, where English says to or in order to. Everything that belongs to the second action stands between om and te. The infinitive is always the last word.',
        examples: [
          { nl: 'Ik ga naar de markt om groente te kopen.', en: 'I am going to the market to buy vegetables.' },
          { nl: 'Zij leert Nederlands om hier te werken.', en: 'She is learning Dutch to work here.' },
        ],
      },
      {
        heading: 'Separable verbs',
        body: 'Te goes between the prefix and the verb, and the result is written as three separate words: op te staan, mee te nemen. In a dictionary you find them as one word, so remember to take them apart here.',
        examples: [
          { nl: 'Het is te vroeg om op te staan.', en: 'It is too early to get up.', note: 'opstaan → op te staan.' },
          { nl: 'Ik heb geen tas om het boek mee te nemen.', en: 'I have no bag to take the book with me.', note: 'meenemen → mee te nemen.' },
        ],
      },
      {
        heading: 'After adjectives and nouns',
        body: 'Om … te also follows an adjective or a noun: leuk om te doen, tijd om te eten. After some verbs, such as proberen, vergeten and beginnen, om is often left out but te stays. After modal verbs you use neither.',
        examples: [
          { nl: 'Nederlands is leuk om te leren.', en: 'Dutch is fun to learn.' },
          { nl: 'Ik heb geen tijd om te koken.', en: 'I have no time to cook.' },
          { nl: 'Ik vergeet de deur te sluiten.', en: 'I forget to close the door.', note: 'Only te.' },
          { nl: 'Ik moet nu werken.', en: 'I have to work now.', note: 'Modal verb: no te at all.' },
        ],
      },
    ],
    rules: [
      'Use om … te for a purpose.',
      'Put te + infinitive at the very end.',
      'Split separable verbs: op te staan, mee te nemen.',
      'Do not use te after kunnen, moeten, mogen, willen, zullen or gaan.',
    ],
    commonMistakes: [
      '~~Ik ga naar de winkel voor brood te kopen~~ -> Ik ga naar de winkel om brood te kopen.',
      '~~Ik ga naar huis om te eten brood~~ -> Ik ga naar huis om brood te eten.',
      '~~Het is te vroeg om te opstaan~~ -> Het is te vroeg om op te staan.',
      '~~Ik wil te slapen~~ -> Ik wil slapen.',
    ],
    relatedVocab: ['kopen', 'opstaan', 'meenemen', 'tijd', 'koken', 'vergeten'],
  },
];
