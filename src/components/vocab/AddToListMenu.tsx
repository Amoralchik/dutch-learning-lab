import { useEffect, useRef, useState } from 'react';
import { Check, ListPlus, Plus } from 'lucide-react';
import { addWordsToList, createWordList, useAppState } from '../../lib/store';
import { cn } from '../../lib/utils';
import { Button } from '../ui/primitives';

/**
 * A small popover that adds one or more words to an existing word list, or
 * creates a new list with them.
 */
export function AddToListMenu({
  wordIds,
  label = 'Add to list',
  size = 'sm',
  variant = 'secondary',
  align = 'left',
  direction = 'down',
  onAdded,
  disabled,
}: {
  wordIds: string[];
  label?: string;
  size?: 'sm' | 'md';
  variant?: 'primary' | 'secondary';
  align?: 'left' | 'right';
  direction?: 'up' | 'down';
  onAdded?: (listName: string) => void;
  disabled?: boolean;
}) {
  const lists = useAppState().wordLists;
  const [open, setOpen] = useState(false);
  const [name, setName] = useState('');
  const rootRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Focus the name field when there is nothing to pick, without letting the
  // browser scroll the page to it (the popover may open upwards from a sticky bar).
  useEffect(() => {
    if (open && !lists.length) inputRef.current?.focus({ preventScroll: true });
  }, [open, lists.length]);

  useEffect(() => {
    if (!open) return;
    const onPointer = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    document.addEventListener('pointerdown', onPointer);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('pointerdown', onPointer);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const addTo = (listId: string, listName: string) => {
    addWordsToList(listId, wordIds);
    setOpen(false);
    onAdded?.(listName);
  };

  const create = () => {
    const trimmed = name.trim();
    if (!trimmed) return;
    createWordList(trimmed, wordIds);
    setName('');
    setOpen(false);
    onAdded?.(trimmed);
  };

  return (
    <div ref={rootRef} className="relative inline-block">
      <Button
        variant={variant}
        size={size}
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        aria-haspopup="menu"
        disabled={disabled || wordIds.length === 0}
        data-testid="add-to-list"
      >
        <ListPlus className="h-4 w-4" /> {label}
      </Button>
      {open ? (
        <div
          role="menu"
          className={cn(
            'absolute z-30 w-64 rounded-xl border border-line bg-surface p-1.5 shadow-lift animate-fade',
            align === 'right' ? 'right-0' : 'left-0',
            direction === 'up' ? 'bottom-full mb-1.5' : 'top-full mt-1.5',
          )}
        >
          {lists.length ? (
            <div className="max-h-56 overflow-y-auto">
              {lists.map((list) => {
                const containsAll = wordIds.every((id) => list.wordIds.includes(id));
                return (
                  <button
                    key={list.id}
                    type="button"
                    role="menuitem"
                    onClick={() => addTo(list.id, list.name)}
                    disabled={containsAll}
                    className="flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-left text-[13px] text-ink transition-colors hover:bg-surface-2 disabled:cursor-default disabled:text-muted disabled:hover:bg-transparent"
                  >
                    <span className="min-w-0 flex-1 truncate">{list.name}</span>
                    {containsAll ? (
                      <Check className="h-3.5 w-3.5 text-ok" aria-label="Already in this list" />
                    ) : (
                      <span className="text-[11px] tabular-nums text-faint">{list.wordIds.length}</span>
                    )}
                  </button>
                );
              })}
            </div>
          ) : (
            <p className="px-2.5 py-2 text-[12px] text-muted">No lists yet — name your first one.</p>
          )}
          <form
            className="mt-1 flex gap-1.5 border-t border-line pt-1.5"
            onSubmit={(event) => {
              event.preventDefault();
              create();
            }}
          >
            <input
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder="New list name…"
              aria-label="New list name"
              ref={inputRef}
              className="min-w-0 flex-1 rounded-lg border border-line bg-surface-2 px-2.5 py-1.5 text-[13px] text-ink outline-none placeholder:text-faint focus:border-brand/50"
            />
            <Button type="submit" size="sm" disabled={!name.trim()} aria-label="Create list">
              <Plus className="h-3.5 w-3.5" />
            </Button>
          </form>
        </div>
      ) : null}
    </div>
  );
}
