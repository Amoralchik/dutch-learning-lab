import { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  Brain,
  CalendarClock,
  CheckCircle2,
  Clock,
  Flame,
  Layers,
  RotateCcw,
  Sparkles,
  Star,
  Target,
} from 'lucide-react';
import { allVocabulary, grammarById, vocabularyById } from '../content';
import { useAppState } from '../lib/store';
import {
  isDue,
  masteryMeta,
  masteryOf,
  masteryOrder,
  masteryScore,
  type SrsCard,
} from '../lib/progress';
import { dayKey, daysBetween, formatRelativeDays, formatShortDate } from '../lib/utils';
import {
  launchMistakeSession,
  launchReviewSession,
  launchStarredSession,
  mistakeDrillExercises,
} from '../lib/sessions';
import { masteryDistribution } from '../lib/stats';
import {
  Badge,
  Button,
  ButtonLink,
  Card,
  EmptyState,
  PageHeader,
  ProgressBar,
  SectionTitle,
  StatTile,
} from '../components/ui/primitives';
import { WordIllustration } from '../components/vocab/WordIllustration';
import { MasteryBadge } from '../components/vocab/MasteryBadge';

export function ReviewPage() {
  const state = useAppState();
  const navigate = useNavigate();
  const [error, setError] = useState<string | null>(null);

  const cards = useMemo(() => Object.values(state.srs), [state.srs]);
  const due = useMemo(
    () => cards.filter((card) => isDue(card)).sort((a, b) => a.due.localeCompare(b.due)),
    [cards],
  );
  const newWords = useMemo(
    () => allVocabulary.filter((word) => !state.srs[word.id]),
    [state.srs],
  );
  const distribution = useMemo(() => masteryDistribution(cards), [cards]);
  const nextDue = useMemo(() => {
    const upcoming = cards.map((card) => card.due).sort();
    return upcoming[0];
  }, [cards]);

  const start = () => {
    const session = launchReviewSession();
    if (!session) {
      setError('There is nothing to review and no new words left at this level.');
      return;
    }
    navigate('/session');
  };

  // Recomputed when the answer log changes; cheap because exercise pools are cached.
  const mistakeCount = useMemo(() => mistakeDrillExercises().length, [state.events]);

  const drill = () => {
    if (launchMistakeSession()) navigate('/session');
  };
  const starredDrill = () => {
    if (launchStarredSession()) navigate('/session');
  };

  const vocabularyDue = due.filter((card) => card.type === 'vocab');
  const grammarDue = due.filter((card) => card.type === 'grammar');

  return (
    <div className="space-y-5">
      <PageHeader
        eyebrow="Spaced repetition"
        title="Daily Review"
        description="A transparent SM-2 schedule. Mistakes come back tomorrow, solid answers move further away, and nothing is scheduled without a real answer."
        actions={
          <Badge tone={due.length ? 'brand' : 'neutral'} className="px-2.5 py-1">
            <CalendarClock className="h-3.5 w-3.5" /> {due.length} due
          </Badge>
        }
      />

      {error ? (
        <div className="rounded-xl border border-warn/40 bg-warn-soft px-4 py-2.5 text-[13px] text-warn">
          {error}
        </div>
      ) : null}

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatTile label="Cards due" value={due.length} hint="Ready right now" icon={<Clock className="h-4 w-4" />} />
        <StatTile
          label="New words available"
          value={newWords.length}
          hint={`${cards.length} cards introduced in total`}
          icon={<Sparkles className="h-4 w-4" />}
        />
        <StatTile
          label="Mastered"
          value={distribution.find((row) => row.status === 'mastered')?.count ?? 0}
          hint="Stable for at least three weeks"
          icon={<CheckCircle2 className="h-4 w-4" />}
        />
        <StatTile
          label="Next scheduled"
          value={nextDue ? formatRelativeDays(daysBetween(dayKey(), nextDue)) : '—'}
          hint={nextDue ? formatShortDate(nextDue) : 'No cards yet'}
          icon={<CalendarClock className="h-4 w-4" />}
        />
      </div>

      <Card className="overflow-hidden">
        <div className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
          <div className="max-w-xl">
            <h2 className="text-base font-semibold text-ink">
              {due.length
                ? `${due.length} card${due.length === 1 ? '' : 's'} ready for review`
                : 'Nothing overdue — new words are next'}
            </h2>
            <p className="mt-1 text-[13px] leading-relaxed text-muted">
              {due.length
                ? `${vocabularyDue.length} vocabulary · ${grammarDue.length} grammar. A session mixes both and fills the rest with new material.`
                : 'A review session will introduce words you have never practised, then schedule them from your answers.'}
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              <Button size="lg" onClick={start}>
                <RotateCcw className="h-4 w-4" />
                {due.length ? `Start review (${Math.min(due.length, state.settings.sessionLength)})` : 'Practise new words'}
              </Button>
              <ButtonLink to="/learn" variant="secondary" size="lg">
                Mixed lesson
              </ButtonLink>
            </div>
          </div>
          <div className="grid w-full max-w-xs gap-2 sm:w-auto">
            {masteryOrder.map((status) => {
              const meta = masteryMeta(status);
              const count = distribution.find((row) => row.status === status)?.count ?? 0;
              return (
                <div key={status} className="flex items-center gap-2">
                  <span className={`h-2 w-2 rounded-none ${meta.dot}`} aria-hidden />
                  <span className="w-20 text-[11px] text-muted">{meta.label}</span>
                  <div className="h-1.5 flex-1 overflow-hidden rounded-none bg-surface-3">
                    <div
                      className={`h-full rounded-none ${meta.dot}`}
                      style={{ width: `${cards.length ? (count / cards.length) * 100 : 0}%` }}
                    />
                  </div>
                  <span className="w-6 text-right text-[11px] tabular-nums text-faint">{count}</span>
                </div>
              );
            })}
          </div>
        </div>
      </Card>

      <div className="grid gap-4 sm:grid-cols-2">
        <Card className="flex items-start gap-3 p-5">
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-danger-soft text-danger">
            <Target className="h-4 w-4" />
          </span>
          <div className="min-w-0 flex-1">
            <h2 className="text-sm font-semibold text-ink">Mistake drill</h2>
            <p className="mt-0.5 text-[12.5px] leading-relaxed text-muted">
              {mistakeCount
                ? `${mistakeCount} exercise${mistakeCount === 1 ? '' : 's'} you have not yet solved on the first try. Get one right unaided and it leaves this list.`
                : 'No open mistakes. Every exercise you missed has since been solved on the first try.'}
            </p>
            <Button
              className="mt-3"
              variant="secondary"
              onClick={drill}
              disabled={!mistakeCount}
              data-testid="mistake-drill"
            >
              Drill mistakes{mistakeCount ? ` (${Math.min(mistakeCount, state.settings.sessionLength)})` : ''}
            </Button>
          </div>
        </Card>
        <Card className="flex items-start gap-3 p-5">
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-warn-soft text-warn">
            <Star className="h-4 w-4" />
          </span>
          <div className="min-w-0 flex-1">
            <h2 className="text-sm font-semibold text-ink">Starred words</h2>
            <p className="mt-0.5 text-[12.5px] leading-relaxed text-muted">
              {state.starred.length
                ? `${state.starred.length} word${state.starred.length === 1 ? '' : 's'} you marked for extra practice.`
                : 'Star words in the vocabulary library to build your own practice list.'}
            </p>
            {state.starred.length ? (
              <Button className="mt-3" variant="secondary" onClick={starredDrill}>
                Practise starred
              </Button>
            ) : (
              <ButtonLink className="mt-3" variant="secondary" to="/vocabulary">
                Open vocabulary
              </ButtonLink>
            )}
          </div>
        </Card>
      </div>

      {cards.length === 0 ? (
        <EmptyState
          icon={<Brain className="h-5 w-5" />}
          title="No cards yet"
          description="Your first session creates the schedule. Answer an exercise and the card appears here with its due date, ease factor and interval."
          action={
            <ButtonLink to="/learn" variant="secondary">
              Start a lesson
            </ButtonLink>
          }
        />
      ) : (
        <div className="grid gap-5 lg:grid-cols-[1.4fr_1fr]">
          <section>
            <SectionTitle
              action={
                <span className="text-[11px] text-faint">
                  {due.length} due · sorted by date
                </span>
              }
            >
              Due queue
            </SectionTitle>
            {due.length === 0 ? (
              <EmptyState
                icon={<CheckCircle2 className="h-5 w-5" />}
                title="Queue is empty"
                description="Everything is scheduled for later. Starting a session will still give you new words and weak spots."
                action={
                  <Button variant="secondary" onClick={start}>
                    Practise anyway
                  </Button>
                }
              />
            ) : (
              <Card className="divide-y divide-line">
                {due.slice(0, 12).map((card) => {
                  const word = card.type === 'vocab' ? vocabularyById.get(card.key) : undefined;
                  const topic = card.type === 'grammar' ? grammarById.get(card.key) : undefined;
                  return (
                    <div key={card.key} className="flex items-center gap-3 px-3.5 py-2.5">
                      {word ? (
                        <WordIllustration
                          glyph={word.illustration.glyph}
                          palette={word.illustration.palette}
                          size="xs"
                        />
                      ) : (
                        <span className="grid h-9 w-9 place-items-center rounded-lg bg-blue-soft text-blue">
                          <Layers className="h-4 w-4" />
                        </span>
                      )}
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-[13px] font-medium text-ink" lang="nl">
                          {word?.dutch ?? topic?.title ?? card.key}
                        </p>
                        <p className="truncate text-[11px] text-muted">
                          {word?.english ?? (topic ? topic.dutchTitle : card.type)}
                        </p>
                      </div>
                      <div className="shrink-0 text-right">
                        <MasteryBadge status={masteryOf(card)} />
                        <p className="mt-0.5 text-[10px] text-faint">
                          {card.totalReviews} reviews · {card.intervalDays}d
                        </p>
                      </div>
                    </div>
                  );
                })}
                {due.length > 12 ? (
                  <p className="px-3.5 py-2 text-[11px] text-faint">
                    + {due.length - 12} more in the queue
                  </p>
                ) : null}
              </Card>
            )}

            <div className="mt-5">
              <SectionTitle>New material</SectionTitle>
              <Card className="divide-y divide-line">
                {newWords.slice(0, 6).map((word) => (
                  <Link
                    key={word.id}
                    to={`/vocabulary/${word.id}`}
                    className="flex items-center gap-3 px-3.5 py-2.5 transition-colors hover:bg-surface-2"
                  >
                    <WordIllustration
                      glyph={word.illustration.glyph}
                      palette={word.illustration.palette}
                      size="xs"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-[13px] font-medium text-ink" lang="nl">
                        {word.dutch}
                      </p>
                      <p className="truncate text-[11px] text-muted">{word.english}</p>
                    </div>
                    <Badge tone="neutral">{word.level}</Badge>
                  </Link>
                ))}
                {newWords.length === 0 ? (
                  <p className="px-3.5 py-3 text-[12px] text-muted">
                    Every word in the library has been introduced. New material will appear when the
                    content library grows.
                  </p>
                ) : null}
              </Card>
            </div>
          </section>

          <aside className="space-y-4">
            <Card className="p-5">
              <SectionTitle>How the schedule works</SectionTitle>
              <ol className="space-y-3">
                {[
                  {
                    title: 'Quality from your first answer',
                    body: 'No help → 5, minimal hint → 4, guided → 3, retry → 2, revealed or wrong → 0.',
                  },
                  {
                    title: 'Intervals grow',
                    body: 'Success on a due card: 1 day → 3 days → interval × ease. Extra practice before then does not speed it up. Ease moves between 1.3 and 2.8.',
                  },
                  {
                    title: 'Mistakes come back tomorrow',
                    body: 'A failed review resets repetitions, records a lapse and lowers the ease slightly.',
                  },
                  {
                    title: 'Mastery needs time',
                    body: 'A word is mastered after four successful reviews, a 21-day interval and no more than one lapse.',
                  },
                ].map((step, index) => (
                  <li key={step.title} className="flex gap-2.5">
                    <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-none bg-surface-3 text-[10px] font-semibold text-muted">
                      {index + 1}
                    </span>
                    <div>
                      <p className="text-[12.5px] font-medium text-ink">{step.title}</p>
                      <p className="mt-0.5 text-[11.5px] leading-relaxed text-muted">{step.body}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </Card>

            <Card className="p-5">
              <SectionTitle>Weakest cards</SectionTitle>
              {cards.length === 0 ? (
                <p className="text-[12px] text-muted">No cards yet.</p>
              ) : (
                <ul className="space-y-2.5">
                  {[...cards]
                    .sort((a, b) => masteryScore(a) - masteryScore(b))
                    .slice(0, 5)
                    .map((card: SrsCard) => {
                      const word = card.type === 'vocab' ? vocabularyById.get(card.key) : undefined;
                      return (
                        <li key={card.key}>
                          <div className="flex items-center justify-between gap-2">
                            <span className="truncate text-[12.5px] text-ink">
                              {word?.dutch ?? grammarById.get(card.key)?.title ?? card.key}
                            </span>
                            <span className="text-[10.5px] tabular-nums text-faint">
                              {masteryScore(card)}%
                            </span>
                          </div>
                          <ProgressBar
                            value={masteryScore(card)}
                            className="mt-1 h-1"
                            tone={masteryScore(card) < 40 ? 'brand' : 'teal'}
                            label="Card confidence"
                          />
                        </li>
                      );
                    })}
                </ul>
              )}
              <div className="mt-3 flex items-center gap-1.5 text-[10.5px] text-faint">
                <Flame className="h-3 w-3" /> {state.srs ? Object.keys(state.srs).length : 0} cards in the system
              </div>
            </Card>

            <ButtonLink to="/statistics" variant="ghost" className="w-full justify-between">
              See full statistics <ArrowRight className="h-4 w-4" />
            </ButtonLink>
          </aside>
        </div>
      )}
    </div>
  );
}
