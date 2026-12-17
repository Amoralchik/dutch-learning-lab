import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { TrendingDown } from 'lucide-react';
import { curriculumModules } from '../../content/curriculum';
import {
  accuracyByFormat,
  accuracyByRule,
  accuracyByVocabulary,
  moduleProgress,
  recommendations,
  weakAreas,
  type AccuracyStat,
} from '../../lib/curriculumStats';
import { useAppState } from '../../lib/store';
import { cn } from '../../lib/utils';
import { Button, Card, ProgressBar, SectionTitle } from '../ui/primitives';
import { Segmented } from '../ui/Segmented';
import { Percent, RecommendationList, useStartCurriculum } from './shared';

type Breakdown = 'rule' | 'format' | 'vocab';

function AccuracyTable({ rows, linkFor }: { rows: AccuracyStat[]; linkFor?: (row: AccuracyStat) => string | null }) {
  if (!rows.length) return <p className="py-4 text-[13px] text-muted">No curriculum answers yet.</p>;
  return (
    <ul className="divide-y divide-line">
      {rows.map((row) => {
        const href = linkFor?.(row);
        return (
          <li key={row.key} className="flex items-center gap-3 py-1.5 text-[13px]">
            <span className="min-w-0 flex-1 truncate">
              {href ? (
                <Link to={href} className="text-ink hover:text-brand">
                  {row.label}
                </Link>
              ) : (
                row.label
              )}
            </span>
            <span className="w-20 shrink-0">
              <ProgressBar value={row.firstTry} max={row.attempts} tone={row.accuracy >= 0.8 ? 'ok' : row.accuracy >= 0.6 ? 'brand' : 'blue'} label={`${row.label} accuracy`} />
            </span>
            <span className={cn('w-10 text-right font-mono text-[11px]', row.accuracy < 0.7 ? 'text-danger' : 'text-ink')}>
              <Percent value={row.accuracy} />
            </span>
            <span className="w-8 text-right font-mono text-[11px] text-faint">{row.attempts}</span>
          </li>
        );
      })}
    </ul>
  );
}

export function CurriculumStatsSection() {
  const state = useAppState();
  const start = useStartCurriculum();
  const [breakdown, setBreakdown] = useState<Breakdown>('rule');
  const curriculumEvents = useMemo(() => state.events.filter((event) => event.moduleId), [state.events]);
  const weak = useMemo(() => weakAreas(state.events), [state.events]);
  const recs = useMemo(() => recommendations(state.events, state.srs, state.settings), [state.events, state.srs, state.settings]);
  const rows = useMemo(() => {
    const source =
      breakdown === 'rule' ? accuracyByRule(state.events) : breakdown === 'format' ? accuracyByFormat(state.events) : accuracyByVocabulary(state.events);
    return [...source].sort((a, b) => a.accuracy - b.accuracy).slice(0, 12);
  }, [breakdown, state.events]);

  return (
    <section className="space-y-4" aria-labelledby="curriculum-stats">
      <h2 id="curriculum-stats" className="font-display text-[26px] uppercase text-ink">
        Curriculum
      </h2>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card className="p-5">
          <SectionTitle
            action={
              <Link to="/curriculum" className="font-mono text-[11px] text-muted hover:text-ink">
                All modules →
              </Link>
            }
          >
            Per module
          </SectionTitle>
          <ul className="space-y-2.5">
            {curriculumModules.map((module) => {
              const progress = moduleProgress(module.id, state.events, state.srs);
              return (
                <li key={module.id}>
                  <div className="flex items-baseline justify-between gap-2 text-[13px]">
                    <Link to={`/curriculum/${module.id}`} className="font-medium text-ink hover:text-brand">
                      {module.title}
                    </Link>
                    <span className="font-mono text-[11px] text-muted">
                      {progress.solved}/{progress.total} · {progress.attempted ? <Percent value={progress.accuracy} /> : '—'}
                    </span>
                  </div>
                  <ProgressBar value={progress.solved} max={progress.total} className="mt-1" tone={progress.completion >= 0.8 ? 'ok' : 'brand'} label={`${module.title} completion`} />
                </li>
              );
            })}
          </ul>
          <p className="mt-3 text-[10.5px] text-faint">{curriculumEvents.length} curriculum answers logged.</p>
        </Card>

        <Card className="p-5">
          <SectionTitle>Accuracy breakdown</SectionTitle>
          <Segmented
            label="Breakdown"
            size="sm"
            value={breakdown}
            onChange={setBreakdown}
            options={[
              { value: 'rule', label: 'Grammar rule' },
              { value: 'format', label: 'Exercise type' },
              { value: 'vocab', label: 'Vocabulary' },
            ]}
          />
          <p className="mt-2 text-[11px] text-faint">Weakest first · first-try accuracy · attempts</p>
          <AccuracyTable
            rows={rows}
            linkFor={(row) => {
              if (breakdown === 'vocab') return `/vocabulary/${row.key}`;
              if (breakdown === 'rule') {
                const module = curriculumModules.find((entry) => entry.topics.some((topic) => topic.ruleIds.includes(row.key)));
                return module ? `/curriculum/${module.id}#${row.key}` : null;
              }
              return null;
            }}
          />
        </Card>
      </div>

      <Card className="p-5">
        <SectionTitle>Weak areas</SectionTitle>
        {weak.length ? (
          <ul className="grid gap-2 md:grid-cols-2">
            {weak.map((area) => (
              <li key={`${area.kind}-${area.key}`} className="flex items-center gap-3 border-2 border-danger bg-surface p-2.5">
                <TrendingDown className="h-4 w-4 shrink-0 text-danger" />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[13.5px] font-semibold text-ink">{area.label}</p>
                  <p className="text-[11.5px] text-muted">{area.reason}</p>
                </div>
                <Button size="sm" variant="secondary" onClick={() => start(`Targeted: ${area.label}`, area.filter)}>
                  Practise
                </Button>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-[13px] text-muted">
            Nothing stands out yet. A weak area appears after at least three answers under 70% first-try accuracy.
          </p>
        )}
      </Card>

      {recs.length ? (
        <div>
          <SectionTitle>Recommended practice</SectionTitle>
          <RecommendationList items={recs} />
        </div>
      ) : null}
    </section>
  );
}
