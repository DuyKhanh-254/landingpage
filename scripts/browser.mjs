import { chromium } from 'playwright';
import fs from 'fs';
/** Launch Chromium; fall back to any locally installed Playwright Chromium build. */
export async function launch() {
  try { return await chromium.launch(); }
  catch {
    const base = process.env.LOCALAPPDATA + '/ms-playwright';
    const dir = fs.readdirSync(base).filter((d) => /^chromium-\d+$/.test(d)).sort().pop();
    return chromium.launch({ executablePath: `${base}/${dir}/chrome-win64/chrome.exe` });
  }
}
