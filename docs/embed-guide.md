<!-- path: huptcha/docs/embed-guide.md -->
# HUPTCHA 埋め込みガイド

## 1. スクリプトとスタイルの配置
対象ページの `<head>` または送信フォーム付近に、バージョンに応じたタグを配置します。

### v1（動画＋巻き戻し/一時停止/タイミング検証）
```html
<link rel="stylesheet" href="[https://huptcha-api.workers.dev/api/style.css](https://huptcha-api.workers.dev/api/style.css)">
<div class="huptcha" data-version="v1" data-sitekey="pub_xxx"></div>
<script src="[https://huptcha-api.workers.dev/api/v1.js](https://huptcha-api.workers.dev/api/v1.js)" async defer></script>
