import { Star } from 'lucide-react';
import { toggleStar, useAppState } from '../../lib/store';
import { cn } from '../../lib/utils';

/** Toggle a word in the learner's starred list. */
export function StarButton({
  wordId,
  word,
  withLabel = false,
  className,
}: {
  wordId: string;
  word: string;
  withLabel?: boolean;
  className?: string;
}) {
  const starred = useAppState().starred.includes(wordId);
  const label = starred ? `Unstar ${word}` : `Star ${word} for extra practice`;
  return (
    <button
      type="button"
      aria-pressed={starred}
      aria-label={label}
      title={label}
      data-testid="star-toggle"
      onClick={(event) => {
        event.preventDefault();
        event.stopPropagation();
        toggleStar(wordId);
      }}
      className={cn(
        'inline-flex items-center gap-1.5 rounded-lg border text-[12px] font-medium transition-colors',
        withLabel ? 'px-2.5 py-1.5' : 'p-1.5',
        starred
          ? 'border-warn/40 bg-warn-soft text-warn'
          : 'border-line bg-surface text-faint hover:border-line-strong hover:text-ink',
        className,
      )}
    >
      <Star className={cn('h-3.5 w-3.5', starred && 'fill-current')} />
      {withLabel ? (starred ? 'Starred' : 'Star') : null}
    </button>
  );
}
