# アドベントカレンダー 🗓️

12月1日から25日まで、毎日ひとつ扉をあけるアドベントカレンダーです。扉の中にはクリスマスの豆知識と、今日のちいさなミッション。

公開URL: https://xmas-advent.naokiondawork.workers.dev

## できること

- 日本時間の日付で、その日までの扉があけられます（12月以外はぜんぶあけられます）
- あけた扉はこの端末に保存（localStorage）
- 豆知識はシェアできます

スマホ・パソコンのどちらでも遊べます。ビルド不要の静的サイト（HTML / CSS / JavaScript）です。

## ローカルで動かす

```bash
npm install
npm run dev
```

または `public/` をそのまま静的サーバーで開いても動きます。

## デプロイ

Cloudflare Workers（静的アセット）に GitHub 連携でデプロイしています。`main` に push すると自動で反映されます。

- ビルドコマンド：なし
- デプロイコマンド：`npx wrangler deploy`

## OGP画像

`public/og.png` は `tools/og.html` をヘッドレス Chrome で 1200×630 に撮影したものです（ローカルサーバー経由で開いてください）。
