import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

const PAGE_BUDGET = 100 * 1024;

test('loads cleanly, within budget, from our own origin only', async ({ page, baseURL }) => {
  const problems: string[] = [];
  const sizes: Promise<number>[] = [];
  page.on('console', (m) => m.type() === 'error' && problems.push(m.text()));
  page.on('pageerror', (e) => problems.push(e.message));
  page.on('response', (r) => {
    if (!r.url().startsWith(baseURL!)) problems.push(`external request: ${r.url()}`);
    if (!r.url().endsWith('.mp4')) sizes.push(r.body().then((b) => b.length));
  });

  await page.goto('/', { waitUntil: 'networkidle' });

  expect(problems).toEqual([]);
  const total = (await Promise.all(sizes)).reduce((a, b) => a + b, 0);
  expect(total).toBeLessThan(PAGE_BUDGET);
});

test('every local link and asset resolves', async ({ page, request }) => {
  await page.goto('/');
  const refs = await page
    .locator('a[href], link[href], video[src], video[poster]')
    .evaluateAll((els) =>
      els.flatMap((el) => ['href', 'src', 'poster'].map((a) => el.getAttribute(a))),
    );
  const local = [...new Set(refs)].filter((r): r is string => !!r && /^[/#]/.test(r));
  expect(local).toContain('#projects');

  for (const ref of [...local, '/og.png']) {
    if (ref.startsWith('#')) await expect(page.locator(ref), ref).toHaveCount(1);
    else expect((await request.get(ref)).status(), ref).toBe(200);
  }
});

test('does not scroll sideways', async ({ page }) => {
  await page.goto('/');
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
  );
  expect(overflow).toBe(0);
});

test('has no detectable accessibility violations', async ({ page }) => {
  await page.goto('/');
  const { violations } = await new AxeBuilder({ page }).analyze();
  expect(violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target).join(', ')}`)).toEqual([]);
});
