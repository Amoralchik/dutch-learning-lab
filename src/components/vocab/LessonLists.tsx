import { useNavigate } from 'react-router-dom';
import { ListChecks, Play } from 'lucide-react';
import { classroomDrill, participlePatterns, specialVerbIds } from '../../content/lessons';
import { createWordList, setListLastPractice, useAppState } from '../../lib/store';
import { launchClassroomDrill } from '../../lib/sessions';
import { Badge, Button, Card, SectionTitle } from '../ui/primitives';

const SPECIAL_VERBS_LIST = 'Speciale verba';

/** Ready-made material from the NT2 1.2 lessons. Opening a list copies it into the learner's own lists. */
export function LessonLists() {
  const navigate = useNavigate();
  const lists = useAppState().wordLists;

  const open = (name: string, wordIds: string[]) => {
    const existing = lists.find((list) => list.name === name);
    if (existing) {
      navigate(`/lists/${existing.id}`);
      return;
    }
    const id = createWordList(name, wordIds);
    setListLastPractice(id, 'perfectum');
    navigate(`/lists/${id}`);
  };

  return (
    <section data-testid="lesson-lists">
      <SectionTitle>From your lessons</SectionTitle>
      <div className="grid gap-3 sm:grid-cols-2">
        <Card className="flex flex-col p-4">
          <div className="flex items-start justify-between gap-2">
            <h3 className="text-[15px] font-semibold text-ink" lang="nl">{SPECIAL_VERBS_LIST}</h3>
            <Badge tone="neutral">{specialVerbIds.length} verbs</Badge>
          </div>
          <p className="mt-1.5 text-[12.5px] leading-relaxed text-muted">
            Every verb with a special participle, from bakken → gebakken to zwemmen → gezwommen.
          </p>
          <div className="mt-auto pt-3">
            <Button size="sm" onClick={() => open(SPECIAL_VERBS_LIST, specialVerbIds)} data-testid="open-special-verbs">
              <ListChecks className="h-3.5 w-3.5" /> Open list
            </Button>
          </div>
        </Card>

        <Card className="flex flex-col p-4">
          <div className="flex items-start justify-between gap-2">
            <h3 className="text-[15px] font-semibold text-ink">Classroom drill</h3>
            <Badge tone="neutral">{classroomDrill.length} exercises</Badge>
          </div>
          <p className="mt-1.5 text-[12.5px] leading-relaxed text-muted">
            The whiteboard exercise: special and regular verbs in the perfectum, each with its own person.
          </p>
          <div className="mt-auto pt-3">
            <Button
              size="sm"
              onClick={() => {
                if (launchClassroomDrill()) navigate('/session');
              }}
              data-testid="start-classroom-drill"
            >
              <Play className="h-3.5 w-3.5" /> Start drill
            </Button>
          </div>
        </Card>
      </div>

      <Card className="mt-3 p-4">
        <h3 className="text-[15px] font-semibold text-ink">Practise one participle pattern</h3>
        <div className="mt-3 flex flex-wrap gap-2">
          {participlePatterns.map((pattern) => (
            <Button
              key={pattern.id}
              size="sm"
              variant="secondary"
              title={pattern.rule}
              onClick={() => open(`Participle: ${pattern.label}`, pattern.verbIds)}
            >
              {pattern.label} <span className="text-faint">{pattern.verbIds.length}</span>
            </Button>
          ))}
        </div>
      </Card>
    </section>
  );
}
