import { useMemo, useState } from 'react';
import { Link, Navigate, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, BookOpen, CheckCircle2, Info, Target } from 'lucide-react';
import { exerciseSets } from '../content/games';
import { grammarById } from '../content';
import { useAppState, updateSettings } from '../lib/store';
import { accuracyByKind } from '../lib/stats';
import { assistanceLevels, assistanceMeta } from '../lib/progress';
import { availableCount, poolFor } from '../engine/exercises';
import { launchGameSession } from '../lib/sessions';
import {
  Badge,
  Button,
  ButtonLink,
  Card,
  ProgressBar,
  SectionTitle,
} from '../components/ui/primitives';
import { Segmented } from '../components/ui/Segmented';
import { gameIcon } from '../components/games/GameIcon';
import { WordIllustration } from '../components/vocab/WordIllustration';

export function GamePage() {
  const { gameId } = useParams<{ gameId: string }>();
  const game = exerciseSets.find((entry) => entry.id === gameId);
  if (!game) return <Navigate to="/learn" replace />;
  return <GameDetail game={game} />;
}

function GameDetail({ game }: { game: (typeof exerciseSets)[number] }) {
  const state = useAppState();
  const navigate = useNavigate();
  const [error, setError] = useState<string | null>(null);
  const Icon = gameIcon(game.icon);
  const stats = useMemo(
    () => accuracyByKind(state.events).find((row) => row.key === game.kind),
    [state.events, game.kind],
  );
  const available = useMemo(
    () => availableCount(game.kind, state.profile.level),
    [game.kind, state.profile.level],
  );
  const preview = useMemo(
    () => poolFor(game.kind).find((exercise) => exercise.illustration)?.illustration,
    [game.kind],
  );

  const topics = useMemo(() => {
    const ids = new Set(poolFor(game.kind).map((exercise) => exercise.topicId).filter(Boolean));
    return [...ids].map((id) => grammarById.get(id as string)).filter(Boolean).slice(0, 4);
  }, [game.kind]);

  const start = () => {
    const session = launchGameSession(game.id);
    if (!session) {
      setError('No exercises match your current level. Lower the level in Settings and try again.');
      return;
    }
    navigate('/session');
  };

  return (
    <div className="mx-auto max-w-4xl space-y-5">
      <Link
        to="/learn"
        className="inline-flex items-center gap-1 text-[12px] font-medium text-muted transition-colors hover:text-ink"
      >
        <ArrowLeft className="h-3.5 w-3.5" /> All games
      </Link>

      <Card className="overflow-hidden">
        <div className="flex flex-col gap-5 p-5 sm:flex-row sm:items-start sm:p-6">
          <div className="flex items-center gap-3 sm:flex-col sm:items-start">
            <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-brand-soft text-brand">
              <Icon className="h-6 w-6" />
            </span>
            <div className="sm:hidden">
              <Badge tone="neutral">{game.levels.join(' · ')}</Badge>
            </div>
          </div>

          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-xl font-semibold tracking-tight text-ink sm:text-2xl">{game.title}</h1>
              <span className="hidden sm:inline-block">
                <Badge tone="neutral">{game.levels.join(' · ')}</Badge>
              </span>
            </div>
            <p className="text-[12px] text-faint">{game.dutchTitle}</p>
            <p className="mt-2 text-[13.5px] leading-relaxed text-muted">{game.description}</p>
            <p className="mt-2 inline-flex items-start gap-1.5 text-[12.5px] text-ink-soft">
              <Target className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand" /> {game.trains}
            </p>

            <div className="mt-4 flex flex-wrap items-center gap-2">
              <Button size="lg" onClick={start}>
                Start session <ArrowRight className="h-4 w-4" />
              </Button>
              <span className="text-[11px] text-faint">
                {Math.min(state.settings.sessionLength, available)} of {available} exercises at level{' '}
                {state.profile.level}
              </span>
            </div>
            {error ? (
              <p className="mt-2 rounded-lg border border-warn/40 bg-warn-soft px-3 py-2 text-[12.5px] text-warn">
                {error}
              </p>
            ) : null}
          </div>
        </div>

        <div className="grid grid-cols-3 divide-x divide-line border-t border-line">
          <div className="px-4 py-3">
            <div className="text-lg font-semibold tabular-nums text-ink">{stats?.attempts ?? 0}</div>
            <div className="text-[10.5px] uppercase tracking-wider text-faint">attempts</div>
          </div>
          <div className="px-4 py-3">
            <div className="text-lg font-semibold tabular-nums text-ink">
              {stats ? `${Math.round(stats.firstTryAccuracy * 100)}%` : '—'}
            </div>
            <div className="text-[10.5px] uppercase tracking-wider text-faint">first try</div>
          </div>
          <div className="px-4 py-3">
            <div className="text-lg font-semibold tabular-nums text-ink">
              {stats ? `${Math.round(stats.finalAccuracy * 100)}%` : '—'}
            </div>
            <div className="text-[10.5px] uppercase tracking-wider text-faint">final</div>
          </div>
        </div>
      </Card>

      <div className="grid items-start gap-5 md:grid-cols-2">
        <Card className="p-5">
          <SectionTitle>How it works</SectionTitle>
          <ol className="space-y-3">
            {game.instructions.map((instruction, index) => (
              <li key={index} className="flex gap-2.5">
                <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-surface-3 text-[10px] font-semibold text-muted">
                  {index + 1}
                </span>
                <p className="text-[13px] leading-relaxed text-ink-soft">{instruction}</p>
              </li>
            ))}
          </ol>

          {topics.length ? (
            <div className="mt-4 border-t border-line pt-3">
              <p className="text-[10px] font-semibold uppercase tracking-wider text-faint">
                Grammar covered
              </p>
              <div className="mt-1.5 flex flex-wrap gap-1.5">
                {topics.map((topic) =>
                  topic ? (
                    <Link key={topic.id} to={`/grammar/${topic.id}`}>
                      <Badge tone="blue">
                        <BookOpen className="h-3 w-3" /> {topic.title}
                      </Badge>
                    </Link>
                  ) : null,
                )}
              </div>
            </div>
          ) : null}
        </Card>

        <div className="space-y-5">
          <Card className="p-5">
            <div className="flex items-start justify-between gap-2">
              <div>
                <h2 className="text-sm font-semibold text-ink">Session settings</h2>
                <p className="text-[11px] text-faint">Saved on this device and reused everywhere.</p>
              </div>
              <Badge tone="brand">L{state.settings.assistance}</Badge>
            </div>

            <div className="mt-3">
              <p className="mb-1.5 text-[10px] font-semibold uppercase tracking-wider text-faint">
                Assistance
              </p>
              <Segmented
                label="Default assistance level"
                size="sm"
                value={state.settings.assistance}
                onChange={(value) => updateSettings({ assistance: value })}
                options={assistanceLevels.map((level) => ({
                  value: level.id,
                  label: `${level.id}`,
                  hint: `${level.name}: ${level.description} Max ${level.ceiling} points.`,
                }))}
                className="w-full"
              />
              <p className="mt-1.5 text-[11px] text-muted">
                {assistanceMeta(state.settings.assistance).name} — these hints cap a correct answer at{' '}
                {assistanceMeta(state.settings.assistance).ceiling} points. Answer without using them
                and you keep 100.
              </p>
            </div>

            <div className="mt-3">
              <p className="mb-1.5 text-[10px] font-semibold uppercase tracking-wider text-faint">
                Questions per session
              </p>
              <Segmented
                label="Session length"
                size="sm"
                value={state.settings.sessionLength}
                onChange={(value) => updateSettings({ sessionLength: value })}
                options={[5, 10, 15, 20].map((value) => ({ value, label: `${value}` }))}
                className="w-full"
              />
            </div>
          </Card>

          <Card className="p-5">
            <SectionTitle>Scoring</SectionTitle>
            <div className="space-y-1.5 text-[12.5px]">
              {[
                ['Correct, no help', '100 pts'],
                ['Correct with a contextual hint', '80 pts'],
                ['Correct with translation / guided help', '60 pts'],
                ['Correct after revealing or retrying', '0 pts'],
              ].map(([label, points]) => (
                <div key={label} className="flex items-center justify-between gap-2">
                  <span className="text-muted">{label}</span>
                  <span className="font-semibold text-ink tabular-nums">{points}</span>
                </div>
              ))}
            </div>
            <p className="mt-2 flex items-start gap-1.5 text-[11px] text-faint">
              <Info className="mt-0.5 h-3 w-3 shrink-0" /> Points never feed the schedule. The spaced
              repetition system uses first-attempt quality.
            </p>
          </Card>

          <Card className="p-5">
            <SectionTitle>Preview</SectionTitle>
            <div className="flex items-center gap-3">
              <WordIllustration
                glyph={preview?.glyph ?? '🖼️'}
                palette={preview?.palette ?? game.levels.length + 1}
                size="sm"
              />
              <div>
                <p className="text-[13px] font-medium text-ink">{game.title}</p>
                <p className="text-[11px] text-muted">
                  {game.levels.join(' / ')} · {available} exercises generated from the content library
                </p>
              </div>
            </div>
            <Link to="/vocabulary" className="mt-3 inline-flex items-center gap-1 text-[12px] text-brand hover:underline">
              <CheckCircle2 className="h-3.5 w-3.5" /> Browse the vocabulary behind these exercises
            </Link>
            <div className="mt-2">
              <ProgressBar
                value={Math.min(stats?.attempts ?? 0, 50)}
                max={50}
                className="h-1"
                tone="teal"
                label="Practice volume"
              />
              <p className="mt-1 text-[10.5px] text-faint">
                {stats?.attempts ?? 0} answers logged in this game
              </p>
            </div>
          </Card>
        </div>
      </div>

      <div className="text-center">
        <ButtonLink to="/learn" variant="ghost" size="sm">
          Back to all games
        </ButtonLink>
      </div>
    </div>
  );
}
