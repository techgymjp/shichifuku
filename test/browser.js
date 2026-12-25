// 実ブラウザで通しプレイする:  node test/browser.js [スクリーンショットの保存先]
const { chromium, devices } = require('playwright');
const assert = require('assert'), http = require('http'), fs = require('fs'), path = require('path');
const C = require('../js/core.js'), STAGES = require('../js/stages.js'), I = require('../js/i18n.js');
const shots = process.argv[2], dir = path.join(__dirname, '..');
const TYPE = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml' };
const server = http.createServer((q, r) => {
  const f = path.join(dir, q.url.split('?')[0].replace(/\/$/, '/index.html'));
  fs.readFile(f, (e, d) => { r.writeHead(e ? 404 : 200, { 'content-type': TYPE[path.extname(f)] || 'application/octet-stream' }); r.end(d); });
});

(async () => {
  await new Promise((r) => server.listen(0, r));
  const url = `http://localhost:${server.address().port}/`;
  const browser = await chromium.launch();
  const open = async (opt, q = '') => {
    const ctx = await browser.newContext(opt), page = await ctx.newPage(), errors = [];
    page.on('pageerror', (e) => errors.push(e.message));
    page.on('response', (r) => { if (r.status() >= 400) errors.push(r.url()); });
    await page.goto(url + q);
    await page.waitForSelector('#start:not([disabled])');
    return { page, errors, shot: (n) => shots && page.screenshot({ path: path.join(shots, n + '.png') }) };
  };
  const phone = devices['iPhone 13'], pc = { viewport: { width: 1200, height: 800 }, locale: 'ja-JP' };
  const solve = async (page, i, taps) => {
    const b = C.compile(STAGES[i]);
    for (const m of C.solve(b, C.start(b), STAGES[i].par, 5e6)) {
      const card = page.locator(`#hand [data-g=${m.god}]`);
      if (await card.getAttribute('aria-pressed') !== 'true') await card.click();
      for (let k = 0; k < taps; k++) await page.locator(`.hit[data-c="${m.cell}"]`)[taps === 2 ? 'tap' : 'click']();
    }
    await page.waitForSelector('#result[open]');
  };
  const fits = (page, what) => page.evaluate(() => {
    const bad = [];
    if (document.documentElement.scrollWidth > innerWidth) bad.push('page ' + document.documentElement.scrollWidth);
    for (const e of document.querySelectorAll('.screen:not([hidden]) :is(button,h1,h2,h3,p)')) {
      const r = e.getBoundingClientRect();
      if (r.width && (e.scrollWidth > e.clientWidth + 2 || r.left < -1 || r.right > innerWidth + 1)) bad.push(`${e.id || e.className || e.tagName}:${e.textContent.slice(0, 20)}`);
    }
    if (document.documentElement.dataset.screen === 'game') {
      const s = document.querySelector('#side').getBoundingClientRect(), b = document.querySelector('#board svg').getBoundingClientRect();
      if (s.bottom > innerHeight + 1) bad.push('side bottom ' + s.bottom);
      if (b.height < 250) bad.push('board ' + b.height);
    }
    return bad;
  }).then((bad) => assert.deepEqual(bad, [], what));

  const jobs = {
    async phone() {
      const { page, errors, shot } = await open({ ...phone, locale: 'ja-JP' });
      await shot('sp-title');
      await page.click('#open-howto');
      const text = await page.textContent('#howto-body');
      assert.ok(text.includes(I.TEXT.ja.touch) && !text.includes(I.TEXT.ja.pc));
      await shot('sp-howto'); await page.click('#howto .back');
      await page.click('#start'); await shot('sp-1');
      // 1回目のタップは確認だけ
      await page.tap('.hit[tabindex]'); assert.equal(await page.textContent('#moves b'), '2');
      await page.click('#hint');
      assert.equal(await page.locator('.spot').count(), 1);
      await page.tap('#board .hit[data-c="' + C.solve(C.compile(STAGES[0]), C.start(C.compile(STAGES[0])), 1)[0].cell + '"]');
      await page.waitForSelector('#result[open]'); await shot('sp-result');
      // 途切れずに7回届けるとフィーバー（手数+1、宝物2倍）
      let combo = 1, treasure = 3; // お告げで途切れたあとの1手
      for (let i = 1; i < 4; i++) {
        await page.click('#next'); await solve(page, i, 2);
        const s = await page.evaluate(() => JSON.parse(localStorage.getItem('shichifuku.save')));
        combo += STAGES[i].par; const f = combo >= 7; if (f) combo -= 7;
        treasure += f ? 6 : 3;
        assert.equal(s.combo, combo); assert.equal(s.treasure, treasure);
      }
      await page.click('#next'); await solve(page, 4, 2);
      assert.equal((await page.evaluate(() => JSON.parse(localStorage.getItem('shichifuku.save')))).treasure, 18);
      await page.click('#to-towns'); await shot('sp-towns');
      await page.click('#open-power'); await page.click('.buy'); await shot('sp-power');
      const s = await page.evaluate(() => JSON.parse(localStorage.getItem('shichifuku.save')));
      assert.equal(s.lv.daikoku, 2); assert.equal(s.treasure, 14);
      await page.reload(); await page.waitForSelector('#start:not([disabled])'); await page.click('#start');
      await page.click('#daily'); await page.waitForSelector('#game:not([hidden])'); await page.goBack();
      await page.click('#random'); await page.waitForSelector('#game:not([hidden])');
      assert.deepEqual(errors, []);
    },
    async pc() {
      const { page, errors, shot } = await open(pc);
      await shot('pc-title');
      await page.click('#open-howto');
      assert.ok((await page.textContent('#howto-body')).includes(I.TEXT.ja.pc)); await shot('pc-howto');
      await page.click('#howto .back');
      await page.evaluate(() => localStorage.setItem('shichifuku.save', JSON.stringify({ rank: Object.fromEntries([...Array(23)].map((_, i) => [i, 1])), treasure: 9 })));
      await page.reload(); await page.waitForSelector('#start:not([disabled])'); await page.click('#start');
      await page.click('[data-i="23"]');
      await page.click('#hand [data-g=daikoku]'); await page.hover('.hit[tabindex] >> nth=3'); await shot('pc-24');
      await page.click('.hit[tabindex] >> nth=3'); assert.equal(await page.textContent('#moves b'), '7');
      await page.keyboard.press('z'); assert.equal(await page.textContent('#moves b'), '8');
      await solve(page, 23, 1); await shot('pc-result');
      assert.deepEqual(errors, []);
    },
    async share() {
      const { page } = await open({ ...phone, locale: 'en-US' });
      await page.evaluate(() => { navigator.share = async (d) => { window.shared = d; }; });
      await page.click('#start'); await solve(page, 0, 2); await page.click('#share');
      const d = await page.evaluate(() => window.shared);
      assert.ok(d.text.includes(I.TEXT.en.title) && d.url.endsWith('?lang=en'));
      // 音: 開始前に全部できていて、タップ後に鳴る状態になる
      const p2 = await open({ ...pc, permissions: ['clipboard-read', 'clipboard-write'] });
      await p2.page.click('#start'); await solve(p2.page, 0, 1); await p2.page.click('#share');
      assert.ok((await p2.page.evaluate(() => navigator.clipboard.readText())).includes(I.TEXT.ja.title));
    },
  };
  // どの画面サイズ・言語でも、タイトルの文字が太陽・船・ボタンに重ならないこと
  jobs.title = async () => {
    const { page, shot } = await open(pc);
    for (const [w, h] of [[360, 640], [390, 844], [760, 445], [760, 645], [844, 390], [1024, 768], [1200, 630], [1920, 1080], [2560, 1080]]) {
      await page.setViewportSize({ width: w, height: h });
      for (const l of ['ja', 'en', 'de', 'ru', 'ta']) {
        await page.selectOption('#lang', l);
        const r = await page.evaluate(() => {
          const q = (s) => document.querySelector(s).getBoundingClientRect(), a = q('#title h1'), sun = q('#poster circle'), boat = q('#poster .bob'), m = q('.menu');
          return { ok: a.bottom <= Math.min(sun.top, boat.top) && a.left >= 0 && a.right <= innerWidth && boat.left >= 0 && boat.right <= innerWidth && m.bottom <= innerHeight && q('.menu').top >= boat.top + boat.height * 0.7, sun: sun.height };
        });
        assert.ok(r.ok && r.sun > 40, `title ${w}x${h} ${l} ${JSON.stringify(r)}`);
        if (l === 'ja') await shot(`t-${w}x${h}`);
      }
    }
  };
  // 20言語 × 小さいスマホで、はみ出しがないこと
  const codes = Object.keys(I.LANGS);
  for (let k = 0; k < 2; k++) jobs['langs' + k] = async () => {
    const { page, errors, shot } = await open({ ...phone, viewport: { width: 360, height: 640 } });
    await page.evaluate(() => localStorage.setItem('shichifuku.save', JSON.stringify({ rank: Object.fromEntries([...Array(23)].map((_, i) => [i, 1])), treasure: 9 })));
    for (const l of codes.filter((_, i) => i % 2 === k)) {
      await page.goto(url + '?lang=' + l); await page.waitForSelector('#start:not([disabled])');
      await fits(page, l + ' title'); if (['en', 'ar', 'ta', 'ru'].includes(l)) await shot('l-' + l);
      await page.click('#open-howto'); await fits(page, l + ' howto'); await page.click('#howto .back');
      await page.click('#start'); await fits(page, l + ' towns');
      await page.click('#open-power'); await fits(page, l + ' power'); await page.click('#power .back');
      await page.click('[data-i="23"]'); await fits(page, l + ' game');
      await page.click('#hand [data-g=fukurokuju]'); await fits(page, l + ' card');
      if (['ar', 'ta', 'de'].includes(l)) await shot('g-' + l);
    }
    assert.deepEqual(errors, []);
  };
  const res = await Promise.allSettled(Object.entries(jobs).map(([k, f]) => f().then(() => console.log('OK:', k), (e) => { console.log('NG:', k, e.message.slice(0, 700)); throw e; })));
  await browser.close(); server.close();
  process.exit(res.some((r) => r.status === 'rejected') ? 1 : 0);
})();
