import { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { BookOpen, Search, SlidersHorizontal, X } from 'lucide-react';
import type { CategoryId } from '../content/types';
import { allVocabulary, vocabularyById } from '../content';
import { categories, categoryLabel } from '../content/categories';
import { useAppState } from '../lib/store';
import { masteryMeta, masteryOf, masteryOrder, type MasteryStatus } from '../lib/progress';
import { cn } from '../lib/utils';
import { Badge, Button, Card, EmptyState, PageHeader } from '../components/ui/primitives';
import { Segmented } from '../components/ui/Segmented';
import { WordIllustration } from '../components/vocab/WordIllustration';
import { MasteryBadge } from '../components/vocab/MasteryBadge';

type StatusFilter = MasteryStatus | 'all';
type LevelFilter = 'all' | 'A1' | 'A2';

export function VocabularyPage() {
  const state = useAppState();
  const [params, setParams] = useSearchParams();
  const initialCategory = (params.get('category') as CategoryId | null) ?? 'all';
  const [query, setQuery] = useState('');
  const [status, setStatus] = useState<StatusFilter>('all');
  const [level, setLevel] = useState<LevelFilter>('all');
  const [category, setCategory] = useState<CategoryId | 'all'>(
    categories.some((entry) => entry.id === initialCategory) ? initialCategory : 'all',
  );
  const [showFilters, setShowFilters] = useState(false);

  const counts = useMemo(() => {
    const map = new Map<CategoryId, number>();
    for (const word of allVocabulary) {
      map.set(word.category, (map.get(word.category) ?? 0) + 1);
    }
    return map;
  }, []);

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return allVocabulary.filter((word) => {
      if (category !== 'all' && word.category !== category) return false;
      if (level !== 'all' && word.level !== level) return false;
      if (status !== 'all' && masteryOf(state.srs[word.id]) !== status) return false;
      if (!needle) return true;
      return (
        word.dutch.toLowerCase().includes(needle) ||
        word.english.toLowerCase().includes(needle) ||
        word.example.nl.toLowerCase().includes(needle) ||
        word.lemma.toLowerCase().includes(needle)
      );
    });
  }, [query, category, level, status, state.srs]);

  const activeFilters =
    (category !== 'all' ? 1 : 0) + (level !== 'all' ? 1 : 0) + (status !== 'all' ? 1 : 0);

  const setCategoryAndParams = (next: CategoryId | 'all') => {
    setCategory(next);
    const updated = new URLSearchParams(params);
    if (next === 'all') updated.delete('category');
    else updated.set('category', next);
    setParams(updated, { replace: true });
  };

  const clearFilters = () => {
    setQuery('');
    setStatus('all');
    setLevel('all');
    setCategoryAndParams('all');
  };

  return (
    <div className="space-y-5">
      <PageHeader
        eyebrow="Reference"
        title="Vocabulary"
        description="Every word carries its article, plural, illustration, example sentence and its real practice history. Nothing here is decorative."
        actions={
          <Badge tone="neutral" className="px-2.5 py-1">
            {allVocabulary.length} entries
          </Badge>
        }
      />

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-faint" />
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search Dutch, English or an example sentence…"
            aria-label="Search vocabulary"
            className="w-full rounded-xl border border-line bg-surface py-2.5 pl-9 pr-9 text-sm text-ink outline-none transition-colors placeholder:text-faint focus:border-brand/50 focus:ring-2 focus:ring-brand/15"
          />
          {query ? (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Clear search"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-1 text-faint hover:text-ink"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          ) : null}
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant="secondary"
            onClick={() => setShowFilters((value) => !value)}
            aria-expanded={showFilters}
            className="gap-2"
          >
            <SlidersHorizontal className="h-4 w-4" />
            Filters{activeFilters ? ` (${activeFilters})` : ''}
          </Button>
          {activeFilters || query ? (
            <Button variant="ghost" onClick={clearFilters}>
              Reset
            </Button>
          ) : null}
        </div>
      </div>

      <div className="no-scrollbar -mx-1 flex gap-1.5 overflow-x-auto px-1 pb-1">
        <button
          type="button"
          onClick={() => setCategoryAndParams('all')}
          className={cn(
            'shrink-0 rounded-full border px-3 py-1.5 text-[12px] font-medium transition-colors',
            category === 'all'
              ? 'border-brand/40 bg-brand-soft text-brand'
              : 'border-line bg-surface text-muted hover:text-ink',
          )}
        >
          All · {allVocabulary.length}
        </button>
        {categories.map((entry) => (
          <button
            key={entry.id}
            type="button"
            onClick={() => setCategoryAndParams(entry.id)}
            className={cn(
              'shrink-0 rounded-full border px-3 py-1.5 text-[12px] font-medium transition-colors',
              category === entry.id
                ? 'border-brand/40 bg-brand-soft text-brand'
                : 'border-line bg-surface text-muted hover:text-ink',
            )}
          >
            <span aria-hidden className="mr-1">
              {entry.glyph}
            </span>
            {entry.label.split(' ')[0]} · {counts.get(entry.id) ?? 0}
          </button>
        ))}
      </div>

      {showFilters ? (
        <Card className="flex flex-col gap-4 p-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="mb-1.5 text-[10px] font-semibold uppercase tracking-wider text-faint">Level</p>
            <Segmented
              label="Filter by level"
              size="sm"
              value={level}
              onChange={setLevel}
              options={[
                { value: 'all', label: 'All' },
                { value: 'A1', label: 'A1' },
                { value: 'A2', label: 'A2' },
              ]}
            />
          </div>
          <div>
            <p className="mb-1.5 text-[10px] font-semibold uppercase tracking-wider text-faint">
              Mastery
            </p>
            <Segmented
              label="Filter by mastery"
              size="sm"
              value={status}
              onChange={setStatus}
              options={[
                { value: 'all', label: 'All' },
                ...masteryOrder.map((entry) => ({
                  value: entry,
                  label: masteryMeta(entry).label,
                  hint: masteryMeta(entry).description,
                })),
              ]}
            />
          </div>
        </Card>
      ) : null}

      <p className="text-[12px] text-muted">
        Showing <span className="font-semibold text-ink">{filtered.length}</span> of{' '}
        {allVocabulary.length} entries
        {category !== 'all' ? ` in ${categoryLabel(category)}` : ''}.
      </p>

      {filtered.length === 0 ? (
        <EmptyState
          icon={<Search className="h-5 w-5" />}
          title="No words match these filters"
          description="Try a shorter search, another category, or reset the filters. The library grows by editing the content files, not the UI."
          action={
            <Button variant="secondary" onClick={clearFilters}>
              Reset filters
            </Button>
          }
        />
      ) : (
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {filtered.map((word) => {
            const card = state.srs[word.id];
            const status = masteryOf(card);
            return (
              <Link
                key={word.id}
                to={`/vocabulary/${word.id}`}
                className="group flex items-start gap-3 rounded-2xl border border-line bg-surface p-3.5 shadow-soft transition-all hover:-translate-y-0.5 hover:border-line-strong hover:shadow-lift"
              >
                <WordIllustration
                  glyph={word.illustration.glyph}
                  palette={word.illustration.palette}
                  size="sm"
                />
                <div className="min-w-0 flex-1">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <h2 className="truncate text-[14px] font-semibold text-ink" lang="nl">
                        {word.dutch}
                      </h2>
                      <p className="truncate text-[12px] text-muted">{word.english}</p>
                    </div>
                    <Badge tone="neutral">{word.level}</Badge>
                  </div>
                  <div className="mt-2 flex flex-wrap items-center gap-1.5">
                    <MasteryBadge status={status} />
                    {word.article ? (
                      <Badge tone={word.article === 'de' ? 'blue' : 'violet'}>{word.article}</Badge>
                    ) : null}
                    {word.verb ? <Badge tone="teal">verb</Badge> : null}
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      )}

      <div className="flex items-center justify-center gap-2 pt-2 text-[11px] text-faint">
        <BookOpen className="h-3.5 w-3.5" />
        {vocabularyById.size} unique words · {categories.length} categories
      </div>
    </div>
  );
}
