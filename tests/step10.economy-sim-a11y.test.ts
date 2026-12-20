import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { COPY } from '@/data/copy.ko';
import {
  getEconomyBalanceSummary,
  simulate365Days,
} from '@/features/game/economySimulator';

function hexToRgb(hex: string): [number, number, number] {
  const clean = hex.replace('#', '').trim();
  const num = parseInt(clean, 16);
  return [(num >> 16) & 255, (num >> 8) & 255, num & 255];
}

function relativeLuminance(hex: string): number {
  const [r, g, b] = hexToRgb(hex).map((v) => {
    const s = v / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrastRatio(fg: string, bg: string): number {
  const l1 = relativeLuminance(fg);
  const l2 = relativeLuminance(bg);
  const bright = Math.max(l1, l2);
  const dark = Math.min(l1, l2);
  return (bright + 0.05) / (dark + 0.05);
}

function parseCssTokenBlocks(css: string): {
  light: Record<string, string>;
  dark: Record<string, string>;
} {
  const rootMatch = /:root\s*\{([\s\S]*?)\}/.exec(css);
  const darkMatch = /\.dark\s*\{([\s\S]*?)\}/.exec(css);
  const extract = (block: string): Record<string, string> => {
    const map: Record<string, string> = {};
    for (const match of block.matchAll(/(--[a-z0-9-]+)\s*:\s*(#[0-9a-fA-F]{6})\s*;/g)) {
      map[match[1]] = match[2];
    }
    return map;
  };
  const light = extract(rootMatch?.[1] ?? '');
  const dark = { ...light, ...extract(darkMatch?.[1] ?? '') };
  return { light, dark };
}

describe('Step 10: Economy Simulation, WCAG AA Contrast & Appendix D Gate', () => {
  it('simulates 365 days and hits Day 1 purchase, Rare, Epic, and healthy pacing milestones', () => {
    const report = simulate365Days();
    const summary = getEconomyBalanceSummary(report);

    // Day 1 immediate gratification (04_TaskList Appendix D)
    expect(report.day1CoinsEarned).toBeGreaterThanOrEqual(50);
    expect(report.firstPurchaseDay).toBe(1);

    // First Rare (120🪙) reachable within Week 1
    expect(report.firstRareReachDay).not.toBeNull();
    expect(report.firstRareReachDay!).toBeLessThanOrEqual(7);

    // First Epic/Large (260🪙) reachable by ~Day 14
    expect(report.firstEpicReachDay).not.toBeNull();
    expect(report.firstEpicReachDay!).toBeLessThanOrEqual(14);

    // Pet egg earned via chest pity/drops
    expect(report.firstEggDay).not.toBeNull();
    expect(report.totalEggsEarned).toBeGreaterThanOrEqual(1);

    // All 24 MVP shop items collectible cleanly
    expect(report.totalItemsOwned).toBe(24);
    expect(report.allMvpItemsOwnedDay).not.toBeNull();

    // Daily average coin income is sane and logged via summary
    expect(report.avgDailyCoins).toBeGreaterThanOrEqual(45);
    expect(report.avgDailyCoins).toBeLessThanOrEqual(120);
    expect(summary.recommendation.length).toBeGreaterThan(10);
  });

  it('meets WCAG AA >= 4.5:1 text contrast across all Light and Dark design tokens', () => {
    const css = fs.readFileSync(
      path.resolve(process.cwd(), 'src/styles/tokens.css'),
      'utf-8',
    );
    const { light, dark } = parseCssTokenBlocks(css);

    const pairs: Array<[string, string]> = [
      ['--ink', '--bg'],
      ['--ink', '--surface'],
      ['--ink-soft', '--bg'],
      ['--ink-soft', '--surface'],
      ['--on-primary', '--primary'],
      ['--on-success', '--success'],
      ['--on-danger', '--danger'],
      ['--on-accent', '--accent'],
      ['--primary-ink', '--primary-tint'],
      ['--success-ink', '--success-tint'],
      ['--accent-ink', '--accent-tint'],
      ['--danger-ink', '--danger-tint'],
      ['--pane-explain-ink', '--pane-explain-tint'],
      ['--pane-example-ink', '--pane-example-tint'],
      ['--pane-practice-ink', '--pane-practice-tint'],
      ['--pane-result-ink', '--pane-result-tint'],
    ];

    for (const [modeName, palette] of [
      ['light', light],
      ['dark', dark],
    ] as const) {
      for (const [fgKey, bgKey] of pairs) {
        const fg = palette[fgKey];
        const bg = palette[bgKey];
        expect(fg, `${modeName} missing ${fgKey}`).toBeDefined();
        expect(bg, `${modeName} missing ${bgKey}`).toBeDefined();
        const ratio = contrastRatio(fg, bg);
        expect(
          ratio,
          `${modeName} ${fgKey}(${fg}) on ${bgKey}(${bg}) contrast ${ratio.toFixed(2)} < 4.5`,
        ).toBeGreaterThanOrEqual(4.5);
      }
    }
  });

  it('satisfies Appendix D release checks: no temp dev pages, rarity text+color, privacy & healthy copy', () => {
    // 1) Temporary dev pages removed
    expect(
      fs.existsSync(path.resolve(process.cwd(), 'src/pages/DesignSystemPage.tsx')),
    ).toBe(false);
    expect(
      fs.existsSync(path.resolve(process.cwd(), 'src/pages/RunnerTestPage.tsx')),
    ).toBe(false);

    const routerSrc = fs.readFileSync(
      path.resolve(process.cwd(), 'src/app/Router.tsx'),
      'utf-8',
    );
    expect(routerSrc).not.toContain('/design');
    expect(routerSrc).not.toContain('/runner-test');

    // 2) Rarity always pairs letter code + Korean text (colorblind safe)
    expect(COPY.island.rarityLabels.C).toMatch(/C\s+.+/);
    expect(COPY.island.rarityLabels.R).toMatch(/R\s+.+/);
    expect(COPY.island.rarityLabels.E).toMatch(/E\s+.+/);
    expect(COPY.island.rarityLabels.L).toMatch(/L\s+.+/);

    // 3) Privacy notice present in both onboarding and settings
    expect(COPY.onboarding.privacyNote).toContain('닉네임');
    expect(COPY.settings.privacyBody).toContain('닉네임');
    expect(COPY.settings.privacyBody).toContain('수집하지 않아요');

    // 4) No guilt, ad, or real-money monetization strings
    const allCopyText = JSON.stringify(COPY);
    for (const forbidden of ['유료', '현금', '광고 보기', '결제하기', '실패자', '아파요']) {
      expect(allCopyText).not.toContain(forbidden);
    }
  });
});
