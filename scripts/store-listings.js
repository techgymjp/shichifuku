// docs/store/listings/<言語コード>.txt を確かめて listings.json にまとめる:  node scripts/store-listings.js
const fs = require('fs'), path = require('path');
const { TEXT } = require('../js/i18n.js');
const dir = path.join(__dirname, '../docs/store/listings');
// Google Play の言語コード → ゲームの言語
const LANGS = { 'ja-JP': 'ja', 'en-US': 'en', 'es-ES': 'es', 'pt-BR': 'pt', 'de-DE': 'de', 'fr-FR': 'fr', 'it-IT': 'it', 'ko-KR': 'ko', 'zh-TW': 'zh-Hant', id: 'id', 'ru-RU': 'ru', vi: 'vi', 'tr-TR': 'tr', th: 'th', ar: 'ar', 'hi-IN': 'hi', 'bn-BD': 'bn', ur: 'ur', sw: 'sw', 'ta-IN': 'ta' };
const read = (code) => {
  const [title, short, heads, ...rest] = fs.readFileSync(path.join(dir, code + '.txt'), 'utf8').split('\n');
  return { title, short, heads: heads.replace(/^@/, '').split('|'), full: rest.join('\n').trim() };
};
module.exports = { LANGS, read };
if (require.main === module) {
  const out = {}, bad = [];
  for (const [code, lang] of Object.entries(LANGS)) {
    const x = read(code), T = TEXT[lang], n = (s) => [...s].length;
    if (n(x.title) > 30) bad.push(`${code} アプリ名 ${n(x.title)}字`);
    if (n(x.short) > 80) bad.push(`${code} 簡単な説明 ${n(x.short)}字`);
    if (n(x.full) < 3000 || n(x.full) > 4000) bad.push(`${code} 詳しい説明 ${n(x.full)}字`);
    if (x.heads.length !== 6) bad.push(`${code} 見出し ${x.heads.length}個`);
    // 神様の名前とコンボの名前は、その言語のゲーム内の表記とそろえる
    const low = x.full.toLowerCase(), fever = T.fever.replace(/[!¡\uff01]/g, '').trim();
    for (const w of [...T.gods.split('|'), fever]) if (!low.includes(w.toLowerCase())) bad.push(`${code} ゲーム内の言葉がない: ${w}`);
    if (/無料|No\.? ?1|\bfree\b|kostenlos|gratuit|gratis|бесплатн/i.test(x.title + x.short + x.heads)) bad.push(`${code} 使えない宣伝の言葉`);
    out[code] = { title: x.title, short: x.short, full: x.full };
    console.log(code, n(x.title), n(x.short), n(x.full));
  }
  if (bad.length) { console.error(bad.join('\n')); process.exit(1); }
  fs.writeFileSync(path.join(dir, 'listings.json'), JSON.stringify(out, null, 1) + '\n');
}
