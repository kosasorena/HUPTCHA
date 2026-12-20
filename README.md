<!-- path: huptcha/README.md -->
# HUPTCHA

AIエージェント・Bot対策を想定したハイブリッドCAPTCHAの公開側リポジトリ（ドキュメント・埋め込みクライアント用）。

## 役割分担
- **Cloudflare Pages（Docs）**: 導入ガイド・デモ・埋め込み例を配信
- **Cloudflare Workers（`https://huptcha-api.workers.dev`）**: チャレンジ発行・検証・スコアリング・トークン判定を担当（ソース/ファイル直取得は非公開・遮断）

## 埋め込み例
```html
<link rel="stylesheet" href="[https://huptcha-api.workers.dev/api/style.css](https://huptcha-api.workers.dev/api/style.css)">
<div class="huptcha" data-version="v1" data-sitekey="pub_xxx"></div>
<script src="[https://huptcha-api.workers.dev/api/v1.js](https://huptcha-api.workers.dev/api/v1.js)" async defer></script>
