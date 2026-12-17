import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import {
  BarChart3,
  CalendarClock,
  Clock,
  Flame,
  Hourglass,
  Lightbulb,
  Target,
  TrendingUp,
  Trophy,
} from 'lucide-react';
import { allVocabulary, grammarTopics, vocabularyById } from '../content';
import { useAppState } from '../lib/store';
import { CurriculumStatsSection } from '../components/curriculum/CurriculumStatsSection';
import {
  accuracyByKind,
  accuracyByTopic,
  currentStreak,
  dailyActivity,
  longestStreak,
  masteryDistribution,
  todayActivity,
  topMistakes,
  totals,
} from '../lib/stats';
import { masteryOf } from '../lib/progress';
import { formatDuration, percent } from '../lib/utils';
import {
  Badge,
  ButtonLink,
  Card,
  EmptyState,
  PageHeader,
  ProgressBar,
  SectionTitle,
  StatTile,
} from '../components/ui/primitives';

const chartTooltip = {
  contentStyle: {
    background: 'var(--surface)',
    border: '1px solid var(--line)',
    borderRadius: 12,
    fontSize: 12,
    color: 'var(--ink)',
    boxShadow: 'var(--shadow-soft)',
  },
  labelStyle: { color: 'var(--muted)', fontSize: 11 },
  itemStyle: { color: 'var(--ink)', fontSize: 12 },
} as const;

export function StatisticsPage() {
  const state = useAppState();
  const stats = totals(state.events);
  const activity = useMemo(() => dailyActivity(state.events, 14), [state.events]);
  const byKind = useMemo(() => accuracyByKind(state.events), [state.events]);
  const byTopic = useMemo(
    () =>
      accuracyByTopic(
        state.events,
        Object.fromEntries(grammarTopics.map((topic) => [topic.id, topic.title])),
      ).filter((row) => row.attempts > 0),
    [state.events],
  );
  const cards = useMemo(() => Object.values(state.srs), [state.srs]);
  const distribution = useMemo(() => masteryDistribution(cards), [cards]);
  const mistakes = useMemo(() => topMistakes(state.events, 8), [state.events]);
  const streak = currentStreak(state.events);
  const best = longestStreak(state.events);
  const today = todayActivity(state.events);

  const mastered = useMemo(
    () => cards.filter((card) => masteryOf(card) === 'mastered').length,
    [cards],
  );
  const weakCards = useMemo(
    () => cards.filter((card) => masteryOf(card) === 'learning' || masteryOf(card) === 'practicing').length,
    [cards],
  );

  const weekly = useMemo(() => {
    const lastWeek = activity.slice(7).reduce((sum, day) => sum + day.exercises, 0);
    const previousWeek = activity.slice(0, 7).reduce((sum, day) => sum + day.exercises, 0);
    const delta = previousWeek ? Math.round(((lastWeek - previousWeek) / previousWeek) * 100) : 0;
    return { lastWeek, previousWeek, delta };
  }, [activity]);

  const pieData = distribution
    .filter((row) => row.count > 0)
    .map((row) => ({ name: row.label, value: row.count, status: row.status }));

  const pieColors: Record<string, string> = {
    new: 'var(--faint)',
    learning: 'var(--blue)',
    practicing: 'var(--warn)',
    familiar: 'var(--teal)',
    mastered: 'var(--ok)',
  };

  if (state.events.length === 0) {
    return (
      <div className="space-y-6">
        <PageHeader
          eyebrow="Progress"
          title="Statistics"
          description="Everything on this page is derived from your recorded answers — there is no placeholder data."
        />
        <EmptyState
          icon={<BarChart3 className="h-5 w-5" />}
          title="No answers recorded yet"
          description="Finish one short session and this page fills with real accuracy, time, streak and mastery data. Charts appear as soon as there is something to plot."
          action={
            <ButtonLink to="/learn" variant="secondary">
              Start a lesson
            </ButtonLink>
          }
        />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Progress"
        title="Statistics"
        description="Real numbers from your answer log: first-try accuracy, final accuracy, time, streaks and per-item mastery."
        actions={
          <>
            <Badge tone="brand" className="px-2.5 py-1">
              <Flame className="h-3.5 w-3.5" /> {streak} day{streak === 1 ? '' : 's'}
            </Badge>
            <Badge tone="neutral" className="px-2.5 py-1">
              best {best}
            </Badge>
          </>
        }
      />

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <StatTile
          label="Exercises completed"
          value={stats.exercises}
          hint={`${state.sessionsCompleted} sessions · ${today.exercises} today`}
          icon={<Target className="h-4 w-4" />}
        />
        <StatTile
          label="First-try accuracy"
          value={percent(stats.firstTryAccuracy)}
          hint={`${stats.firstTryCorrect} answered without a retry`}
          icon={<TrendingUp className="h-4 w-4" />}
        />
        <StatTile
          label="Final accuracy"
          value={percent(stats.finalAccuracy)}
          hint={`${stats.solved} eventually solved`}
          icon={<Trophy className="h-4 w-4" />}
        />
        <StatTile
          label="Time learning"
          value={formatDuration(stats.timeMs)}
          hint={`${stats.hintsUsed} exercises used help`}
          icon={<Clock className="h-4 w-4" />}
        />
      </div>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <StatTile
          label="Words mastered"
          value={mastered}
          hint={`${weakCards} still being practised`}
          icon={<Trophy className="h-4 w-4" />}
        />
        <StatTile
          label="Answers revealed"
          value={stats.revealed}
          hint="0 points, counted honestly"
          icon={<Lightbulb className="h-4 w-4" />}
        />
        <StatTile
          label="Self-reviewed"
          value={stats.selfAssessed}
          hint="Answers you confirmed yourself"
          icon={<Hourglass className="h-4 w-4" />}
        />
        <StatTile
          label="Streak"
          value={`${streak}d`}
          hint={`Longest ${best} day${best === 1 ? '' : 's'}`}
          icon={<Flame className="h-4 w-4" />}
        />
      </div>

      <Card className="p-5">
        <SectionTitle
          action={
            <span className="text-[11px] text-faint">
              last 7 days: {weekly.lastWeek} · previous: {weekly.previousWeek}
              {weekly.delta !== 0 ? ` (${weekly.delta > 0 ? '+' : ''}${weekly.delta}%)` : ''}
            </span>
          }
        >
          Daily activity · 14 days
        </SectionTitle>
        <div className="h-[220px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={activity} margin={{ top: 4, right: 8, bottom: 0, left: -18 }}>
              <CartesianGrid stroke="var(--line)" strokeDasharray="3 3" vertical={false} />
              <XAxis
                dataKey="weekday"
                tick={{ fill: 'var(--faint)', fontSize: 10 }}
                axisLine={{ stroke: 'var(--line)' }}
                tickLine={false}
                interval={0}
              />
              <YAxis
                tick={{ fill: 'var(--faint)', fontSize: 10 }}
                axisLine={false}
                tickLine={false}
                allowDecimals={false}
              />
              <Tooltip {...chartTooltip} cursor={{ fill: 'var(--surface-2)' }} />
              <Bar dataKey="exercises" name="Exercises" fill="var(--brand)" radius={[5, 5, 0, 0]} maxBarSize={26} />
              <Bar dataKey="correct" name="First-try correct" fill="var(--teal)" radius={[5, 5, 0, 0]} maxBarSize={26} />
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div className="mt-2 flex items-center gap-3 text-[10.5px] text-faint">
          <span className="inline-flex items-center gap-1">
            <span className="h-2 w-2 rounded-sm bg-brand" /> answered
          </span>
          <span className="inline-flex items-center gap-1">
            <span className="h-2 w-2 rounded-sm bg-teal" /> correct first try
          </span>
          <span className="ml-auto inline-flex items-center gap-1">
            <CalendarClock className="h-3 w-3" /> {activity.reduce((sum, day) => sum + day.minutes, 0)} min in two weeks
          </span>
        </div>
      </Card>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card className="p-5">
          <SectionTitle
            action={<span className="text-[11px] text-faint">first try / final</span>}
          >
            Accuracy by game
          </SectionTitle>
          {byKind.length === 0 ? (
            <p className="text-[12.5px] text-muted">No answers recorded in any game yet.</p>
          ) : (
            <ul className="space-y-3">
              {byKind.map((row) => (
                <li key={row.key}>
                  <div className="flex items-center justify-between gap-2 text-[12px]">
                    <span className="truncate text-ink">{row.label}</span>
                    <span className="shrink-0 tabular-nums text-faint">
                      {Math.round(row.firstTryAccuracy * 100)}% · {Math.round(row.finalAccuracy * 100)}%
                      <span className="ml-1.5 text-[10.5px]">({row.attempts})</span>
                    </span>
                  </div>
                  <ProgressBar
                    value={row.firstTryAccuracy * 100}
                    className="mt-1 h-2"
                    tone={row.firstTryAccuracy >= 0.7 ? 'ok' : 'brand'}
                    label={`${row.label} accuracy`}
                  />
                </li>
              ))}
            </ul>
          )}
          <p className="mt-3 text-[10.5px] leading-relaxed text-faint">
            First-try accuracy ignores retries. Final accuracy counts an exercise as solved if you got
            there eventually.
          </p>
        </Card>

        <Card className="p-5">
          <SectionTitle>Vocabulary mastery</SectionTitle>
          <div className="flex flex-col items-center gap-3 sm:flex-row">
            <div className="relative h-[190px] w-full sm:w-1/2">
              <div className="pointer-events-none absolute inset-0 z-10 grid place-items-center">
                <div className="text-center">
                  <div className="text-lg font-semibold tabular-nums text-ink">{cards.length}</div>
                  <div className="text-[9px] uppercase tracking-wider text-faint">cards</div>
                </div>
              </div>
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={pieData}
                    dataKey="value"
                    nameKey="name"
                    innerRadius={48}
                    outerRadius={76}
                    paddingAngle={2}
                    stroke="var(--surface)"
                  >
                    {pieData.map((entry) => (
                      <Cell key={entry.status} fill={pieColors[entry.status]} />
                    ))}
                  </Pie>
                  <Tooltip {...chartTooltip} />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="w-full sm:w-1/2">
              <ul className="space-y-1.5">
                {distribution.map((row) => (
                  <li key={row.status} className="flex items-center gap-2 text-[11.5px]">
                    <span
                      className="h-2 w-2 rounded-none"
                      style={{ background: pieColors[row.status] }}
                      aria-hidden
                    />
                    <span className="flex-1 text-muted">{row.label}</span>
                    <span className="font-medium tabular-nums text-ink">{row.count}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-2 text-[10.5px] leading-relaxed text-faint">
                {cards.length} cards introduced · {mastered} mastered ·{' '}
                {Math.max(0, allVocabulary.length - cards.length)} words still unseen
              </p>
            </div>
          </div>
        </Card>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card className="p-5">
          <SectionTitle
            action={
              <Link to="/grammar" className="text-[11px] text-brand hover:underline">
                All topics
              </Link>
            }
          >
            Accuracy by grammar topic
          </SectionTitle>
          {byTopic.length === 0 ? (
            <p className="text-[12.5px] text-muted">
              No grammar-linked answers yet. Sentence Builder, Verb Challenge and the translation drills
              all feed this table.
            </p>
          ) : (
            <ul className="space-y-2.5">
              {byTopic.map((row) => (
                <li key={row.key}>
                  <div className="flex items-center justify-between gap-2 text-[12px]">
                    <Link to={`/grammar/${row.key}`} className="truncate text-ink hover:text-brand">
                      {row.label}
                    </Link>
                    <span className="shrink-0 text-[10.5px] tabular-nums text-faint">
                      {Math.round(row.firstTryAccuracy * 100)}% · {row.attempts}
                    </span>
                  </div>
                  <ProgressBar
                    value={row.firstTryAccuracy * 100}
                    className="mt-1 h-1.5"
                    tone={row.firstTryAccuracy >= 0.7 ? 'ok' : 'brand'}
                    label={`${row.label} accuracy`}
                  />
                </li>
              ))}
            </ul>
          )}
        </Card>

        <Card className="p-5">
          <SectionTitle>Most frequent incorrect answers</SectionTitle>
          {mistakes.length === 0 ? (
            <p className="text-[12.5px] text-muted">
              No mistakes recorded yet — or every mistake has been fixed on retry.
            </p>
          ) : (
            <div className="overflow-hidden rounded-xl border border-line">
              <table className="w-full text-left text-[11.5px]">
                <thead className="bg-surface-2 text-[10px] uppercase tracking-wider text-faint">
                  <tr>
                    <th className="px-3 py-2 font-medium">Expected</th>
                    <th className="px-3 py-2 font-medium">You wrote</th>
                    <th className="px-3 py-2 text-right font-medium">×</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line">
                  {mistakes.map((mistake) => {
                    const word = [...vocabularyById.values()].find(
                      (entry) => entry.dutch === mistake.expected || entry.lemma === mistake.expected,
                    );
                    return (
                      <tr key={`${mistake.expected}-${mistake.answer}`}>
                        <td className="px-3 py-1.5">
                          {word ? (
                            <Link to={`/vocabulary/${word.id}`} className="text-ink hover:text-brand">
                              {mistake.expected}
                            </Link>
                          ) : (
                            <span className="text-ink">{mistake.expected}</span>
                          )}
                        </td>
                        <td className="px-3 py-1.5 text-muted">{mistake.answer || '—'}</td>
                        <td className="px-3 py-1.5 text-right tabular-nums text-muted">{mistake.count}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </Card>
      </div>

      <CurriculumStatsSection />
    </div>
  );
}
