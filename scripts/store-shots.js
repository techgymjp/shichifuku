// Google Play 用のスクリーンショット（1080×1920）とフィーチャーグラフィック（1024×500）を言語ごとに撮る
//   node scripts/store-shots.js            全言語
//   node scripts/store-shots.js ja-JP ar   一部の言語
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const C = require('../js/core.js'), STAGES = require('../js/stages.js'), { LANGS, read } = require('./store-listings.js');
const root = path.join(__dirname, '..'), out = path.join(root, 'docs/store/play'), url = 'file://' + path.join(root, 'index.html');
const HEAD = 84; // 見出しの高さ。残りに実際のゲーム画面をそのまま置く

(async () => {
  const browser = await chromium.launch();
  const shoot = async (code) => {
    const lang = LANGS[code], { heads } = read(code), dir = path.join(out, code), rtl = ['ar', 'ur'].includes(lang);
    fs.rmSync(path.join(dir, 'screenshots'), { recursive: true, force: true });
    fs.mkdirSync(path.join(dir, 'screenshots'), { recursive: true });
    const ctx = await browser.newContext({ viewport: { width: 360, height: 640 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true });
    const page = await ctx.newPage(), frame = await ctx.newPage();
    const rank = (n) => Object.fromEntries([...Array(n)].map((_, i) => [i, i % 4 ? 2 : 1]));
    const open = async (save, h = 640 - HEAD) => {
      await page.setViewportSize({ width: 360, height: h });
      await page.goto(`${url}?lang=${lang}`);
      await page.evaluate((s) => localStorage.setItem('shichifuku.save', JSON.stringify(s)), save);
      await page.reload(); await page.waitForSelector('#start:not([disabled])');
    };
    const snap = async (name, head) => {
      await page.waitForTimeout(700);
      const file = path.join(dir, 'screenshots', name + '.jpg');
      if (!head) return page.screenshot({ path: file, type: 'jpeg', quality: 90 });
      const img = (await page.screenshot()).toString('base64');
      await frame.setContent(`<html lang="${lang}" dir="${rtl ? 'rtl' : 'ltr'}"><meta name="viewport" content="width=device-width"><body style="margin:0;background:#a81f1c"><div style="height:${HEAD}px;display:grid;place-items:center;text-align:center;padding:0 14px;box-sizing:border-box;color:#fff;font:800 22px/1.25 system-ui,sans-serif;text-wrap:balance"><span>${head}</span></div><img src="data:image/png;base64,${img}" style="display:block;width:360px;height:${640 - HEAD}px"></body></html>`);
      // 長い見出しは入るまで小さくする
      await frame.evaluate((h) => { const d = document.querySelector('div'), s = d.firstChild; for (let f = 22; (s.offsetHeight > h - 14 || s.scrollWidth > 332) && f > 13; f--) d.style.fontSize = f + 'px'; }, HEAD);
      await frame.screenshot({ path: file, type: 'jpeg', quality: 90 });
    };
    // 途中まで進めた町。最後の手は、preview なら範囲を出したところで止める
    const town = async (i, moves, preview) => {
      await page.locator(`[data-i="${i}"]`).tap();
      const b = C.compile(STAGES[i]), sol = C.solve(b, C.start(b), STAGES[i].par, 5e6);
      for (const [k, m] of sol.slice(0, moves).entries()) {
        const card = page.locator(`#hand [data-g=${m.god}]`);
        if (await card.getAttribute('aria-pressed') !== 'true') await card.tap();
        const cell = page.locator(`.hit[data-c="${m.cell}"]`);
        await cell.tap(); if (!preview || k < moves - 1) await cell.tap();
      }
    };
    const full = { rank: rank(59), treasure: 26, combo: 0, lv: { daikoku: 2, ebisu: 2, bishamon: 3 } };
    await open(full, 640); await snap('1-title');
    await open(full); await page.tap('#start');
    await town(23, 5, false); await page.waitForTimeout(1800); await snap('2-color', heads[0]); await page.tap('#game .back');
    await town(17, 3, true); await snap('3-think', heads[1]); await page.tap('#game .back');
    await page.tap('#open-power'); await snap('6-power', heads[4]); await page.tap('#power .back');
    await snap('7-towns', heads[5]);
    await open({ rank: rank(2), treasure: 5, combo: 0, lv: {} }); await page.tap('#start');
    await page.locator('[data-i="2"]').tap(); await page.locator('.point').tap(); await snap('4-guide', heads[2]);
    await open({ rank: rank(21), treasure: 26, combo: 0, lv: {} }); await page.tap('#start');
    await town(21, 7, false); await page.waitForSelector('#result[open]'); await snap('5-result', heads[3]);
    await ctx.close();
    const f = await browser.newPage({ viewport: { width: 1024, height: 500 } });
    await f.goto(`${url}?lang=${lang}`); await f.waitForSelector('#start:not([disabled])');
    await f.addStyleTag({ content: '.menu{display:none!important}*{animation:none!important}#title{padding-top:34px!important}h1{font-size:58px!important;max-width:900px!important}' });
    await f.screenshot({ path: path.join(dir, 'feature-graphic.png') });
    await f.close();
    console.log(code);
  };
  const jobs = process.argv.slice(2).length ? process.argv.slice(2) : Object.keys(LANGS);
  await Promise.all([1, 2, 3, 4].map(async () => { while (jobs.length) await shoot(jobs.shift()); }));
  await browser.close();
})().catch((e) => { console.error(e); process.exit(1); });
