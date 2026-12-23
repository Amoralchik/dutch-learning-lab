import { describe, expect, it } from 'vitest';
import { buildExam, examFormats, examScores } from './exam';
import { emptyItemState } from '../lib/store';
import type { SessionState } from '../lib/progress';
import { backupReminder } from '../lib/backup';

describe('mock exam', () => {
  it('fills every section with the promised number of questions, without repeats', () => {
    for (const level of ['A1', 'A2'] as const) {
      for (const format of examFormats) {
        for (let seed = 1; seed <= 20; seed += 1) {
          const { exercises, skills } = buildExam(format, level, seed);
          const count = (skill: string) => skills.filter((entry) => entry === skill).length;
          expect(new Set(exercises.map((exercise) => exercise.id)).size).toBe(exercises.length);
          expect(exercises).toHaveLength(skills.length);
          expect([count('reading'), count('listening'), count('vocabulary'), count('grammar'), count('writing')]).toEqual([
            format.texts * 3, format.listening, format.vocabulary, format.grammar, format.writing,
          ]);
          if (level === 'A1') expect(exercises.every((exercise) => exercise.level === 'A1')).toBe(true);
          const read = new Set(exercises.flatMap((exercise) => exercise.passageId ?? []));
          const heard = exercises.filter((exercise) => exercise.id.startsWith('passage:listen:'));
          expect(heard.length).toBeGreaterThan(0);
          expect(heard.every((exercise) => !read.has(exercise.id.split(':')[2]!))).toBe(true);
        }
      }
    }
  });

  it('counts unanswered questions as wrong', () => {
    const { exercises, skills } = buildExam(examFormats[0]!, 'A2', 7);
    const session: SessionState = {
      id: 's', title: '', kind: 'exam', createdAt: 0, exercises, index: 0, assistance: 0,
      items: exercises.map((exercise, index) => ({
        exerciseId: exercise.id,
        state: { ...emptyItemState(0), status: index === 0 ? 'correct' : 'unanswered' },
      })),
      exam: { durationMs: 1, endsAt: 1, skills },
    };
    expect(examScores(session)[0]).toEqual({ skill: 'reading', correct: 1, total: 3 });
    expect(examScores(session).slice(1).every((score) => score.correct === 0 && score.total > 0)).toBe(true);
  });
});

describe('backup reminder', () => {
  const NOW = 1_700_000_000_000;
  const DAY = 86_400_000;
  const events = (count: number, at: number) => Array.from({ length: count }, () => ({ at })) as never[];

  it('waits until there is something to lose', () => {
    expect(backupReminder({ events: events(49, NOW) }, NOW)).toBeNull();
    expect(backupReminder({ events: events(50, NOW) }, NOW)).toEqual({ unsaved: 50 });
  });

  it('counts only answers since the last backup, after two weeks', () => {
    const lastBackupAt = NOW - 20 * DAY;
    const all = [...events(80, lastBackupAt - DAY), ...events(60, NOW - DAY)];
    expect(backupReminder({ events: all, lastBackupAt }, NOW)).toEqual({ unsaved: 60 });
    expect(backupReminder({ events: all, lastBackupAt: NOW - 13 * DAY }, NOW)).toBeNull();
    expect(backupReminder({ events: all, backupSnoozedUntil: NOW + 1 }, NOW)).toBeNull();
  });
});
