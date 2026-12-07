import { CheckCircle2, Info, XCircle, AlertTriangle, ArrowRight, RotateCcw, Sparkles } from 'lucide-react';
import type { Exercise } from '../../content/types';
import type { SessionItemState } from '../../lib/progress';
import { answerDisplay } from '../../lib/validation';
import { confirmReview, retryAnswer, useAppState } from '../../lib/store';
import { Button } from '../ui/primitives';
import { cn } from '../../lib/utils';

export function FeedbackPanel({
  exercise,
  item,
  isLast,
  onNext,
}: {
  exercise: Exercise;
  item: SessionItemState;
  isLast: boolean;
  onNext: () => void;
}) {
  const state = useAppState();
  const event = item.eventId ? state.events.find((entry) => entry.id === item.eventId) : undefined;
  const expected = answerDisplay(exercise.answer);
  const given =
    exercise.answer.mode === 'choice'
      ? (exercise.answer.options[item.choice ?? -1] ?? '—')
      : exercise.answer.mode === 'tokens'
        ? item.tokens.join(' ')
        : item.input;

  if (item.status === 'review') {
    return (
      <div
        role="status"
        aria-live="polite"
        className="mt-4 rounded-xl border border-warn/40 bg-warn-soft p-4 animate-rise"
      >
        <div className="flex items-start gap-2.5">
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-warn" />
          <div className="min-w-0 flex-1">
            <p className="text-sm font-semibold text-ink">This one needs a second look</p>
            <p className="mt-1 text-[13px] leading-relaxed text-ink-soft">
              Your answer is close to the reference, but not identical. Dutch often accepts more than
              one phrasing — you decide whether your sentence is valid.
            </p>
            <div className="mt-2 grid gap-1 text-[13px]">
              <p>
                <span className="text-faint">You wrote:</span>{' '}
                <span className="font-medium text-ink">{given || '—'}</span>
              </p>
              <p>
                <span className="text-faint">Reference:</span>{' '}
                <span className="font-medium text-ok">{expected}</span>
              </p>
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              <Button size="sm" variant="secondary" onClick={() => confirmReview(false)}>
                <XCircle className="h-3.5 w-3.5" /> Mark as incorrect
              </Button>
              <Button size="sm" onClick={() => confirmReview(true)} data-testid="confirm-review">
                <CheckCircle2 className="h-3.5 w-3.5" /> My answer was correct
              </Button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const correct = item.status === 'correct';
  const revealed = item.revealed;
  const points = event?.points ?? 0;
  const helpLevel = event?.assistance ?? 0;
  const helpLabel =
    helpLevel === 0
      ? 'Answered without help'
      : helpLevel === 1
        ? 'Answered with a context hint'
        : helpLevel === 2
          ? 'Answered with a translation or rule'
          : 'Answered with an example or explanation';

  return (
    <div
      role="status"
      aria-live="polite"
      className={cn(
        'mt-4 rounded-xl border p-4 animate-rise',
        correct ? 'border-ok/40 bg-ok-soft' : 'border-danger/35 bg-danger-soft',
      )}
    >
      <div className="flex items-start gap-2.5">
        {correct ? (
          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-ok" />
        ) : (
          <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-danger" />
        )}
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-sm font-semibold text-ink">
              {correct
                ? points === 100
                  ? 'Correct — from memory'
                  : 'Correct'
                : revealed
                  ? 'Answer revealed'
                  : 'Not quite'}
            </p>
            <span
              className={cn(
                'rounded-full border px-2 py-0.5 text-[11px] font-semibold tabular-nums',
                points > 0
                  ? 'border-ok/30 bg-surface text-ok'
                  : 'border-line bg-surface text-muted',
              )}
            >
              {points > 0 ? `+${points} pts` : '0 pts'}
            </span>
          </div>

          {!correct ? (
            <p className="mt-1.5 text-[13px] leading-relaxed text-ink-soft">
              Expected: <span className="font-semibold text-ink">{expected}</span>
              {item.selfAssessed ? ' (confirmed by you)' : ''}
            </p>
          ) : null}

          {item.selfAssessed ? (
            <p className="mt-1 inline-flex items-center gap-1 text-[11px] text-muted">
              <Info className="h-3 w-3" /> You reviewed this answer yourself.
            </p>
          ) : null}

          <p className="mt-1.5 inline-flex items-center gap-1 text-[11px] text-muted">
            <Sparkles className="h-3 w-3" />
            {helpLabel} · {correct ? `${item.attempts} attempt${item.attempts === 1 ? '' : 's'}` : 'retry available'}
          </p>

          {exercise.takeaway ? (
            <p className="mt-2 rounded-lg border border-line/70 bg-surface/70 px-2.5 py-2 text-[12.5px] leading-relaxed text-ink-soft">
              {exercise.takeaway}
            </p>
          ) : null}

          <div className="mt-3 flex flex-wrap gap-2">
            {!correct && !revealed ? (
              <Button size="sm" variant="secondary" onClick={() => retryAnswer()} data-testid="retry-answer">
                <RotateCcw className="h-3.5 w-3.5" /> Try again
              </Button>
            ) : null}
            <Button size="sm" onClick={onNext} data-testid="next-exercise">
              {isLast ? 'See results' : 'Next exercise'} <ArrowRight className="h-3.5 w-3.5" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
