/**
 * The exercise engine turns structured content into playable exercises.
 * Games never hard-code their content: they request a pool by kind.
 */
import { curriculumExercises } from './curriculum';
import type {
  CEFRLevel,
  CategoryId,
  Exercise,
  ExerciseKind,
  HintSet,
  Illustration,
  InlineExplanation,
  VerbForms,
  VocabularyItem,
} from '../content/types';
import { categoryLabel } from '../content/categories';
import { adjectives, allVocabulary, grammarTopics, vocabularyById, vocabularyVersion } from '../content';
import {
  scenarioSeeds,
  sentenceSeeds,
  situationSeeds,
  translationSeeds,
  verbDrillSeeds,
} from '../content/exercises';
import { familyQuestions } from '../content/familyTree';
import { readingAudio, readingTexts, type ReadingText } from '../content/reading';
import { tenseDrills } from '../content/tense';
import { classroomDrill, patternByVerbId, perfectumSentences, type DrillPronoun } from '../content/lessons';
import type { SrsCard } from '../lib/progress';
import { isDue } from '../lib/progress';
import { mulberry32, sample, seedFromString, shuffle } from '../lib/utils';
import { tokenizeSentence } from '../lib/validation';

/* --------------------------------------------------------------- utilities */

function unique<T>(items: T[]): T[] {
  return [...new Set(items)];
}

function relatedHints(word: VocabularyItem): string[] {
  return (word.related ?? [])
    .map((id) => vocabularyById.get(id))
    .filter((related): related is VocabularyItem => Boolean(related))
    .slice(0, 4)
    .map((related) => `${related.dutch} — ${related.english}`);
}

function grammarHintFor(word: VocabularyItem): string {
  if (word.type === 'noun') {
    const plural = word.plural ? ` The plural is "${word.plural}".` : '';
    return `${word.article === 'het' ? 'Het' : 'De'}-word.${plural}`;
  }
  if (word.verb) {
    return `Verb. Infinitive: ${word.verb.infinitive}. Perfect: ${word.verb.perfect}.`;
  }
  if (word.type === 'adjective') {
    return 'Adjective: it takes -e before a de-word, the plural and after de/het.';
  }
  if (word.type === 'preposition') {
    return 'Prepositions are fixed: learn them together with the phrase.';
  }
  return 'Expression: learn it as a fixed chunk.';
}

function explanationFor(word: VocabularyItem): InlineExplanation {
  return {
    meaning: `${word.dutch} means “${word.english}”.`,
    whenToUse: word.usage,
    whyCorrect: `The target word is ${word.dutch}.`,
    rule: grammarHintFor(word),
    commonMistakes: word.watchOut ? [word.watchOut] : undefined,
    similar: relatedHints(word),
    opposites: word.opposites,
    everyday: word.example.nl || undefined,
  };
}

/** The learner's own words may come without an example sentence. */
function exampleHint(word: VocabularyItem): string | undefined {
  return word.example.nl ? [word.example.nl, word.example.en].filter(Boolean).join(' — ') : undefined;
}

function wordHints(word: VocabularyItem): HintSet {
  return {
    context: `This word belongs to “${categoryLabel(word.category)}”.`,
    translation: word.english,
    grammar: grammarHintFor(word),
    example: exampleHint(word),
    vocabulary: relatedHints(word),
  };
}

/** Accepted typed forms for a vocabulary word (article is optional). */
function acceptedForms(word: VocabularyItem): string[] {
  const forms = [word.lemma, word.dutch];
  if (word.type === 'verb') forms.push(word.verb?.infinitive ?? word.lemma);
  if (word.article) forms.push(`${word.article} ${word.lemma}`);
  return unique(forms.map((form) => form.trim())).filter(Boolean);
}

function choiceFrom(
  correct: string,
  candidates: string[],
  random: () => number,
  count = 4,
): { options: string[]; correct: number } {
  const options = unique([correct, ...candidates.filter((candidate) => candidate !== correct)]).slice(
    0,
    count,
  );
  const shuffled = shuffle(options, random);
  return { options: shuffled, correct: shuffled.indexOf(correct) };
}

function sentenceExerciseId(id: string): string {
  return `sentence:${id}`;
}

/* --------------------------------------------------------------- visuals */

function visualExercises(pool: VocabularyItem[]): Exercise[] {
  return pool
    .filter((word) => word.lemma.split(' ').length <= 2)
    .map((word) => {
      const isVerb = word.type === 'verb';
      // There is no picture for the learner's own words, so the English is the prompt.
      const own = word.category === 'custom';
      return {
        id: `visual:${word.id}`,
        kind: 'visual' as const,
        level: word.level,
        topicId: word.article ? 'de-het' : undefined,
        vocabIds: [word.id],
        prompt: own
          ? 'Type the Dutch for this word.'
          : isVerb
          ? 'What is the person doing? Type the Dutch infinitive.'
          : word.type === 'adjective'
            ? 'Which Dutch adjective describes this?'
            : 'What do you see? Type the Dutch word.',
        question: own ? word.english : '',
        questionLanguage: own ? ('en' as const) : ('none' as const),
        illustration: own ? undefined : word.illustration,
        answer: {
          mode: 'text' as const,
          accept: acceptedForms(word),
          display: word.dutch,
        },
        hints: wordHints(word),
        explanation: explanationFor(word),
        takeaway: word.example.nl || undefined,
      };
    });
}

/* -------------------------------------------------------------- listening */

function listeningExercises(pool: VocabularyItem[]): Exercise[] {
  const speakable = pool.filter((word) => word.lemma.split(' ').length <= 2);
  const wordItems: Exercise[] = speakable.map((word) => ({
    id: `listening:word:${word.id}`,
    kind: 'listening',
    level: word.level,
    vocabIds: [word.id],
    prompt: 'Listen and type the Dutch word you hear.',
    question: '',
    questionLanguage: 'none',
    audio: { text: word.lemma },
    answer: {
      mode: 'text',
      accept: acceptedForms(word),
      display: word.dutch,
    },
    hints: {
      context: `The word belongs to “${categoryLabel(word.category)}”.`,
      translation: word.english,
      grammar: grammarHintFor(word),
      example: exampleHint(word),
    },
    explanation: explanationFor(word),
  }));

  const withExample = (word: VocabularyItem) => Boolean(word.example.nl && word.example.en);
  const meaningItems: Exercise[] = speakable.filter(withExample).map((word) => {
    const random = mulberry32(seedFromString(`listening:meaning:${word.id}`));
    const distractors = sample(
      allVocabulary.filter(
        (other) => other.id !== word.id && withExample(other) && other.example.en !== word.example.en,
      ),
      3,
      random,
    ).map((other) => other.example.en);
    const choice = choiceFrom(word.example.en, distractors, random, 4);
    return {
      id: `listening:meaning:${word.id}`,
      kind: 'listening',
      level: word.level,
      vocabIds: [word.id],
      prompt: 'Listen to the sentence. What does it mean?',
      question: '',
      questionLanguage: 'none' as const,
      audio: { text: word.example.nl },
      answer: { mode: 'choice' as const, options: choice.options, correct: choice.correct },
      hints: {
        context: `The sentence uses “${word.lemma}” (${word.english}).`,
        translation: word.example.nl,
        grammar: grammarHintFor(word),
      },
      explanation: {
        meaning: `${word.example.nl} means “${word.example.en}”.`,
        whenToUse: word.usage,
        whyCorrect: `The sentence is about ${word.dutch} (${word.english}).`,
        rule: grammarHintFor(word),
        everyday: word.example.nl,
      },
    };
  });

  return [...wordItems, ...meaningItems];
}

/* ---------------------------------------------------------------- articles */

function articleExercises(pool: VocabularyItem[]): Exercise[] {
  return pool
    .filter((word) => word.type === 'noun' && word.article)
    .map((word) => {
      const correct = word.article === 'het' ? 1 : 0;
      return {
        id: `article:${word.id}`,
        kind: 'article' as const,
        level: word.level,
        topicId: 'de-het',
        vocabIds: [word.id],
        prompt: 'Choose the correct article.',
        question: `___ ${word.lemma}`,
        questionLanguage: 'nl' as const,
        illustration: word.illustration,
        answer: { mode: 'choice' as const, options: ['de', 'het'], correct },
        hints: {
          context: `A ${word.type} in the category “${categoryLabel(word.category)}”.`,
          translation: word.english,
          grammar: 'About two out of three nouns take "de". Diminutives (-je) and ge-/be-/ver- words are usually "het".',
          example: exampleHint(word),
        },
        explanation: {
          meaning: `${word.dutch} means “${word.english}”.`,
          whenToUse: word.usage,
          whyCorrect: `“${word.lemma}” is a ${word.article}-word: ${word.dutch}.`,
          rule: `${word.plural ? `Plural: ${word.plural} (all plurals take "de").` : 'No plural is used for this noun.'}`,
          commonMistakes: word.watchOut ? [word.watchOut] : undefined,
          similar: relatedHints(word),
        },
      };
    });
}

function pluralExercises(pool: VocabularyItem[]): Exercise[] {
  return pool
    .filter((word) => word.type === 'noun' && word.plural)
    .map((word) => {
      const correct = word.plural ?? '';
      return {
        id: `plural:${word.id}`,
        kind: 'article' as const,
        level: word.level,
        topicId: 'plurals',
        vocabIds: [word.id],
        prompt: 'Type the plural of this noun.',
        question: word.dutch,
        questionLanguage: 'nl' as const,
        illustration: word.illustration,
        answer: {
          mode: 'text' as const,
          accept: [correct, `de ${correct}`],
          display: correct,
        },
        hints: {
          context: 'Dutch plurals end in -en or -s, and sometimes change a vowel.',
          translation: word.english,
          grammar: 'Most nouns take -en. Nouns ending in -el, -em, -en, -je or a vowel usually take -s.',
          example: exampleHint(word),
        },
        explanation: {
          meaning: `${word.dutch} means “${word.english}”.`,
          rule: `The plural is “${correct}”. All plurals use "de": de ${correct}.`,
          commonMistakes: word.watchOut ? [word.watchOut] : undefined,
        },
      };
    });
}

/* -------------------------------------------------------------------- verbs */

/** jij forms that differ from the hij form in a normal statement. */
const jijIrregular: Record<string, string> = {
  zijn: 'bent',
  hebben: 'hebt',
  kunnen: 'kunt',
  willen: 'wilt',
  zullen: 'zult',
};

/**
 * The jij form in a normal statement ("jij werkt"). The content stores the
 * inverted form ("werk jij?") in present.jij, where the -t drops.
 */
export function jijStatementForm(verb: VerbForms): string {
  return jijIrregular[verb.infinitive] ?? verb.present.hij;
}

function presentTable(word: VocabularyItem): string {
  const verb = word.verb;
  if (!verb) return '';
  const statement = jijStatementForm(verb);
  const jij =
    statement === verb.present.jij ? `jij ${statement}` : `jij ${statement} (${verb.present.jij} jij?)`;
  return `ik ${verb.present.ik} · ${jij} · hij ${verb.present.hij} · wij ${verb.present.wij} · jullie ${verb.present.jullie} · zij ${verb.present.zij}`;
}

function verbExercises(pool: VocabularyItem[]): Exercise[] {
  const withForms = pool.filter((word) => word.verb);
  const items: Exercise[] = [];

  for (const seed of verbDrillSeeds) {
    const word = vocabularyById.get(seed.verbId);
    items.push({
      id: `verb:drill:${seed.id}`,
      kind: 'verb',
      level: seed.level,
      topicId: seed.topicId,
      vocabIds: [seed.verbId],
      prompt: `Complete the sentence (${seed.label}).`,
      question: seed.question,
      questionLanguage: 'nl',
      answer: {
        mode: 'text',
        accept: unique([seed.answer, ...(seed.accept ?? [])]),
        display: seed.answer,
      },
      hints: {
        context: seed.context,
        translation: word ? `${word.lemma} — ${word.english}` : undefined,
        grammar: seed.grammar,
        example: word?.example.nl,
        vocabulary: word ? [presentTable(word), ...relatedHints(word)] : undefined,
      },
      explanation: {
        meaning: word ? `${word.lemma} means “${word.english}”.` : undefined,
        whyCorrect: `The correct form is “${seed.answer}”.`,
        rule: seed.grammar,
        everyday: seed.explanation,
        similar: word ? [presentTable(word)] : undefined,
      },
    });
  }

  for (const word of withForms) {
    const verb = word.verb!;
    const random = mulberry32(seedFromString(`verb:conj:${word.id}`));
    const slots: Array<{ key: 'ik' | 'hij' | 'wij'; pronoun: string; form: string }> = [
      { key: 'ik', pronoun: 'ik', form: verb.present.ik },
      { key: 'hij', pronoun: 'hij', form: verb.present.hij },
      { key: 'wij', pronoun: 'wij', form: verb.present.wij },
    ];

    for (const slot of slots) {
      const distractors = unique([
        verb.present.ik,
        verb.present.hij,
        verb.present.wij,
        verb.infinitive,
        verb.past.singular,
      ]).filter((form) => form !== slot.form);
      const choice = choiceFrom(slot.form, distractors, random, 4);
      items.push({
        id: `verb:conj:${word.id}:${slot.key}`,
        kind: 'verb',
        level: word.level,
        topicId: 'present-tense',
        vocabIds: [word.id],
        prompt: 'Choose the correct present-tense form.',
        question: `${verb.infinitive} — ${slot.pronoun} ___`,
        questionLanguage: 'nl',
        answer: { mode: 'choice', options: choice.options, correct: choice.correct },
        hints: {
          context: `Present tense of ${verb.infinitive}.`,
          translation: word.english,
          grammar: 'ik = stem · hij/zij = stem + t · wij/jullie/zij = infinitive.',
          example: word.example.nl,
          vocabulary: [presentTable(word)],
        },
        explanation: {
          meaning: `${verb.infinitive} means “${word.english}”.`,
          whyCorrect: `${slot.pronoun} ${slot.form}.`,
          rule: presentTable(word),
          commonMistakes: [word.watchOut ?? 'Do not add -t to the plural.'],
        },
      });

      const pastForm = slot.key === 'wij' ? verb.past.plural : verb.past.singular;
      const pastDistractors = unique([
        verb.past.singular,
        verb.past.plural,
        verb.present.ik,
        verb.infinitive,
      ]).filter((form) => form !== pastForm);
      const pastChoice = choiceFrom(pastForm, pastDistractors, random, 4);
      items.push({
        id: `verb:past:${word.id}:${slot.key}`,
        kind: 'verb',
        level: slot.key === 'wij' ? 'A2' : word.level,
        topicId: 'past-tense',
        vocabIds: [word.id],
        prompt: 'Choose the correct simple past form.',
        question: `${verb.infinitive} — ${slot.pronoun} ___ (gisteren)`,
        questionLanguage: 'nl',
        answer: { mode: 'choice', options: pastChoice.options, correct: pastChoice.correct },
        hints: {
          context: 'Simple past (imperfectum).',
          translation: `${verb.infinitive} → ${word.english}`,
          // Mixed verbs (bakken, bakte, gebakken) have a regular past.
          grammar: verb.irregular && !verb.past.singular.startsWith(verb.present.ik)
            ? 'This verb is strong: the past form changes the vowel.'
            : 'Regular verbs take -te/-de in the singular and -ten/-den in the plural.',
          vocabulary: [`Past: ${verb.past.singular} / ${verb.past.plural}.`],
        },
        explanation: {
          whyCorrect: `${slot.pronoun} ${pastForm}.`,
          rule: `Simple past: ${verb.past.singular} (singular), ${verb.past.plural} (plural).`,
          commonMistakes: [word.watchOut ?? 'Keep the vowel change of strong verbs.'],
        },
      });
    }

    const participle = verb.perfect.split(' ').slice(1).join(' ');
    items.push({
      id: `verb:participle:${word.id}`,
      kind: 'verb',
      level: 'A2',
      topicId: 'perfect-tense',
      vocabIds: [word.id],
      prompt: 'Type the past participle used in the perfect tense.',
      question: `${verb.infinitive} (${verb.auxiliary}) ___`,
      questionLanguage: 'nl',
      answer: {
        mode: 'text',
        accept: unique([participle, verb.perfect]),
        display: participle,
      },
      hints: {
        context: 'Perfect tense: auxiliary + past participle at the end.',
        translation: word.english,
        grammar: 'Regular: ge + stem + t/d. Inseparable prefixes (be-, ver-, ge-, ont-, her-) get no ge-.',
        vocabulary: [`Perfect: ${verb.perfect}.`],
        example: word.example.nl,
      },
      explanation: {
        whyCorrect: `The perfect tense is “${verb.perfect}”.`,
        rule: 'The participle goes to the end of the sentence.',
        commonMistakes: [
          verb.separable
            ? `Separable verb: the ge- sits inside the prefix, e.g. ${participle}.`
            : 'Do not add ge- to verbs with an inseparable prefix.',
        ],
      },
    });
  }

  return items;
}

/* --------------------------------------------------------------- adjectives */

function adjectiveExercises(): Exercise[] {
  const items: Exercise[] = [];

  for (const adjective of adjectives) {
    const word = vocabularyById.get(adjective.id);
    items.push({
      id: `adjective:comparative:${adjective.id}`,
      kind: 'adjective',
      level: 'A1',
      topicId: 'comparison',
      vocabIds: [adjective.id],
      prompt: 'Type the comparative (vergrotende trap).',
      question: adjective.base,
      questionLanguage: 'nl',
      illustration: word?.illustration,
      answer: {
        mode: 'text',
        accept: [adjective.comparative],
        display: adjective.comparative,
      },
      hints: {
        context: `Comparative of “${adjective.base}”.`,
        translation: adjective.english,
        grammar: adjective.irregular
          ? 'Irregular: this one does not use -er.'
          : 'Add -er. One-syllable adjectives may double a vowel or consonant.',
        example: adjective.comparativeExample.nl,
      },
      explanation: {
        meaning: `${adjective.base} = ${adjective.english}.`,
        whyCorrect: `${adjective.base} → ${adjective.comparative} → ${adjective.superlative}.`,
        rule: adjective.note ?? 'Regular comparison: base + -er, base + -st.',
        everyday: adjective.comparativeExample.nl,
      },
    });

    items.push({
      id: `adjective:superlative:${adjective.id}`,
      kind: 'adjective',
      level: 'A2',
      topicId: 'comparison',
      vocabIds: [adjective.id],
      prompt: 'Type the superlative (overtreffende trap), including "het".',
      question: adjective.base,
      questionLanguage: 'nl',
      illustration: word?.illustration,
      answer: {
        mode: 'text',
        accept: [adjective.superlative, adjective.superlative.replace(/^het /, '')],
        display: adjective.superlative,
      },
      hints: {
        context: `Superlative of “${adjective.base}”.`,
        translation: adjective.english,
        grammar: adjective.irregular
          ? 'Irregular: learn this pair by heart.'
          : 'Add -st and use "het" when it stands alone.',
        example: adjective.superlativeExample.nl,
      },
      explanation: {
        whyCorrect: `${adjective.base} → ${adjective.comparative} → ${adjective.superlative}.`,
        rule: 'Use "dan" for comparisons: groter dan…',
        everyday: adjective.superlativeExample.nl,
      },
    });

    const comparativeSentence = adjective.comparativeExample.nl;
    if (comparativeSentence.includes(` ${adjective.comparative} `)) {
      items.push({
        id: `adjective:sentence:${adjective.id}`,
        kind: 'adjective',
        level: 'A2',
        topicId: 'comparison',
        vocabIds: [adjective.id],
        prompt: 'Complete the comparison.',
        question: comparativeSentence.replace(` ${adjective.comparative} `, ' ___ '),
        questionLanguage: 'nl',
        answer: {
          mode: 'text',
          accept: [adjective.comparative],
          display: adjective.comparative,
        },
        hints: {
          context: 'Fill in the comparative form.',
          translation: adjective.comparativeExample.en,
          grammar: 'Comparative + "dan" = …er than …',
          example: adjective.superlativeExample.nl,
        },
        explanation: {
          whyCorrect: `The comparative of ${adjective.base} is ${adjective.comparative}.`,
          rule: adjective.note ?? 'Regular comparison: -er / -st.',
          everyday: comparativeSentence,
        },
      });
    }

    const hetNoun = adjective.id.length % 2 === 0;
    const noun = hetNoun ? 'huis' : 'auto';
    const article = hetNoun ? 'een' : 'de';
    const correct = hetNoun ? adjective.base : adjective.inflected;
    const choices = unique([adjective.base, adjective.inflected]);
    items.push({
      id: `adjective:ending:${adjective.id}`,
      kind: 'adjective',
      level: 'A2',
      topicId: 'adjective-endings',
      vocabIds: [adjective.id],
      prompt: 'Choose the adjective form that fits.',
      question: `${article} ___ ${noun}`,
      questionLanguage: 'nl',
      answer: {
        mode: 'choice',
        options: choices,
        correct: choices.indexOf(correct),
      },
      hints: {
        context: hetNoun
          ? 'Het-word with an indefinite article (een).'
          : 'De-word with a definite article (de).',
        translation: `${adjective.base} — ${adjective.english}`,
        grammar: hetNoun
          ? 'het + indefinite: no -e. een groot huis.'
          : 'de-word: the adjective always takes -e. de grote auto.',
        example: adjective.superlativeExample.nl,
      },
      explanation: {
        whyCorrect: `${article} ${correct} ${noun}.`,
        rule: '-e is used with de-words, plurals and after de/het. No -e with een + het-word.',
        commonMistakes: ['~~een grote huis~~ → een groot huis (het-word, indefinite).'],
      },
    });
  }

  return items;
}

/* -------------------------------------------------------------------- tenses */

const zullenForms: Array<{ pronoun: string; form: string }> = [
  { pronoun: 'ik', form: 'zal' },
  { pronoun: 'hij', form: 'zal' },
  { pronoun: 'wij', form: 'zullen' },
  { pronoun: 'jullie', form: 'zullen' },
];

function participleOf(verb: VerbForms): string {
  return verb.perfect.split(' ').slice(1).join(' ');
}

function auxiliaryRule(verb: VerbForms): string {
  if (!verb.auxiliaryAlso) return `${verb.infinitive} takes “${verb.auxiliary}”.`;
  return `${verb.infinitive} can take “${verb.auxiliary}” or “${verb.auxiliaryAlso}”.`;
}

function participleRule(verb: VerbForms): string {
  const participle = participleOf(verb);
  if (verb.separable) {
    return `Separable verb: ge- comes after the prefix “${verb.separable.prefix}” (${participle}).`;
  }
  const pattern = patternByVerbId.get(verb.infinitive)?.rule;
  // "bellen" and "geven" only look prefixed: their participle does take ge-.
  const inseparable =
    /^(be|ver|ge|ont|her|er)/.test(verb.infinitive) && !participle.startsWith(`ge${verb.infinitive[0]}`);
  if (inseparable) {
    const rule = 'Inseparable prefix: no ge- in the past participle.';
    return pattern ? `${rule} ${pattern}` : rule;
  }
  if (pattern) return pattern;
  if (verb.irregular) return 'Strong verb: the vowel changes in the past participle.';
  return 'Regular participle: ge + stem + t or d.';
}

function tenseExercises(pool: VocabularyItem[]): Exercise[] {
  const items: Exercise[] = [];

  for (const drill of tenseDrills) {
    const options = drill.options;
    const multipleChoice =
      options && options.length
        ? {
            mode: 'choice' as const,
            options,
            correct: Math.max(0, options.indexOf(drill.answer)),
          }
        : null;
    const filled = drill.sentence.includes('___')
      ? drill.sentence.replace('___', drill.answer)
      : drill.answer;

    items.push({
      id: `tense:${drill.id}`,
      kind: 'tense',
      level: drill.level,
      topicId: drill.topicId,
      vocabIds: (drill.vocabIds ?? []).filter((id) => vocabularyById.has(id)),
      prompt: multipleChoice
        ? 'Choose the correct option.'
        : 'Complete the sentence with the correct tense.',
      question: drill.sentence,
      questionLanguage: 'nl',
      answer:
        multipleChoice ??
        {
          mode: 'text' as const,
          accept: unique([drill.answer, ...(drill.accept ?? [])]),
          display: drill.answer,
        },
      hints: {
        context: drill.context,
        translation: drill.english,
        grammar: drill.grammar,
        example: drill.example,
      },
      explanation: {
        meaning: drill.english,
        whyCorrect: `De juiste vorm is “${drill.answer}”: ${filled}`,
        rule: drill.grammar,
        everyday: drill.explanation,
        similar: drill.accept?.filter((alternative) => alternative !== drill.answer),
      },
      takeaway: filled,
    });
  }

  for (const word of pool.filter((entry) => entry.verb)) {
    const verb = word.verb as VerbForms;
    const participle = verb.perfect.split(' ').slice(1).join(' ');
    items.push({
      id: `tense:participle:${word.id}`,
      kind: 'tense',
      level: word.level,
      topicId: 'perfect-tense',
      vocabIds: [word.id],
      prompt: 'Type the past participle (voltooid deelwoord).',
      question: verb.infinitive,
      questionLanguage: 'nl',
      answer: {
        mode: 'text',
        accept: [participle],
        display: participle,
      },
      hints: {
        context: 'Perfectum: auxiliary hebben or zijn + past participle at the end.',
        translation: word.english,
        grammar: participleRule(verb),
        vocabulary: [`Perfectum: ${verb.perfect}`, `Auxiliary: ${verb.auxiliary}`],
        example: word.example.nl,
      },
      explanation: {
        meaning: `${verb.infinitive} means “${word.english}”.`,
        whyCorrect: `Het voltooid deelwoord is “${participle}”.`,
        rule: `Perfectum: ${verb.perfect}. ${participleRule(verb)}`,
        commonMistakes: [
          verb.separable
            ? 'The ge- never comes before the prefix: ~~geaankomen~~ → aangekomen.'
            : 'Do not add ge- after an inseparable prefix (ver-, be-, ont-, her-).',
        ],
        everyday: word.example.nl,
      },
      takeaway: `${verb.perfect}.`,
    });
  }

  items.push(...perfectumSentenceExercises());

  const zullenOptions = ['zal', 'zult', 'zullen', 'zou'];
  for (const entry of zullenForms) {
    const correct = zullenOptions.indexOf(entry.form);
    items.push({
      id: `tense:zullen:${entry.pronoun}`,
      kind: 'tense',
      level: 'A2',
      topicId: 'future-tense',
      vocabIds: ['gaan'],
      prompt: 'Choose the correct form of zullen.',
      question: `${entry.pronoun} ___ morgen naar school gaan.`,
      questionLanguage: 'nl',
      answer: { mode: 'choice', options: zullenOptions, correct: Math.max(0, correct) },
      hints: {
        context: 'Future with zullen.',
        translation: '… will go to school tomorrow.',
        grammar: 'ik/hij = zal · jij = zult · wij/jullie/zij = zullen. After je in inversion: zul je.',
        example: 'Zij zal morgen naar school gaan.',
      },
      explanation: {
        whyCorrect: `“${entry.pronoun} ${entry.form}” is the correct form of zullen.`,
        rule: 'zullen + infinitive at the end of the sentence.',
        commonMistakes: [
          '~~Wij zal morgen gaan~~ → Wij zullen morgen gaan.',
          '“Zou” is the conditional (would), not the future.',
        ],
      },
    });
  }

  return items;
}

/** Present-tense sentence in, full perfectum sentence out: auxiliary, order and participle at once. */
function perfectumSentenceExercises(): Exercise[] {
  return perfectumSentences.flatMap((seed) => {
    const word = vocabularyById.get(seed.verbId);
    if (!word?.verb) return [];
    const verb = word.verb;
    const participle = participleOf(verb);
    const rule = `${auxiliaryRule(verb)} ${participleRule(verb)}`;
    return {
      id: `tense:sentence:${seed.verbId}`,
      kind: 'tense' as const,
      level: word.level,
      topicId: 'perfect-tense',
      vocabIds: [seed.verbId],
      prompt: 'Rewrite the whole sentence in the perfectum.',
      question: seed.present,
      questionLanguage: 'nl' as const,
      answer: {
        mode: 'text' as const,
        accept: [seed.perfect, ...(seed.accept ?? [])],
        display: seed.perfect,
      },
      hints: {
        context: 'The auxiliary takes second position, the participle goes to the very end.',
        translation: seed.english,
        grammar: rule,
        vocabulary: [`${verb.infinitive} — ${word.english}`, `participle: ${participle}`],
      },
      explanation: {
        meaning: seed.english,
        whyCorrect: `${seed.perfect} The participle of “${verb.infinitive}” is “${participle}”.`,
        rule,
        similar: seed.accept,
        commonMistakes: word.watchOut ? [word.watchOut] : undefined,
      },
      takeaway: seed.perfect,
    };
  });
}

/* ------------------------------------------------- per-verb tense transforms */

type TransformPronoun = DrillPronoun;

const transformPronouns: Array<{ key: TransformPronoun; english: string }> = [
  { key: 'ik', english: 'I' },
  { key: 'jij', english: 'you' },
  { key: 'u', english: 'you (formal)' },
  { key: 'hij', english: 'he' },
  { key: 'wij', english: 'we' },
  { key: 'jullie', english: 'you (all)' },
  { key: 'zij', english: 'they' },
];

const gaanForms: Record<TransformPronoun, string> = {
  ik: 'ga', jij: 'gaat', u: 'gaat', hij: 'gaat', wij: 'gaan', jullie: 'gaan', zij: 'gaan',
};
const zullenFormsBy: Record<TransformPronoun, string> = {
  ik: 'zal', jij: 'zult', u: 'zult', hij: 'zal', wij: 'zullen', jullie: 'zullen', zij: 'zullen',
};
const auxiliaryForms: Record<'hebben' | 'zijn', Record<TransformPronoun, string>> = {
  hebben: { ik: 'heb', jij: 'hebt', u: 'hebt', hij: 'heeft', wij: 'hebben', jullie: 'hebben', zij: 'hebben' },
  zijn: { ik: 'ben', jij: 'bent', u: 'bent', hij: 'is', wij: 'zijn', jullie: 'zijn', zij: 'zijn' },
};

/** Verbs where "gaan + infinitive" sounds wrong or odd; zullen is the natural future. */
const zullenOnly = new Set(['gaan', 'zijn', 'hebben', 'kunnen', 'moeten', 'mogen', 'willen', 'weten', 'worden']);

function capitalize(value: string): string {
  return value.charAt(0).toUpperCase() + value.slice(1);
}

function englishVerb(word: VocabularyItem): string {
  return word.english.replace(/^to /, '').split(/[,;/]/)[0]!.trim();
}

/**
 * For every verb and pronoun: rewrite a present-tense sentence in the futurum
 * and in the perfectum. These power word-list practice, where the learner
 * picks the words and the tense.
 */
function verbTransformExercises(pool: VocabularyItem[]): Exercise[] {
  const items: Exercise[] = [];
  for (const word of pool.filter((entry) => entry.verb)) {
    const verb = word.verb as VerbForms;
    const participle = verb.perfect.split(' ').slice(1).join(' ');
    const english = englishVerb(word);

    for (const pronoun of transformPronouns) {
      const form =
        pronoun.key === 'jij' || pronoun.key === 'u' ? jijStatementForm(verb) : verb.present[pronoun.key];
      const present = `${capitalize(pronoun.key)} ${form}.`;
      const withGaan = `${pronoun.key} ${gaanForms[pronoun.key]} ${verb.infinitive}`;
      const withZullen = `${pronoun.key} ${zullenFormsBy[pronoun.key]} ${verb.infinitive}`;
      const gaanAllowed = !zullenOnly.has(verb.infinitive);
      const futureDisplay = `${capitalize(gaanAllowed ? withGaan : withZullen)}.`;

      items.push({
        id: `tense:future:${word.id}:${pronoun.key}`,
        kind: 'tense',
        level: word.level,
        topicId: 'future-tense',
        vocabIds: [word.id],
        prompt: 'Rewrite the sentence in the futurum (future tense).',
        question: present,
        questionLanguage: 'nl',
        answer: {
          mode: 'text',
          accept: [
            ...(gaanAllowed ? [withGaan] : []),
            withZullen,
            ...(pronoun.key === 'u' ? [`u zal ${verb.infinitive}`] : []),
          ],
          display: futureDisplay,
        },
        hints: {
          context: `Future of “${verb.infinitive}”.`,
          translation: `${capitalize(pronoun.english)} will ${english}.`,
          grammar: gaanAllowed
            ? 'gaan or zullen (conjugated) + the infinitive at the end.'
            : `zullen (conjugated) + infinitive. With “${verb.infinitive}”, gaan + infinitive sounds unnatural.`,
          vocabulary: [`gaan: ${gaanForms[pronoun.key]}`, `zullen: ${zullenFormsBy[pronoun.key]}`],
          example: futureDisplay,
        },
        explanation: {
          meaning: `${capitalize(pronoun.english)} will ${english}.`,
          whyCorrect: `${futureDisplay} The conjugated helper verb comes second, the infinitive “${verb.infinitive}” goes to the end.`,
          rule: 'Futurum: gaan + infinitive for plans and predictions, zullen + infinitive for promises and formal future.',
          similar: gaanAllowed ? [`${capitalize(withZullen)}.`] : undefined,
          commonMistakes: [
            `Do not conjugate the main verb: ~~${pronoun.key} ${gaanForms[pronoun.key]} ${form}~~.`,
            'jij → zult / gaat; ik → zal / ga.',
          ],
        },
        takeaway: futureDisplay,
      });

      const aux = auxiliaryForms[verb.auxiliary][pronoun.key];
      const perfect = `${pronoun.key} ${aux} ${participle}`;
      const alternatives = verb.auxiliaryAlso
        ? [`${pronoun.key} ${auxiliaryForms[verb.auxiliaryAlso][pronoun.key]} ${participle}`]
        : [];
      // "u heeft" is as correct as "u hebt".
      if (pronoun.key === 'u' && (verb.auxiliary === 'hebben' || verb.auxiliaryAlso === 'hebben')) {
        alternatives.push(`u heeft ${participle}`);
      }
      items.push({
        id: `tense:perfect:${word.id}:${pronoun.key}`,
        kind: 'tense',
        level: word.level,
        topicId: 'perfect-tense',
        vocabIds: [word.id],
        prompt: 'Rewrite the sentence in the perfectum (present perfect).',
        question: present,
        questionLanguage: 'nl',
        answer: { mode: 'text', accept: [perfect, ...alternatives], display: `${capitalize(perfect)}.` },
        hints: {
          context: `Perfectum of “${verb.infinitive}”.`,
          translation: `${capitalize(pronoun.english)} ${pronoun.key === 'hij' ? 'has' : 'have'} … (${english}, a finished action).`,
          grammar: `${auxiliaryRule(verb)} ${participleRule(verb)}`,
          vocabulary: [`${verb.auxiliary}: ${aux}`, `participle: ${participle}`],
          example: `${capitalize(perfect)}.`,
        },
        explanation: {
          meaning: `Perfectum of “${verb.infinitive}” (${word.english}).`,
          whyCorrect: `${capitalize(perfect)}. “${verb.infinitive}” uses ${verb.auxiliary} (${aux}) and the participle “${participle}”.`,
          rule: `Perfectum = hebben/zijn (conjugated) + past participle at the end. ${
            verb.auxiliary === 'zijn'
              ? 'zijn is used for a change of place or state.'
              : 'Most verbs use hebben.'
          }`,
          similar: alternatives.length ? alternatives.map((entry) => `${capitalize(entry)}.`) : undefined,
          commonMistakes: [
            verb.auxiliaryAlso
              ? (word.watchOut ?? auxiliaryRule(verb))
              : verb.auxiliary === 'zijn'
              ? `~~${pronoun.key} ${auxiliaryForms.hebben[pronoun.key]} ${participle}~~ → ${perfect}.`
              : `~~${pronoun.key} ${auxiliaryForms.zijn[pronoun.key]} ${participle}~~ → ${perfect}.`,
            participleRule(verb),
          ],
        },
        takeaway: `${capitalize(perfect)}.`,
      });
    }
  }
  return items;
}

let transformCache: Exercise[] | null = null;
let cachedVersion = vocabularyVersion();

/** Pools are cached; the learner's own words invalidate them. */
function refreshPools(): void {
  if (cachedVersion === vocabularyVersion()) return;
  cachedVersion = vocabularyVersion();
  poolCache.clear();
  transformCache = null;
  allCache = null;
}

/** Per-verb futurum/perfectum rewrites; used by word lists, not by the games. */
export function verbTransformPool(): Exercise[] {
  refreshPools();
  transformCache ??= verbTransformExercises(allVocabulary);
  return transformCache;
}

/** The classroom drill in its original order, one perfectum per verb and person. */
export function classroomDrillExercises(): Exercise[] {
  const byId = new Map(verbTransformPool().map((exercise) => [exercise.id, exercise]));
  return classroomDrill.flatMap(({ verbId, pronoun }) => byId.get(`tense:perfect:${verbId}:${pronoun}`) ?? []);
}

/* -------------------------------------------------------------------- family */

function familyExercises(): Exercise[] {
  return familyQuestions.map((seed) => {
    const question = seed.question;
    const answer = seed.answer;
    return {
      id: `family:${seed.id}`,
      kind: 'family' as const,
      level: seed.level,
      vocabIds: unique([seed.role, 'familie', 'kind']).filter((id) => vocabularyById.has(id)),
      prompt: 'Look at the family tree and answer in Dutch with the name.',
      question,
      questionLanguage: 'nl' as const,
      illustration: { glyph: '👪', palette: 0 },
      answer: {
        mode: 'text' as const,
        accept: [answer, answer.toLowerCase()],
        display: answer,
      },
      hints: {
        context: 'Find the person the question points to, then read their name from the tree.',
        translation: seed.englishQuestion,
        grammar: `The word “${seed.role}” means ${seed.roleEnglish}.`,
        example: seed.explanation,
        vocabulary: [`Answer with the name only: ${answer}.`],
      },
      explanation: {
        meaning: `“${seed.role}” means ${seed.roleEnglish}.`,
        whyCorrect: seed.explanation,
        rule: 'Dutch family words: de vader, de moeder, de broer, de zus, de opa, de oma, de oom, de tante, de neef, de nicht.',
        everyday: seed.explanation,
      },
    };
  });
}

/* ------------------------------------------------------------------ sentence */

function sameTokenSet(a: string[], b: string[]): boolean {
  if (a.length !== b.length) return false;
  // The first word is capitalised, so another valid order differs in case only.
  const key = (tokens: string[]) => tokens.map((token) => token.toLowerCase()).sort().join(' ');
  return key(a) === key(b);
}

function sentenceExercises(): Exercise[] {
  return sentenceSeeds.map((seed) => {
    const tokens = tokenizeSentence(seed.solution);
    const random = mulberry32(seedFromString(sentenceExerciseId(seed.id)));
    const bank = shuffle(tokens, random);
    const alternatives = (seed.alternatives ?? []).filter((alternative) =>
      sameTokenSet(tokenizeSentence(alternative), tokens),
    );
    return {
      id: sentenceExerciseId(seed.id),
      kind: 'sentence',
      level: seed.level,
      topicId: seed.topicId,
      vocabIds: (seed.vocabIds ?? []).filter((id) => vocabularyById.has(id)),
      prompt: 'Put the words in the correct order.',
      question: seed.english,
      questionLanguage: 'en',
      answer: {
        mode: 'tokens',
        tokens: bank,
        solution: seed.solution,
        accept: alternatives,
      },
      hints: {
        context: seed.english,
        translation: seed.english,
        grammar: seed.focus,
        example: seed.note,
      },
      explanation: {
        meaning: seed.english,
        whyCorrect: seed.note,
        rule: seed.focus,
        everyday: seed.solution,
        commonMistakes:
          seed.topicId === 'inversion'
            ? ['Starting with time does not change the verb position: it stays second.']
            : undefined,
      },
    };
  });
}

/* --------------------------------------------------------------- translation */

function translationExercises(): Exercise[] {
  return translationSeeds.map((seed) => ({
    id: `translation:${seed.id}`,
    kind: 'translation',
    level: seed.level,
    topicId: seed.topicId,
    vocabIds: (seed.vocabIds ?? []).filter((id) => vocabularyById.has(id)),
    prompt:
      seed.direction === 'en-nl'
        ? 'Translate into Dutch.'
        : 'Translate into English (translate the meaning, not the words).',
    question: seed.source,
    questionLanguage: seed.direction === 'en-nl' ? 'en' : 'nl',
    answer: {
      mode: 'text',
      accept: unique([seed.answer, ...seed.accept]),
      display: seed.answer,
    },
    hints: {
      context: seed.context,
      translation: undefined,
      grammar: seed.grammar,
      vocabulary: seed.vocabIds
        ?.map((id) => vocabularyById.get(id))
        .filter((word): word is VocabularyItem => Boolean(word))
        .map((word) => `${word.dutch} — ${word.english}`),
    },
    explanation: {
      meaning: seed.direction === 'en-nl' ? seed.source : seed.answer,
      whyCorrect: seed.answer,
      rule: seed.grammar,
      everyday: seed.explanation,
      similar: seed.accept.filter((entry) => entry !== seed.answer).slice(0, 3),
    },
  }));
}

/* --------------------------------------------------------------- situations */

function situationExercises(): Exercise[] {
  return situationSeeds.map((seed) => ({
    id: `situation:${seed.id}`,
    kind: 'situation',
    level: seed.level,
    topicId: seed.topicId,
    vocabIds: (seed.vocabIds ?? []).filter((id) => vocabularyById.has(id)),
    prompt: seed.prompt,
    question: seed.setting,
    questionLanguage: 'en',
    illustration: { glyph: seed.glyph, palette: seed.id.length % 8 },
    answer: {
      mode: 'free',
      accept: unique([seed.sample, ...seed.accept]),
      keywords: seed.keywords,
      sample: seed.sample,
    },
    hints: {
      context: seed.setting,
      translation: undefined,
      grammar: seed.grammar,
      example: seed.sample.split(' ').slice(0, 3).join(' ') + '…',
      vocabulary: seed.vocabulary.map((item) => {
        const word = [...vocabularyById.values()].find((entry) => entry.lemma === item);
        return word ? `${word.dutch} — ${word.english}` : item;
      }),
    },
    explanation: {
      meaning: seed.setting,
      whyCorrect: seed.sample,
      rule: seed.grammar,
      everyday: seed.explanation,
      similar: seed.accept.filter((entry) => entry !== seed.sample).slice(0, 3),
    },
  }));
}

/* ---------------------------------------------------------------- scenarios */

function scenarioExercises(): Exercise[] {
  return scenarioSeeds.map((seed) => {
    const index = seed.options.indexOf(seed.answer);
    return {
      id: `next-step:${seed.id}`,
      kind: 'next-step',
      level: seed.level,
      topicId: seed.topicId,
      vocabIds: seed.vocabIds.filter((id) => vocabularyById.has(id)),
      prompt: 'Look at the two pictures and choose the Dutch action.',
      question: seed.prompt,
      questionLanguage: 'en',
      illustration: seed.after,
      sequence: [seed.before, seed.after],
      answer: {
        mode: 'choice',
        options: seed.options,
        correct: index < 0 ? 0 : index,
      },
      hints: {
        context: seed.hint,
        translation: seed.prompt,
        grammar: 'The answer is an infinitive. The prefix of a separable verb splits off in a sentence.',
        vocabulary: seed.vocabIds
          .map((id) => vocabularyById.get(id))
          .filter((word): word is VocabularyItem => Boolean(word))
          .map((word) => `${word.dutch} — ${word.english}`),
      },
      explanation: {
        meaning: seed.prompt,
        whyCorrect: seed.answer,
        rule: seed.explanation,
        everyday: seed.vocabIds
          .map((id) => vocabularyById.get(id)?.example.nl)
          .find(Boolean),
      },
    };
  });
}

/* ----------------------------------------------------------------- reading */

/** One text's questions, read or listened to. Listening hides the text itself. */
export function passageExercises(text: ReadingText, mode: 'read' | 'listen'): Exercise[] {
  return text.questions.map((entry, index) => {
    const id = `passage:${mode}:${text.id}:${index + 1}`;
    const options = shuffle(entry.options, mulberry32(seedFromString(id)));
    return {
      id,
      kind: mode === 'read' ? 'reading' : 'listening',
      level: text.level,
      vocabIds: entry.vocabIds,
      prompt: mode === 'read' ? 'Read the text and answer the question.' : 'Listen to the whole text and answer the question.',
      question: entry.question,
      questionLanguage: 'nl',
      passageId: mode === 'read' ? text.id : undefined,
      audio: mode === 'listen' ? { text: readingAudio(text) } : undefined,
      answer: { mode: 'choice', options, correct: options.indexOf(entry.answer) },
      hints: {
        context: `${text.kind === 'dialogue' ? 'A dialogue' : 'A text'}: ${text.english}.`,
        vocabulary: entry.vocabIds
          .map((vocabId) => vocabularyById.get(vocabId))
          .filter((word): word is VocabularyItem => Boolean(word))
          .map((word) => `${word.dutch} — ${word.english}`),
      },
      explanation: { whyCorrect: entry.explanation, meaning: `The answer is “${entry.answer}”.` },
      takeaway: entry.explanation,
    };
  });
}

/* ------------------------------------------------------------------- pools */

const poolCache = new Map<ExerciseKind, Exercise[]>();

const builders: Record<ExerciseKind, () => Exercise[]> = {
  visual: () => visualExercises(allVocabulary),
  'next-step': scenarioExercises,
  verb: () => verbExercises(allVocabulary),
  adjective: adjectiveExercises,
  tense: () => tenseExercises(allVocabulary),
  family: familyExercises,
  sentence: sentenceExercises,
  article: () => articleExercises(allVocabulary),
  listening: () => [
    ...listeningExercises(allVocabulary),
    ...readingTexts.flatMap((text) => passageExercises(text, 'listen')),
  ],
  translation: translationExercises,
  situation: situationExercises,
  reading: () => readingTexts.flatMap((text) => passageExercises(text, 'read')),
  module: () => curriculumExercises(),
};

export function poolFor(kind: ExerciseKind): Exercise[] {
  refreshPools();
  const cached = poolCache.get(kind);
  if (cached) return cached;
  const built = builders[kind]();
  poolCache.set(kind, built);
  return built;
}

/** Plural drills belong to the grammar practice screen, not the article game. */
export function pluralPool(): Exercise[] {
  return pluralExercises(allVocabulary);
}

let allCache: Exercise[] | null = null;

export function allExercises(): Exercise[] {
  refreshPools();
  if (allCache) return allCache;
  const kinds = Object.keys(builders) as ExerciseKind[];
  allCache = [...kinds.flatMap((kind) => poolFor(kind)), ...pluralPool(), ...verbTransformPool()];
  return allCache;
}

/* ---------------------------------------------------------------- selection */

function levelMatches(exerciseLevel: CEFRLevel, selected: CEFRLevel | 'all'): boolean {
  if (selected === 'all') return true;
  if (selected === 'A1') return exerciseLevel === 'A1';
  // A2 learners keep A1 material in the mix; B1 will extend this list later.
  return exerciseLevel === 'A1' || exerciseLevel === 'A2';
}

export interface SelectionOptions {
  level?: CEFRLevel | 'all';
  limit?: number;
  seed?: number;
  category?: CategoryId | 'all';
}

function categoryOf(exercise: Exercise): CategoryId | undefined {
  const first = exercise.vocabIds[0];
  if (!first) return undefined;
  return vocabularyById.get(first)?.category;
}

function exercisesForTopicInternal(topicId: string): Exercise[] {
  const generated = allExercises().filter((exercise) => exercise.topicId === topicId);
  if (generated.length) return generated;
  return poolFor('article').filter((exercise) => exercise.topicId === topicId);
}

export function selectExercises(pool: Exercise[], options: SelectionOptions = {}): Exercise[] {
  const { level = 'all', limit = 10, seed = Date.now(), category = 'all' } = options;
  const random = mulberry32(seed);
  const filtered = pool.filter((exercise) => {
    if (!levelMatches(exercise.level, level)) return false;
    if (category !== 'all' && categoryOf(exercise) !== category) return false;
    return true;
  });
  return shuffle(filtered, random).slice(0, limit);
}

/** How many exercises of a game are available at a given level. */
export function availableCount(kind: ExerciseKind, level: CEFRLevel | 'all'): number {
  return poolFor(kind).filter((exercise) => levelMatches(exercise.level, level)).length;
}

/** The Learn screen requests a game's pool. */
export function gamePool(kind: ExerciseKind, options: SelectionOptions = {}): Exercise[] {
  return selectExercises(poolFor(kind), options);
}

export function grammarPool(topicId: string): Exercise[] {
  if (topicId === 'plurals') {
    return [...exercisesForTopicInternal(topicId), ...pluralPool()];
  }
  return exercisesForTopicInternal(topicId);
}

export interface ReviewOptions {
  srs: Record<string, SrsCard>;
  limit?: number;
  level?: CEFRLevel | 'all';
  seed?: number;
}

/**
 * Daily review: due cards first, then a few unseen words so a session is never
 * empty on a fresh account.
 */
export function buildReviewSession({ srs, limit = 12, level = 'all', seed = Date.now() }: ReviewOptions): Exercise[] {
  const random = mulberry32(seed);
  const due = Object.values(srs)
    .filter((card) => isDue(card))
    .sort((a, b) => a.due.localeCompare(b.due) || b.lapses - a.lapses);

  const picks: Exercise[] = [];
  const used = new Set<string>();

  const pickForCard = (card: SrsCard): Exercise | undefined => {
    if (card.type === 'grammar') {
      const options = grammarPool(card.key).filter((exercise) => !used.has(exercise.id));
      return options[Math.floor(random() * options.length)];
    }
    const word = vocabularyById.get(card.key);
    if (!word) return undefined;
    const candidates = allExercises().filter(
      (exercise) => exercise.vocabIds.includes(card.key) && !used.has(exercise.id),
    );
    // Prefer active recall: visual, listening, verb/adjective drills.
    const preferred = candidates.filter((exercise) =>
      ['visual', 'listening', 'verb', 'adjective', 'tense', 'article'].includes(exercise.kind),
    );
    const pool = preferred.length ? preferred : candidates;
    return pool[Math.floor(random() * pool.length)];
  };

  for (const card of due) {
    if (picks.length >= limit) break;
    const exercise = pickForCard(card);
    if (!exercise) continue;
    used.add(exercise.id);
    picks.push(exercise);
  }

  if (picks.length < limit) {
    const fresh = selectExercises(
      poolFor('visual').filter((exercise) => !srs[exercise.vocabIds[0] ?? '']),
      { level, limit: limit - picks.length, seed: seed + 1 },
    );
    picks.push(...fresh);
  }

  const seen = new Set<string>();
  return picks.filter((exercise) => {
    if (seen.has(exercise.id)) return false;
    seen.add(exercise.id);
    return true;
  });
}

export interface LessonOptions extends SelectionOptions {
  kinds?: ExerciseKind[];
}

/** A balanced lesson across the games, used by "Continue learning". */
export function buildLessonSession(options: LessonOptions = {}): Exercise[] {
  const { limit = 10, seed = Date.now(), level = 'all', category = 'all' } = options;
  const kinds =
    options.kinds ??
    (
      ['visual', 'listening', 'article', 'verb', 'tense', 'sentence', 'translation'] as ExerciseKind[]
    );
  const random = mulberry32(seed);
  const perKind = Math.max(1, Math.ceil(limit / kinds.length));
  const result: Exercise[] = [];

  for (const kind of kinds) {
    const picked = selectExercises(poolFor(kind), {
      level,
      category,
      limit: perKind,
      seed: seed + kind.length,
    });
    result.push(...picked);
  }

  const selected = shuffle(result, random).slice(0, limit);
  // Open with a picture: it is the gentlest entry point into a mixed lesson.
  const visualIndex = selected.findIndex((exercise) => exercise.kind === 'visual');
  if (visualIndex > 0) {
    const [visual] = selected.splice(visualIndex, 1);
    if (visual) selected.unshift(visual);
  }
  return selected;
}

export function exercisesForTopic(topicId: string): Exercise[] {
  return grammarPool(topicId);
}

export function grammarTopicsWithPractice(): Array<{ topic: (typeof grammarTopics)[number]; count: number }> {
  return grammarTopics.map((topic) => ({
    topic,
    count: grammarPool(topic.id).length,
  }));
}

export function illustrationForWord(id: string): Illustration {
  return vocabularyById.get(id)?.illustration ?? { glyph: '❔', palette: 0 };
}
