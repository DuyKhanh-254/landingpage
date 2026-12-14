import { launch } from './browser.mjs';
const url = process.argv[2] || 'http://localhost:4173/';
const out = 'shots';
const only = process.argv[3];
const browser = await launch();
const sizes = [['desktop', 1440, 900], ['tablet', 768, 1024], ['mobile', 360, 760]].filter(s => !only || s[0] === only);
const errors = [];
const sections = ['about', 'loi-ich', 'dong-gop', 'luu-y', 'kho-tai-lieu', 'faq', 'y-kien', 'lien-he'];

for (const [name, w, h] of sizes) {
  const page = await browser.newPage({ viewport: { width: w, height: h }, hasTouch: name !== 'desktop' });
  page.on('console', m => m.type() === 'error' && errors.push(`${name}: ${m.text()}`));
  page.on('pageerror', e => errors.push(`${name}: ${e.message}`));
  await page.goto(url, { waitUntil: 'networkidle' });
  await page.waitForTimeout(1600);
  // scroll through slowly so scroll scenes fire
  const H = await page.evaluate(() => document.documentElement.scrollHeight);
  for (let y = 0; y < H; y += h / 2) { await page.evaluate(v => scrollTo({ top: v, behavior: 'instant' }), y); await page.waitForTimeout(120); }
  for (const id of sections) {
    await page.evaluate(id => { const el = document.getElementById(id); scrollTo({ top: el.getBoundingClientRect().top + scrollY - 72, behavior: 'instant' }); }, id);
    await page.waitForTimeout(900);
    await page.screenshot({ path: `${out}/${name}-${id}.png` });
  }
  await page.evaluate(() => scrollTo(0, document.documentElement.scrollHeight));
  await page.waitForTimeout(1200);
  await page.screenshot({ path: `${out}/${name}-end.png` });

  // overflow check
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  if (overflow > 0) errors.push(`${name}: horizontal overflow ${overflow}px`);

  // library interactions
  await page.evaluate(() => document.getElementById('kho-tai-lieu').scrollIntoView());
  await page.fill('[data-kho-search]', 'dong nam');
  await page.waitForTimeout(900);
  const visible = await page.$$eval('.kho__grid > li:not([hidden])', els => els.map(e => e.textContent.trim().split('\n')[0]));
  console.log(name, 'search "dong nam" ->', JSON.stringify(visible.map(v => v.replace(/\s+/g, ' '))));
  await page.fill('[data-kho-search]', '');
  await page.click('.chip[data-group="nn"]');
  await page.waitForTimeout(900);
  console.log(name, 'filter nn ->', await page.$$eval('.kho__grid > li:not([hidden])', e => e.length));
  await page.click('.chip[data-group="all"]');
  await page.waitForTimeout(800);
  await page.click('.kho__grid > li[data-id="anh"] .folder');
  await page.waitForTimeout(700);
  await page.screenshot({ path: `${out}/${name}-dialog-docs.png` });
  await page.keyboard.press('ArrowRight'); // focus is in dialog; move to tab first
  await page.click('#tab-reviews');
  await page.waitForTimeout(600);
  await page.screenshot({ path: `${out}/${name}-dialog-reviews.png` });
  await page.keyboard.press('Escape');
  await page.waitForTimeout(500);
  console.log(name, 'dialog closed:', !(await page.$eval('[data-faculty]', d => d.open)));

  // FAQ
  await page.evaluate(() => document.getElementById('faq').scrollIntoView());
  await page.click('#qa-2-q');
  await page.waitForTimeout(700);
  await page.screenshot({ path: `${out}/${name}-faq-open.png` });

  // form button toast
  await page.evaluate(() => document.getElementById('dong-gop').scrollIntoView());
  await page.click('[data-form="documents"]');
  await page.waitForTimeout(400);
  console.log(name, 'toast:', await page.$eval('[data-toast]', t => t.textContent));
  await page.close();
}
console.log(errors.length ? 'ERRORS:\n' + errors.join('\n') : 'no console errors');
await browser.close();
