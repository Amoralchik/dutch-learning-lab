import { useMemo } from 'react';
import { Link, Navigate, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, BookOpen, Headphones } from 'lucide-react';
import { readingAudio, readingById, readingTexts } from '../content/reading';
import { passageExercises } from '../engine/exercises';
import { launchReadingSession } from '../lib/sessions';
import { useAppState } from '../lib/store';
import { AudioButton, VoiceNotice } from '../components/ui/AudioButton';
import { Badge, Button, Card, PageHeader } from '../components/ui/primitives';
import { ReadingPassage } from '../components/reading/ReadingPassage';

/** Exercise ids answered correctly without a retry. */
function useSolved(): Set<string> {
  const { events } = useAppState();
  return useMemo(() => new Set(events.filter((event) => event.firstTryCorrect).map((event) => event.exerciseId)), [events]);
}

export function ReadingPage() {
  const solved = useSolved();
  return (
    <div className="space-y-5">
      <PageHeader
        eyebrow="Practice"
        title="Reading"
        description="Short texts and dialogues. Read with word-by-word help, or keep the text hidden and use it for listening."
      />
      <div className="grid gap-3 sm:grid-cols-2">
        {readingTexts.map((text) => {
          const done = passageExercises(text, 'read').filter((exercise) => solved.has(exercise.id)).length;
          return (
            <Link key={text.id} to={`/reading/${text.id}`} className="group block">
              <Card className="flex h-full items-start gap-3 p-4 transition-colors group-hover:border-ink">
                <span aria-hidden className="text-3xl leading-none">
                  {text.glyph}
                </span>
                <div className="min-w-0 flex-1">
                  <h2 className="text-[15px] font-semibold text-ink" lang="nl">
                    {text.title}
                  </h2>
                  <p className="text-[12.5px] text-muted">{text.english}</p>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    <Badge>{text.level}</Badge>
                    <Badge>{text.kind}</Badge>
                    <Badge tone={done === text.questions.length ? 'ok' : 'neutral'}>
                      {done}/{text.questions.length} questions
                    </Badge>
                  </div>
                </div>
              </Card>
            </Link>
          );
        })}
      </div>
    </div>
  );
}

export function ReadingTextPage() {
  const { textId } = useParams<{ textId: string }>();
  const navigate = useNavigate();
  const text = textId ? readingById.get(textId) : undefined;
  if (!text) return <Navigate to="/reading" replace />;

  const start = (mode: 'read' | 'listen') => {
    if (launchReadingSession(text.id, mode)) navigate('/session');
  };

  return (
    <div className="space-y-5">
      <Link to="/reading" className="inline-flex items-center gap-1 text-[12px] text-muted hover:text-ink">
        <ArrowLeft className="h-3.5 w-3.5" /> Reading
      </Link>
      <PageHeader
        eyebrow={`${text.level} · ${text.kind}`}
        title={text.title}
        description={text.english}
        actions={<AudioButton text={readingAudio(text)} label="Play the whole text" size="md" />}
      />
      <VoiceNotice />
      <Card className="p-5 sm:p-6">
        <ReadingPassage key={text.id} text={text} />
      </Card>
      <div className="flex flex-wrap gap-2">
        <Button size="lg" onClick={() => start('read')} data-testid="start-reading">
          <BookOpen className="h-4 w-4" /> Answer {text.questions.length} questions
        </Button>
        <Button size="lg" variant="secondary" onClick={() => start('listen')}>
          <Headphones className="h-4 w-4" /> Same questions, only listening
        </Button>
      </div>
    </div>
  );
}
