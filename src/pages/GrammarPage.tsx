import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, Search } from 'lucide-react';
import { grammarTopics } from '../content';
import { useAppState } from '../lib/store';
import { accuracyByTopic } from '../lib/stats';
import { grammarPool } from '../engine/exercises';
import { Badge, Button, Card, EmptyState, PageHeader, ProgressBar } from '../components/ui/primitives';

export function GrammarPage() {
  const state = useAppState();
  const [query, setQuery] = useState('');

  const rows = useMemo(
    () =>
      accuracyByTopic(
        state.events,
        Object.fromEntries(grammarTopics.map((topic) => [topic.id, topic.title])),
      ),
    [state.events],
  );

  const filtered = grammarTopics.filter((topic) => {
    const needle = query.trim().toLowerCase();
    if (!needle) return true;
    return (
      topic.title.toLowerCase().includes(needle) ||
      topic.dutchTitle.toLowerCase().includes(needle) ||
      topic.summary.toLowerCase().includes(needle) ||
      topic.tags.some((tag) => tag.includes(needle))
    );
  });

  return (
    <div className="space-y-5">
      <PageHeader
        eyebrow="Reference & drills"
        title="Grammar"
        description="Fourteen topics with the rule, examples, the traps and a practice set generated from the same content as the games."
        actions={
          <Badge tone="neutral" className="px-2.5 py-1">
            {grammarTopics.length} topics
          </Badge>
        }
      />

      <div className="relative max-w-md">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-faint" />
        <input
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search a rule, e.g. inversion or de/het…"
          aria-label="Search grammar topics"
          className="w-full rounded-xl border border-line bg-surface py-2.5 pl-9 pr-3 text-sm text-ink outline-none placeholder:text-faint focus:border-brand/50 focus:ring-2 focus:ring-brand/15"
        />
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          icon={<Search className="h-5 w-5" />}
          title="No topic matches that search"
          description="Try “word order”, “plurals”, “articles”, “modals” or “negation”."
          action={
            <Button variant="secondary" onClick={() => setQuery('')}>
              Clear search
            </Button>
          }
        />
      ) : (
        <div className="grid gap-3 md:grid-cols-2">
          {filtered.map((topic) => {
            const row = rows.find((entry) => entry.key === topic.id);
            const count = grammarPool(topic.id).length;
            return (
              <Card key={topic.id} className="flex flex-col p-4">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <Link to={`/grammar/${topic.id}`} className="group">
                      <h2 className="text-sm font-semibold text-ink group-hover:text-brand">
                        {topic.title}
                      </h2>
                    </Link>
                    <p className="text-[11px] text-faint" lang="nl">
                      {topic.dutchTitle}
                    </p>
                  </div>
                  <Badge tone={topic.level === 'A1' ? 'ok' : 'brand'}>{topic.level}</Badge>
                </div>

                <p className="mt-2 flex-1 text-[12.5px] leading-relaxed text-muted">{topic.summary}</p>

                <div className="mt-2 flex flex-wrap gap-1">
                  {topic.tags.slice(0, 3).map((tag) => (
                    <Badge key={tag} tone="neutral">
                      {tag.replace(/-/g, ' ')}
                    </Badge>
                  ))}
                </div>

                <div className="mt-3 flex items-end justify-between gap-3">
                  <div className="min-w-0 flex-1">
                    {row ? (
                      <>
                        <div className="flex items-center justify-between text-[10.5px] text-faint">
                          <span>{row.attempts} answers</span>
                          <span>{Math.round(row.firstTryAccuracy * 100)}% first try</span>
                        </div>
                        <ProgressBar
                          value={row.firstTryAccuracy * 100}
                          className="mt-1 h-1.5"
                          tone={row.firstTryAccuracy >= 0.7 ? 'ok' : 'brand'}
                          label={`${topic.title} accuracy`}
                        />
                      </>
                    ) : (
                      <p className="text-[10.5px] text-faint">{count} exercises available</p>
                    )}
                  </div>
                  <div className="flex shrink-0 gap-1">
                    <Link
                      to={`/grammar/${topic.id}`}
                      className="inline-flex items-center gap-1 rounded-lg border border-line bg-surface px-2.5 py-1.5 text-[11px] font-medium text-muted transition-colors hover:text-ink"
                    >
                      <BookOpen className="h-3 w-3" /> Read
                    </Link>
                    <Link
                      to={`/grammar/${topic.id}#practice`}
                      className="inline-flex items-center gap-1 rounded-lg bg-brand-soft px-2.5 py-1.5 text-[11px] font-medium text-brand transition-colors hover:brightness-[0.97]"
                    >
                      Practise <ArrowRight className="h-3 w-3" />
                    </Link>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
