import type { ButtonHTMLAttributes, ComponentProps, ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { cn } from '../../lib/utils';

/* ------------------------------------------------------------------ button */

type Variant = 'primary' | 'secondary' | 'ghost' | 'soft' | 'danger';
type Size = 'sm' | 'md' | 'lg';

const variants: Record<Variant, string> = {
  // Brand buttons: square, 2px ink border, mono caps. Hover lifts onto a hard shadow.
  primary:
    'bg-acid text-on-acid border-2 border-ink hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[3px_3px_0_0_var(--ink)] active:translate-x-0 active:translate-y-0 active:shadow-none',
  secondary:
    'bg-surface text-ink border-2 border-ink hover:bg-ink hover:text-bg active:translate-y-px',
  ghost: 'bg-transparent text-muted border-2 border-transparent hover:text-ink hover:bg-surface-3',
  soft: 'bg-brand-soft text-brand border-2 border-transparent hover:border-brand',
  danger: 'bg-transparent text-danger border-2 border-danger hover:bg-danger hover:text-surface',
};

const sizes: Record<Size, string> = {
  sm: 'text-[11px] px-3 py-1.5 gap-1.5',
  md: 'text-[12px] px-4 py-2.5 gap-2',
  lg: 'text-[13px] px-5 py-3 gap-2',
};

export function buttonStyles(variant: Variant = 'primary', size: Size = 'md', extra?: string): string {
  return cn(
    'inline-flex items-center justify-center font-mono font-bold uppercase tracking-[0.04em] transition-all duration-150 select-none',
    'disabled:opacity-45 disabled:pointer-events-none',
    variants[variant],
    sizes[size],
    extra,
  );
}

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
}

export function Button({ variant = 'primary', size = 'md', className, type = 'button', ...props }: ButtonProps) {
  return <button type={type} className={buttonStyles(variant, size, className)} {...props} />;
}

export function ButtonLink({
  to,
  variant = 'primary',
  size = 'md',
  className,
  children,
  ...props
}: {
  to: string;
  variant?: Variant;
  size?: Size;
  className?: string;
  children: ReactNode;
} & Omit<ComponentProps<typeof Link>, 'to' | 'className' | 'children'>) {
  return (
    <Link to={to} className={buttonStyles(variant, size, className)} {...props}>
      {children}
    </Link>
  );
}

/* -------------------------------------------------------------------- card */

export function Card({
  className,
  children,
  id,
  as: Tag = 'div',
}: {
  className?: string;
  children: ReactNode;
  id?: string;
  as?: 'div' | 'section' | 'article' | 'li';
}) {
  return (
    <Tag
      id={id}
      className={cn(
        'border border-line bg-surface',
        className,
      )}
    >
      {children}
    </Tag>
  );
}

export function CardHeader({
  title,
  subtitle,
  action,
  className,
}: {
  title: ReactNode;
  subtitle?: ReactNode;
  action?: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn('flex items-start justify-between gap-4', className)}>
      <div className="min-w-0">
        <h2 className="text-[15px] font-semibold text-ink">{title}</h2>
        {subtitle ? <p className="mt-0.5 text-[13px] text-muted">{subtitle}</p> : null}
      </div>
      {action}
    </div>
  );
}

/* ------------------------------------------------------------------- badge */

type BadgeTone = 'neutral' | 'brand' | 'ok' | 'warn' | 'danger' | 'teal' | 'blue' | 'violet';

const badgeTones: Record<BadgeTone, string> = {
  neutral: 'bg-surface-3 text-muted border-line',
  brand: 'bg-brand-soft text-brand border-brand/25',
  ok: 'bg-ok-soft text-ok border-ok/25',
  warn: 'bg-warn-soft text-warn border-warn/25',
  danger: 'bg-danger-soft text-danger border-danger/25',
  teal: 'bg-teal-soft text-teal border-teal/25',
  blue: 'bg-blue-soft text-blue border-blue/25',
  violet: 'bg-violet-soft text-violet border-violet/25',
};

export function Badge({
  children,
  tone = 'neutral',
  className,
}: {
  children: ReactNode;
  tone?: BadgeTone;
  className?: string;
}) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 border px-1.5 py-0.5 font-mono text-[10px] font-medium uppercase tracking-[0.04em] whitespace-nowrap',
        badgeTones[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}

/* ---------------------------------------------------------------- progress */

export function ProgressBar({
  value,
  max = 100,
  className,
  tone = 'brand',
  label,
}: {
  value: number;
  max?: number;
  className?: string;
  tone?: 'brand' | 'ok' | 'teal' | 'blue';
  label?: string;
}) {
  const percent = Math.max(0, Math.min(100, (value / (max || 1)) * 100));
  const tones = {
    brand: 'bg-brand',
    ok: 'bg-ok',
    teal: 'bg-teal',
    blue: 'bg-blue',
  } as const;
  return (
    <div
      className={cn('h-2 w-full overflow-hidden rounded-none bg-surface-3', className)}
      role="progressbar"
      aria-valuemin={0}
      aria-valuemax={max}
      aria-valuenow={Math.round(value)}
      aria-label={label}
    >
      <div
        className={cn('h-full rounded-none transition-[width] duration-500 ease-out', tones[tone])}
        style={{ width: `${percent}%` }}
      />
    </div>
  );
}

/* ---------------------------------------------------------------- stat tile */

export function StatTile({
  label,
  value,
  hint,
  icon,
  tone = 'neutral',
}: {
  label: string;
  value: ReactNode;
  hint?: ReactNode;
  icon?: ReactNode;
  tone?: BadgeTone;
}) {
  return (
    <div className="relative border border-line bg-surface p-4">
      <span aria-hidden className="absolute left-0 top-0 h-2 w-2 bg-acid" />
      <div className="flex items-center justify-between gap-2">
        <span className="label-mono text-faint">{label}</span>
        {icon ? <span className={cn('text-muted', tone !== 'neutral' && 'text-brand')}>{icon}</span> : null}
      </div>
      <div className="font-display mt-3 text-[34px] text-ink tabular-nums">{value}</div>
      {hint ? <div className="mt-1.5 font-mono text-[11px] text-muted">{hint}</div> : null}
    </div>
  );
}

/* -------------------------------------------------------------- empty state */

export function EmptyState({
  icon,
  title,
  description,
  action,
  className,
}: {
  icon?: ReactNode;
  title: string;
  description: ReactNode;
  action?: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        'dots flex flex-col items-center justify-center border-2 border-dashed border-line bg-surface-2 px-6 py-10 text-center',
        className,
      )}
    >
      {icon ? (
        <div className="mb-3 flex h-11 w-11 items-center justify-center border-2 border-ink bg-acid text-on-acid">
          {icon}
        </div>
      ) : null}
      <h3 className="font-display text-xl uppercase text-ink">{title}</h3>
      <p className="mt-1 max-w-sm text-[13px] leading-relaxed text-muted">{description}</p>
      {action ? <div className="mt-4">{action}</div> : null}
    </div>
  );
}

/* -------------------------------------------------------------- page header */

export function PageHeader({
  eyebrow,
  title,
  description,
  actions,
}: {
  eyebrow?: string;
  title: string;
  description?: ReactNode;
  actions?: ReactNode;
}) {
  return (
    <div className="mb-8 flex flex-col gap-4 border-b-2 border-ink pb-6 sm:flex-row sm:items-end sm:justify-between">
      <div className="min-w-0">
        {eyebrow ? (
          <p className="label-mono mb-3 flex items-center gap-2 text-muted">
            <span aria-hidden className="h-2 w-2 bg-acid ring-1 ring-ink/20" />
            {eyebrow}
          </p>
        ) : null}
        <h1 className="font-display text-[clamp(38px,6vw,60px)] uppercase text-ink [overflow-wrap:anywhere]">
          {title}
          {/[.!?]$/.test(title) ? null : <span className="text-brand">.</span>}
        </h1>
        {description ? (
          <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-muted">{description}</p>
        ) : null}
      </div>
      {actions ? <div className="flex shrink-0 items-center gap-2">{actions}</div> : null}
    </div>
  );
}

/* ------------------------------------------------------------- section title */

export function SectionTitle({
  children,
  action,
  className,
}: {
  children: ReactNode;
  action?: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn('mb-3 flex items-center justify-between gap-3', className)}>
      <h2 className="label-mono flex items-center gap-2 text-faint">
        <span aria-hidden className="text-brand">//</span>
        {children}
      </h2>
      {action}
    </div>
  );
}

/* -------------------------------------------------------------- icon button */

export function IconButton({
  label,
  children,
  className,
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & { label: string }) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      className={cn(
        'inline-flex h-8 w-8 items-center justify-center rounded-lg border border-line bg-surface text-muted transition-colors hover:bg-surface-2 hover:text-ink',
        className,
      )}
      {...props}
    >
      {children}
    </button>
  );
}

/* ------------------------------------------------------------------- misc */

export function Kbd({ children }: { children: ReactNode }) {
  return (
    <kbd className="rounded border border-line bg-surface-3 px-1.5 py-0.5 font-mono text-[11px] text-muted">
      {children}
    </kbd>
  );
}
