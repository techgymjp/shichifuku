// Google Play 用のスクリーンショット（1080×1920）とフィーチャーグラフィック（1024×500）を撮る:  node scripts/store-shots.js
const { chromium } = require('playwright');
const path = require('path');
const C = require('../js/core.js'), STAGES = require('../js/stages.js');
const root = path.join(__dirname, '..'), out = path.join(root, 'docs/store'), url = 'file://' + path.join(root, 'index.html');
(async () => {
  const browser = await chromium.launch();
  const shoot = async (lang) => {
    const page = await (await browser.newContext({ viewport: { width: 360, height: 640 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true })).newPage();
    const snap = (n) => page.screenshot({ path: path.join(out, `${lang}-${n}.png`) });
    const open = async (save) => {
      await page.goto(`${url}?lang=${lang}`);
      await page.evaluate((s) => localStorage.setItem('shichifuku.save', JSON.stringify(s)), save);
      await page.reload(); await page.waitForSelector('#start:not([disabled])');
    };
    const rank = Object.fromEntries([...Array(59)].map((_, i) => [i, i % 4 ? 2 : 1]));
    // 途中まで進めた町を見せる。最後の手は範囲を出したところで止める
    const town = async (i, moves, preview) => {
      await page.click(`[data-i="${i}"]`);
      const b = C.compile(STAGES[i]), sol = C.solve(b, C.start(b), STAGES[i].par, 5e6);
      for (const [k, m] of sol.slice(0, moves).entries()) {
        const card = page.locator(`#hand [data-g=${m.god}]`);
        if (await card.getAttribute('aria-pressed') !== 'true') await card.tap();
        const cell = page.locator(`.hit[data-c="${m.cell}"]`);
        await cell.tap(); if (!preview || k < moves - 1) await cell.tap();
      }
      await page.waitForTimeout(1000);
    };
    await open({ rank, treasure: 26, combo: 2, lv: { daikoku: 2, ebisu: 2, bishamon: 3 } });
    await snap('1-title'); await page.tap('#start');
    await town(17, 3, true); await snap('2-town'); await page.tap('#game .back');
    await town(23, 5, false); await snap('3-spread'); await page.tap('#game .back');
    await page.tap('#open-power'); await snap('5-power'); await page.tap('#power .back');
    delete rank[21]; await open({ rank: { ...rank, 21: 1 }, treasure: 26, combo: 0, lv: {} }); await page.tap('#start');
    await town(21, 7, false); await page.waitForSelector('#result[open]'); await snap('4-result');
    const f = await browser.newPage({ viewport: { width: 1024, height: 500 } });
    await f.goto(`${url}?lang=${lang}`); await f.waitForSelector('#start:not([disabled])');
    await f.addStyleTag({ content: '.menu{display:none!important}.bob{animation:none!important}h1{font-size:64px!important;max-width:none!important}' });
    await f.screenshot({ path: path.join(out, `feature-graphic-${lang}.png`) });
  };
  await Promise.all(['ja', 'en'].map(shoot));
  await browser.close();
})();
