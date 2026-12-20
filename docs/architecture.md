<!-- path: huptcha/docs/architecture.md -->
# HUPTCHA Architecture Overview

## 公開側（Cloudflare Pages / `huptcha`）
- 導入ドキュメント、埋め込みスニペット、UIプレビューのみを配信する。
- 検出アルゴリズム、重み付け、閾値、救済ルール、署名鍵は含めない。

## 非公開側（Cloudflare Workers / `huptcha-api.workers.dev`）
- チャレンジ発行、イベント検証、スコアリング、トークン発行を担当する。
- ソースコードや内部ファイルの直接取得は遮断し、許可されたメソッド・オリジン・短命 nonce のみ受け付ける。

## 配信パス
- `GET /api/style.css` : 共通スタイル
- `GET /api/v1.js`    : v1 埋め込みクライアント
- `GET /api/v2.js`    : v2 埋め込みクライアント
- `POST /api/challenge` : チャレンジ発行
- `POST /api/verify`    : 検証・判定
