import { useEffect, useState } from 'react';
import { Timer } from 'lucide-react';
import { cn } from '../../lib/utils';

export function ExamClock({ endsAt, onExpire }: { endsAt: number; onExpire: () => void }) {
  const [now, setNow] = useState(() => Date.now());
  const left = Math.max(0, Math.ceil((endsAt - now) / 1000));

  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (left === 0) onExpire();
  }, [left, onExpire]);

  return (
    <span
      role="timer"
      aria-label={`${Math.ceil(left / 60)} minutes left`}
      className={cn(
        'inline-flex items-center gap-1.5 border-2 px-2.5 py-1 font-mono text-[12px] font-bold tabular-nums',
        left <= 60 ? 'border-danger bg-danger-soft text-danger' : 'border-ink bg-surface text-ink',
      )}
    >
      <Timer className="h-3.5 w-3.5" />
      {Math.floor(left / 60)}:{String(left % 60).padStart(2, '0')}
    </span>
  );
}
