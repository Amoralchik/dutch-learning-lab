import type { ReactNode } from 'react';
import { cn } from '../../lib/utils';

/** Lightweight progress ring used on the dashboard and in statistics. */
export function Ring({
  value,
  max,
  size = 96,
  stroke = 8,
  tone = 'brand',
  children,
  label,
  className,
}: {
  value: number;
  max: number;
  size?: number;
  stroke?: number;
  tone?: 'brand' | 'ok' | 'teal';
  children?: ReactNode;
  label: string;
  className?: string;
}) {
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  const ratio = max > 0 ? Math.max(0, Math.min(1, value / max)) : 0;
  const colors = { brand: 'var(--brand)', ok: 'var(--ok)', teal: 'var(--teal)' } as const;

  return (
    <div
      className={cn('relative grid shrink-0 place-items-center', className)}
      style={{ width: size, height: size }}
      role="img"
      aria-label={`${label}: ${value} of ${max}`}
    >
      <svg width={size} height={size} className="absolute inset-0 -rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="var(--surface-3)"
          strokeWidth={stroke}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={colors[tone]}
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={circumference * (1 - ratio)}
          className="transition-[stroke-dashoffset] duration-700"
        />
      </svg>
      <div className="relative text-center">{children}</div>
    </div>
  );
}
