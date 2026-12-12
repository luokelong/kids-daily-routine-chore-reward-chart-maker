export type PaperSize = 'letter' | 'a4';

export interface PaperConfig {
  id: PaperSize;
  shortLabel: string;
  label: string;
  widthPt: number;
  heightPt: number;
  marginPt: number;
}

export type ThemeId =
  | 'ink-saver'
  | 'botanical-kids'
  | 'playful-stars'
  | 'cozy-rainbow';

export interface ThemeOption {
  id: ThemeId;
  name: string;
  description: string;
  isPro: boolean;
  swatchClasses: [string, string, string];
}

export type ChoreIconId =
  | 'tooth'
  | 'bed'
  | 'book'
  | 'backpack'
  | 'toys'
  | 'pet'
  | 'apple'
  | 'star';

export interface ChoreItem {
  id: string;
  label: string;
  icon: ChoreIconId;
}

export type WeekStart = 'sunday' | 'monday';

export type CellStyle = 'checkboxes' | 'stars' | 'circles';

export type ChorePresetId = 'little-kids' | 'school-age' | 'weekend';

export type HostTier = 'free' | 'pro';

export interface HostContext {
  tier: HostTier;
  remainingQuota: number;
}

export interface ExportMeta {
  pageSize: PaperSize;
  widthPt: number;
  heightPt: number;
  filename: string;
  isProTheme: boolean;
}

export interface ExportPayload extends ExportMeta {
  svgs: string[];
}

export type ExportMode = 'ios' | 'android' | 'iframe' | 'standalone';

export interface ExportResult {
  mode: ExportMode;
  pageCount: number;
  totalBytes: number;
  payload: ExportPayload;
}

export interface ToastNotice {
  id: number;
  title: string;
  detail: string;
  tone: 'success' | 'info' | 'error';
}
