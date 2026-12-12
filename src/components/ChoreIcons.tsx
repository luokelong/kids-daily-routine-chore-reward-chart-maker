import React from 'react';
import type { ChoreIconId, ThemeId } from '../types/print';

export interface ChoreIconOption {
  id: ChoreIconId;
  label: string;
}

export const CHORE_ICON_OPTIONS: ChoreIconOption[] = [
  { id: 'tooth', label: 'Tooth' },
  { id: 'bed', label: 'Bed' },
  { id: 'book', label: 'Book' },
  { id: 'backpack', label: 'Backpack' },
  { id: 'toys', label: 'Toys' },
  { id: 'pet', label: 'Pet' },
  { id: 'apple', label: 'Apple' },
  { id: 'star', label: 'Star' },
];

export type IconColorMode = ThemeId | 'ui';

interface IconColors {
  stroke: string;
  primary: string;
  secondary: string;
  accent: string;
}

function getIconColors(icon: ChoreIconId, mode: IconColorMode): IconColors {
  if (mode === 'ink-saver') {
    return {
      stroke: '#111111',
      primary: '#FFFFFF',
      secondary: '#FFFFFF',
      accent: '#FFFFFF',
    };
  }

  if (mode === 'ui') {
    return {
      stroke: '#0F172A',
      primary: '#FFFFFF',
      secondary: '#F1F5F9',
      accent: '#E2E8F0',
    };
  }

  if (mode === 'botanical-kids') {
    const stroke = '#244235';
    switch (icon) {
      case 'tooth':
        return { stroke, primary: '#FFFFFF', secondary: '#E5EFE8', accent: '#A8C5B2' };
      case 'bed':
        return { stroke, primary: '#D8E7DC', secondary: '#FFFFFF', accent: '#B8A089' };
      case 'book':
        return { stroke, primary: '#FFFFFF', secondary: '#E5EFE8', accent: '#89AC95' };
      case 'backpack':
        return { stroke, primary: '#C5DBC9', secondary: '#E9DFD0', accent: '#89AC95' };
      case 'toys':
        return { stroke, primary: '#EBD9C5', secondary: '#CFE2D4', accent: '#E4C0A8' };
      case 'pet':
        return { stroke, primary: '#DEC6AE', secondary: '#EEDEC9', accent: '#C5A282' };
      case 'apple':
        return { stroke, primary: '#DF9B84', secondary: '#8FB29A', accent: '#FFFFFF' };
      case 'star':
        return { stroke, primary: '#EED693', secondary: '#F8ECC6', accent: '#D8B45E' };
    }
  }

  if (mode === 'cozy-rainbow') {
    const stroke = '#4A3531';
    switch (icon) {
      case 'tooth':
        return { stroke, primary: '#FFFFFF', secondary: '#FDE8DC', accent: '#8AB5A8' };
      case 'bed':
        return { stroke, primary: '#F5C4B1', secondary: '#FFFFFF', accent: '#F4D186' };
      case 'book':
        return { stroke, primary: '#FFFFFF', secondary: '#FDF0D5', accent: '#E88D72' };
      case 'backpack':
        return { stroke, primary: '#EFA48B', secondary: '#F6D794', accent: '#FFFFFF' };
      case 'toys':
        return { stroke, primary: '#F3B49F', secondary: '#F5D58E', accent: '#B4D3C8' };
      case 'pet':
        return { stroke, primary: '#E8C3A4', secondary: '#F5DEC8', accent: '#D9A782' };
      case 'apple':
        return { stroke, primary: '#E88D72', secondary: '#8AB5A8', accent: '#FFFFFF' };
      case 'star':
        return { stroke, primary: '#F4CC76', secondary: '#FDF0D5', accent: '#FFFFFF' };
    }
  }

  // playful-stars
  const stroke = '#1E3A8A';
  switch (icon) {
    case 'tooth':
      return { stroke, primary: '#FFFFFF', secondary: '#DBEAFE', accent: '#60A5FA' };
    case 'bed':
      return { stroke, primary: '#93C5FD', secondary: '#FFFFFF', accent: '#FDE047' };
    case 'book':
      return { stroke, primary: '#FFFFFF', secondary: '#FEF08A', accent: '#60A5FA' };
    case 'backpack':
      return { stroke, primary: '#60A5FA', secondary: '#FDE047', accent: '#FFFFFF' };
    case 'toys':
      return { stroke, primary: '#FCA5A5', secondary: '#FDE047', accent: '#86EFAC' };
    case 'pet':
      return { stroke, primary: '#FDBA74', secondary: '#FED7AA', accent: '#FDE047' };
    case 'apple':
      return { stroke, primary: '#F87171', secondary: '#4ADE80', accent: '#FFFFFF' };
    case 'star':
      return { stroke, primary: '#FACC15', secondary: '#FEF08A', accent: '#FFFFFF' };
  }
}

export interface ChoreVectorIconProps {
  icon: ChoreIconId;
  x: number;
  y: number;
  size: number;
  mode: IconColorMode;
}

/**
 * Pure vector flat icon rendered on a 24x24 coordinate grid scaled to `size` at `(x, y)`.
 * Uses only explicit inline SVG attributes and basic primitives for 100% svg2pdf compatibility.
 */
export function ChoreVectorIcon({ icon, x, y, size, mode }: ChoreVectorIconProps) {
  const scale = size / 24;
  const c = getIconColors(icon, mode);
  const sw = mode === 'ui' ? 1.6 : 1.45;

  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      {icon === 'tooth' && (
        <g>
          <path
            d="M7.2 4.2 C4.6 4.2 3.4 6.5 3.9 9.5 C4.3 12.1 5.5 14.3 6.2 17.8 C6.6 19.8 8.3 20.6 9.5 19.4 C10.3 18.6 10.9 15.8 12 15.8 C13.1 15.8 13.7 18.6 14.5 19.4 C15.7 20.6 17.4 19.8 17.8 17.8 C18.5 14.3 19.7 12.1 20.1 9.5 C20.6 6.5 19.4 4.2 16.8 4.2 C14.9 4.2 13.6 5.2 12 5.2 C10.4 5.2 9.1 4.2 7.2 4.2 Z"
            fill={c.primary}
            stroke={c.stroke}
            strokeWidth={sw}
            strokeLinejoin="round"
          />
          <path
            d="M7.6 7.4 C8.2 6.8 9.2 6.6 10 6.9"
            fill="none"
            stroke={c.stroke}
            strokeWidth={1.2}
            strokeLinecap="round"
          />
          <line x1={18.5} y1={3.5} x2={18.5} y2={5.5} stroke={c.stroke} strokeWidth={1.1} strokeLinecap="round" />
          <line x1={17.5} y1={4.5} x2={19.5} y2={4.5} stroke={c.stroke} strokeWidth={1.1} strokeLinecap="round" />
        </g>
      )}

      {icon === 'bed' && (
        <g>
          {/* Headboard & mattress base */}
          <rect
            x={3}
            y={12}
            width={18}
            height={5}
            rx={1.5}
            fill={c.primary}
            stroke={c.stroke}
            strokeWidth={sw}
            strokeLinejoin="round"
          />
          {/* Blanket fold */}
          <path
            d="M10.5 9.2 L19.5 9.2 C20.4 9.2 21 9.9 21 10.8 L21 12 L10.5 12 Z"
            fill={c.accent}
            stroke={c.stroke}
            strokeWidth={sw}
            strokeLinejoin="round"
          />
          {/* Pillow */}
          <rect
            x={4.8}
            y={9}
            width={5.4}
            height={3}
            rx={1.3}
            fill={c.secondary}
            stroke={c.stroke}
            strokeWidth={sw}
          />
          {/* Headboard post & footboard post */}
          <line x1={3} y1={6.2} x2={3} y2={19.5} stroke={c.stroke} strokeWidth={sw} strokeLinecap="round" />
          <line x1={21} y1={11} x2={21} y2={19.5} stroke={c.stroke} strokeWidth={sw} strokeLinecap="round" />
        </g>
      )}

      {icon === 'book' && (
        <g>
          {/* Left page */}
          <path
            d="M12 6.5 C10 5.3 6.5 5 3.5 5.6 L3.5 17.6 C6.5 17 10 17.3 12 18.7 Z"
            fill={c.primary}
            stroke={c.stroke}
            strokeWidth={sw}
            strokeLinejoin="round"
          />
          {/* Right page */}
          <path
            d="M12 6.5 C14 5.3 17.5 5 20.5 5.6 L20.5 17.6 C17.5 17 14 17.3 12 18.7 Z"
            fill={c.secondary}
            stroke={c.stroke}
            strokeWidth={sw}
            strokeLinejoin="round"
          />
          {/* Subtle text lines */}
          <line x1={5.8} y1={9.2} x2={9.6} y2={9.4} stroke={c.stroke} strokeWidth={1.1} strokeLinecap="round" />
          <line x1={5.8} y1={12.2} x2={9.6} y2={12.4} stroke={c.stroke} strokeWidth={1.1} strokeLinecap="round" />
          <line x1={14.4} y1={9.4} x2={18.2} y2={9.2} stroke={c.stroke} strokeWidth={1.1} strokeLinecap="round" />
          <line x1={14.4} y1={12.4} x2={18.2} y2={12.2} stroke={c.stroke} strokeWidth={1.1} strokeLinecap="round" />
        </g>
      )}

      {icon === 'backpack' && (
        <g>
          {/* Top handle */}
          <path
            d="M9.2 6.2 C9.2 4 14.8 4 14.8 6.2"
            fill="none"
            stroke={c.stroke}
            strokeWidth={sw}
            strokeLinecap="round"
          />
          {/* Main pack body */}
          <path
            d="M6.2 8.2 C6.2 6.5 8.5 5.8 12 5.8 C15.5 5.8 17.8 6.5 17.8 8.2 L18.6 18.6 C18.6 19.6 17.8 20.2 16.8 20.2 L7.2 20.2 C6.2 20.2 5.4 19.6 5.4 18.6 Z"
            fill={c.primary}
            stroke={c.stroke}
            strokeWidth={sw}
            strokeLinejoin="round"
          />
          {/* Front pocket */}
          <rect
            x={7.6}
            y={12.6}
            width={8.8}
            height={5.4}
            rx={1.5}
            fill={c.secondary}
            stroke={c.stroke}
            strokeWidth={1.3}
          />
          {/* Zipper line */}
          <line x1={9.4} y1={14.7} x2={14.6} y2={14.7} stroke={c.stroke} strokeWidth={1.15} strokeLinecap="round" />
          {/* Top flap seam */}
          <path
            d="M6.6 9.8 Q12 11.4 17.4 9.8"
            fill="none"
            stroke={c.stroke}
            strokeWidth={1.2}
            strokeLinecap="round"
          />
        </g>
      )}

      {icon === 'toys' && (
        <g>
          {/* Bottom-left block */}
          <rect
            x={3.2}
            y={12.4}
            width={8.2}
            height={8.2}
            rx={1.3}
            fill={c.primary}
            stroke={c.stroke}
            strokeWidth={sw}
            strokeLinejoin="round"
          />
          {/* Bottom-right block */}
          <rect
            x={12.6}
            y={12.4}
            width={8.2}
            height={8.2}
            rx={1.3}
            fill={c.accent}
            stroke={c.stroke}
            strokeWidth={sw}
            strokeLinejoin="round"
          />
          {/* Top center block */}
          <rect
            x={7.9}
            y={3.6}
            width={8.2}
            height={8.2}
            rx={1.3}
            fill={c.secondary}
            stroke={c.stroke}
            strokeWidth={sw}
            strokeLinejoin="round"
          />
          {/* Playful block emblems */}
          <circle cx={12} cy={7.7} r={1.8} fill="none" stroke={c.stroke} strokeWidth={1.15} />
          <polygon points="7.3,14.8 9.2,18.2 5.4,18.2" fill="none" stroke={c.stroke} strokeWidth={1.15} strokeLinejoin="round" />
          <rect x={15.2} y={15} width={3} height={3} fill="none" stroke={c.stroke} strokeWidth={1.15} />
        </g>
      )}

      {icon === 'pet' && (
        <g>
          {/* Four toe pads */}
          <ellipse cx={6.3} cy={10.3} rx={1.9} ry={2.4} fill={c.secondary} stroke={c.stroke} strokeWidth={sw} />
          <ellipse cx={10.1} cy={7.2} rx={1.9} ry={2.5} fill={c.secondary} stroke={c.stroke} strokeWidth={sw} />
          <ellipse cx={14.1} cy={7.2} rx={1.9} ry={2.5} fill={c.secondary} stroke={c.stroke} strokeWidth={sw} />
          <ellipse cx={17.8} cy={10.3} rx={1.9} ry={2.4} fill={c.secondary} stroke={c.stroke} strokeWidth={sw} />
          {/* Main paw pad */}
          <path
            d="M12 11.4 C9.3 11.4 6.6 13.7 6.8 16.5 C7 18.6 8.8 19.6 10.6 19.1 C11.4 18.9 12.6 18.9 13.4 19.1 C15.2 19.6 17 18.6 17.2 16.5 C17.4 13.7 14.7 11.4 12 11.4 Z"
            fill={c.primary}
            stroke={c.stroke}
            strokeWidth={sw}
            strokeLinejoin="round"
          />
        </g>
      )}

      {icon === 'apple' && (
        <g>
          {/* Stem */}
          <path
            d="M12 7.2 C12 5.2 12.8 4 13.8 3.4"
            fill="none"
            stroke={c.stroke}
            strokeWidth={sw}
            strokeLinecap="round"
          />
          {/* Leaf */}
          <path
            d="M12.6 6.2 C14.4 4.2 17.2 4.3 17.8 6 C16 7.4 14 7.3 12.6 6.2 Z"
            fill={c.secondary}
            stroke={c.stroke}
            strokeWidth={1.25}
            strokeLinejoin="round"
          />
          {/* Apple body */}
          <path
            d="M12 7.8 C9.8 6.4 5.4 7.2 5.2 11.8 C5 16.2 7.8 20.2 10.5 20.2 C11.3 20.2 11.7 19.8 12 19.8 C12.3 19.8 12.7 20.2 13.5 20.2 C16.2 20.2 19 16.2 18.8 11.8 C18.6 7.2 14.2 6.4 12 7.8 Z"
            fill={c.primary}
            stroke={c.stroke}
            strokeWidth={sw}
            strokeLinejoin="round"
          />
          {/* Shine mark */}
          <path
            d="M8 10.8 C7.7 12.2 7.9 13.5 8.5 14.5"
            fill="none"
            stroke={c.stroke}
            strokeWidth={1.1}
            strokeLinecap="round"
          />
        </g>
      )}

      {icon === 'star' && (
        <polygon
          points="12,3.2 14.7,8.7 20.8,9.6 16.4,13.9 17.4,20 12,17.1 6.6,20 7.6,13.9 3.2,9.6 9.3,8.7"
          fill={c.primary}
          stroke={c.stroke}
          strokeWidth={sw}
          strokeLinejoin="round"
        />
      )}
    </g>
  );
}

/**
 * Standalone mini SVG wrapper for rendering the exact same flat vector icon inside the left control panel.
 */
export function ChoreIconPreview({
  icon,
  size = 18,
}: {
  icon: ChoreIconId;
  size?: number;
}) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      aria-hidden="true"
      className="shrink-0 block"
    >
      <ChoreVectorIcon icon={icon} x={0} y={0} size={24} mode="ui" />
    </svg>
  );
}
