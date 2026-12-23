import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ClipboardPaste, Pencil, Plus, Trash2 } from 'lucide-react';
import { allVocabulary } from '../content';
import type { Article } from '../content/types';
import {
  addCustomWords,
  addWordsToList,
  createWordList,
  deleteCustomWord,
  updateCustomWord,
  useAppState,
} from '../lib/store';
import {
  findExisting,
  normalizeDraft,
  parseWordLines,
  toVocabularyItem,
  type CustomWord,
  type CustomWordDraft,
  type CustomWordType,
} from '../lib/customWords';
import { masteryOf } from '../lib/progress';
import { pluralise } from '../lib/utils';
import { Button, Card, EmptyState, IconButton, PageHeader, SectionTitle } from '../components/ui/primitives';
import { Modal } from '../components/ui/Modal';
import { MasteryBadge } from '../components/vocab/MasteryBadge';

const fieldClass =
  'w-full border border-line bg-surface px-3 py-2 text-sm text-ink outline-none placeholder:text-faint focus:border-brand/50 focus:ring-2 focus:ring-brand/15';

const typeLabels: Record<CustomWordType, string> = {
  noun: 'Noun',
  verb: 'Verb',
  adjective: 'Adjective',
  expression: 'Other / expression',
};

const emptyDraft: CustomWordDraft = { lemma: '', english: '', type: 'noun', article: 'de' };

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1 block text-[11px] font-medium uppercase tracking-wider text-faint">{label}</span>
      {children}
    </label>
  );
}

function WordForm({
  initial,
  submitLabel,
  onSubmit,
}: {
  initial: CustomWordDraft;
  submitLabel: string;
  onSubmit: (draft: CustomWordDraft) => void;
}) {
  const [draft, setDraft] = useState(initial);
  const patch = (next: Partial<CustomWordDraft>) => setDraft((current) => ({ ...current, ...next }));
  const ready = normalizeDraft(draft);

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        if (!ready) return;
        onSubmit(ready);
        setDraft({ ...emptyDraft, type: draft.type, article: draft.article });
      }}
    >
      <div className="grid gap-3 sm:grid-cols-2">
        <Field label="Type">
          <select
            value={draft.type}
            onChange={(event) => patch({ type: event.target.value as CustomWordType })}
            className={fieldClass}
          >
            {Object.entries(typeLabels).map(([value, label]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
        </Field>
        {draft.type === 'noun' ? (
          <Field label="Article">
            <select
              value={draft.article ?? 'de'}
              onChange={(event) => patch({ article: event.target.value as Article })}
              className={fieldClass}
            >
              <option value="de">de</option>
              <option value="het">het</option>
            </select>
          </Field>
        ) : null}
        <Field label="Dutch">
          <input
            lang="nl"
            value={draft.lemma}
            onChange={(event) => patch({ lemma: event.target.value })}
            placeholder={draft.type === 'verb' ? 'solliciteren' : 'verzekering'}
            className={fieldClass}
            data-testid="own-dutch"
          />
        </Field>
        <Field label="English">
          <input
            value={draft.english}
            onChange={(event) => patch({ english: event.target.value })}
            placeholder={draft.type === 'verb' ? 'to apply for a job' : 'insurance'}
            className={fieldClass}
            data-testid="own-english"
          />
        </Field>
        {draft.type === 'noun' ? (
          <Field label="Plural (optional)">
            <input
              lang="nl"
              value={draft.plural ?? ''}
              onChange={(event) => patch({ plural: event.target.value })}
              placeholder="verzekeringen"
              className={fieldClass}
            />
          </Field>
        ) : null}
        <Field label="Example in Dutch (optional)">
          <input
            lang="nl"
            value={draft.example ?? ''}
            onChange={(event) => patch({ example: event.target.value })}
            className={fieldClass}
          />
        </Field>
        <Field label="Example in English (optional)">
          <input
            value={draft.exampleEnglish ?? ''}
            onChange={(event) => patch({ exampleEnglish: event.target.value })}
            className={fieldClass}
          />
        </Field>
      </div>
      <Button type="submit" className="mt-4" disabled={!ready} data-testid="save-own-word">
        <Plus className="h-4 w-4" /> {submitLabel}
      </Button>
    </form>
  );
}

export function MyWordsPage() {
  const state = useAppState();
  const [notice, setNotice] = useState<string | null>(null);
  const [pasted, setPasted] = useState('');
  /** '' = no list, 'new' = create one, otherwise a list id. */
  const [target, setTarget] = useState('');
  const [editing, setEditing] = useState<CustomWord | null>(null);
  const [deleting, setDeleting] = useState<CustomWord | null>(null);

  const parsed = useMemo(() => parseWordLines(pasted), [pasted]);
  const readable = parsed.flatMap(({ draft }) => (draft ? [draft] : []));
  const unreadable = parsed.filter(({ draft }) => !draft);
  const words = [...state.customWords].reverse();

  /** Saves new words, reuses known ones, and puts all of them in the chosen list. */
  const save = (drafts: CustomWordDraft[]) => {
    const existing: string[] = [];
    const fresh: CustomWordDraft[] = [];
    for (const draft of drafts) {
      const known = findExisting(draft, allVocabulary);
      if (known) existing.push(known.id);
      else if (!fresh.some((entry) => entry.lemma.toLowerCase() === draft.lemma.toLowerCase())) fresh.push(draft);
    }
    const ids = [...existing, ...addCustomWords(fresh)];
    if (target === 'new') setTarget(createWordList('Words from class', ids));
    else if (target) addWordsToList(target, ids);
    setNotice(
      [
        `Added ${pluralise(fresh.length, 'word')}.`,
        existing.length ? `${pluralise(existing.length, 'word')} already in the library.` : '',
        target ? 'All of them are in the list.' : '',
      ]
        .filter(Boolean)
        .join(' '),
    );
  };

  return (
    <div className="space-y-5">
      <Link to="/lists" className="inline-flex items-center gap-1 text-[12px] text-muted hover:text-ink">
        <ArrowLeft className="h-3.5 w-3.5" /> Word lists
      </Link>
      <PageHeader
        eyebrow="Your words"
        title="My words"
        description="Add words from class, a letter or the street. They join typing, listening and article practice, your reviews and your lists."
      />

      <Card className="p-5">
        <Field label="Also put them in a list">
          <select value={target} onChange={(event) => setTarget(event.target.value)} className={`${fieldClass} sm:max-w-xs`}>
            <option value="">No list</option>
            <option value="new">New list “Words from class”</option>
            {state.wordLists.map((list) => (
              <option key={list.id} value={list.id}>
                {list.name}
              </option>
            ))}
          </select>
        </Field>
        {notice ? (
          <p role="status" className="mt-3 border border-ok/30 bg-ok-soft px-3 py-2 text-[13px] text-ink">
            {notice}
          </p>
        ) : null}
      </Card>

      <div className="grid items-start gap-5 lg:grid-cols-2">
        <Card className="p-5">
          <SectionTitle>Add one word</SectionTitle>
          <WordForm initial={emptyDraft} submitLabel="Add word" onSubmit={(draft) => save([draft])} />
        </Card>

        <Card className="p-5">
          <SectionTitle>Paste a list</SectionTitle>
          <label htmlFor="paste" className="text-[13px] leading-relaxed text-muted">
            One word per line, Dutch first. Write nouns with de or het. You can copy two columns from a spreadsheet.
          </label>
          <textarea
            id="paste"
            rows={7}
            value={pasted}
            onChange={(event) => setPasted(event.target.value)}
            placeholder={'de verzekering - insurance\nsolliciteren - to apply for a job\ntot ziens - goodbye'}
            className={`${fieldClass} mt-2 font-mono text-[13px]`}
            data-testid="paste-words"
          />
          {unreadable.length ? (
            <div className="mt-2 text-[12.5px] text-warn" role="status">
              <p>
                {pluralise(unreadable.length, 'line')} will be skipped. Use the form “Dutch - English”:
              </p>
              <ul className="list-disc pl-5">
                {unreadable.slice(0, 4).map(({ line }, index) => (
                  <li key={index}>{line}</li>
                ))}
              </ul>
            </div>
          ) : null}
          <Button
            className="mt-3"
            disabled={!readable.length}
            onClick={() => {
              save(readable);
              setPasted(unreadable.map(({ line }) => line).join('\n'));
            }}
            data-testid="import-words"
          >
            <ClipboardPaste className="h-4 w-4" /> Add {readable.length ? pluralise(readable.length, 'word') : 'words'}
          </Button>
        </Card>
      </div>

      {words.length === 0 ? (
        <EmptyState
          icon={<Pencil className="h-5 w-5" />}
          title="No words of your own yet"
          description="Words you add appear here, and you can edit or delete them at any time."
        />
      ) : (
        <section>
          <SectionTitle>{pluralise(words.length, 'word')} added by you</SectionTitle>
          <Card className="divide-y divide-line">
            {words.map((word) => (
              <div key={word.id} className="flex items-center gap-3 px-4 py-2.5" data-testid="own-word">
                <Link to={`/vocabulary/${word.id}`} className="min-w-0 flex-1 hover:text-brand">
                  <span lang="nl" className="block truncate text-[14px] font-semibold">
                    {toVocabularyItem(word).dutch}
                  </span>
                  <span className="block truncate text-[12.5px] text-muted">{word.english}</span>
                </Link>
                <MasteryBadge status={masteryOf(state.srs[word.id])} />
                <IconButton label={`Edit ${word.lemma}`} onClick={() => setEditing(word)}>
                  <Pencil className="h-3.5 w-3.5" />
                </IconButton>
                <IconButton label={`Delete ${word.lemma}`} onClick={() => setDeleting(word)}>
                  <Trash2 className="h-3.5 w-3.5" />
                </IconButton>
              </div>
            ))}
          </Card>
        </section>
      )}

      <Modal open={Boolean(editing)} onClose={() => setEditing(null)} title="Edit word">
        {editing ? (
          <WordForm
            key={editing.id}
            initial={editing}
            submitLabel="Save"
            onSubmit={(draft) => {
              updateCustomWord(editing.id, draft);
              setEditing(null);
            }}
          />
        ) : null}
      </Modal>

      <Modal
        open={Boolean(deleting)}
        onClose={() => setDeleting(null)}
        title={`Delete “${deleting?.lemma ?? ''}”?`}
        description="This also removes it from your lists and review schedule."
        footer={
          <div className="flex justify-end gap-2">
            <Button variant="ghost" onClick={() => setDeleting(null)}>
              Keep it
            </Button>
            <Button
              variant="danger"
              onClick={() => {
                if (deleting) deleteCustomWord(deleting.id);
                setDeleting(null);
              }}
              data-testid="confirm-delete-word"
            >
              Delete word
            </Button>
          </div>
        }
      >
        <p className="text-[13px] text-muted">Answers you already gave stay in your statistics.</p>
      </Modal>
    </div>
  );
}
