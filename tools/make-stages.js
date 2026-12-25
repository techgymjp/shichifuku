// 本編60町を作り js/stages.js に書き出す:  node tools/make-stages.js
// 番号を付けるとその町だけ作り直す:  node tools/make-stages.js 23 7200 や 25-60（7200 は乱数の種）
// 町どうしは独立なので、CPU の数だけ子プロセスに分けて同時に作る。
const fs = require('fs'), os = require('os'), path = require('path');
const { fork } = require('child_process');
const C = require('../js/core.js');
const D = 'daikoku', J = 'jurojin', E = 'ebisu', H = 'hotei', B = 'benzaiten', F = 'fukurokuju', V = 'bishamon';
const ALL = C.GOD_IDS;
const limitMs = (i) => i >= 24 ? 4000 : i >= 17 ? 14000 : 3500; // 1つの町を選ぶのにかける時間（難しい町ほど長く）
const S = (w, h, par, gods, houses, base, extra = {}) => ({ w, h, par, gods, houses, base, ...extra });
const SEED = +process.argv[3] || 7100;
const specs = [
  S(4, 4, 1, [D], 3, 40, { trees: 3, min: 3, people: ['poor'], easy: 1 }),
  S(4, 4, 2, [D], 5, 40, { trees: 2, min: 4, people: ['poor'], walk: 1, tip: 'walk', easy: 1 }),
  S(4, 4, 2, [D, E], 5, 40, { ponds: 3, min: 4, kinds: 2, people: ['poor', 'fisher'], must: E, easy: 1 }),
  S(5, 4, 2, [D, E], 7, 35, { trees: 2, min: 5, kinds: 3, chain: 2, tip: 'chain', easy: 1 }),
  S(5, 5, 3, [D, E, H], 8, 35, { trees: 3, min: 6, kinds: 3, chain: 1, must: H }),
  S(5, 5, 3, [D, H, J], 8, 35, { trees: 3, min: 6, kinds: 3, must: J }),
  S(5, 5, 3, [E, J, F], 8, 30, { ponds: 4, min: 5, kinds: 3, must: F }),
  S(5, 5, 4, [D, B, H, F], 9, 30, { trees: 3, min: 7, kinds: 4, chain: 1, must: B }),
  S(5, 5, 3, [E, H, V], 8, 30, { trees: 3, min: 6, kinds: 3, must: V }),
  S(5, 5, 3, [D, H, V], 8, 30, { trees: 2, ghosts: 1, min: 6, kinds: 3, must: V, tip: 'ghost' }),
  S(5, 5, 4, [D, E, B, J], 10, 25, { ponds: 3, min: 8, kinds: 4, chain: 2 }),
  S(5, 5, 4, [E, H, F, V], 10, 25, { trees: 3, ghosts: 1, min: 7, kinds: 4 }),
  S(6, 5, 5, [D, E, H, J, V], 11, 25, { trees: 4, min: 9, kinds: 5, chain: 2 }),
  S(6, 5, 5, [D, B, F, J, V], 11, 25, { ponds: 4, ghosts: 1, min: 8, kinds: 5, chain: 1 }),
  S(6, 5, 5, [D, E, B, H, V], 11, 20, { trees: 3, ghosts: 2, min: 8, kinds: 5, chain: 1 }),
  S(5, 6, 5, [D, E, H, F, B], 12, 20, { ponds: 4, min: 9, kinds: 5, chain: 2 }),
  S(5, 6, 5, [D, E, B, J, F, V], 12, 20, { trees: 3, ghosts: 1, min: 9, kinds: 5, chain: 2 }),
  S(6, 6, 6, [D, E, H, J, B, V], 13, 20, { ponds: 6, min: 11, kinds: 6, chain: 2 }),
  S(6, 6, 6, [D, E, H, F, B, V], 13, 15, { trees: 5, ghosts: 1, min: 11, kinds: 6, chain: 2 }),
  S(6, 6, 6, ALL, 14, 15, { ponds: 5, min: 11, kinds: 6, chain: 3 }),
  S(6, 6, 6, ALL, 14, 15, { trees: 4, ghosts: 2, min: 11, kinds: 6, chain: 2 }),
  S(6, 6, 7, ALL, 14, 10, { ponds: 4, min: 12, kinds: 7, chain: 2 }),
  S(6, 6, 7, ALL, 14, 10, { trees: 3, ghosts: 2, min: 12, kinds: 7, chain: 2 }),
  S(6, 6, 7, ALL, 15, 5, { ponds: 2, trees: 1, ghosts: 3, min: 12, kinds: 7, chain: 2 }),
];
// 25〜60番: 6町ごとに、手札をしぼった町から七福神そろい踏みの町へ山なりに難しくなる
const HANDS = [[D, E, V, J], [D, B, H, V], [E, B, F, V, H], [D, F, J, B, V], [D, E, B, H, V, F], ALL];
for (let i = 24; i < 60; i++) {
  const step = i % 6, wave = Math.floor((i - 24) / 6); // wave は 0〜5
  const gods = HANDS[step], small = step < 2;
  specs.push(S(small ? 5 : 6, small || step === 2 ? 5 : 6, [5, 5, 5, 6, 6, 7][step], gods, [11, 11, 12, 13, 14, 14][step], 25 - wave * 3 - step, {
    [wave % 2 ? 'ponds' : 'trees']: small ? 2 : 4,
    ghosts: Math.min(3, Math.floor((wave + step) / 3)) || (step === 3 ? 1 : 0),
    min: [7, 7, 8, 9, 10, 11][step], kinds: Math.min(gods.length, 6), chain: gods.includes(D) && (gods.includes(E) || gods.includes(B)) ? 1 + (wave > 2 && step > 3) : 0,
    walk: small ? 0.5 : 0.25,
  }));
}

// 「いちばん多く配れる手」を選び続けるだけで解ける割合。低いほど考えがいがある。
function greedyRate(stage, rand) {
  const b = C.compile(stage); let win = 0;
  for (let i = 0; i < 60; i++) {
    let s = C.start(b);
    while (s.rem && s.used < stage.par) {
      let best = -1, list = [];
      for (const g of b.gods) for (const c of C.legalCells(b, s, g)) {
        const t = C.move(b, s, g, c), v = C.bits(t.got) + (t.ghosts !== s.ghosts ? 1 : 0);
        if (v > best) { best = v; list = [t]; } else if (v === best) list.push(t);
      }
      if (!list.length) break;
      s = list[Math.floor(rand() * list.length)];
    }
    if (!s.rem) win++;
  }
  return win / 60;
}

function build(i) {
  const o = specs[i], rand = C.rng(SEED + i), target = o.easy ? 1 : i < 10 ? 0.35 : 0.03;
  const until = Date.now() + limitMs(i);
  let best = null;
  for (let k = 0; k < 400 && (Date.now() < until || !best); k++) {
    const st = C.generate(rand, { ...o, budget: 20000 });
    if (!st) continue;
    // ゲーム内の「お告げ」の計算量でも答えが出る町だけを使う
    const b = C.compile(st);
    if (!C.solve(b, C.start(b), st.par + 1, 20000)) continue;
    const r = greedyRate(st, rand), score = Math.abs(r - target) - st.map.join('').replace(/[.TWB]/g, '').length * 0.01;
    if (!best || score < best.score) best = { st, r, score };
  }
  if (!best) throw new Error(`${i + 1}番目の町を作れませんでした`);
  return { i, rate: best.r, stage: { ...best.st, base: o.base, ...(o.tip ? { tip: o.tip } : {}) } };
}

if (process.send) {
  process.on('message', (i) => process.send(build(i)));
} else {
  const only = (process.argv[2] || '').split(',').filter(Boolean).flatMap((x) => { const [a, z = a] = x.split('-').map(Number); return Array.from({ length: z - a + 1 }, (_, i) => a + i); }).map((x) => x - 1);
  const todo = only.length ? only : specs.map((_, i) => i);
  const out = only.length ? [...require('../js/stages.js')] : [];
  let done = 0; const total = todo.length;
  for (let k = 0; k < Math.min(os.cpus().length, total); k++) {
    const w = fork(__filename, process.argv.slice(2));
    const feed = () => todo.length ? w.send(todo.pop()) : w.disconnect();
    w.on('message', (m) => {
      out[m.i] = m.stage;
      console.log(m.i + 1, 'par', m.stage.par, 'greedy', m.rate.toFixed(2), m.stage.map.join('/'));
      if (++done === total) save(out);
      feed();
    });
    w.on('exit', (code) => { if (code) { console.error('失敗しました'); process.exit(1); } });
    feed();
  }
}
function save(out) {
  const js = '// tools/make-stages.js が書き出したファイル。par は強化なしの最短手数（ソルバーで検証済み）。\n(function (root) {\n  const STAGES = [\n' +
    out.map((s) => '    ' + JSON.stringify(s)).join(',\n') +
    "\n  ];\n  if (typeof module !== 'undefined') module.exports = STAGES; else root.STAGES = STAGES;\n})(typeof window !== 'undefined' ? window : globalThis);\n";
  fs.writeFileSync(path.join(__dirname, '../js/stages.js'), js);
}
