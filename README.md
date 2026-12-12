# KazuTube for LINK BASE — Render edition

Render Static Site 用の公開リポジトリです。GAS版（morigu812-svg/siatube）は変更しません。

## Deploy

Render の New > Blueprint でこのリポジトリの main を接続すると、render.yaml の設定を利用できます。

手動で Static Site を作成する場合:

- Branch: main
- Build Command: node scripts/check-build.cjs
- Publish Directory: public
- Redirects/Rewrites: Rewrite `/*` → `/index.html`

静的サイトのため Start Command や PORT、サーバー側の API キーは不要です。動画や検索は既存の公開ビルドと同じ API に依存し、配信元の視聴許可や通信制限はそのまま適用されます。既存の診断・更新処理も残ります。GAS版のブラウザー内履歴や設定は別オリジン間では自動共有されません。

## Source

- Upstream: https://github.com/morigu812-svg/siatube
- Source commit: 887b3a9231fdfa6ec56df36a9cadac4f20031249
- Upstream release: 2.2.102
- License: MIT (see LICENSE)

公開用 HTML / JS / CSS をこのリポジトリに保存します。Render のビルドはファイルの整合性を確認します。上流の更新を固定配信ファイルに取り込む場合は、対応する HTML・アセット・バージョンをセットで更新してください。ブラウザー側の既存更新機能は維持します。
