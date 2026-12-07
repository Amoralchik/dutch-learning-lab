import type { MasteryStatus } from '../../lib/progress';
import { masteryMeta } from '../../lib/progress';
import { cn } from '../../lib/utils';

export function MasteryBadge({
  status,
  showDot = true,
  className,
}: {
  status: MasteryStatus;
  showDot?: boolean;
  className?: string;
}) {
  const meta = masteryMeta(status);
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full border px-2 py-0.5 text-[10.5px] font-medium',
        meta.className,
        className,
      )}
      title={meta.description}
    >
      {showDot ? <span className={cn('h-1.5 w-1.5 rounded-full', meta.dot)} aria-hidden /> : null}
      {meta.label}
    </span>
  );
}

export function MasteryProgress({
  status,
  className,
}: {
  status: MasteryStatus;
  className?: string;
}) {
  const meta = masteryMeta(status);
  return (
    <div className={cn('flex items-center gap-2', className)}>
      <div className="h-1.5 w-full overflow-hidden rounded-full bg-surface-3">
        <div
          className={cn('h-full rounded-full transition-[width] duration-500', meta.dot)}
          style={{ width: `${meta.progress}%` }}
        />
      </div>
      <span className="shrink-0 text-[10px] text-faint">{meta.label}</span>
    </div>
  );
}
