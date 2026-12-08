import { expect, test, type Page } from '@playwright/test';

const FAMILIES = ['齿轮', '同步带', '链条', '行星减速箱'] as const;

// The worker loads the full COTS dataset and enumerates thousands of stage
// combinations, so the first computation can take several seconds.
const COMPUTE_TIMEOUT = 30_000;

async function waitForResults(page: Page) {
  await expect(page.getByTestId('gearbox-list')).toBeVisible({
    timeout: COMPUTE_TIMEOUT,
  });
}

test.describe('Ratio Finder - per-stage transmission type', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/ratio-finder');
    await page.waitForLoadState('networkidle');
  });

  test('per-stage type filters are visible by default and fully selected', async ({
    page,
  }) => {
    // The feature is discoverable without opening any menu; all three stage
    // filters are shown (Stage 3 applies only to the auto three-stage fallback).
    await expect(page.getByTestId('stage-1-families')).toBeVisible();
    await expect(page.getByTestId('stage-2-families')).toBeVisible();
    await expect(page.getByTestId('stage-3-families')).toBeVisible();

    for (const stage of ['第 1 级', '第 2 级', '第 3 级']) {
      for (const family of FAMILIES) {
        await expect(
          page.getByRole('checkbox', { name: `${stage} ${family}` }),
        ).toBeChecked();
      }
    }
  });

  test('restricting both stages to gears removes belt/chain/planetary results', async ({
    page,
  }) => {
    await waitForResults(page);
    const list = page.getByTestId('gearbox-list');

    for (const stage of ['第 1 级', '第 2 级']) {
      for (const family of ['同步带', '链条', '行星减速箱']) {
        await page
          .getByRole('checkbox', { name: `${stage} ${family}` })
          .click();
      }
    }

    // Gears-only solutions must still exist for the default 20:1 target.
    await expect(list).toContainText('齿轮', { timeout: COMPUTE_TIMEOUT });
    // ...and no belt, chain, or planetary components may appear.
    await expect(list).not.toContainText('同步带轮', {
      timeout: COMPUTE_TIMEOUT,
    });
    await expect(list).not.toContainText('链轮', {
      timeout: COMPUTE_TIMEOUT,
    });
    await expect(list).not.toContainText('行星减速箱', {
      timeout: COMPUTE_TIMEOUT,
    });
  });

  test('stages honor their own type filter positionally (gears then chain)', async ({
    page,
  }) => {
    await waitForResults(page);
    const list = page.getByTestId('gearbox-list');

    // Stage 1 -> gears only.
    for (const family of ['同步带', '链条', '行星减速箱']) {
      await page.getByRole('checkbox', { name: `第 1 级 ${family}` }).click();
    }
    // Stage 2 -> chain only.
    for (const family of ['齿轮', '同步带', '行星减速箱']) {
      await page.getByRole('checkbox', { name: `第 2 级 ${family}` }).click();
    }

    // Every resulting two-stage gearbox must run gears into chain. The stage
    // header renders as "第 1 级（齿轮）" (a full-width parenthesis, no space
    // before it).
    await expect(list.getByText(/第 1 级（齿轮）/).first()).toBeVisible({
      timeout: COMPUTE_TIMEOUT,
    });
    await expect(list.getByText(/第 2 级（链条）/).first()).toBeVisible({
      timeout: COMPUTE_TIMEOUT,
    });
    await expect(list.getByText(/第 1 级（[^）]*同步带[^）]*）/)).toHaveCount(
      0,
    );
    await expect(list.getByText(/第 2 级（[^）]*齿轮[^）]*）/)).toHaveCount(0);
  });

  test('auto-falls back to three stages for a ratio two stages cannot reach', async ({
    page,
  }) => {
    // A single toothed stage tops out near 14:1, so two stages cannot exceed
    // ~196:1. Disable planetaries (the whole family, so the exact match on
    // "行星减速箱" keeps clear of the per-stage "第 N 级 行星减速箱" filters)
    // and target 250:1 so the three-stage fallback must kick in.
    await page
      .getByRole('checkbox', { name: '行星减速箱', exact: true })
      .click();
    await page.getByTestId('reduction-magnitude').fill('250');

    await expect(page.getByTestId('three-stage-notice')).toBeVisible({
      timeout: COMPUTE_TIMEOUT,
    });
    await waitForResults(page);
    // Every shown gearbox is a three-stage gearbox.
    const list = page.getByTestId('gearbox-list');
    await expect(list.getByText(/第 3 级（/).first()).toBeVisible();
  });
});
