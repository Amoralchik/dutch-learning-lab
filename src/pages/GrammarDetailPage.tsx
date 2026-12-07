import { useMemo, useState } from 'react';
import { Link, Navigate, useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  MessageSquareQuote,
  TriangleAlert,
} from 'lucide-react';
import { grammarById, vocabularyById } from '../content';
import { useAppState } from '../lib/store';
import { accuracyByTopic } from '../lib/stats';
import { grammarPool } from '../engine/exercises';
import { launchTopicSession } from '../lib/sessions';
import {
  Badge,
  Button,
  Card,
  ProgressBar,
  SectionTitle,
} from '../components/ui/primitives';
import { AudioButton } from '../components/ui/AudioButton';

export function GrammarDetailPage() {
  const { topicId } = useParams<{ topicId: string }>();
  const topic = topicId ? grammarById.get(topicId) : undefined;
  if (!topic) return <Navigate to="/grammar" replace />;
  return <GrammarDetail topic={topic} />;
}

function GrammarDetail({ topic }: { topic: NonNullable<ReturnType<typeof grammarById.get>> }) {
  const state = useAppState();
  const navigate = useNavigate();
  const [error, setError] = useState<string | null>(null);

  const row = useMemo(
    () =>
      accuracyByTopic(state.events, {
        [topic.id]: topic.title,
      }).find((entry) => entry.key === topic.id),
    [state.events, topic.id, topic.title],
  );

  const exercises = grammarPool(topic.id);

  const practise = () => {
    const session = launchTopicSession(topic.id);
    if (!session) {
      setError('This topic has no practice exercises yet.');
      return;
    }
    navigate('/session');
  };

  return (
    <div className="mx-auto max-w-3xl space-y-5">
      <Link
        to="/grammar"
        className="inline-flex items-center gap-1 text-[12px] font-medium text-muted transition-colors hover:text-ink"
      >
        <ArrowLeft className="h-3.5 w-3.5" /> Grammar
      </Link>

      <Card className="p-5 sm:p-6">
        <div className="flex flex-wrap items-center gap-2">
          <Badge tone={topic.level === 'A1' ? 'ok' : 'brand'}>{topic.level}</Badge>
          {topic.tags.map((tag) => (
            <Badge key={tag} tone="neutral">
              {tag.replace(/-/g, ' ')}
            </Badge>
          ))}
        </div>
        <h1 className="mt-3 text-2xl font-semibold tracking-tight text-ink">{topic.title}</h1>
        <p className="text-[13px] text-faint" lang="nl">
          {topic.dutchTitle}
        </p>
        <p className="mt-3 text-[13.5px] leading-relaxed text-muted">{topic.summary}</p>

        <div className="mt-4 flex flex-wrap items-center gap-3">
          <Button onClick={practise} disabled={!exercises.length}>
            Practise this topic <ArrowRight className="h-4 w-4" />
          </Button>
          <span className="text-[11px] text-faint">
            {exercises.length} exercises · {state.settings.sessionLength} per session
          </span>
        </div>
        {error ? <p className="mt-2 text-[12px] text-warn">{error}</p> : null}

        {row ? (
          <div className="mt-4 rounded-xl border border-line bg-surface-2 p-3">
            <div className="flex items-center justify-between text-[11px] text-muted">
              <span>Your accuracy on this topic</span>
              <span className="font-semibold text-ink tabular-nums">
                {Math.round(row.firstTryAccuracy * 100)}% first try · {Math.round(row.finalAccuracy * 100)}% final
              </span>
            </div>
            <ProgressBar
              value={row.firstTryAccuracy * 100}
              className="mt-2 h-1.5"
              tone={row.firstTryAccuracy >= 0.7 ? 'ok' : 'brand'}
              label="Topic accuracy"
            />
            <p className="mt-1.5 text-[10.5px] text-faint">{row.attempts} answers recorded</p>
          </div>
        ) : (
          <p className="mt-3 text-[11px] text-faint">
            No attempts yet — your accuracy will appear here after the first drill.
          </p>
        )}
      </Card>

      <div className="space-y-4">
        {topic.sections.map((section, index) => (
          <Card key={section.heading} className="p-5">
            <div className="flex items-start gap-3">
              <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-surface-3 text-[11px] font-semibold text-muted">
                {index + 1}
              </span>
              <div className="min-w-0">
                <h2 className="text-sm font-semibold text-ink">{section.heading}</h2>
                <p className="mt-1.5 text-[13.5px] leading-relaxed text-ink-soft">{section.body}</p>

                {section.examples?.length ? (
                  <ul className="mt-3 space-y-2">
                    {section.examples.map((example) => (
                      <li
                        key={`${example.nl}-${example.en}`}
                        className="rounded-xl border border-line bg-surface-2 px-3 py-2"
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div className="min-w-0">
                            <p className="text-[13.5px] font-medium text-ink" lang="nl">
                              {example.nl}
                            </p>
                            <p className="text-[12px] text-muted">{example.en}</p>
                          </div>
                          <AudioButton
                            text={example.nl}
                            label="Play example"
                            variant="ghost"
                            size="sm"
                            className="shrink-0 px-1.5"
                          />
                        </div>
                        {example.note ? (
                          <p className="mt-1 inline-flex items-start gap-1.5 text-[11px] text-faint">
                            <MessageSquareQuote className="mt-0.5 h-3 w-3 shrink-0" />
                            {example.note}
                          </p>
                        ) : null}
                      </li>
                    ))}
                  </ul>
                ) : null}
              </div>
            </div>
          </Card>
        ))}
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {topic.rules?.length ? (
          <Card className="p-5">
            <SectionTitle>Rules to remember</SectionTitle>
            <ul className="space-y-2">
              {topic.rules.map((rule, index) => (
                <li key={index} className="flex gap-2 text-[12.5px] leading-relaxed text-ink-soft">
                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-ok" />
                  {rule}
                </li>
              ))}
            </ul>
          </Card>
        ) : null}

        {topic.commonMistakes?.length ? (
          <Card className="p-5">
            <SectionTitle>Common mistakes</SectionTitle>
            <ul className="space-y-2">
              {topic.commonMistakes.map((mistake, index) => (
                <li key={index} className="flex gap-2 text-[12.5px] leading-relaxed text-ink-soft">
                  <TriangleAlert className="mt-0.5 h-3.5 w-3.5 shrink-0 text-warn" />
                  {mistake}
                </li>
              ))}
            </ul>
          </Card>
        ) : null}
      </div>

      <Card className="p-5" id="practice">
        <SectionTitle>Vocabulary linked to this topic</SectionTitle>
        {topic.relatedVocab?.length ? (
          <div className="flex flex-wrap gap-1.5">
            {topic.relatedVocab
              .map((id) => vocabularyById.get(id))
              .filter((word): word is NonNullable<typeof word> => Boolean(word))
              .map((word) => (
                <Link key={word.id} to={`/vocabulary/${word.id}`}>
                  <Badge tone="brand">
                    {word.dutch} · {word.english}
                  </Badge>
                </Link>
              ))}
          </div>
        ) : (
          <p className="text-[12.5px] text-muted">No linked vocabulary for this topic.</p>
        )}

        <div className="mt-4 flex flex-wrap items-center gap-2">
          <Button onClick={practise} disabled={!exercises.length}>
            <BookOpen className="h-4 w-4" /> Start a drill
          </Button>
          <Link to="/learn" className="text-[12px] text-brand hover:underline">
            Or pick a game
          </Link>
        </div>
      </Card>
    </div>
  );
}
