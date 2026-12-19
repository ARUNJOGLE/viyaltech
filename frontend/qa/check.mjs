// Browser checks for the Viyal frontend.
// Run with:  docker compose --profile qa run --rm qa
// Output:    qa/screenshots/*.png and qa/report.json

import { chromium } from 'playwright';
import { mkdirSync, writeFileSync } from 'node:fs';

const BASE = process.env.BASE_URL ?? 'http://localhost:5173';
const OUT = new URL('./screenshots/', import.meta.url).pathname;
mkdirSync(OUT, { recursive: true });

const routes = [
  ['home', '/'],
  ['spm', '/services/sales-performance-management'],
  ['aws', '/services/aws-cloud'],
  ['cyber', '/services/cyber-security'],
  ['app', '/services/application-development'],
  ['knockdok', '/products/knockdok'],
  ['about', '/about'],
  ['contact', '/contact'],
  ['404', '/does-not-exist'],
];
const viewports = {
  desktop: { width: 1440, height: 900 },
  mobile: { width: 390, height: 844 },
};
const themes = ['dark', 'light'];

const report = { base: BASE, pages: [], interactions: [], failures: [] };
const fail = (msg) => {
  report.failures.push(msg);
  console.log('  ✗', msg);
};
const pass = (msg) => console.log('  ✓', msg);

async function newPage(browser, vp, theme) {
  const ctx = await browser.newContext({ viewport: viewports[vp], deviceScaleFactor: 1 });
  if (theme) await ctx.addInitScript((t) => localStorage.setItem('viyal-theme', t), theme);
  const page = await ctx.newPage();
  const errors = [];
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
  page.on('pageerror', (e) => errors.push(String(e)));
  page.on('requestfailed', (r) => {
    if (!r.url().startsWith('mailto:')) errors.push(`request failed: ${r.url()}`);
  });
  return { ctx, page, errors };
}

/** Scroll down in steps so in-view animations fire, then back to top. */
async function scrollThrough(page) {
  await page.evaluate(async () => {
    const step = innerHeight * 0.6;
    for (let y = 0; y < document.body.scrollHeight; y += step) {
      scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 120));
    }
    scrollTo(0, document.body.scrollHeight);
    await new Promise((r) => setTimeout(r, 400));
    scrollTo(0, 0);
    await new Promise((r) => setTimeout(r, 300));
  });
}

const browser = await chromium.launch({ args: ['--disable-features=HttpsUpgrades,HttpsFirstBalancedModeAutoEnable'] });

console.log(`\nPage checks against ${BASE}`);
for (const [name, path] of routes) {
  for (const vp of Object.keys(viewports)) {
    for (const theme of themes) {
      const { ctx, page, errors } = await newPage(browser, vp, theme);
      const res = await page.goto(BASE + path, { waitUntil: 'networkidle' });
      await page.waitForTimeout(600);
      const appliedTheme = await page.evaluate(() => document.documentElement.dataset.theme);
      const h1 = await page.locator('h1').first().innerText().catch(() => '');
      await scrollThrough(page);
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
      const brokenImgs = await page.evaluate(() =>
        [...document.images].filter((i) => i.complete && i.naturalWidth === 0).map((i) => i.src),
      );
      const id = `${name}-${vp}-${theme}`;
      await page.screenshot({ path: `${OUT}${id}.png`, fullPage: true });
      await page.screenshot({ path: `${OUT}${id}-top.png` });

      const entry = { id, status: res?.status(), theme: appliedTheme, h1, overflow, brokenImgs, errors };
      report.pages.push(entry);
      const problems = [];
      if (appliedTheme !== theme) problems.push(`theme is ${appliedTheme}`);
      if (overflow > 1) problems.push(`horizontal overflow ${overflow}px`);
      if (brokenImgs.length) problems.push(`broken images ${brokenImgs.join(', ')}`);
      if (errors.length) problems.push(`console errors: ${errors.slice(0, 3).join(' | ')}`);
      if (!h1) problems.push('no h1');
      problems.length ? fail(`${id}: ${problems.join('; ')}`) : pass(`${id}  "${h1.replace(/\s+/g, ' ').slice(0, 60)}"`);
      await ctx.close();
    }
  }
}

console.log('\nInteraction checks');
async function interaction(name, vp, fn) {
  const { ctx, page, errors } = await newPage(browser, vp, name.startsWith('theme') ? null : 'dark');
  try {
    await fn(page);
    if (errors.length) throw new Error(`console errors: ${errors.join(' | ')}`);
    report.interactions.push({ name, ok: true });
    pass(name);
  } catch (e) {
    report.interactions.push({ name, ok: false, error: String(e) });
    fail(`${name}: ${e.message ?? e}`);
    await page.screenshot({ path: `${OUT}FAIL-${name.replace(/\W+/g, '-')}.png` }).catch(() => {});
  }
  await ctx.close();
}

await interaction('theme toggle switches and persists', 'desktop', async (page) => {
  await page.goto(BASE + '/', { waitUntil: 'networkidle' });
  const before = await page.evaluate(() => document.documentElement.dataset.theme);
  await page.locator('.theme-toggle').click();
  await page.waitForTimeout(900);
  const after = await page.evaluate(() => document.documentElement.dataset.theme);
  if (after === before) throw new Error(`theme stayed ${before}`);
  await page.reload({ waitUntil: 'networkidle' });
  const reloaded = await page.evaluate(() => document.documentElement.dataset.theme);
  if (reloaded !== after) throw new Error(`theme after reload = ${reloaded}, expected ${after}`);
});

await interaction('command palette: Ctrl+K → "aws" → Enter navigates', 'desktop', async (page) => {
  await page.goto(BASE + '/', { waitUntil: 'networkidle' });
  await page.keyboard.press('Control+k');
  await page.getByRole('dialog', { name: /quick navigation/i }).waitFor();
  await page.keyboard.type('aws');
  await page.screenshot({ path: `${OUT}interaction-palette.png` });
  await page.keyboard.press('Enter');
  await page.waitForURL('**/services/aws-cloud');
});

await interaction('services mega menu opens and links work', 'desktop', async (page) => {
  await page.goto(BASE + '/', { waitUntil: 'networkidle' });
  await page.getByRole('button', { name: /^services/i }).click();
  await page.locator('#mega-services').waitFor();
  await page.screenshot({ path: `${OUT}interaction-mega.png` });
  await page.locator('#mega-services').getByRole('link', { name: /cyber security/i }).click();
  await page.waitForURL('**/services/cyber-security');
});

await interaction('service explorer tabs switch panels (click + arrow keys)', 'desktop', async (page) => {
  await page.goto(BASE + '/#services', { waitUntil: 'networkidle' });
  await page.getByRole('tab', { name: /aws cloud/i }).click();
  await page.locator('#panel-aws').waitFor();
  await page.keyboard.press('ArrowDown');
  await page.locator('#panel-cyber').waitFor();
  await page.waitForTimeout(1200);
  await page.locator('.explorer').screenshot({ path: `${OUT}interaction-explorer-cyber.png` });
});

await interaction('mobile menu opens and navigates', 'mobile', async (page) => {
  await page.goto(BASE + '/', { waitUntil: 'networkidle' });
  await page.getByRole('button', { name: /open menu/i }).click();
  await page.waitForTimeout(500);
  await page.screenshot({ path: `${OUT}interaction-mobile-menu.png` });
  await page.locator('.mobile-menu').getByRole('link', { name: /about us/i }).click();
  await page.waitForURL('**/about');
});

await interaction('contact form validates required fields', 'desktop', async (page) => {
  await page.goto(BASE + '/contact', { waitUntil: 'networkidle' });
  await page.getByRole('button', { name: /send enquiry/i }).click();
  const n = await page.locator('.field__error').count();
  if (n !== 3) throw new Error(`expected 3 errors, got ${n}`);
  await page.getByLabel('Name').fill('Test Visitor');
  await page.getByLabel('Mobile Number').fill('+91 73059 84925');
  await page.getByLabel('Email').fill('visitor@example.com');
  await page.getByRole('button', { name: /aws cloud/i }).click();
  await page.getByRole('button', { name: /send enquiry/i }).click();
  await page.getByText(/thanks, test/i).waitFor({ timeout: 3000 });
});

await interaction('team bio expands', 'desktop', async (page) => {
  await page.goto(BASE + '/about#team', { waitUntil: 'networkidle' });
  const btn = page.getByRole('button', { name: /read bio/i }).first();
  await btn.scrollIntoViewIfNeeded();
  await page.waitForTimeout(900);
  await btn.click();
  await page.getByRole('button', { name: /hide bio/i }).waitFor();
});

await browser.close();
writeFileSync(new URL('./report.json', import.meta.url), JSON.stringify(report, null, 2));
console.log(`\n${report.failures.length ? `✗ ${report.failures.length} problem(s)` : '✓ all checks passed'} — screenshots in qa/screenshots`);
process.exit(report.failures.length ? 1 : 0);
