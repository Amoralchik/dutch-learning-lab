import { useEffect, useState } from 'react';
import { NavLink, Outlet, useLocation } from 'react-router-dom';
import {
  Route,
  BarChart3,
  BookOpen,
  Flame,
  GraduationCap,
  Languages,
  LayoutDashboard,
  Mic,
  Newspaper,
  ListChecks,
  Menu,
  Monitor,
  Moon,
  RotateCcw,
  Settings,
  Sun,
  Target,
} from 'lucide-react';
import { cn } from '../../lib/utils';
import { dueCardCount, updateSettings, useAppState, type ThemeMode } from '../../lib/store';
import { currentStreak, todayActivity } from '../../lib/stats';
import { Badge, ProgressBar } from '../ui/primitives';
import { Modal } from '../ui/Modal';

const navItems = [
  { to: '/', label: 'Dashboard', icon: LayoutDashboard, end: true },
  { to: '/learn', label: 'Learn', icon: GraduationCap },
  { to: '/curriculum', label: 'Curriculum', icon: Route },
  { to: '/vocabulary', label: 'Vocabulary', icon: BookOpen },
  { to: '/lists', label: 'Word lists', icon: ListChecks },
  { to: '/grammar', label: 'Grammar', icon: Languages },
  { to: '/reading', label: 'Reading', icon: Newspaper },
  { to: '/speaking', label: 'Speaking', icon: Mic },
  { to: '/review', label: 'Daily Review', icon: RotateCcw },
  { to: '/statistics', label: 'Statistics', icon: BarChart3 },
  { to: '/settings', label: 'Settings', icon: Settings },
];

const mobileItems = [
  { to: '/', label: 'Home', icon: LayoutDashboard, end: true },
  { to: '/learn', label: 'Learn', icon: GraduationCap },
  { to: '/curriculum', label: 'Course', icon: Route },
  { to: '/review', label: 'Review', icon: RotateCcw },
  { to: '/statistics', label: 'Stats', icon: BarChart3 },
];

const themeOrder: ThemeMode[] = ['light', 'dark', 'system'];
const themeMeta: Record<ThemeMode, { icon: typeof Sun; label: string }> = {
  light: { icon: Sun, label: 'Light' },
  dark: { icon: Moon, label: 'Dark' },
  system: { icon: Monitor, label: 'System' },
};

function BrandMark({ compact = false }: { compact?: boolean }) {
  return (
    <div className="flex items-center gap-2.5">
      <span
        aria-hidden
        className="font-display grid h-10 w-10 place-items-center bg-acid pt-0.5 text-[19px] text-on-acid"
      >
        NL
      </span>
      {compact ? null : (
        <span className="font-display block text-[15px] uppercase leading-[0.95] tracking-[-0.03em] text-ink">
          Dutch
          <br />
          Learning.lab
        </span>
      )}
    </div>
  );
}

function navLinkClass(active: boolean, compact = false): string {
  return cn(
    'group flex items-center gap-2.5 font-mono transition-colors',
    compact ? 'px-3 py-2.5 text-[13px]' : 'px-3 py-2 text-[12.5px]',
    active
      ? 'bg-acid font-bold text-on-acid'
      : 'text-muted hover:bg-surface-3 hover:text-ink',
  );
}

function NavIndex({ index }: { index: number }) {
  return (
    <span aria-hidden className="w-5 shrink-0 text-[11px] tabular-nums opacity-60">
      {String(index + 1).padStart(2, '0')}
    </span>
  );
}

function DailyGoalCard() {
  const state = useAppState();
  const today = todayActivity(state.events);
  const goal = Math.max(1, state.settings.dailyGoal);
  const streak = currentStreak(state.events);
  const due = dueCardCount();
  const done = today.exercises >= goal;

  return (
    <div className="border-2 border-ink bg-surface p-3">
      <div className="flex items-center justify-between gap-2">
        <span className="label-mono flex items-center gap-1.5 text-faint">
          <Target className="h-3.5 w-3.5" /> Daily goal
        </span>
        <span className="font-mono text-[12px] font-bold text-ink tabular-nums">
          {today.exercises}/{goal}
        </span>
      </div>
      <ProgressBar
        value={Math.min(today.exercises, goal)}
        max={goal}
        className="mt-2"
        tone={done ? 'ok' : 'brand'}
        label="Daily goal progress"
      />
      <div className="mt-2.5 flex items-center justify-between font-mono text-[11px] text-muted">
        <span className="inline-flex items-center gap-1">
          <Flame className={cn('h-3.5 w-3.5', streak > 0 ? 'text-brand' : 'text-faint')} />
          {streak} day{streak === 1 ? '' : 's'}
        </span>
        <span>{due} due</span>
      </div>
    </div>
  );
}

function ThemeSwitcher() {
  const { settings } = useAppState();
  const meta = themeMeta[settings.theme];
  const Icon = meta.icon;
  return (
    <button
      type="button"
      onClick={() => {
        const index = themeOrder.indexOf(settings.theme);
        const next = themeOrder[(index + 1) % themeOrder.length] ?? 'system';
        updateSettings({ theme: next });
      }}
      className="flex w-full items-center gap-2 px-2 py-1.5 font-mono text-[11.5px] text-muted transition-colors hover:bg-surface-3 hover:text-ink"
      aria-label={`Theme: ${meta.label}. Switch theme`}
    >
      <Icon className="h-3.5 w-3.5" />
      Theme · {meta.label}
    </button>
  );
}

export function AppShell() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const state = useAppState();
  const streak = currentStreak(state.events);
  const due = dueCardCount();

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  return (
    <div className="min-h-full bg-bg">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-acid focus:px-3 focus:py-2 focus:text-sm focus:font-medium focus:text-brand-ink"
      >
        Skip to content
      </a>

      <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 flex-col border-r-2 border-ink bg-surface px-4 py-5 lg:flex">
        <div className="px-1">
          <BrandMark />
        </div>

        <nav aria-label="Main navigation" className="mt-7 flex flex-col gap-0.5">
          {navItems.map((item, index) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) => navLinkClass(isActive)}
              >
                <NavIndex index={index} />
                <Icon className="h-4 w-4 shrink-0" />
                <span className="flex-1">{item.label}</span>
                {item.to === '/review' && due > 0 ? (
                  <span className="border border-current px-1.5 py-0.5 font-mono text-[10px] font-bold tabular-nums">
                    {due}
                  </span>
                ) : null}
              </NavLink>
            );
          })}
        </nav>

        <div className="mt-auto space-y-3 pt-6">
          <DailyGoalCard />
          <div className="px-1">
            <ThemeSwitcher />
            <p className="mt-2 px-2 font-mono text-[10px] uppercase leading-relaxed tracking-wider text-faint">
              Level {state.profile.level} · saved on this device
            </p>
          </div>
        </div>
      </aside>

      <div className="lg:pl-64">
        <header className="sticky top-0 z-20 flex h-14 items-center justify-between border-b-2 border-ink bg-bg/90 px-4 backdrop-blur-md lg:hidden">
          <BrandMark />
          <div className="flex items-center gap-1.5">
            <span className="inline-flex items-center gap-1 border-2 border-ink bg-surface px-2.5 py-1 font-mono text-xs font-bold text-ink">
              <Flame className={cn('h-3.5 w-3.5', streak > 0 ? 'text-brand' : 'text-faint')} />
              {streak}
            </span>
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              className="grid h-9 w-9 place-items-center border-2 border-ink bg-surface text-ink"
              aria-label="Open menu"
            >
              <Menu className="h-4 w-4" />
            </button>
          </div>
        </header>

        <main
          id="main"
          className="mx-auto w-full max-w-6xl px-4 pb-28 pt-6 sm:px-6 lg:px-8 lg:pb-14 lg:pt-9"
        >
          <Outlet />
        </main>
      </div>

      <nav
        aria-label="Mobile navigation"
        className="fixed inset-x-0 bottom-0 z-20 border-t-2 border-ink bg-surface/95 backdrop-blur-md lg:hidden"
      >
        <div className="mx-auto flex max-w-md items-stretch justify-between px-2 pb-[max(0.35rem,env(safe-area-inset-bottom))] pt-1.5">
          {mobileItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  cn(
                    'relative flex flex-1 flex-col items-center gap-1 px-1 py-1.5 font-mono text-[10px] uppercase tracking-wide transition-colors',
                    isActive
                      ? 'font-bold text-ink before:absolute before:inset-x-3 before:-top-1.5 before:h-1 before:bg-acid'
                      : 'text-muted',
                  )
                }
              >
                <Icon className="h-[18px] w-[18px]" />
                {item.label}
              </NavLink>
            );
          })}
          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            className="flex flex-1 flex-col items-center gap-1 px-1 py-1.5 font-mono text-[10px] uppercase tracking-wide text-muted"
          >
            <Settings className="h-[18px] w-[18px]" />
            More
          </button>
        </div>
      </nav>

      <Modal
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        title="Menu"
        description="Every part of the lab, plus your daily goal."
      >
        <div className="space-y-1">
          {navItems.map((item, index) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) => navLinkClass(isActive, true)}
              >
                <NavIndex index={index} />
                <Icon className="h-4 w-4" />
                <span className="flex-1">{item.label}</span>
                {item.to === '/review' && due > 0 ? <Badge tone="brand">{due} due</Badge> : null}
              </NavLink>
            );
          })}
        </div>
        <div className="mt-4 border-t border-line pt-4">
          <DailyGoalCard />
          <div className="mt-2">
            <ThemeSwitcher />
          </div>
        </div>
      </Modal>
    </div>
  );
}
