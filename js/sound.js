// 音はファイルを使わず、起動時に全部を波形として作っておく。prepare() が終わるまで開始ボタンは押せない。
(function (root) {
  const RATE = 22050;
  const hz = (n) => 440 * 2 ** ((n - 69) / 12);
  let ctx, bgm, on = true;
  let held = false; // 全画面広告の間は止めておく
  const buf = {};
  try { on = localStorage.getItem('shichifuku.sound') !== 'off'; } catch {}

  // 弦をはじく音（カープラス・ストロング）
  function pluck(out, at, note, len, vol) {
    const p = Math.round(RATE / hz(note)), ring = new Float32Array(p);
    for (let i = 0; i < p; i++) ring[i] = Math.random() * 2 - 1;
    const from = Math.floor(at * RATE), n = Math.floor(len * RATE);
    for (let i = 0; i < n; i++) {
      const j = i % p, v = ring[j];
      ring[j] = (v + ring[(j + 1) % p]) * 0.4985;
      out[(from + i) % out.length] += v * vol * (1 - i / n);
    }
  }
  function bell(out, at, note, len, vol) {
    const f = hz(note), from = Math.floor(at * RATE), n = Math.floor(len * RATE);
    for (let i = 0; i < n && from + i < out.length; i++) {
      const t = i / RATE, e = Math.exp(-5 * t / len) * Math.min(1, i / 60);
      out[from + i] += (Math.sin(6.2832 * f * t) + 0.35 * Math.sin(6.2832 * f * 2.76 * t)) * e * vol;
    }
  }
  const JOBS = {
    tap: [0.25, (o) => pluck(o, 0, 74, 0.24, 0.3)],
    place: [0.9, (o) => { pluck(o, 0, 62, 0.8, 0.45); pluck(o, 0.05, 69, 0.8, 0.35); }],
    bless: [1.2, (o) => [81, 85, 88].forEach((n, i) => bell(o, i * 0.08, n, 0.9, 0.16))],
    banish: [1, (o) => { bell(o, 0, 50, 0.9, 0.4); bell(o, 0.12, 57, 0.8, 0.25); }],
    undo: [0.5, (o) => { pluck(o, 0, 69, 0.4, 0.3); pluck(o, 0.08, 62, 0.4, 0.3); }],
    out: [1, (o) => [62, 58, 57].forEach((n, i) => pluck(o, i * 0.16, n, 0.6, 0.35))],
    win: [2.6, (o) => [62, 67, 69, 74, 79, 81, 86].forEach((n, i) => { pluck(o, i * 0.11, n, 1.6, 0.3); bell(o, i * 0.11, n + 12, 1.2, 0.07); })],
    // 陽音階のゆったりした曲（つなぎ目なしで繰り返す）
    bgm: [19.2, (o) => {
      const tune = [74, 0, 76, 79, 81, 0, 79, 76, 74, 0, 71, 0, 69, 0, 0, 0, 71, 0, 74, 76, 79, 0, 76, 74, 71, 69, 67, 0, 69, 0, 0, 0];
      const bass = [50, 57, 55, 50, 55, 52, 50, 57];
      tune.forEach((n, i) => n && pluck(o, i * 0.6, n, 1.8, 0.16));
      bass.forEach((n, i) => { pluck(o, i * 2.4, n, 2.6, 0.2); pluck(o, i * 2.4 + 1.2, n + 12, 1.6, 0.1); });
    }],
  };

  async function prepare(progress) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    ctx = new AC();
    const names = Object.keys(JOBS);
    for (const [i, k] of names.entries()) {
      const [sec, draw] = JOBS[k], b = ctx.createBuffer(1, Math.floor(sec * RATE), RATE);
      draw(b.getChannelData(0));
      buf[k] = b;
      progress((i + 1) / names.length);
      await new Promise((r) => setTimeout(r)); // 画面を固めない
    }
  }
  function play(k) {
    if (!on || !buf[k] || ctx.state !== 'running') return;
    const s = ctx.createBufferSource();
    s.buffer = buf[k]; s.connect(ctx.destination); s.start();
  }
  function music() {
    if (!on || bgm || !buf.bgm) return;
    const g = ctx.createGain(); g.gain.value = 0.45; g.connect(ctx.destination);
    bgm = ctx.createBufferSource(); bgm.buffer = buf.bgm; bgm.loop = true; bgm.connect(g); bgm.start();
  }
  // 必ずタップの中から呼ぶ（ブラウザの自動再生制限のため）
  function unlock() { if (ctx && on && !held) { ctx.resume().catch(() => {}); music(); } }
  function toggle() {
    on = !on;
    try { localStorage.setItem('shichifuku.sound', on ? 'on' : 'off'); } catch {}
    if (on) unlock(); else if (ctx) ctx.suspend();
    return on;
  }
  let started = false;
  document.addEventListener('pointerdown', () => { started = true; }, { once: true });
  document.addEventListener('visibilitychange', () => {
    wake();
  });
  function wake() {
    if (!ctx || !started) return;
    if (!on || held || document.hidden) ctx.suspend(); else ctx.resume().catch(() => {});
  }
  function hold(v) { held = v; wake(); }
  root.Sound = { prepare, play, unlock, toggle, hold, isOn: () => on };
})(window);
