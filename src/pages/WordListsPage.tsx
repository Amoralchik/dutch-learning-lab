import { useMemo, useState } from 'react';
import { Link, Navigate, useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  Check,
  ListChecks,
  Pencil,
  Play,
  Plus,
  Search,
  Shuffle,
  Star,
  Trash2,
  TriangleAlert,
  X,
} from 'lucide-react';
import { allVocabulary, vocabularyById } from '../content';
import type { VocabularyItem } from '../content/types';
import {
  addWordsToList,
  createWordList,
  deleteWordList,
  removeWordFromList,
  renameWordList,
  useAppState,
  type WordList,
} from '../lib/store';
import { masteryOf } from '../lib/progress';
import { launchListSession } from '../lib/sessions';
import {
  buildListSession,
  MIXED_PRACTICE,
  practiceCoverage,
  practiceTypeById,
} from '../engine/listPractice';
import { cn } from '../lib/utils';
import {
  Badge,
  Button,
  Card,
  EmptyState,
  PageHeader,
  SectionTitle,
} from '../components/ui/primitives';
import { Segmented } from '../components/ui/Segmented';
import { Modal } from '../components/ui/Modal';
import { WordIllustration } from '../components/vocab/WordIllustration';
import { MasteryBadge } from '../components/vocab/MasteryBadge';
import { LessonLists } from '../components/vocab/LessonLists';

function wordsOf(list: WordList): VocabularyItem[] {
  return list.wordIds
    .map((id) => vocabularyById.get(id))
    .filter((word): word is VocabularyItem => Boolean(word));
}

function practiceLabel(id: string | undefined): string | null {
  if (!id) return null;
  if (id === MIXED_PRACTICE) return 'Mixed';
  return practiceTypeById(id)?.title ?? null;
}

/** Words the learner has got wrong at least once, most lapses first. */
function useWeakWordIds(): string[] {
  const srs = useAppState().srs;
  return useMemo(
    () =>
      allVocabulary
        .map((word) => ({ id: word.id, card: srs[word.id] }))
        .filter(({ card }) => card && (card.wrong > 0 || card.lapses > 0))
        .sort((a, b) => b.card!.lapses - a.card!.lapses || b.card!.wrong - a.card!.wrong)
        .map(({ id }) => id),
    [srs],
  );
}

/* ------------------------------------------------------------------ index */

export function WordListsPage() {
  const state = useAppState();
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const weak = useWeakWordIds();

  const create = (listName: string, wordIds: string[] = []) => {
    const id = createWordList(listName, wordIds);
    setName('');
    navigate(`/lists/${id}`);
  };

  return (
    <div className="space-y-5">
      <PageHeader
        eyebrow="Your words"
        title="Word lists"
        description="Collect the words you find hard, then drill exactly those words in the form you choose — Futurum, Perfectum, de/het, plurals and more."
      />

      <Card className="p-5">
        <form
          className="flex flex-col gap-2 sm:flex-row"
          onSubmit={(event) => {
            event.preventDefault();
            if (name.trim()) create(name);
          }}
        >
          <input
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="Name a new list, e.g. “Hard verbs”"
            aria-label="New list name"
            data-testid="new-list-name"
            className="min-w-0 flex-1 rounded-xl border border-line bg-surface px-3.5 py-2.5 text-sm text-ink outline-none placeholder:text-faint focus:border-brand/50 focus:ring-2 focus:ring-brand/15"
          />
          <Button type="submit" disabled={!name.trim()} data-testid="create-list">
            <Plus className="h-4 w-4" /> Create list
          </Button>
        </form>
        <div className="mt-3 flex flex-wrap items-center gap-2 text-[12px] text-muted">
          <span>Quick start:</span>
          <Button
            size="sm"
            variant="ghost"
            disabled={!weak.length}
            onClick={() => create('My weak words', weak.slice(0, 30))}
            title={weak.length ? undefined : 'Words you get wrong will show up here'}
          >
            <TriangleAlert className="h-3.5 w-3.5" /> From my weak words ({weak.length})
          </Button>
          <Button
            size="sm"
            variant="ghost"
            disabled={!state.starred.length}
            onClick={() => create('Starred words', state.starred)}
          >
            <Star className="h-3.5 w-3.5" /> From starred ({state.starred.length})
          </Button>
          <Link to="/my-words" className="ml-auto inline-flex items-center gap-1 text-brand hover:underline">
            <Pencil className="h-3.5 w-3.5" /> Add your own words
          </Link>
        </div>
      </Card>

      {state.wordLists.length === 0 ? (
        <EmptyState
          icon={<ListChecks className="h-5 w-5" />}
          title="No word lists yet"
          description="Create a list above, or use “Add to list” on any word in the vocabulary. You can also select several words there at once."
        />
      ) : (
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {state.wordLists.map((list) => {
            const words = wordsOf(list);
            const last = practiceLabel(list.lastPractice);
            return (
              <Card key={list.id} className="flex flex-col p-4">
                <Link to={`/lists/${list.id}`} className="group min-w-0" data-testid="list-card">
                  <div className="flex items-start justify-between gap-2">
                    <h2 className="truncate text-[15px] font-semibold text-ink group-hover:text-brand">
                      {list.name}
                    </h2>
                    <Badge tone="neutral">
                      {words.length} word{words.length === 1 ? '' : 's'}
                    </Badge>
                  </div>
                  <p className="mt-1.5 line-clamp-2 text-[12.5px] leading-relaxed text-muted" lang="nl">
                    {words.length
                      ? words.slice(0, 8).map((word) => word.lemma).join(' · ') +
                        (words.length > 8 ? ' …' : '')
                      : 'Empty — open it to add words.'}
                  </p>
                </Link>
                <div className="mt-auto flex flex-wrap gap-2 pt-3">
                  <Button size="sm" variant="secondary" onClick={() => navigate(`/lists/${list.id}`)}>
                    Open
                  </Button>
                  {last && words.length ? (
                    <Button
                      size="sm"
                      onClick={() => {
                        if (launchListSession(list.id, list.lastPractice!)) navigate('/session');
                      }}
                    >
                      <Play className="h-3.5 w-3.5" /> {last}
                    </Button>
                  ) : null}
                </div>
              </Card>
            );
          })}
        </div>
      )}

      <LessonLists />
    </div>
  );
}

/* ----------------------------------------------------------------- detail */

export function WordListDetailPage() {
  const { listId } = useParams<{ listId: string }>();
  const list = useAppState().wordLists.find((entry) => entry.id === listId);
  if (!list) return <Navigate to="/lists" replace />;
  return <WordListDetail list={list} />;
}

function WordListDetail({ list }: { list: WordList }) {
  const navigate = useNavigate();
  const state = useAppState();
  const words = useMemo(() => wordsOf(list), [list]);
  const coverage = useMemo(() => practiceCoverage(list.wordIds), [list.wordIds]);
  const weak = useWeakWordIds();

  const [practice, setPractice] = useState<string>(list.lastPractice ?? MIXED_PRACTICE);
  const [perWord, setPerWord] = useState<1 | 2 | 3>(1);
  const [renaming, setRenaming] = useState(false);
  const [draftName, setDraftName] = useState(list.name);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [query, setQuery] = useState('');

  const sessionSize = useMemo(
    () => buildListSession({ wordIds: list.wordIds, practice, perWord, seed: 1 }).length,
    [list.wordIds, practice, perWord],
  );

  const results = useMemo(() => {
    const needle = query.trim().toLowerCase();
    if (!needle) return [];
    const inList = new Set(list.wordIds);
    return allVocabulary
      .filter(
        (word) =>
          !inList.has(word.id) &&
          (word.lemma.toLowerCase().includes(needle) ||
            word.dutch.toLowerCase().includes(needle) ||
            word.english.toLowerCase().includes(needle)),
      )
      .slice(0, 8);
  }, [query, list.wordIds]);

  const start = () => {
    if (launchListSession(list.id, practice, perWord)) navigate('/session');
  };

  const saveName = () => {
    renameWordList(list.id, draftName);
    setRenaming(false);
  };

  const missingWeak = weak.filter((id) => !list.wordIds.includes(id));
  const missingStarred = state.starred.filter((id) => !list.wordIds.includes(id));

  return (
    <div className="space-y-5">
      <Link to="/lists" className="inline-flex items-center gap-1 text-[12px] text-muted hover:text-ink">
        <ArrowLeft className="h-3.5 w-3.5" /> Word lists
      </Link>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        {renaming ? (
          <form
            className="flex flex-1 gap-2"
            onSubmit={(event) => {
              event.preventDefault();
              saveName();
            }}
          >
            <input
              value={draftName}
              onChange={(event) => setDraftName(event.target.value)}
              autoFocus
              aria-label="List name"
              className="min-w-0 flex-1 rounded-xl border border-line bg-surface px-3.5 py-2 text-xl font-semibold text-ink outline-none focus:border-brand/50"
            />
            <Button type="submit" disabled={!draftName.trim()}>
              <Check className="h-4 w-4" /> Save
            </Button>
            <Button variant="ghost" onClick={() => setRenaming(false)}>
              Cancel
            </Button>
          </form>
        ) : (
          <div className="min-w-0">
            <p className="mb-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-brand">Word list</p>
            <h1 className="truncate text-2xl font-semibold tracking-tight text-ink sm:text-[28px]">{list.name}</h1>
            <p className="mt-1 text-sm text-muted">
              {words.length} word{words.length === 1 ? '' : 's'}
            </p>
          </div>
        )}
        {!renaming ? (
          <div className="flex gap-2">
            <Button
              variant="secondary"
              size="sm"
              onClick={() => {
                setDraftName(list.name);
                setRenaming(true);
              }}
            >
              <Pencil className="h-3.5 w-3.5" /> Rename
            </Button>
            <Button variant="danger" size="sm" onClick={() => setConfirmDelete(true)}>
              <Trash2 className="h-3.5 w-3.5" /> Delete
            </Button>
          </div>
        ) : null}
      </div>

      {/* ---------------------------------------------------------- practice */}
      <Card className="p-5">
        <SectionTitle>Choose how to practise</SectionTitle>
        {words.length === 0 ? (
          <p className="text-[13px] text-muted">Add words below, then pick a practice type.</p>
        ) : (
          <>
            <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3" role="radiogroup" aria-label="Practice type">
              <PracticeTile
                selected={practice === MIXED_PRACTICE}
                onSelect={() => setPractice(MIXED_PRACTICE)}
                title="Mixed"
                description="A different exercise type for each word."
                meta={`${words.length} / ${words.length} words`}
                icon={<Shuffle className="h-3.5 w-3.5" />}
              />
              {coverage.map(({ type, words: covered }) => (
                <PracticeTile
                  key={type.id}
                  selected={practice === type.id}
                  onSelect={() => setPractice(type.id)}
                  disabled={covered === 0}
                  title={type.title}
                  description={type.description}
                  meta={covered ? `${covered} / ${words.length} words` : `Needs ${type.appliesTo}`}
                />
              ))}
            </div>

            <div className="mt-4 flex flex-col gap-3 border-t border-line pt-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-2">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-faint">
                  Per word
                </span>
                <Segmented
                  label="Exercises per word"
                  size="sm"
                  value={perWord}
                  onChange={setPerWord}
                  options={[
                    { value: 1, label: '1×' },
                    { value: 2, label: '2×' },
                    { value: 3, label: '3×' },
                  ]}
                />
              </div>
              <Button size="lg" onClick={start} disabled={sessionSize === 0} data-testid="start-list-session">
                <Play className="h-4 w-4" />
                Start {practiceLabel(practice)} · {sessionSize} exercise{sessionSize === 1 ? '' : 's'}
              </Button>
            </div>
          </>
        )}
      </Card>

      {/* ------------------------------------------------------------- words */}
      <Card className="p-5">
        <SectionTitle>Words in this list</SectionTitle>

        <div className="relative">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-faint" />
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Add a word — search Dutch or English…"
            aria-label="Search words to add"
            data-testid="list-word-search"
            className="w-full rounded-xl border border-line bg-surface py-2.5 pl-9 pr-3 text-sm text-ink outline-none placeholder:text-faint focus:border-brand/50 focus:ring-2 focus:ring-brand/15"
          />
          {results.length ? (
            <div className="absolute z-20 mt-1.5 w-full overflow-hidden rounded-xl border border-line bg-surface shadow-lift">
              {results.map((word) => (
                <button
                  key={word.id}
                  type="button"
                  onClick={() => {
                    addWordsToList(list.id, [word.id]);
                    setQuery('');
                  }}
                  data-testid="list-word-result"
                  className="flex w-full items-center gap-2 px-3 py-2 text-left text-[13px] hover:bg-surface-2"
                >
                  <Plus className="h-3.5 w-3.5 text-brand" />
                  <span className="font-medium text-ink" lang="nl">{word.dutch}</span>
                  <span className="truncate text-muted">{word.english}</span>
                  <span className="ml-auto text-[11px] text-faint">{word.type}</span>
                </button>
              ))}
            </div>
          ) : query.trim() ? (
            <p className="mt-1.5 text-[12px] text-faint">No other words match “{query.trim()}”.</p>
          ) : null}
        </div>

        {missingWeak.length || missingStarred.length ? (
          <div className="mt-2 flex flex-wrap gap-2">
            {missingWeak.length ? (
              <Button size="sm" variant="ghost" onClick={() => addWordsToList(list.id, missingWeak.slice(0, 30))}>
                <TriangleAlert className="h-3.5 w-3.5" /> Add my weak words ({Math.min(missingWeak.length, 30)})
              </Button>
            ) : null}
            {missingStarred.length ? (
              <Button size="sm" variant="ghost" onClick={() => addWordsToList(list.id, missingStarred)}>
                <Star className="h-3.5 w-3.5" /> Add starred ({missingStarred.length})
              </Button>
            ) : null}
          </div>
        ) : null}

        {words.length === 0 ? (
          <p className="mt-4 text-[13px] text-muted">
            This list is empty. Search above, or select words in the{' '}
            <Link to="/vocabulary" className="text-brand hover:underline">
              vocabulary
            </Link>{' '}
            and choose “Add to list”.
          </p>
        ) : (
          <ul className="mt-4 divide-y divide-line">
            {words.map((word) => (
              <li key={word.id} className="flex items-center gap-3 py-2" data-testid="list-word">
                <WordIllustration glyph={word.illustration.glyph} palette={word.illustration.palette} size="sm" />
                <Link to={`/vocabulary/${word.id}`} className="min-w-0 flex-1 hover:text-brand">
                  <p className="truncate text-[14px] font-medium text-ink" lang="nl">{word.dutch}</p>
                  <p className="truncate text-[12px] text-muted">{word.english}</p>
                </Link>
                <span className="hidden sm:inline-flex">
                  <MasteryBadge status={masteryOf(state.srs[word.id])} />
                </span>
                <Badge tone="neutral">{word.verb ? 'verb' : word.type}</Badge>
                <button
                  type="button"
                  onClick={() => removeWordFromList(list.id, word.id)}
                  aria-label={`Remove ${word.dutch} from the list`}
                  className="rounded-lg p-1.5 text-faint transition-colors hover:bg-surface-2 hover:text-danger"
                >
                  <X className="h-4 w-4" />
                </button>
              </li>
            ))}
          </ul>
        )}
      </Card>

      <Modal
        open={confirmDelete}
        onClose={() => setConfirmDelete(false)}
        title={`Delete “${list.name}”?`}
        description="The list is removed. Your words and their practice history stay untouched."
        footer={
          <div className="flex justify-end gap-2">
            <Button variant="ghost" onClick={() => setConfirmDelete(false)}>
              Cancel
            </Button>
            <Button
              variant="danger"
              onClick={() => {
                deleteWordList(list.id);
                navigate('/lists');
              }}
            >
              <Trash2 className="h-4 w-4" /> Delete list
            </Button>
          </div>
        }
      >
        <p className="text-[13px] text-muted">
          {words.length} word{words.length === 1 ? '' : 's'} in this list.
        </p>
      </Modal>
    </div>
  );
}

function PracticeTile({
  selected,
  onSelect,
  disabled,
  title,
  description,
  meta,
  icon,
}: {
  selected: boolean;
  onSelect: () => void;
  disabled?: boolean;
  title: string;
  description: string;
  meta: string;
  icon?: React.ReactNode;
}) {
  return (
    <button
      type="button"
      role="radio"
      aria-checked={selected}
      disabled={disabled}
      onClick={onSelect}
      data-testid="practice-tile"
      className={cn(
        'rounded-xl border p-3 text-left transition-all',
        selected
          ? 'border-brand bg-brand-soft shadow-soft'
          : 'border-line bg-surface hover:border-line-strong hover:bg-surface-2',
        disabled && 'cursor-not-allowed opacity-45 hover:border-line hover:bg-surface',
      )}
    >
      <div className="flex items-center justify-between gap-2">
        <span className={cn('inline-flex items-center gap-1.5 text-[14px] font-semibold', selected ? 'text-brand' : 'text-ink')}>
          {icon}
          {title}
        </span>
        <span className="text-[10.5px] tabular-nums text-faint">{meta}</span>
      </div>
      <p className="mt-0.5 text-[12px] leading-relaxed text-muted">{description}</p>
    </button>
  );
}
