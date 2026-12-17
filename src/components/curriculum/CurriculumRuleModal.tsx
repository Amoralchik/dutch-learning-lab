import { useEffect, useState } from 'react';
import { ArrowLeft, CheckCircle2 } from 'lucide-react';
import type { Exercise } from '../../content/types';
import { ruleById, type CurriculumRule } from '../../content/curriculum';
import { Modal } from '../ui/Modal';
import { RuleExplainer } from './RuleExplainer';

/**
 * The rule behind a curriculum exercise. Before answering it shows the rule
 * only; afterwards it also says why this particular answer is right.
 */
export function CurriculumRuleModal({
  exercise,
  rule,
  submitted,
  open,
  onClose,
}: {
  exercise: Exercise;
  rule: CurriculumRule;
  submitted: boolean;
  open: boolean;
  onClose: () => void;
}) {
  const [shown, setShown] = useState<CurriculumRule>(rule);
  useEffect(() => setShown(rule), [rule, open]);
  const why = exercise.explanation.whyCorrect;

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={submitted ? 'Why this answer?' : 'The rule'}
      description={submitted ? undefined : 'Opening the rule before you answer counts as guided help (max 60 pts).'}
      size="lg"
    >
      {submitted && why && shown.id === rule.id ? (
        <div className="mb-4 flex gap-2 border-2 border-ok bg-ok-soft p-3 text-[14px] text-ink">
          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-ok" />
          <span lang="nl">{why}</span>
        </div>
      ) : null}
      {shown.id !== rule.id ? (
        <button
          type="button"
          onClick={() => setShown(rule)}
          className="mb-3 inline-flex items-center gap-1 font-mono text-[11px] text-muted hover:text-ink"
        >
          <ArrowLeft className="h-3 w-3" /> Back to {rule.title}
        </button>
      ) : null}
      <RuleExplainer
        key={shown.id}
        rule={shown}
        initiallyOpen={submitted ? ['rule', 'how', 'mistakes'] : ['rule', 'how']}
        onRelated={(id) => {
          const next = ruleById.get(id);
          if (next) setShown(next);
        }}
      />
    </Modal>
  );
}
