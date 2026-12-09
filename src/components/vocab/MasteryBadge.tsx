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
        'inline-flex items-center gap-1.5 border px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.04em]',
        meta.className,
        className,
      )}
      title={meta.description}
    >
      {showDot ? <span className={cn('h-1.5 w-1.5 rounded-none', meta.dot)} aria-hidden /> : null}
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
      <div className="h-1.5 w-full overflow-hidden rounded-none bg-surface-3">
        <div
          className={cn('h-full rounded-none transition-[width] duration-500', meta.dot)}
          style={{ width: `${meta.progress}%` }}
        />
      </div>
      <span className="shrink-0 text-[10px] text-faint">{meta.label}</span>
    </div>
  );
}
