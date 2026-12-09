import { useRef, type ReactNode } from 'react';
import { cn } from '../../lib/utils';

export interface SegmentOption<T extends string | number> {
  value: T;
  label: string;
  hint?: string;
}

/** Radio-group styled as a segmented control; arrow keys move the selection. */
export function Segmented<T extends string | number>({
  value,
  options,
  onChange,
  label,
  className,
  size = 'md',
  disabled,
}: {
  value: T;
  options: Array<SegmentOption<T>>;
  onChange: (value: T) => void;
  label: string;
  className?: string;
  size?: 'sm' | 'md';
  disabled?: boolean;
}) {
  const currentIndex = options.findIndex((option) => option.value === value);
  const groupRef = useRef<HTMLDivElement>(null);

  const move = (direction: 1 | -1) => {
    if (!options.length) return;
    const nextIndex = (currentIndex + direction + options.length) % options.length;
    const next = options[nextIndex];
    if (!next) return;
    onChange(next.value);
    requestAnimationFrame(() => {
      groupRef.current?.querySelector<HTMLElement>('[role="radio"][aria-checked="true"]')?.focus();
    });
  };

  return (
    <div
      ref={groupRef}
      role="radiogroup"
      aria-label={label}
      className={cn(
        'inline-flex flex-wrap items-center gap-0.5 border-2 border-ink bg-surface p-0.5',
        className,
      )}
      onKeyDown={(event) => {
        if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
          event.preventDefault();
          move(1);
        }
        if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
          event.preventDefault();
          move(-1);
        }
      }}
    >
      {options.map((option) => {
        const selected = option.value === value;
        return (
          <button
            key={String(option.value)}
            type="button"
            role="radio"
            aria-checked={selected}
            tabIndex={selected ? 0 : -1}
            disabled={disabled}
            title={option.hint}
            onClick={() => onChange(option.value)}
            className={cn(
              'font-mono uppercase tracking-[0.03em] transition-colors disabled:opacity-50',
              size === 'sm' ? 'px-2.5 py-1 text-[11px]' : 'px-3 py-1.5 text-[12px]',
              selected
                ? 'bg-ink font-bold text-bg'
                : 'text-muted hover:bg-surface-3 hover:text-ink',
            )}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}

export function Toggle({
  checked,
  onChange,
  label,
  description,
  disabled,
}: {
  checked: boolean;
  onChange: (value: boolean) => void;
  label: string;
  description?: ReactNode;
  disabled?: boolean;
}) {
  return (
    <div className="flex items-start justify-between gap-4 py-3">
      <div className="min-w-0">
        <p className="text-sm font-medium text-ink">{label}</p>
        {description ? <p className="mt-0.5 text-[13px] leading-relaxed text-muted">{description}</p> : null}
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-label={label}
        disabled={disabled}
        onClick={() => onChange(!checked)}
        className={cn(
          'relative mt-0.5 inline-flex h-6 w-11 shrink-0 items-center border-2 border-ink transition-colors',
          checked ? 'bg-acid' : 'bg-surface-3',
          disabled && 'opacity-50',
        )}
      >
        <span
          className={cn(
            'inline-block transform transition-transform',
            checked ? 'translate-x-[21px] bg-on-acid' : 'translate-x-[2px] bg-ink',
          )}
          style={{ height: 16, width: 16 }}
        />
      </button>
    </div>
  );
}
