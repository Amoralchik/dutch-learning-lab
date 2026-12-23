import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, GraduationCap, Target, Timer } from 'lucide-react';
import { exerciseSets } from '../content/games';
import { allVocabulary } from '../content';
import { useAppState } from '../lib/store';
import { accuracyByKind, totals } from '../lib/stats';
import { assistanceMeta } from '../lib/progress';
import { launchLessonSession } from '../lib/sessions';
import {
  Badge,
  Button,
  ButtonLink,
  Card,
  PageHeader,
  ProgressBar,
  SectionTitle,
  StatTile,
} from '../components/ui/primitives';
import { gameIcon } from '../components/games/GameIcon';

export function LearnPage() {
  const state = useAppState();
  const navigate = useNavigate();
  const [error, setError] = useState<string | null>(null);
  const stats = totals(state.events);
  const byKind = accuracyByKind(state.events);
  const level = state.profile.level;

  const startMixed = () => {
    const session = launchLessonSession();
    if (!session) {
      setError('There are no exercises for this level yet.');
      return;
    }
    navigate('/session');
  };

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Practice"
        title="Learn"
        description={`${exerciseSets.length} ways to work with the same vocabulary. Everything is generated from the content library, so a new word instantly appears in every game.`}
        actions={
          <Badge tone="neutral" className="px-2.5 py-1">
            Level {level}
          </Badge>
        }
      />

      {error ? (
        <div className="rounded-xl border border-warn/40 bg-warn-soft px-4 py-2.5 text-[13px] text-warn">
          {error}
        </div>
      ) : null}

      <Card className="overflow-hidden">
        <div className="grid gap-5 p-5 sm:grid-cols-[1fr_auto] sm:items-center sm:p-6">
          <div>
            <div className="flex items-center gap-2">
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-brand-soft text-brand">
                <GraduationCap className="h-4 w-4" />
              </span>
              <div>
                <h2 className="text-base font-semibold text-ink">Mixed lesson</h2>
                <p className="text-[11px] text-faint">
                  {state.settings.sessionLength} exercises · level {level} · assistance{' '}
                  {assistanceMeta(state.settings.assistance).short}
                </p>
              </div>
            </div>
            <p className="mt-2 max-w-xl text-[13px] leading-relaxed text-muted">
              Vocabulary, listening, articles, verbs, sentence building and translation in one set.
              This is what “Continue learning” on the dashboard starts.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Button size="lg" onClick={startMixed}>
              Start lesson <ArrowRight className="h-4 w-4" />
            </Button>
            <ButtonLink to="/review" size="lg" variant="secondary">
              Review due words
            </ButtonLink>
          </div>
        </div>
        <div className="grid grid-cols-2 divide-x divide-line border-t border-line sm:grid-cols-4">
          {[
            { label: 'Exercises answered', value: stats.exercises },
            {
              label: 'First-try accuracy',
              value: stats.exercises ? `${Math.round(stats.firstTryAccuracy * 100)}%` : '—',
            },
            { label: 'Sessions', value: state.sessionsCompleted },
            { label: 'Assistance default', value: `L${state.settings.assistance}` },
          ].map((item) => (
            <div key={item.label} className="px-4 py-3">
              <div className="text-lg font-semibold tabular-nums text-ink">{item.value}</div>
              <div className="text-[10.5px] uppercase tracking-wider text-faint">{item.label}</div>
            </div>
          ))}
        </div>
      </Card>

      <div className="grid gap-4 sm:grid-cols-3">
        <StatTile
          label="Daily goal"
          value={`${state.settings.dailyGoal}`}
          hint="Exercises per day"
          icon={<Target className="h-4 w-4" />}
        />
        <StatTile
          label="Session length"
          value={state.settings.sessionLength}
          hint="Questions per session"
          icon={<Timer className="h-4 w-4" />}
        />
        <StatTile
          label="Vocabulary library"
          value={allVocabulary.length}
          hint="Words, verbs and expressions"
          icon={<GraduationCap className="h-4 w-4" />}
        />
      </div>

      <section>
        <SectionTitle>More ways to practise</SectionTitle>
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {[
            { to: '/reading', title: 'Reading', body: 'Short texts and dialogues. Tap a word to see what it means.', cta: 'Read' },
            { to: '/speaking', title: 'Speaking', body: 'Listen, record yourself and compare the two.', cta: 'Speak' },
            { to: '/exam', title: 'Mock exam', body: 'Mixed skills against the clock, with a score for each skill.', cta: 'Take an exam' },
            { to: '/my-words', title: 'My words', body: 'Add words from class and practise them in every game.', cta: 'Add words' },
          ].map((item) => (
            <Card key={item.to} className="flex flex-col p-4">
              <h3 className="text-sm font-semibold text-ink">{item.title}</h3>
              <p className="mb-3 mt-1 text-[12.5px] leading-relaxed text-muted">{item.body}</p>
              <ButtonLink to={item.to} size="sm" variant="secondary" className="mt-auto self-start">
                {item.cta}
              </ButtonLink>
            </Card>
          ))}
        </div>
      </section>

      <section>
        <SectionTitle action={<Link to="/settings" className="text-[11px] text-brand hover:underline">Change defaults</Link>}>
          All games
        </SectionTitle>
        <div className="grid gap-3 md:grid-cols-2">
          {exerciseSets.map((game) => {
            const Icon = gameIcon(game.icon);
            const row = byKind.find((entry) => entry.key === game.kind);
            return (
              <Card key={game.id} className="group flex flex-col p-4 transition-shadow hover:shadow-lift">
                <div className="flex items-start gap-3">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-surface-3 text-brand transition-colors group-hover:bg-brand-soft">
                    <Icon className="h-[18px] w-[18px]" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h3 className="text-sm font-semibold text-ink">{game.title}</h3>
                        <p className="text-[11px] text-faint">{game.dutchTitle}</p>
                      </div>
                      <Badge tone="neutral">{game.levels.join(' · ')}</Badge>
                    </div>
                    <p className="mt-1.5 text-[12.5px] leading-relaxed text-muted">{game.description}</p>
                  </div>
                </div>

                <div className="mt-3 flex flex-wrap gap-1">
                  {game.tags.map((tag) => (
                    <Badge key={tag} tone="brand" className="bg-surface-3 text-muted border-line">
                      {tag}
                    </Badge>
                  ))}
                </div>

                <div className="mt-4 flex items-end justify-between gap-3">
                  <div className="min-w-0 flex-1">
                    {row ? (
                      <>
                        <div className="flex items-center justify-between text-[10.5px] text-faint">
                          <span>{row.attempts} attempts</span>
                          <span>{Math.round(row.firstTryAccuracy * 100)}% first try</span>
                        </div>
                        <ProgressBar
                          value={row.firstTryAccuracy * 100}
                          className="mt-1 h-1.5"
                          tone={row.firstTryAccuracy >= 0.7 ? 'ok' : 'brand'}
                          label={`${game.title} accuracy`}
                        />
                      </>
                    ) : (
                      <p className="text-[11px] text-faint">Not played yet</p>
                    )}
                  </div>
                  <ButtonLink to={`/play/${game.id}`} size="sm" variant="secondary" className="shrink-0">
                    Open
                  </ButtonLink>
                </div>
              </Card>
            );
          })}
        </div>
      </section>
    </div>
  );
}
