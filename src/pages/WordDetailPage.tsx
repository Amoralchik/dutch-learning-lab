import { useMemo, useState } from 'react';
import { Link, Navigate, useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CalendarClock,
  Layers,
  Repeat,
  TriangleAlert,
  Volume2,
} from 'lucide-react';
import { categoryLabel } from '../content/categories';
import type { VocabularyItem } from '../content/types';
import { grammarById, vocabularyById } from '../content';
import { useAppState } from '../lib/store';
import {
  masteryOf,
  masteryScore,
  masteryMeta,
} from '../lib/progress';
import { dayKey, daysBetween, formatRelativeDays } from '../lib/utils';
import { launchWordSession } from '../lib/sessions';
import {
  Badge,
  Button,
  ButtonLink,
  Card,
  ProgressBar,
  SectionTitle,
} from '../components/ui/primitives';
import { AudioButton, VoiceNotice } from '../components/ui/AudioButton';
import { WordIllustration } from '../components/vocab/WordIllustration';
import { MasteryBadge } from '../components/vocab/MasteryBadge';
import { StarButton } from '../components/vocab/StarButton';
import { AddToListMenu } from '../components/vocab/AddToListMenu';

export function WordDetailPage() {
  const { wordId } = useParams<{ wordId: string }>();
  const word = wordId ? vocabularyById.get(wordId) : undefined;
  if (!word) return <Navigate to="/vocabulary" replace />;
  return <WordDetail word={word} />;
}

function WordDetail({ word }: { word: VocabularyItem }) {
  const state = useAppState();
  const navigate = useNavigate();
  const [error, setError] = useState<string | null>(null);
  const card = state.srs[word.id];
  const status = masteryOf(card);
  const meta = masteryMeta(status);
  const dueIn = card ? daysBetween(dayKey(), card.due) : null;
  const accuracy = card && card.correct + card.wrong > 0 ? card.correct / (card.correct + card.wrong) : null;

  const related = useMemo(
    () =>
      (word.related ?? [])
        .map((id) => ({ id, word: vocabularyById.get(id) }))
        .filter((entry): entry is { id: string; word: VocabularyItem } => Boolean(entry.word)),
    [word],
  );
  const opposites = useMemo(
    () =>
      (word.opposites ?? [])
        .map((id) => ({ id, word: vocabularyById.get(id) }))
        .filter((entry): entry is { id: string; word: VocabularyItem } => Boolean(entry.word)),
    [word],
  );

  const practise = () => {
    const session = launchWordSession(word.id);
    if (!session) {
      setError('There are no exercises linked to this entry yet.');
      return;
    }
    navigate('/session');
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center gap-3 text-[12px] text-muted">
        <Link to="/vocabulary" className="inline-flex items-center gap-1 hover:text-ink">
          <ArrowLeft className="h-3.5 w-3.5" /> Vocabulary
        </Link>
        <span className="text-faint">/</span>
        <Link to={`/vocabulary?category=${word.category}`} className="hover:text-ink">
          {categoryLabel(word.category)}
        </Link>
      </div>

      <Card className="overflow-hidden">
        <div className="flex flex-col gap-5 p-5 sm:flex-row sm:p-6">
          <div className="flex items-start gap-4">
            <WordIllustration
              glyph={word.illustration.glyph}
              palette={word.illustration.palette}
              size="lg"
            />
            <div className="sm:hidden">
              <h1 className="text-xl font-semibold tracking-tight text-ink" lang="nl">
                {word.dutch}
              </h1>
              <p className="text-sm text-muted">{word.english}</p>
            </div>
          </div>

          <div className="min-w-0 flex-1">
            <div className="hidden sm:block">
              <h1 className="text-2xl font-semibold tracking-tight text-ink" lang="nl">
                {word.dutch}
              </h1>
              <p className="mt-0.5 text-[15px] text-muted">{word.english}</p>
            </div>

            <div className="mt-3 flex flex-wrap items-center gap-2">
              <MasteryBadge status={status} />
              <Badge tone="neutral">{word.level}</Badge>
              <Badge tone="neutral">{word.type}</Badge>
              {word.article ? (
                <Badge tone={word.article === 'de' ? 'blue' : 'violet'}>{word.article}-word</Badge>
              ) : null}
              {word.plural ? <Badge tone="teal">plural: {word.plural}</Badge> : null}
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-2">
              <AudioButton text={word.lemma} label={`Pronounce ${word.lemma}`} />
              <Button variant="secondary" size="sm" onClick={practise}>
                <Repeat className="h-4 w-4" /> Practise this word
              </Button>
              <StarButton wordId={word.id} word={word.dutch} withLabel />
              <AddToListMenu wordIds={[word.id]} />
              {word.category === 'custom' ? (
                <Link to="/my-words" className="text-[12px] text-brand hover:underline">
                  Edit in My words
                </Link>
              ) : null}
            </div>
            {error ? <p className="mt-2 text-[12px] text-warn">{error}</p> : null}
            <VoiceNotice className="mt-3" />
          </div>
        </div>

        <div className="grid gap-0 border-t border-line sm:grid-cols-3">
          <div className="border-b border-line px-5 py-3 sm:border-b-0 sm:border-r">
            <p className="text-[10px] uppercase tracking-wider text-faint">Mastery</p>
            <p className="mt-0.5 text-sm font-medium text-ink">{meta.label}</p>
            <ProgressBar value={masteryScore(card)} className="mt-1.5 h-1.5" tone="teal" label="Mastery" />
          </div>
          <div className="border-b border-line px-5 py-3 sm:border-b-0 sm:border-r">
            <p className="text-[10px] uppercase tracking-wider text-faint">Reviews</p>
            <p className="mt-0.5 text-sm font-medium text-ink tabular-nums">
              {card?.totalReviews ?? 0} · {card?.correct ?? 0} correct
            </p>
            <p className="mt-0.5 text-[10.5px] text-faint">
              {accuracy !== null ? `${Math.round(accuracy * 100)}% in drills` : 'No drills yet'}
            </p>
          </div>
          <div className="px-5 py-3">
            <p className="text-[10px] uppercase tracking-wider text-faint">Next review</p>
            <p className="mt-0.5 text-sm font-medium text-ink">
              {dueIn === null ? 'Not scheduled' : dueIn <= 0 ? 'Due now' : formatRelativeDays(dueIn)}
            </p>
            <p className="mt-0.5 inline-flex items-center gap-1 text-[10.5px] text-faint">
              <CalendarClock className="h-3 w-3" /> {card?.due ?? '—'}
            </p>
          </div>
        </div>
      </Card>

      <div className="grid gap-5 lg:grid-cols-[1.5fr_1fr]">
        <div className="space-y-5">
          {word.example.nl ? (
          <Card className="p-5">
            <SectionTitle>Example</SectionTitle>
            <div className="flex items-start justify-between gap-3">
              <p className="text-[15px] leading-relaxed text-ink" lang="nl">
                {word.example.nl}
              </p>
              <AudioButton text={word.example.nl} label="Play the example sentence" variant="ghost" />
            </div>
            <p className="mt-1 text-[13px] text-muted">{word.example.en}</p>
            {word.example.focus ? (
              <p className="mt-2 text-[11px] text-faint">
                Focus: <span className="font-medium text-ink-soft">{word.example.focus}</span>
              </p>
            ) : null}
          </Card>
          ) : null}

          {word.usage ? (
            <Card className="p-5">
              <SectionTitle>When to use it</SectionTitle>
              <p className="text-[13.5px] leading-relaxed text-ink-soft">{word.usage}</p>
            </Card>
          ) : null}

          {word.watchOut ? (
            <div className="rounded-2xl border border-warn/35 bg-warn-soft p-4">
              <div className="flex items-start gap-2">
                <TriangleAlert className="mt-0.5 h-4 w-4 shrink-0 text-warn" />
                <div>
                  <p className="text-[12px] font-semibold uppercase tracking-wider text-warn">
                    Watch out
                  </p>
                  <p className="mt-1 text-[13px] leading-relaxed text-ink-soft">{word.watchOut}</p>
                </div>
              </div>
            </div>
          ) : null}

          {word.verb ? (
            <Card className="p-5">
              <div className="flex items-center justify-between gap-2">
                <SectionTitle className="mb-0">Verb forms</SectionTitle>
                {word.verb.separable ? (
                  <Badge tone="violet">
                    separable: {word.verb.separable.prefix} + {word.verb.separable.base}
                  </Badge>
                ) : null}
              </div>
              <div className="mt-3 overflow-hidden rounded-xl border border-line">
                <table className="w-full text-left text-[12.5px]">
                  <thead className="bg-surface-2 text-[10px] uppercase tracking-wider text-faint">
                    <tr>
                      <th className="px-3 py-2 font-medium">Person</th>
                      <th className="px-3 py-2 font-medium">Present</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-line">
                    {[
                      ['ik', word.verb.present.ik],
                      ['jij (inversie)', word.verb.present.jij],
                      ['hij / zij', word.verb.present.hij],
                      ['wij', word.verb.present.wij],
                      ['jullie', word.verb.present.jullie],
                      ['zij', word.verb.present.zij],
                    ].map(([person, form]) => (
                      <tr key={person}>
                        <td className="px-3 py-1.5 text-muted">{person}</td>
                        <td className="px-3 py-1.5 font-medium text-ink" lang="nl">
                          {form}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="mt-2 grid gap-1.5 text-[12.5px] sm:grid-cols-2">
                <p className="rounded-lg bg-surface-2 px-3 py-2">
                  <span className="text-faint">Simple past:</span>{' '}
                  <span className="text-ink">{word.verb.past.singular}</span> /{' '}
                  <span className="text-ink">{word.verb.past.plural}</span>
                </p>
                <p className="rounded-lg bg-surface-2 px-3 py-2">
                  <span className="text-faint">Perfect:</span>{' '}
                  <span className="text-ink">{word.verb.perfect}</span>
                </p>
              </div>
              <p className="mt-2 text-[11px] leading-relaxed text-faint">
                Auxiliary: {word.verb.auxiliary}
                {word.verb.auxiliaryAlso ? ` (also ${word.verb.auxiliaryAlso})` : ''} · {word.verb.irregular ? 'irregular' : 'regular'}. The
                jij-form drops its -t when it follows the verb: “{word.verb.present.ik} je…?”.
              </p>
              {word.verb.separable ? (
                <p className="mt-2 text-[11.5px] leading-relaxed text-muted">
                  In a main clause the prefix moves to the end: <span lang="nl">{word.example.nl}</span>
                </p>
              ) : null}
            </Card>
          ) : null}
        </div>

        <div className="space-y-5">
          <Card className="p-5">
            <SectionTitle>Practice state</SectionTitle>
            <dl className="space-y-2 text-[12.5px]">
              {[
                ['Status', meta.label],
                ['Repetitions', `${card?.reps ?? 0}`],
                ['Interval', card ? `${card.intervalDays} day${card.intervalDays === 1 ? '' : 's'}` : '—'],
                ['Ease factor', card ? card.ease.toFixed(2) : '2.50'],
                ['Lapses', `${card?.lapses ?? 0}`],
                ['Last reviewed', card?.lastReviewed ?? 'never'],
              ].map(([label, value]) => (
                <div key={label} className="flex items-center justify-between gap-3">
                  <dt className="text-muted">{label}</dt>
                  <dd className="font-medium text-ink tabular-nums">{value}</dd>
                </div>
              ))}
            </dl>
            <Link
              to="/review"
              className="mt-3 inline-flex items-center gap-1 text-[12px] text-brand hover:underline"
            >
              How the schedule works <ArrowRight className="h-3 w-3" />
            </Link>
          </Card>

          {related.length ? (
            <Card className="p-5">
              <SectionTitle>Related words</SectionTitle>
              <ul className="space-y-1.5">
                {related.map(({ id, word: entry }) => (
                  <li key={id}>
                    {entry ? (
                      <Link
                        to={`/vocabulary/${entry.id}`}
                        className="flex items-center justify-between gap-2 rounded-lg px-2 py-1.5 text-[12.5px] transition-colors hover:bg-surface-2"
                      >
                        <span className="text-ink" lang="nl">
                          {entry.dutch}
                        </span>
                        <span className="truncate text-[11px] text-muted">{entry.english}</span>
                      </Link>
                    ) : (
                      <span className="px-2 text-[12px] text-faint">{id}</span>
                    )}
                  </li>
                ))}
              </ul>
            </Card>
          ) : null}

          {opposites.length ? (
            <Card className="p-5">
              <SectionTitle>Opposites</SectionTitle>
              <ul className="space-y-1.5">
                {opposites.map(({ id, word: entry }) => (
                  <li key={id}>
                    {entry ? (
                      <Link
                        to={`/vocabulary/${entry.id}`}
                        className="flex items-center justify-between gap-2 rounded-lg px-2 py-1.5 text-[12.5px] transition-colors hover:bg-surface-2"
                      >
                        <span className="text-ink" lang="nl">
                          {entry.dutch}
                        </span>
                        <span className="truncate text-[11px] text-muted">{entry.english}</span>
                      </Link>
                    ) : (
                      <span className="px-2 text-[12px] text-faint">{id}</span>
                    )}
                  </li>
                ))}
              </ul>
            </Card>
          ) : null}

          {word.tags?.length ? (
            <Card className="p-5">
              <SectionTitle>Linked grammar</SectionTitle>
              <div className="flex flex-wrap gap-1.5">
                {word.tags
                  .map((tag) => [...grammarById.values()].find((topic) => (topic.tags as string[]).includes(tag)))
                  .filter((topic, index, list) => topic && list.indexOf(topic) === index)
                  .map((topic) =>
                    topic ? (
                      <Link key={topic.id} to={`/grammar/${topic.id}`}>
                        <Badge tone="blue">
                          <BookOpen className="h-3 w-3" /> {topic.title}
                        </Badge>
                      </Link>
                    ) : null,
                  )}
              </div>
            </Card>
          ) : null}

          <Card className="p-5">
            <SectionTitle>Keep going</SectionTitle>
            <div className="space-y-2">
              <Button className="w-full justify-between" onClick={practise}>
                <span className="inline-flex items-center gap-2">
                  <Layers className="h-4 w-4" /> Drill this word
                </span>
                <ArrowRight className="h-4 w-4" />
              </Button>
              <ButtonLink to="/review" variant="secondary" className="w-full justify-between">
                <span className="inline-flex items-center gap-2">
                  <Volume2 className="h-4 w-4" /> Daily review
                </span>
                <ArrowRight className="h-4 w-4" />
              </ButtonLink>
              <ButtonLink to="/vocabulary" variant="ghost" className="w-full">
                Back to the library
              </ButtonLink>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
