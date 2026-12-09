import { useEffect, useState } from 'react';
import { NavLink, Outlet, useLocation } from 'react-router-dom';
import {
  BarChart3,
  BookOpen,
  Flame,
  GraduationCap,
  Languages,
  LayoutDashboard,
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
  { to: '/vocabulary', label: 'Vocabulary', icon: BookOpen },
  { to: '/lists', label: 'Word lists', icon: ListChecks },
  { to: '/grammar', label: 'Grammar', icon: Languages },
  { to: '/review', label: 'Daily Review', icon: RotateCcw },
  { to: '/statistics', label: 'Statistics', icon: BarChart3 },
  { to: '/settings', label: 'Settings', icon: Settings },
];

const mobileItems = [
  { to: '/', label: 'Home', icon: LayoutDashboard, end: true },
  { to: '/learn', label: 'Learn', icon: GraduationCap },
  { to: '/vocabulary', label: 'Words', icon: BookOpen },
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
        className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-brand to-[#d97706] text-[15px] font-black text-white shadow-soft"
      >
        NL
      </span>
      {compact ? null : (
        <span className="leading-tight">
          <span className="block text-[13px] font-semibold tracking-tight text-ink">
            Dutch Learning Lab
          </span>
          <span className="block text-[10px] font-medium uppercase tracking-[0.14em] text-faint">
            A1 → A2
          </span>
        </span>
      )}
    </div>
  );
}

function navLinkClass(active: boolean, compact = false): string {
  return cn(
    'group flex items-center gap-2.5 rounded-xl font-medium transition-colors',
    compact ? 'px-3 py-2 text-sm' : 'px-3 py-2 text-[13.5px]',
    active
      ? 'bg-brand-soft text-brand'
      : 'text-muted hover:bg-surface-2 hover:text-ink',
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
    <div className="rounded-xl border border-line bg-surface-2 p-3">
      <div className="flex items-center justify-between gap-2">
        <span className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-faint">
          <Target className="h-3.5 w-3.5" /> Daily goal
        </span>
        <span className="text-[11px] font-semibold text-ink tabular-nums">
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
      <div className="mt-2.5 flex items-center justify-between text-[11px] text-muted">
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
      className="flex w-full items-center gap-2 rounded-lg px-2 py-1.5 text-[12px] font-medium text-muted transition-colors hover:bg-surface-2 hover:text-ink"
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
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-brand focus:px-3 focus:py-2 focus:text-sm focus:font-medium focus:text-brand-ink"
      >
        Skip to content
      </a>

      <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 flex-col border-r border-line bg-surface px-4 py-5 lg:flex">
        <div className="px-1">
          <BrandMark />
        </div>

        <nav aria-label="Main navigation" className="mt-7 flex flex-col gap-0.5">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) => navLinkClass(isActive)}
              >
                <Icon className="h-4 w-4 shrink-0" />
                <span className="flex-1">{item.label}</span>
                {item.to === '/review' && due > 0 ? (
                  <span className="rounded-full bg-brand px-1.5 py-0.5 text-[10px] font-bold text-brand-ink tabular-nums">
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
            <p className="mt-2 px-2 text-[10px] leading-relaxed text-faint">
              Level {state.profile.level} · saved on this device
            </p>
          </div>
        </div>
      </aside>

      <div className="lg:pl-64">
        <header className="sticky top-0 z-20 flex h-14 items-center justify-between border-b border-line bg-bg/85 px-4 backdrop-blur-md lg:hidden">
          <BrandMark />
          <div className="flex items-center gap-1.5">
            <span className="inline-flex items-center gap-1 rounded-full border border-line bg-surface px-2.5 py-1 text-xs font-semibold text-ink">
              <Flame className={cn('h-3.5 w-3.5', streak > 0 ? 'text-brand' : 'text-faint')} />
              {streak}
            </span>
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              className="grid h-9 w-9 place-items-center rounded-lg border border-line bg-surface text-muted"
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
        className="fixed inset-x-0 bottom-0 z-20 border-t border-line bg-surface/95 backdrop-blur-md lg:hidden"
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
                    'flex flex-1 flex-col items-center gap-1 rounded-lg px-1 py-1.5 text-[10px] font-medium transition-colors',
                    isActive ? 'text-brand' : 'text-muted',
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
            className="flex flex-1 flex-col items-center gap-1 rounded-lg px-1 py-1.5 text-[10px] font-medium text-muted"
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
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) => navLinkClass(isActive, true)}
              >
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
