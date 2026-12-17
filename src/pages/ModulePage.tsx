import { useEffect, useMemo, useState } from 'react';
import { Link, useLocation, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CheckCircle2, CircleAlert, Play, Target } from 'lucide-react';
import type { Difficulty, ExerciseFormat } from '../content/types';
import { vocabularyById } from '../content';
import { moduleById, reviewItems, rulesForModule, stageMeta } from '../content/curriculum';
import { difficultyLabels, filterCurriculum, formatLabels } from '../engine/curriculum';
import { accuracyByRule, progressFor } from '../lib/curriculumStats';
import { masteryOf } from '../lib/progress';
import { useAppState } from '../lib/store';
import { cn } from '../lib/utils';
import { Badge, Button, Card, EmptyState, PageHeader, ProgressBar, SectionTitle } from '../components/ui/primitives';
import { MasteryBadge } from '../components/vocab/MasteryBadge';
import { WordIllustration } from '../components/vocab/WordIllustration';
import { RuleExplainer } from '../components/curriculum/RuleExplainer';
import { SourceTag } from '../components/curriculum/SourceTag';
import { moduleIcon, Percent, useStartCurriculum } from '../components/curriculum/shared';

export function ModulePage() {
  const { moduleId = '' } = useParams();
  const module = moduleById.get(moduleId);
  const state = useAppState();
  const start = useStartCurriculum();
  const location = useLocation();
  const [notice, setNotice] = useState('');

  // Scroll to a rule anchor (#rule-id) after the page renders.
  useEffect(() => {
    if (!location.hash) return;
    const target = document.getElementById(decodeURIComponent(location.hash.slice(1)));
    target?.scrollIntoView({ block: 'start' });
  }, [location.hash, moduleId]);

  const ruleStats = useMemo(() => new Map(accuracyByRule(state.events).map((row) => [row.key, row])), [state.events]);

  if (!module) {
    return (
      <EmptyState
        title="Module not found"
        description="This module does not exist (any more)."
        action={
          <Link to="/curriculum" className="font-mono text-[12px] underline">
            Back to the curriculum
          </Link>
        }
      />
    );
  }

  const Icon = moduleIcon(module.icon);
  const progress = progressFor({ moduleId: module.id }, state.events, state.srs);
  const rules = rulesForModule(module.id);
  const exercises = filterCurriculum({ moduleId: module.id });
  const formats = [...new Set(exercises.map((exercise) => exercise.curriculum!.format))] as ExerciseFormat[];
  const vocabIds = [...new Set(module.topics.flatMap((topic) => topic.vocabIds))];
  const moduleReview = reviewItems.filter((item) => item.moduleId === module.id);
  const stage = stageMeta(module.stage);

  const launch = (title: string, options: Parameters<typeof start>[1]) => {
    if (!start(title, { moduleId: module.id, ...options })) setNotice('No exercises match this selection yet.');
  };

  return (
    <div className="space-y-8">
      <Link to="/curriculum" className="inline-flex items-center gap-1 font-mono text-[11px] uppercase text-muted hover:text-ink">
        <ArrowLeft className="h-3.5 w-3.5" /> Curriculum
      </Link>

      <PageHeader
        eyebrow={`Stage ${module.stage} · ${stage.title}`}
        title={module.title}
        description={module.summary}
        actions={
          <Button size="lg" onClick={() => launch(module.title, { progressive: true })} data-testid="start-module">
            <Play className="h-4 w-4" /> {progress.attempted ? 'Continue' : 'Start'}
          </Button>
        }
      />

      {notice ? (
        <p role="status" className="border-2 border-warn bg-warn-soft p-2 text-[13px] text-ink">
          {notice}
        </p>
      ) : null}

      <div className="grid gap-4 lg:grid-cols-[1.2fr_1fr]">
        <Card className="p-4">
          <div className="flex items-center gap-3">
            <span className="grid h-12 w-12 place-items-center border-2 border-ink bg-acid text-on-acid">
              <Icon className="h-6 w-6" />
            </span>
            <div>
              <p className="label-mono text-faint" lang="nl">
                {module.dutchTitle}
              </p>
              <p className="text-[13px] text-muted">
                {exercises.length} exercises · {formats.length} formats · {rules.length} rules
              </p>
            </div>
            <div className="ml-auto">
              <SourceTag source={module.source} />
            </div>
          </div>
          <ProgressBar value={progress.solved} max={progress.total} className="mt-4" label="Module progress" tone={progress.completion >= 0.8 ? 'ok' : 'brand'} />
          <dl className="mt-3 grid grid-cols-3 gap-2 text-center">
            <div className="border border-line p-2">
              <dt className="label-mono text-faint">Solved</dt>
              <dd className="font-display text-[22px] text-ink tabular-nums">
                {progress.solved}/{progress.total}
              </dd>
            </div>
            <div className="border border-line p-2">
              <dt className="label-mono text-faint">First try</dt>
              <dd className="font-display text-[22px] text-ink">{progress.attempted ? <Percent value={progress.accuracy} /> : '—'}</dd>
            </div>
            <div className="border border-line p-2">
              <dt className="label-mono text-faint">Rule mastery</dt>
              <dd className="font-display text-[22px] text-ink tabular-nums">{Math.round(progress.mastery)}</dd>
            </div>
          </dl>
        </Card>

        <Card className="p-4">
          <SectionTitle>Learning objectives</SectionTitle>
          <ul className="space-y-1.5">
            {module.objectives.map((objective) => (
              <li key={objective} className="flex gap-2 text-[14px] text-ink-soft">
                <Target className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand" /> {objective}
              </li>
            ))}
          </ul>
        </Card>
      </div>

      <section>
        <SectionTitle>Learning path</SectionTitle>
        <ol className="grid gap-2 md:grid-cols-2 xl:grid-cols-4">
          {module.path.map((step, index) => {
            const stepProgress = progressFor({ moduleId: module.id, stepId: step.id }, state.events, state.srs);
            const done = stepProgress.completion >= 0.6;
            return (
              <li key={step.id} className={cn('relative flex flex-col border-2 bg-surface p-3', done ? 'border-ok' : 'border-ink')}>
                <div className="flex items-center gap-2">
                  <span className={cn('grid h-7 w-7 place-items-center font-mono text-[12px] font-bold', done ? 'bg-ok text-surface' : 'bg-ink text-bg')}>
                    {done ? <CheckCircle2 className="h-4 w-4" /> : index + 1}
                  </span>
                  <div className="min-w-0">
                    <p className="text-[14px] font-semibold text-ink" lang="nl">
                      {step.dutchTitle}
                    </p>
                    <p className="text-[11px] text-faint">{step.title}</p>
                  </div>
                  {index < module.path.length - 1 ? (
                    <ArrowRight aria-hidden className="ml-auto hidden h-4 w-4 text-faint xl:block" />
                  ) : null}
                </div>
                <p className="mt-2 flex-1 text-[12.5px] text-muted">{step.description}</p>
                <ProgressBar value={stepProgress.solved} max={stepProgress.total} className="mt-2" label={`${step.title} progress`} tone={done ? 'ok' : 'brand'} />
                <div className="mt-2 flex items-center justify-between">
                  <span className="font-mono text-[11px] text-muted">
                    {stepProgress.solved}/{stepProgress.total}
                  </span>
                  <Button size="sm" variant="secondary" data-testid="start-step" onClick={() => launch(`${module.title} · ${step.dutchTitle}`, { stepId: step.id, progressive: true })}>
                    Practise
                  </Button>
                </div>
              </li>
            );
          })}
        </ol>
      </section>

      <section>
        <SectionTitle>Practise by level or exercise type</SectionTitle>
        <Card className="space-y-3 p-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="label-mono w-24 text-faint">Difficulty</span>
            {([1, 2, 3] as Difficulty[]).map((difficulty) => {
              const count = exercises.filter((exercise) => exercise.curriculum!.difficulty === difficulty).length;
              return (
                <Button key={difficulty} size="sm" variant="secondary" disabled={!count} onClick={() => launch(`${module.title} · ${difficultyLabels[difficulty]}`, { difficulty })}>
                  {difficultyLabels[difficulty]} <span className="opacity-60">{count}</span>
                </Button>
              );
            })}
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="label-mono w-24 text-faint">Format</span>
            {formats.map((format) => (
              <Button key={format} size="sm" variant="ghost" className="border-line" onClick={() => launch(`${module.title} · ${formatLabels[format]}`, { format })}>
                {formatLabels[format]}
              </Button>
            ))}
          </div>
        </Card>
      </section>

      {module.topics.map((topic) => (
        <section key={topic.id}>
          <SectionTitle>
            {topic.title} · <span lang="nl">{topic.dutchTitle}</span>
          </SectionTitle>
          <div className="grid gap-3 lg:grid-cols-2">
            {topic.ruleIds.map((ruleId) => {
              const rule = rules.find((entry) => entry.id === ruleId);
              if (!rule) return null;
              const stat = ruleStats.get(rule.id);
              const count = filterCurriculum({ ruleId: rule.id }).length;
              return (
                <Card key={rule.id} id={rule.id} className="scroll-mt-20 p-4">
                  <RuleExplainer rule={rule} />
                  <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-line pt-3">
                    <div className="flex items-center gap-2 font-mono text-[11px] text-muted">
                      <MasteryBadge status={masteryOf(state.srs[rule.id])} />
                      {stat ? (
                        <span>
                          <Percent value={stat.accuracy} /> in {stat.attempts}
                        </span>
                      ) : (
                        <span>not practised</span>
                      )}
                    </div>
                    <Button size="sm" data-testid="practise-rule" onClick={() => launch(`${rule.title}`, { ruleId: rule.id })}>
                      Practise rule <span className="opacity-60">{count}</span>
                    </Button>
                  </div>
                </Card>
              );
            })}
          </div>
        </section>
      ))}

      <section>
        <SectionTitle>Vocabulary ({vocabIds.length})</SectionTitle>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4">
          {vocabIds.map((id) => {
            const word = vocabularyById.get(id);
            if (!word) return null;
            return (
              <Link key={id} to={`/vocabulary/${id}`} className="flex items-center gap-2 border border-line bg-surface p-2 hover:border-ink">
                <WordIllustration glyph={word.illustration.glyph} palette={word.illustration.palette} size="xs" />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[13px] font-medium text-ink" lang="nl">
                    {word.dutch}
                  </p>
                  <p className="truncate text-[11px] text-muted">{word.english}</p>
                </div>
                <MasteryBadge status={masteryOf(state.srs[id])} showDot={false} className="hidden sm:inline-flex" />
              </Link>
            );
          })}
        </div>
      </section>

      {moduleReview.length ? (
        <section>
          <SectionTitle
            action={
              <Link to="/curriculum/sources" className="font-mono text-[11px] text-muted hover:text-ink">
                All sources →
              </Link>
            }
          >
            Source notes & manual review
          </SectionTitle>
          <ul className="space-y-2">
            {moduleReview.map((item) => (
              <li key={item.id} className="border-l-4 border-warn bg-surface p-3 text-[13px]">
                <p className="flex items-center gap-1.5 font-medium text-ink">
                  <CircleAlert className="h-3.5 w-3.5 text-warn" /> {item.observed}
                </p>
                <p className="mt-1 text-muted">{item.resolution}</p>
                <Badge tone="neutral" className="mt-1.5">
                  {item.kind.replace('-', ' ')}
                </Badge>
              </li>
            ))}
          </ul>
        </section>
      ) : null}
    </div>
  );
}
