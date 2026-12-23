import { useEffect, useRef, useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  Info,
  Sparkles,
  Target,
  Volume2,
} from 'lucide-react';
import {
  finishSession,
  nextExercise,
  openExplanationPanel,
  setSessionAssistance,
  submitAnswer,
  updateAnswer,
  useAppState,
} from '../lib/store';
import { assistanceLevels, assistanceMeta, type SessionState } from '../lib/progress';
import { gameForKind } from '../content/games';
import { grammarTitle } from '../content';
import { cn } from '../lib/utils';
import { Badge, Button, IconButton } from '../components/ui/primitives';
import { Segmented } from '../components/ui/Segmented';
import { WordIllustration, IllustrationSequence } from '../components/vocab/WordIllustration';
import { AnswerArea } from '../components/session/AnswerArea';
import { HintPanel, contextShownInQuestion } from '../components/session/HintPanel';
import { FeedbackPanel } from '../components/session/FeedbackPanel';
import { ExplanationModal } from '../components/session/ExplanationModal';
import { FamilyTree } from '../components/session/FamilyTree';
import { AudioButton, VoiceNotice } from '../components/ui/AudioButton';
import { SessionResults } from './SessionResults';
import { playFeedbackSound, stopSpeaking } from '../lib/audio';
import { arrangementComplete } from '../lib/validation';
import { moduleById, ruleById } from '../content/curriculum';
import { formatLabels, difficultyLabels } from '../engine/curriculum';
import { PictureComparison, PrepositionScene } from '../components/curriculum/Visuals';
import { CurriculumRuleModal } from '../components/curriculum/CurriculumRuleModal';
import { ReviewFlag } from '../components/curriculum/SourceTag';
import { ExamClock } from '../components/session/ExamClock';
import { ReadingPassage } from '../components/reading/ReadingPassage';
import { examSkillLabels } from '../engine/exam';
import { readingById } from '../content/reading';
import { kindLabels } from '../lib/stats';

export function SessionPage() {
  const state = useAppState();
  const session = state.session;

  if (!session) return <Navigate to="/learn" replace />;
  if (session.finishedAt) return <SessionResults session={session} />;
  return <SessionRunner session={session} />;
}

function useSessionPoints(session: SessionState): number {
  const state = useAppState();
  const ids = new Set(
    session.items
      .map((item) => item.state.eventId)
      .filter((id): id is string => Boolean(id)),
  );
  return state.events
    .filter((event) => ids.has(event.id))
    .reduce((sum, event) => sum + event.points, 0);
}

function SessionRunner({ session }: { session: SessionState }) {
  const navigate = useNavigate();
  const state = useAppState();
  const [explanationOpen, setExplanationOpen] = useState(false);
  const lastStatus = useRef<string>('unanswered');

  const entry = session.items[session.index];
  const item = entry?.state;
  const exercise = session.exercises[session.index];
  const game = gameForKind(session.kind);
  const points = useSessionPoints(session);
  const isLast = session.index === session.items.length - 1;
  const exam = session.exam;

  // An exam gives no feedback: move straight on, unless a close answer needs the learner's verdict.
  useEffect(() => {
    if (exam && item?.submitted && item.status !== 'review') nextExercise();
  }, [exam, item]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    stopSpeaking();
    lastStatus.current = 'unanswered';
  }, [session.index]);

  useEffect(() => {
    if (!state.settings.soundEffects || exam) {
      lastStatus.current = item?.status ?? 'unanswered';
      return;
    }
    if (!item) return;
    if (item.status !== lastStatus.current) {
      if (item.status === 'correct') playFeedbackSound('correct');
      if (item.status === 'incorrect') playFeedbackSound('incorrect');
      lastStatus.current = item.status;
    }
  }, [item, state.settings.soundEffects, exam]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.metaKey || event.ctrlKey || event.altKey) return;
      const target = event.target as HTMLElement | null;
      if (target && ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName)) return;
      if (!exercise || !item) return;
      if (item.submitted) {
        // Enter moves on once the answer is settled (not while a review is pending).
        if (event.key === 'Enter' && item.status !== 'review') {
          event.preventDefault();
          nextExercise();
        }
        return;
      }
      const mode = exercise.answer.mode;
      if (mode === 'choice') {
        if (/^[1-9]$/.test(event.key)) {
          const index = Number(event.key) - 1;
          if (index < exercise.answer.options.length) updateAnswer({ choice: index });
        }
        if (event.key === 'Enter' && item.choice !== null) {
          event.preventDefault();
          submitAnswer();
        }
      }
      if (mode === 'tokens' && event.key === 'Enter' && item.tokens.length > 0) {
        event.preventDefault();
        submitAnswer();
      }
      if ((mode === 'match' || mode === 'sort') && event.key === 'Enter' && arrangementComplete(exercise.answer, item.tokens)) {
        event.preventDefault();
        submitAnswer();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [exercise, item]);

  if (!item || !exercise) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-16 text-center">
        <p className="text-sm text-muted">This session has no exercises left.</p>
        <Button className="mt-4" onClick={() => navigate('/learn')}>
          Back to Learn
        </Button>
      </div>
    );
  }

  const mode = exercise.answer.mode;
  const canSubmit =
    !item.submitted &&
    !item.revealed &&
    ((mode === 'choice' && item.choice !== null) ||
      (mode === 'tokens' && item.tokens.length > 0) ||
      ((mode === 'match' || mode === 'sort') && arrangementComplete(exercise.answer, item.tokens)) ||
      ((mode === 'text' || mode === 'free') && item.input.trim().length > 0));

  const currentLevel = session.assistance;
  const meta = exercise.curriculum;
  const curriculumRule = meta ? ruleById.get(meta.ruleId) : undefined;
  const curriculumModule = meta ? moduleById.get(meta.moduleId) : undefined;
  // Curriculum rules can always be opened, before or after answering; before answering it counts as guided help.
  const explanationUnlocked = currentLevel >= 2 || item.submitted || Boolean(curriculumRule);
  const passage = exercise.passageId ? readingById.get(exercise.passageId) : undefined;
  const correctSoFar = session.items.filter((entry) => entry.state.status === 'correct').length;

  return (
    <div className="min-h-full bg-bg">
      <header className="sticky top-0 z-20 border-b-2 border-ink bg-bg/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-4xl items-center gap-3 px-4 py-2.5">
          <Link
            to="/learn"
            className="inline-flex items-center gap-1 border-2 border-ink px-2 py-1 font-mono text-[11px] font-bold uppercase text-ink transition-colors hover:bg-ink hover:text-bg"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Exit
          </Link>

          <div className="min-w-0 flex-1">
            <div className="label-mono flex items-center justify-between gap-2">
              <span className="truncate text-ink">{session.title}</span>
              <span className="shrink-0 tabular-nums text-faint">
                {String(session.index + 1).padStart(2, '0')} / {String(session.items.length).padStart(2, '0')}
              </span>
            </div>
            <div
              className="mt-1.5 flex h-2.5 gap-0.5"
              role="progressbar"
              aria-label="Session progress"
              aria-valuemin={0}
              aria-valuemax={session.items.length}
              aria-valuenow={session.index + (item.submitted ? 1 : 0)}
            >
              {session.items.map((entry, position) => (
                <span
                  key={entry.exerciseId + position}
                  className={cn(
                    'flex-1 border border-ink/25',
                    exam && entry.state.submitted
                      ? 'border-ink bg-ink/60'
                      : entry.state.status === 'correct'
                      ? 'border-ink bg-acid'
                      : entry.state.status === 'incorrect'
                        ? 'border-danger bg-danger'
                        : position === session.index
                          ? 'border-ink bg-ink/30'
                          : 'bg-surface-3',
                  )}
                />
              ))}
            </div>
          </div>

          {exam ? (
            <ExamClock endsAt={exam.endsAt} onExpire={finishSession} />
          ) : (
          <div className="flex items-center gap-2">
            <span className="hidden border-2 border-ink bg-acid px-2.5 py-1 font-mono text-[11px] font-bold text-on-acid tabular-nums sm:inline-flex">
              {points} pts
            </span>
            <span className="inline-flex items-center gap-1 border-2 border-ink bg-surface px-2.5 py-1 font-mono text-[11px] font-bold text-ink">
              <Check className="h-3 w-3 text-ok" />
              {correctSoFar}
            </span>
          </div>
          )}
        </div>

        {exam ? null : (
        <div className="mx-auto flex max-w-4xl flex-wrap items-center gap-2 px-4 pb-2.5">
          <span className="label-mono text-faint">Assistance</span>
          <Segmented
            label="Assistance level"
            size="sm"
            value={session.assistance}
            onChange={(value) => setSessionAssistance(value)}
            options={assistanceLevels.map((level) => ({
              value: level.id,
              label: `${level.id} · ${level.short}`,
              hint: `${level.description} Max ${level.ceiling} points.`,
            }))}
          />
          <span className="font-mono text-[11px] text-faint">No help = 100 pts</span>
        </div>
        )}
      </header>

      <main className="mx-auto w-full max-w-3xl px-4 py-5 pb-24 sm:py-7">
        <div className="rounded-2xl border border-line bg-surface p-4 shadow-soft sm:p-6 animate-rise">
          <div className="flex items-start justify-between gap-3">
            <div className="flex flex-wrap items-center gap-1.5">
              {exam ? (
                <Badge tone="brand">{examSkillLabels[exam.skills[session.index] ?? 'grammar']}</Badge>
              ) : meta && curriculumModule ? (
                <>
                  <Link to={`/curriculum/${meta.moduleId}`}>
                    <Badge tone="brand">{curriculumModule.title}</Badge>
                  </Link>
                  <Badge tone="neutral">{formatLabels[meta.format]}</Badge>
                  <Badge tone="neutral">{difficultyLabels[meta.difficulty]}</Badge>
                </>
              ) : (
                <Badge tone="brand">{gameForKind(exercise.kind)?.title ?? game?.title ?? kindLabels[exercise.kind]}</Badge>
              )}
              {exam ? null : curriculumRule ? (
                <Link to={`/curriculum/${curriculumRule.moduleId}#${curriculumRule.id}`}>
                  <Badge tone="blue">
                    <BookOpen className="h-3 w-3" /> {curriculumRule.title}
                  </Badge>
                </Link>
              ) : exercise.topicId ? (
                <Link to={`/grammar/${exercise.topicId}`}>
                  <Badge tone="blue">
                    <BookOpen className="h-3 w-3" /> {grammarTitle(exercise.topicId)}
                  </Badge>
                </Link>
              ) : null}
              {exercise.questionLanguage !== 'none' ? (
                <Badge tone="neutral">
                  {exercise.questionLanguage === 'nl' ? 'Nederlands' : 'English'}
                </Badge>
              ) : null}
            </div>

            <div className={cn('flex items-center gap-1', exam && 'hidden')}>
              <IconButton
                label={
                  !explanationUnlocked
                    ? 'Switch to guided learning to open explanations before answering'
                    : item.submitted
                      ? curriculumRule
                        ? `Rule: ${curriculumRule.title}`
                        : 'Why this answer?'
                      : curriculumRule
                        ? `Open the rule “${curriculumRule.title}” (caps this answer at 60 pts)`
                        : 'Open the explanation (caps this answer at 60 pts)'
                }
                disabled={!explanationUnlocked}
                onClick={() => {
                  if (!item.submitted) openExplanationPanel();
                  setExplanationOpen(true);
                }}
                className={cn(!explanationUnlocked && 'cursor-not-allowed opacity-45')}
              >
                <Info className="h-4 w-4" />
              </IconButton>
            </div>
          </div>

          <h1 className="font-display mt-4 text-[26px] uppercase text-ink sm:text-[30px]">
            {exercise.prompt}
          </h1>

          {exercise.kind === 'listening' && exercise.audio ? (
            <div className="mt-4 rounded-2xl border border-line bg-surface-2 p-5 text-center">
              <div className="mx-auto mb-3 grid h-14 w-14 place-items-center rounded-2xl bg-brand-soft text-brand">
                <Volume2 className="h-6 w-6" />
              </div>
              <AudioButton
                text={exercise.audio.text}
                label="Play Dutch audio"
                variant="soft"
                size="md"
                autoPlay={state.settings.autoPlayAudio}
                className="mx-auto"
              />
              <p className="mt-2 text-[11px] text-faint">
                Replay as often as you need — playing the audio does not cost points.
              </p>
              <VoiceNotice className="mt-3 text-left" />
            </div>
          ) : null}

          {passage ? (
            <div className="mt-4 border border-line bg-surface-2 p-4">
              <ReadingPassage key={passage.id} text={passage} help={!exam} />
            </div>
          ) : null}

          {exercise.scene ? (
            <div className="mt-4">
              <PrepositionScene scene={exercise.scene} />
            </div>
          ) : null}

          {exercise.comparison?.length ? (
            <div className="mt-4">
              <PictureComparison panels={exercise.comparison} />
            </div>
          ) : null}

          {exercise.kind === 'family' || meta?.format === 'family-tree' ? (
            <div className="mt-4">
              <FamilyTree
                question={exercise.question}
                answer={exercise.answer.mode === 'text' ? exercise.answer.display : undefined}
                revealed={item.submitted}
              />
            </div>
          ) : null}

          {exercise.sequence?.length ? (
            <div className="mt-4">
              <IllustrationSequence items={exercise.sequence} />
            </div>
          ) : exercise.illustration && exercise.kind !== 'family' && meta?.format !== 'family-tree' ? (
            <div
              className={cn(
                'mx-auto mt-4',
                exercise.kind === 'article' ? 'max-w-[190px]' : 'max-w-md',
              )}
            >
              <WordIllustration
                glyph={exercise.illustration.glyph}
                palette={exercise.illustration.palette}
                size="hero"
                caption={exercise.prompt}
              />
            </div>
          ) : null}

          {exercise.question ? (
            <p
              lang={exercise.questionLanguage === 'nl' ? 'nl' : undefined}
              className={cn(
                'mt-4 whitespace-pre-line text-pretty text-[21px] leading-snug text-ink',
                exercise.kind === 'sentence' || exercise.kind === 'translation'
                  ? 'font-medium'
                  : '',
              )}
            >
              {exercise.question}
            </p>
          ) : null}

          {meta ? (
            <p className="mt-2 flex flex-wrap items-center gap-1.5 font-mono text-[10.5px] text-faint">
              <span className={meta.origin === 'workbook' ? 'text-teal' : undefined}>
                {meta.origin === 'workbook' ? `Workbook · ${meta.sourceRef ?? ''}` : 'Generated exercise'}
              </span>
              {meta.needsReview ? <ReviewFlag note={meta.needsReview} /> : null}
            </p>
          ) : null}

          {!exam && contextShownInQuestion(exercise) && exercise.hints.context !== exercise.question ? (
            <p className="mt-1.5 text-[13px] leading-relaxed text-muted">{exercise.hints.context}</p>
          ) : null}

          <div className="mt-4">
            <AnswerArea exercise={exercise} item={item} />
          </div>

          {!item.submitted ? (
            <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
              <p className="text-[11px] text-faint">
                {mode === 'choice'
                  ? 'Press 1–4 to choose · Enter to check'
                  : mode === 'match' || mode === 'sort'
                    ? 'Place every card, then check'
                    : mode === 'tokens'
                    ? 'Build the sentence, then check'
                    : exam
                      ? 'Enter to continue · feedback comes at the end'
                      : 'Enter to check · a wrong first try earns 0 pts, but you can retry'}
              </p>
              <Button size="lg" onClick={() => submitAnswer()} disabled={!canSubmit} data-testid="submit-answer">
                {exam ? 'Next' : 'Check answer'} <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          ) : null}

          {exam ? null : <HintPanel key={exercise.id} exercise={exercise} item={item} level={currentLevel} />}

          {item.submitted && (!exam || item.status === 'review') ? (
            <FeedbackPanel
              exercise={exercise}
              item={item}
              isLast={isLast}
              onNext={() => nextExercise()}
            />
          ) : null}

          {item.attempts > 0 && !item.submitted ? (
            <p className="mt-2 inline-flex items-center gap-1 text-[11px] text-warn">
              <Target className="h-3 w-3" /> Retry — this exercise no longer earns points, but it will
              update your practice schedule.
            </p>
          ) : null}
        </div>

        <div className="mt-3 flex items-center justify-between px-1 text-[11px] text-faint">
          <span className="inline-flex items-center gap-1">
            <Sparkles className="h-3 w-3" /> {session.items.length - session.index - 1} left
          </span>
          <span>{exam ? 'Unanswered questions count as wrong.' : `${assistanceMeta(currentLevel).description.split('.')[0]}.`}</span>
        </div>
      </main>

      {curriculumRule ? (
        <CurriculumRuleModal
          exercise={exercise}
          rule={curriculumRule}
          submitted={item.submitted}
          open={explanationOpen}
          onClose={() => setExplanationOpen(false)}
        />
      ) : (
        <ExplanationModal
          exercise={exercise}
          open={explanationOpen}
          onClose={() => setExplanationOpen(false)}
        />
      )}
    </div>
  );
}
