import React from 'react';
import type {
  CellStyle,
  ChoreItem,
  HostTier,
  PaperConfig,
  ThemeId,
  ThemeOption,
  WeekStart,
} from '../types/print';
import { ChoreVectorIcon } from './ChoreIcons';

export const THEME_OPTIONS: ThemeOption[] = [
  {
    id: 'ink-saver',
    name: 'Ink Saver',
    description: 'B&W outline icons kids can color in',
    isPro: false,
    swatchClasses: ['bg-[#FFFFFF]', 'bg-[#111111]', 'bg-[#71717A]'],
  },
  {
    id: 'botanical-kids',
    name: 'Botanical Kids',
    description: 'Sage palette with flat vector leaf border',
    isPro: true,
    swatchClasses: ['bg-[#FCFDFB]', 'bg-[#6D917A]', 'bg-[#244235]'],
  },
  {
    id: 'playful-stars',
    name: 'Playful Stars',
    description: 'Bright blue & yellow header with star badges',
    isPro: true,
    swatchClasses: ['bg-[#2563EB]', 'bg-[#FACC15]', 'bg-[#EFF6FF]'],
  },
  {
    id: 'cozy-rainbow',
    name: 'Cozy Rainbow',
    description: 'Warm pastel rainbow & cloud vector accents',
    isPro: true,
    swatchClasses: ['bg-[#FFFBF7]', 'bg-[#E88D72]', 'bg-[#F2C572]'],
  },
];

interface ChartThemePalette {
  pageFill: string;
  outerFrameStroke: string;
  outerFrameWidth: number;
  headingFill: string;
  subHeadingFill: string;
  mutedFill: string;
  dayHeaderFill: string;
  dayHeaderText: string;
  rowAltFill: string | null;
  rowDividerStroke: string;
  choreTextFill: string;
  markStroke: string;
  markFill: string;
  markInnerStroke: string;
  rewardBoxFill: string;
  rewardBoxStroke: string;
  rewardAccentFill: string;
  rewardAccentStroke: string;
  progressTrackFill: string;
  progressSegmentStroke: string;
  titleFont: string;
  bodyFont: string;
  monoFont: string;
}

const THEME_PALETTES: Record<ThemeId, ChartThemePalette> = {
  'ink-saver': {
    pageFill: '#FFFFFF',
    outerFrameStroke: '#111111',
    outerFrameWidth: 1,
    headingFill: '#111111',
    subHeadingFill: '#3F3F46',
    mutedFill: '#666666',
    dayHeaderFill: '#FFFFFF',
    dayHeaderText: '#111111',
    rowAltFill: null,
    rowDividerStroke: '#D4D4D8',
    choreTextFill: '#111111',
    markStroke: '#111111',
    markFill: '#FFFFFF',
    markInnerStroke: '#A1A1AA',
    rewardBoxFill: '#FFFFFF',
    rewardBoxStroke: '#111111',
    rewardAccentFill: '#FFFFFF',
    rewardAccentStroke: '#111111',
    progressTrackFill: '#FFFFFF',
    progressSegmentStroke: '#111111',
    titleFont: '"Helvetica", Arial, sans-serif',
    bodyFont: '"Helvetica", Arial, sans-serif',
    monoFont: '"Courier", monospace',
  },
  'botanical-kids': {
    pageFill: '#FCFDFB',
    outerFrameStroke: '#89A894',
    outerFrameWidth: 1.2,
    headingFill: '#244235',
    subHeadingFill: '#4A6B59',
    mutedFill: '#6B8576',
    dayHeaderFill: '#EAF2EC',
    dayHeaderText: '#244235',
    rowAltFill: '#F5F9F6',
    rowDividerStroke: '#D5E3D9',
    choreTextFill: '#244235',
    markStroke: '#5E826B',
    markFill: '#FFFFFF',
    markInnerStroke: '#B7CEBF',
    rewardBoxFill: '#F2F7F3',
    rewardBoxStroke: '#89A894',
    rewardAccentFill: '#EED693',
    rewardAccentStroke: '#244235',
    progressTrackFill: '#FFFFFF',
    progressSegmentStroke: '#6D917A',
    titleFont: '"Helvetica", Arial, sans-serif',
    bodyFont: '"Helvetica", Arial, sans-serif',
    monoFont: '"Courier", monospace',
  },
  'playful-stars': {
    pageFill: '#FFFFFF',
    outerFrameStroke: '#93C5FD',
    outerFrameWidth: 1.2,
    headingFill: '#1E3A8A',
    subHeadingFill: '#1D4ED8',
    mutedFill: '#64748B',
    dayHeaderFill: '#EFF6FF',
    dayHeaderText: '#1E3A8A',
    rowAltFill: '#F8FBFF',
    rowDividerStroke: '#DBEAFE',
    choreTextFill: '#0F172A',
    markStroke: '#2563EB',
    markFill: '#FFFFFF',
    markInnerStroke: '#93C5FD',
    rewardBoxFill: '#FEFCE8',
    rewardBoxStroke: '#EAB308',
    rewardAccentFill: '#FACC15',
    rewardAccentStroke: '#A16207',
    progressTrackFill: '#FFFFFF',
    progressSegmentStroke: '#2563EB',
    titleFont: '"Helvetica", Arial, sans-serif',
    bodyFont: '"Helvetica", Arial, sans-serif',
    monoFont: '"Courier", monospace',
  },
  'cozy-rainbow': {
    pageFill: '#FFFBF7',
    outerFrameStroke: '#E5C2B3',
    outerFrameWidth: 1.15,
    headingFill: '#4A3531',
    subHeadingFill: '#9C5E4E',
    mutedFill: '#8E736A',
    dayHeaderFill: '#FDF1E8',
    dayHeaderText: '#4A3531',
    rowAltFill: '#FEF8F3',
    rowDividerStroke: '#F0DFD3',
    choreTextFill: '#4A3531',
    markStroke: '#D97D62',
    markFill: '#FFFFFF',
    markInnerStroke: '#EFC5B7',
    rewardBoxFill: '#FEF7EA',
    rewardBoxStroke: '#E5BA68',
    rewardAccentFill: '#F2C572',
    rewardAccentStroke: '#9A6B2F',
    progressTrackFill: '#FFFFFF',
    progressSegmentStroke: '#D97D62',
    titleFont: '"Helvetica", Arial, sans-serif',
    bodyFont: '"Helvetica", Arial, sans-serif',
    monoFont: '"Courier", monospace',
  },
};

function clampText(text: string, maxChars: number): string {
  const cleaned = text.trim();
  if (cleaned.length <= maxChars) {
    return cleaned;
  }
  return `${cleaned.slice(0, maxChars - 1).trimEnd()}…`;
}

function wrapChoreLabel(label: string, maxCharsPerLine: number): string[] {
  const cleaned = label.trim() || 'Daily Chore';
  if (cleaned.length <= maxCharsPerLine) {
    return [cleaned];
  }
  const words = cleaned.split(/\s+/);
  let line1 = '';
  let idx = 0;

  while (idx < words.length) {
    const candidate = line1 ? `${line1} ${words[idx]}` : words[idx];
    if (candidate.length <= maxCharsPerLine || !line1) {
      line1 = candidate;
      idx += 1;
    } else {
      break;
    }
  }

  if (idx >= words.length) {
    return [clampText(line1, maxCharsPerLine)];
  }

  const remaining = words.slice(idx).join(' ');
  return [
    clampText(line1, maxCharsPerLine),
    clampText(remaining, maxCharsPerLine),
  ];
}

function buildStarPoints(
  cx: number,
  cy: number,
  outerR: number,
  innerR: number
): string {
  const pts: string[] = [];
  for (let i = 0; i < 10; i += 1) {
    const angle = -Math.PI / 2 + (i * Math.PI) / 5;
    const r = i % 2 === 0 ? outerR : innerR;
    const px = cx + Math.cos(angle) * r;
    const py = cy + Math.sin(angle) * r;
    pts.push(`${px.toFixed(2)},${py.toFixed(2)}`);
  }
  return pts.join(' ');
}

function BotanicalCornerLeaves({
  x,
  y,
  flipX = false,
  flipY = false,
}: {
  x: number;
  y: number;
  flipX?: boolean;
  flipY?: boolean;
}) {
  const sx = flipX ? -1 : 1;
  const sy = flipY ? -1 : 1;
  return (
    <g transform={`translate(${x}, ${y}) scale(${sx}, ${sy})`}>
      {/* Curved corner vine */}
      <path
        d="M2 28 C4 14 14 4 28 2"
        fill="none"
        stroke="#6D917A"
        strokeWidth={1.15}
        strokeLinecap="round"
      />
      {/* Leaves along stem */}
      <path
        d="M10 10 C8 4 14 2 18 5 C16 9 12 11 10 10 Z"
        fill="#CFE1D4"
        stroke="#4E735C"
        strokeWidth={0.85}
        strokeLinejoin="round"
      />
      <path
        d="M10 10 C4 8 2 14 5 18 C9 16 11 12 10 10 Z"
        fill="#B6D0BE"
        stroke="#4E735C"
        strokeWidth={0.85}
        strokeLinejoin="round"
      />
      <path
        d="M19 5 C21 1 26 2 27 5 C24 7 21 7 19 5 Z"
        fill="#8BAE97"
        stroke="#4E735C"
        strokeWidth={0.8}
        strokeLinejoin="round"
      />
      <path
        d="M5 19 C1 21 2 26 5 27 C7 24 7 21 5 19 Z"
        fill="#8BAE97"
        stroke="#4E735C"
        strokeWidth={0.8}
        strokeLinejoin="round"
      />
      <circle cx={14.5} cy={14.5} r={1.8} fill="#EED693" stroke="#4E735C" strokeWidth={0.75} />
    </g>
  );
}

function CozyRainbowBadge({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x}, ${y})`}>
      {/* 3 warm flat rainbow arcs */}
      <path
        d="M6 25 A17 17 0 0 1 40 25"
        fill="none"
        stroke="#E88D72"
        strokeWidth={3.6}
        strokeLinecap="round"
      />
      <path
        d="M10.5 25 A12.5 12.5 0 0 1 35.5 25"
        fill="none"
        stroke="#F2C572"
        strokeWidth={3.4}
        strokeLinecap="round"
      />
      <path
        d="M15 25 A8 8 0 0 1 31 25"
        fill="none"
        stroke="#8AB5A8"
        strokeWidth={3.2}
        strokeLinecap="round"
      />
      {/* Left fluffy cloud */}
      <path
        d="M3.5 28.5 C1.8 28.5 1 27.1 1.6 25.8 C1.4 24.3 2.7 23.1 4.2 23.4 C5 21.8 7.5 21.8 8.4 23.4 C9.9 23.2 11.2 24.3 11.1 25.8 C11.8 27 10.9 28.5 9.2 28.5 Z"
        fill="#FFFFFF"
        stroke="#D8B6A6"
        strokeWidth={0.95}
        strokeLinejoin="round"
      />
      {/* Right fluffy cloud */}
      <path
        d="M36.8 28.5 C35.1 28.5 34.2 27 34.9 25.8 C34.8 24.3 36.1 23.2 37.6 23.4 C38.5 21.8 41 21.8 41.8 23.4 C43.3 23.1 44.6 24.3 44.4 25.8 C45 27.1 44.2 28.5 42.5 28.5 Z"
        fill="#FFFFFF"
        stroke="#D8B6A6"
        strokeWidth={0.95}
        strokeLinejoin="round"
      />
      {/* Tiny warm sparkle dot */}
      <circle cx={23} cy={4} r={1.3} fill="#F2C572" />
    </g>
  );
}

export interface ChoreChartCanvasProps {
  childName: string;
  chartTitle: string;
  weekOf: string;
  rewardGoal: string;
  starGoal: number;
  chores: ChoreItem[];
  weekStart: WeekStart;
  cellStyle: CellStyle;
  paper: PaperConfig;
  themeId: ThemeId;
  hostTier?: HostTier;
  sheetWidthClass?: string;
  onRegisterSvg: (pageIndex: number, el: SVGSVGElement | null) => void;
}

export function ChoreChartCanvas({
  childName,
  chartTitle,
  weekOf,
  rewardGoal,
  starGoal,
  chores,
  weekStart,
  cellStyle,
  paper,
  themeId,
  hostTier = 'free',
  sheetWidthClass = 'sheet-fit-letter',
  onRegisterSvg,
}: ChoreChartCanvasProps) {
  const palette = THEME_PALETTES[themeId];
  const activeTheme =
    THEME_OPTIONS.find((option) => option.id === themeId) ?? THEME_OPTIONS[0];
  const showFreeWatermark = hostTier !== 'pro' && !activeTheme.isPro;

  const { widthPt, heightPt, marginPt } = paper;
  const innerX = marginPt;
  const innerY = marginPt;
  const innerW = widthPt - marginPt * 2;
  const innerH = heightPt - marginPt * 2;
  const contentPad = 20;
  const contentX = innerX + contentPad;
  const contentW = innerW - contentPad * 2;
  const centerX = widthPt / 2;

  const dayLabels =
    weekStart === 'monday'
      ? ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN']
      : ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'];

  const safeTitle = clampText(chartTitle || 'My Weekly Routine & Chore Chart', 44);
  const titleFontSize =
    safeTitle.length > 34 ? 15.5 : safeTitle.length > 28 ? 17.5 : 20;
  const cleanedChildName = childName.trim();
  const safeChildName = cleanedChildName ? clampText(cleanedChildName, 26) : '';
  const cleanedWeekOf = weekOf.trim();
  const safeWeekOf = cleanedWeekOf ? clampText(cleanedWeekOf, 24) : '';
  const safeRewardGoal = clampText(rewardGoal || 'Pick a Special Weekend Reward', 38);
  const rewardGoalFontSize = safeRewardGoal.length > 28 ? 11 : 12.5;
  const safeStarGoal = Math.max(5, Math.min(70, Math.round(starGoal || 30)));

  // Vertical layout regions dynamically sized for both US Letter and A4
  const headerH = themeId === 'playful-stars' ? 96 : 92;
  const tableTopY = innerY + headerH + 14;
  const dayHeaderH = 26;
  const rowsTopY = tableTopY + dayHeaderH;

  const footerH = 18;
  const rewardH = 88;
  const rewardTopY = innerY + innerH - footerH - rewardH - 8;
  const rowsBottomY = rewardTopY - 12;
  const rowsTotalH = Math.max(160, rowsBottomY - rowsTopY);

  const visibleChores = chores.slice(0, 10);
  const choreCount = Math.max(1, visibleChores.length);
  const rowH = rowsTotalH / choreCount;

  // Column proportions
  const choreColW = Math.round(contentW * 0.42);
  const daysAreaW = contentW - choreColW;
  const dayColW = daysAreaW / 7;

  // Dynamic sizing inside rows so 5..10 chores always look harmonious
  const iconSize = Math.min(28, Math.max(19, Math.round(rowH * 0.44)));
  const choreFontSize = rowH >= 64 ? 11.5 : rowH >= 52 ? 10.5 : 9.8;
  const maxLabelChars = paper.id === 'a4' ? 20 : 21;
  const markR = Math.min(12, Math.max(8.2, Math.min(rowH * 0.24, dayColW * 0.29)));

  // Progress bar geometry (10 clean fillable milestone segments calibrated to starGoal)
  const progressBarX = contentX + 14;
  const progressBarW = contentW - 28;
  const progressBarY = rewardTopY + 49;
  const progressBarH = 15;
  const segmentCount = 10;
  const segmentW = progressBarW / segmentCount;
  const tickMarks = [0, 2, 4, 6, 8, 10].map((segIdx) => ({
    segIdx,
    x: progressBarX + segIdx * segmentW,
    value: Math.round((safeStarGoal * segIdx) / segmentCount),
  }));

  const footerLeftX = themeId === 'botanical-kids' ? innerX + 42 : contentX;
  const footerRightX =
    themeId === 'botanical-kids' ? innerX + innerW - 42 : contentX + contentW;
  const footerY =
    themeId === 'botanical-kids' ? innerY + innerH - 8 : innerY + innerH - 6;
  const aspectClass =
    paper.id === 'a4' ? 'aspect-[595.28/841.89]' : 'aspect-[612/792]';

  return (
    <div
      className={`print-sheet-frame mx-auto shrink-0 overflow-hidden ${aspectClass} ${sheetWidthClass} bg-white shadow-[0_12px_32px_rgba(15,23,42,0.12),0_2px_6px_rgba(15,23,42,0.06)] ring-1 ring-slate-900/8`}
    >
      <svg
        ref={(el) => onRegisterSvg(0, el)}
        xmlns="http://www.w3.org/2000/svg"
        width={widthPt}
        height={heightPt}
        viewBox={`0 0 ${widthPt} ${heightPt}`}
        preserveAspectRatio="xMidYMid meet"
        className="w-full h-auto block"
        role="img"
        aria-label={`${safeChildName ? `${safeChildName}'s ` : ''}${safeTitle} - Printable Vector Chart`}
      >
        {/* Full-bleed flat sheet background */}
        <rect x={0} y={0} width={widthPt} height={heightPt} fill={palette.pageFill} />

        {/* Safe-margin outer frame */}
        <rect
          x={innerX}
          y={innerY}
          width={innerW}
          height={innerH}
          rx={themeId === 'ink-saver' ? 8 : 12}
          fill="none"
          stroke={palette.outerFrameStroke}
          strokeWidth={palette.outerFrameWidth}
        />

        {/* Botanical Kids decorative corner leaves */}
        {themeId === 'botanical-kids' ? (
          <g>
            <BotanicalCornerLeaves x={innerX + 4} y={innerY + 4} />
            <BotanicalCornerLeaves x={innerX + innerW - 4} y={innerY + 4} flipX />
            <BotanicalCornerLeaves x={innerX + 4} y={innerY + innerH - 4} flipY />
            <BotanicalCornerLeaves
              x={innerX + innerW - 4}
              y={innerY + innerH - 4}
              flipX
              flipY
            />
          </g>
        ) : null}

        {/* HEADER ZONE */}
        {themeId === 'playful-stars' ? (
          <g>
            {/* Bright blue banner inside safe frame */}
            <rect
              x={innerX + 8}
              y={innerY + 8}
              width={innerW - 16}
              height={headerH - 8}
              rx={9}
              fill="#2563EB"
            />
            {/* Decorative vector star badges flanking banner */}
            <polygon
              points={buildStarPoints(innerX + 34, innerY + 38, 13, 5.8)}
              fill="#FACC15"
              stroke="#CA8A04"
              strokeWidth={1.1}
              strokeLinejoin="round"
            />
            <polygon
              points={buildStarPoints(innerX + 54, innerY + 24, 5.2, 2.3)}
              fill="#FEF08A"
            />
            <polygon
              points={buildStarPoints(innerX + innerW - 34, innerY + 38, 13, 5.8)}
              fill="#FACC15"
              stroke="#CA8A04"
              strokeWidth={1.1}
              strokeLinejoin="round"
            />
            <polygon
              points={buildStarPoints(innerX + innerW - 54, innerY + 24, 5.2, 2.3)}
              fill="#FEF08A"
            />

            {/* Main centered chart title */}
            <text
              x={centerX}
              y={innerY + 40}
              fill="#FFFFFF"
              fontFamily={palette.titleFont}
              fontSize={titleFontSize}
              fontWeight={700}
              textAnchor="middle"
              dominantBaseline="alphabetic"
            >
              {safeTitle}
            </text>

            {/* Sub-bar: Child Name & Week Of inside crisp light badge strip */}
            <rect
              x={contentX + 6}
              y={innerY + 56}
              width={contentW - 12}
              height={26}
              rx={6}
              fill="#EFF6FF"
            />

            {safeChildName ? (
              <text
                x={contentX + 18}
                y={innerY + 73}
                fill="#1E3A8A"
                fontFamily={palette.bodyFont}
                fontSize={10.5}
                fontWeight={700}
                dominantBaseline="alphabetic"
              >
                {`Star Helper: ${safeChildName}`}
              </text>
            ) : (
              <g>
                <text
                  x={contentX + 18}
                  y={innerY + 73}
                  fill="#1E3A8A"
                  fontFamily={palette.bodyFont}
                  fontSize={10}
                  fontWeight={700}
                  dominantBaseline="alphabetic"
                >
                  Name:
                </text>
                <line
                  x1={contentX + 54}
                  y1={innerY + 74}
                  x2={contentX + 184}
                  y2={innerY + 74}
                  stroke="#93C5FD"
                  strokeWidth={1}
                />
              </g>
            )}

            {safeWeekOf ? (
              <text
                x={contentX + contentW - 18}
                y={innerY + 73}
                fill="#1D4ED8"
                fontFamily={palette.bodyFont}
                fontSize={10}
                fontWeight={600}
                textAnchor="end"
                dominantBaseline="alphabetic"
              >
                {`Week of: ${safeWeekOf}`}
              </text>
            ) : (
              <g>
                <text
                  x={contentX + contentW - 118}
                  y={innerY + 73}
                  fill="#1D4ED8"
                  fontFamily={palette.bodyFont}
                  fontSize={9.5}
                  fontWeight={600}
                  textAnchor="end"
                  dominantBaseline="alphabetic"
                >
                  Week of:
                </text>
                <line
                  x1={contentX + contentW - 112}
                  y1={innerY + 74}
                  x2={contentX + contentW - 18}
                  y2={innerY + 74}
                  stroke="#93C5FD"
                  strokeWidth={1}
                />
              </g>
            )}
          </g>
        ) : themeId === 'botanical-kids' ? (
          <g>
            {/* Subtle centered botanical header */}
            <text
              x={centerX}
              y={innerY + 34}
              fill={palette.subHeadingFill}
              fontFamily={palette.bodyFont}
              fontSize={9.5}
              fontWeight={700}
              letterSpacing={1.4}
              textAnchor="middle"
              dominantBaseline="alphabetic"
            >
              {safeChildName ? `${safeChildName.toUpperCase()}'S DAILY ROUTINE` : 'WEEKLY ROUTINE & CHORES'}
            </text>

            <text
              x={centerX}
              y={innerY + 60}
              fill={palette.headingFill}
              fontFamily={palette.titleFont}
              fontSize={titleFontSize + 0.5}
              fontWeight={700}
              textAnchor="middle"
              dominantBaseline="alphabetic"
            >
              {safeTitle}
            </text>

            {/* Clean metadata line with Name (if blank) and Week Of */}
            <line
              x1={contentX}
              y1={innerY + 72}
              x2={contentX + contentW}
              y2={innerY + 72}
              stroke="#D5E3D9"
              strokeWidth={0.9}
            />

            {safeChildName ? (
              <text
                x={contentX}
                y={innerY + 87}
                fill={palette.subHeadingFill}
                fontFamily={palette.bodyFont}
                fontSize={9.5}
                fontWeight={600}
                dominantBaseline="alphabetic"
              >
                {`Child: ${safeChildName}`}
              </text>
            ) : (
              <g>
                <text
                  x={contentX}
                  y={innerY + 87}
                  fill={palette.subHeadingFill}
                  fontFamily={palette.bodyFont}
                  fontSize={9.5}
                  fontWeight={600}
                  dominantBaseline="alphabetic"
                >
                  Child:
                </text>
                <line
                  x1={contentX + 34}
                  y1={innerY + 88}
                  x2={contentX + 160}
                  y2={innerY + 88}
                  stroke="#9AB5A3"
                  strokeWidth={0.9}
                />
              </g>
            )}

            {safeWeekOf ? (
              <text
                x={contentX + contentW}
                y={innerY + 87}
                fill={palette.subHeadingFill}
                fontFamily={palette.bodyFont}
                fontSize={9.5}
                fontWeight={600}
                textAnchor="end"
                dominantBaseline="alphabetic"
              >
                {`Week of: ${safeWeekOf}`}
              </text>
            ) : (
              <g>
                <text
                  x={contentX + contentW - 102}
                  y={innerY + 87}
                  fill={palette.subHeadingFill}
                  fontFamily={palette.bodyFont}
                  fontSize={9.5}
                  fontWeight={600}
                  textAnchor="end"
                  dominantBaseline="alphabetic"
                >
                  Week of:
                </text>
                <line
                  x1={contentX + contentW - 96}
                  y1={innerY + 88}
                  x2={contentX + contentW}
                  y2={innerY + 88}
                  stroke="#9AB5A3"
                  strokeWidth={0.9}
                />
              </g>
            )}
          </g>
        ) : themeId === 'cozy-rainbow' ? (
          <g>
            {/* Symmetric pastel rainbow & cloud badges flanking header */}
            <CozyRainbowBadge x={contentX + 2} y={innerY + 20} />
            <CozyRainbowBadge x={contentX + contentW - 48} y={innerY + 20} />

            {/* Warm centered eyebrow & title */}
            <text
              x={centerX}
              y={innerY + 33}
              fill={palette.subHeadingFill}
              fontFamily={palette.bodyFont}
              fontSize={9.5}
              fontWeight={700}
              letterSpacing={1.4}
              textAnchor="middle"
              dominantBaseline="alphabetic"
            >
              {safeChildName ? `${safeChildName.toUpperCase()}'S SUNNY WEEK` : 'WEEKLY ROUTINE & CHORES'}
            </text>

            <text
              x={centerX}
              y={innerY + 58}
              fill={palette.headingFill}
              fontFamily={palette.titleFont}
              fontSize={titleFontSize}
              fontWeight={700}
              textAnchor="middle"
              dominantBaseline="alphabetic"
            >
              {safeTitle}
            </text>

            {/* Soft peach divider & metadata row */}
            <line
              x1={contentX}
              y1={innerY + 71}
              x2={contentX + contentW}
              y2={innerY + 71}
              stroke="#F0DFD3"
              strokeWidth={1}
            />

            {safeChildName ? (
              <text
                x={contentX}
                y={innerY + 87}
                fill={palette.subHeadingFill}
                fontFamily={palette.bodyFont}
                fontSize={9.5}
                fontWeight={600}
                dominantBaseline="alphabetic"
              >
                {`Child: ${safeChildName}`}
              </text>
            ) : (
              <g>
                <text
                  x={contentX}
                  y={innerY + 87}
                  fill={palette.subHeadingFill}
                  fontFamily={palette.bodyFont}
                  fontSize={9.5}
                  fontWeight={600}
                  dominantBaseline="alphabetic"
                >
                  Child:
                </text>
                <line
                  x1={contentX + 34}
                  y1={innerY + 88}
                  x2={contentX + 160}
                  y2={innerY + 88}
                  stroke="#E5C2B3"
                  strokeWidth={0.9}
                />
              </g>
            )}

            {safeWeekOf ? (
              <text
                x={contentX + contentW}
                y={innerY + 87}
                fill={palette.subHeadingFill}
                fontFamily={palette.bodyFont}
                fontSize={9.5}
                fontWeight={600}
                textAnchor="end"
                dominantBaseline="alphabetic"
              >
                {`Week of: ${safeWeekOf}`}
              </text>
            ) : (
              <g>
                <text
                  x={contentX + contentW - 102}
                  y={innerY + 87}
                  fill={palette.subHeadingFill}
                  fontFamily={palette.bodyFont}
                  fontSize={9.5}
                  fontWeight={600}
                  textAnchor="end"
                  dominantBaseline="alphabetic"
                >
                  Week of:
                </text>
                <line
                  x1={contentX + contentW - 96}
                  y1={innerY + 88}
                  x2={contentX + contentW}
                  y2={innerY + 88}
                  stroke="#E5C2B3"
                  strokeWidth={0.9}
                />
              </g>
            )}
          </g>
        ) : (
          /* INK SAVER HEADER (B&W coloring-friendly minimalist header) */
          <g>
            {/* Open outline star kids can color on the right */}
            <polygon
              points={buildStarPoints(contentX + contentW - 14, innerY + 34, 12, 5.4)}
              fill="#FFFFFF"
              stroke="#111111"
              strokeWidth={1.15}
              strokeLinejoin="round"
            />
            <polygon
              points={buildStarPoints(contentX + contentW - 34, innerY + 24, 6.2, 2.8)}
              fill="#FFFFFF"
              stroke="#111111"
              strokeWidth={1}
              strokeLinejoin="round"
            />

            <text
              x={contentX}
              y={innerY + 32}
              fill={palette.headingFill}
              fontFamily={palette.titleFont}
              fontSize={titleFontSize}
              fontWeight={700}
              dominantBaseline="alphabetic"
            >
              {safeTitle}
            </text>

            {/* Name + Week Of row */}
            {safeChildName ? (
              <text
                x={contentX}
                y={innerY + 56}
                fill={palette.headingFill}
                fontFamily={palette.bodyFont}
                fontSize={11}
                fontWeight={700}
                dominantBaseline="alphabetic"
              >
                {`Name: ${safeChildName}`}
              </text>
            ) : (
              <g>
                <text
                  x={contentX}
                  y={innerY + 56}
                  fill={palette.headingFill}
                  fontFamily={palette.bodyFont}
                  fontSize={10.5}
                  fontWeight={700}
                  dominantBaseline="alphabetic"
                >
                  Name:
                </text>
                <line
                  x1={contentX + 38}
                  y1={innerY + 57}
                  x2={contentX + 186}
                  y2={innerY + 57}
                  stroke="#111111"
                  strokeWidth={0.9}
                />
              </g>
            )}

            {safeWeekOf ? (
              <text
                x={contentX + contentW}
                y={innerY + 56}
                fill={palette.subHeadingFill}
                fontFamily={palette.bodyFont}
                fontSize={10}
                fontWeight={600}
                textAnchor="end"
                dominantBaseline="alphabetic"
              >
                {`Week of: ${safeWeekOf}`}
              </text>
            ) : (
              <g>
                <text
                  x={contentX + contentW - 104}
                  y={innerY + 56}
                  fill={palette.subHeadingFill}
                  fontFamily={palette.bodyFont}
                  fontSize={10}
                  fontWeight={600}
                  textAnchor="end"
                  dominantBaseline="alphabetic"
                >
                  Week of:
                </text>
                <line
                  x1={contentX + contentW - 98}
                  y1={innerY + 57}
                  x2={contentX + contentW}
                  y2={innerY + 57}
                  stroke="#111111"
                  strokeWidth={0.9}
                />
              </g>
            )}

            {/* Clean minimalist accent divider */}
            <line
              x1={contentX}
              y1={innerY + 74}
              x2={contentX + contentW}
              y2={innerY + 74}
              stroke="#111111"
              strokeWidth={1.1}
            />
          </g>
        )}

        {/* WEEKDAY COLUMN HEADER STRIP */}
        <g>
          {themeId !== 'ink-saver' ? (
            <rect
              x={contentX}
              y={tableTopY}
              width={contentW}
              height={dayHeaderH}
              rx={5}
              fill={palette.dayHeaderFill}
            />
          ) : (
            <line
              x1={contentX}
              y1={tableTopY + dayHeaderH}
              x2={contentX + contentW}
              y2={tableTopY + dayHeaderH}
              stroke="#111111"
              strokeWidth={1}
            />
          )}

          <text
            x={contentX + 8}
            y={tableTopY + dayHeaderH / 2 + 0.5}
            fill={palette.dayHeaderText}
            fontFamily={palette.bodyFont}
            fontSize={8.5}
            fontWeight={700}
            letterSpacing={0.8}
            dominantBaseline="central"
          >
            DAILY ROUTINE &amp; CHORES
          </text>

          {dayLabels.map((day, colIdx) => {
            const cx = contentX + choreColW + colIdx * dayColW + dayColW / 2;
            return (
              <text
                key={day}
                x={cx}
                y={tableTopY + dayHeaderH / 2 + 0.5}
                fill={palette.dayHeaderText}
                fontFamily={palette.bodyFont}
                fontSize={8.5}
                fontWeight={700}
                letterSpacing={0.6}
                textAnchor="middle"
                dominantBaseline="central"
              >
                {day}
              </text>
            );
          })}
        </g>

        {/* DYNAMICALLY DISTRIBUTED CHORE ROWS (5–10 ITEMS) */}
        <g>
          {visibleChores.map((chore, rowIdx) => {
            const rowTop = rowsTopY + rowIdx * rowH;
            const rowMidY = rowTop + rowH / 2;
            const isAlt = rowIdx % 2 === 1;
            const lines = wrapChoreLabel(chore.label, maxLabelChars);
            const iconX = contentX + 6;
            const iconY = rowMidY - iconSize / 2;
            const textX = iconX + iconSize + 10;

            return (
              <g key={chore.id}>
                {/* Soft alternating row tint on Pro themes */}
                {isAlt && palette.rowAltFill ? (
                  <rect
                    x={contentX}
                    y={rowTop + 1}
                    width={contentW}
                    height={rowH - 2}
                    rx={4}
                    fill={palette.rowAltFill}
                  />
                ) : null}

                {/* Minimalist horizontal row separator */}
                {rowIdx < choreCount - 1 ? (
                  <line
                    x1={contentX}
                    y1={rowTop + rowH}
                    x2={contentX + contentW}
                    y2={rowTop + rowH}
                    stroke={palette.rowDividerStroke}
                    strokeWidth={0.75}
                  />
                ) : null}

                {/* Flat Vector Chore Icon */}
                <ChoreVectorIcon
                  icon={chore.icon}
                  x={iconX}
                  y={iconY}
                  size={iconSize}
                  mode={themeId}
                />

                {/* Chore Label (1 or 2 clean lines) */}
                {lines.length === 1 ? (
                  <text
                    x={textX}
                    y={rowMidY + 0.5}
                    fill={palette.choreTextFill}
                    fontFamily={palette.bodyFont}
                    fontSize={choreFontSize}
                    fontWeight={600}
                    dominantBaseline="central"
                  >
                    {lines[0]}
                  </text>
                ) : (
                  <g>
                    <text
                      x={textX}
                      y={rowMidY - choreFontSize * 0.56}
                      fill={palette.choreTextFill}
                      fontFamily={palette.bodyFont}
                      fontSize={choreFontSize}
                      fontWeight={600}
                      dominantBaseline="central"
                    >
                      {lines[0]}
                    </text>
                    <text
                      x={textX}
                      y={rowMidY + choreFontSize * 0.58}
                      fill={palette.choreTextFill}
                      fontFamily={palette.bodyFont}
                      fontSize={choreFontSize}
                      fontWeight={600}
                      dominantBaseline="central"
                    >
                      {lines[1]}
                    </text>
                  </g>
                )}

                {/* 7 Daily Tracking Marks */}
                {dayLabels.map((day, colIdx) => {
                  const cx = contentX + choreColW + colIdx * dayColW + dayColW / 2;

                  if (cellStyle === 'checkboxes') {
                    const boxSize = markR * 1.82;
                    return (
                      <rect
                        key={`${chore.id}-${day}`}
                        x={cx - boxSize / 2}
                        y={rowMidY - boxSize / 2}
                        width={boxSize}
                        height={boxSize}
                        rx={3.5}
                        fill={palette.markFill}
                        stroke={palette.markStroke}
                        strokeWidth={1.15}
                      />
                    );
                  }

                  if (cellStyle === 'stars') {
                    return (
                      <polygon
                        key={`${chore.id}-${day}`}
                        points={buildStarPoints(cx, rowMidY, markR * 1.08, markR * 0.46)}
                        fill={palette.markFill}
                        stroke={palette.markStroke}
                        strokeWidth={1.1}
                        strokeLinejoin="round"
                      />
                    );
                  }

                  // Sticker Circles
                  return (
                    <g key={`${chore.id}-${day}`}>
                      <circle
                        cx={cx}
                        cy={rowMidY}
                        r={markR}
                        fill={palette.markFill}
                        stroke={palette.markStroke}
                        strokeWidth={1.1}
                      />
                      <circle
                        cx={cx}
                        cy={rowMidY}
                        r={markR * 0.68}
                        fill="none"
                        stroke={palette.markInnerStroke}
                        strokeWidth={0.65}
                        strokeDasharray="2 2"
                      />
                    </g>
                  );
                })}
              </g>
            );
          })}
        </g>

        {/* BOTTOM TOTAL STARS / REWARD PROGRESS VECTOR BAR */}
        <g>
          <rect
            x={contentX}
            y={rewardTopY}
            width={contentW}
            height={rewardH}
            rx={8}
            fill={palette.rewardBoxFill}
            stroke={palette.rewardBoxStroke}
            strokeWidth={1.1}
          />

          {/* Reward Star Emblem */}
          <polygon
            points={buildStarPoints(contentX + 24, rewardTopY + 23, 10, 4.5)}
            fill={palette.rewardAccentFill}
            stroke={palette.rewardAccentStroke}
            strokeWidth={1.1}
            strokeLinejoin="round"
          />

          {/* Reward Goal Copy */}
          <text
            x={contentX + 41}
            y={rewardTopY + 17}
            fill={palette.mutedFill}
            fontFamily={palette.bodyFont}
            fontSize={7.5}
            fontWeight={700}
            letterSpacing={0.8}
            dominantBaseline="alphabetic"
          >
            REWARD GOAL
          </text>
          <text
            x={contentX + 41}
            y={rewardTopY + 33}
            fill={palette.headingFill}
            fontFamily={palette.titleFont}
            fontSize={rewardGoalFontSize}
            fontWeight={700}
            dominantBaseline="alphabetic"
          >
            {safeRewardGoal}
          </text>

          {/* Right Total Stars Write-In Box */}
          <rect
            x={contentX + contentW - 156}
            y={rewardTopY + 10}
            width={142}
            height={28}
            rx={6}
            fill="#FFFFFF"
            stroke={palette.rewardBoxStroke}
            strokeWidth={0.9}
          />
          <text
            x={contentX + contentW - 147}
            y={rewardTopY + 24.5}
            fill={palette.mutedFill}
            fontFamily={palette.bodyFont}
            fontSize={7.5}
            fontWeight={700}
            letterSpacing={0.5}
            dominantBaseline="central"
          >
            TOTAL
          </text>
          <line
            x1={contentX + contentW - 112}
            y1={rewardTopY + 30}
            x2={contentX + contentW - 60}
            y2={rewardTopY + 30}
            stroke={palette.headingFill}
            strokeWidth={0.9}
          />
          <text
            x={contentX + contentW - 22}
            y={rewardTopY + 24.5}
            fill={palette.headingFill}
            fontFamily={palette.monoFont}
            fontSize={11}
            fontWeight={700}
            textAnchor="end"
            dominantBaseline="central"
          >
            {`/ ${safeStarGoal}`}
          </text>

          {/* Segmented Star Progress Track (10 fillable milestone segments) */}
          <rect
            x={progressBarX}
            y={progressBarY}
            width={progressBarW}
            height={progressBarH}
            rx={4}
            fill={palette.progressTrackFill}
            stroke={palette.progressSegmentStroke}
            strokeWidth={1}
          />
          {Array.from({ length: segmentCount - 1 }, (_, idx) => {
            const dividerX = progressBarX + (idx + 1) * segmentW;
            return (
              <line
                key={`seg-${idx}`}
                x1={dividerX}
                y1={progressBarY}
                x2={dividerX}
                y2={progressBarY + progressBarH}
                stroke={palette.progressSegmentStroke}
                strokeWidth={0.8}
              />
            );
          })}

          {/* Milestone Tick Labels Below Track */}
          {tickMarks.map((tick, idx) => {
            const isFirst = idx === 0;
            const isLast = idx === tickMarks.length - 1;
            return (
              <text
                key={`tick-${tick.segIdx}`}
                x={tick.x}
                y={progressBarY + progressBarH + 12}
                fill={isLast ? palette.headingFill : palette.mutedFill}
                fontFamily={palette.monoFont}
                fontSize={7.5}
                fontWeight={isLast ? 700 : 400}
                textAnchor={isFirst ? 'start' : isLast ? 'end' : 'middle'}
                dominantBaseline="alphabetic"
              >
                {isLast ? `${tick.value} Stars` : String(tick.value)}
              </text>
            );
          })}
        </g>

        {/* FOOTER METADATA & CONDITIONAL FREE WATERMARK */}
        <text
          x={footerLeftX}
          y={footerY}
          fill={palette.mutedFill}
          fontFamily={palette.monoFont}
          fontSize={7.5}
          dominantBaseline="alphabetic"
        >
          {`${paper.shortLabel} · ${weekStart === 'sunday' ? 'Sun–Sat' : 'Mon–Sun'}`}
        </text>

        {showFreeWatermark ? (
          <text
            x={centerX}
            y={footerY}
            fill="#999999"
            fontFamily={palette.bodyFont}
            fontSize={8}
            fontWeight={400}
            letterSpacing={0.4}
            textAnchor="middle"
            dominantBaseline="alphabetic"
          >
            PrintReadyTool.com
          </text>
        ) : null}

        <text
          x={footerRightX}
          y={footerY}
          fill={palette.mutedFill}
          fontFamily={palette.monoFont}
          fontSize={7.5}
          textAnchor="end"
          dominantBaseline="alphabetic"
        >
          {`${visibleChores.length} Daily Chores`}
        </text>
      </svg>
    </div>
  );
}
