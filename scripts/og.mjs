// Regenerates public/og.png from the hero copy. Run `npm run og` after changing it.
import { readFile } from 'node:fs/promises';
import { chromium } from '@playwright/test';
import { site } from '../src/data/site.ts';

const font = await readFile(
  'node_modules/@fontsource-variable/atkinson-hyperlegible-next/files/atkinson-hyperlegible-next-latin-wght-normal.woff2',
  'base64',
);
const tokens = await readFile('src/styles/tokens.css', 'utf8');

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
await page.setContent(`<style>
  ${tokens}
  @font-face { font-family: 'Atkinson Next'; src: url(data:font/woff2;base64,${font}); font-weight: 200 800 }
  body { margin: 0; height: 630px; box-sizing: border-box; padding: 64px 72px; background: var(--paper);
    border-bottom: 72px solid var(--accent); color: var(--ink);
    font: 500 74px/1.08 var(--sans); letter-spacing: -0.03em }
  b { display: block; color: var(--accent); font-weight: 700 }
</style><b>${site.name}</b>${site.statement}`);
await page.evaluate(() => document.fonts.ready);
await page.screenshot({ path: 'public/og.png' });
await browser.close();
