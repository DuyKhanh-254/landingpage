import { chromium } from 'playwright';
const url = process.argv[2] || 'http://localhost:4173/';
const out = process.argv[3] || 'shots';
let browser;
try { browser = await chromium.launch(); }
catch (e) {
  const fs = await import('fs');
  const base = process.env.LOCALAPPDATA + '/ms-playwright';
  const dir = fs.readdirSync(base).filter(d => d.startsWith('chromium-')).sort().pop();
  browser = await chromium.launch({ executablePath: `${base}/${dir}/chrome-win64/chrome.exe` });
}
const sizes = [['desktop', 1440, 900], ['tablet', 768, 1024], ['mobile', 360, 760]];
const errors = [];
for (const [name, w, h] of sizes) {
  const page = await browser.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 1, hasTouch: name !== 'desktop' });
  page.on('console', m => m.type() === 'error' && errors.push(`${name}: ${m.text()}`));
  page.on('pageerror', e => errors.push(`${name}: ${e.message}`));
  await page.goto(url, { waitUntil: 'networkidle' });
  await page.waitForTimeout(1800);
  if (name === 'desktop') { await page.mouse.move(1000, 420); await page.waitForTimeout(400); }
  await page.screenshot({ path: `${out}/home-${name}.png` });
  await page.mouse.wheel(0, 900); await page.waitForTimeout(900);
  await page.screenshot({ path: `${out}/scrolled-${name}.png` });
  if (name === 'mobile') {
    await page.evaluate(() => scrollTo(0, 0)); await page.waitForTimeout(400);
    await page.click('[data-menu-toggle]'); await page.waitForTimeout(1000);
    await page.screenshot({ path: `${out}/menu-${name}.png` });
  }
  await page.close();
}
console.log(errors.length ? errors.join('\n') : 'no console errors');
await browser.close();
