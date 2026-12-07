import type { ReactNode } from 'react';
import { BookOpen, Info, Link2, TriangleAlert } from 'lucide-react';
import type { Exercise } from '../../content/types';
import { grammarById, vocabularyById } from '../../content';
import { Link } from 'react-router-dom';
import { Modal } from '../ui/Modal';
import { Badge } from '../ui/primitives';

function Section({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="border-b border-line py-3 first:pt-0 last:border-0 last:pb-0">
      <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-faint">{label}</p>
      <div className="mt-1 text-[13.5px] leading-relaxed text-ink-soft">{children}</div>
    </div>
  );
}

export function ExplanationModal({
  exercise,
  open,
  onClose,
}: {
  exercise: Exercise;
  open: boolean;
  onClose: () => void;
}) {
  const explanation = exercise.explanation;
  const topic = exercise.topicId ? grammarById.get(exercise.topicId) : undefined;
  const words = exercise.vocabIds
    .map((id) => vocabularyById.get(id))
    .filter((word): word is NonNullable<typeof word> => Boolean(word))
    .slice(0, 4);

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Why this answer?"
      description="The meaning, the rule and the traps — in plain English."
      size="lg"
    >
      <div className="space-y-0">
        {explanation.meaning ? <Section label="What it means">{explanation.meaning}</Section> : null}
        {explanation.whenToUse ? <Section label="When to use it">{explanation.whenToUse}</Section> : null}
        {explanation.whyCorrect ? <Section label="Why this is correct">{explanation.whyCorrect}</Section> : null}
        {explanation.rule ? (
          <Section label="The rule">
            <span className="inline-flex items-start gap-2">
              <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-teal" />
              {explanation.rule}
            </span>
          </Section>
        ) : null}
        {explanation.commonMistakes?.length ? (
          <Section label="Common mistakes">
            <ul className="space-y-1.5">
              {explanation.commonMistakes.map((mistake, index) => (
                <li key={index} className="flex gap-2">
                  <TriangleAlert className="mt-0.5 h-3.5 w-3.5 shrink-0 text-warn" />
                  <span>{mistake}</span>
                </li>
              ))}
            </ul>
          </Section>
        ) : null}
        {explanation.exceptions?.length ? (
          <Section label="Exceptions">
            <ul className="list-disc space-y-1 pl-4">
              {explanation.exceptions.map((exception, index) => (
                <li key={index}>{exception}</li>
              ))}
            </ul>
          </Section>
        ) : null}
        {explanation.similar?.length ? (
          <Section label="Related words">
            <div className="flex flex-wrap gap-1.5">
              {explanation.similar.map((item, index) => (
                <Badge key={index} tone="neutral">
                  {item}
                </Badge>
              ))}
            </div>
          </Section>
        ) : null}
        {explanation.opposites?.length ? (
          <Section label="Opposites">
            <div className="flex flex-wrap gap-1.5">
              {explanation.opposites.map((item, index) => (
                <Badge key={index} tone="violet">
                  {item}
                </Badge>
              ))}
            </div>
          </Section>
        ) : null}
        {explanation.everyday ? (
          <Section label="In everyday conversation">{explanation.everyday}</Section>
        ) : null}

        {topic ? (
          <Section label="Grammar behind it">
            <div className="rounded-xl border border-line bg-surface-2 p-3">
              <div className="flex items-center justify-between gap-2">
                <p className="text-sm font-semibold text-ink">{topic.title}</p>
                <Badge tone="blue">{topic.level}</Badge>
              </div>
              <p className="mt-1 text-[13px] text-muted">{topic.summary}</p>
              <Link
                to={`/grammar/${topic.id}`}
                className="mt-2 inline-flex items-center gap-1 text-xs font-medium text-brand hover:underline"
              >
                <BookOpen className="h-3.5 w-3.5" /> Read the full topic
              </Link>
            </div>
          </Section>
        ) : null}

        {words.length ? (
          <Section label="Words in this exercise">
            <ul className="divide-y divide-line">
              {words.map((word) => (
                <li key={word.id} className="flex items-center justify-between gap-3 py-1.5">
                  <span>
                    <span className="font-medium text-ink">{word.dutch}</span>
                    <span className="text-muted"> — {word.english}</span>
                  </span>
                  <Link
                    to={`/vocabulary/${word.id}`}
                    className="inline-flex items-center gap-1 text-[11px] text-muted hover:text-brand"
                  >
                    <Link2 className="h-3 w-3" /> Open
                  </Link>
                </li>
              ))}
            </ul>
          </Section>
        ) : null}
      </div>
    </Modal>
  );
}
