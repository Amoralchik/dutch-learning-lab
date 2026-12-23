import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Timer } from 'lucide-react';
import { examFormats } from '../engine/exam';
import { launchExam } from '../lib/sessions';
import { useAppState } from '../lib/store';
import { Button, ButtonLink, Card, PageHeader } from '../components/ui/primitives';
import { VoiceNotice } from '../components/ui/AudioButton';

export function ExamPage() {
  const navigate = useNavigate();
  const state = useAppState();
  const [error, setError] = useState(false);
  const running = state.session && !state.session.finishedAt ? state.session : null;

  return (
    <div className="space-y-5">
      <PageHeader
        eyebrow={`Level ${state.profile.level}`}
        title="Mock exam"
        description="Reading, listening, vocabulary, grammar and writing in one sitting. You see your score per skill at the end."
      />
      <Card className="p-5">
        <ul className="list-disc space-y-1.5 pl-5 text-[13.5px] leading-relaxed text-ink-soft">
          <li>No hints and no feedback until you finish. Only a nearly correct answer asks for your own verdict.</li>
          <li>The clock keeps running if you leave the page. Questions you do not reach count as wrong.</li>
          <li>Your answers count towards your statistics and review schedule, like any other session.</li>
          <li>This is practice material, not an official exam.</li>
        </ul>
      </Card>
      {running ? (
        <div className="flex flex-wrap items-center justify-between gap-3 border-2 border-warn bg-warn-soft p-4 text-[13px] text-ink">
          <span>“{running.title}” is still in progress. Starting an exam replaces it.</span>
          <ButtonLink to="/session" size="sm" variant="secondary">
            Resume it
          </ButtonLink>
        </div>
      ) : null}
      {error ? <p className="text-[13px] text-warn">There are no exam questions for this level yet.</p> : null}
      <div className="grid gap-3 sm:grid-cols-2">
        {examFormats.map((format) => (
          <Card key={format.id} className="flex flex-col p-5">
            <h2 className="font-display text-2xl uppercase text-ink">{format.title}</h2>
            <p className="mb-4 mt-2 flex items-center gap-1.5 text-[13px] text-muted">
              <Timer className="h-4 w-4" /> {format.minutes} minutes ·{' '}
              {format.texts * 3 + format.listening + format.vocabulary + format.grammar + format.writing} questions
            </p>
            <Button
              className="mt-auto self-start"
              data-testid={`start-exam-${format.id}`}
              onClick={() => {
                if (launchExam(format)) navigate('/session');
                else setError(true);
              }}
            >
              Start the clock <ArrowRight className="h-4 w-4" />
            </Button>
          </Card>
        ))}
      </div>
      <VoiceNotice />
    </div>
  );
}
