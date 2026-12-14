システム名： 備品貸出管理システム（training-rental-system）
システムの概要 社内のノートPC・プロジェクターなどの備品について、総務部の管理者が貸出・返却を記録し、社員が自分の借りている備品を確認できるシステムです。これまで紙の台帳で管理していたため、「誰が何を借りているか分からない」「返却期限を過ぎても返ってこない」という問題がありました。
技術スタック： Antigravity / Node.js v24 / React（Vite）/ react-router-dom / Express / node:sqlite / express-session / Git・GitHub
ディレクトリ構成：
ai-dev-practice/
├── PROJECT_RULES.md      ← AI に渡すプロジェクトのルール
├── client/               ← React + Vite（pages/・api/client.js・components/Layout.jsx）
├── server/               ← Express + node:sqlite（index.js・db.js・seed.js・routes/・test/）
└── docs/                 ← チェックシート・AI作業ログ・テスト結果・障害管理表など

コーディング規約
- JavaScriptはES Modulesを使用する。
- DBアクセスはserver/db.jsからexportされたdbを使用する。
- SQLの値は必ずプレースホルダで渡す。
- エラー応答は詳細設計書2章の形式に従う。
- パスワードはnode:cryptoのscryptでハッシュ化する。

禁止事項
- sqlite3を使用しない。
- better-sqlite3を使用しない。
- ORMを使用しない。
- 指定外のnpmパッケージを追加しない。
- パスワードや秘密情報をコードに直接記載しない。