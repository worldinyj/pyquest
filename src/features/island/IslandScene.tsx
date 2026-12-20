import { Lock, Plus } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { COPY } from '@/data/copy.ko';
import { ECONOMY } from '@/data/economy';
import { getPetById } from '@/data/pets';
import { getRegionById } from '@/data/regions';
import { getShopItemById } from '@/data/shop';
import { ItemArt } from '@/features/game/ItemArt';
import { cn } from '@/lib/utils';
import { Mascot, type MascotColor } from '@/ui';

/* ==========================================================================
   03_UXUI SCR-09 IslandScene (SVG Layer + 24 Fixed Scenic Slots)
   - 자유 드래그 대신 정해진 슬롯 방식 (탭 + 키보드 접근 가능)
   - 외부 이미지 없이 SVG 배경 + 인라인 SVG/이모지 소품 + 마스코트 파이
   ========================================================================== */

interface SlotCoord {
  /** % from left inside scene container */
  x: number;
  /** % from top inside scene container */
  y: number;
}

/**
 * 24개 슬롯의 섬 위 자연스러운 배치 좌표 (0~5는 Lv.1 기본 6칸, 이후 레벨당 +2칸)
 */
const SLOT_COORDS: readonly SlotCoord[] = [
  // Lv.1 (0~5): 중앙 푸른 언덕 핵심 6칸
  { x: 24, y: 52 },
  { x: 40, y: 46 },
  { x: 58, y: 46 },
  { x: 75, y: 52 },
  { x: 32, y: 66 },
  { x: 66, y: 66 },
  // Lv.2 (6~7)
  { x: 49, y: 58 },
  { x: 18, y: 65 },
  // Lv.3 (8~9)
  { x: 81, y: 65 },
  { x: 49, y: 39 },
  // Lv.4 (10~11)
  { x: 28, y: 41 },
  { x: 70, y: 41 },
  // Lv.5 (12~13)
  { x: 42, y: 74 },
  { x: 58, y: 74 },
  // Lv.6 (14~15)
  { x: 14, y: 55 },
  { x: 86, y: 55 },
  // Lv.7 (16~17)
  { x: 24, y: 74 },
  { x: 76, y: 74 },
  // Lv.8 (18~19)
  { x: 36, y: 35 },
  { x: 63, y: 35 },
  // Lv.9 (20~21)
  { x: 19, y: 46 },
  { x: 81, y: 46 },
  // Lv.10 (22~23)
  { x: 49, y: 81 },
  { x: 49, y: 31 },
] as const;

function unlockLevelForSlot(slotIndex: number): number {
  if (slotIndex < 6) return 1;
  return Math.floor((slotIndex - 6) / 2) + 2;
}

export interface IslandSceneProps {
  slots: Record<string, string | null>;
  unlockedSlots: number;
  level: number;
  mascotColor: MascotColor;
  /** 현재 적용된 지역 테마 ID (region-01 ~ region-12) */
  themeRegionId?: string;
  /** 섬에 배치된 코드 펫 ID 목록 (최대 4마리 idle 산책) */
  placedPets?: string[];
  /** 보관함에서 배치 대기 중인 아이템 ID */
  placingItemId?: string | null;
  /** 섬 위에서 선택된 슬롯 인덱스 */
  selectedSlotIndex?: number | null;
  /** 이동 모드 중인 출발 슬롯 인덱스 */
  movingFromSlotIndex?: number | null;
  /** 홈 미리보기용 컴팩트 모드 */
  compact?: boolean;
  onSlotClick?: (slotIndex: number) => void;
  className?: string;
}

const PET_STROLL_SPOTS: ReadonlyArray<{ x: number; y: number; driftX: number }> = [
  { x: 30, y: 76, driftX: 22 },
  { x: 52, y: 78, driftX: -20 },
  { x: 71, y: 74, driftX: 18 },
  { x: 45, y: 52, driftX: -16 },
];

export function IslandScene({
  slots,
  unlockedSlots,
  level,
  mascotColor,
  themeRegionId = 'region-01',
  placedPets = [],
  placingItemId = null,
  selectedSlotIndex = null,
  movingFromSlotIndex = null,
  compact = false,
  onSlotClick,
  className,
}: IslandSceneProps) {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const region = getRegionById(themeRegionId);
  const effectiveUnlocked = Math.max(unlockedSlots, ECONOMY.slots(level));
  // 해금된 슬롯 + 다음 레벨 미리보기 잠금 슬롯 최대 2개 표시
  const visibleCount = compact
    ? effectiveUnlocked
    : Math.min(SLOT_COORDS.length, effectiveUnlocked + 2);

  const isTargetingEmpty = Boolean(placingItemId) || movingFromSlotIndex !== null;

  return (
    <div
      className={cn(
        'relative w-full overflow-hidden rounded-card border border-line bg-island-sky select-none',
        compact ? 'aspect-[16/10]' : 'aspect-[16/10] min-h-[360px]',
        className,
      )}
    >
      {/* Layered SVG Island Scenery (Zero External Images) */}
      <svg
        viewBox="0 0 800 500"
        preserveAspectRatio="xMidYMid slice"
        className="pointer-events-none absolute inset-0 h-full w-full"
        aria-hidden="true"
      >
        {/* Sky Background */}
        <rect x="0" y="0" width="800" height="500" fill="var(--island-sky)" />

        {/* Warm Sun */}
        <circle cx="690" cy="84" r="38" fill="var(--accent)" opacity="0.92" />
        <circle cx="690" cy="84" r="52" fill="var(--accent)" opacity="0.22" />

        {/* Soft Clouds */}
        <g fill="var(--surface)" opacity="0.88">
          <ellipse cx="148" cy="84" rx="44" ry="18" />
          <ellipse cx="176" cy="76" rx="30" ry="16" />
          <ellipse cx="122" cy="82" rx="26" ry="14" />

          <ellipse cx="470" cy="68" rx="48" ry="17" />
          <ellipse cx="500" cy="60" rx="32" ry="15" />
          <ellipse cx="442" cy="68" rx="26" ry="13" />
        </g>

        {/* Distant Sea Horizon */}
        <rect x="0" y="210" width="800" height="290" fill="var(--island-sea)" />

        {/* Gentle Sea Wave Lines */}
        <g
          fill="none"
          stroke="var(--surface)"
          strokeWidth="3"
          strokeLinecap="round"
          opacity="0.38"
        >
          <path d="M55 262 Q82 252 108 262 T162 262" />
          <path d="M630 250 Q658 240 684 250 T738 250" />
          <path d="M90 456 Q120 446 150 456 T210 456" />
          <path d="M590 462 Q620 452 650 462 T710 462" />
        </g>

        {/* Sandy Beach Rim */}
        <ellipse
          cx="400"
          cy="315"
          rx="344"
          ry="136"
          fill="var(--accent-tint)"
          stroke="var(--accent)"
          strokeWidth="4"
          opacity="0.96"
        />

        {/* Main Region-Themed Grass Island */}
        <ellipse
          cx="400"
          cy="298"
          rx="314"
          ry="118"
          fill={region.islandHillVar}
          stroke={region.islandRimVar}
          strokeWidth="4"
        />

        {/* Upper Rolling Meadow Hill */}
        <ellipse
          cx="400"
          cy="272"
          rx="238"
          ry="78"
          fill="var(--success-tint)"
          opacity="0.82"
        />

        {/* Region Theme Edge Scenery Overlay */}
        <g fontSize="22" opacity="0.72">
          <text x="118" y="274">{region.sceneryEmojis[0]}</text>
          <text x="662" y="274">{region.sceneryEmojis[1]}</text>
          <text x="688" y="346">{region.sceneryEmojis[2]}</text>
        </g>
      </svg>

      {/* Mascot Pie happily hanging out on the front shore */}
      <div
        className={cn(
          'pointer-events-none absolute bottom-[6%] left-[8%] z-10',
          !compact && 'mascot-float',
        )}
      >
        <Mascot
          state={placingItemId ? 'cheer' : 'idle'}
          color={mascotColor}
          size="sm"
          className={compact ? 'h-12 w-12' : 'h-16 w-16'}
        />
      </div>

      {/* Placed Code Pets gently strolling on the island (T-160, transform-only) */}
      {placedPets.slice(0, PET_STROLL_SPOTS.length).map((petId, idx) => {
        const pet = getPetById(petId);
        if (!pet) return null;
        const spot = PET_STROLL_SPOTS[idx];
        return (
          <motion.div
            key={pet.id}
            title={`${pet.name} (${pet.conceptTag})`}
            aria-label={`${pet.name} 산책 중`}
            animate={
              prefersReducedMotion
                ? undefined
                : {
                    x: [0, spot.driftX, 0],
                    y: [0, -5, 0],
                  }
            }
            transition={{
              duration: 4.5 + idx * 0.9,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className={cn(
              'pointer-events-none absolute z-15 flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-chip border-2 bg-surface/90 shadow-card',
              compact ? 'h-8 w-8 text-[18px]' : 'h-12 w-12 text-[26px]',
            )}
            style={{
              left: `${spot.x}%`,
              top: `${spot.y}%`,
              borderColor: pet.art.accentVar,
            }}
          >
            <span aria-hidden="true">{pet.art.emoji}</span>
          </motion.div>
        );
      })}

      {/* Fixed Island Slots */}
      {SLOT_COORDS.slice(0, visibleCount).map((coord, idx) => {
        const slotKey = `slot-${idx}`;
        const itemId = slots[slotKey] ?? null;
        const item = itemId ? getShopItemById(itemId) : undefined;
        const isLocked = idx >= effectiveUnlocked;
        const unlockLv = unlockLevelForSlot(idx);
        const isSelected = selectedSlotIndex === idx;
        const isMovingSource = movingFromSlotIndex === idx;

        // Compact preview mode only renders placed items cleanly
        if (compact) {
          if (!item) return null;
          return (
            <div
              key={slotKey}
              className="pointer-events-none absolute z-10 -translate-x-1/2 -translate-y-1/2"
              style={{ left: `${coord.x}%`, top: `${coord.y}%` }}
            >
              <ItemArt item={item} size="sm" />
            </div>
          );
        }

        if (isLocked) {
          return (
            <div
              key={slotKey}
              aria-label={COPY.island.lockedSlotAria(idx, unlockLv)}
              title={COPY.island.lockedSlotHint(unlockLv)}
              className="absolute z-10 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-chip border-2 border-dashed border-ink-soft/40 bg-surface/65 text-ink-soft backdrop-blur-[1px]"
              style={{ left: `${coord.x}%`, top: `${coord.y}%` }}
            >
              <Lock className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="text-[10px] font-extrabold leading-none">
                Lv.{unlockLv}
              </span>
            </div>
          );
        }

        const isEmpty = !item;

        return (
          <button
            key={slotKey}
            type="button"
            onClick={() => onSlotClick?.(idx)}
            aria-label={
              item
                ? COPY.island.occupiedSlotAria(idx, item.name)
                : COPY.island.emptySlotAria(idx)
            }
            aria-pressed={isSelected || isMovingSource}
            className={cn(
              'absolute z-20 flex -translate-x-1/2 -translate-y-1/2 cursor-pointer items-center justify-center rounded-chip transition-transform',
              isEmpty
                ? cn(
                    'h-12 w-12 border-2 border-dashed bg-surface/75 text-ink-soft hover:scale-105 hover:border-primary hover:bg-primary-tint hover:text-primary-ink',
                    isTargetingEmpty
                      ? 'border-primary bg-primary-tint text-primary-ink ring-4 ring-primary/25'
                      : 'border-ink-soft/45',
                  )
                : cn(
                    'h-16 w-16 p-1 hover:scale-105',
                    isSelected || isMovingSource
                      ? 'bg-surface/90 ring-3 ring-primary shadow-card'
                      : movingFromSlotIndex !== null
                        ? 'bg-surface/60 ring-2 ring-dashed ring-primary/60'
                        : 'bg-transparent',
                  ),
            )}
            style={{ left: `${coord.x}%`, top: `${coord.y}%` }}
          >
            {item ? (
              <motion.div
                key={item.id}
                initial={
                  prefersReducedMotion ? { opacity: 0 } : { scale: 0.55, opacity: 0 }
                }
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: 'spring', stiffness: 420, damping: 22 }}
                className="flex items-center justify-center"
              >
                <ItemArt item={item} size="md" />
              </motion.div>
            ) : (
              <Plus className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        );
      })}
    </div>
  );
}
