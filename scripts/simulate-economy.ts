import {
  getEconomyBalanceSummary,
  simulate365Days,
} from '../src/features/game/economySimulator';

const report = simulate365Days();
const summary = getEconomyBalanceSummary(report);

console.log('=== PyQuest 365-Day Economy Simulation (T-156) ===');
console.log(`Avg Daily Coins: ${report.avgDailyCoins} (Target: 55~70)`);
console.log(`Total Earned (365d): ${report.totalCoinsEarned} coins`);
console.log(`MVP Shop Catalog (24 items): ${report.shopCatalogTotal} coins`);
console.log(`Day 1 Coins Earned: ${report.day1CoinsEarned} coins`);
console.log(`First Purchase Day: Day ${report.firstPurchaseDay}`);
console.log(`First Rare (120+) Reach Day: Day ${report.firstRareReachDay}`);
console.log(`First Epic (260+) Reach Day: Day ${report.firstEpicReachDay}`);
console.log(`First Pet Egg Drop Day: Day ${report.firstEggDay}`);
console.log(`All 24 MVP Items Owned Day: Day ${report.allMvpItemsOwnedDay}`);
console.log(
  `Final State (Day 365): Lv.${report.finalLevel} (${report.finalUnlockedSlots} slots), ${report.finalGems} gems, ${report.totalEggsEarned} eggs`,
);
console.log('\nMilestones:');
for (const day of [1, 3, 7, 14, 28, 56, 180, 365]) {
  const m = report.milestones[day];
  if (!m) continue;
  console.log(
    `  Day ${String(day).padStart(3)}: +${String(m.coinsEarnedToday).padStart(3)}🪙 | Cum ${String(m.cumulativeCoinsEarned).padStart(5)}🪙 | Items ${String(m.itemsOwned).padStart(2)}/24 | Lv.${m.level} | Eggs ${m.eggs}`,
  );
}
console.log(`\nAssessment: ${summary.recommendation}`);
