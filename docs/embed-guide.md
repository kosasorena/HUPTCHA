### HUPTCHA 導入・連携ガイド（公開ドキュメント概要）

判定の重み付け、閾値、救済条件、偽装フラグ、署名鍵などの検出ロジックは非公開の Cloudflare Workers（`[https://huptcha-api.workers.dev](https://huptcha-api.workers.dev)`）側に閉じ込め、公開リポジトリやクライアント配信物には含めない前提です。

### 配信エンドポイント

* **GET `/api/style.css`**: v1 / v2 共通の外枠・レイアウト用 CSS
* **GET `/api/v1.js`**: 動画ベースのチャレンジ UI と計測クライアント（v1、行動4シグナルなし）
* **GET `/api/v2.js`**: 動画ベース＋行動シグナル連携クライアント（v2、救済・緩和判定は Workers 側）
* **POST `/api/challenge`**: 短命 nonce とチャレンジ識別子の発行
* **POST `/api/verify`**: テレメトリ検証と合否トークン発行

### HTML への埋め込み方

* **v1（動画＋巻き戻し・停止・タイミング検証）**: `style.css` と `v1.js` を読み込み、`div.huptcha` に `data-version="v1"`、`data-sitekey="pub_xxx"`、`data-callback="onHuptchaVerified"` を指定します。
* **v2（動画＋行動シグナル統合版）**: 同じ構成で `data-version="v2"` と `v2.js` に切り替えます。
* **注意点**: `data-sitekey` には公開識別子のみを置き、シークレットキーは HTML/JS に書きません。DOM 属性やクライアント状態だけで送信可否を確定させないでください。

### CSP の目安

`default-src 'self'` を基本とし、`script-src`、`style-src`、`connect-src`、`media-src` に `[https://huptcha-api.workers.dev](https://huptcha-api.workers.dev)` を許可します（`media-src` は `blob:` も許容）。`frame-ancestors` は `'self'` に制限します。

### ファイル取得遮断とオリジン制御

* Workers 側は内部モジュール、ビルド成果物、検証フィクスチャ、設定ファイルの直接取得を `403` / `404` で拒否します。
* サイトキーごとの許可オリジン照合と、レート制限・WAF を組み合わせて連続取得を抑止します。

### バックエンドでの最終検証

1. フォーム送信や API 呼び出し時に `huptcha_token` を受け取ります。
2. サーバー側から `[https://huptcha-api.workers.dev/api/verify](https://huptcha-api.workers.dev/api/verify)`（または中継プロキシ）へ `sitekey`、`token`、`expected_hostname` を送って照会します。
3. `success`、`challenge_ts`、`hostname` が期待値と一致する場合のみ本処理を通し、失敗や期限切れは再試行へ誘導します。

### 公開前チェック

* v1 / v2 でフォーム側のトークン受け取り名が揃っているか
* モバイル表示でウィジェットが切れていないか
* CORS 許可リストに本番・ステージングのドメインが入っているか
* 公開リポジトリや PR 差分に秘密鍵、内部スコア定数、未公開パスが混ざっていないか
