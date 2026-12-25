// 絵はすべて SVG 文字列。1マス = 100×100。
(function (root) {
  const INK = '#2b2140';
  const COLORS = { wealth: '#eda400', long: '#9a5a2c', trade: '#0f9cb8', smile: '#f06a1f', art: '#d63c9b', health: '#2f9e5b', guard: '#4a45b8' };
  // 住人が待っている福のしるし
  const WISH = { poor: 'wealth', merchant: 'wealth', fisher: 'trade', samurai: 'guard', villager: 'guard', musician: 'art', artisan: 'art', sick: 'health', elder: 'long', family: 'smile' };

  // 福のしるし（文字に頼らず、どの言語でも同じ絵で伝える）
  const MARK = {
    wealth: '<circle r="9" fill="none" stroke="#fff" stroke-width="3.4"/><rect x="-3.4" y="-3.4" width="6.8" height="6.8" fill="#fff"/>',
    trade: '<path d="M-11 0Q-3-9 5 0L11-6V6L5 0Q-3 9-11 0z" fill="#fff"/><circle cx="-6" cy="-1" r="1.600" fill="#0f9cb8"/>',
    guard: '<path d="M0-11 9-7.500V0C9 6 4 9.500 0 11-4 9.500-9 6-9 0V-7.500z" fill="#fff"/>',
    art: '<path d="M-4 7V-9L8-11V4" fill="none" stroke="#fff" stroke-width="3"/><circle cx="-7" cy="7" r="4" fill="#fff"/><circle cx="5" cy="4" r="4" fill="#fff"/>',
    health: '<path d="M-3.400-10h6.800v6.600H10v6.800H3.400V10h-6.800V3.400H-10v-6.800h6.600z" fill="#fff"/>',
    long: '<path d="M-9 4Q-8-8 0-8 8-8 9 4z" fill="#fff"/><path d="M8 3q0-6 4-6 2 5-3 7zM-7 4h4v4h-4zM3 4h4v4H3z" fill="#fff"/><path d="M-3-6v9M3-6v9" stroke="#9a5a2c" stroke-width="1.400"/>',
    smile: '<path d="M-9-2q3-5 6 0M3-2q3-5 6 0M-7 3q7 8 14 0z" fill="none" stroke="#fff" stroke-width="2.800" stroke-linecap="round" stroke-linejoin="round"/>',
  };
  const badge = (f, x = 0, y = 0, k = 1) =>
    `<g transform="translate(${x} ${y}) scale(${k})"><circle r="17" fill="${COLORS[f]}" stroke="#fff" stroke-width="3"/>${MARK[f]}</g>`;

  const face = (skin = '#ffe0c2') => `<circle cx="50" cy="40" r="19" fill="${skin}"/>
    <path d="M40 39q3-4 6 0M54 39q3-4 6 0M44 47q6 6 12 0" fill="none" stroke="${INK}" stroke-width="2.400" stroke-linecap="round"/>
    <circle cx="38" cy="45" r="3.200" fill="#f79a8c"/><circle cx="62" cy="45" r="3.200" fill="#f79a8c"/>`;
  const robe = (c, dark, sash) => `<path d="M31 90Q24 58 50 56 76 58 69 90z" fill="${c}"/><path d="M54 56Q76 60 69 90H58Q66 72 54 56z" fill="${dark}"/>
    <path d="M43 57 50 68 57 57" fill="none" stroke="#fff" stroke-width="4"/><rect x="29" y="73" width="42" height="6" rx="3" fill="${sash}"/>`;
  const beard = '<path d="M38 47Q50 54 62 47 62 70 50 76 38 70 38 47z" fill="#fff"/><path d="M45 50q5 4 10 0" fill="none" stroke="#2b2140" stroke-width="2" stroke-linecap="round"/>';

  const GOD = {
    daikoku: `<path d="M8 90Q4 66 22 62 40 66 36 90z" fill="#fff6e0"/><path d="M15 63l14 0" stroke="#d9402b" stroke-width="4"/>${robe('#3a3350', '#2b2540', '#f5b301')}${face()}
      <path d="M28 31Q26 16 50 15 74 16 72 31 50 23 28 31z" fill="#d9402b"/><path d="M75 80V58" stroke="#8a5a2b" stroke-width="5"/><rect x="64" y="44" width="25" height="16" rx="4" fill="#f5b301"/><path d="M64 52h25" stroke="#c98300" stroke-width="2"/>`,
    jurojin: `<path d="M80 92V22q-1-10 9-7" fill="none" stroke="#8a5a2b" stroke-width="5" stroke-linecap="round"/><rect x="82" y="26" width="9" height="16" rx="2" fill="#fff" stroke="#d9402b" stroke-width="2"/>
      ${robe('#9a5a2c', '#7a431c', '#fff')}${face()}${beard}<path d="M33 30Q32 14 50 13 68 14 67 30z" fill="#7a4fb0"/><path d="M29 30h42" stroke="#5b3690" stroke-width="5" stroke-linecap="round"/>`,
    ebisu: `<path d="M76 88 90 12" stroke="#8a5a2b" stroke-width="4" stroke-linecap="round"/><path d="M90 12q6 20 0 34" fill="none" stroke="#fff" stroke-width="1.600"/>${robe('#0f9cb8', '#0a7890', '#f5b301')}${face()}
      <path d="M32 29Q34 20 44 22L50 6 58 22Q67 20 68 29 50 22 32 29z" fill="${INK}"/><path d="M4 72Q12 58 28 66L38 59 36 79 28 76Q12 86 4 72z" fill="#e0342e"/><circle cx="12" cy="70" r="2.400" fill="#fff"/><path d="M20 66q3 6 0 11" fill="none" stroke="#fff" stroke-width="1.800"/>`,
    hotei: `<path d="M56 92Q54 50 80 48 98 56 93 92z" fill="#fff6e0"/><path d="M70 52q9 5 18 0" fill="none" stroke="#c98300" stroke-width="3"/><path d="M22 90Q16 58 48 56 80 58 74 90z" fill="#f06a1f"/><path d="M33 68Q48 56 63 68 68 90 48 91 28 90 33 68z" fill="#ffe0c2"/><circle cx="48" cy="80" r="2" fill="#c98a6a"/>
      ${face()}<path d="M33 31Q40 20 50 21 60 20 67 31" fill="none" stroke="#e3b896" stroke-width="3"/><circle cx="30" cy="42" r="5" fill="#ffe0c2"/><circle cx="70" cy="42" r="5" fill="#ffe0c2"/>`,
    benzaiten: `<path d="M20 62Q8 30 34 22M80 62Q92 30 66 22" fill="none" stroke="#9fd8f0" stroke-width="6" stroke-linecap="round"/><path d="M30 46Q26 16 50 16 74 16 70 46 66 60 50 58 34 60 30 46z" fill="${INK}"/>
      ${robe('#e45bb0', '#bd3488', '#f5b301')}${face('#fff0e2')}<path d="M32 34Q38 22 50 25 62 22 68 34 60 28 50 31 40 28 32 34z" fill="${INK}"/><circle cx="50" cy="14" r="8" fill="${INK}"/><path d="M40 20 44 10 50 17 56 10 60 20z" fill="#f5b301"/>
      <g transform="rotate(-38 54 76)"><ellipse cx="46" cy="76" rx="15" ry="10" fill="#b5652b"/><path d="M58 76h28" stroke="#7a3f17" stroke-width="5"/><path d="M38 76h46" stroke="#fff" stroke-width="1.400"/></g>`,
    fukurokuju: `<path d="M20 92V34" stroke="#8a5a2b" stroke-width="5" stroke-linecap="round"/><circle cx="20" cy="31" r="6" fill="#f5b301"/>${robe('#2f9e5b', '#22784a', '#f5b301')}<path d="M32 38Q28 2 50 2 72 2 68 38z" fill="#ffe0c2"/><path d="M43 14q7-4 14 0M42 21q8-4 16 0" fill="none" stroke="#e3b896" stroke-width="2"/>${face()}${beard}
      <path d="M72 78q10-12 20-2-8 8-20 2z" fill="#f5b301"/>`,
    bishamon: `<path d="M83 92V14" stroke="#8a5a2b" stroke-width="4.500"/><path d="M83 2 90 18 83 24 76 18z" fill="#d6dcec"/><path d="M76 25h14" stroke="#d9402b" stroke-width="4"/>${robe('#4a55c9', '#353e9e', '#f5b301')}<path d="M36 64h28M34 84h32" stroke="#aeb6f2" stroke-width="3"/><path d="M27 60q8-7 14 0l-4 11q-8 0-10-11z" fill="#353e9e"/>${face()}
      <path d="M38 34l8 3M62 34l-8 3" stroke="${INK}" stroke-width="2.800" stroke-linecap="round"/><path d="M29 34Q28 15 50 14 72 15 71 34L64 29H36z" fill="#4a55c9"/><path d="M50 3l5 14H45z" fill="#d9402b"/><path d="M34 27h32" stroke="#f5b301" stroke-width="4"/>
      <path d="M8 72h16l-2-6H10zM10 66l6-9 6 9z" fill="#f5b301"/>`,
  };
  const shadow = '<ellipse cx="50" cy="91" rx="29" ry="6" fill="#2b2140" opacity=".22"/>';
  const god = (id) => shadow + GOD[id];
  const icon = (id) => `<svg viewBox="0 0 100 100" aria-hidden="true">${god(id)}</svg>`;

  const pauper = `${shadow}<path d="M32 90Q28 60 50 58 72 60 68 90L62 84 56 91 50 84 44 91 38 84z" fill="#7d7690"/><circle cx="50" cy="42" r="18" fill="#c9c5d6"/><path d="M32 40Q30 18 50 20 70 18 68 40 62 27 55 33 48 24 42 33 37 28 32 40z" fill="#4c4560"/>
    <path d="M41 42h6M53 42h6M44 53q6-5 12 0" fill="none" stroke="#2b2140" stroke-width="2.600" stroke-linecap="round"/><path d="M74 60q9 6 6 26" fill="none" stroke="#a9a3bb" stroke-width="3"/><path d="M66 56 84 50 88 64 70 68z" fill="#a99a72"/><path d="M69 59l16-5M70 64l16-5" stroke="#7d7050" stroke-width="1.500"/>`;

  // 住人は頭まわりと持ち物で描き分ける（顔の中心は 50,74）
  const hair = `<path d="M37 72Q37 60 50 60 63 60 63 72 56 65 50 66 44 65 37 72z" fill="${INK}"/>`;
  const WORN = {
    poor: `${hair}<path d="M39 64l6-2v5l-5 1z" fill="#a99a72"/><path d="M35 90h12v-5H35z" fill="#a99a72"/>`,
    merchant: `${hair}<path d="M37 67h26l-2-6Q50 55 39 61z" fill="#eda400"/><path d="M60 81h14v9H60z" fill="#8a5a2b"/><path d="M62 85.500h10" stroke="#fff" stroke-width="1.500" stroke-dasharray="2 1.500"/>`,
    fisher: '<path d="M30 68 50 54 70 68z" fill="#d9b565"/><path d="M36 64h28" stroke="#a8842f" stroke-width="1.500"/><path d="M58 86q7-6 13 0l5-4v8l-5-4q-6 6-13 0z" fill="#0f9cb8"/>',
    samurai: `${hair}<path d="M46 62q-1-9 9-8l1 5q-5 0-5 4z" fill="${INK}"/><path d="M66 90 77 62" stroke="#c7cede" stroke-width="3.500"/><path d="M66 81l9 4" stroke="#eda400" stroke-width="3"/>`,
    villager: '<path d="M36 69Q38 59 50 59 62 59 64 69z" fill="#fff"/><path d="M36 69h28" stroke="#4a45b8" stroke-width="3.500"/><path d="M63 66l7 5-6 1z" fill="#fff"/>',
    musician: `${hair}<circle cx="37" cy="69" r="4" fill="#d63c9b"/><path d="M56 92 74 66" stroke="#7a3f17" stroke-width="3.500"/><rect x="50" y="82" width="15" height="11" rx="3" fill="#fff" stroke="#7a3f17" stroke-width="2"/>`,
    artisan: '<path d="M37 72Q37 60 50 60 63 60 63 72 56 66 50 67 44 66 37 72z" fill="#5a3a22"/><path d="M37 68q13-6 26 0" fill="none" stroke="#fff" stroke-width="4"/><path d="M69 91V70" stroke="#8a5a2b" stroke-width="3.500"/><path d="M62 66h15v7H62z" fill="#8790a6"/>',
    sick: `${hair}<path d="M38 68q12-5 24 0l-1 5q-11-4-22 0z" fill="#9fdcf0"/>`,
    elder: '<path d="M37 74Q36 62 43 64 37 60 50 60 63 60 57 64 64 62 63 74 60 68 50 66 40 68 37 74z" fill="#fff"/><path d="M42 83q8 4 16 0l-8 10z" fill="#fff"/><path d="M72 92V74q0-5-5-4" fill="none" stroke="#8a5a2b" stroke-width="3"/>',
    family: `${hair}<circle cx="37" cy="84" r="7.500" fill="#ffd3ae"/><path d="M29.500 83q0-7 7.500-7t7.500 7q-7-4-15 0z" fill="#5a3a22"/><path d="M34 86h1M39 86h1" stroke="${INK}" stroke-width="2" stroke-linecap="round"/>`,
  };
  // 店や仕事場の目印
  const SIGN = {
    merchant: '<path d="M30 56h40v10l-7-3-7 3-6-3-6 3-7-3-7 3z" fill="#eda400"/>',
    fisher: '<path d="M20 62q4-4 8 0v14q-4 4-8 0z" fill="#0f9cb8"/>',
    samurai: '<path d="M20 58h8v18h-8z" fill="#4a45b8"/><circle cx="24" cy="67" r="2.500" fill="#fff"/>',
    artisan: '<path d="M19 60h10v8H19z" fill="#d63c9b"/>',
    musician: '<path d="M19 60h10v8H19z" fill="#d63c9b"/>',
  };
  // 家。色は CSS クラスで切り替えるので、幸せになっても描き直さない。
  const house = (who) => `<path d="M12 92h76v3H12z" fill="#2b2140" opacity=".2"/><path class="wall" d="M17 46h66v46H17z"/><path class="shade" d="M70 46h13v46H70z"/>
      <path class="roof" d="M4 50Q18 42 26 24H74Q82 42 96 50z"/><path class="eave" d="M4 50h92v5H4z"/><path class="ridge" d="M23 20h54v6H23z"/>
      <path class="room" d="M32 58h36v34H32z"/>${SIGN[who] || ''}<circle cx="50" cy="74" r="13" fill="#ffe0c2"/>${WORN[who]}
      <path class="sad" d="M43 75h4M53 75h4M46 82q4-4 8 0" fill="none" stroke="${INK}" stroke-width="2.200" stroke-linecap="round"/>
      <path class="glad" d="M42 76q2.500-4 5 0M53 76q2.500-4 5 0M45 79q5 6 10 0z" fill="none" stroke="${INK}" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round"/>`;
  const treasure = '<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M20 3 36 15 29 36H11L4 15z" fill="#eda400"/><path d="M20 3 27 15 20 36 13 15z" fill="#ffd75e"/><path d="M4 15h32" stroke="#fff" stroke-width="2"/></svg>';
  const tree = '<ellipse cx="50" cy="88" rx="26" ry="6" fill="#2b2140" opacity=".18"/><path d="M47 90Q44 66 50 44L56 90z" fill="#8a5a2b"/><path d="M20 66q2-14 16-13 2-14 16-12 16-2 16 12 14 0 12 13-14 7-30 5-18 3-30-5z" fill="#1f7a55"/><path d="M30 42q2-14 20-15 18 1 20 15-20 8-40 0z" fill="#2c9a68"/>';
  const pond = '<rect x="3" y="3" width="94" height="94" rx="20" fill="#3f9bd8"/><path d="M18 36q8-7 16 0t16 0M46 66q8-7 16 0t16 0" fill="none" stroke="#bfe6fa" stroke-width="4" stroke-linecap="round"/>';

  // 宝船（タイトルと結果で使う）。viewBox 600×400
  const ship = (gods) => {
    const at = (i) => 300 + (i - (gods.length - 1) / 2) * 58;
    return `<path d="M296 40h9v250h-9z" fill="#8a5a2b"/><path d="M180 58Q300 34 420 58 444 140 420 222 300 200 180 222 156 140 180 58z" fill="#fff"/><path d="M330 47Q380 50 420 58 444 140 420 222 380 208 330 209 356 130 330 47z" fill="#f3dfe0"/>
      <path d="M172 52h256" stroke="#8a5a2b" stroke-width="9" stroke-linecap="round"/><circle cx="300" cy="128" r="50" fill="#e0342e"/><g transform="translate(300 128) scale(2.700)">${MARK.wealth}</g>
      ${gods.map((g, i) => `<g transform="translate(${at(i) - 47} ${206 - (i % 2) * 14}) scale(.94)">${GOD[g]}</g>`).join('')}
      <path d="M40 252Q64 296 110 292H490Q540 290 566 232 572 330 486 366H132Q58 346 40 252z" fill="#c9252b"/><path d="M96 326H524Q508 352 486 366H132Q108 352 96 326z" fill="#8f1722"/><path d="M70 300Q90 308 110 306H490Q530 304 552 280" fill="none" stroke="#f5b301" stroke-width="8"/>
      ${[150, 225, 300, 375, 450].map((x) => `<circle cx="${x}" cy="330" r="10" fill="#f5b301"/>`).join('')}`;
  };

  const seaRow = (y, fill, line, off) => `<g transform="translate(${off} ${y})"><path d="M-2480 20${'q40-34 80 0'.repeat(77)}V400H-2480z" fill="${fill}"/><path d="M-2480 20${'q40-34 80 0'.repeat(77)}" fill="none" stroke="${line}" stroke-width="5"/></g>`;
  // 枠には太陽と船だけを収め、空と海は枠の外まで描く（はみ出して画面いっぱいに広がる）
  const poster = (gods) => `<svg viewBox="270 195 660 575" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
    <defs><linearGradient id="sky" x2="0" y2="1"><stop stop-color="#1b4fa3"/><stop offset=".45" stop-color="#7fb7e3"/><stop offset=".72" stop-color="#ffd9c4"/></linearGradient></defs>
    <path d="M-2400-3000h6000V800h-6000z" fill="#1b4fa3"/><path d="M-2400 150h6000v650h-6000z" fill="url(#sky)"/><circle cx="600" cy="400" r="190" fill="#e8362f"/>
    <path d="M150 640Q420 560 530 372 600 352 670 372 780 560 1050 640z" fill="#2c5fae"/><path d="M468 460Q506 416 530 372 600 352 670 372 694 416 732 460L690 442 660 476 622 440 584 480 546 444 512 474z" fill="#fff"/>
    <path d="M235 300q20-34 56-22 22-30 58-8 40-4 42 30zM815 225q20-34 56-22 22-30 58-8 40-4 42 30z" fill="#fff"/>
    ${seaRow(600, '#2f7fc4', '#a9d8f2', -20)}<g class="bob"><g transform="translate(270 345) scale(1.100)">${ship(gods)}</g></g>${seaRow(690, '#1c5fa8', '#7cbce6', 20)}${seaRow(745, '#123f7d', '#4e93cc', -10)}</svg>`;

  // 神様の届く範囲の小さな図（5×5 の目）
  const rangeMap = (range, color) => {
    let s = '';
    for (let y = -2; y <= 2; y++) for (let x = -2; x <= 2; x++) {
      const me = !x && !y;
      s += `<rect x="${(x + 2) * 12 + 1}" y="${(y + 2) * 12 + 1}" width="10" height="10" rx="2.500" fill="${me ? '#e0342e' : range(x, y) ? color : '#d9dfee'}"/>`;
    }
    return `<svg viewBox="0 0 60 60" aria-hidden="true">${s}</svg>`;
  };

  const finger = '<path d="M12 4q8-8 14 0l14 24q4-6 9-2 5-3 8 2 7-1 8 6l3 18q1 16-14 20-14 4-22-6L10 44q-3-7 5-8l8 5L10 14q-2-6 2-10z" fill="#fff" stroke="#2b2140" stroke-width="4" stroke-linejoin="round"/>';

  root.Art = { finger, COLORS, WISH, treasure, badge, god, icon, pauper, house, tree, pond, ship, poster, rangeMap };
})(window);
