import type { ShopItem } from '@/data/shop';
import { cn } from '@/lib/utils';

export interface ItemArtProps {
  item: ShopItem;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const ACCENT_VARS: Record<
  ShopItem['art']['accent'],
  { main: string; soft: string; dark: string }
> = {
  mint: {
    main: 'var(--mascot-mint)',
    soft: 'var(--mascot-mint-belly)',
    dark: 'var(--mascot-mint-dark)',
  },
  sky: {
    main: 'var(--mascot-sky)',
    soft: 'var(--mascot-sky-belly)',
    dark: 'var(--mascot-sky-dark)',
  },
  lavender: {
    main: 'var(--mascot-lavender)',
    soft: 'var(--mascot-lavender-belly)',
    dark: 'var(--mascot-lavender-dark)',
  },
  peach: {
    main: 'var(--mascot-peach)',
    soft: 'var(--mascot-peach-belly)',
    dark: 'var(--mascot-peach-dark)',
  },
  lemon: {
    main: 'var(--mascot-lemon)',
    soft: 'var(--mascot-lemon-belly)',
    dark: 'var(--mascot-lemon-dark)',
  },
  berry: {
    main: 'var(--mascot-berry)',
    soft: 'var(--mascot-berry-belly)',
    dark: 'var(--mascot-berry-dark)',
  },
};

const SIZE_CLASSES: Record<NonNullable<ItemArtProps['size']>, string> = {
  sm: 'h-10 w-10',
  md: 'h-14 w-14',
  lg: 'h-16 w-16',
};

/**
 * 03_UXUI §10: 소품은 인라인 SVG + 이모지 조합으로 렌더링 (외부 이미지 금지)
 */
export function ItemArt({ item, size = 'md', className }: ItemArtProps) {
  const palette = ACCENT_VARS[item.art.accent];

  return (
    <svg
      viewBox="0 0 64 64"
      className={cn(SIZE_CLASSES[size], 'shrink-0 select-none', className)}
      aria-hidden="true"
    >
      {/* Ground pedestal shadow */}
      <ellipse cx="32" cy="54" rx="22" ry="6" fill="var(--line)" opacity="0.7" />

      {/* Shape-specific inline SVG backdrop */}
      {item.art.shape === 'meadow' || item.art.shape === 'stone' ? (
        <>
          <ellipse cx="32" cy="48" rx="24" ry="10" fill={palette.soft} stroke={palette.main} strokeWidth="2.5" />
          <ellipse cx="32" cy="46" rx="16" ry="5" fill={palette.main} opacity="0.28" />
        </>
      ) : item.art.shape === 'water' ? (
        <>
          <ellipse cx="32" cy="47" rx="24" ry="11" fill="var(--island-sea)" stroke={palette.main} strokeWidth="2.5" />
          <path d="M18 47 Q24 44 30 47 T44 47" fill="none" stroke="var(--mascot-highlight)" strokeWidth="2" strokeLinecap="round" opacity="0.8" />
        </>
      ) : item.art.shape === 'house' || item.art.shape === 'tent' ? (
        <>
          <rect x="14" y="28" width="36" height="24" rx="8" fill={palette.soft} stroke={palette.dark} strokeWidth="2.5" />
          <path d="M10 31 L32 11 L54 31 Z" fill={palette.main} stroke={palette.dark} strokeWidth="2.5" strokeLinejoin="round" />
        </>
      ) : item.art.shape === 'tree' ? (
        <>
          <rect x="28" y="36" width="8" height="17" rx="3" fill={palette.dark} opacity="0.75" />
          <circle cx="32" cy="27" r="18" fill={palette.soft} stroke={palette.main} strokeWidth="2.5" />
          <circle cx="24" cy="23" r="8" fill={palette.main} opacity="0.3" />
        </>
      ) : item.art.shape === 'balloon' ? (
        <>
          <circle cx="32" cy="24" r="18" fill={palette.soft} stroke={palette.main} strokeWidth="2.5" />
          <path d="M24 41 L28 50 L36 50 L40 41" fill="none" stroke={palette.dark} strokeWidth="2" strokeLinecap="round" />
          <rect x="27" y="48" width="10" height="6" rx="2" fill={palette.main} />
        </>
      ) : item.art.shape === 'fountain' || item.art.shape === 'statue' ? (
        <>
          <rect x="18" y="42" width="28" height="10" rx="5" fill={palette.soft} stroke={palette.main} strokeWidth="2.5" />
          <circle cx="32" cy="27" r="15" fill={palette.soft} stroke={palette.dark} strokeWidth="2.5" />
        </>
      ) : (
        <circle
          cx="32"
          cy="33"
          r="20"
          fill={palette.soft}
          stroke={palette.main}
          strokeWidth="2.5"
        />
      )}

      {/* Center emoji art */}
      <text
        x="32"
        y="36"
        textAnchor="middle"
        dominantBaseline="central"
        fontSize="26"
      >
        {item.art.emoji}
      </text>
    </svg>
  );
}
