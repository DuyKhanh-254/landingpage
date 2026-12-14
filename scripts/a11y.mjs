import { launch } from './browser.mjs';
const browser = await launch();
// reduced motion: everything visible without animation
const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' });
const page = await ctx.newPage();
const errs = [];
page.on('pageerror', e => errs.push(e.message));
await page.goto('http://localhost:4173/', { waitUntil: 'networkidle' });
await page.waitForTimeout(500);
await page.screenshot({ path: 'shots/reduced-home.png' });
await page.evaluate(() => document.getElementById('about').scrollIntoView());
await page.waitForTimeout(400);
await page.screenshot({ path: 'shots/reduced-about.png' });
const hiddenText = await page.evaluate(() => [...document.querySelectorAll('h1,h2,h3,h4,p,li')].filter(e => {
  const s = getComputedStyle(e); return e.offsetParent && (s.visibility === 'hidden' || +s.opacity < 0.5) && !e.closest('[hidden],dialog');
}).map(e => e.textContent.trim().slice(0, 40)));
console.log('reduced-motion invisible text:', hiddenText.length ? hiddenText : 'none');
// keyboard: tab order from top
await page.goto('http://localhost:4173/', { waitUntil: 'networkidle' });
const order = [];
for (let i = 0; i < 16; i++) {
  await page.keyboard.press('Tab');
  order.push(await page.evaluate(() => { const a = document.activeElement; return (a.getAttribute('aria-label') || a.textContent || a.tagName).trim().replace(/\s+/g, ' ').slice(0, 30); }));
}
console.log('tab order:', order.join(' | '));
// FAQ via keyboard
await page.focus('#qa-1-q'); await page.keyboard.press('Enter'); await page.waitForTimeout(100);
console.log('faq enter opens:', await page.$eval('#qa-1-q', b => b.getAttribute('aria-expanded')));
// dialog keyboard: open with Enter, arrows switch tabs, Escape returns focus
await page.focus('.kho__grid > li[data-id="duc"] .folder'); await page.keyboard.press('Enter'); await page.waitForTimeout(200);
await page.focus('#tab-docs'); await page.keyboard.press('ArrowRight');
console.log('arrow -> reviews selected:', await page.$eval('#tab-reviews', t => t.getAttribute('aria-selected')));
await page.keyboard.press('Escape'); await page.waitForTimeout(200);
console.log('focus returned to card:', await page.evaluate(() => document.activeElement.closest('li')?.dataset.id));
console.log(errs.length ? errs : 'no errors');
await browser.close();
