import { Link } from 'react-router-dom';
import { ArrowLeft, BookOpenCheck, CircleAlert, Sparkles } from 'lucide-react';
import { moduleById, reviewItems, sourceLabel } from '../content/curriculum';
import { WORKBOOK_TITLE } from '../content/curriculum/types';
import {
  PATTERNS_INTRO,
  perfectumTable,
  printedPatterns,
  specialVerbList,
  whiteboardDrill,
} from '../content/curriculum/workbook';
import { curriculumSummary } from '../engine/curriculum';
import { Badge, Card, PageHeader, SectionTitle } from '../components/ui/primitives';

const kindTone = {
  handwriting: 'warn',
  'printed-inconsistency': 'blue',
  'missing-source': 'neutral',
  unclear: 'violet',
} as const;

export function CurriculumSourcesPage() {
  const summary = curriculumSummary();
  return (
    <div className="space-y-8">
      <Link to="/curriculum" className="inline-flex items-center gap-1 font-mono text-[11px] uppercase text-muted hover:text-ink">
        <ArrowLeft className="h-3.5 w-3.5" /> Curriculum
      </Link>
      <PageHeader
        eyebrow={WORKBOOK_TITLE}
        title="Sources & review"
        description="What was transcribed from the workbook, what the app wrote itself, and every point that needs a human check. Handwritten answers on the photos were never copied as truth: they were checked against the printed columns."
      />

      <section>
        <SectionTitle>Where the exercises come from</SectionTitle>
        <div className="overflow-x-auto border border-line bg-surface">
          <table className="w-full min-w-[480px] text-[13px]">
            <thead>
              <tr className="border-b border-line text-left">
                <th className="label-mono p-2 text-faint">Module</th>
                <th className="label-mono p-2 text-right text-faint">Exercises</th>
                <th className="label-mono p-2 text-right text-faint">
                  <BookOpenCheck className="mr-1 inline h-3 w-3" />
                  Workbook
                </th>
                <th className="label-mono p-2 text-right text-faint">
                  <Sparkles className="mr-1 inline h-3 w-3" />
                  Generated
                </th>
              </tr>
            </thead>
            <tbody>
              {summary.map((row) => (
                <tr key={row.module.id} className="border-b border-line last:border-0">
                  <td className="p-2">
                    <Link to={`/curriculum/${row.module.id}`} className="font-medium text-ink hover:text-brand">
                      {row.module.title}
                    </Link>
                  </td>
                  <td className="p-2 text-right tabular-nums">{row.exercises}</td>
                  <td className="p-2 text-right tabular-nums text-teal">{row.workbook}</td>
                  <td className="p-2 text-right tabular-nums">{row.exercises - row.workbook}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section>
        <SectionTitle>Manual review ({reviewItems.length})</SectionTitle>
        <ul className="space-y-2">
          {reviewItems.map((item) => (
            <li key={item.id} className="border border-line bg-surface p-3" data-testid="review-item">
              <div className="flex flex-wrap items-center gap-1.5">
                <Badge tone={kindTone[item.kind]}>{item.kind.replace('-', ' ')}</Badge>
                <Badge tone="neutral">{moduleById.get(item.moduleId)?.title}</Badge>
                <span className="font-mono text-[10.5px] text-faint">
                  {item.source.type === 'workbook' ? sourceLabel(item.source) : 'No source'}
                </span>
              </div>
              <p className="mt-1.5 flex gap-1.5 text-[13.5px] text-ink">
                <CircleAlert className="mt-0.5 h-3.5 w-3.5 shrink-0 text-warn" /> {item.observed}
              </p>
              <p className="mt-1 pl-5 text-[13px] text-muted">→ {item.resolution}</p>
            </li>
          ))}
        </ul>
      </section>

      <section>
        <SectionTitle>Transcription · Lijst speciale verba (54)</SectionTitle>
        <Card className="p-3">
          <ol className="grid gap-x-6 gap-y-0.5 text-[13px] sm:grid-cols-2 lg:grid-cols-3" lang="nl">
            {specialVerbList.map((entry) => (
              <li key={entry.nr} className="flex gap-2 border-b border-dashed border-line py-1">
                <span className="w-6 shrink-0 font-mono text-[11px] text-faint tabular-nums">{entry.nr}.</span>
                <span className="flex-1">
                  {entry.infinitive} → <strong className="text-ink">{entry.participle}</strong>
                </span>
                <span className="font-mono text-[11px] text-muted">({entry.auxiliary})</span>
              </li>
            ))}
          </ol>
        </Card>
      </section>

      <section>
        <SectionTitle>Transcription · 4. Het participium van speciale verba</SectionTitle>
        <Card className="p-3">
          <p className="mb-3 text-[13px] italic text-ink-soft" lang="nl">
            “{PATTERNS_INTRO}” — Dit kan je een beetje helpen:
          </p>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3" lang="nl">
            {printedPatterns.map((pattern) => (
              <div key={pattern.id} className="border border-line p-2">
                <p className="label-mono mb-1 text-ink">{pattern.heading}</p>
                <ul className="text-[13px] text-ink-soft">
                  {pattern.verbs.map((verb) => (
                    <li key={verb}>
                      {verb} → {specialVerbList.find((entry) => entry.infinitive === verb)?.participle}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Card>
      </section>

      <section>
        <SectionTitle>Transcription · Presens → perfectum (p. 14–15, nr. 9–24)</SectionTitle>
        <div className="overflow-x-auto border border-line bg-surface">
          <table className="w-full min-w-[560px] text-[13px]" lang="nl">
            <tbody>
              {perfectumTable.map((row) => (
                <tr key={row.nr} className="border-b border-line align-top last:border-0">
                  <td className="w-10 p-2 font-mono text-[11px] text-faint">{row.nr}.</td>
                  <td className="w-32 p-2">
                    <strong>{row.infinitive}</strong>
                    <br />
                    <span className="text-muted">
                      ({row.auxiliary}) {row.participle}
                    </span>
                  </td>
                  <td className="p-2">
                    <p>Presens: {row.presens}</p>
                    <p className="text-muted">Perfectum: {row.perfectumFrame}</p>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section>
        <SectionTitle>Transcription · Klasoefening op het bord</SectionTitle>
        <Card className="p-3">
          <ol className="grid gap-1 text-[13px] sm:grid-cols-2 lg:grid-cols-3" lang="nl">
            {whiteboardDrill.map((item) => (
              <li key={item.nr} className="flex gap-2">
                <span className="w-6 font-mono text-[11px] text-faint">{item.nr}.</span>
                {item.infinitive} <span className="text-muted">({item.pronoun})</span>
              </li>
            ))}
          </ol>
        </Card>
      </section>
    </div>
  );
}
