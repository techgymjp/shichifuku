// アイコン・起動画面・ストア用アイコンを js/art.js の絵から作る（Playwright が必要）:  node scripts/make-icons.js
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..'), res = path.join(root, 'android/app/src/main/res');
(async () => {
  const browser = await chromium.launch(), page = await browser.newPage();
  await page.addScriptTag({ path: path.join(root, 'js/art.js') });
  const daikoku = await page.evaluate(() => Art.god('daikoku').replace(Art.god('daikoku').match(/^<ellipse[^>]*>/)[0], ''));
  const back = '<path d="M0 0h108v108H0z" fill="#1b4fa3"/><circle cx="54" cy="50" r="37" fill="#e8362f"/><path d="M-6 84q12-10 24 0 12-10 24 0 12-10 24 0 12-10 24 0 12-10 24 0v30H-6z" fill="#2f7fc4" stroke="#a9d8f2" stroke-width="2.5"/>';
  // 絵は中央 66%（アダプティブアイコンで切れない範囲）に収める
  const front = `<g transform="translate(21 19) scale(.66)"><g stroke="#fff" stroke-width="7" stroke-linejoin="round">${daikoku.replace(/ stroke(-width)?="[^"]*"/g, '')}</g>${daikoku}</g><path d="M-6 96q12-10 24 0 12-10 24 0 12-10 24 0 12-10 24 0 12-10 24 0v20H-6z" fill="#1c5fa8" stroke="#7cbce6" stroke-width="2.5"/>`;
  const doc = (body, box, clip = '') => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${box}" preserveAspectRatio="xMidYMid slice" style="display:block;width:100vw;height:100vh;${clip}">${body}</svg>`;
  const full = '14 12 80 80';
  const art = {
    background: () => doc(back, '0 0 108 108'),
    foreground: () => doc(front, '0 0 108 108'),
    icon: () => doc(back + front, full, 'border-radius:18%'),
    round: () => doc(back + front, full, 'border-radius:50%'),
    square: () => doc(back + front, full),
    splash: () => `<div style="width:100vw;height:100vh;background:#1b4fa3;display:grid;place-items:center"><div style="width:38vmin;height:38vmin">${doc(back + front, full, 'border-radius:50%').replace('100vw', '100%').replace('100vh', '100%')}</div></div>`,
  };
  const draw = async (kind, w, h, file) => {
    fs.mkdirSync(path.dirname(file), { recursive: true });
    await page.setViewportSize({ width: w, height: h });
    await page.setContent(`<body style="margin:0">${art[kind]()}</body>`);
    await page.screenshot({ path: file, omitBackground: true });
  };
  for (const d of fs.readdirSync(res)) for (const f of fs.readdirSync(path.join(res, d))) {
    if (!f.endsWith('.png')) continue;
    const file = path.join(res, d, f), b = fs.readFileSync(file);
    const kind = f === 'splash.png' ? 'splash' : f.includes('background') ? 'background' : f.includes('foreground') ? 'foreground' : f.includes('round') ? 'round' : 'icon';
    await draw(kind, b.readUInt32BE(16), b.readUInt32BE(20), file);
  }
  await draw('square', 512, 512, path.join(root, 'docs/store/play/icon-512.png'));
  await draw('square', 1024, 1024, path.join(root, 'assets/icon-only.png'));
  await browser.close();
})();
