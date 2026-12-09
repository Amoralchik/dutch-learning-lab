import { cn } from '../../lib/utils';

const palettes: Array<[string, string, string]> = [
  ['#fde68a', '#fb923c', '#fff7ed'],
  ['#a7f3d0', '#2dd4bf', '#ecfeff'],
  ['#bfdbfe', '#6366f1', '#eef2ff'],
  ['#fecdd3', '#fb7185', '#fff1f2'],
  ['#ddd6fe', '#8b5cf6', '#f5f3ff'],
  ['#bae6fd', '#0ea5e9', '#f0f9ff'],
  ['#fef3c7', '#f59e0b', '#fffbeb'],
  ['#d9f99d', '#4ade80', '#f7fee7'],
];

export type IllustrationSize = 'xs' | 'sm' | 'md' | 'lg' | 'hero';

const sizeClasses: Record<IllustrationSize, string> = {
  xs: 'h-9 w-9 text-lg rounded-lg',
  sm: 'h-14 w-14 text-2xl rounded-xl',
  md: 'h-20 w-20 text-4xl rounded-2xl',
  lg: 'h-32 w-32 text-6xl rounded-2xl',
  hero: 'aspect-[4/3] w-full text-[92px] rounded-2xl sm:text-[120px]',
};

/** Locally rendered illustration: a gradient scene plus a large glyph. */
export function WordIllustration({
  glyph,
  palette = 0,
  size = 'md',
  className,
  caption,
  muted = false,
}: {
  glyph: string;
  palette?: number;
  size?: IllustrationSize;
  className?: string;
  caption?: string;
  muted?: boolean;
}) {
  const [from, to, glow] = palettes[Math.abs(palette) % palettes.length] ?? palettes[0]!;
  return (
    <div
      className={cn(
        'relative flex shrink-0 items-center justify-center overflow-hidden border border-black/5 shadow-inner dark:border-white/10',
        sizeClasses[size],
        muted && 'grayscale',
        className,
      )}
      style={{
        backgroundImage: `radial-gradient(120% 90% at 22% 18%, ${glow} 0%, ${from} 48%, ${to} 100%)`,
      }}
      role="img"
      aria-label={caption ?? `Illustration: ${glyph}`}
    >
      <div
        aria-hidden
        className="absolute -right-6 -bottom-8 h-24 w-24 rounded-full bg-white/25 blur-2xl"
      />
      <div aria-hidden className="absolute -left-6 top-2 h-16 w-16 rounded-full bg-white/20 blur-xl" />
      <span
        aria-hidden
        className={cn(
          'relative select-none leading-none drop-shadow-[0_2px_6px_rgba(0,0,0,0.18)]',
          size === 'hero' && 'animate-pop',
        )}
        style={{ filter: 'saturate(1.05)' }}
      >
        {glyph}
      </span>
    </div>
  );
}

/** Two illustrations with an arrow, used by "What Happens Next?". */
export function IllustrationSequence({
  items,
  className,
}: {
  items: Array<{ glyph: string; palette?: number }>;
  className?: string;
}) {
  return (
    <div className={cn('flex items-stretch gap-3 sm:gap-5', className)}>
      {items.map((item, index) => (
        <div key={`${item.glyph}-${index}`} className="flex flex-1 items-center gap-3 sm:gap-5">
          <div className="relative flex-1">
            <WordIllustration glyph={item.glyph} palette={item.palette} size="hero" />
            <span className="absolute left-2 top-2 rounded-none bg-black/35 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-white backdrop-blur">
              {index + 1}
            </span>
          </div>
          {index < items.length - 1 ? (
            <div aria-hidden className="text-2xl text-faint">
              →
            </div>
          ) : null}
        </div>
      ))}
    </div>
  );
}
