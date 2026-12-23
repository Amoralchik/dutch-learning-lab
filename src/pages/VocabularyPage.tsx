import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { BookOpen, CheckSquare, Play, Search, SlidersHorizontal, Square, Star, X } from 'lucide-react';
import type { CategoryId } from '../content/types';
import { allVocabulary, vocabularyById } from '../content';
import { categories, categoryLabel, customCategory } from '../content/categories';
import { useAppState } from '../lib/store';
import { masteryMeta, masteryOf, masteryOrder, type MasteryStatus } from '../lib/progress';
import { cn } from '../lib/utils';
import { Badge, Button, Card, EmptyState, PageHeader } from '../components/ui/primitives';
import { Segmented } from '../components/ui/Segmented';
import { WordIllustration } from '../components/vocab/WordIllustration';
import { MasteryBadge } from '../components/vocab/MasteryBadge';
import { StarButton } from '../components/vocab/StarButton';
import { AddToListMenu } from '../components/vocab/AddToListMenu';
import { launchStarredSession } from '../lib/sessions';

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
    [...categories, customCategory].some((entry) => entry.id === initialCategory) ? initialCategory : 'all',
  );
  const [showFilters, setShowFilters] = useState(false);
  const categoryRowRef = useRef<HTMLDivElement>(null);

  // On phones the category row scrolls sideways: keep the active chip in view
  // (e.g. when arriving from a word page with ?category=…).
  useEffect(() => {
    let cancelled = false;
    const reveal = () => {
      if (cancelled) return;
      const row = categoryRowRef.current;
      const active = row?.querySelector<HTMLElement>('[aria-pressed="true"]');
      if (!row || !active || row.scrollWidth <= row.clientWidth) return;
      // Scroll only the row (scrollIntoView would also scroll the page).
      const left = active.offsetLeft - row.offsetLeft;
      const right = left + active.offsetWidth;
      if (left < row.scrollLeft) row.scrollLeft = left - 4;
      else if (right > row.scrollLeft + row.clientWidth) row.scrollLeft = right - row.clientWidth + 4;
    };
    reveal();
    // Chip widths change once the web fonts load; measure again then.
    void document.fonts?.ready.then(reveal);
    return () => {
      cancelled = true;
    };
  }, [category]);
  const [starredOnly, setStarredOnly] = useState(params.get('starred') === '1');
  const navigate = useNavigate();
  const starredSet = useMemo(() => new Set(state.starred), [state.starred]);
  const [selecting, setSelecting] = useState(false);
  const [selected, setSelected] = useState<string[]>([]);
  const [notice, setNotice] = useState<string | null>(null);

  const toggleSelected = (id: string) =>
    setSelected((current) =>
      current.includes(id) ? current.filter((entry) => entry !== id) : [...current, id],
    );
  const stopSelecting = () => {
    setSelecting(false);
    setSelected([]);
  };

  const practiseStarred = () => {
    if (launchStarredSession()) navigate('/session');
  };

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
      if (starredOnly && !starredSet.has(word.id)) return false;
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
  }, [query, category, level, status, state.srs, starredOnly, starredSet]);

  const activeFilters =
    (category !== 'all' ? 1 : 0) + (level !== 'all' ? 1 : 0) + (status !== 'all' ? 1 : 0) +
    (starredOnly ? 1 : 0);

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
    setStarredOnly(false);
    setCategoryAndParams('all');
  };

  return (
    <div className="space-y-5">
      <PageHeader
        eyebrow="Reference"
        title="Vocabulary"
        description="Every word carries its article, plural, illustration, example sentence and its real practice history. Nothing here is decorative."
        actions={
          state.starred.length ? (
            <Button onClick={practiseStarred} data-testid="practise-starred">
              <Play className="h-4 w-4" /> Practise starred ({state.starred.length})
            </Button>
          ) : (
            <Badge tone="neutral" className="px-2.5 py-1">
              {allVocabulary.length} entries
            </Badge>
          )
        }
      />

      <div className="flex flex-col gap-3 xl:flex-row xl:items-center">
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
        <div className="flex flex-wrap items-center gap-2">
          <Button
            variant="secondary"
            aria-pressed={selecting}
            onClick={() => (selecting ? stopSelecting() : setSelecting(true))}
            className={cn('gap-2', selecting && 'bg-acid! text-on-acid!')}
            data-testid="select-words"
          >
            <CheckSquare className="h-4 w-4" />
            {selecting ? 'Done' : 'Select'}
          </Button>
          <Button
            variant="secondary"
            aria-pressed={starredOnly}
            onClick={() => setStarredOnly((value) => !value)}
            className={cn('gap-2', starredOnly && 'bg-acid! text-on-acid!')}
            title={state.starred.length ? undefined : 'Star words from their cards to collect them here'}
          >
            <Star className={cn('h-4 w-4', starredOnly && 'fill-current')} />
            Starred · {state.starred.length}
          </Button>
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

      {/* Phones: one swipeable row with a visible scrollbar. Wider screens: wrap, so every
          category is reachable with a mouse. */}
      <div
        ref={categoryRowRef}
        role="group"
        aria-label="Filter by category"
        data-testid="category-row"
        className="thin-scrollbar -mx-1 flex gap-1.5 overflow-x-auto px-1 pb-2 sm:flex-wrap sm:overflow-visible sm:pb-1"
      >
        <button
          type="button"
          aria-pressed={category === 'all'}
          onClick={() => setCategoryAndParams('all')}
          className={cn(
            'shrink-0 border px-3 py-1.5 font-mono text-[11.5px] transition-colors',
            category === 'all'
              ? 'border-ink bg-acid font-bold text-on-acid'
              : 'border-line bg-surface text-muted hover:text-ink',
          )}
        >
          All · {allVocabulary.length}
        </button>
        {(counts.get('custom') ? [...categories, customCategory] : categories).map((entry) => (
          <button
            key={entry.id}
            type="button"
            aria-pressed={category === entry.id}
            onClick={() => setCategoryAndParams(entry.id)}
            className={cn(
              'shrink-0 border px-3 py-1.5 font-mono text-[11.5px] transition-colors',
              category === entry.id
                ? 'border-ink bg-acid font-bold text-on-acid'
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
          title={starredOnly && !state.starred.length ? 'No starred words yet' : 'No words match these filters'}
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
            const isSelected = selected.includes(word.id);
            return (
              <div key={word.id} className="relative">
              <Link
                to={`/vocabulary/${word.id}`}
                onClick={(event) => {
                  if (!selecting) return;
                  event.preventDefault();
                  toggleSelected(word.id);
                }}
                aria-pressed={selecting ? isSelected : undefined}
                data-testid="word-card"
                className={cn(
                  selecting && isSelected && 'border-brand! bg-brand-soft! ring-2 ring-brand/20',
                  'group flex h-full items-start gap-3 rounded-2xl border border-line bg-surface p-3.5 shadow-soft transition-all hover:-translate-y-0.5 hover:border-line-strong hover:shadow-lift',
                )}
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
              {selecting ? (
                <span className="pointer-events-none absolute bottom-3 right-3 text-brand" aria-hidden>
                  {isSelected ? <CheckSquare className="h-5 w-5" /> : <Square className="h-5 w-5 text-faint" />}
                </span>
              ) : (
              <StarButton
                wordId={word.id}
                word={word.dutch}
                className={cn(
                  'absolute bottom-3 right-3',
                  !starredSet.has(word.id) && 'border-transparent bg-transparent',
                )}
              />
              )}
              </div>
            );
          })}
        </div>
      )}

      {selecting ? (
        <div className="sticky bottom-20 z-20 mx-auto flex w-fit max-w-full flex-wrap items-center gap-2 rounded-2xl border border-line bg-surface/95 px-3 py-2 shadow-lift backdrop-blur lg:bottom-4">
          <span className="px-1 text-[13px] font-medium text-ink tabular-nums">
            {selected.length} selected
          </span>
          <Button
            size="sm"
            variant="ghost"
            onClick={() => setSelected((current) => [...new Set([...current, ...filtered.map((word) => word.id)])])}
          >
            Select all shown ({filtered.length})
          </Button>
          {selected.length ? (
            <Button size="sm" variant="ghost" onClick={() => setSelected([])}>
              Clear
            </Button>
          ) : null}
          <AddToListMenu
            wordIds={selected}
            variant="primary"
            direction="up"
            align="right"
            label={`Add ${selected.length || ''} to list`.replace('  ', ' ')}
            onAdded={(listName) => {
              setNotice(`Added ${selected.length} word${selected.length === 1 ? '' : 's'} to “${listName}”.`);
              stopSelecting();
            }}
          />
        </div>
      ) : notice ? (
        <div className="sticky bottom-20 z-20 mx-auto flex w-fit items-center gap-3 rounded-2xl border border-ok/30 bg-ok-soft px-4 py-2 text-[13px] text-ink shadow-lift lg:bottom-4" role="status">
          {notice}
          <Link to="/lists" className="font-medium text-brand hover:underline">
            Open word lists
          </Link>
          <button type="button" aria-label="Dismiss" onClick={() => setNotice(null)} className="text-faint hover:text-ink">
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      ) : null}

      <div className="flex items-center justify-center gap-2 pt-2 text-[11px] text-faint">
        <BookOpen className="h-3.5 w-3.5" />
        {vocabularyById.size} unique words · {categories.length} categories
      </div>
    </div>
  );
}
