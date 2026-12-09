import { useState } from 'react';
import { Eye, Lightbulb, Lock, Sparkles } from 'lucide-react';
import type { Exercise } from '../../content/types';
import type { AssistanceLevel } from '../../content/types';
import type { SessionItemState } from '../../lib/progress';
import { assistanceMeta, ASSISTANCE_CEILING } from '../../lib/progress';
import { openHint, revealAnswer } from '../../lib/store';
import { cn } from '../../lib/utils';
import { Button } from '../ui/primitives';

/** Exercise kinds whose context hint is printed openly under the question. */
export function contextShownInQuestion(exercise: Exercise): boolean {
  return (
    Boolean(exercise.hints.context) &&
    exercise.kind !== 'visual' &&
    exercise.kind !== 'listening' &&
    exercise.kind !== 'situation'
  );
}

export function firstLetterOf(display: string): string {
  return display.replace(/^(de|het|een) /i, '').charAt(0);
}

type HintKey ='hintContext' | 'hintTranslation' | 'hintGrammar' | 'hintExample';

interface HintEntry {
  id: string;
  key: HintKey;
  label: string;
  minLevel: 1 | 2 | 3;
  body: string;
}

export function HintPanel({
  exercise,
  item,
  level,
}: {
  exercise: Exercise;
  item: SessionItemState;
  level: AssistanceLevel;
}) {
  const [open, setOpen] = useState<Record<string, boolean>>({});

  // Once the answer is checked, the hints have done their job; the explanation
  // stays available from the information icon.
  if (item.submitted) return null;

  const meta = assistanceMeta(level);

  const entries: HintEntry[] = [];
  // When the context line is already printed under the question it is free
  // information, so it must not also be sold as a point-capping hint.
  if (exercise.hints.context && !contextShownInQuestion(exercise)) {
    entries.push({ id: 'context', key: 'hintContext', label: 'Context', minLevel: 1, body: exercise.hints.context });
  }
  if (exercise.hints.translation) {
    entries.push({
      id: 'translation',
      key: 'hintTranslation',
      label: 'English',
      minLevel: 2,
      body: exercise.hints.translation,
    });
  }
  if (exercise.hints.grammar) {
    entries.push({ id: 'grammar', key: 'hintGrammar', label: 'Rule', minLevel: 2, body: exercise.hints.grammar });
  }
  if (exercise.answer.mode === 'text') {
    const letter = firstLetterOf(exercise.answer.display);
    if (letter) {
      entries.push({
        id: 'first-letter',
        key: 'hintGrammar',
        label: 'First letter',
        minLevel: 2,
        body: `The answer starts with “${letter}”.`,
      });
    }
  }
  if (exercise.hints.example) {
    entries.push({ id: 'example', key: 'hintExample', label: 'Example', minLevel: 3, body: exercise.hints.example });
  }
  if (exercise.hints.vocabulary?.length) {
    entries.push({
      id: 'vocabulary',
      key: 'hintExample',
      label: 'Vocabulary',
      minLevel: 3,
      body: exercise.hints.vocabulary.join('\n'),
    });
  }

  const visible = entries.filter((entry) => level >= entry.minLevel);

  return (
    <div className="mt-4 rounded-xl border border-line bg-surface-2/70 p-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-faint">
          {level === 0 ? <Lock className="h-3.5 w-3.5" /> : <Lightbulb className="h-3.5 w-3.5" />}
          {meta.name}
          <span className="font-normal normal-case tracking-normal text-faint">
            {level === 0 ? '· no hints' : `· hints cap at ${ASSISTANCE_CEILING[level]} pts`}
          </span>
        </span>
        {!item.submitted && !item.revealed ? (
          <Button
            variant="ghost"
            size="sm"
            onClick={() => revealAnswer()}
            className="text-faint! hover:text-danger!"
          >
            <Eye className="h-3.5 w-3.5" /> Reveal answer (0 pts)
          </Button>
        ) : null}
      </div>

      {level === 0 ? (
        <p className="mt-2 text-[13px] leading-relaxed text-muted">
          Exam mode: hints and translations are off. Answer from memory, then check the explanation.
          Switch the assistance level above if you want help — answering without help always scores 100.
        </p>
      ) : (
        <>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {visible.map((entry) => {
              const isOpen = open[entry.id] ?? false;
              return (
                <button
                  key={entry.id}
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => {
                    openHint(entry.key);
                    setOpen((current) => ({ ...current, [entry.id]: !isOpen }));
                  }}
                  className={cn(
                    'inline-flex items-center gap-1 rounded-none border px-2.5 py-1 text-[11px] font-medium transition-colors',
                    isOpen
                      ? 'border-brand/40 bg-brand-soft text-brand'
                      : 'border-line bg-surface text-muted hover:border-line-strong hover:text-ink',
                  )}
                >
                  <Sparkles className="h-3 w-3" />
                  {entry.label}
                </button>
              );
            })}
          </div>
          {visible.length === 0 ? (
            <p className="text-[12px] text-muted">
              No extra hints at this level — raise the assistance level for more help.
            </p>
          ) : null}
          <p className="mt-2 text-[10.5px] leading-relaxed text-faint">
            Opening a hint caps this answer at {ASSISTANCE_CEILING[level]} points. Answer without help
            and you keep all 100.
          </p>
          {visible.map((entry) =>
            open[entry.id] ? (
              <div
                key={`${entry.id}-body`}
                className="mt-2 whitespace-pre-line rounded-lg border border-line bg-surface px-3 py-2 text-[13px] leading-relaxed text-ink-soft animate-fade"
              >
                {entry.body}
              </div>
            ) : null,
          )}
        </>
      )}
    </div>
  );
}
