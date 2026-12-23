import { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  Clock,
  Lightbulb,
  RotateCcw,
  Sparkles,
  Target,
  Trophy,
} from 'lucide-react';
import type { SessionState } from '../lib/progress';
import { summariseSession } from '../lib/stats';
import { clearSession, getState, restartSession, startSession, useAppState } from '../lib/store';
import { gameForKind } from '../content/games';
import { cn, formatDuration } from '../lib/utils';
import { answerDisplay } from '../lib/validation';
import { playFeedbackSound } from '../lib/audio';
import { Badge, Button, ButtonLink, Card, ProgressBar } from '../components/ui/primitives';
import { examScores, examSkillLabels } from '../engine/exam';

function ScoreRing({ value, max }: { value: number; max: number }) {
  const ratio = max > 0 ? Math.min(1, value / max) : 0;
  const radius = 46;
  const circumference = 2 * Math.PI * radius;
  return (
    <div className="relative grid h-28 w-28 place-items-center">
      <svg viewBox="0 0 110 110" className="absolute inset-0 -rotate-90">
        <circle cx="55" cy="55" r={radius} fill="none" stroke="var(--surface-3)" strokeWidth="9" />
        <circle
          cx="55"
          cy="55"
          r={radius}
          fill="none"
          stroke="var(--brand)"
          strokeWidth="9"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={circumference * (1 - ratio)}
          className="transition-[stroke-dashoffset] duration-700"
        />
      </svg>
      <div className="text-center">
        <div className="text-2xl font-semibold tabular-nums text-ink">{value}</div>
        <div className="text-[10px] uppercase tracking-wider text-faint">points</div>
      </div>
    </div>
  );
}

export function SessionResults({ session }: { session: SessionState }) {
  const state = useAppState();
  const navigate = useNavigate();
  const summary = summariseSession(session, state.events);
  const game = gameForKind(session.kind);
  // In an exam the questions you did not reach count too.
  const counted = session.exam ? summary.total : summary.answered;
  const firstTryRate = counted ? summary.firstTry / counted : 0;
  const accuracy = counted ? summary.correct / counted : 0;
  useEffect(() => {
    if (state.settings.soundEffects) playFeedbackSound('complete');
  }, []);

  const scores = examScores(session);

  const mistakes = session.items
    .map((item, index) => ({ item, exercise: session.exercises[index] }))
    .filter(({ item }) => item.state.status !== 'correct');

  const practiceMistakes = () => {
    const exercises = mistakes
      .map(({ exercise }) => exercise)
      .filter((exercise): exercise is NonNullable<typeof exercise> => Boolean(exercise));
    if (!exercises.length) return;
    startSession({
      title: 'Mistake drill',
      kind: 'mistakes',
      exercises,
      assistance: getState().settings.assistance,
    });
    navigate('/session');
  };

  const finish = () => {
    clearSession();
    navigate('/learn');
  };

  return (
    <div className="min-h-full bg-bg">
      <div className="mx-auto max-w-3xl px-4 py-8 pb-24">
        <div className="mb-5 flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-brand">
          <Trophy className="h-4 w-4" /> Session complete
        </div>

        <Card className="overflow-hidden">
          <div className="grid gap-5 p-5 sm:grid-cols-[auto_1fr] sm:items-center sm:p-6">
            <ScoreRing value={summary.points} max={counted * 100 || 100} />
            <div className="min-w-0">
              <h1 className="text-xl font-semibold tracking-tight text-ink">{session.title}</h1>
              <p className="mt-1 text-sm text-muted">
                {summary.correct} of {counted} correct
                {counted > summary.answered ? ` · ${counted - summary.answered} not reached` : ''}
                {summary.revealed > 0 ? ` · ${summary.revealed} revealed` : ''}
                {summary.hints > 0 ? ` · ${summary.hints} with help` : ''}
              </p>
              <div className="mt-4 grid grid-cols-3 gap-2 text-center">
                <div className="rounded-xl border border-line bg-surface-2 px-2 py-2">
                  <div className="text-base font-semibold tabular-nums text-ink">
                    {Math.round(firstTryRate * 100)}%
                  </div>
                  <div className="text-[10px] uppercase tracking-wider text-faint">first try</div>
                </div>
                <div className="rounded-xl border border-line bg-surface-2 px-2 py-2">
                  <div className="text-base font-semibold tabular-nums text-ink">
                    {Math.round(accuracy * 100)}%
                  </div>
                  <div className="text-[10px] uppercase tracking-wider text-faint">final</div>
                </div>
                <div className="rounded-xl border border-line bg-surface-2 px-2 py-2">
                  <div className="text-base font-semibold tabular-nums text-ink">
                    {formatDuration(summary.timeMs)}
                  </div>
                  <div className="text-[10px] uppercase tracking-wider text-faint">time</div>
                </div>
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                <Button onClick={() => restartSession()} variant="secondary">
                  <RotateCcw className="h-4 w-4" /> Run it again
                </Button>
                <ButtonLink to="/learn" variant="ghost">
                  Choose another game <ArrowRight className="h-4 w-4" />
                </ButtonLink>
              </div>
            </div>
          </div>

          <div className="border-t border-line bg-surface-2/60 px-5 py-3 sm:px-6">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] text-muted">
              <span className="inline-flex items-center gap-1">
                <Target className="h-3 w-3" /> {summary.answered} exercises
              </span>
              <span className="inline-flex items-center gap-1">
                <Clock className="h-3 w-3" /> {game?.title ?? (session.exam ? 'Mock exam' : session.kind)}
              </span>
              <span className="inline-flex items-center gap-1">
                <Lightbulb className="h-3 w-3" /> {summary.hints} hints used
              </span>
            </div>
          </div>
        </Card>

        {scores.length ? (
          <Card className="mt-4 p-5">
            <h2 className="mb-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-faint">Score per skill</h2>
            <ul className="space-y-3" data-testid="exam-scores">
              {scores.map((score) => (
                <li key={score.skill}>
                  <div className="mb-1 flex justify-between text-[13px] text-ink">
                    <span>{examSkillLabels[score.skill]}</span>
                    <span className="tabular-nums">
                      {score.correct} / {score.total} · {Math.round((score.correct / score.total) * 100)}%
                    </span>
                  </div>
                  <ProgressBar
                    value={score.correct}
                    max={score.total}
                    tone={score.correct / score.total >= 0.6 ? 'ok' : 'brand'}
                    label={`${examSkillLabels[score.skill]} score`}
                  />
                </li>
              ))}
            </ul>
            <p className="mt-3 text-[11px] text-faint">
              Questions you did not reach count as wrong. This is practice material, not an official exam or a level test.
            </p>
          </Card>
        ) : null}

        <div className="mt-4 flex flex-wrap items-center gap-2">
          {mistakes.length > 0 ? (
            <Button onClick={practiceMistakes} variant="soft">
              <Sparkles className="h-4 w-4" /> Drill my {mistakes.length} mistake
              {mistakes.length === 1 ? '' : 's'}
            </Button>
          ) : (
            <Badge tone="ok">Clean sheet — everything correct</Badge>
          )}
          <Button variant="ghost" onClick={finish}>
            Back to Learn
          </Button>
          <Button variant="ghost" onClick={() => { clearSession(); navigate('/review'); }}>
            Daily review
          </Button>
        </div>

        {summary.answered > 0 ? (
          <div className="mt-6">
            <h2 className="mb-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-faint">
              Answer review
            </h2>
            <Card className="divide-y divide-line overflow-hidden">
              {summary.answers.map((answer, index) => (
                <div key={`${answer.exerciseId}-${index}`} className="flex gap-3 px-4 py-3">
                  <span
                    className={cn(
                      'mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-none text-[10px] font-bold text-white',
                      answer.correct ? 'bg-ok' : 'bg-danger',
                    )}
                    aria-hidden
                  >
                    {answer.correct ? '✓' : '×'}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="flex items-center gap-1.5 text-[13px] font-medium text-ink">
                      {answer.glyph ? (
                        <span aria-hidden className="text-base leading-none">
                          {answer.glyph}
                        </span>
                      ) : null}
                      <span className="truncate">{answer.question || answer.prompt}</span>
                    </p>
                    <p className="mt-0.5 text-[12px] text-muted">
                      {answer.audioText && !answer.audioText.includes('\n') ? (
                        <>
                          <span className="text-faint">Heard:</span> {answer.audioText} ·{' '}
                        </>
                      ) : null}
                      <span className="text-faint">Expected:</span>{' '}
                      {answer.expected || (session.exercises[index] ? answerDisplay(session.exercises[index].answer) : '')}
                      {!answer.correct && answer.given ? (
                        <>
                          {' '}
                          · <span className="text-faint">you:</span> {answer.given}
                        </>
                      ) : null}
                    </p>
                  </div>
                  <div className="shrink-0 text-right">
                    <div className="text-[11px] font-semibold tabular-nums text-muted">
                      {answer.points > 0 ? `+${answer.points}` : '0'}
                    </div>
                    <div className="text-[10px] text-faint">L{answer.assistance}</div>
                  </div>
                </div>
              ))}
            </Card>
          </div>
        ) : null}

        <div className="mt-6">
          <div className="mb-2 flex items-center justify-between text-[11px] text-faint">
            <span>Daily goal</span>
            <Link to="/settings" className="hover:text-ink">
              Adjust
            </Link>
          </div>
          <ProgressBar
            value={Math.min(
              state.settings.dailyGoal,
              state.events.filter(
                (event) =>
                  new Date(event.at).toDateString() === new Date().toDateString(),
              ).length,
            )}
            max={state.settings.dailyGoal}
            tone="ok"
            label="Daily goal progress"
          />
        </div>
      </div>
    </div>
  );
}
