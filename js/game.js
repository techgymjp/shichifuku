{
  const { GODS, GOD_IDS, PEOPLE } = Core;
  const $ = (id) => document.getElementById(id);
  const root = document.documentElement;
  const PC = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const COST = [4, 8]; // Lv1→2, Lv2→3
  const FEVER = 7;
  const SITE = 'https://techgym.jp/column/claude-code-game-shichifuku/'; // シェアに付ける URL
  const APP = Ads.native;
  const plugin = (n) => APP ? window.Capacitor.Plugins[n] : null;

  // ---- 保存（使えない環境でも遊べるようにする）
  const KEY = 'shichifuku.save';
  const save = { rank: {}, treasure: 0, lv: {}, combo: 0, lang: '' };
  try { Object.assign(save, JSON.parse(localStorage.getItem(KEY)) || {}); } catch {}
  const store = () => { try { localStorage.setItem(KEY, JSON.stringify(save)); } catch {} };

  // ---- 言語
  const asked = new URLSearchParams(location.search).get('lang');
  let lang = I18N.LANGS[asked] ? asked : I18N.LANGS[save.lang] ? save.lang : I18N.detect(navigator.languages || [navigator.language || 'en']);
  const t = (k, n) => I18N.TEXT[lang][k].replace('{n}', n);
  const nth = (k, i) => t(k).split('|')[i];
  const godName = (g) => nth('gods', GOD_IDS.indexOf(g));
  const fortune = (g) => nth('fortunes', GOD_IDS.indexOf(g));
  const person = (p) => nth('people', Object.keys(PEOPLE).indexOf(p));
  const shapeText = (g) => t(GODS[g].shape) + (level(g) >= 2 ? ' + ' + t(g === 'bishamon' ? 'around' : 'cross') : '');
  const level = (g) => save.lv[g] || 1;

  const svg = (body, box = '0 0 40 40') => `<svg viewBox="${box}" aria-hidden="true">${body}</svg>`;
  const mark = (f) => svg(Art.badge(f, 20, 20));
  const BACK = svg('<path d="M15 4 7 12l8 8" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>', '0 0 24 24');
  const speaker = (on) => svg(`<path d="M3 9h4l6-5v16l-6-5H3z" fill="currentColor"/><path d="${on ? 'M16 8q4 4 0 8M18.500 5q7 7 0 14' : 'M16 9l6 6M22 9l-6 6'}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>`, '0 0 24 24');
  const rangeSvg = (g) => Art.rangeMap(Core.rangeOf(g, level(g)), Art.COLORS[GODS[g].fortune]);

  let ready = false;
  function applyLang() {
    root.lang = lang;
    root.dir = I18N.RTL.includes(lang) ? 'rtl' : 'ltr';
    document.title = t('title');
    document.querySelectorAll('[data-t]').forEach((e) => { e.textContent = t(e.dataset.t); });
    document.querySelectorAll('[data-l]').forEach((e) => e.setAttribute('aria-label', t(e.dataset.l)));
    $('start').textContent = t(ready ? 'start' : 'loading');
    $('privacy').href = lang === 'ja' ? 'https://techgym.jp/privacy-policy/' : 'https://techgym.jp/privacy-policy-en/';
  }

  // ---- 画面の切り替え（ブラウザの「戻る」でも戻れる）
  const PARENT = { howto: 'title', towns: 'title', power: 'towns', game: 'towns' };
  let screen = 'title';
  function show(name, push = true) {
    for (const d of ['result', 'pause']) if ($(d).open) $(d).close();
    screen = name;
    document.querySelectorAll('.screen').forEach((e) => { e.hidden = e.id !== name; });
    root.dataset.screen = name;
    if (name === 'howto') drawHowto();
    if (name === 'towns') drawTowns();
    if (name === 'power') drawPower();
    banners();
    if (push) try { history.pushState({ screen: name }, ''); } catch {}
    scrollTo(0, 0);
  }
  // バナー広告は、タイトル・遊び方・ポーズ・結果だけ（プレイ中は出さない）
  const banners = () => Ads.setBanner(screen === 'title' || screen === 'howto' || $('pause').open || $('result').open);
  // 全画面広告をはさんでから次へ進む。Web 版や、広告が読み込めていないときはすぐ進む
  let waiting = false;
  function viaAd(f) {
    if (!APP) return f();
    if (waiting) return;
    waiting = true;
    Ads.showInterstitial().then(() => { waiting = false; f(); });
  }
  addEventListener('popstate', (e) => {
    const to = e.state?.screen || 'title';
    show(to === 'game' && !run ? 'towns' : to, false);
  });

  // ---- 遊び方
  function drawHowto() {
    const cell = (x, y, c) => `<rect x="${x * 30 + 1}" y="${y * 30 + 1}" width="28" height="28" rx="5" fill="${c}"/>`;
    const grid = (f) => [0, 1, 2].flatMap((y) => [0, 1, 2].map((x) => cell(x, y, f(x, y)))).join('');
    const small = (g, x, y) => `<g transform="translate(${x * 30} ${y * 30}) scale(.3)">${g}</g>`;
    const home = (who, x, y, ok) => small(`<g class="house${ok ? ' ok' : ''}">${Art.house(who)}</g>`, x, y);
    const gold = '#ffe7a3', road = '#e8effb';
    const rows = [
      [svg(home('poor', 0, 0) + home('sick', 1.900, 0) + home('family', 0, 1.800, 1) + home('elder', 1.900, 1.800, 1), '0 0 90 90'), 'goal'],
      [svg(grid((x, y) => x === 1 && y === 1 ? road : gold) + small(Art.god('daikoku'), 1, 1) + home('poor', 0, 0, 1) + home('merchant', 2, 1, 1), '0 0 90 90'), 'call'],
      [svg(grid((x, y) => y === 1 ? gold : road) + small(Art.god('ebisu'), 0, 1) + '<path d="M36 45h38m-10-10 10 10-10 10" fill="none" stroke="#d9322b" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>', '0 0 90 90'), 'walk'],
      [svg(grid(() => road) + '<path class="link lit" d="M15 45h60" style="stroke-width:5"/>' + home('merchant', 1, 1, 1) + home('fisher', 0, 1, 1) + home('artisan', 2, 1, 1), '0 0 90 90'), 'chain'],
      [svg(grid((x, y) => x === 1 && y === 1 ? road : '#c9c5d6') + small(Art.pauper, 1, 1), '0 0 90 90'), 'ghost'],
      [svg([...Array(7)].map((_, i) => `<rect x="${i * 13}" y="${60 - i * 8}" width="10" height="${20 + i * 8}" rx="4" fill="${i === 6 ? '#d9322b' : '#eda400'}"/>`).join(''), '0 0 90 90'), 'combo'],
      [Art.icon('fukurokuju'), 'rank'],
      [Art.treasure, 'power'],
      [svg(grid((x, y) => x === 1 && y === 1 ? gold : road) + '<path d="M42 40l26 24-12 1 6 13-7 3-6-13-7 8z" fill="#fff" stroke="#221a3a" stroke-width="4" stroke-linejoin="round"/>', '0 0 90 90'), PC ? 'pc' : 'touch'],
    ];
    $('howto-body').innerHTML = `<ol>${rows.map(([pic, k]) => `<li>${pic}<p>${t(k)}</p></li>`).join('')}</ol><ol class="gods">${GOD_IDS.map((g) => `<li>${Art.icon(g)}<div><h3>${godName(g)}</h3>
      <p>${fortune(g)}</p><p>${shapeText(g)}</p>${peopleOf(g)}</div></li>`).join('')}</ol>`;
  }
  const gives = (g) => [...new Set(Object.keys(PEOPLE).filter((p) => PEOPLE[p].gods.includes(g)).map((p) => Art.WISH[p]))].map(mark).join('');
  const peopleOf = (g) => `<p class="people">${Object.keys(PEOPLE).filter((p) => PEOPLE[p].gods.includes(g)).map((p) => `<span>${mark(Art.WISH[p])}${person(p)}</span>`).join('')}</p>`;

  // ---- 町えらび・強化
  const purse = () => document.querySelectorAll('.purse').forEach((e) => { e.innerHTML = Art.treasure + save.treasure; e.setAttribute('aria-label', `${t('treasure')} ${save.treasure}`); });
  const openUpTo = () => { let i = 0; while (save.rank[i]) i++; return Math.min(i, STAGES.length - 1); };
  const rankText = (r) => t(r === 2 ? 'best' : 'good').replace(/[!¡\uff01]/g, '');
  function drawTowns() {
    purse();
    const top = openUpTo();
    $('town-list').innerHTML = STAGES.map((_, i) => {
      const r = save.rank[i];
      return `<button data-i="${i}" class="r${r || 0}" ${i > top ? 'disabled' : ''} aria-label="${t('town', i + 1)}${r ? ' ' + rankText(r) : ''}">${i + 1}<small>${r ? (r === 2 ? '◎' : '○') : ''}</small></button>`;
    }).join('');
  }
  function drawPower() {
    purse();
    $('power-list').innerHTML = GOD_IDS.map((g) => {
      const lv = level(g), cost = COST[lv - 1];
      const now = shapeText(g) + (lv >= 3 ? ` / ${t('step2')}` : '');
      const next = lv === 1 ? '+ ' + t(g === 'bishamon' ? 'around' : 'cross') : lv === 2 ? '+ ' + t('step2') : '';
      return `<article>${Art.icon(g)}<div><h3>${godName(g)} <span class="lv">Lv${lv}</span></h3><p>${now}</p>${next ? `<p class="lv">${next}</p>` : ''}</div>${cost ? `<button class="buy" data-g="${g}" ${save.treasure < cost ? 'disabled' : ''} aria-label="${t('upgrade')} ${godName(g)} ${cost}"><span class="cost">${Art.treasure}${cost}</span></button>` : ''}</article>`;
    }).join('');
  }

  // ---- 1つの町を遊ぶ
  // run = { id, stage, b, log: [{ s, extra, fever }], sel, pv }
  let run = null;
  const now = () => run.log[run.log.length - 1];
  const left = () => run.stage.par + 1 + now().extra + run.bonus - now().s.used;
  const townName = () => typeof run.id === 'number' ? t('town', run.id + 1) : t(run.id[0] === 'd' ? 'daily' : 'random');

  function play(id, stage, push = true) {
    const b = Core.compile(stage, save.lv);
    run = { id, stage, b, log: [{ s: Core.start(b), extra: 0, fever: false }], bonus: 0, offer: '', sel: stage.gods.length === 1 && id !== 0 ? stage.gods[0] : null, pv: null, note: '', done: false };
    // 初めての町と、新しい仕掛け（歩く・連鎖・貧乏神）が出る町では、クリアするまで押す場所を案内する
    run.guided = typeof id === 'number' && !save.rank[id] && (id < 4 || !!stage.tip);
    const seen = typeof id === 'number' ? new Set(STAGES.slice(0, id).flatMap((s) => s.gods)) : null;
    // 初めて出会う神様がいる町では、その神様の説明から始める
    if (seen && !run.guided) run.sel = stage.gods.find((g) => !seen.has(g)) || run.sel;
    drawBoard();
    show('game', push);
    refresh();
  }
  function today() {
    const d = new Date();
    return d.getFullYear() * 10000 + (d.getMonth() + 1) * 100 + d.getDate();
  }
  function made(seed, wide) {
    for (let k = 0; ; k++) {
      const r = Core.rng(seed + k * 7919);
      const gods = GOD_IDS.filter((g) => g === 'daikoku' || g === 'bishamon' || r() < 0.6).slice(0, 7);
      const st = Core.generate(r, { w: 5, h: wide ? 6 : 5, gods, par: 4, houses: 10, trees: 2, ponds: 1, ghosts: r() < 0.6 ? 1 : 0, min: 7, kinds: 3, budget: 5000 });
      if (st) return { ...st, base: 10 + Math.floor(r() * 4) * 10 };
    }
  }

  let hits = [], houseEls = [], linkEls = [], godEls = {}, ghostEls = [], under, over;
  function drawBoard() {
    const { b } = run, at = (c) => [c % b.w * 100, Math.floor(c / b.w) * 100];
    const g = (c, body, cls = '') => { const [x, y] = at(c); return `<g class="${cls}" transform="translate(${x} ${y})">${body}</g>`; };
    const ground = b.tiles.map((k, c) => k === 'W' ? g(c, Art.pond) : k === 'T' ? '' : g(c, '<rect class="road" x="3" y="3" width="94" height="94" rx="14"/>')).join('');
    const links = b.houses.flatMap((h, i) => b.houses.map((o, j) => b.link[i] >> j & 1 ? [i, j] : null).filter(Boolean));
    const mid = (i) => at(b.houses[i].cell).map((v) => v + 50);
    $('board').innerHTML = `<svg viewBox="-6 -6 ${b.w * 100 + 12} ${b.h * 100 + 12}" role="group" aria-label="${townName()}"><rect class="ground" x="-6" y="-6" width="${b.w * 100 + 12}" height="${b.h * 100 + 12}" rx="24"/>${ground}<g id="under"></g>
      ${links.map(([i, j]) => `<path class="link" data-i="${i}" data-j="${j}" d="M${mid(i)}L${mid(j)}"/>`).join('')}
      ${b.tiles.map((k, c) => k === 'T' ? g(c, Art.tree) : '').join('')}
      ${b.houses.map((h) => g(h.cell, Art.house(h.who) + `<g class="wish">${Art.badge(Art.WISH[h.who], 80, 20)}</g>`, 'house')).join('')}
      ${b.ghosts.map((c) => g(c, Art.pauper, 'ghost')).join('')}
      ${b.gods.map((k) => `<g class="god" data-god="${k}" visibility="hidden">${Art.god(k)}</g>`).join('')}
      <g id="over"></g>${b.tiles.map((_, c) => { const [x, y] = at(c); return `<rect class="hit" data-c="${c}" x="${x}" y="${y}" width="100" height="100" rx="14"/>`; }).join('')}</svg>`;
    const all = (q) => [...$('board').querySelectorAll(q)];
    hits = all('.hit'); houseEls = all('.house'); linkEls = all('.link'); ghostEls = all('.ghost');
    godEls = Object.fromEntries(all('.god').map((e) => [e.dataset.god, e]));
    under = $('under'); over = $('over');
  }

  function refresh() {
    const { b, sel, stage } = run, { s, fever } = now();
    const cursed = Core.hauntedMask(b, s.ghosts), joy = Core.happiness(stage, b, s);
    houseEls.forEach((e, i) => {
      e.classList.toggle('ok', !(s.rem >> i & 1));
      e.classList.toggle('cursed', !!(s.rem & cursed & 1 << i));
    });
    linkEls.forEach((e) => e.classList.toggle('lit', !(s.rem >> e.dataset.i & 1) && !(s.rem >> e.dataset.j & 1)));
    ghostEls.forEach((e, i) => e.classList.toggle('gone', !(s.ghosts >> i & 1)));
    for (const g of b.gods) {
      const c = s.pos[g], e = godEls[g];
      e.setAttribute('visibility', c === undefined ? 'hidden' : 'visible');
      if (c !== undefined) e.style.transform = `translate(${c % b.w * 100}px,${Math.floor(c / b.w) * 100}px)`;
    }
    $('board').firstElementChild.setAttribute('class', joy >= 100 ? 'j3' : joy >= 65 ? 'j2' : joy >= 40 ? 'j1' : '');
    $('town-name').textContent = townName();
    $('sound').innerHTML = speaker(Sound.isOn());
    $('moves').lastElementChild.textContent = left();
    $('moves').classList.toggle('low', left() <= 1);
    $('joy').querySelector('b').textContent = joy + '%';
    $('joy').querySelector('i').style.transform = `scaleX(${joy / 100})`;
    $('combo').innerHTML = [...Array(FEVER)].map((_, i) => `<i class="${i < save.combo ? 'on' : ''}"></i>`).join('');
    $('combo').classList.toggle('fever', fever);
    $('combo').setAttribute('aria-label', t('ncombo', save.combo));
    $('hand').innerHTML = b.gods.map((g) => `<button data-g="${g}" aria-pressed="${g === sel}" class="${s.pos[g] === undefined ? '' : 'out'}" aria-label="${godName(g)}: ${fortune(g)}">${Art.icon(g)}<span class="give">${gives(g)}</span></button>`).join('');
    $('undo').disabled = run.log.length < 2 || run.done;
    $('undo').classList.toggle('call', !run.done && left() <= 0);
    $('hint').disabled = run.done || left() <= 0;
    const legal = sel && left() > 0 && !run.done ? Core.legalCells(b, s, sel) : [];
    run.legal = legal;
    hits.forEach((e, c) => {
      const h = b.houses.findIndex((x) => x.cell === c), gh = b.ghosts.indexOf(c), god = b.gods.find((g) => s.pos[g] === c);
      const label = god ? godName(god) : h >= 0 ? `${person(b.houses[h].who)}${s.rem >> h & 1 ? '' : ' ○'}` : gh >= 0 && s.ghosts >> gh & 1 ? t('pauper') : `${c % b.w + 1}, ${Math.floor(c / b.w) + 1}`;
      e.setAttribute('aria-label', label);
      if (legal.includes(c) || god) { e.setAttribute('tabindex', 0); e.setAttribute('role', 'button'); } else { e.removeAttribute('tabindex'); e.setAttribute('role', 'img'); }
    });
    findStep();
    preview(run.pv);
    info();
  }

  // 案内する次の1手を求め、押してほしい神様のカードを光らせる
  function findStep() {
    const { b, sel, guided, done } = run, { s } = now();
    const path = guided && !done && left() > 0 ? Core.advise(run.stage, b, s, left()) : null;
    // いま選んでいる神様のままで解けるなら、選び直させない
    run.step = path && (path.find((m) => m.god === sel && run.legal.includes(m.cell) && s.pos[sel] === undefined) || path[0]);
    if (run.step && run.step.god !== sel) $('hand').querySelector(`[data-g=${run.step.god}]`).classList.add('point');
  }

  // 選んだ神様の行ける場所と、置いたときに起きることを重ねて見せる
  function preview(c) {
    const { b, sel, legal } = run, { s } = now();
    const box = (d, cls, fill, k = 4) => `<rect class="${cls}" x="${d % b.w * 100 + k}" y="${Math.floor(d / b.w) * 100 + k}" width="${100 - k * 2}" height="${100 - k * 2}" rx="13"${fill ? ` fill="${fill}"` : ''}/>`;
    run.pv = legal.includes(c) ? c : null;
    let low = legal.map((d) => box(d, s.pos[sel] === undefined ? 'can' : 'can walk')).join(''), top = '';
    if (run.pv !== null) {
      const r = Core.rangeOf(sel, level(sel)), n = Core.move(b, s, sel, c);
      low += b.tiles.map((_, d) => b.rel(c, d, r) ? box(d, 'beam', Art.COLORS[GODS[sel].fortune]) : '').join('');
      top = box(c, 'spot') + b.houses.map((h, i) => n.got >> i & 1 ? box(h.cell, n.chained >> i & 1 ? 'ring sub' : 'ring') : '').join('')
        + b.ghosts.map((d, i) => (s.ghosts & ~n.ghosts) >> i & 1 ? box(d, 'ring') : '').join('');
      if (s.pos[sel] === undefined) top += `<g opacity=".6" transform="translate(${c % b.w * 100} ${Math.floor(c / b.w) * 100})">${Art.god(sel)}</g>`;
    }
    const aim = run.step && run.step.god === sel ? run.step.cell : null;
    if (aim !== null) {
      top += `${run.pv === aim ? '' : box(aim, 'spot')}<g transform="translate(${aim % b.w * 100 + 42} ${Math.floor(aim / b.w) * 100 + 42})"><g class="finger">${Art.finger}</g></g>`;
      if (!run.note && !run.offer) showGuide();
    }
    under.innerHTML = low; over.innerHTML = top;
  }

  function showGuide() {
    const { step, sel, pv, stage } = run;
    const k = step.god !== sel ? 'guide1' : pv === step.cell && !PC ? 'guide3' : 'guide2';
    $('info').innerHTML = `<div><p class="guide">${t(k)}</p>${stage.tip && k !== 'guide3' ? `<p>${t(stage.tip)}</p>` : ''}</div>`;
  }
  function info(text) {
    const { sel, note } = run;
    if (!text && !run.done && left() <= 0) text = t('out');
    if (!text && run.step) return showGuide();
    if (!text && run.guided && !run.done && left() > 0) text = t('stuck');
    if (text) $('info').innerHTML = `<div><p>${text}</p>${run.offer ? `<button id="more" class="more">${t('adcont')}</button>` : ''}</div>`;
    else if (note) $('info').innerHTML = `<p>${t(note)}</p>`;
    else if (sel) $('info').innerHTML = `${rangeSvg(sel)}<div><p><strong>${godName(sel)}</strong>${shapeText(sel)}</p>${peopleOf(sel)}</div>`;
    else $('info').innerHTML = `<p>${t('pick')}</p>`;
  }

  function select(g) {
    Sound.play('tap');
    run.sel = run.sel === g ? null : g; run.pv = null; run.note = '';
    refresh();
  }
  function commit(c) {
    const { b, sel } = run, cur = now(), s = Core.move(b, cur.s, sel, c);
    const hit = s.got || s.ghosts !== cur.s.ghosts;
    let { extra, fever } = cur, start = false;
    if (hit) {
      if (++save.combo >= FEVER) { save.combo = 0; extra++; fever = start = true; }
    } else if (cur.s.pos[sel] === undefined) save.combo = 0; // 歩いて近づくだけの手では途切れない
    store();
    run.log.push({ s, extra, fever });
    run.pv = null; run.note = '';
    if (b.gods.length > 1) run.sel = null;
    Sound.play('place');
    if (s.ghosts !== cur.s.ghosts) Sound.play('banish');
    if (s.got) Sound.play('bless');
    run.done = !s.rem;
    refresh();
    if (start) banner(t('fever')); else if (hit && save.combo >= 2) banner(t('ncombo', save.combo));
    if (run.done) win(); else if (left() <= 0) { Sound.play('out'); offerMore(); }
  }
  function tapCell(c, sure) {
    const { s } = now();
    if (run.done) return;
    if (run.sel && run.legal.includes(c)) {
      if (sure || run.pv === c) commit(c); else { Sound.play('tap'); preview(c); }
      return;
    }
    const god = run.b.gods.find((g) => s.pos[g] === c);
    if (god) return select(god);
    const h = run.b.houses.find((x) => x.cell === c);
    if (h) $('info').innerHTML = `<p class="people"><span>${mark(Art.WISH[h.who])}<strong>${person(h.who)}</strong></span><span>${PEOPLE[h.who].gods.map(godName).join(' / ')}</span></p>`;
    else if (s.ghosts >> run.b.ghosts.indexOf(c) & 1 && run.b.ghosts.includes(c)) info(t('ghost'));
  }
  // あと1手あれば全員を幸せにできるときだけ、広告を見て1手ふやせる（1つの町で1回）
  function offerMore() {
    const mine = run, log = run.log.length;
    if (!Ads.rewardAvailable || run.bonus || !Core.solve(run.b, now().s, 1)) return;
    setTimeout(() => {
      if (run !== mine || run.log.length !== log || left() > 0) return;
      run.offer = true; info();
    }, 2000);
  }
  async function watchForMove() {
    const mine = run;
    if (waiting || !run.offer) return;
    waiting = true;
    const r = await Ads.showRewarded();
    waiting = false;
    if (run !== mine) return;
    if (r === 'rewarded' && left() <= 0) { run.offer = false; run.bonus = 1; refresh(); }
    else if (r === 'unavailable') toast(t('noad'));
  }
  function breakCombo() { save.combo = 0; store(); }
  function undo() {
    if (!run || run.done || run.log.length < 2) return;
    run.log.pop(); run.pv = null; run.offer = false; breakCombo(); Sound.play('undo'); refresh();
  }
  function retry() {
    // クリア後の「もう一度」はコンボを切らない
    if (!run.done && run.log.length > 1) breakCombo();
    play(run.id, run.stage, false);
  }
  function hint() {
    if (run.done || left() <= 0) return;
    const path = Core.advise(run.stage, run.b, now().s, left());
    breakCombo();
    run.note = '';
    if (path) { run.sel = path[0].god; run.pv = path[0].cell; refresh(); return; }
    refresh();
    info(t(path === null ? 'stuck' : 'unknown'));
  }

  let bannerTimer, toastTimer;
  function banner(text) {
    $('banner').textContent = text; $('banner').classList.add('on');
    clearTimeout(bannerTimer); bannerTimer = setTimeout(() => $('banner').classList.remove('on'), 800);
  }
  function toast(text) {
    $('toast').textContent = text; $('toast').classList.add('on');
    clearTimeout(toastTimer); toastTimer = setTimeout(() => $('toast').classList.remove('on'), 1800);
  }

  function win() {
    const { s, fever } = now(), r = s.used <= run.stage.par ? 2 : 1, before = save.rank[run.id] || 0;
    // 宝物: 吉で1、大吉で3。前より良い結果になったぶんだけもらえ、フィーバーなら2倍
    const worth = [0, 1, 3], prize = Math.max(0, worth[r] - worth[before]) * (fever ? 2 : 1);
    save.treasure += prize;
    if (String(run.id)[0] !== 'r') save.rank[run.id] = Math.max(before, r);
    store();
    const mine = run;
    run.rank = r;
    setTimeout(() => {
      if (run !== mine || screen !== 'game') return;
      Sound.play('win');
      $('result-ship').innerHTML = svg(Art.ship(run.b.gods), '0 0 600 385');
      $('rank').textContent = t(r === 2 ? 'best' : 'good');
      $('score').innerHTML = `<span>${t('result', s.used)}</span>${run.bonus ? `<span>${t('bonus')}</span>` : ''}${prize ? `<span class="purse">${Art.treasure}+${prize}</span>` : ''}`;
      $('next').hidden = run.id === STAGES.length - 1 || String(run.id)[0] === 'd';
      $('next').textContent = t('next');
      $('result').showModal();
      banners();
    }, 900);
  }
  const next = () => typeof run.id === 'number' ? play(run.id + 1, STAGES[run.id + 1], false) : randomTown(false);
  function randomTown(push = true) {
    const seed = Math.floor(Math.random() * 2 ** 31);
    play('r' + seed, made(seed, true), push);
  }
  async function share() {
    const url = SITE;
    const text = `${t('title')}\n${townName()} ${t(run.rank === 2 ? 'best' : 'good')} ${t('result', now().s.used)}${run.bonus ? ` (${t('bonus')})` : ''}`;
    if (APP) { try { await plugin('Share').share({ text, url }); } catch {} return; }
    if (!PC && navigator.share) {
      try { await navigator.share({ text, url }); return; } catch (e) { if (e.name === 'AbortError') return; }
    }
    try { await navigator.clipboard.writeText(`${text}\n${url}`); toast(t('copied')); } catch { toast(url); }
  }

  // ---- 操作
  const on = (id, f) => $(id).addEventListener('click', f);
  on('start', () => { Sound.unlock(); Sound.play('place'); show('towns'); if (!save.rank[0]) viaAd(() => play(0, STAGES[0])); });
  on('open-howto', () => show('howto'));
  on('open-power', () => show('power'));
  on('daily', () => viaAd(() => { const d = today(); play('d' + d, made(d, false)); }));
  on('random', () => viaAd(() => randomTown()));
  on('town-list', (e) => { const x = e.target.closest('button'); if (x) viaAd(() => play(+x.dataset.i, STAGES[x.dataset.i])); });
  on('power-list', (e) => {
    const x = e.target.closest('.buy'); if (!x) return;
    const g = x.dataset.g, cost = COST[level(g) - 1];
    if (save.treasure < cost) return;
    save.treasure -= cost; save.lv[g] = level(g) + 1; store(); Sound.play('bless'); drawPower();
  });
  document.querySelectorAll('.back').forEach((e) => { e.innerHTML = BACK; e.addEventListener('click', goBack); });
  on('hand', (e) => { const x = e.target.closest('button'); if (x && !run.done) select(x.dataset.g); });
  on('undo', undo); on('retry', retry); on('hint', hint); on('again', () => viaAd(retry)); on('next', () => viaAd(next)); on('share', share);
  on('to-towns', () => viaAd(() => show('towns')));
  on('info', (e) => { if (e.target.closest('#more')) watchForMove(); });
  on('sound', () => { $('sound').innerHTML = speaker(Sound.toggle()); });
  $('result').addEventListener('cancel', (e) => { e.preventDefault(); viaAd(() => show('towns')); });

  // ---- アプリだけ: ポーズ、戻るボタン、遊び方の下の情報
  function pause() {
    if (screen !== 'game' || $('pause').open || $('result').open || Ads.showing || run.done) return;
    $('pause').showModal(); banners();
  }
  function resume() { viaAd(() => { $('pause').close(); banners(); }); }
  function goBack() {
    if (APP && screen === 'game') { if (!run.done) pause(); return; }
    if (screen === 'howto') viaAd(() => show('title')); else show(PARENT[screen]);
  }
  on('resume', resume);
  on('quit', () => viaAd(() => show('towns')));
  $('pause').addEventListener('cancel', (e) => { e.preventDefault(); resume(); });
  if (APP) {
    plugin('App').addListener('backButton', () => {
      if (Ads.showing || waiting) return;
      if ($('pause').open) resume();
      else if (screen === 'title' || $('result').open) plugin('App').exitApp();
      else goBack();
    });
    document.addEventListener('visibilitychange', () => { if (document.hidden) pause(); });
    $('app-info').hidden = false;
    $('version').textContent = window.APP_VERSION;
    Ads.initDone.then(() => { $('adset').hidden = !Ads.privacyOptionsRequired; });
    on('adset', () => Ads.showPrivacyOptions());
  }

  // Google Play へのリンクは Web 版だけ（アプリの中には出さない）
  if (!APP) document.querySelectorAll('.play').forEach((e) => { e.hidden = false; });

  const cellOf = (e) => e.target.dataset?.c === undefined ? null : +e.target.dataset.c;
  let pointer = PC ? 'mouse' : 'touch';
  $('board').addEventListener('pointerdown', (e) => { pointer = e.pointerType; });
  $('board').addEventListener('click', (e) => { const c = cellOf(e); if (c !== null) tapCell(c, pointer === 'mouse'); });
  if (PC) {
    $('board').addEventListener('pointerover', (e) => { if (run && !run.done && e.pointerType === 'mouse') preview(cellOf(e)); });
    $('board').addEventListener('pointerleave', () => { if (run && !run.done) preview(null); });
  }
  $('board').addEventListener('focusin', (e) => { if (!run.done && e.target.matches(':focus-visible')) preview(cellOf(e)); });
  addEventListener('keydown', (e) => {
    if (screen !== 'game' || $('result').open || $('pause').open || e.ctrlKey || e.metaKey || e.altKey) return;
    const c = cellOf(e);
    if (c !== null && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); tapCell(c, true); }
    else if (e.key === 'z') undo(); else if (e.key === 'r') retry(); else if (e.key === 'h') hint();
  });

  $('lang').innerHTML = Object.entries(I18N.LANGS).map(([k, v]) => `<option value="${k}" lang="${k}">${v}</option>`).join('');
  $('lang').value = lang;
  $('lang').addEventListener('change', () => { lang = save.lang = $('lang').value; store(); applyLang(); });

  // ---- 起動: 絵を出し、音を全部作り終えてから開始ボタンを有効にする
  $('poster').innerHTML = Art.poster(GOD_IDS);
  applyLang();
  banners();
  try { history.replaceState({ screen: 'title' }, ''); } catch {}
  const begin = () => { ready = true; $('start').disabled = false; $('start').textContent = t('start'); };
  requestAnimationFrame(() => setTimeout(() => Sound.prepare((p) => { if (!ready) $('start').textContent = `${t('loading')} ${Math.round(p * 100)}%`; }).then(begin, begin)));
}
