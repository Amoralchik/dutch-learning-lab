import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpenCheck, Compass, FileSearch } from 'lucide-react';
import { curriculumModules, modulesForStage, reviewItems, stages } from '../content/curriculum';
import { curriculumSummary } from '../engine/curriculum';
import { moduleProgress, recommendations, stageStatuses } from '../lib/curriculumStats';
import { updateSettings, useAppState } from '../lib/store';
import { cn } from '../lib/utils';
import { Badge, Card, PageHeader, ProgressBar, SectionTitle } from '../components/ui/primitives';
import { Segmented } from '../components/ui/Segmented';
import { SourceTag } from '../components/curriculum/SourceTag';
import { moduleIcon, Percent, RecommendationList } from '../components/curriculum/shared';

export function CurriculumPage() {
  const state = useAppState();
  const { settings } = state;
  const summary = useMemo(() => new Map(curriculumSummary().map((row) => [row.module.id, row])), []);
  const statuses = useMemo(() => stageStatuses(state.events, state.srs, settings), [state.events, state.srs, settings]);
  const recs = useMemo(() => recommendations(state.events, state.srs, settings), [state.events, state.srs, settings]);
  const totalExercises = [...summary.values()].reduce((sum, row) => sum + row.exercises, 0);
  const workbookExercises = [...summary.values()].reduce((sum, row) => sum + row.workbook, 0);

  return (
    <div className="space-y-8">
      <PageHeader
        eyebrow="NT2 Niveau 1.2 · curriculum"
        title="Curriculum"
        description={`Eight modules in five stages, ${totalExercises} exercises in twelve formats. ${workbookExercises} of them come straight from the workbook; the rest are marked as generated.`}
        actions={
          <Link to="/curriculum/sources" className="inline-flex items-center gap-1.5 border-2 border-ink px-3 py-2 font-mono text-[11px] font-bold uppercase text-ink hover:bg-ink hover:text-bg">
            <FileSearch className="h-3.5 w-3.5" /> Sources & review ({reviewItems.length})
          </Link>
        }
      />

      {recs.length ? (
        <section>
          <SectionTitle>Recommended for you</SectionTitle>
          <RecommendationList items={recs} />
        </section>
      ) : null}

      <section>
        <SectionTitle>Progression</SectionTitle>
        <Card className="grid gap-4 p-4 md:grid-cols-3">
          <div>
            <p className="label-mono mb-1.5 text-faint">Stages</p>
            <Segmented
              label="Stage progression"
              size="sm"
              value={settings.progression}
              onChange={(value) => updateSettings({ progression: value })}
              options={[
                { value: 'guided', label: 'Guided', hint: 'Later stages are recommended once earlier ones are done. Nothing is locked.' },
                { value: 'open', label: 'Open', hint: 'Every stage is recommended; pick any order.' },
              ]}
            />
          </div>
          <div>
            <p className="label-mono mb-1.5 text-faint">Recommend next stage at</p>
            <Segmented
              label="Stage threshold"
              size="sm"
              value={String(settings.stageThreshold)}
              onChange={(value) => updateSettings({ stageThreshold: Number(value) })}
              options={['0.4', '0.6', '0.8'].map((value) => ({ value, label: `${Math.round(Number(value) * 100)}%` }))}
            />
          </div>
          <div>
            <p className="label-mono mb-1.5 text-faint">Max difficulty in sessions</p>
            <Segmented
              label="Maximum difficulty"
              size="sm"
              value={String(settings.maxDifficulty)}
              onChange={(value) => updateSettings({ maxDifficulty: Number(value) as 1 | 2 | 3 })}
              options={[
                { value: '1', label: 'Basis' },
                { value: '2', label: 'Gevorderd' },
                { value: '3', label: 'Uitdaging' },
              ]}
            />
          </div>
        </Card>
      </section>

      {stages.map((stage) => {
        const status = statuses.find((entry) => entry.stage === stage.id)!;
        const modules = modulesForStage(stage.id);
        return (
          <section key={stage.id} aria-labelledby={`stage-${stage.id}`}>
            <div className="mb-3 flex flex-wrap items-end justify-between gap-3 border-b border-line pb-2">
              <div>
                <p className="label-mono text-faint">Stage {stage.id}</p>
                <h2 id={`stage-${stage.id}`} className="font-display text-[26px] uppercase text-ink">
                  {stage.title}
                </h2>
                <p className="text-[13px] text-muted" lang="nl">
                  {stage.dutchTitle} — {stage.description}
                </p>
              </div>
              <div className="flex items-center gap-2">
                {status.recommended ? (
                  <Badge tone="ok">
                    <Compass className="h-3 w-3" /> Recommended
                  </Badge>
                ) : (
                  <Badge tone="neutral">After stage {stage.id - 1}</Badge>
                )}
                <span className="font-mono text-[12px] text-ink">
                  <Percent value={status.progress} />
                </span>
              </div>
            </div>
            <div className="grid gap-3 md:grid-cols-2">
              {modules.map((module) => {
                const Icon = moduleIcon(module.icon);
                const progress = moduleProgress(module.id, state.events, state.srs);
                const row = summary.get(module.id)!;
                return (
                  <Link
                    key={module.id}
                    to={`/curriculum/${module.id}`}
                    data-testid="module-card"
                    className={cn(
                      'group flex flex-col border-2 bg-surface p-4 transition-all hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[4px_4px_0_0_var(--ink)]',
                      status.recommended ? 'border-ink' : 'border-line',
                    )}
                  >
                    <div className="flex items-start gap-3">
                      <span className="grid h-11 w-11 shrink-0 place-items-center border-2 border-ink bg-acid text-on-acid">
                        <Icon className="h-5 w-5" />
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="label-mono text-faint">
                          Module {module.order} · <span lang="nl">{module.dutchTitle}</span>
                        </p>
                        <h3 className="text-[17px] font-semibold text-ink group-hover:text-brand">{module.title}</h3>
                      </div>
                      <ArrowRight className="h-4 w-4 text-faint group-hover:text-ink" />
                    </div>
                    <p className="mt-2 line-clamp-2 text-[13px] text-muted">{module.summary}</p>
                    <ProgressBar value={progress.solved} max={progress.total} className="mt-3" tone={progress.completion >= 0.8 ? 'ok' : 'brand'} label={`${module.title} progress`} />
                    <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[11px] text-muted">
                      <span>
                        {progress.solved}/{progress.total} solved
                      </span>
                      <span>{progress.attempted ? <>accuracy <Percent value={progress.accuracy} /></> : 'not started'}</span>
                      <span>{row.formats} formats</span>
                      {row.workbook ? (
                        <span className="inline-flex items-center gap-1 text-teal">
                          <BookOpenCheck className="h-3 w-3" /> {row.workbook} from workbook
                        </span>
                      ) : (
                        <SourceTag source={module.source} />
                      )}
                    </div>
                  </Link>
                );
              })}
            </div>
          </section>
        );
      })}

      <p className="text-[12px] text-faint">
        {curriculumModules.length} modules · progress is computed from your answer log and saved in this browser.
      </p>
    </div>
  );
}
