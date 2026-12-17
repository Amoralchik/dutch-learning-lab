import { useRef, useState } from 'react';
import {
  Check,
  Download,
  Flame,
  Info,
  Monitor,
  Moon,
  RotateCcw,
  Sun,
  Trash2,
  Upload,
  Volume2,
} from 'lucide-react';
import { assistanceLevels } from '../lib/progress';
import {
  defaultSettings,
  exportProgress,
  importProgress,
  resetProgress,
  resetSettings,
  updateProfile,
  updateSettings,
  useAppState,
  type ThemeMode,
} from '../lib/store';
import { dayKey, formatDuration } from '../lib/utils';
import { speakDutch } from '../lib/audio';
import { dailyActivity, currentStreak, totals } from '../lib/stats';
import {
  Badge,
  Button,
  ButtonLink,
  Card,
  Kbd,
  PageHeader,
  ProgressBar,
  SectionTitle,
} from '../components/ui/primitives';
import { Segmented, Toggle } from '../components/ui/Segmented';
import { Modal } from '../components/ui/Modal';

const themeOptions: Array<{ value: ThemeMode; label: string }> = [
  { value: 'light', label: 'Light' },
  { value: 'dark', label: 'Dark' },
  { value: 'system', label: 'System' },
];

export function SettingsPage() {
  const state = useAppState();
  const [resetOpen, setResetOpen] = useState(false);
  const [importMessage, setImportMessage] = useState<{ ok: boolean; text: string } | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);
  const stats = totals(state.events);

  const backup = exportProgress();
  const storageKb = Math.max(1, Math.round(new Blob([backup]).size / 1024));

  const download = () => {
    const blob = new Blob([backup], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = `dutch-learning-lab-${dayKey()}.json`;
    anchor.click();
    URL.revokeObjectURL(url);
  };

  const handleImport = async (file: File | undefined) => {
    if (!file) return;
    const text = await file.text();
    const result = importProgress(text);
    setImportMessage(
      result.ok
        ? { ok: true, text: 'Backup restored. Your schedule and statistics are back.' }
        : { ok: false, text: result.error ?? 'Import failed.' },
    );
  };

  const activity = dailyActivity(state.events, 7);

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Your lab"
        title="Settings"
        description="Everything is stored locally in this browser. Change the defaults once and every game follows."
      />

      <div className="grid gap-5 lg:grid-cols-2">
        <Card className="p-5">
          <SectionTitle>Profile</SectionTitle>
          <label className="block text-[11px] font-medium uppercase tracking-wider text-faint" htmlFor="name">
            Name in the greeting
          </label>
          <input
            id="name"
            value={state.profile.name}
            onChange={(event) => updateProfile({ name: event.target.value })}
            placeholder="Optional"
            maxLength={30}
            className="mt-1 w-full rounded-xl border border-line bg-surface px-3 py-2 text-sm text-ink outline-none focus:border-brand/50 focus:ring-2 focus:ring-brand/15"
          />

          <p className="mt-4 text-[11px] font-medium uppercase tracking-wider text-faint">Level</p>
          <Segmented
            label="Your Dutch level"
            value={state.profile.level}
            onChange={(value) => updateProfile({ level: value })}
            options={[
              { value: 'A1', label: 'A1', hint: 'Beginner: present tense, basics.' },
              { value: 'A2', label: 'A2', hint: 'Elementary: past, modals, everyday situations.' },
            ]}
            className="mt-1"
          />
          <p className="mt-1.5 text-[11px] leading-relaxed text-faint">
            A2 includes A1 content in every pool. B1 is supported by the data model but has no content
            yet, so it is not offered as a fake option.
          </p>

          <div className="mt-4 grid grid-cols-2 gap-3">
            <div>
              <p className="text-[11px] font-medium uppercase tracking-wider text-faint">Daily goal</p>
              <Segmented
                label="Daily goal"
                size="sm"
                value={state.settings.dailyGoal}
                onChange={(value) => updateSettings({ dailyGoal: value })}
                options={[5, 10, 20, 30].map((value) => ({ value, label: `${value}` }))}
                className="mt-1"
              />
            </div>
            <div>
              <p className="text-[11px] font-medium uppercase tracking-wider text-faint">
                Questions per session
              </p>
              <Segmented
                label="Session length"
                size="sm"
                value={state.settings.sessionLength}
                onChange={(value) => updateSettings({ sessionLength: value })}
                options={[5, 10, 15, 20].map((value) => ({ value, label: `${value}` }))}
                className="mt-1"
              />
            </div>
          </div>
        </Card>

        <Card className="p-5">
          <SectionTitle>Appearance & motion</SectionTitle>
          <p className="text-[11px] font-medium uppercase tracking-wider text-faint">Theme</p>
          <div className="mt-1 flex flex-wrap gap-2">
            {themeOptions.map((option) => {
              const Icon = option.value === 'light' ? Sun : option.value === 'dark' ? Moon : Monitor;
              const active = state.settings.theme === option.value;
              return (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => updateSettings({ theme: option.value })}
                  aria-pressed={active}
                  className={`inline-flex items-center gap-2 rounded-xl border px-3 py-2 text-[12.5px] font-medium transition-colors ${
                    active
                      ? 'border-brand/40 bg-brand-soft text-brand'
                      : 'border-line bg-surface text-muted hover:text-ink'
                  }`}
                >
                  <Icon className="h-4 w-4" /> {option.label}
                  {active ? <Check className="h-3.5 w-3.5" /> : null}
                </button>
              );
            })}
          </div>

          <div className="mt-3 divide-y divide-line">
            <Toggle
              label="Reduce motion"
              description="Disable transitions and entrance animations across the app."
              checked={state.settings.reduceMotion}
              onChange={(value) => updateSettings({ reduceMotion: value })}
            />
            <Toggle
              label="Sound effects"
              description="Short tones for correct and incorrect answers."
              checked={state.settings.soundEffects}
              onChange={(value) => updateSettings({ soundEffects: value })}
            />
          </div>
        </Card>

        <Card className="p-5">
          <SectionTitle>Default assistance</SectionTitle>
          <p className="text-[12.5px] leading-relaxed text-muted">
            This sets which hints are offered by default. You can switch during a session; the score
            only changes when you actually open a hint.
          </p>
          <div role="radiogroup" aria-label="Default assistance level" className="mt-3 space-y-2">
            {assistanceLevels.map((level) => {
              const active = state.settings.assistance === level.id;
              return (
                <button
                  key={level.id}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  onClick={() => updateSettings({ assistance: level.id })}
                  className={`flex w-full items-start gap-3 rounded-xl border p-3 text-left transition-colors ${
                    active
                      ? 'border-brand/40 bg-brand-soft'
                      : 'border-line bg-surface hover:border-line-strong'
                  }`}
                >
                  <span
                    className={`mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-none text-[11px] font-bold ${
                      active ? 'bg-acid text-on-acid' : 'bg-surface-3 text-muted'
                    }`}
                  >
                    {level.id}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="flex items-center justify-between gap-2">
                      <span className="text-[13px] font-semibold text-ink">{level.name}</span>
                      <Badge tone={active ? 'brand' : 'neutral'}>hints cap at {level.ceiling}</Badge>
                    </span>
                    <span className="mt-0.5 block text-[11.5px] leading-relaxed text-muted">
                      {level.description}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
          <p className="mt-2 text-[10.5px] leading-relaxed text-faint">
            The cap only applies if you actually open a hint. Answering from memory always scores 100,
            whichever level you selected.
          </p>
        </Card>

        <Card className="p-5">
          <SectionTitle>Curriculum progression</SectionTitle>
          <p className="text-[12.5px] leading-relaxed text-muted">
            Stages are never locked. Guided mode recommends the next stage once the previous one
            reaches the threshold; open mode recommends everything.
          </p>
          <div className="mt-3 space-y-3">
            <Segmented
              label="Stage progression"
              size="sm"
              value={state.settings.progression}
              onChange={(value) => updateSettings({ progression: value })}
              options={[
                { value: 'guided', label: 'Guided' },
                { value: 'open', label: 'Open' },
              ]}
            />
            <div>
              <p className="label-mono mb-1 text-faint">Recommend the next stage at</p>
              <Segmented
                label="Stage threshold"
                size="sm"
                value={String(state.settings.stageThreshold)}
                onChange={(value) => updateSettings({ stageThreshold: Number(value) })}
                options={['0.4', '0.6', '0.8'].map((value) => ({ value, label: `${Math.round(Number(value) * 100)}%` }))}
              />
            </div>
            <div>
              <p className="label-mono mb-1 text-faint">Highest difficulty in sessions</p>
              <Segmented
                label="Maximum difficulty"
                size="sm"
                value={String(state.settings.maxDifficulty)}
                onChange={(value) => updateSettings({ maxDifficulty: Number(value) as 1 | 2 | 3 })}
                options={[
                  { value: '1', label: 'Basis' },
                  { value: '2', label: 'Gevorderd' },
                  { value: '3', label: 'Uitdaging' },
                ]}
              />
            </div>
          </div>
        </Card>

        <Card className="p-5">
          <SectionTitle>Audio</SectionTitle>
          <div className="divide-y divide-line">
            <Toggle
              label="Autoplay listening exercises"
              description="Start the Dutch audio as soon as a listening question appears."
              checked={state.settings.autoPlayAudio}
              onChange={(value) => updateSettings({ autoPlayAudio: value })}
            />
          </div>
          <label htmlFor="rate" className="mt-3 block text-[11px] font-medium uppercase tracking-wider text-faint">
            Speech rate · {state.settings.speechRate.toFixed(2)}×
          </label>
          <input
            id="rate"
            type="range"
            min={0.6}
            max={1.3}
            step={0.05}
            value={state.settings.speechRate}
            onChange={(event) => updateSettings({ speechRate: Number(event.target.value) })}
            className="mt-1 w-full accent-[var(--brand)]"
          />
          <div className="mt-2 flex flex-wrap gap-2">
            <Button
              size="sm"
              variant="secondary"
              onClick={() => speakDutch('De trein vertrekt om tien uur van spoor vijf.', { rate: state.settings.speechRate })}
            >
              <Volume2 className="h-3.5 w-3.5" /> Test the Dutch voice
            </Button>
            <Button
              size="sm"
              variant="ghost"
              onClick={() =>
                updateSettings({
                  autoPlayAudio: defaultSettings.autoPlayAudio,
                  speechRate: defaultSettings.speechRate,
                })
              }
            >
              Reset audio defaults
            </Button>
          </div>
          <p className="mt-2 text-[11px] leading-relaxed text-faint">
            Audio uses your browser’s built-in Dutch voice. No recordings, no network calls.
          </p>
        </Card>
      </div>

      <Card className="p-5">
        <SectionTitle>Scoring reference</SectionTitle>
        <div className="overflow-hidden rounded-xl border border-line">
          <table className="w-full text-left text-[12.5px]">
            <thead className="bg-surface-2 text-[10px] uppercase tracking-wider text-faint">
              <tr>
                <th className="px-3 py-2 font-medium">Situation</th>
                <th className="px-3 py-2 text-right font-medium">Points</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {[
                ['Correct, exam mode (no help)', '100'],
                ['Correct with a contextual hint', '80'],
                ['Correct with translation, rule or example', '60'],
                ['Correct on a retry', '0'],
                ['Correct after revealing the answer', '0'],
                ['Incorrect', '0'],
              ].map(([label, points]) => (
                <tr key={label}>
                  <td className="px-3 py-1.5 text-muted">{label}</td>
                  <td className="px-3 py-1.5 text-right font-semibold tabular-nums text-ink">
                    {points}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-2 flex items-start gap-1.5 text-[11px] text-faint">
          <Info className="mt-0.5 h-3 w-3 shrink-0" />
          Points measure the exercise. Spaced repetition uses the quality of your first attempt, which
          is why retrying does not reset the schedule.
        </p>
      </Card>

      <Card className="p-5">
        <SectionTitle>Your data</SectionTitle>
        <div className="grid gap-3 sm:grid-cols-3">
          <div className="rounded-xl border border-line bg-surface-2 p-3">
            <p className="text-[10px] uppercase tracking-wider text-faint">Answers logged</p>
            <p className="text-lg font-semibold tabular-nums text-ink">{stats.exercises}</p>
            <p className="text-[10.5px] text-faint">{formatDuration(stats.timeMs)} learning time</p>
          </div>
          <div className="rounded-xl border border-line bg-surface-2 p-3">
            <p className="text-[10px] uppercase tracking-wider text-faint">Review cards</p>
            <p className="text-lg font-semibold tabular-nums text-ink">
              {Object.keys(state.srs).length}
            </p>
            <p className="text-[10.5px] text-faint">Scheduled items</p>
          </div>
          <div className="rounded-xl border border-line bg-surface-2 p-3">
            <p className="text-[10px] uppercase tracking-wider text-faint">Stored on device</p>
            <p className="text-lg font-semibold tabular-nums text-ink">{storageKb} KB</p>
            <p className="text-[10.5px] text-faint">localStorage · no server</p>
          </div>
        </div>

        <div className="mt-3 flex flex-wrap gap-2">
          <Button variant="secondary" onClick={download}>
            <Download className="h-4 w-4" /> Export backup
          </Button>
          <Button variant="secondary" onClick={() => fileRef.current?.click()}>
            <Upload className="h-4 w-4" /> Import backup
          </Button>
          <input
            ref={fileRef}
            type="file"
            accept="application/json"
            className="sr-only"
            onChange={(event) => void handleImport(event.target.files?.[0])}
          />
          <Button
            variant="ghost"
            onClick={() => {
              resetSettings();
              setImportMessage({ ok: true, text: 'Preferences reset to defaults. Progress untouched.' });
            }}
          >
            Reset preferences
          </Button>
          <Button variant="danger" onClick={() => setResetOpen(true)}>
            <Trash2 className="h-4 w-4" /> Reset progress
          </Button>
        </div>
        {importMessage ? (
          <p
            role="status"
            className={`mt-2 rounded-lg border px-3 py-2 text-[12px] ${
              importMessage.ok
                ? 'border-ok/30 bg-ok-soft text-ok'
                : 'border-danger/30 bg-danger-soft text-danger'
            }`}
          >
            {importMessage.text}
          </p>
        ) : null}
        <p className="mt-2 text-[10.5px] leading-relaxed text-faint">
          The app works fully offline once loaded. Export a backup before clearing browser data; there is
          no account and no server copy.
        </p>
      </Card>

      <div className="grid gap-5 sm:grid-cols-2">
        <Card className="p-5">
          <SectionTitle>Keyboard</SectionTitle>
          <ul className="space-y-1.5 text-[12.5px] text-muted">
            <li className="flex items-center justify-between gap-2">
              <span>Check / submit an answer</span> <Kbd>Enter</Kbd>
            </li>
            <li className="flex items-center justify-between gap-2">
              <span>Pick a multiple-choice option</span>
              <span className="flex items-center gap-1">
                <Kbd>1</Kbd>–<Kbd>4</Kbd>
              </span>
            </li>
            <li className="flex items-center justify-between gap-2">
              <span>Submit a written answer</span>
              <span className="flex items-center gap-1">
                <Kbd>Ctrl</Kbd> + <Kbd>Enter</Kbd>
              </span>
            </li>
            <li className="flex items-center justify-between gap-2">
              <span>Close a dialog</span> <Kbd>Esc</Kbd>
            </li>
          </ul>
        </Card>

        <Card className="p-5">
          <SectionTitle>This week</SectionTitle>
          <div className="flex items-end gap-1.5">
            {activity.map((day) => {
              const max = Math.max(1, ...activity.map((entry) => entry.exercises));
              return (
                <div key={day.day} className="flex-1">
                  <div className="flex h-16 items-end overflow-hidden rounded bg-surface-3">
                    <div
                      className="w-full rounded-t bg-brand/80"
                      style={{ height: `${Math.max(4, (day.exercises / max) * 100)}%` }}
                      title={`${day.exercises} exercises`}
                    />
                  </div>
                  <p className="mt-1 text-center text-[9.5px] text-faint">{day.weekday}</p>
                </div>
              );
            })}
          </div>
          <div className="mt-2 flex items-center justify-between text-[11px] text-muted">
            <span className="inline-flex items-center gap-1">
              <Flame className="h-3.5 w-3.5 text-brand" /> {currentStreak(state.events)} day streak
            </span>
            <span>{activity.reduce((sum, day) => sum + day.exercises, 0)} answers</span>
          </div>
          <ProgressBar
            value={Math.min(
              state.settings.dailyGoal,
              activity[activity.length - 1]?.exercises ?? 0,
            )}
            max={state.settings.dailyGoal}
            className="mt-2 h-1.5"
            tone="ok"
            label="Today's goal"
          />
          <ButtonLink to="/statistics" variant="ghost" size="sm" className="mt-2 px-0">
            Full statistics →
          </ButtonLink>
        </Card>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 pb-4">
        <p className="text-[11px] text-faint">
          Dutch Learning Lab · content and engine are separate · {dayKey()}
        </p>
        <Button variant="ghost" size="sm" onClick={() => window.location.reload()}>
          <RotateCcw className="h-3.5 w-3.5" /> Reload app
        </Button>
      </div>

      <Modal
        open={resetOpen}
        onClose={() => setResetOpen(false)}
        title="Reset all learning progress?"
        description="This deletes every review card, answer and streak on this device."
        footer={
          <div className="flex justify-end gap-2">
            <Button variant="ghost" onClick={() => setResetOpen(false)}>
              Keep my progress
            </Button>
            <Button
              variant="danger"
              onClick={() => {
                resetProgress();
                setResetOpen(false);
                setImportMessage({ ok: true, text: 'Progress cleared. A clean schedule starts with your next answer.' });
              }}
            >
              <Trash2 className="h-4 w-4" /> Delete progress
            </Button>
          </div>
        }
      >
        <p className="text-[13px] leading-relaxed text-muted">
          Vocabulary, grammar and exercises stay untouched. You will lose the review schedule, all
          recorded answers, statistics and the streak. Export a backup first if you might want this
          data again — it cannot be recovered from a server, because there is no server.
        </p>
      </Modal>
    </div>
  );
}
