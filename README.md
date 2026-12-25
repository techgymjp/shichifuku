# 七福神の福配り

七福神を町に呼び、限られた手数で全員を幸せにするパズルゲーム。
https://techgymjp.github.io/shichifuku/

Web 版はビルド不要の静的サイトです。`main` のルートをそのまま GitHub Pages で公開します。

## ルール

- 1手で「神様を空いた道へ呼ぶ」か「町にいる神様を隣へ1歩歩かせる」。着いたとき、範囲内の担当の人に福が届く
- **連鎖**: 商人が幸せになると、まわり8マスの漁師・職人にも福が届く（貧乏神に止められた分は、祓ったときに届く）
- **コンボ**: 福を届けつづけると町をまたいで続き、7連続で大フィーバー（手数+1、その町の宝物2倍）
- **幸福度**: 町ごとの初期値から始まり、100%でクリア。最短手数なら大吉（宝物3）、1手多ければ吉（宝物1）
- **強化**: 宝物で神様を Lv2（範囲が広がる）、Lv3（1手で2歩）にする。強化しなくても全部の町が解ける

| 神様 | 福 | 対象 | 範囲 |
|---|---|---|---|
| 大黒天 | 金運・財運 | 貧しい人、商人 | まわり8マス |
| 恵比寿 | 商売繁盛・豊漁 | 漁師 | よこ一列 |
| 毘沙門天 | 勝負運・厄除け | 武士、村人（貧乏神も祓う） | 上下左右2マス |
| 弁財天 | 芸術・才能 | 音楽家、職人 | ななめ2マス |
| 福禄寿 | 健康・幸福 | 病人、お年寄り | 上下左右の隣 |
| 寿老人 | 長寿・健康 | お年寄り | たて一列 |
| 布袋 | 笑顔・家庭円満 | 悩んでいる家族 | まわり8マス |

## ファイル

- `js/core.js` ルール、最短手順のソルバー、町の生成（画面に依存しない）
- `js/stages.js` 本編60町（`node tools/make-stages.js` で生成。番号を付けるとその町だけ作り直す）
- `js/ads.js` アプリの広告（Web 版では何もしない）
- `js/i18n.js` 20言語の文章 / `js/art.js` SVG の絵 / `js/sound.js` 起動時に合成する音 / `js/game.js` 画面と操作

## Android アプリ

[Capacitor](https://capacitorjs.com/) でゲームを同梱しています（オフラインで遊べます）。アプリ ID は `jp.techgym.shichifuku`、縦画面固定です。

- 動作確認用 APK のページ: https://github.com/techgymjp/shichifuku/releases/tag/android-latest
- APK 直接: https://github.com/techgymjp/shichifuku/releases/latest/download/shichifuku.apk

<img src="docs/apk-qr.png" alt="APK ページの QR コード" width="180">

`main` に push すると `.github/workflows/android.yml` が APK を作り、上のページに載せます。Secrets にアップロード鍵の 4 つ（`ANDROID_KEYSTORE_BASE64`、`ANDROID_KEYSTORE_PASSWORD`、`ANDROID_KEY_ALIAS`、`ANDROID_KEY_PASSWORD`）があれば、Google Play 用の AAB も Artifact（`shichifuku-release-aab`）に出します。

### 広告（アプリだけ。Web 版には出ない）

| 種類 | 場面 |
|---|---|
| バナー | タイトル、遊び方、ポーズ、結果 |
| 全画面 | 町を始めるとき、遊び方からタイトルへ戻るとき、ポーズからの再開・町えらび、結果からの次の町・やり直す・町えらび |
| リワード | 手数が尽き、あと1手あれば解けるときに「広告を見て1手ふやす」（1つの町で1回） |

APK は常に Google のテスト広告です。AAB だけ `ADMOB_MODE=production` で本番広告になります。本番の広告ユニット ID は `js/ads.js` の `UNITS.production`（空の種類は出ない）、AdMob のアプリ ID は `android/app/src/main/res/values/strings.xml` の `admob_app_id` です。

アイコンは `node scripts/make-icons.js`、ストア用の画像（20言語）は `node scripts/store-shots.js [言語コード…]` で作り直せます。掲載文は `docs/store/listings/<言語コード>.txt`（1行目アプリ名、2行目簡単な説明、3行目スクリーンショットの見出し、4行目から詳しい説明）を直し、`node scripts/store-listings.js` で文字数を確かめて `listings.json` にまとめます。Google Play への登録と申請は techgymjp/play-publisher の Actions で行います。

## テスト

```bash
node test/run.js      # ルール、全町が最短手数で解けること、翻訳の抜け
node test/browser.js  # 実ブラウザでの通しプレイ（Playwright が必要）
```

公開中のファイルを変えたら、`index.html` の `?v=` の番号を上げる（古い表示が端末に残るのを防ぐため）。

## ライセンス

著作権はテックジム株式会社に帰属します（All rights reserved）。許可のない複製・改変・再配布、Web サイトやアプリとしての公開・販売を禁止します。テックジムの受講生は学習目的に限り複製・改変できます。詳しくは `LICENSE` をご覧ください。
