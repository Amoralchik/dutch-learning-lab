# Dutch Learning Lab

A personal Dutch-learning workspace for **A1–A2**, built as a fully client-side React app. It is not a flashcard clone: the same structured vocabulary feeds eleven different exercise types, every answer is validated and scheduled, and all statistics come from your real answer log.

- **Primary interface language:** English
- **Learning language:** Dutch (Netherlands spelling)
- **No backend, no accounts, no paid APIs.** Progress lives in `localStorage`, audio uses the browser's Dutch speech voice, and the production build registers a service worker so it keeps working offline.

---

## What is in it

### Eleven playable games

| Game | What it trains | Answer style |
| --- | --- | --- |
| Visual Vocabulary | meaning → Dutch from an illustration | typed |
| What Happens Next? | contextual verb meaning, opposites, separable verbs | multiple choice |
| Verb Challenge | conjugation, tense choice, participles, separable verbs | typed + choice |
| Adjective Challenge | comparative, superlative, `-e` ending, irregulars | typed + choice |
| Tense Challenge | futurum (`gaan` / `zullen` / present) and perfectum (`hebben` / `zijn` + participle) | typed + choice |
| Family & Relationships | family vocabulary inside a real family tree | typed name |
| Sentence Builder | word order, inversion, negation, subordinate clauses | tap words |
| Article Challenge | the `de`/`het` reflex | choice |
| Listening Challenge | word and sentence recognition | typed + choice, replayable |
| Translation Challenge | natural production both directions | typed, alternatives accepted |
| Situation Simulator | free production in everyday scenarios | full sentence, self-review |

### Beyond the games

- **Reading:** eight short texts and dialogues. Tap a word for its meaning, show a line in English, answer questions, or do the same questions by ear only.
- **Speaking:** hear a sentence, record yourself and play both. Recordings stay in the tab and are never stored or sent; nothing is scored.
- **My words:** add your own words one by one or paste a list ("het raam - the window"). They join typing, listening, article and plural practice, reviews and word lists. Words that already exist are reused.
- **Mock exam:** 15 or 35 minutes, no hints, no feedback until the end, a score per skill. It is practice material, not an official exam.

Every game has an intro screen with instructions, an in-session progress bar, a result screen and its own statistics.

### Assistance levels and honest scoring

| Level | What you get | Cap if you use the help |
| --- | --- | --- |
| 0 · Exam | nothing | 100 |
| 1 · Minimal | a contextual nudge | 80 |
| 2 · Guided | English translation, rule, first letter | 60 |
| 3 · Learning | example sentence, vocabulary hints, open explanations | 60 |

The cap applies **only to hints you actually open**. If you choose level 3 but answer from memory, you still score 100. Revealing the answer or retrying scores 0. Assisted success is recorded separately from independent success.

### Spaced repetition and mastery

An SM-2-inspired scheduler, deliberately transparent:

- quality from the first attempt: no help `5`, context hint `4`, guided `3`, retry `2`, wrong/revealed `0`
- success intervals: `1 day → 3 days → interval × ease`; they grow only when the card is due, so extra practice is counted but never speeds up mastery
- ease moves between `1.3` and `2.8`; a lapse resets repetitions and schedules the card for tomorrow
- mastery: *New → Learning → Practicing → Familiar → Mastered*, based on repeated success over time, not a single correct answer
- "Daily Review" pulls due cards first, then new material, and every exercise in it updates the schedule

### Everything is derived from real data

Dashboard, statistics, per-game accuracy, per-grammar-topic accuracy, streaks, time spent, mistake frequency, mastery distribution and review dates are computed from the answer log. There is no seeded or placeholder progress: a fresh install shows empty states, not fake numbers.

---

## Running it

```bash
npm install
npm run dev          # http://localhost:5173
npm run build        # typecheck + production build in dist/
npm run preview      # serve the production build
npm run check        # typecheck + unit tests
npm test             # unit tests only
```

Requires Node 22+ (see `.nvmrc`).

### Deploy A — GitHub Pages

Push to `main`/`master` and the workflow in `.github/workflows/deploy.yml` runs `npm ci`, `npm run check`, builds with `VITE_BASE_PATH=/<repository-name>/`, and publishes `dist` with GitHub Pages.

1. Repository → **Settings → Pages → Build and deployment → Source: GitHub Actions**.
2. Push to `main` (or run the workflow manually).
3. The app is served at `https://<user>.github.io/<repo>/`.

Routing uses `HashRouter` (`#/vocabulary`, `#/review`, …), so deep links work on Pages without a server rewrite. The base path only affects where the assets are loaded from.

### Deploy B — VPS with Docker + Caddy

```bash
cp .env.example .env         # adjust PORT / VITE_BASE_PATH if needed
docker compose up -d --build
```

The multi-stage build produces static files served by Nginx on port 8080 (host), with:

- SPA fallback to `index.html`
- immutable caching for `/assets/*`
- `no-cache` for `sw.js`
- gzip and basic security headers
- a container healthcheck

Point Caddy at the container; `Caddyfile.example` is ready:

```caddy
dutch.example.com {
    encode zstd gzip
    reverse_proxy 127.0.0.1:8080
}
```

Caddy issues and renews HTTPS certificates automatically. If you serve the app from a sub-path instead of a domain, build with `VITE_BASE_PATH=/dutch-lab/` and mount it accordingly.

---

## Architecture

```
src/
├── content/                 # learning material only, no UI
│   ├── types.ts             # VocabularyItem, GrammarTopic, Exercise, AnswerSpec…
│   ├── vocabulary.*.ts      # 307 entries across 15 categories
│   ├── vocabulary.verbs.ts  # full conjugation tables
│   ├── adjectives.ts        # comparison forms + examples
│   ├── tense.ts             # futurum & perfectum drills with explanations
│   ├── lessons.ts           # NT2 1.2 special verbs, participle patterns, classroom drill
│   ├── grammar.ts           # 16 grammar topics with rules and traps
│   ├── grammar.more.ts      # 5 more: object pronouns, imperative, reflexive verbs, er, om … te
│   ├── exercises.ts         # hand-authored translation / situation / sentence seeds
│   ├── exercises.more.ts    # second batch of the same seeds, as compact rows
│   ├── reading.ts           # texts, dialogues, questions and the tap-to-translate glossary
│   ├── familyTree.ts        # tree + generated family questions
│   ├── games.ts             # game metadata and instructions
│   ├── curriculum/          # NT2 1.2 curriculum: 8 modules, 5 stages (see below)
│   │   ├── types.ts         # CurriculumModule, CurriculumRule, ExerciseDef, ReviewItem…
│   │   ├── workbook.ts      # literal workbook transcriptions + manual-review log
│   │   ├── helpers.ts       # typed answer builders (text, choice, tokens, match, sort, free)
│   │   ├── modules/*.ts     # one file per module: rules, topics, path, exercises
│   │   └── index.ts         # stages, modules, rule/module lookups, review items
│   └── index.ts             # single entry point, deduplicated by id
├── engine/
│   ├── exercises.ts         # turns content into pools, selection, review sessions
│   └── curriculum.ts        # compiles ExerciseDefs to Exercises, filters, progressive sessions
├── lib/
│   ├── store.ts             # persisted state + actions (useSyncExternalStore)
│   ├── progress.ts          # scoring, SM-2, mastery
│   ├── validation.ts        # normalisation, fuzzy matching, alternatives, review
│   ├── stats.ts             # every derived statistic
│   ├── curriculumStats.ts   # per module/rule/format/word accuracy, weak areas, recommendations
│   ├── sessions.ts          # session launchers used by pages
│   ├── audio.ts             # Dutch speech synthesis + UI tones
│   └── utils.ts             # dates, seeded random, helpers
├── components/              # ui primitives, session UI, illustrations, shell
└── pages/                   # dashboard, learn, play, vocabulary, grammar, review, statistics, settings
```

### Adding content

Add an object to a `vocabulary.*.ts` file and it automatically appears in:

- the vocabulary library and word detail page
- Visual Vocabulary, Listening, Article Challenge, Daily Review
- the relevant category filter
- grammar practice that links to its topic

No engine or component changes are needed. `src/content/index.ts` deduplicates by `id` and exposes `vocabularyById`, so related-word links resolve everywhere.

Validation accepts:

- multiple correct phrasings (`accept` arrays)
- optional words (`optional`)
- case, punctuation and accents ignored
- a missing article accepted, a **wrong** article treated as a mistake
- near-misses (small edit distance) send the answer to **review**, where you decide whether it was acceptable, instead of failing it
- open production answers are checked on key words; if all are present but the phrasing differs, you confirm it yourself

### Curriculum

`/curriculum` organises the NT2 Niveau 1.2 material into eight modules across five stages: nouns and articles; family, house and prepositions; negation, weather and modals; comparatives; perfectum. Stages are never locked. *Guided* progression only changes which stage is **recommended**, at a configurable threshold. Each module has:

- objectives
- a learning path, for example infinitief → stam → participium → hebben/zijn → zin
- rules with expandable explanations: rule, when, how, examples, common mistakes, exceptions, related topics
- vocabulary with mastery
- exercises at three difficulty levels

There are twelve reusable exercise formats: image-to-word, multiple choice, fill in the blank, word transformation, sentence construction, drag and drop, matching pairs, family tree, picture comparison, verb conjugation, grammar correction and contextual production. Every exercise compiles to the normal `Exercise` type, so the session player, scoring, SRS, review and mistake pools all work unchanged. The rule id is the exercise's `topicId`, which makes every rule a grammar SRS card.

Every module, rule and exercise records its source: `workbook` (with section and page) or `generated`. The **Sources & review** page shows the literal transcriptions next to a log of anything that needs a human check, such as handwriting that disagrees with the print, missing rows and unclear instructions. Handwritten answers on the workbook photos were checked against the printed columns rather than copied.

To add a curriculum exercise, add an `ExerciseDef` to the module file using the helpers in `curriculum/helpers.ts`. `curriculum.test.ts` checks that every exercise is solvable by its own answer key.

### Persistence

One versioned key: `dll:v1:state` (localStorage). It contains the profile, settings, SRS cards, answer log (capped at 4,000 events), the active session snapshot, the completed-session count, word lists and your own words. A refresh resumes the exact session, including typed input. Settings → *Your data* exports/imports a JSON backup (the dashboard reminds you when many answers are not backed up) and can reset progress without touching preferences.

---

## Accessibility and UX

- keyboard: `Enter` checks an answer, `1–4` selects options, `Ctrl/⌘+Enter` submits a written answer, `Esc` closes dialogs
- focus-visible outlines, a skip link, semantic landmarks and labelled controls
- radio-group semantics for assistance and filters, `role="status"` for feedback
- dialogs trap focus, restore it on close and lock background scrolling
- light/dark/system themes, reduced-motion support, responsive layouts down to 360px
- empty states everywhere instead of placeholder charts

## Known limits

- Only the Perfectum module is transcribed from the workbook (special-verb list, participle patterns, table p. 14–15 rows 9–24, classroom drill). The other seven modules are marked *generated* until their workbook pages are transcribed.
- **B1** is modelled in the types and the level selector but has no content yet; the app says so rather than offering an empty mode.
- Listening uses the operating system's Dutch voice. If none is installed, the browser reads Dutch with a foreign accent; the app shows a warning.
- Illustrations are locally rendered gradient scenes with emoji glyphs, not stock photos or an image CDN.
- Progress is per browser profile. Export a backup before clearing site data.
- The service worker caches the shell after the first production load; `npm run dev` intentionally does not register it.

## Tests

`npm test` covers:

- answer normalisation, fuzzy review, optional words, wrong articles, token answers, open production
- scoring caps, SM-2 intervals, ease bounds, mastery thresholds
- content integrity: unique ids, complete entries, valid articles, focus strings, grammar structure, family tree, scenario options
- the engine: every game produces exercises, unique ids, every answer is accepted by its own validator, level filters, review and lesson builders
