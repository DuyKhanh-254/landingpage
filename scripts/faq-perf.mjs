import { launch } from './browser.mjs';
const browser = await launch();
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
await page.goto('http://localhost:4173/', { waitUntil: 'networkidle' });
await page.waitForTimeout(1500);
await page.evaluate(() => document.getElementById('faq').scrollIntoView({ behavior: 'instant' }));
await page.waitForTimeout(800);
const cdp = await page.context().newCDPSession(page);
await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 });
for (const id of ['#qa-4-q', '#qa-6-q', '#qa-4-q']) {
  await page.evaluate(() => {
    window.__f = []; let last = performance.now();
    const tick = (t) => { window.__f.push(t - last); last = t; if (window.__f.length < 60) requestAnimationFrame(tick); };
    requestAnimationFrame(tick);
  });
  await page.click(id);
  await page.waitForTimeout(1500);
  const f = await page.evaluate(() => window.__f);
  const long = f.filter((d) => d > 34).length;
  console.log(id, 'frames', f.length, 'worst', Math.round(Math.max(...f)), 'ms, frames >34ms:', long);
}
await browser.close();
