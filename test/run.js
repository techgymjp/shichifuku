// node test/run.js
const assert = require('assert');
const C = require('../js/core.js'), STAGES = require('../js/stages.js'), I = require('../js/i18n.js');

assert.equal(Object.keys(I.LANGS).length, 20);
for (const [l, t] of Object.entries(I.TEXT)) {
  assert.equal(t.lines, I.KEYS.length, `${l}: 行数`);
  for (const k of I.KEYS) assert.ok(t[k] && t[k].trim(), `${l}.${k}`);
  for (const [k, n] of [['gods', 7], ['fortunes', 7], ['people', 10]]) assert.equal(t[k].split('|').length, n, `${l}.${k}`);
  for (const k of ['town', 'result', 'ncombo']) assert.ok(t[k].includes('{n}'), `${l}.${k}`);
  for (const k of ['Z', 'R', 'H']) assert.ok(t.pc.includes(k), `${l}.pc ${k}`);
  assert.ok(!/\b[ZRH]\s?[:\uff1a]/.test(t.touch), `${l}.touch`);
}
assert.equal(I.detect(['xx', 'pt-BR']), 'pt');
assert.equal(I.detect(['zh-TW']), 'zh-Hant');
assert.equal(I.detect(['nl']), 'en');

const town = (map, gods, lv) => { const b = C.compile({ map, gods }, lv); return [b, C.start(b)]; };
// 貧乏神は福を止め、毘沙門天が祓うと届く。福は到着時にだけ配られる
{
  let [b, s] = town(['.pB', '...', '...'], ['daikoku', 'bishamon']);
  s = C.move(b, s, 'daikoku', 4);
  assert.equal(s.rem, 1);
  assert.ok(!C.canMove(b, s, 'bishamon', 2) && !C.canMove(b, s, 'daikoku', 8) && !C.canMove(b, s, 'bishamon', 4));
  s = C.move(b, s, 'bishamon', 8);
  assert.equal(s.ghosts, 0); assert.equal(s.rem, 1);
  assert.equal(C.move(b, s, 'daikoku', 3).rem, 0);
}
// 神様は自分の担当の人だけを助ける。お年寄りは寿老人でも福禄寿でもよい
{
  const [b, s] = town(['.s.', 'e.p', '...'], ['daikoku', 'fukurokuju', 'jurojin']);
  assert.equal(C.move(b, s, 'daikoku', 4).rem, 0b011);
  assert.equal(C.move(b, s, 'fukurokuju', 4).rem, 0b101);
  assert.equal(C.move(b, s, 'jurojin', 6).rem, 0b101);
}
// 連鎖: 商人 → 隣の漁師・職人。貧しい人からは広がらず、貧乏神のそばには届かない
{
  let [b, s] = town(['.mf', '..a', 'f..'], ['daikoku']);
  let n = C.move(b, s, 'daikoku', 0);
  assert.equal(n.rem, 0b1000); assert.equal(n.chained, 0b0110);
  [b, s] = town(['.pf'], ['daikoku']); assert.equal(C.move(b, s, 'daikoku', 0).rem, 0b10);
  [b, s] = town(['.mfB'], ['daikoku']); assert.equal(C.move(b, s, 'daikoku', 0).rem, 0b10);
}
// 貧乏神に止められた連鎖は、祓ったときに届く
{
  let [b, s] = town(['.mfB', '....'], ['daikoku', 'bishamon']);
  s = C.move(b, C.move(b, s, 'daikoku', 0), 'bishamon', 7);
  assert.equal(s.rem, 0);
}
// 強化: 元の範囲を必ず含み、Lv3 は2歩（神様は飛び越えられない）
{
  for (const g of C.GOD_IDS) for (let x = -5; x <= 5; x++) for (let y = -5; y <= 5; y++) {
    if (C.rangeOf(g)(x, y)) assert.ok(C.rangeOf(g, 2)(x, y));
    assert.ok(!C.rangeOf(g, 3)(0, 0));
  }
  let [b, s] = town(['.....'], ['daikoku', 'ebisu'], { daikoku: 3 });
  s = C.move(b, C.move(b, s, 'daikoku', 0), 'ebisu', 3);
  assert.deepEqual(C.legalCells(b, s, 'daikoku').sort(), [1, 2]);
  assert.deepEqual(C.legalCells(b, s, 'ebisu').sort(), [2, 4]);
}
// 全ステージ: 最短手数が par と一致し、手順を再生すると幸福度100％。全部強化しても必ず解ける
const top = Object.fromEntries(C.GOD_IDS.map((g) => [g, 3]));
STAGES.forEach((st, i) => {
  const b = C.compile(st), sol = C.solve(b, C.start(b), st.par, 5e6);
  assert.equal(sol && sol.length, st.par, `stage ${i + 1}`);
  for (const x of [b, C.compile(st, top)]) {
    let s = C.start(x);
    assert.equal(C.happiness(st, x, s), st.base);
    for (const m of sol) { assert.ok(C.canMove(x, s, m.god, m.cell)); s = C.move(x, s, m.god, m.cell); }
    assert.equal(C.happiness(st, x, s), 100, `stage ${i + 1}`);
  }
});
// お告げ: どの強化でも、最初の一手から最後まで答えが出て、そのとおり打てば使える手数の中で解ける
let slow = 0;
for (const st of STAGES) for (const lv of [1, 2, 3]) {
  const b = C.compile(st, Object.fromEntries(C.GOD_IDS.map((g) => [g, lv])));
  let s = C.start(b);
  while (s.rem) {
    const t = Date.now(), p = C.advise(st, b, s, st.par + 1 - s.used);
    slow = Math.max(slow, Date.now() - t);
    assert.ok(p && p.length, `advise ${STAGES.indexOf(st) + 1} Lv${lv} ${s.used}手目`);
    s = C.move(b, s, p[0].god, p[0].cell);
  }
}
console.log(`お告げの最長 ${slow}ms`);
console.log(`OK: ${STAGES.length} stages, ${Object.keys(I.LANGS).length} languages`);
