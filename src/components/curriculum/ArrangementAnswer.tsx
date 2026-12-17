import { useState, type DragEvent } from 'react';
import { Check, RotateCcw, X } from 'lucide-react';
import type { AnswerSpec } from '../../content/types';
import type { SessionItemState } from '../../lib/progress';
import { updateAnswer } from '../../lib/store';
import { arrangementResults } from '../../lib/validation';
import { cn } from '../../lib/utils';
import { Button } from '../ui/primitives';

type MatchSpec = Extract<AnswerSpec, { mode: 'match' }>;
type SortSpec = Extract<AnswerSpec, { mode: 'sort' }>;

const pairColours = [
  'border-blue bg-blue-soft text-blue',
  'border-teal bg-teal-soft text-teal',
  'border-violet bg-violet-soft text-violet',
  'border-warn bg-warn-soft text-warn',
  'border-brand bg-brand-soft text-brand',
  'border-danger bg-danger-soft text-danger',
];

function slotsFor(length: number, tokens: string[]): string[] {
  return Array.from({ length }, (_, index) => tokens[index] ?? '');
}

/* ------------------------------------------------------------- matching */

/**
 * Matching pairs: tap a left card, then its partner on the right — or drag a
 * right card onto a left card. Tapping a paired left card unpairs it.
 */
export function MatchAnswer({ spec, item }: { spec: MatchSpec; item: SessionItemState }) {
  const [active, setActive] = useState<number | null>(null);
  const slots = slotsFor(spec.left.length, item.tokens);
  const locked = item.submitted;
  const results = item.status !== 'unanswered' ? arrangementResults(spec, slots) : null;

  const pair = (left: number, right: number) => {
    const next = slots.map((value) => (value === String(right) ? '' : value));
    next[left] = String(right);
    updateAnswer({ tokens: next });
    setActive(null);
  };

  const pairIndexOfRight = (right: number) => slots.indexOf(String(right));

  return (
    <div className="space-y-3">
      <p className="text-[12px] text-muted" id="match-help">
        Tap a word on the left, then its partner on the right. Tap a paired word again to undo. On a computer you can also drag
        a right-hand card onto a left-hand card.
      </p>
      <div className="grid grid-cols-2 gap-2 sm:gap-3" aria-describedby="match-help">
        <ul className="space-y-2" aria-label="Left column">
          {spec.left.map((word, index) => {
            const partner = slots[index] !== '' ? Number(slots[index]) : null;
            const colour = partner !== null ? pairColours[index % pairColours.length] : undefined;
            const result = results?.[index];
            return (
              <li key={`${word}-${index}`}>
                <button
                  type="button"
                  disabled={locked}
                  data-testid="match-left"
                  aria-pressed={active === index}
                  onClick={() => {
                    if (partner !== null) {
                      const next = [...slots];
                      next[index] = '';
                      updateAnswer({ tokens: next });
                      setActive(index);
                      return;
                    }
                    setActive(active === index ? null : index);
                  }}
                  onDragOver={(event) => event.preventDefault()}
                  onDrop={(event: DragEvent) => {
                    event.preventDefault();
                    const right = Number(event.dataTransfer.getData('text/plain'));
                    if (Number.isInteger(right)) pair(index, right);
                  }}
                  className={cn(
                    'flex min-h-[48px] w-full items-center justify-between gap-2 border-2 px-3 py-2 text-left text-[14px] font-medium transition-colors',
                    colour ?? 'border-line bg-surface text-ink hover:border-line-strong',
                    active === index && 'ring-2 ring-ink ring-offset-2 ring-offset-surface',
                    result === true && 'border-ok bg-ok-soft text-ink',
                    result === false && 'border-danger bg-danger-soft text-ink',
                  )}
                >
                  <span lang="nl">{word}</span>
                  {partner !== null ? (
                    <span className="font-mono text-[11px] tabular-nums opacity-80">{index + 1}</span>
                  ) : null}
                  {result === true ? <Check className="h-4 w-4 text-ok" /> : null}
                  {result === false ? <X className="h-4 w-4 text-danger" /> : null}
                </button>
                {result === false ? (
                  <p className="mt-0.5 px-1 text-[11px] text-ok">→ {spec.right[spec.pairs[index]!]}</p>
                ) : null}
              </li>
            );
          })}
        </ul>
        <ul className="space-y-2" aria-label="Right column">
          {spec.right.map((word, index) => {
            const pairedWith = pairIndexOfRight(index);
            const colour = pairedWith >= 0 ? pairColours[pairedWith % pairColours.length] : undefined;
            return (
              <li key={`${word}-${index}`}>
                <button
                  type="button"
                  disabled={locked}
                  draggable={!locked}
                  aria-disabled={active === null}
                  data-testid="match-right"
                  onDragStart={(event) => event.dataTransfer.setData('text/plain', String(index))}
                  onClick={() => {
                    if (active !== null) pair(active, index);
                  }}
                  className={cn(
                    'flex min-h-[48px] w-full items-center justify-between gap-2 border-2 px-3 py-2 text-left text-[14px] transition-colors disabled:cursor-default',
                    colour ?? 'border-line bg-surface text-ink',
                    active !== null && pairedWith < 0 && 'border-dashed border-ink hover:bg-surface-3',
                    !locked && 'cursor-grab',
                  )}
                >
                  <span>{word}</span>
                  {pairedWith >= 0 ? (
                    <span className="font-mono text-[11px] tabular-nums opacity-80">{pairedWith + 1}</span>
                  ) : null}
                </button>
              </li>
            );
          })}
        </ul>
      </div>
      {!locked ? (
        <div className="flex items-center justify-between">
          <Button variant="ghost" size="sm" disabled={!slots.some(Boolean)} onClick={() => updateAnswer({ tokens: [] })}>
            <RotateCcw className="h-3.5 w-3.5" /> Clear
          </Button>
          <span className="font-mono text-[11px] text-faint">
            {slots.filter(Boolean).length} / {spec.left.length} pairs
          </span>
        </div>
      ) : null}
    </div>
  );
}

/* ---------------------------------------------------------- drag & drop */

/**
 * Drag each card into a bucket. Works with mouse drag, or by tapping a card
 * and then a bucket (touch screens and keyboard).
 */
export function SortAnswer({ spec, item }: { spec: SortSpec; item: SessionItemState }) {
  const [active, setActive] = useState<number | null>(null);
  const [over, setOver] = useState<number | null>(null);
  const slots = slotsFor(spec.items.length, item.tokens);
  const locked = item.submitted;
  const results = item.status !== 'unanswered' ? arrangementResults(spec, slots) : null;

  const place = (cardIndex: number, bucket: number | '') => {
    const next = [...slots];
    next[cardIndex] = bucket === '' ? '' : String(bucket);
    updateAnswer({ tokens: next });
    setActive(null);
  };

  const card = (index: number) => {
    const result = results?.[index];
    return (
      <button
        key={`${spec.items[index]}-${index}`}
        type="button"
        disabled={locked}
        draggable={!locked}
        data-testid="sort-card"
        aria-pressed={active === index}
        onDragStart={(event) => {
          event.dataTransfer.setData('text/plain', String(index));
          setActive(index);
        }}
        onDragEnd={() => setOver(null)}
        onClick={() => setActive(active === index ? null : index)}
        className={cn(
          'inline-flex min-h-[40px] items-center gap-1.5 border-2 px-3 py-1.5 text-[14px] font-medium transition-all',
          'border-ink bg-surface text-ink shadow-[2px_2px_0_0_var(--ink)]',
          !locked && 'cursor-grab hover:-translate-y-px active:cursor-grabbing',
          active === index && 'bg-acid text-on-acid',
          result === true && 'border-ok bg-ok-soft shadow-none',
          result === false && 'border-danger bg-danger-soft shadow-none',
        )}
      >
        <span lang="nl">{spec.items[index]}</span>
        {result === true ? <Check className="h-3.5 w-3.5 text-ok" /> : null}
        {result === false ? <X className="h-3.5 w-3.5 text-danger" /> : null}
      </button>
    );
  };

  const pool = spec.items.map((_, index) => index).filter((index) => slots[index] === '');

  return (
    <div className="space-y-3">
      <div
        className={cn(
          'flex min-h-[64px] flex-wrap content-start gap-2 border-2 border-dashed p-3',
          pool.length ? 'border-line-strong/40 bg-surface-2' : 'border-line bg-surface-2/50',
        )}
        aria-label="Cards to sort"
        onDragOver={(event) => event.preventDefault()}
        onDrop={(event) => {
          event.preventDefault();
          const index = Number(event.dataTransfer.getData('text/plain'));
          if (Number.isInteger(index)) place(index, '');
        }}
      >
        {pool.length ? (
          pool.map(card)
        ) : (
          <span className="px-1 py-1 text-[12px] text-faint">All cards placed. Tap a card to move it again.</span>
        )}
      </div>

      <p className="text-[12px] text-muted">
        {active !== null
          ? `Now tap a box to place “${spec.items[active]}”.`
          : 'Drag a card into a box, or tap a card and then a box.'}
      </p>

      <div className={cn('grid gap-2', spec.buckets.length <= 2 ? 'grid-cols-2' : 'grid-cols-2 lg:grid-cols-4')}>
        {spec.buckets.map((bucket, bucketIndex) => {
          const members = spec.items.map((_, index) => index).filter((index) => slots[index] === String(bucketIndex));
          return (
            <div
              key={bucket}
              data-testid="sort-bucket"
              role="button"
              tabIndex={locked ? -1 : 0}
              aria-label={`Box ${bucket}${active !== null ? `: place ${spec.items[active]} here` : ''}`}
              onClick={() => {
                if (!locked && active !== null) place(active, bucketIndex);
              }}
              onKeyDown={(event) => {
                if ((event.key === 'Enter' || event.key === ' ') && !locked && active !== null) {
                  event.preventDefault();
                  place(active, bucketIndex);
                }
              }}
              onDragOver={(event) => {
                event.preventDefault();
                setOver(bucketIndex);
              }}
              onDragLeave={() => setOver(null)}
              onDrop={(event) => {
                event.preventDefault();
                setOver(null);
                const index = Number(event.dataTransfer.getData('text/plain'));
                if (Number.isInteger(index)) place(index, bucketIndex);
              }}
              className={cn(
                'min-h-[120px] border-2 bg-surface p-2 transition-colors',
                over === bucketIndex || (active !== null && !locked) ? 'border-ink' : 'border-line',
                over === bucketIndex && 'bg-brand-soft',
                active !== null && !locked && 'cursor-pointer hover:bg-surface-3',
              )}
            >
              <p className="label-mono mb-2 border-b border-line pb-1.5 text-center text-ink" lang="nl">
                {bucket}
              </p>
              <div className="flex flex-wrap gap-1.5">{members.map(card)}</div>
              {results
                ? spec.items
                    .map((word, index) => ({ word, index }))
                    .filter(({ index }) => spec.solution[index] === bucketIndex && results[index] === false)
                    .map(({ word, index }) => (
                      <p key={index} className="mt-1 text-[11px] text-ok">
                        + {word}
                      </p>
                    ))
                : null}
            </div>
          );
        })}
      </div>

      {!locked ? (
        <div className="flex items-center justify-between">
          <Button variant="ghost" size="sm" disabled={!slots.some(Boolean)} onClick={() => updateAnswer({ tokens: [] })}>
            <RotateCcw className="h-3.5 w-3.5" /> Reset
          </Button>
          <span className="font-mono text-[11px] text-faint">
            {spec.items.length - pool.length} / {spec.items.length} placed
          </span>
        </div>
      ) : null}
    </div>
  );
}
