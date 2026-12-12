import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ChevronDown,
  ChevronUp,
  Download,
  Lock,
  Plus,
  Trash2,
} from 'lucide-react';
import { WorkspaceLayout } from './components/WorkspaceLayout';
import { ChoreChartCanvas, THEME_OPTIONS } from './components/ChoreChartCanvas';
import { CHORE_ICON_OPTIONS, ChoreIconPreview } from './components/ChoreIcons';
import type {
  CellStyle,
  ChoreIconId,
  ChoreItem,
  ChorePresetId,
  HostContext,
  HostTier,
  PaperSize,
  ThemeId,
  ToastNotice,
  WeekStart,
} from './types/print';
import {
  DEFAULT_HOST_CONTEXT,
  PAPER_CONFIGS,
  exportSvgStream,
  formatBytes,
  isStandaloneWindow,
  subscribeHostInit,
} from './utils/printBridge';
import { buildStorageKey, usePersistedFormState } from './utils/formStorage';

const TOOL_SLUG = 'kids-daily-routine-chore-reward-chart-maker';
const FORM_STORAGE_KEY = buildStorageKey(TOOL_SLUG, 1);
const SHEET_PAGE_COUNT = 1;
const MIN_CHORES = 5;
const MAX_CHORES = 10;

interface ChoreChartFormState extends Record<string, unknown> {
  childName: string;
  chartTitle: string;
  weekOf: string;
  rewardGoal: string;
  starGoal: number;
  chores: ChoreItem[];
  weekStart: WeekStart;
  cellStyle: CellStyle;
  paperSize: PaperSize;
  themeId: ThemeId;
}

interface ChorePresetConfig {
  id: ChorePresetId;
  label: string;
  starGoal: number;
  chores: ChoreItem[];
}

const CHORE_PRESETS: ChorePresetConfig[] = [
  {
    id: 'little-kids',
    label: 'Little Kids',
    starGoal: 25,
    chores: [
      { id: 'lk-1', label: 'Brush Teeth', icon: 'tooth' },
      { id: 'lk-2', label: 'Make My Bed', icon: 'bed' },
      { id: 'lk-3', label: 'Pick Up Toys', icon: 'toys' },
      { id: 'lk-4', label: 'Eat Fruits & Veggies', icon: 'apple' },
      { id: 'lk-5', label: 'Help Feed the Pet', icon: 'pet' },
      { id: 'lk-6', label: 'Bedtime Story', icon: 'book' },
    ],
  },
  {
    id: 'school-age',
    label: 'School Age',
    starGoal: 30,
    chores: [
      { id: 'sa-1', label: 'Brush Teeth Morning & Night', icon: 'tooth' },
      { id: 'sa-2', label: 'Make Bed Every Morning', icon: 'bed' },
      { id: 'sa-3', label: 'Pack School Backpack', icon: 'backpack' },
      { id: 'sa-4', label: 'Read for 20 Minutes', icon: 'book' },
      { id: 'sa-5', label: 'Put Away Toys & Games', icon: 'toys' },
      { id: 'sa-6', label: 'Feed & Care for Pet', icon: 'pet' },
      { id: 'sa-7', label: 'Eat a Healthy Snack', icon: 'apple' },
    ],
  },
  {
    id: 'weekend',
    label: 'Weekend',
    starGoal: 24,
    chores: [
      { id: 'wk-1', label: 'Make Bed & Tidy Room', icon: 'bed' },
      { id: 'wk-2', label: 'Brush Teeth', icon: 'tooth' },
      { id: 'wk-3', label: 'Put Away Toys & Books', icon: 'toys' },
      { id: 'wk-4', label: 'Help Feed the Pet', icon: 'pet' },
      { id: 'wk-5', label: 'Weekend Reading Time', icon: 'book' },
      { id: 'wk-6', label: 'Family Helper Star Task', icon: 'star' },
    ],
  },
];

const DEFAULT_CHORES: ChoreItem[] = CHORE_PRESETS[1].chores.map((item) => ({
  ...item,
}));

const DEFAULT_FORM_STATE: ChoreChartFormState = {
  childName: 'Maya',
  chartTitle: 'My Weekly Routine & Chore Chart',
  weekOf: '',
  rewardGoal: 'Family Movie & Ice Cream Night',
  starGoal: 30,
  chores: DEFAULT_CHORES,
  weekStart: 'sunday',
  cellStyle: 'stars',
  paperSize: 'letter',
  themeId: 'ink-saver',
};

const VALID_THEME_IDS = new Set<ThemeId>(THEME_OPTIONS.map((option) => option.id));
const VALID_ICON_IDS = new Set<ChoreIconId>(
  CHORE_ICON_OPTIONS.map((option) => option.id)
);

function sanitizeChores(rawChores: unknown, fallback: ChoreItem[]): ChoreItem[] {
  if (!Array.isArray(rawChores)) {
    return fallback.map((item) => ({ ...item }));
  }

  const cleaned: ChoreItem[] = [];
  rawChores.slice(0, MAX_CHORES).forEach((entry, index) => {
    if (!entry || typeof entry !== 'object') {
      return;
    }
    const candidate = entry as Record<string, unknown>;
    const id =
      typeof candidate.id === 'string' && candidate.id.trim().length > 0
        ? candidate.id.trim().slice(0, 32)
        : `chore-${index + 1}`;
    const label =
      typeof candidate.label === 'string'
        ? candidate.label.slice(0, 36)
        : `Daily Chore ${index + 1}`;
    const icon: ChoreIconId =
      typeof candidate.icon === 'string' &&
      VALID_ICON_IDS.has(candidate.icon as ChoreIconId)
        ? (candidate.icon as ChoreIconId)
        : 'star';

    cleaned.push({ id, label, icon });
  });

  if (cleaned.length < MIN_CHORES) {
    const existingIds = new Set(cleaned.map((c) => c.id));
    for (const item of fallback) {
      if (cleaned.length >= MIN_CHORES) break;
      const nextId = existingIds.has(item.id)
        ? `${item.id}-${cleaned.length + 1}`
        : item.id;
      existingIds.add(nextId);
      cleaned.push({ ...item, id: nextId });
    }
  }

  return cleaned.slice(0, MAX_CHORES);
}

function sanitizeFormState(
  raw: Record<string, unknown>,
  defaults: ChoreChartFormState
): ChoreChartFormState {
  const childName =
    typeof raw.childName === 'string'
      ? raw.childName.slice(0, 40)
      : defaults.childName;
  const chartTitle =
    typeof raw.chartTitle === 'string'
      ? raw.chartTitle.slice(0, 60)
      : defaults.chartTitle;
  const weekOf =
    typeof raw.weekOf === 'string' ? raw.weekOf.slice(0, 30) : defaults.weekOf;
  const rewardGoal =
    typeof raw.rewardGoal === 'string'
      ? raw.rewardGoal.slice(0, 70)
      : defaults.rewardGoal;
  const starGoal =
    typeof raw.starGoal === 'number' && Number.isFinite(raw.starGoal)
      ? Math.max(5, Math.min(70, Math.round(raw.starGoal)))
      : defaults.starGoal;
  const chores = sanitizeChores(raw.chores, defaults.chores);
  const weekStart: WeekStart =
    raw.weekStart === 'sunday' || raw.weekStart === 'monday'
      ? raw.weekStart
      : defaults.weekStart;
  const cellStyle: CellStyle =
    raw.cellStyle === 'checkboxes' ||
    raw.cellStyle === 'stars' ||
    raw.cellStyle === 'circles'
      ? raw.cellStyle
      : defaults.cellStyle;
  const paperSize: PaperSize =
    raw.paperSize === 'letter' || raw.paperSize === 'a4'
      ? raw.paperSize
      : defaults.paperSize;
  const themeId: ThemeId =
    typeof raw.themeId === 'string' && VALID_THEME_IDS.has(raw.themeId as ThemeId)
      ? (raw.themeId as ThemeId)
      : defaults.themeId;

  return {
    childName,
    chartTitle,
    weekOf,
    rewardGoal,
    starGoal,
    chores,
    weekStart,
    cellStyle,
    paperSize,
    themeId,
  };
}

function toSafeFilename(childName: string, chartTitle: string): string {
  const combined = [childName.trim(), chartTitle.trim()].filter(Boolean).join(' ');
  const slug = combined
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 56);
  return `${slug || TOOL_SLUG}.pdf`;
}

export default function App() {
  const [formState, setFormState] = usePersistedFormState(
    FORM_STORAGE_KEY,
    DEFAULT_FORM_STATE,
    sanitizeFormState
  );
  const {
    childName,
    chartTitle,
    weekOf,
    rewardGoal,
    starGoal,
    chores,
    weekStart,
    cellStyle,
    paperSize,
    themeId,
  } = formState;
  const pageCount = SHEET_PAGE_COUNT;

  const [openIconPickerId, setOpenIconPickerId] = useState<string | null>(null);
  const [hostContext, setHostContext] = useState<HostContext>(DEFAULT_HOST_CONTEXT);
  const showDevTierToggle = useMemo(
    () => import.meta.env.DEV && isStandaloneWindow(),
    []
  );
  const [devTierOverride, setDevTierOverride] = useState<HostTier | null>(null);
  const [toast, setToast] = useState<ToastNotice | null>(null);

  const svgRefs = useRef<(SVGSVGElement | null)[]>([]);
  const toastTimerRef = useRef<number | null>(null);

  const updateFormField = useCallback(
    <K extends keyof ChoreChartFormState>(field: K, value: ChoreChartFormState[K]) => {
      setFormState((prev) =>
        prev[field] === value ? prev : { ...prev, [field]: value }
      );
    },
    [setFormState]
  );

  useEffect(() => {
    return subscribeHostInit((incoming) => {
      setHostContext(incoming);
    });
  }, []);

  useEffect(() => {
    svgRefs.current.length = pageCount;
  }, [pageCount]);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const showToast = useCallback((notice: Omit<ToastNotice, 'id'>) => {
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    setToast({ id: Date.now(), ...notice });
    toastTimerRef.current = window.setTimeout(() => {
      setToast(null);
      toastTimerRef.current = null;
    }, 5500);
  }, []);

  const dismissToast = useCallback(() => {
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
      toastTimerRef.current = null;
    }
    setToast(null);
  }, []);

  const handleRegisterSvg = useCallback((pageIndex: number, el: SVGSVGElement | null) => {
    svgRefs.current[pageIndex] = el;
  }, []);

  const handleReset = useCallback(() => {
    setFormState({
      ...DEFAULT_FORM_STATE,
      chores: DEFAULT_CHORES.map((item) => ({ ...item })),
    });
    setOpenIconPickerId(null);
    showToast({
      tone: 'info',
      title: 'Chart reset',
      detail: 'Restored default School Age chores, US Letter size, and Ink Saver theme.',
    });
  }, [setFormState, showToast]);

  const handleApplyPreset = useCallback(
    (preset: ChorePresetConfig) => {
      setFormState((prev) => ({
        ...prev,
        chores: preset.chores.map((item) => ({ ...item })),
        starGoal: preset.starGoal,
      }));
      setOpenIconPickerId(null);
      showToast({
        tone: 'info',
        title: `${preset.label} preset loaded`,
        detail: `Loaded ${preset.chores.length} age-appropriate chores with a ${preset.starGoal}-star weekly goal.`,
      });
    },
    [setFormState, showToast]
  );

  const handleUpdateChoreLabel = useCallback(
    (id: string, nextLabel: string) => {
      setFormState((prev) => ({
        ...prev,
        chores: prev.chores.map((item) =>
          item.id === id ? { ...item, label: nextLabel.slice(0, 36) } : item
        ),
      }));
    },
    [setFormState]
  );

  const handleUpdateChoreIcon = useCallback(
    (id: string, nextIcon: ChoreIconId) => {
      setFormState((prev) => ({
        ...prev,
        chores: prev.chores.map((item) =>
          item.id === id ? { ...item, icon: nextIcon } : item
        ),
      }));
      setOpenIconPickerId(null);
    },
    [setFormState]
  );

  const handleMoveChore = useCallback(
    (index: number, direction: -1 | 1) => {
      setFormState((prev) => {
        const targetIndex = index + direction;
        if (targetIndex < 0 || targetIndex >= prev.chores.length) {
          return prev;
        }
        const nextChores = [...prev.chores];
        const [moved] = nextChores.splice(index, 1);
        nextChores.splice(targetIndex, 0, moved);
        return { ...prev, chores: nextChores };
      });
    },
    [setFormState]
  );

  const handleRemoveChore = useCallback(
    (id: string) => {
      setFormState((prev) => {
        if (prev.chores.length <= MIN_CHORES) {
          return prev;
        }
        const nextChores = prev.chores.filter((item) => item.id !== id);
        return { ...prev, chores: nextChores };
      });
      setOpenIconPickerId((current) => (current === id ? null : current));
    },
    [setFormState]
  );

  const handleAddChore = useCallback(() => {
    setFormState((prev) => {
      if (prev.chores.length >= MAX_CHORES) {
        return prev;
      }
      const fallbackIcons: ChoreIconId[] = [
        'star',
        'book',
        'toys',
        'backpack',
        'apple',
        'pet',
        'bed',
        'tooth',
      ];
      const nextIcon = fallbackIcons[prev.chores.length % fallbackIcons.length];
      const newChore: ChoreItem = {
        id: `chore-${Date.now()}-${prev.chores.length + 1}`,
        label: 'Helper Bonus Chore',
        icon: nextIcon,
      };
      return {
        ...prev,
        chores: [...prev.chores, newChore],
      };
    });
  }, [setFormState]);

  const maxWeeklyStars = chores.length * 7;
  const paper = PAPER_CONFIGS[paperSize];
  const activeTheme =
    THEME_OPTIONS.find((option) => option.id === themeId) ?? THEME_OPTIONS[0];
  const effectiveTier: HostTier =
    showDevTierToggle && devTierOverride !== null ? devTierOverride : hostContext.tier;
  const showProLock = activeTheme.isPro && effectiveTier === 'free';

  const handleExport = () => {
    const activeRefs = svgRefs.current.slice(0, pageCount);
    const result = exportSvgStream(activeRefs, {
      pageSize: paper.id,
      widthPt: paper.widthPt,
      heightPt: paper.heightPt,
      filename: toSafeFilename(childName, chartTitle),
      isProTheme: activeTheme.isPro,
    });

    if (result.pageCount === 0) {
      showToast({
        tone: 'error',
        title: 'No printable vector sheets found',
        detail: 'Unable to serialize SVG stream from the preview stage.',
      });
      return;
    }

    const sizeLabel = formatBytes(result.totalBytes);
    const proFlag = activeTheme.isPro ? 'Pro theme' : 'Free theme';

    if (result.mode === 'standalone') {
      showToast({
        tone: 'success',
        title: 'Vector SVG stream generated',
        detail: `${result.pageCount} ${result.pageCount === 1 ? 'page' : 'pages'} · ${paper.shortLabel} · ${proFlag} · ${sizeLabel}`,
      });
    } else if (result.mode === 'iframe') {
      showToast({
        tone: 'info',
        title: 'Sent to PrintReady host',
        detail: `${result.pageCount} ${result.pageCount === 1 ? 'page' : 'pages'} · ${paper.shortLabel} · ${sizeLabel}`,
      });
    } else if (result.mode === 'android') {
      showToast({
        tone: 'info',
        title: 'Sent to Android print bridge',
        detail: `${result.pageCount} ${result.pageCount === 1 ? 'page' : 'pages'} · ${paper.shortLabel} · ${sizeLabel}`,
      });
    } else {
      showToast({
        tone: 'info',
        title: 'Sent to iOS print bridge',
        detail: `${result.pageCount} ${result.pageCount === 1 ? 'page' : 'pages'} · ${paper.shortLabel} · ${sizeLabel}`,
      });
    }
  };

  const headerActions = (
    <>
      <span className="text-xs font-medium text-slate-500 sm:hidden">Paper Size</span>

      <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
        {showDevTierToggle ? (
          <div
            role="group"
            aria-label="Simulate host tier"
            className="inline-flex items-center gap-0.5 p-1 bg-slate-200/70 sm:bg-slate-100 border border-slate-200/90 sm:border-slate-200/80 rounded-xl shrink-0"
          >
            {(['free', 'pro'] as const).map((tierValue) => {
              const active = effectiveTier === tierValue;
              return (
                <button
                  key={tierValue}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setDevTierOverride(tierValue)}
                  className={`min-h-[28px] sm:min-h-[30px] px-2.5 py-1 rounded-lg text-xs font-medium capitalize transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 ${
                    active
                      ? 'bg-white text-slate-900 shadow-[0_1px_2px_rgba(15,23,42,0.08)]'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {tierValue}
                </button>
              );
            })}
          </div>
        ) : null}

        {/* Paper Size Selector (top bar across desktop & mobile) */}
        <div
          role="group"
          aria-label="Paper size"
          className="inline-flex items-center gap-0.5 p-1 bg-slate-200/70 sm:bg-slate-100 border border-slate-200/90 sm:border-slate-200/80 rounded-xl shrink-0"
        >
          {(['letter', 'a4'] as PaperSize[]).map((sizeKey) => {
            const cfg = PAPER_CONFIGS[sizeKey];
            const isSelected = paperSize === sizeKey;
            return (
              <button
                key={sizeKey}
                type="button"
                aria-pressed={isSelected}
                onClick={() => updateFormField('paperSize', sizeKey)}
                className={`min-h-[28px] sm:min-h-[30px] px-2.5 sm:px-3 py-1 rounded-lg text-xs font-medium whitespace-nowrap transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 ${
                  isSelected
                    ? 'bg-white text-slate-900 shadow-[0_1px_2px_rgba(15,23,42,0.08)]'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {cfg.shortLabel}
              </button>
            );
          })}
        </div>
      </div>
    </>
  );

  const primaryAction = (
    <button
      type="button"
      onClick={handleExport}
      className="w-full lg:w-auto min-h-[42px] lg:min-h-[40px] px-4 py-2 rounded-xl bg-slate-900 text-white text-sm font-semibold hover:bg-slate-800 active:bg-slate-950 shadow-xs transition-colors inline-flex items-center justify-center gap-2 whitespace-nowrap touch-manipulation cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900"
    >
      {showProLock ? (
        <Lock className="w-4 h-4 text-slate-300 shrink-0" aria-hidden="true" />
      ) : (
        <Download className="w-4 h-4 text-slate-200 shrink-0" aria-hidden="true" />
      )}
      <span className="truncate">Download Vector PDF</span>
    </button>
  );

  const controls = (
    <>
      {/* 1. Chart Details */}
      <section aria-labelledby="section-details" className="space-y-3.5">
        <div className="flex items-center justify-between gap-2">
          <h2 id="section-details" className="text-xs font-semibold text-slate-900">
            1. Chart Details
          </h2>
          <button
            type="button"
            onClick={handleReset}
            className="text-xs font-medium text-slate-400 hover:text-slate-900 transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 rounded px-1 py-0.5"
          >
            Reset
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="space-y-1.5 min-w-0">
            <div className="flex items-center justify-between gap-2">
              <label htmlFor="child-name" className="text-xs font-medium text-slate-700">
                Child&apos;s Name
              </label>
              <span className="text-[11px] text-slate-400 font-mono font-tabular">
                {childName.length}/40
              </span>
            </div>
            <input
              id="child-name"
              type="text"
              value={childName}
              maxLength={40}
              onChange={(e) => updateFormField('childName', e.target.value)}
              placeholder="Leave blank for write-in line"
              className="w-full min-h-[40px] px-3 py-2 text-base lg:text-sm text-slate-900 bg-slate-50/70 border border-slate-300 rounded-xl placeholder:text-slate-400 hover:border-slate-400 focus:bg-white focus:border-slate-900 focus:ring-2 focus:ring-slate-900/10 focus:outline-none transition-colors"
            />
          </div>

          <div className="space-y-1.5 min-w-0">
            <div className="flex items-center justify-between gap-2">
              <label htmlFor="week-of" className="text-xs font-medium text-slate-700">
                Week Of <span className="text-slate-400 font-normal">(optional)</span>
              </label>
              <span className="text-[11px] text-slate-400 font-mono font-tabular">
                {weekOf.length}/30
              </span>
            </div>
            <input
              id="week-of"
              type="text"
              value={weekOf}
              maxLength={30}
              onChange={(e) => updateFormField('weekOf', e.target.value)}
              placeholder="Blank prints write-in line"
              className="w-full min-h-[40px] px-3 py-2 text-base lg:text-sm text-slate-900 bg-slate-50/70 border border-slate-300 rounded-xl placeholder:text-slate-400 hover:border-slate-400 focus:bg-white focus:border-slate-900 focus:ring-2 focus:ring-slate-900/10 focus:outline-none transition-colors"
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <label htmlFor="chart-title" className="text-xs font-medium text-slate-700">
              Chart Title
            </label>
            <span className="text-[11px] text-slate-400 font-mono font-tabular">
              {chartTitle.length}/60
            </span>
          </div>
          <input
            id="chart-title"
            type="text"
            value={chartTitle}
            maxLength={60}
            onChange={(e) => updateFormField('chartTitle', e.target.value)}
            placeholder="My Weekly Routine & Chore Chart"
            className="w-full min-h-[40px] px-3 py-2 text-base lg:text-sm text-slate-900 bg-slate-50/70 border border-slate-300 rounded-xl placeholder:text-slate-400 hover:border-slate-400 focus:bg-white focus:border-slate-900 focus:ring-2 focus:ring-slate-900/10 focus:outline-none transition-colors"
          />
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <label htmlFor="reward-goal" className="text-xs font-medium text-slate-700">
              Reward Goal
            </label>
            <span className="text-[11px] text-slate-400 font-mono font-tabular">
              {rewardGoal.length}/70
            </span>
          </div>
          <input
            id="reward-goal"
            type="text"
            value={rewardGoal}
            maxLength={70}
            onChange={(e) => updateFormField('rewardGoal', e.target.value)}
            placeholder="Family Movie & Ice Cream Night"
            className="w-full min-h-[40px] px-3 py-2 text-base lg:text-sm text-slate-900 bg-slate-50/70 border border-slate-300 rounded-xl placeholder:text-slate-400 hover:border-slate-400 focus:bg-white focus:border-slate-900 focus:ring-2 focus:ring-slate-900/10 focus:outline-none transition-colors"
          />
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <label htmlFor="star-goal" className="text-xs font-medium text-slate-700">
              Weekly Star Goal
            </label>
            <span className="text-[11px] text-slate-500 font-tabular">
              Max possible: {maxWeeklyStars} stars
            </span>
          </div>
          <div className="flex items-center gap-2">
            <input
              id="star-goal"
              type="number"
              min={5}
              max={70}
              step={1}
              value={starGoal}
              onChange={(e) => {
                const parsed = Number.parseInt(e.target.value, 10);
                if (!Number.isNaN(parsed)) {
                  updateFormField('starGoal', Math.max(5, Math.min(70, parsed)));
                }
              }}
              className="w-24 shrink-0 min-h-[40px] px-3 py-2 text-base lg:text-sm font-mono font-tabular text-slate-900 bg-slate-50/70 border border-slate-300 rounded-xl hover:border-slate-400 focus:bg-white focus:border-slate-900 focus:ring-2 focus:ring-slate-900/10 focus:outline-none transition-colors"
            />
            <span className="min-w-0 flex-1 text-xs text-slate-500 leading-snug">
              Sets the target milestone ticks on the bottom progress bar (5–70).
            </span>
          </div>
        </div>
      </section>

      <div className="border-t border-slate-100" />

      {/* 2. Daily Chores (5–10 items + Age Presets) */}
      <section aria-labelledby="section-chores" className="space-y-3">
        <div className="flex items-center justify-between gap-2">
          <h2 id="section-chores" className="text-xs font-semibold text-slate-900">
            2. Daily Chores
          </h2>
          <span className="text-[11px] text-slate-500 font-mono font-tabular">
            {chores.length}/{MAX_CHORES} items
          </span>
        </div>

        {/* Age-Group Quick Presets */}
        <div className="space-y-1.5">
          <span className="text-[11px] font-medium text-slate-500 block">
            Quick starter presets
          </span>
          <div
            role="group"
            aria-label="Starter chore presets"
            className="grid grid-cols-3 gap-1 p-1 bg-slate-100 rounded-xl border border-slate-200/80"
          >
            {CHORE_PRESETS.map((preset) => (
              <button
                key={preset.id}
                type="button"
                onClick={() => handleApplyPreset(preset)}
                className="min-w-0 min-h-[32px] px-1.5 sm:px-2 py-1 rounded-lg text-[11px] sm:text-xs font-medium text-slate-700 hover:bg-white hover:text-slate-900 hover:shadow-[0_1px_2px_rgba(15,23,42,0.06)] transition-colors truncate cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900"
              >
                {preset.label}
              </button>
            ))}
          </div>
        </div>

        {/* Editable Chore List */}
        <div className="space-y-2">
          {chores.map((chore, index) => {
            const isPickerOpen = openIconPickerId === chore.id;
            const currentIconLabel =
              CHORE_ICON_OPTIONS.find((opt) => opt.id === chore.icon)?.label ?? 'Icon';

            return (
              <div
                key={chore.id}
                className="rounded-xl border border-slate-200 bg-slate-50/50 p-2 space-y-2"
              >
                <div className="flex items-center gap-1.5">
                  {/* Flat Vector Icon Selector Trigger */}
                  <button
                    type="button"
                    aria-expanded={isPickerOpen}
                    aria-label={`Choose icon for chore ${index + 1} (currently ${currentIconLabel})`}
                    onClick={() =>
                      setOpenIconPickerId(isPickerOpen ? null : chore.id)
                    }
                    className={`w-10 h-10 rounded-lg border flex items-center justify-center shrink-0 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 ${
                      isPickerOpen
                        ? 'border-slate-900 bg-white ring-2 ring-slate-900/10'
                        : 'border-slate-300 bg-white hover:border-slate-400'
                    }`}
                  >
                    <ChoreIconPreview icon={chore.icon} size={19} />
                  </button>

                  {/* Chore Name Input */}
                  <input
                    type="text"
                    value={chore.label}
                    maxLength={36}
                    aria-label={`Chore ${index + 1} name`}
                    onChange={(e) => handleUpdateChoreLabel(chore.id, e.target.value)}
                    placeholder={`Chore ${index + 1}`}
                    className="w-full flex-1 min-w-0 min-h-[40px] px-2.5 py-1.5 text-base lg:text-sm text-slate-900 bg-white border border-slate-300 rounded-lg placeholder:text-slate-400 hover:border-slate-400 focus:border-slate-900 focus:ring-2 focus:ring-slate-900/10 focus:outline-none transition-colors"
                  />

                  {/* Reorder & Remove Controls */}
                  <div className="flex items-center shrink-0">
                    <button
                      type="button"
                      disabled={index === 0}
                      onClick={() => handleMoveChore(index, -1)}
                      aria-label={`Move chore ${index + 1} up`}
                      className="w-7 h-9 rounded-md flex items-center justify-center text-slate-500 hover:text-slate-900 hover:bg-slate-200/70 disabled:opacity-30 disabled:pointer-events-none transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900"
                    >
                      <ChevronUp className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      disabled={index === chores.length - 1}
                      onClick={() => handleMoveChore(index, 1)}
                      aria-label={`Move chore ${index + 1} down`}
                      className="w-7 h-9 rounded-md flex items-center justify-center text-slate-500 hover:text-slate-900 hover:bg-slate-200/70 disabled:opacity-30 disabled:pointer-events-none transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900"
                    >
                      <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      disabled={chores.length <= MIN_CHORES}
                      onClick={() => handleRemoveChore(chore.id)}
                      aria-label={`Remove chore ${index + 1}`}
                      className="w-7 h-9 rounded-md flex items-center justify-center text-slate-400 hover:text-red-600 hover:bg-red-50 disabled:opacity-30 disabled:pointer-events-none transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900"
                    >
                      <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>

                {/* Expandable Built-In Flat Vector Icon Selector */}
                {isPickerOpen ? (
                  <div
                    role="listbox"
                    aria-label={`Select vector icon for ${chore.label || `chore ${index + 1}`}`}
                    className="pt-2 border-t border-slate-200 grid grid-cols-4 gap-1.5"
                  >
                    {CHORE_ICON_OPTIONS.map((iconOpt) => {
                      const selected = chore.icon === iconOpt.id;
                      return (
                        <button
                          key={iconOpt.id}
                          type="button"
                          role="option"
                          aria-selected={selected}
                          onClick={() => handleUpdateChoreIcon(chore.id, iconOpt.id)}
                          className={`px-1.5 py-1.5 rounded-lg border text-[11px] font-medium flex flex-col items-center justify-center gap-1 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 ${
                            selected
                              ? 'border-slate-900 bg-slate-900/5 text-slate-900'
                              : 'border-slate-200 bg-white text-slate-600 hover:border-slate-400 hover:text-slate-900'
                          }`}
                        >
                          <ChoreIconPreview icon={iconOpt.id} size={18} />
                          <span className="truncate max-w-full leading-none">
                            {iconOpt.label}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                ) : null}
              </div>
            );
          })}
        </div>

        <button
          type="button"
          disabled={chores.length >= MAX_CHORES}
          onClick={handleAddChore}
          className="w-full min-h-[38px] px-3 py-2 rounded-xl border border-dashed border-slate-300 bg-white text-xs font-semibold text-slate-700 hover:border-slate-900 hover:text-slate-900 hover:bg-slate-50 disabled:opacity-45 disabled:pointer-events-none transition-colors inline-flex items-center justify-center gap-1.5 cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900"
        >
          <Plus className="w-3.5 h-3.5" aria-hidden="true" />
          <span>
            {chores.length >= MAX_CHORES
              ? `Maximum ${MAX_CHORES} chores reached`
              : `Add Chore (${chores.length}/${MAX_CHORES})`}
          </span>
        </button>
      </section>

      <div className="border-t border-slate-100" />

      {/* 3. Schedule & Cell Style */}
      <section aria-labelledby="section-layout" className="space-y-3.5">
        <h2 id="section-layout" className="text-xs font-semibold text-slate-900">
          3. Schedule &amp; Cell Style
        </h2>

        <div className="space-y-1.5">
          <span className="text-xs font-medium text-slate-700 block">Week Start</span>
          <div
            role="group"
            aria-label="Week start day"
            className="grid grid-cols-2 gap-1 p-1 bg-slate-100 rounded-xl border border-slate-200/80"
          >
            {(
              [
                { id: 'sunday', label: 'Sunday' },
                { id: 'monday', label: 'Monday' },
              ] as const
            ).map((option) => {
              const isSelected = weekStart === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => updateFormField('weekStart', option.id)}
                  className={`min-h-[34px] px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 ${
                    isSelected
                      ? 'bg-white text-slate-900 shadow-[0_1px_2px_rgba(15,23,42,0.08)]'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="space-y-1.5">
          <span className="text-xs font-medium text-slate-700 block">Cell Style</span>
          <div
            role="group"
            aria-label="Daily tracking cell style"
            className="grid grid-cols-3 gap-1 p-1 bg-slate-100 rounded-xl border border-slate-200/80"
          >
            {(
              [
                { id: 'checkboxes', label: 'Checkboxes' },
                { id: 'stars', label: 'Outline Stars' },
                { id: 'circles', label: 'Sticker Circles' },
              ] as const
            ).map((option) => {
              const isSelected = cellStyle === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => updateFormField('cellStyle', option.id)}
                  className={`min-w-0 min-h-[34px] px-1.5 sm:px-2 py-1.5 rounded-lg text-[11px] sm:text-xs font-medium transition-colors truncate cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 ${
                    isSelected
                      ? 'bg-white text-slate-900 shadow-[0_1px_2px_rgba(15,23,42,0.08)]'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <div className="border-t border-slate-100" />

      {/* 4. Print Themes */}
      <section aria-labelledby="section-theme" className="space-y-3">
        <div className="flex items-center justify-between gap-2">
          <h2 id="section-theme" className="text-xs font-semibold text-slate-900">
            4. Print Themes
          </h2>
          <span className="text-[11px] text-slate-500 whitespace-nowrap">
            Live preview
          </span>
        </div>

        <div role="radiogroup" aria-label="Print theme" className="space-y-2.5">
          {THEME_OPTIONS.map((option) => {
            const isSelected = themeId === option.id;
            return (
              <button
                key={option.id}
                type="button"
                role="radio"
                aria-checked={isSelected}
                onClick={() => updateFormField('themeId', option.id)}
                className={`w-full p-3 rounded-xl border-2 text-left transition-colors flex items-center gap-3 cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 ${
                  isSelected
                    ? 'border-slate-900 bg-slate-50/90 shadow-[0_1px_2px_rgba(15,23,42,0.06)]'
                    : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50/50'
                }`}
              >
                {/* Left Swatch Preview Tile */}
                <div
                  className="w-10 h-10 rounded-lg border border-slate-200 bg-white flex items-center justify-center shrink-0"
                  aria-hidden="true"
                >
                  <div className="flex items-center gap-1">
                    {option.swatchClasses.map((bgClass, idx) => (
                      <span
                        key={idx}
                        className={`w-2 h-5 rounded-xs border border-slate-900/10 block ${bgClass}`}
                      />
                    ))}
                  </div>
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2 text-xs">
                    <span className="font-semibold text-slate-900 whitespace-nowrap">
                      {option.name}
                    </span>
                    <span aria-hidden="true" className="text-slate-300">
                      ·
                    </span>
                    <span
                      className={`text-[11px] font-medium whitespace-nowrap ${
                        option.isPro ? 'text-slate-700' : 'text-slate-500'
                      }`}
                    >
                      {option.isPro ? 'Pro' : 'Free'}
                    </span>
                  </div>
                  <p className="mt-0.5 text-[11px] text-slate-500 leading-snug">
                    {option.description}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </section>
    </>
  );

  const proNotice = showProLock ? (
    <div className="bg-amber-50/90 border-b border-amber-200/90 px-4 sm:px-6 py-2 flex items-center gap-2 text-xs text-amber-950">
      <Lock className="w-3.5 h-3.5 text-amber-700 shrink-0" aria-hidden="true" />
      <p className="leading-snug min-w-0">
        <span className="font-semibold">Pro Theme</span>
        <span aria-hidden="true" className="mx-1.5 text-amber-400">
          ·
        </span>
        <span>Free to preview, Pro required to download.</span>
      </p>
    </div>
  ) : undefined;

  const printGuide = (
    <section
      aria-labelledby="print-guide-heading"
      className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 text-xs text-slate-600"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-3 border-b border-slate-100">
        <h2 id="print-guide-heading" className="text-sm font-semibold text-slate-900">
          Print &amp; Paper Guide
        </h2>
        <span className="text-[11px] text-slate-500 font-tabular">
          Recommended · 28–65 lb (105–176 gsm) white paper or cardstock
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 leading-relaxed">
        <div>
          <strong className="text-slate-900 font-semibold block mb-0.5">
            1. Print at 100% / Actual Size
          </strong>
          Turn off &ldquo;Fit to Page&rdquo; in your PDF viewer so the 36 pt safe margins,
          vector icons, and sticker circles print at exact scale.
        </div>
        <div>
          <strong className="text-slate-900 font-semibold block mb-0.5">
            2. Laminate for Weekly Reuse
          </strong>
          Leave <em>Week Of</em> blank and slip the printed chart into a dry-erase pocket or
          laminating pouch to reuse every week on the fridge.
        </div>
        <div>
          <strong className="text-slate-900 font-semibold block mb-0.5">
            3. Coloring &amp; Sticker Ready
          </strong>
          Use <strong>Ink Saver</strong> for crayons and markers, or choose{' '}
          <strong>Sticker Circles</strong> for standard 0.5–0.75 in kids reward stickers.
        </div>
      </div>
    </section>
  );

  return (
    <WorkspaceLayout
      toolTitle="Kids Daily Routine & Chore Reward Chart Maker"
      toolSubtitle="100% vector weekly routine & reward chart"
      paper={paper}
      pageCount={pageCount}
      controls={controls}
      headerActions={headerActions}
      primaryAction={primaryAction}
      proNotice={proNotice}
      printGuide={printGuide}
      toast={toast}
      onDismissToast={dismissToast}
      renderPreview={(sheetWidthClass) => (
        <ChoreChartCanvas
          childName={childName}
          chartTitle={chartTitle}
          weekOf={weekOf}
          rewardGoal={rewardGoal}
          starGoal={starGoal}
          chores={chores}
          weekStart={weekStart}
          cellStyle={cellStyle}
          paper={paper}
          themeId={themeId}
          hostTier={effectiveTier}
          sheetWidthClass={sheetWidthClass}
          onRegisterSvg={handleRegisterSvg}
        />
      )}
    />
  );
}
