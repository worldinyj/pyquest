import { getPetById } from '@/data/pets';
import { getRegionById } from '@/data/regions';
import { getShopItemById } from '@/data/shop';
import { getLocalDateKey } from '@/lib/date';
import type { Progress } from '@/lib/schema';

/* ==========================================================================
   T-165 파이 섬 사진 저장 (PNG)
   - 외부 라이브러리/이미지 없이 Canvas 2D API로 현재 섬 씬(테마·소품·펫·레벨)을 렌더링
   - 디자인 토큰(CSS 변수)을 실시간 읽어 라이트/다크 테마를 그대로 반영한다.
   ========================================================================== */

const EXPORT_SLOT_COORDS: ReadonlyArray<{ x: number; y: number }> = [
  { x: 0.24, y: 0.52 },
  { x: 0.4, y: 0.46 },
  { x: 0.58, y: 0.46 },
  { x: 0.75, y: 0.52 },
  { x: 0.32, y: 0.66 },
  { x: 0.66, y: 0.66 },
  { x: 0.49, y: 0.58 },
  { x: 0.18, y: 0.65 },
  { x: 0.81, y: 0.65 },
  { x: 0.49, y: 0.39 },
  { x: 0.28, y: 0.41 },
  { x: 0.7, y: 0.41 },
  { x: 0.42, y: 0.74 },
  { x: 0.58, y: 0.74 },
  { x: 0.14, y: 0.55 },
  { x: 0.86, y: 0.55 },
  { x: 0.24, y: 0.74 },
  { x: 0.76, y: 0.74 },
  { x: 0.36, y: 0.35 },
  { x: 0.63, y: 0.35 },
  { x: 0.19, y: 0.46 },
  { x: 0.81, y: 0.46 },
  { x: 0.49, y: 0.81 },
  { x: 0.49, y: 0.31 },
];

const PET_EXPORT_POSITIONS: ReadonlyArray<{ x: number; y: number }> = [
  { x: 0.3, y: 0.76 },
  { x: 0.52, y: 0.78 },
  { x: 0.72, y: 0.75 },
  { x: 0.45, y: 0.52 },
];

function resolveCssColor(varExpr: string, fallback: string): string {
  if (typeof window === 'undefined') return fallback;
  const styles = window.getComputedStyle(document.documentElement);
  const match = /var\((--[^)]+)\)/.exec(varExpr);
  const varName = match ? match[1] : varExpr;
  const value = styles.getPropertyValue(varName).trim();
  return value || fallback;
}

/**
 * 현재 파이 섬 상태를 1200×750 PNG 데이터 URL로 렌더링하고 파일로 다운로드한다.
 */
export function exportIslandAsPng(params: {
  nickname: string;
  progress: Progress;
  now?: Date;
}): { ok: boolean; filename: string } {
  const now = params.now ?? new Date();
  const dateKey = getLocalDateKey(now);
  const filename = `pyquest-island-${dateKey}.png`;

  if (typeof document === 'undefined') {
    return { ok: false, filename };
  }

  const canvas = document.createElement('canvas');
  const W = 1200;
  const H = 750;
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');
  if (!ctx) return { ok: false, filename };

  const region = getRegionById(params.progress.game.island.theme);
  const sky = resolveCssColor('--island-sky', '#D8F1FF');
  const sea = resolveCssColor('--island-sea', '#7CC8F8');
  const surface = resolveCssColor('--surface', '#FFFFFF');
  const accent = resolveCssColor('--accent', '#FFB800');
  const accentTint = resolveCssColor('--accent-tint', '#FFF6D6');
  const hill = resolveCssColor(region.islandHillVar, '#9CE3B1');
  const rim = resolveCssColor(region.islandRimVar, '#22C55E');
  const meadow = resolveCssColor('--success-tint', '#E4FAEC');
  const ink = resolveCssColor('--ink', '#1E2433');
  const primaryTint = resolveCssColor('--primary-tint', '#E8ECFF');
  const primaryInk = resolveCssColor('--primary-ink', '#2C3BB8');

  // 1) Sky
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, W, H);

  // 2) Sun
  ctx.fillStyle = accent;
  ctx.globalAlpha = 0.22;
  ctx.beginPath();
  ctx.arc(1035, 126, 78, 0, Math.PI * 2);
  ctx.fill();
  ctx.globalAlpha = 0.92;
  ctx.beginPath();
  ctx.arc(1035, 126, 56, 0, Math.PI * 2);
  ctx.fill();
  ctx.globalAlpha = 1;

  // 3) Clouds
  ctx.fillStyle = surface;
  ctx.globalAlpha = 0.88;
  const drawCloud = (cx: number, cy: number) => {
    ctx.beginPath();
    ctx.ellipse(cx, cy, 66, 27, 0, 0, Math.PI * 2);
    ctx.ellipse(cx + 42, cy - 12, 45, 24, 0, 0, Math.PI * 2);
    ctx.ellipse(cx - 38, cy - 3, 39, 21, 0, 0, Math.PI * 2);
    ctx.fill();
  };
  drawCloud(220, 126);
  drawCloud(705, 102);
  ctx.globalAlpha = 1;

  // 4) Sea
  ctx.fillStyle = sea;
  ctx.fillRect(0, 315, W, H - 315);

  // 5) Beach & Grass Island
  ctx.fillStyle = accentTint;
  ctx.strokeStyle = accent;
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.ellipse(600, 472, 516, 204, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = hill;
  ctx.strokeStyle = rim;
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.ellipse(600, 447, 471, 177, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = meadow;
  ctx.globalAlpha = 0.82;
  ctx.beginPath();
  ctx.ellipse(600, 408, 357, 117, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.globalAlpha = 1;

  // 6) Region Scenery Emojis
  ctx.font = '34px sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.globalAlpha = 0.78;
  ctx.fillText(region.sceneryEmojis[0], 177, 410);
  ctx.fillText(region.sceneryEmojis[1], 993, 410);
  ctx.fillText(region.sceneryEmojis[2], 1032, 519);
  ctx.globalAlpha = 1;

  // 7) Placed Shop Items
  for (let idx = 0; idx < EXPORT_SLOT_COORDS.length; idx += 1) {
    const itemId = params.progress.game.island.slots[`slot-${idx}`];
    if (!itemId) continue;
    const item = getShopItemById(itemId);
    if (!item) continue;

    const coord = EXPORT_SLOT_COORDS[idx];
    const px = coord.x * W;
    const py = coord.y * H;

    ctx.fillStyle = surface;
    ctx.globalAlpha = 0.85;
    ctx.beginPath();
    ctx.arc(px, py, 34, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalAlpha = 1;

    ctx.font = '40px sans-serif';
    ctx.fillText(item.art.emoji, px, py + 2);
  }

  // 8) Placed Pets
  const placedPetIds = Object.entries(params.progress.game.pets)
    .filter(([, st]) => st.placed)
    .map(([id]) => id)
    .slice(0, PET_EXPORT_POSITIONS.length);

  placedPetIds.forEach((petId, idx) => {
    const pet = getPetById(petId);
    if (!pet) return;
    const pos = PET_EXPORT_POSITIONS[idx];
    const px = pos.x * W;
    const py = pos.y * H;

    ctx.fillStyle = surface;
    ctx.strokeStyle = resolveCssColor(pet.art.accentVar, '#4C5CEB');
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(px, py, 30, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.font = '34px sans-serif';
    ctx.fillText(pet.art.emoji, px, py + 2);
  });

  // 9) Header Caption Banner (Nickname, Level, Region, Date)
  ctx.fillStyle = surface;
  ctx.globalAlpha = 0.94;
  ctx.beginPath();
  ctx.roundRect(36, 30, 560, 74, 18);
  ctx.fill();
  ctx.globalAlpha = 1;

  ctx.textAlign = 'left';
  ctx.fillStyle = ink;
  ctx.font = 'bold 28px sans-serif';
  ctx.fillText(`${params.nickname}의 파이 섬`, 60, 62);

  ctx.fillStyle = primaryInk;
  ctx.font = 'bold 17px sans-serif';
  ctx.fillText(
    `Lv.${params.progress.game.wallet.level} · ${region.emoji} ${region.name} · Day ${params.progress.currentDay} · ${dateKey}`,
    60,
    90,
  );

  // Corner watermark badge
  ctx.fillStyle = primaryTint;
  ctx.beginPath();
  ctx.roundRect(W - 216, H - 58, 184, 36, 12);
  ctx.fill();
  ctx.textAlign = 'center';
  ctx.fillStyle = primaryInk;
  ctx.font = 'bold 16px sans-serif';
  ctx.fillText('파이 탐험대 (PyQuest)', W - 124, H - 39);

  // Trigger Download
  const dataUrl = canvas.toDataURL('image/png');
  const link = document.createElement('a');
  link.href = dataUrl;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  return { ok: true, filename };
}
