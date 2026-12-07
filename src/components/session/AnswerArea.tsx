import { useEffect, useRef } from 'react';
import { Check, CornerDownLeft, Delete, RotateCcw } from 'lucide-react';
import type { Exercise } from '../../content/types';
import type { AssistanceLevel } from '../../content/types';
import type { SessionItemState } from '../../lib/progress';
import { updateAnswer, submitAnswer } from '../../lib/store';
import { cn } from '../../lib/utils';
import { Button } from '../ui/primitives';

export function AnswerArea({
  exercise,
  item,
  assistance,
}: {
  exercise: Exercise;
  item: SessionItemState;
  assistance: AssistanceLevel;
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  const areaRef = useRef<HTMLTextAreaElement>(null);
  const locked = item.submitted;

  useEffect(() => {
    if (exercise.answer.mode === 'text' || exercise.answer.mode === 'free') {
      const target = exercise.answer.mode === 'text' ? inputRef.current : areaRef.current;
      target?.focus();
    }
  }, [exercise.id, exercise.answer.mode]);

  if (exercise.answer.mode === 'choice') {
    const spec = exercise.answer;
    const selected = item.choice;
    return (
      <div className="grid gap-2 sm:grid-cols-2" role="radiogroup" aria-label="Answer options">
        {spec.options.map((option, index) => {
          const isSelected = selected === index;
          const isCorrect = index === spec.correct;
          const showResult = item.status !== 'unanswered';
          const stateClass = !showResult
            ? isSelected
              ? 'border-brand bg-brand-soft text-ink'
              : 'border-line bg-surface hover:border-line-strong hover:bg-surface-2'
            : isCorrect
              ? 'border-ok/50 bg-ok-soft text-ink'
              : isSelected
                ? 'border-danger/50 bg-danger-soft text-ink'
                : 'border-line bg-surface text-muted';
          return (
            <button
              key={`${option}-${index}`}
              type="button"
              role="radio"
              aria-checked={isSelected}
              disabled={locked}
              onClick={() => updateAnswer({ choice: index })}
              data-testid="choice-option"
              className={cn(
                'relative flex w-full items-center gap-3 rounded-xl border px-3.5 py-3 text-left text-sm transition-all duration-150',
                isSelected && 'shadow-soft',
                stateClass,
              )}
            >
              <span
                className={cn(
                  'grid h-6 w-6 shrink-0 place-items-center rounded-md border text-[11px] font-semibold tabular-nums',
                  isSelected
                    ? 'border-brand/40 bg-surface text-brand'
                    : 'border-line bg-surface-2 text-faint',
                  showResult && isCorrect && 'border-ok/40 bg-surface text-ok',
                  showResult && isSelected && !isCorrect && 'border-danger/40 bg-surface text-danger',
                )}
                aria-hidden
              >
                {showResult && isCorrect ? <Check className="h-3.5 w-3.5" /> : index + 1}
              </span>
              <span className="min-w-0 flex-1">{option}</span>
            </button>
          );
        })}
      </div>
    );
  }

  if (exercise.answer.mode === 'tokens') {
    const bank = exercise.answer.tokens;
    const selected = item.tokens;
    const usage = new Map<number, number>();
    for (const token of selected) {
      const index = bank.findIndex(
        (candidate, bankIndex) => candidate === token && (usage.get(bankIndex) ?? 0) === 0,
      );
      if (index >= 0) usage.set(index, 1);
    }

    return (
      <div className="space-y-3">
        <div
          className={cn(
            'flex min-h-[76px] flex-wrap content-start gap-2 rounded-xl border border-dashed p-3',
            selected.length ? 'border-line-strong bg-surface-2' : 'border-line bg-surface-2/60',
          )}
          aria-label="Your sentence"
        >
          {selected.length === 0 ? (
            <span className="px-1 py-1 text-[13px] text-faint">
              Tap the words below to build the sentence…
            </span>
          ) : (
            selected.map((token, index) => (
              <button
                key={`${token}-${index}`}
                type="button"
                disabled={locked}
                onClick={() =>
                  updateAnswer({ tokens: selected.filter((_, position) => position !== index) })
                }
                className="rounded-lg border border-brand/30 bg-brand-soft px-2.5 py-1.5 text-sm font-medium text-brand transition-colors hover:border-brand/60"
                data-testid="token-selected"
                aria-label={`Remove ${token}`}
              >
                {token}
              </button>
            ))
          )}
        </div>

        <div className="flex flex-wrap gap-2">
          {bank.map((token, index) => {
            const used = usage.get(index) === 1;
            return (
              <button
                key={`${token}-${index}`}
                type="button"
                disabled={locked || used}
                onClick={() => updateAnswer({ tokens: [...selected, token] })}
                data-testid="token-bank"
                className={cn(
                  'rounded-lg border px-2.5 py-1.5 text-sm font-medium transition-all',
                  used
                    ? 'border-line bg-surface-2 text-faint/60'
                    : 'border-line bg-surface text-ink shadow-soft hover:-translate-y-px hover:border-line-strong',
                )}
              >
                {token}
              </button>
            );
          })}
        </div>

        <div className="flex items-center justify-between">
          <div className="flex gap-2">
            <Button
              variant="ghost"
              size="sm"
              disabled={locked || selected.length === 0}
              onClick={() => updateAnswer({ tokens: [] })}
            >
              <RotateCcw className="h-3.5 w-3.5" /> Clear
            </Button>
            <Button
              variant="ghost"
              size="sm"
              disabled={locked || selected.length === 0}
              onClick={() => updateAnswer({ tokens: selected.slice(0, -1) })}
            >
              <Delete className="h-3.5 w-3.5" /> Undo
            </Button>
          </div>
          <span className="text-[11px] text-faint">
            {selected.length} / {bank.length} words
          </span>
        </div>
      </div>
    );
  }

  if (exercise.answer.mode === 'free') {
    return (
      <div>
        <textarea
          ref={areaRef}
          value={item.input}
          onChange={(event) => updateAnswer({ input: event.target.value })}
          onKeyDown={(event) => {
            if (event.key === 'Enter' && (event.metaKey || event.ctrlKey)) {
              event.preventDefault();
              submitAnswer();
            }
          }}
          disabled={locked}
          rows={3}
          lang="nl"
          spellCheck={false}
          autoComplete="off"
          placeholder="Schrijf je antwoord in het Nederlands…"
          aria-label="Your Dutch answer"
          data-testid="answer-text"
          className={cn(
            'w-full resize-none rounded-xl border border-line bg-surface px-3.5 py-3 text-[15px] text-ink outline-none transition-colors placeholder:text-faint focus:border-brand/50 focus:ring-2 focus:ring-brand/15',
            locked && 'bg-surface-2 text-muted',
          )}
        />
        <p className="mt-1.5 text-[11px] text-faint">
          Write a full Dutch answer. Ctrl/⌘ + Enter submits.
        </p>
      </div>
    );
  }

  const spec = exercise.answer;
  const firstLetter = spec.display.replace(/^(de|het|een) /, '').charAt(0);
  return (
    <div>
      <div className="relative">
        <input
          ref={inputRef}
          value={item.input}
          onChange={(event) => updateAnswer({ input: event.target.value })}
          onKeyDown={(event) => {
            if (event.key === 'Enter') {
              event.preventDefault();
              submitAnswer();
            }
          }}
          disabled={locked}
          lang="nl"
          spellCheck={false}
          autoComplete="off"
          autoCapitalize="none"
          placeholder={
            assistance >= 2 ? `${firstLetter}…` : 'Typ je antwoord in het Nederlands'
          }
          aria-label="Your answer in Dutch"
          data-testid="answer-input"
          className={cn(
            'w-full rounded-xl border border-line bg-surface px-3.5 py-3 pr-12 text-[15px] text-ink outline-none transition-colors placeholder:text-faint focus:border-brand/50 focus:ring-2 focus:ring-brand/15',
            locked && 'bg-surface-2 text-muted',
          )}
        />
        <CornerDownLeft
          aria-hidden
          className="absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-faint"
        />
      </div>
      {assistance >= 2 ? (
        <p className="mt-1.5 text-[11px] text-faint">
          Guided learning: the answer starts with “{firstLetter}”.
        </p>
      ) : null}
    </div>
  );
}
