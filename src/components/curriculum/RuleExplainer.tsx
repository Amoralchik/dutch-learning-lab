import { useState, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import {
  BookMarked,
  ChevronDown,
  CircleAlert,
  Hammer,
  Lightbulb,
  Link2,
  ListOrdered,
  MessageSquareQuote,
  Shuffle,
} from 'lucide-react';
import { grammarById } from '../../content';
import { ruleById, type CurriculumRule } from '../../content/curriculum';
import { difficultyLabels } from '../../engine/curriculum';
import { cn } from '../../lib/utils';
import { AudioButton } from '../ui/AudioButton';
import { Badge } from '../ui/primitives';
import { SourceTag } from './SourceTag';

type SectionId = 'rule' | 'when' | 'how' | 'examples' | 'mistakes' | 'exceptions' | 'related';

function Section({
  id,
  icon,
  title,
  open,
  onToggle,
  children,
}: {
  id: SectionId;
  icon: ReactNode;
  title: string;
  open: boolean;
  onToggle: (id: SectionId) => void;
  children: ReactNode;
}) {
  return (
    <div className="border-b border-line last:border-b-0">
      <button
        type="button"
        onClick={() => onToggle(id)}
        aria-expanded={open}
        className="flex w-full items-center gap-2 py-2.5 text-left transition-colors hover:text-brand"
      >
        <span className="text-brand">{icon}</span>
        <span className="label-mono flex-1 text-ink">{title}</span>
        <ChevronDown className={cn('h-4 w-4 text-faint transition-transform', open && 'rotate-180')} />
      </button>
      {open ? <div className="pb-3 pl-6 text-[14px] leading-relaxed text-ink-soft animate-rise">{children}</div> : null}
    </div>
  );
}

/**
 * Expandable explanation of one curriculum rule: rule, when, how, examples,
 * common mistakes, exceptions and related topics.
 */
export function RuleExplainer({
  rule,
  initiallyOpen = ['rule'],
  showHeader = true,
  onRelated,
}: {
  rule: CurriculumRule;
  initiallyOpen?: SectionId[];
  showHeader?: boolean;
  /** Called instead of navigating when a related rule is clicked (e.g. inside a modal). */
  onRelated?: (ruleId: string) => void;
}) {
  const [open, setOpen] = useState<Set<SectionId>>(new Set(initiallyOpen));
  const toggle = (id: SectionId) =>
    setOpen((current) => {
      const next = new Set(current);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  const e = rule.explanation;
  const allOpen = open.size === 7;

  return (
    <div>
      {showHeader ? (
        <div className="mb-2 flex flex-wrap items-start justify-between gap-2">
          <div className="min-w-0">
            <p className="label-mono text-faint" lang="nl">
              {rule.dutchTerm}
            </p>
            <h3 className="mt-0.5 text-[16px] font-semibold text-ink">{rule.title}</h3>
          </div>
          <div className="flex flex-wrap items-center gap-1.5">
            <Badge tone="neutral">{difficultyLabels[rule.difficulty]}</Badge>
            <SourceTag source={rule.source} />
          </div>
        </div>
      ) : null}
      <p className="text-[14px] leading-relaxed text-ink" lang="nl">
        {rule.summary}
      </p>
      {rule.reviewNote ? (
        <p className="mt-2 flex gap-1.5 border-l-2 border-warn bg-warn-soft px-2 py-1 text-[12px] text-ink-soft">
          <CircleAlert className="mt-0.5 h-3.5 w-3.5 shrink-0 text-warn" /> {rule.reviewNote}
        </p>
      ) : null}
      <div className="mt-2 flex justify-end">
        <button
          type="button"
          className="font-mono text-[11px] text-muted underline-offset-2 hover:text-ink hover:underline"
          onClick={() =>
            setOpen(allOpen ? new Set() : new Set<SectionId>(['rule', 'when', 'how', 'examples', 'mistakes', 'exceptions', 'related']))
          }
        >
          {allOpen ? 'Collapse all' : 'Expand all'}
        </button>
      </div>
      <div className="mt-1 border-t border-line">
        <Section id="rule" icon={<BookMarked className="h-3.5 w-3.5" />} title="Rule" open={open.has('rule')} onToggle={toggle}>
          {e.rule}
        </Section>
        <Section id="when" icon={<Lightbulb className="h-3.5 w-3.5" />} title="When to use it" open={open.has('when')} onToggle={toggle}>
          {e.whenToUse}
        </Section>
        <Section id="how" icon={<Hammer className="h-3.5 w-3.5" />} title="How to construct it" open={open.has('how')} onToggle={toggle}>
          <ol className="list-decimal space-y-1 pl-4">
            {e.howToConstruct.map((step) => (
              <li key={step} lang="nl">
                {step}
              </li>
            ))}
          </ol>
        </Section>
        <Section id="examples" icon={<MessageSquareQuote className="h-3.5 w-3.5" />} title={`Examples (${e.examples.length})`} open={open.has('examples')} onToggle={toggle}>
          <ul className="space-y-2">
            {e.examples.map((example) => (
              <li key={example.nl} className="flex items-start gap-2">
                <AudioButton text={example.nl} label={`Play: ${example.nl}`} size="sm" variant="ghost" />
                <div className="min-w-0">
                  <p className="font-medium text-ink" lang="nl">
                    {example.nl}
                  </p>
                  <p className="text-[12.5px] text-muted">{example.en}</p>
                  {example.note ? <p className="text-[12px] text-faint">{example.note}</p> : null}
                </div>
              </li>
            ))}
          </ul>
        </Section>
        <Section id="mistakes" icon={<CircleAlert className="h-3.5 w-3.5" />} title="Common mistakes" open={open.has('mistakes')} onToggle={toggle}>
          <ul className="space-y-1">
            {e.commonMistakes.map((mistake) => (
              <li key={mistake}>✗ {mistake}</li>
            ))}
          </ul>
        </Section>
        <Section id="exceptions" icon={<Shuffle className="h-3.5 w-3.5" />} title="Exceptions" open={open.has('exceptions')} onToggle={toggle}>
          {e.exceptions.length ? (
            <ul className="space-y-1">
              {e.exceptions.map((exception) => (
                <li key={exception}>• {exception}</li>
              ))}
            </ul>
          ) : (
            <p className="text-muted">No exceptions at this level.</p>
          )}
        </Section>
        <Section id="related" icon={<Link2 className="h-3.5 w-3.5" />} title="Related topics" open={open.has('related')} onToggle={toggle}>
          <div className="flex flex-wrap gap-1.5">
            {e.relatedRuleIds.map((id) => {
              const related = ruleById.get(id);
              if (!related) return null;
              return onRelated ? (
                <button key={id} type="button" onClick={() => onRelated(id)} className="border border-line px-2 py-1 text-[12px] hover:border-ink">
                  {related.title}
                </button>
              ) : (
                <Link key={id} to={`/curriculum/${related.moduleId}#${id}`} className="border border-line px-2 py-1 text-[12px] hover:border-ink">
                  {related.title}
                </Link>
              );
            })}
            {(e.grammarTopicIds ?? []).map((id) => {
              const topic = grammarById.get(id);
              return topic ? (
                <Link key={id} to={`/grammar/${id}`} className="inline-flex items-center gap-1 border border-dashed border-line px-2 py-1 text-[12px] hover:border-ink">
                  <ListOrdered className="h-3 w-3" /> {topic.title}
                </Link>
              ) : null;
            })}
          </div>
        </Section>
      </div>
    </div>
  );
}
