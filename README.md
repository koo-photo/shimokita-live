# シモキタ ライブナビ

下北沢のライブハウスのインディーズライブ情報サイト（https://shimokita-live.com）。運営：カメラマンこうへい（@_koo_photo_）。

## 仕組み
- `data_src.js` … 会場（V）と公演（E）のデータ。毎週ここに公演を追記する
- `node build.js` … `events.json` を作る（ジャンル推定・新着・人気の印も付ける）
- `BASE_URL=https://shimokita-live.com OUT_DIR=docs node static.js` … 公開用のサイト一式を `docs/` に書き出す（公演・会場ページ、sitemap.xml など）
- GitHub Pages は `main` ブランチの `/docs` を公開している

## 更新手順
```
node build.js && BASE_URL=https://shimokita-live.com OUT_DIR=docs node static.js
git add -A && git commit -m "週次更新" && git push
```
