import { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  CalendarClock,
  ChevronRight,
  Flame,
  GraduationCap,
  Layers,
  Play,
  Sparkles,
  Target,
  TrendingUp,
  Trophy,
} from 'lucide-react';
import { allVocabulary, grammarById, grammarTopics, vocabularyById } from '../content';
import { exerciseSets } from '../content/games';
import { gameIcon } from '../components/games/GameIcon';
import { dueCardCount, snoozeBackupReminder, useAppState } from '../lib/store';
import { backupReminder, downloadBackup, SNOOZE_DAYS } from '../lib/backup';
import {
  accuracyByKind,
  accuracyByTopic,
  currentStreak,
  kindLabels,
  todayActivity,
  topMistakes,
  totals,
} from '../lib/stats';
import { masteryOf } from '../lib/progress';
import { cn, formatDuration } from '../lib/utils';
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
import {
  launchGameSession,
  launchLessonSession,
  launchReviewSession,
  launchTopicSession,
} from '../lib/sessions';

function greeting(): string {
  const hour = new Date().getHours();
  if (hour < 6) return 'Late night session';
  if (hour < 12) return 'Good morning';
  if (hour < 18) return 'Good afternoon';
  return 'Good evening';
}

export function DashboardPage() {
  const state = useAppState();
  const navigate = useNavigate();
  const [error, setError] = useState<string | null>(null);

  const streak = currentStreak(state.events);
  const today = todayActivity(state.events);
  const due = dueCardCount();
  const stats = totals(state.events);
  const goal = Math.max(1, state.settings.dailyGoal);

  const vocabularyStats = useMemo(() => {
    let mastered = 0;
    let familiar = 0;
    let practicing = 0;
    let learning = 0;
    let seen = 0;
    for (const word of allVocabulary) {
      const card = state.srs[word.id];
      if (!card) continue;
      seen += 1;
      const status = masteryOf(card);
      if (status === 'mastered') mastered += 1;
      else if (status === 'familiar') familiar += 1;
      else if (status === 'practicing') practicing += 1;
      else if (status === 'learning') learning += 1;
    }
    return { mastered, familiar, practicing, learning, seen, total: allVocabulary.length };
  }, [state.srs]);

  const weakestTopics = useMemo(() => {
    const rows = accuracyByTopic(
      state.events,
      Object.fromEntries(grammarTopics.map((topic) => [topic.id, topic.title])),
    ).filter((row) => row.attempts >= 3);
    return rows.slice(0, 3);
  }, [state.events]);

  const gameAccuracy = useMemo(() => accuracyByKind(state.events), [state.events]);
  const weakestGame = gameAccuracy.filter((row) => row.attempts >= 3).sort((a, b) => a.firstTryAccuracy - b.firstTryAccuracy)[0];
  const mistakes = useMemo(() => topMistakes(state.events, 3), [state.events]);
  const reminder = backupReminder(state);
  const activeSession = state.session && !state.session.finishedAt ? state.session : null;

  const start = (action: () => unknown, fallback: string) => {
    const session = action();
    if (!session) {
      setError(fallback);
      return;
    }
    setError(null);
    navigate('/session');
  };

  const recommendations = useMemo(() => {
    const items: Array<{
      title: string;
      body: string;
      cta: string;
      tone: 'brand' | 'teal' | 'blue' | 'violet';
      icon: typeof Sparkles;
      onClick: () => void;
    }> = [];

    if (due > 0) {
      items.push({
        title: `Daily review · ${due} due`,
        body: 'Words and grammar you are about to forget. The schedule decides, not the clock.',
        cta: 'Start review',
        tone: 'brand',
        icon: CalendarClock,
        onClick: () => start(launchReviewSession, 'There is nothing due yet — try a lesson instead.'),
      });
    }

    if (weakestTopics[0]) {
      const topic = grammarById.get(weakestTopics[0].key);
      items.push({
        title: topic?.title ?? weakestTopics[0].label,
        body: `${Math.round(weakestTopics[0].firstTryAccuracy * 100)}% first-try accuracy over ${weakestTopics[0].attempts} exercises.`,
        cta: 'Practise grammar',
        tone: 'blue',
        icon: BookOpen,
        onClick: () =>
          start(
            () => launchTopicSession(weakestTopics[0]!.key),
            'This topic has no exercises yet. Read the explanation instead.',
          ),
      });
    }

    if (weakestGame) {
      const game = exerciseSets.find((entry) => entry.kind === weakestGame.key);
      items.push({
        title: game?.title ?? kindLabels[weakestGame.key as keyof typeof kindLabels],
        body: `Your weakest game so far: ${Math.round(weakestGame.firstTryAccuracy * 100)}% from ${weakestGame.attempts} attempts.`,
        cta: 'Play it',
        tone: 'teal',
        icon: Play,
        onClick: () =>
          start(
            () => launchGameSession((game?.kind ?? weakestGame.key) as never),
            'No exercises available for this game.',
          ),
      });
    }

    if (items.length < 2) {
      items.push({
        title: 'Mixed lesson',
        body: 'Vocabulary, listening, articles and word order in one mixed set.',
        cta: 'Start learning',
        tone: 'violet',
        icon: GraduationCap,
        onClick: () => start(launchLessonSession, 'No exercises available yet.'),
      });
    }

    return items.slice(0, 3);
  }, [due, weakestTopics, weakestGame]);

  const recent = [...state.events].sort((a, b) => b.at - a.at).slice(0, 6);

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow={new Date().toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' })}
        title={`${greeting()}${state.profile.name ? `, ${state.profile.name}` : ''}`}
        description={
          state.events.length === 0
            ? 'Your lab is empty — one short session is enough to start building a real schedule.'
            : `Level ${state.profile.level} · ${stats.exercises} exercises answered so far.`
        }
        actions={
          <>
            <Badge tone="brand" className="px-2.5 py-1">
              <Flame className="h-3.5 w-3.5" /> {streak} day{streak === 1 ? '' : 's'}
            </Badge>
            <Badge tone="neutral" className="px-2.5 py-1">
              {state.profile.level}
            </Badge>
          </>
        }
      />

      {error ? (
        <div className="rounded-xl border border-warn/40 bg-warn-soft px-4 py-2.5 text-[13px] text-warn">
          {error}
        </div>
      ) : null}

      {reminder ? (
        <div
          className="flex flex-col gap-3 border-2 border-warn bg-warn-soft p-4 sm:flex-row sm:items-center sm:justify-between"
          data-testid="backup-reminder"
        >
          <p className="text-[13px] leading-relaxed text-ink">
            <span className="font-semibold">Save a backup.</span> {reminder.unsaved} answers exist only in this
            browser. A backup file also moves your progress to another device.
          </p>
          <div className="flex shrink-0 gap-2">
            <Button size="sm" onClick={downloadBackup}>
              Save backup
            </Button>
            <Button size="sm" variant="ghost" onClick={() => snoozeBackupReminder(SNOOZE_DAYS)}>
              Remind me in a week
            </Button>
          </div>
        </div>
      ) : null}

      {activeSession ? (
        <div className="flex flex-col gap-3 rounded-2xl border border-brand/30 bg-brand-soft p-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-surface text-brand">
              <Target className="h-4 w-4" />
            </span>
            <div>
              <p className="text-sm font-semibold text-ink">Session in progress</p>
              <p className="text-[12px] text-muted">
                {activeSession.title} · {activeSession.index + 1} of {activeSession.items.length}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <ProgressBar
              className="w-28"
              value={activeSession.index}
              max={activeSession.items.length}
              label="Session progress"
            />
            <Button size="sm" onClick={() => navigate('/session')}>
              Resume <ArrowRight className="h-3.5 w-3.5" />
            </Button>
          </div>
        </div>
      ) : null}

      <div className="grid items-start gap-4 lg:grid-cols-[1.55fr_1fr]">
        <section className="relative overflow-hidden border-2 border-ink bg-acid p-5 pr-9 text-on-acid sm:p-7 sm:pr-12">
          <div aria-hidden className="checker-ink absolute inset-y-0 right-0 w-6" />
          <div className="relative flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-md">
              <p className="label-mono">&gt; Today’s plan</p>
              <h2 className="font-display mt-3 text-[30px] uppercase sm:text-[38px]">
                {stats.exercises === 0
                  ? 'Start with a mixed lesson'
                  : today.exercises >= goal
                    ? 'Daily goal reached — anything else is a bonus'
                    : `${goal - today.exercises} exercises left today`}
              </h2>
              <p className="mt-3 text-[14px] leading-relaxed opacity-80">
                {due > 0
                  ? `${due} card${due === 1 ? '' : 's'} due for review. Clearing those first is the fastest way to keep them.`
                  : 'No reviews due right now. New material and weak spots are the best use of a session.'}
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                <Button
                  size="lg"
                  className="border-on-acid! bg-on-acid! text-acid! hover:shadow-[3px_3px_0_0_rgb(12_12_14/0.35)]!"
                  onClick={() =>
                    activeSession ? navigate('/session') : start(launchLessonSession, 'Nothing to practise yet.')
                  }
                >
                  {activeSession ? 'Continue session' : 'Continue learning'}
                  <ArrowRight className="h-4 w-4" />
                </Button>
                <Button
                  variant="secondary"
                  size="lg"
                  className="border-on-acid! bg-transparent! text-on-acid! hover:bg-on-acid! hover:text-acid!"
                  onClick={() => start(launchReviewSession, 'No cards due — try a lesson.')}
                >
                  <CalendarClock className="h-4 w-4" /> Review {due > 0 ? `(${due})` : ''}
                </Button>
              </div>
            </div>

            <div className="shrink-0 sm:text-right" role="group" aria-label="Daily goal">
              <p className="label-mono">Daily goal</p>
              <p className="font-display mt-1 text-[64px] tabular-nums">
                {today.exercises}
                <span className="text-[28px] opacity-50">/{goal}</span>
              </p>
              <div
                className="mt-2 h-2.5 w-full border border-on-acid sm:w-40 sm:ml-auto"
                role="progressbar"
                aria-valuemin={0}
                aria-valuemax={goal}
                aria-valuenow={Math.min(today.exercises, goal)}
                aria-label="Daily goal progress"
              >
                <div className="h-full bg-on-acid transition-[width] duration-500" style={{ width: `${Math.min(100, (today.exercises / goal) * 100)}%` }} />
              </div>
              <p className="mt-3 inline-flex items-center gap-1 font-mono text-[12px] font-bold uppercase">
                <Flame className="h-3.5 w-3.5" /> {streak} day streak
              </p>
              <p className="font-mono text-[11px] opacity-70">
                {today.minutes > 0 ? `${formatDuration(today.minutes * 60_000)} today` : 'No time logged yet'}
              </p>
            </div>
          </div>
        </section>

        <div className="grid grid-cols-2 gap-3">
          <StatTile
            label="Words mastered"
            value={vocabularyStats.mastered}
            hint={`${vocabularyStats.familiar} familiar · ${vocabularyStats.total} in the library`}
            icon={<Trophy className="h-4 w-4" />}
          />
          <StatTile
            label="Being practised"
            value={vocabularyStats.learning + vocabularyStats.practicing}
            hint="Learning + practising"
            icon={<TrendingUp className="h-4 w-4" />}
          />
          <StatTile
            label="First-try accuracy"
            value={stats.exercises ? `${Math.round(stats.firstTryAccuracy * 100)}%` : '—'}
            hint={`${stats.exercises} exercises answered`}
            icon={<Target className="h-4 w-4" />}
          />
          <StatTile
            label="Time learning"
            value={formatDuration(stats.timeMs)}
            hint={`${state.sessionsCompleted} sessions completed`}
            icon={<CalendarClock className="h-4 w-4" />}
          />
        </div>
      </div>

      {state.events.length === 0 ? (
        <Card className="p-5 sm:p-6">
          <div className="grid gap-5 md:grid-cols-3">
            {[
              {
                title: 'See it first',
                body: 'Visual Vocabulary shows an illustration before the word, so you build meaning instead of memorising translations.',
                glyph: '🖼️',
              },
              {
                title: 'Then produce it',
                body: 'Sentence Builder and the Situation Simulator make you write Dutch. Answers are validated with alternatives, not one string.',
                glyph: '✍️',
              },
              {
                title: 'Keep what you learn',
                body: 'Every answer feeds an SM-2 schedule. Mistakes come back tomorrow; solid answers move further away.',
                glyph: '🔁',
              },
            ].map((item, index) => (
              <div key={item.title} className="border-t-2 border-ink pt-4">
                <div className="label-mono flex items-center justify-between text-faint">
                  <span>Step {String(index + 1).padStart(3, '0')}</span>
                  <span aria-hidden className="text-lg">{item.glyph}</span>
                </div>
                <h3 className="font-display mt-3 text-[22px] uppercase text-ink">{item.title}</h3>
                <p className="mt-1 text-[13px] leading-relaxed text-muted">{item.body}</p>
              </div>
            ))}
          </div>
          <div className="mt-4 flex flex-wrap items-center gap-2">
            <Button onClick={() => start(launchLessonSession, 'No exercises available.')}>
              Start your first lesson <ArrowRight className="h-4 w-4" />
            </Button>
            <ButtonLink to="/vocabulary" variant="secondary">
              Browse the vocabulary
            </ButtonLink>
            <ButtonLink to="/settings" variant="ghost">
              Set your level and goal
            </ButtonLink>
          </div>
        </Card>
      ) : null}

      <div className="grid gap-6 lg:grid-cols-[1.35fr_1fr]">
        <section>
          <SectionTitle
            action={
              <Link to="/learn" className="inline-flex items-center gap-1 text-[11px] font-medium text-brand hover:underline">
                All games <ChevronRight className="h-3 w-3" />
              </Link>
            }
          >
            Recommended next
          </SectionTitle>
          <div className="space-y-3">
            {recommendations.map((item) => {
              const Icon = item.icon;
              return (
                <Card key={item.title} className="p-4">
                  <div className="flex items-start gap-3">
                    <span
                      className={cn(
                        'grid h-9 w-9 shrink-0 place-items-center rounded-xl',
                        item.tone === 'brand' && 'bg-brand-soft text-brand',
                        item.tone === 'teal' && 'bg-teal-soft text-teal',
                        item.tone === 'blue' && 'bg-blue-soft text-blue',
                        item.tone === 'violet' && 'bg-violet-soft text-violet',
                      )}
                    >
                      <Icon className="h-4 w-4" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <h3 className="text-sm font-semibold text-ink">{item.title}</h3>
                      <p className="mt-0.5 text-[12.5px] leading-relaxed text-muted">{item.body}</p>
                    </div>
                    <Button size="sm" variant="secondary" onClick={item.onClick}>
                      {item.cta}
                    </Button>
                  </div>
                </Card>
              );
            })}
          </div>

          {mistakes.length > 0 ? (
            <div className="mt-6">
              <SectionTitle>Most frequent slips</SectionTitle>
              <Card className="divide-y divide-line">
                {mistakes.map((mistake) => (
                  <div key={`${mistake.expected}-${mistake.answer}`} className="flex items-center justify-between gap-3 px-4 py-2.5">
                    <div className="min-w-0">
                      <p className="truncate text-[13px] text-ink">{mistake.expected}</p>
                      <p className="truncate text-[11px] text-faint">you wrote: {mistake.answer}</p>
                    </div>
                    <Badge tone="warn">×{mistake.count}</Badge>
                  </div>
                ))}
              </Card>
            </div>
          ) : null}
        </section>

        <section className="space-y-6">
          <div>
            <SectionTitle
              action={
                <Link to="/grammar" className="inline-flex items-center gap-1 text-[11px] font-medium text-brand hover:underline">
                  Grammar <ChevronRight className="h-3 w-3" />
                </Link>
              }
            >
              Weakest grammar
            </SectionTitle>
            {weakestTopics.length === 0 ? (
              <EmptyState
                icon={<BookOpen className="h-5 w-5" />}
                title="Not enough data yet"
                description="Answer at least three grammar-linked exercises to see which topics need work."
                action={
                  <ButtonLink to="/grammar" size="sm" variant="secondary">
                    Read a topic
                  </ButtonLink>
                }
              />
            ) : (
              <Card className="divide-y divide-line">
                {weakestTopics.map((topic) => (
                  <button
                    key={topic.key}
                    type="button"
                    onClick={() =>
                      start(() => launchTopicSession(topic.key), 'No exercises for this topic.')
                    }
                    className="flex w-full items-center gap-3 px-4 py-3 text-left transition-colors hover:bg-surface-2"
                  >
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-[13px] font-medium text-ink">{topic.label}</p>
                      <div className="mt-1 flex items-center gap-2">
                        <ProgressBar
                          value={topic.firstTryAccuracy * 100}
                          className="h-1.5 max-w-[120px]"
                          tone={topic.firstTryAccuracy < 0.5 ? 'brand' : 'teal'}
                          label="Topic accuracy"
                        />
                        <span className="text-[10px] text-faint">
                          {Math.round(topic.firstTryAccuracy * 100)}% · {topic.attempts}
                        </span>
                      </div>
                    </div>
                    <ChevronRight className="h-4 w-4 text-faint" />
                  </button>
                ))}
              </Card>
            )}
          </div>

          <div>
            <SectionTitle>Recent activity</SectionTitle>
            {recent.length === 0 ? (
              <EmptyState
                icon={<Sparkles className="h-5 w-5" />}
                title="Nothing logged yet"
                description="Every exercise you answer appears here with its real score."
              />
            ) : (
              <Card className="divide-y divide-line">
                {recent.map((event) => {
                  const word = event.vocabIds[0] ? vocabularyById.get(event.vocabIds[0]) : undefined;
                  return (
                    <div key={event.id} className="flex items-center gap-3 px-3.5 py-2.5">
                      {word ? (
                        <WordIllustration
                          glyph={word.illustration.glyph}
                          palette={word.illustration.palette}
                          size="xs"
                        />
                      ) : (
                        <span className="grid h-9 w-9 place-items-center rounded-lg bg-surface-3 text-faint">
                          <Layers className="h-4 w-4" />
                        </span>
                      )}
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-[12.5px] font-medium text-ink">
                          {word?.dutch ?? kindLabels[event.kind as keyof typeof kindLabels] ?? event.kind}
                        </p>
                        <p className="text-[10.5px] text-faint">
                          {kindLabels[event.kind as keyof typeof kindLabels] ?? event.kind} ·{' '}
                          {new Date(event.at).toLocaleTimeString('en-GB', {
                            hour: '2-digit',
                            minute: '2-digit',
                          })}
                        </p>
                      </div>
                      <span
                        className={cn(
                          'text-[11px] font-semibold tabular-nums',
                          event.points > 0 ? 'text-ok' : 'text-faint',
                        )}
                      >
                        {event.points > 0 ? `+${event.points}` : '0'}
                      </span>
                    </div>
                  );
                })}
              </Card>
            )}
          </div>

          <div>
            <SectionTitle
              action={
                <Link to="/learn" className="text-[11px] font-medium text-brand hover:underline">
                  Learn
                </Link>
              }
            >
              Jump into a game
            </SectionTitle>
            <div className="grid grid-cols-2 gap-2">
              {exerciseSets.slice(0, 4).map((game) => {
                const Icon = gameIcon(game.icon);
                return (
                  <Link
                    key={game.id}
                    to={`/play/${game.id}`}
                    className="group rounded-xl border border-line bg-surface p-3 transition-all hover:-translate-y-px hover:border-line-strong hover:shadow-soft"
                  >
                    <Icon className="h-4 w-4 text-brand" aria-hidden />
                    <p className="mt-1 text-[12.5px] font-medium text-ink">{game.title}</p>
                    <p className="text-[10.5px] text-faint">{game.tags[0]}</p>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
