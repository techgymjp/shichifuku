// ゲームのルール・ソルバー・町の生成。画面には一切触れない（Node からも読める）。
(function (root) {
  // range(dx, dy): 神様から見た相対位置に福が届くか
  const around = (x, y) => Math.max(Math.abs(x), Math.abs(y)) === 1;
  const cross = (x, y) => (x === 0) !== (y === 0) && Math.abs(x + y) <= 2;
  // plus: 強化Lv2で「加わる」範囲。元の範囲は必ず残るので、強化なしで解ける町は強化後も解ける。
  const GODS = {
    daikoku: { fortune: 'wealth', shape: 'around', range: around, plus: cross },
    jurojin: { fortune: 'long', shape: 'column', range: (x, y) => x === 0 && y !== 0, plus: cross },
    ebisu: { fortune: 'trade', shape: 'row', range: (x, y) => y === 0 && x !== 0, plus: cross },
    hotei: { fortune: 'smile', shape: 'around', range: around, plus: cross },
    benzaiten: { fortune: 'art', shape: 'diag', range: (x, y) => Math.abs(x) === Math.abs(y) && x !== 0 && Math.abs(x) <= 2, plus: cross },
    fukurokuju: { fortune: 'health', shape: 'adj', range: (x, y) => Math.abs(x) + Math.abs(y) === 1, plus: cross },
    bishamon: { fortune: 'guard', shape: 'cross', range: cross, plus: around },
  };
  // key は map に書く1文字、gods は願いをかなえられる神様
  const PEOPLE = {
    poor: { key: 'p', gods: ['daikoku'] },
    merchant: { key: 'm', gods: ['daikoku'] },
    fisher: { key: 'f', gods: ['ebisu'] },
    samurai: { key: 's', gods: ['bishamon'] },
    villager: { key: 'v', gods: ['bishamon'] },
    musician: { key: 'u', gods: ['benzaiten'] },
    artisan: { key: 'a', gods: ['benzaiten'] },
    sick: { key: 'i', gods: ['fukurokuju'] },
    elder: { key: 'e', gods: ['jurojin', 'fukurokuju'] },
    family: { key: 'h', gods: ['hotei'] },
  };
  const BY_KEY = Object.fromEntries(Object.entries(PEOPLE).map(([k, v]) => [v.key, k]));
  // 福の連鎖: 商人が幸せになると、まわり8マスのこの人たちにも仕事が増える
  const CHAIN = ['fisher', 'artisan'];
  const rangeOf = (g, lv = 1) => lv >= 2 ? (x, y) => GODS[g].range(x, y) || GODS[g].plus(x, y) : GODS[g].range;
  const GOD_IDS = Object.keys(GODS);

  const bits = (n) => { let c = 0; while (n) { n &= n - 1; c++; } return c; };

  // stage: { map: ['.m..', ...], gods: [...], par, base }
  // map の文字: . 道 / T 松 / W 池 / B 貧乏神 / それ以外は PEOPLE の key（その人の家）
  // levels: { daikoku: 2, ... } Lv2=範囲が広がる Lv3=1手で2歩まで
  function compile(stage, levels = {}) {
    const h = stage.map.length, w = stage.map[0].length, n = w * h;
    const tiles = stage.map.join('').split('');
    const houses = [], ghosts = [];
    tiles.forEach((t, c) => {
      if (BY_KEY[t]) houses.push({ cell: c, who: BY_KEY[t] });
      if (t === 'B') ghosts.push(c);
    });
    if (houses.length > 30) throw new Error('家が多すぎます');
    const rel = (a, b, fn) => fn((b % w) - (a % w), Math.floor(b / w) - Math.floor(a / w));
    const maskOf = (test) => houses.reduce((m, x, i) => test(x) ? m | 1 << i : m, 0);
    const gain = {}, reach = {};
    for (const g of stage.gods) {
      const r = rangeOf(g, levels[g]);
      gain[g] = tiles.map((_, c) => maskOf((x) => PEOPLE[x.who].gods.includes(g) && rel(c, x.cell, r)));
      reach[g] = levels[g] >= 3 ? 2 : 1;
    }
    const link = houses.map((m) => m.who !== 'merchant' ? 0 : maskOf((x) => CHAIN.includes(x.who) && rel(m.cell, x.cell, around)));
    const vr = rangeOf('bishamon', levels.bishamon);
    const banish = tiles.map((_, c) => ghosts.reduce((m, b, i) => rel(c, b, vr) ? m | 1 << i : m, 0));
    const haunt = ghosts.map((b) => maskOf((x) => rel(b, x.cell, around)));
    const near = tiles.map((_, c) => [...Array(n).keys()].filter((d) => rel(c, d, (x, y) => Math.abs(x) + Math.abs(y) === 1)));
    return { w, h, n, tiles, houses, ghosts, gods: stage.gods, gain, link, reach, banish, haunt, near, rel };
  }

  const start = (b) => ({ pos: {}, rem: 2 ** b.houses.length - 1, ghosts: 2 ** b.ghosts.length - 1, used: 0 });

  const hauntedMask = (b, ghosts) => b.haunt.reduce((m, x, i) => ghosts >> i & 1 ? m | x : m, 0);

  function isOpen(b, s, c) {
    if (b.tiles[c] === 'B') return !(s.ghosts >> b.ghosts.indexOf(c) & 1);
    return b.tiles[c] === '.';
  }

  const taken = (s, c) => Object.values(s.pos).includes(c);

  function legalCells(b, s, g) {
    if (!b.gods.includes(g)) return [];
    const free = (c) => isOpen(b, s, c) && !taken(s, c);
    const at = s.pos[g];
    if (at === undefined) return [...Array(b.n).keys()].filter(free);
    const seen = new Set([at]);
    let edge = [at];
    for (let i = 0; i < b.reach[g]; i++) {
      edge = edge.flatMap((c) => b.near[c]).filter((c) => free(c) && !seen.has(c) && seen.add(c));
    }
    seen.delete(at);
    return [...seen];
  }
  const canMove = (b, s, g, c) => legalCells(b, s, g).includes(c);

  // 1手。毘沙門天はまず貧乏神を祓い、そのあと福を配る。
  function move(b, s, g, c) {
    const ghosts = g === 'bishamon' ? s.ghosts & ~b.banish[c] : s.ghosts;
    const open = s.rem & ~hauntedMask(b, ghosts);
    const direct = open & b.gain[g][c];
    // 栄えた商人の福は残りつづけ、貧乏神がいなくなればそのとき届く。早く幸せにして損をすることはない
    const chained = open & ~direct & spread(b, ~s.rem | direct);
    const got = direct | chained;
    return { pos: { ...s.pos, [g]: c }, rem: s.rem & ~got, ghosts, used: s.used + 1, got, chained };
  }
  const spread = (b, mask) => b.link.reduce((m, l, i) => l && mask >> i & 1 ? m | l : m, 0);

  // 反復深化で最短手順を探す。
  // 返り値: 手順の配列 / null（max 手では不可能）/ undefined（budget 切れで不明）
  function solve(b, s0, max, budget = 400000) {
    let nodes = 0, over = false;
    // その神様にしか頼れない人数から、あと何手は必ず要るかを見積もる
    const bound = (s) => {
      const helped = spread(b, -1);
      let sum = 0;
      for (const g of b.gods) {
        const own = s.rem & only[g] & ~helped;
        if (!own) continue;
        let best = 0;
        for (const m of kinds[g]) { const v = bits(m & own); if (v > best) best = v; }
        if (!best) return 99;
        sum += Math.ceil(bits(own) / best);
      }
      return sum || 1;
    };
    const only = {}, kinds = {};
    for (const g of b.gods) {
      only[g] = b.houses.reduce((m, x, i) => PEOPLE[x.who].gods.every((y) => y === g || !b.gods.includes(y)) ? m | 1 << i : m, 0);
      kinds[g] = [...new Set(b.gain[g].filter((m, c) => m && (b.tiles[c] === '.' || b.tiles[c] === 'B')))];
    }
    // 手札の誰にも頼れない人がいて、連鎖でも届かないなら解けない
    const alone = b.houses.reduce((m, x, i) => PEOPLE[x.who].gods.some((g) => b.gods.includes(g)) ? m : m | 1 << i, 0);
    if (s0.rem & alone & ~spread(b, -1)) return null;
    const dfs = (s, left, dead) => {
      if (!s.rem) return [];
      if (over || ++nodes > budget) { over = true; return null; }
      if (left <= 0 || bound(s) > left) return null;
      const key = `${left}|${s.rem}|${s.ghosts}|${b.gods.map((g) => s.pos[g] ?? '')}`;
      if (dead.has(key)) return null;
      const next = [];
      for (const g of b.gods) for (const c of legalCells(b, s, g)) {
        const t = move(b, s, g, c);
        const useful = t.got || t.ghosts !== s.ghosts;
        // 何も起きない手は「歩いて近づく」ときだけ意味がある
        if (!useful && (s.pos[g] === undefined || left < 2)) continue;
        next.push({ g, c, t, v: bits(t.got) });
      }
      next.sort((x, y) => y.v - x.v);
      for (const m of next) {
        const rest = dfs(m.t, left - 1, dead);
        if (rest) return [{ god: m.g, cell: m.c }, ...rest];
        if (over) return null;
      }
      dead.add(key);
      return null;
    };
    for (let d = 0; d <= max; d++) {
      const r = dfs(s0, d, new Set());
      if (r) return r;
      if (over) return undefined;
    }
    return null;
  }

  // お告げと案内に使う。強化すると選べる手が増えて探しきれないことがあるので、まず強化なしの範囲で探す
  // （強化後も必ず打てる手なので、答えはそのまま使える）。それで解けないときだけ、強化した範囲で探す
  function advise(stage, b, s, left) {
    const plain = solve(compile(stage), s, left, 20000);
    return plain || solve(b, s, left, 20000);
  }

  function rng(seed) {
    let a = seed >>> 0;
    return () => {
      a = a + 0x6D2B79F5 | 0;
      let t = Math.imul(a ^ a >>> 15, 1 | a);
      t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
      return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
  }

  // 「答え」を先に歩かせ、届いた福を住人の願いにする。最短手数が par と一致した町だけ返す。
  function generate(rand, o) {
    const pick = (a) => a[Math.floor(rand() * a.length)];
    for (let tries = 0; tries < 3000; tries++) {
      const n = o.w * o.h, tiles = Array(n).fill('.');
      const order = [...Array(n).keys()];
      for (let i = n - 1; i > 0; i--) { const j = Math.floor(rand() * (i + 1)); [order[i], order[j]] = [order[j], order[i]]; }
      let k = 0;
      const put = (t, count) => { for (let i = 0; i < count; i++) tiles[order[k++]] = t; };
      put('B', o.ghosts || 0); put('H', o.houses); put('T', o.trees || 0); put('W', o.ponds || 0);
      const toMap = () => Array.from({ length: o.h }, (_, y) => tiles.slice(y * o.w, y * o.w + o.w).join(''));
      const full = compile({ map: toMap(), gods: o.gods }); // H は無人の家
      const homes = tiles.flatMap((t, c) => t === 'H' ? [c] : []);
      const near8 = (x, y) => full.rel(x, y, around);
      const got = {};
      let s = { pos: {}, rem: 0, ghosts: 2 ** full.ghosts.length - 1, used: 0 }, ok = true;
      for (let i = 0; i < o.par && ok; i++) {
        const options = [];
        for (const g of o.gods) for (const c of legalCells(full, s, g)) options.push([g, c, s.pos[g] !== undefined]);
        const walks = options.filter((x) => x[2]), calls = options.filter((x) => !x[2]);
        const pool = walks.length && (!calls.length || rand() < (o.walk ?? 0.25)) ? walks : calls;
        if (!pool.length) { ok = false; break; }
        const [g, c] = pick(pool);
        s = move(full, s, g, c);
        for (const h of homes) {
          if (full.ghosts.some((gc, j) => s.ghosts >> j & 1 && near8(gc, h))) continue;
          if (full.rel(c, h, GODS[g].range)) (got[h] ??= new Set()).add(g);
        }
      }
      if (!ok) continue;
      // 届いた神様に合う人を住まわせる。商人の隣で福が届かなかった家は、連鎖で助かる人にする
      const who = {};
      const allow = (k) => !o.people || o.people.includes(k);
      for (const h of homes) {
        const list = Object.keys(PEOPLE).filter((k) => allow(k) && PEOPLE[k].gods.some((g) => got[h]?.has(g)));
        if (list.length) who[h] = pick(o.chain && list.includes('merchant') && rand() < 0.6 ? ['merchant'] : list);
      }
      for (const h of homes) if (!who[h]) {
        const lucky = homes.some((m) => who[m] === 'merchant' && near8(m, h));
        const list = CHAIN.filter(allow);
        if (o.chain && lucky && list.length) who[h] = pick(list); else tiles[h] = rand() < 0.5 ? 'T' : '.';
      }
      for (const h in who) tiles[h] = PEOPLE[who[h]].key;
      const stage = { map: toMap(), gods: o.gods, par: o.par };
      const b = compile(stage);
      if (b.houses.length < (o.min || 2) || b.haunt.some((m) => !m)) continue;
      if (new Set(b.houses.map((x) => x.who)).size < (o.kinds || 1)) continue;
      if (o.chain && b.link.reduce((x, l) => x + bits(l), 0) < o.chain) continue;
      const sol = solve(b, start(b), o.par, o.budget || 30000);
      if (!sol || sol.length !== o.par) continue;
      if (o.must && !sol.some((m) => m.god === o.must)) continue;
      // 連鎖の町では、連鎖に頼らないと最短で終わらないこと
      if (o.chain && solve({ ...b, link: b.link.map(() => 0) }, start(b), o.par, o.budget || 30000)) continue;
      return stage;
    }
    return null;
  }

  // 幸福度（％）。町ごとの初期値 base から始まり、全員が幸せになると100
  const happiness = (stage, b, s) => Math.floor(stage.base + (100 - stage.base) * (1 - bits(s.rem) / b.houses.length));

  const api = { GODS, PEOPLE, BY_KEY, rangeOf, happiness, around, cross, GOD_IDS, bits, compile, start, move, canMove, legalCells, isOpen, hauntedMask, solve, advise, rng, generate };
  if (typeof module !== 'undefined') module.exports = api; else root.Core = api;
})(typeof window !== 'undefined' ? window : globalThis);
