/** Saving a backup file, and deciding when to remind the learner to make one. */
import { exportProgress, markBackup, type AppState } from './store';
import { dayKey } from './utils';

const DAY = 86_400_000;
/** Below this there is little to lose. */
export const REMIND_AFTER_ANSWERS = 50;
export const REMIND_AFTER_DAYS = 14;
export const SNOOZE_DAYS = 7;

export function downloadBackup(): void {
  markBackup();
  const url = URL.createObjectURL(new Blob([exportProgress()], { type: 'application/json' }));
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = `dutch-learning-lab-${dayKey()}.json`;
  anchor.click();
  URL.revokeObjectURL(url);
}

type BackupState = Pick<AppState, 'events' | 'lastBackupAt' | 'backupSnoozedUntil'>;

/** How many answers a lost browser profile would cost, or null when no reminder is needed. */
export function backupReminder(state: BackupState, now = Date.now()): { unsaved: number } | null {
  if (state.backupSnoozedUntil && now < state.backupSnoozedUntil) return null;
  const since = state.lastBackupAt ?? 0;
  if (now - since < REMIND_AFTER_DAYS * DAY) return null;
  const unsaved = state.events.filter((event) => event.at > since).length;
  return unsaved >= REMIND_AFTER_ANSWERS ? { unsaved } : null;
}
