/* Isolated browser QA. Only a temporary loopback server is opened. No leads sent. */
const fs = require('node:fs');
const path = require('node:path');
const http = require('node:http');
const assert = require('node:assert/strict');
const { chromium } = require('playwright');
const root = path.resolve(__dirname, '..');
const mime = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.png': 'image/png', '.jpg': 'image/jpeg', '.webm': 'video/webm', '.mp4': 'video/mp4' };
let browser;
let postAttempts = 0;
const server = http.createServer((req, res) => {
  if (req.method !== 'GET') { postAttempts++; res.writeHead(405); return res.end(); }
  let name = decodeURIComponent(new URL(req.url, 'http://local').pathname);
  if (name.endsWith('/')) name += 'index.html';
  const file = path.join(root, name);
  if (!file.startsWith(root + path.sep) || path.basename(file).startsWith('.')) { res.writeHead(403); return res.end(); }
  try { res.writeHead(200, { 'Content-Type': mime[path.extname(file)] || 'text/plain' }); res.end(fs.readFileSync(file)); }
  catch { res.writeHead(404); res.end('Not found'); }
});

(async () => {
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  const base = 'http://127.0.0.1:' + server.address().port;
  browser = await chromium.launch({
    headless: true,
    ...(process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH ? { executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH } : {}),
    args: process.env.ELITE_SINGLE_PROCESS === '1' ? ['--no-sandbox', '--no-zygote', '--single-process', '--disable-dev-shm-usage', '--disable-gpu'] : []
  });
  const errors = [];
  const context = await browser.newContext({ viewport: { width: 1440, height: 1000 } });
  await context.route('**/*', route => route.request().url().startsWith(base) ? route.continue() : route.abort());
  const page = await context.newPage();
  page.on('pageerror', error => errors.push(error.message));
  await page.goto(base);
  const tintLink = '#services a[href="/services/window-tint.html"]';
  await page.locator('.shop-promo button').click();
  assert.equal(await page.locator('[data-quote-modal]').getAttribute('aria-hidden'), 'false');
  await page.keyboard.press('Escape');
  assert.equal(await page.locator('[data-tint-studio], a[href="#tint-studio"]').count(), 0);
  for (const viewport of [{ width: 320, height: 640 }, { width: 390, height: 844 }, { width: 768, height: 1024 }, { width: 812, height: 375 }, { width: 1440, height: 1000 }, { width: 2560, height: 1440 }]) {
    await page.setViewportSize(viewport);
    const dimensions = await page.evaluate(() => ({ viewport: innerWidth, page: document.documentElement.scrollWidth }));
    assert.ok(dimensions.page <= dimensions.viewport, JSON.stringify(dimensions));
    if (viewport.height <= 620 || viewport.width <= 760) {
      assert.equal(await page.locator('.cover video source[src]').count(), 0);
    }
  }
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  assert.ok(await page.locator('#hero-title').isVisible());
  await page.emulateMedia({ forcedColors: 'active' });
  assert.equal(await page.locator(tintLink).isVisible(), true);
  await page.emulateMedia({ forcedColors: 'none', reducedMotion: 'no-preference' });
  await page.locator('header [data-open-quote]').click();
  assert.equal(await page.locator('[data-quote-modal]').getAttribute('aria-hidden'), 'false');
  await page.keyboard.press('Escape');
  assert.equal(await page.locator('[data-quote-modal]').getAttribute('aria-hidden'), 'true');
  await page.setViewportSize({ width: 390, height: 844 });
  await page.locator('[data-nav-toggle]').click();
  assert.equal(await page.locator('[data-nav-toggle]').getAttribute('aria-expanded'), 'true');
  await page.keyboard.press('Escape');
  assert.equal(await page.locator('[data-nav-toggle]').getAttribute('aria-expanded'), 'false');
  await page.locator(tintLink).click();
  assert.ok((await page.url()).endsWith('/services/window-tint.html'));
  assert.equal(await page.locator('[data-tint-studio]').count(), 0);
  await page.goto(base);
  await page.goBack();
  assert.ok((await page.url()).endsWith('/services/window-tint.html'));
  const noJs = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 390, height: 844 } });
  await noJs.route('**/*', route => route.request().url().startsWith(base) ? route.continue() : route.abort());
  const fallback = await noJs.newPage();
  await fallback.goto(base);
  assert.equal(await fallback.locator(tintLink).getAttribute('href'), '/services/window-tint.html');
  assert.equal(postAttempts, 0);
  assert.deepEqual(errors, []);
  console.log('PASS: responsive sizes, reduced motion, service navigation, quote modal, Back, and no-JS link.');
})().catch(error => { console.error(error); process.exitCode = 1; }).finally(async () => { if (browser) await browser.close(); server.close(); });
