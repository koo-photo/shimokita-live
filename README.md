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

## 自動で作られるもの
- バンドページ `/bands/<名前>/`（出演予定・よく対バンしているバンド・音源リンク）と一覧 `/bands/`
- 今週のおすすめ3本 `/this-week/`（ビルド日から7日間）。SNS投稿用の文面は `this_week_post.txt`（サイトには載せない）
- カレンダー購読用 `/ics/bands/<名前>.ics`・`/ics/venues/<会場>.ics`（毎週の更新で新しい公演が増える）
- 「はじめてOK」の印：出演2〜4組・12時〜19時45分開始・前売3,000円以下／キャパ200人以下／着席のいずれか
- 「終電までに終わる」：開演＋1組40分（1.5〜4時間）で23時までに終わる公演（目安）

## 予習プレイリストの動画
`research/videos.tsv` に「バンド名<TAB>YouTubeの動画ID<TAB>出典」を1行ずつ追加すると、公演ページ・バンドページで動画が続けて再生される。公式チャンネルの動画だけを登録する。

## ページ構成
index.html はアプリ全体の共通テンプレート。static.js がページごとに見せるブロック（`<section id>`）を切り替えて、次のページを書き出す（保存データはどのページでも共通）。
- `/` トップ（ピックアップ・今週のおすすめ・今日のライブ・入口）
- `/schedule/` スケジュール ／ `/shindan/` おすすめ診断 ／ `/bands/` バンド ／ `/venues/` ライブハウス ／ `/guide/` はじめての方へ
- `/my/` マイリスト（検索には載せない） ／ `/listing/` 掲載・ピックアップのご相談 ／ `/about/` 製作者について
- 以前の `/#listing` などのリンクは、トップで新しいページへ自動で移動する

## 診断の精度を上げる仕組み
- `embed.js`（build.js の最後で実行）：対バンのつながりからバンドの「近さ」を学習（共起→PPMI→乱択SVDで32次元→コサイン類似度）。各バンドの近いバンド上位6組を events.json の `sim` に保存。診断の「好きなバンド」とバンドページの「近いバンド」に使う。
- `research/traits.tsv`：バンドの雰囲気タグ（`バンド名<TAB>タグ,タグ<TAB>出典URL`）。タグは loud（轟音・激しい）/ emo（エモい・胸にくる）/ dance（踊れる・ノれる）/ mellow（しっとり・聴き入る）/ pop（キャッチー）/ acoustic（弾き語り・アコースティック）/ unique（個性的・実験的）。30組以上たまると診断に「どんな雰囲気のライブがいい？」が出る。
- 診断結果の「合ってた／あまり合ってない」と、結果からチケットを開いた・行きたいリストに入れた操作を、Googleアナリティクスのイベント（quiz_complete / quiz_feedback / quiz_result_open / want_add）として送る。測定IDは build.js の `site.gaId`。空なら何も送らない。
