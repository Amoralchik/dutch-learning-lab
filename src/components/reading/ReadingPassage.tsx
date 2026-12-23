import { useState } from 'react';
import { Link } from 'react-router-dom';
import type { ReadingText } from '../../content/reading';
import { bareWord, lookupWord } from '../../lib/glossary';
import { cn } from '../../lib/utils';

/** A text whose words can be tapped for their meaning. `help` is off during exams. */
export function ReadingPassage({ text, help = true }: { text: ReadingText; help?: boolean }) {
  const [active, setActive] = useState<{ key: string; token: string } | null>(null);
  const [translated, setTranslated] = useState<number[]>([]);
  const lookup = active ? lookupWord(active.token, text) : null;

  return (
    <div>
      <ol className="space-y-2.5" lang="nl">
        {text.lines.map((line, lineIndex) => (
          <li key={lineIndex} className="text-[16px] leading-relaxed text-ink">
            {line.speaker ? <span className="mr-1.5 font-semibold text-muted">{line.speaker}:</span> : null}
            {line.nl.split(' ').map((token, tokenIndex) => {
              const key = `${lineIndex}-${tokenIndex}`;
              return help && lookupWord(token, text) ? (
                <span key={key}>
                  <button
                    type="button"
                    aria-pressed={active?.key === key}
                    onClick={() => setActive(active?.key === key ? null : { key, token })}
                    className={cn(
                      'underline decoration-line-strong decoration-dotted underline-offset-4 hover:bg-brand-soft',
                      active?.key === key && 'bg-acid text-on-acid',
                    )}
                  >
                    {token}
                  </button>{' '}
                </span>
              ) : (
                <span key={key}>{token} </span>
              );
            })}
            {help ? (
              <button
                type="button"
                lang="en"
                aria-expanded={translated.includes(lineIndex)}
                aria-label={`Translate line ${lineIndex + 1}`}
                onClick={() =>
                  setTranslated((current) =>
                    current.includes(lineIndex) ? current.filter((entry) => entry !== lineIndex) : [...current, lineIndex],
                  )
                }
                className="border border-line px-1.5 py-0.5 align-middle font-mono text-[10px] text-muted hover:text-ink"
              >
                EN
              </button>
            ) : null}
            {translated.includes(lineIndex) ? (
              <span lang="en" className="block text-[13px] text-muted">
                {line.en}
              </span>
            ) : null}
          </li>
        ))}
      </ol>
      {help ? (
        <p
          role="status"
          className="sticky bottom-20 mt-4 border-2 border-ink bg-surface px-3 py-2 text-[13px] text-ink lg:bottom-4"
          data-testid="word-meaning"
        >
          {active && lookup ? (
            <>
              <strong lang="nl">{bareWord(active.token)}</strong> — {lookup.meaning}
              {lookup.word ? (
                <Link to={`/vocabulary/${lookup.word.id}`} className="ml-2 text-brand hover:underline">
                  Open {lookup.word.dutch}
                </Link>
              ) : null}
            </>
          ) : (
            <span className="text-muted">Tap a word for its meaning, or EN for the whole line.</span>
          )}
        </p>
      ) : null}
    </div>
  );
}
