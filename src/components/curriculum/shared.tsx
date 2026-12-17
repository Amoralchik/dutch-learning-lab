import type { LucideIcon } from 'lucide-react';
import { CloudRain, History, House, KeyRound, MapPin, Scale, Shirt, Sparkles, Target, TrendingDown, Users } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import type { Recommendation } from '../../lib/curriculumStats';
import { launchCurriculumSession } from '../../lib/sessions';
import type { CurriculumSessionOptions } from '../../engine/curriculum';
import { cn } from '../../lib/utils';
import { Button } from '../ui/primitives';

const moduleIcons: Record<string, LucideIcon> = {
  History,
  Users,
  Scale,
  House,
  MapPin,
  Shirt,
  KeyRound,
  CloudRain,
};

export function moduleIcon(name: string): LucideIcon {
  return moduleIcons[name] ?? Sparkles;
}

/** Starts a curriculum session and opens the player; returns false if nothing matched. */
export function useStartCurriculum() {
  const navigate = useNavigate();
  return (title: string, options: CurriculumSessionOptions): boolean => {
    const session = launchCurriculumSession(title, options);
    if (!session) return false;
    navigate('/session');
    return true;
  };
}

export function Percent({ value, className }: { value: number; className?: string }) {
  return <span className={cn('tabular-nums', className)}>{Math.round(value * 100)}%</span>;
}

const recIcon = { weak: TrendingDown, due: Target, next: Sparkles } as const;

export function RecommendationList({ items }: { items: Recommendation[] }) {
  const start = useStartCurriculum();
  if (!items.length) return null;
  return (
    <ul className="grid gap-2 md:grid-cols-2">
      {items.map((rec) => {
        const Icon = recIcon[rec.tone];
        return (
          <li
            key={rec.id}
            className={cn(
              'flex items-start gap-3 border-2 bg-surface p-3',
              rec.tone === 'weak' ? 'border-danger' : rec.tone === 'due' ? 'border-warn' : 'border-ink',
            )}
          >
            <Icon
              className={cn(
                'mt-0.5 h-4 w-4 shrink-0',
                rec.tone === 'weak' ? 'text-danger' : rec.tone === 'due' ? 'text-warn' : 'text-brand',
              )}
            />
            <div className="min-w-0 flex-1">
              <p className="text-[14px] font-semibold text-ink">{rec.title}</p>
              <p className="mt-0.5 text-[12.5px] text-muted">{rec.detail}</p>
            </div>
            <Button size="sm" variant={rec.tone === 'next' ? 'primary' : 'secondary'} onClick={() => start(rec.sessionTitle, { ...rec.filter, prefer: rec.prefer })}>
              Start
            </Button>
          </li>
        );
      })}
    </ul>
  );
}
