import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, Compass, ShoppingBag } from 'lucide-react';
import { COPY } from '@/data/copy.ko';
import type { Rarity } from '@/data/economy';
import {
  REGION_SETS,
  SHOP_ITEMS,
  type ShopCategory,
  type ShopItem,
} from '@/data/shop';
import { ItemArt } from '@/features/game/ItemArt';
import { cn } from '@/lib/utils';
import { Button } from '@/ui';

export interface ShopPanelProps {
  coins: number;
  inventory: Record<string, number>;
  onBuy: (item: ShopItem) => void;
  onGoPlaceItem: (itemId: string) => void;
}

type CategoryFilter = 'all' | ShopCategory;
type SortMode = 'cheap' | 'expensive' | 'region';

const CATEGORY_ORDER: readonly CategoryFilter[] = [
  'all',
  'ground',
  'house',
  'plant',
  'deco',
  'vehicle',
] as const;

const RARITY_STYLES: Record<Rarity, { border: string; badge: string }> = {
  C: {
    border: 'border-rarity-c/60',
    badge: 'bg-bg text-ink-soft border-rarity-c/50',
  },
  R: {
    border: 'border-rarity-r/70',
    badge: 'bg-pane-example-tint text-pane-example-ink border-rarity-r/45',
  },
  E: {
    border: 'border-rarity-e/75',
    badge: 'bg-pane-explain-tint text-pane-explain-ink border-rarity-e/50',
  },
  L: {
    border: 'border-rarity-l/85',
    badge: 'bg-accent-tint text-accent-ink border-rarity-l/60',
  },
};

/**
 * 03_UXUI SCR-10 상점 탭:
 * - 카테고리 칩 + 정렬(싼 순 / 비싼 순 / 지역 세트)
 * - 희귀도 테두리 색 + 문자(C/R/E/L) 병기 (접근성 §9)
 * - 확인 모달 없이 즉시 구매 + 5초 되돌리기 토스트는 상위 IslandPage에서 처리
 * - 코인 부족 시 "코인이 N개 더 필요해요" + [퀘스트 보러 가기]
 */
export function ShopPanel({
  coins,
  inventory,
  onBuy,
  onGoPlaceItem,
}: ShopPanelProps) {
  const [category, setCategory] = useState<CategoryFilter>('all');
  const [sortMode, setSortMode] = useState<SortMode>('cheap');

  const filteredItems = useMemo(() => {
    const base =
      category === 'all'
        ? [...SHOP_ITEMS]
        : SHOP_ITEMS.filter((item) => item.category === category);

    if (sortMode === 'cheap') {
      base.sort((a, b) => a.price - b.price);
    } else if (sortMode === 'expensive') {
      base.sort((a, b) => b.price - a.price);
    } else {
      base.sort((a, b) => {
        const aRank = a.regionSet === 'region-01' ? 0 : a.regionSet === 'region-02' ? 1 : 2;
        const bRank = b.regionSet === 'region-01' ? 0 : b.regionSet === 'region-02' ? 1 : 2;
        if (aRank !== bRank) return aRank - bRank;
        return a.price - b.price;
      });
    }
    return base;
  }, [category, sortMode]);

  return (
    <div className="flex min-h-0 flex-1 flex-col gap-3">
      {/* Category Chips */}
      <div
        role="group"
        aria-label="소품 카테고리"
        className="flex flex-wrap gap-1.5"
      >
        {CATEGORY_ORDER.map((cat) => {
          const active = category === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              aria-pressed={active}
              className={cn(
                'h-9 cursor-pointer rounded-chip border px-3 text-[13px] font-bold transition-colors',
                active
                  ? 'border-primary bg-primary text-on-primary'
                  : 'border-line bg-bg text-ink-soft hover:border-primary/40 hover:text-ink',
              )}
            >
              {COPY.island.categories[cat]}
            </button>
          );
        })}
      </div>

      {/* Sort Row */}
      <div className="flex items-center justify-between gap-2 text-[12px] font-bold text-ink-soft">
        <span>{filteredItems.length}개 소품</span>
        <div className="flex items-center gap-1">
          {(
            [
              ['cheap', COPY.island.sortCheap],
              ['expensive', COPY.island.sortExpensive],
              ['region', COPY.island.sortRegion],
            ] as const
          ).map(([mode, label]) => (
            <button
              key={mode}
              type="button"
              onClick={() => setSortMode(mode)}
              className={cn(
                'cursor-pointer rounded-chip px-2.5 py-1 text-[12px] font-bold transition-colors',
                sortMode === mode
                  ? 'bg-primary-tint text-primary-ink'
                  : 'text-ink-soft hover:bg-bg hover:text-ink',
              )}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* Item List */}
      <div className="pane-scroll flex min-h-0 flex-1 flex-col gap-2.5 overflow-y-auto pr-1">
        {filteredItems.map((item) => {
          const owned = (inventory[item.id] ?? 0) > 0;
          const canAfford = coins >= item.price;
          const shortfall = Math.max(0, item.price - coins);
          const rarityStyle = RARITY_STYLES[item.rarity];
          const setMeta = item.regionSet ? REGION_SETS[item.regionSet] : null;

          return (
            <div
              key={item.id}
              className={cn(
                'flex flex-col gap-2.5 rounded-input border-2 bg-surface p-3 transition-colors',
                rarityStyle.border,
              )}
            >
              <div className="flex items-start gap-3">
                <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-input bg-bg">
                  <ItemArt item={item} size="md" />
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span
                      className={cn(
                        'inline-flex items-center rounded-chip border px-2 py-0.5 text-[11px] font-extrabold',
                        rarityStyle.badge,
                      )}
                    >
                      {COPY.island.rarityLabels[item.rarity]}
                    </span>
                    {setMeta && (
                      <span className="inline-flex items-center rounded-chip bg-success-tint px-2 py-0.5 text-[11px] font-bold text-success-ink">
                        {setMeta.name}
                      </span>
                    )}
                  </div>

                  <p className="mt-1 text-[15px] font-extrabold text-ink">
                    {item.name}
                  </p>
                  <p className="text-[12px] leading-snug text-ink-soft">
                    {item.description}
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between gap-2 border-t border-line pt-2.5">
                <span className="inline-flex items-center gap-1 text-[15px] font-extrabold tabular-nums text-ink">
                  <span aria-hidden="true">🪙</span>
                  <span>{item.price}</span>
                </span>

                {owned ? (
                  <div className="flex items-center gap-2">
                    <span className="inline-flex items-center gap-1 text-[13px] font-bold text-success-ink">
                      <Check className="h-4 w-4" aria-hidden="true" />
                      <span>{COPY.island.ownedBadge}</span>
                    </span>
                    <Button
                      variant="secondary"
                      size="md"
                      className="h-9 min-h-[36px] px-3 text-[13px]"
                      onClick={() => onGoPlaceItem(item.id)}
                    >
                      {COPY.island.goPlaceBtn}
                    </Button>
                  </div>
                ) : canAfford ? (
                  <Button
                    variant="primary"
                    size="md"
                    className="h-10 min-h-[40px] px-4 text-[14px]"
                    leftIcon={<ShoppingBag className="h-4 w-4" />}
                    onClick={() => onBuy(item)}
                  >
                    {COPY.island.buyBtn}
                  </Button>
                ) : (
                  <div className="flex flex-col items-end gap-1">
                    <span className="text-[12px] font-bold text-ink-soft">
                      🪙 {COPY.island.needMoreCoins(shortfall)}
                    </span>
                    <Link
                      to="/quests"
                      className="inline-flex items-center gap-1 text-[12px] font-extrabold text-primary-ink hover:underline"
                    >
                      <Compass className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{COPY.island.goQuestsLink}</span>
                    </Link>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
