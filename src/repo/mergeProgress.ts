import type { CompletedLesson, Progress, UserProfile } from '@/lib/schema';

/**
 * Checks whether a local Progress object has meaningful learner activity
 * (completed lessons, drafts, gallery works, or game currency/items).
 */
export function hasMeaningfulProgress(progress: Progress): boolean {
  return (
    Object.keys(progress.completed).length > 0 ||
    Object.keys(progress.drafts).length > 0 ||
    progress.gallery.length > 0 ||
    progress.badges.length > 0 ||
    progress.game.wallet.coins > 0 ||
    progress.game.wallet.xp > 0 ||
    Object.keys(progress.game.pets).length > 0
  );
}

/**
 * Non-destructively merges local and cloud Progress during Local → Cloud migration
 * or multi-device login so completed lessons, stars, badges, pets, and works are preserved.
 */
export function mergeProgress(local: Progress, cloud: Progress): Progress {
  const completed: Record<string, CompletedLesson> = { ...cloud.completed };
  for (const [lessonId, localItem] of Object.entries(local.completed)) {
    const existing = completed[lessonId];
    if (!existing) {
      completed[lessonId] = localItem;
    } else {
      completed[lessonId] = {
        stars: Math.max(existing.stars, localItem.stars) as 1 | 2 | 3,
        hintsUsed: Math.min(existing.hintsUsed, localItem.hintsUsed),
        completedAt:
          localItem.completedAt > existing.completedAt
            ? localItem.completedAt
            : existing.completedAt,
        durationSec:
          existing.durationSec > 0 ? existing.durationSec : localItem.durationSec,
      };
    }
  }

  const totalStars = Object.values(completed).reduce(
    (sum, item) => sum + item.stars,
    0,
  );

  const badges = Array.from(new Set([...cloud.badges, ...local.badges]));

  // Merge gallery works deduplicated by lessonId + savedAt
  const galleryMap = new Map<string, Progress['gallery'][number]>();
  for (const work of [...cloud.gallery, ...local.gallery]) {
    galleryMap.set(`${work.lessonId}:${work.savedAt}`, work);
  }
  const gallery = Array.from(galleryMap.values())
    .sort((a, b) => b.savedAt.localeCompare(a.savedAt))
    .slice(0, 100);

  // Merge drafts (cloud wins on conflict unless local has non-empty draft)
  const drafts: Record<string, string> = { ...local.drafts, ...cloud.drafts };

  // Merge inventory keeping higher count per item
  const inventory: Record<string, number> = { ...cloud.game.inventory };
  for (const [itemId, count] of Object.entries(local.game.inventory)) {
    inventory[itemId] = Math.max(inventory[itemId] ?? 0, count);
  }

  // Merge pets keeping higher hearts
  const pets = { ...cloud.game.pets };
  for (const [petId, petState] of Object.entries(local.game.pets)) {
    const existing = pets[petId];
    if (!existing) {
      pets[petId] = petState;
    } else {
      pets[petId] = {
        hearts: Math.max(existing.hearts, petState.hearts),
        placed: existing.placed || petState.placed,
        hatchedAt:
          existing.hatchedAt <= petState.hatchedAt
            ? existing.hatchedAt
            : petState.hatchedAt,
      };
    }
  }

  // Merge regions
  const regions = Array.from(
    new Set([...cloud.game.regions, ...local.game.regions]),
  );

  // Pick richer streak
  const useLocalStreak =
    local.streak.lastDate > cloud.streak.lastDate ||
    (local.streak.lastDate === cloud.streak.lastDate &&
      local.streak.count > cloud.streak.count);

  const cloudHasMoreXp = cloud.game.wallet.xp >= local.game.wallet.xp;
  const primaryIsland = cloudHasMoreXp ? cloud.game.island : local.game.island;

  return {
    currentDay: Math.max(cloud.currentDay, local.currentDay),
    completed,
    drafts,
    streak: useLocalStreak ? local.streak : cloud.streak,
    totalStars: Math.max(totalStars, cloud.totalStars, local.totalStars),
    badges,
    gallery,
    settings: {
      ...cloud.settings,
      dailyGoalMin: cloud.settings.dailyGoalMin ?? local.settings.dailyGoalMin ?? 10,
    },
    parentLink: cloud.parentLink ?? local.parentLink,
    game: {
      ...cloud.game,
      wallet: {
        coins: Math.max(cloud.game.wallet.coins, local.game.wallet.coins),
        gems: Math.max(cloud.game.wallet.gems, local.game.wallet.gems),
        xp: Math.max(cloud.game.wallet.xp, local.game.wallet.xp),
        level: Math.max(cloud.game.wallet.level, local.game.wallet.level),
        petSnacks: Math.max(
          cloud.game.wallet.petSnacks,
          local.game.wallet.petSnacks,
        ),
      },
      inventory,
      island: {
        ...primaryIsland,
        unlockedSlots: Math.max(
          cloud.game.island.unlockedSlots,
          local.game.island.unlockedSlots,
        ),
      },
      pets,
      eggs: Math.max(cloud.game.eggs, local.game.eggs),
      regions,
      calendar: calendarDateGreater(local, cloud)
        ? local.game.calendar
        : cloud.game.calendar,
    },
  };
}

function calendarDateGreater(local: Progress, cloud: Progress): boolean {
  return (
    local.game.calendar.lastClaimDate > cloud.game.calendar.lastClaimDate ||
    (local.game.calendar.lastClaimDate === cloud.game.calendar.lastClaimDate &&
      local.game.calendar.claimed > cloud.game.calendar.claimed)
  );
}

// Re-bind helper cleanly without mutating Progress prototype
export function pickProfileForSync(
  localProfile: UserProfile | null,
  cloudProfile: UserProfile | null,
): UserProfile | null {
  return cloudProfile ?? localProfile;
}
