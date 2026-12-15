### A-2 AIに渡すルールとプロジェクトの土台を作る
- 渡したコンテキスト：PROJECT_RULES.md、基本設計書 1章
- プロンプト（要約）：PROJECT_RULES.mdとdocs/design/の基本設計書 1章を参照してください。client/vite.config.jsを確認し、ReactからExpressのAPIへ通信できるように
Viteのプロキシ設定を追加してください。
・他のファイルは変更しないでください。
・変更する前に私に確認するようにしてください。
- 採用

### A-2 AIに渡すルールとプロジェクトの土台を作る
- 渡したコンテキスト：PROJECT_RULES.md、基本設計書 1章
- プロンプト（要約）：PROJECT_RULES.mdとdocs/design/の基本設計書 1章を参照し、下記のものを作成してください。
作成するもの：server/package.json
内容："type": "module"、npm run dev（node --env-file=.env --watch index.js）、npm test（node --test）
・他のファイルは変更しないでください。
・変更する前に私に確認するようにしてください。
- 採用

### A-2 AIに渡すルールとプロジェクトの土台を作る
- 渡したコンテキスト：PROJECT_RULES.md、基本設計書 1章
- プロンプト（要約）：PROJECT_RULES.mdとdocs/design/の基本設計書 1章を参照し、下記のものを作成してください。
作成するもの：server/index.js
内容：Express（3001番）・JSON の受け取り・express-session・/api/health・共通エラーハンドラ（500 応答）
・他のファイルは変更しないでください。
・変更する前に私に確認するようにしてください。
- 採用

### A-2 AIに渡すルールとプロジェクトの土台を作る
- 渡したコンテキスト：PROJECT_RULES.md、基本設計書 1章
- プロンプト（要約）：PROJECT_RULES.mdとdocs/design/の基本設計書 1章を参照し、下記のものを作成してください。
作成するもの：server/db.js
内容：node:sqlite の DatabaseSync で接続し、PRAGMA foreign_keys = ON を設定して db を export
・他のファイルは変更しないでください。
・変更する前に私に確認するようにしてください。
- 採用

### A-2 AIに渡すルールとプロジェクトの土台を作る
- 渡したコンテキスト：PROJECT_RULES.md、基本設計書 1章
- プロンプト（要約）：PROJECT_RULES.mdとdocs/design/の基本設計書 1章を参照し、下記のものを作成してください。
作成するもの：server/.env.example
内容：SESSION_SECRET=ここに長いランダムな文字列
・他のファイルは変更しないでください。
・変更する前に私に確認するようにしてください。
- 採用

### A-2 AIに渡すルールとプロジェクトの土台を作る
- 渡したコンテキスト：PROJECT_RULES.md、基本設計書 1章
- プロンプト（要約）：PROJECT_RULES.mdとdocs/design/の基本設計書 1章を参照し、下記のものを作成してください。
作成するもの：client/
内容：Vite + React、react-router-dom、vite.config.js に /api → http://localhost:3001 のプロキシ
・他のファイルは変更しないでください。
・変更する前に私に確認するようにしてください。
- 採用

### A-2 AIに渡すルールとプロジェクトの土台を作る
- 渡したコンテキスト：PROJECT_RULES.md、基本設計書 1章、詳細設計書 2章
- プロンプト（要約）：PROJECT_RULES.mdとdocs/design/の基本設計書 1章と詳細設計書 2章を参照し、下記のものを作成してください。
作成するもの：client/src/api/client.js
内容：fetch をラップし、エラー時はdocs/design/の詳細設計書 2章の error を投げる共通関数
・他のファイルは変更しないでください。
・変更する前に私に確認するようにしてください。
- 採用

### A-2 AIに渡すルールとプロジェクトの土台を作る
- 渡したコンテキスト：PROJECT_RULES.md、基本設計書 4章
- プロンプト（要約）：PROJECT_RULES.mdとdocs/design/の基本設計書 4章を参照し、下記のものを作成してください。
作成するもの：client/src/Layout.jsx
内容：画面一覧のルーティングと共通ヘッダー（各画面は「未実装」と表示する仮のものでよい）
・他のファイルは変更しないでください。
・変更する前に私に確認するようにしてください。
- 採用

### A-2 AIに渡すルールとプロジェクトの土台を作る
- 渡したコンテキスト：PROJECT_RULES.md、client/src/Layout.jsx、基本設計書 4章
- プロンプト（要約）：PROJECT_RULES.mdとclient/src/Layout.jsxとdocs/design/の基本設計書 4章を参照し、下記のものを変更してください。
変更するもの：client/src/App.jsx
内容：画面一覧のルーティングと共通ヘッダー（各画面は「未実装」と表示する仮のものでよい）
・Layout.jsxと連携し、各URLに対応する仮画面を表示するようにしてください。
・まだ認証機能や業務処理は実装しないです。
・他のファイルは変更しないでください。
・変更する前に私に確認するようにしてください。
- 採用

### A-2 AIに渡すルールとプロジェクトの土台を作る
- 渡したコンテキスト：PROJECT_RULES.md、基本設計書 1章、詳細設計書 2章
- プロンプト（要約）：PROJECT_RULES.mdとdocs/design/の基本設計書 1章と詳細設計書 2章を参照し、下記のものを作成してください。
作成するもの：client/src/api/client.js
内容：fetch をラップし、エラー時はdocs/design/の詳細設計書 2章の error を投げる共通関数
・他のファイルは変更しないでください。
・変更する前に私に確認するようにしてください。
- 採用

採用後、エラーが発生したため、AIに指示。

- プロンプト（要約）：clientでnpm run devをするとエラーが出るので対処法を教えてください。
error when starting dev server:
  Plugin: vite:command-lock
  Error: Found another Vite dev process for this project at http://localhost:5173/ (PID 96125).
  Pass --bypass-lock to bypass this check.
      at scanCommandLocks (file:///Users/mochizukisyuuta/Downloads/ai-dev-practice/client/node_modules/vite/dist/node/cli.js:741:9)
      at Object.publish (file:///Users/mochizukisyuuta/Downloads/ai-dev-practice/client/node_modules/vite/dist/node/cli.js:808:10)
      at async BasicMinimalPluginContext.configureServer (file:///Users/mochizukisyuuta/Downloads/ai-dev-practice/client/node_modules/vite/dist/node/cli.js:852:3)
      at async applyMiddlewares (file:///Users/mochizukisyuuta/Downloads/ai-dev-practice/client/node_modules/vite/dist/node/chunks/node.js:26114:84)
      at async _createServer (file:///Users/mochizukisyuuta/Downloads/ai-dev-practice/client/node_modules/vite/dist/node/chunks/node.js:26026:3)
      at async CAC.<anonymous> (file:///Users/mochizukisyuuta/Downloads/ai-dev-practice/client/node_modules/vite/dist/node/cli.js:965:18) {
    plugin: 'vite:command-lock',
    hook: 'configureServer'
  }
- 採用
- 学んだこと：前回の動作確認のためにバックグラウンドで起動していたVite開発サーバーが稼働したままになっていたため、Vite の二重起動防止機能（vite:command-lock）が既存プロセス（PID 96125）を検知してエラーになっていたこと。

### B-1 テーブル作成とサンプルデータ
- 渡したコンテキスト：PROJECT_RULES.md、基本設計書 2章
- プロンプト（要約）：PROJECT_RULES.mdとdocs/design/の基本設計書　2章を参照し、server/db.jsに、設計書に基づくテーブル作成処理を追加してください。
【条件】
・CREATE TABLE IF NOT EXISTSを使用する
・基本設計書2章に記載された【categories（カテゴリ）】【items（備品）】【users（社員）】【loans（貸出）】の全テーブルを作成する
・カラム名、データ型、NOT NULL、UNIQUE、PRIMARY KEY、FOREIGN KEY、DEFAULTなどの制約を正確に反映する
・node:sqliteを使用する
・他のファイルは変更しないでください。
・変更する前に私に確認するようにしてください。
- 採用

### B-1 テーブル作成とサンプルデータ
- 渡したコンテキスト：PROJECT_RULES.md、基本設計書 2章
- プロンプト（要約）：PROJECT_RULES.mdとdocs/design/の基本設計書　2章を参照し、server/db.jsに、設計書に基づくテーブル作成処理を追加してください。
【条件】
・CREATE TABLE IF NOT EXISTSを使用する
・基本設計書2章に記載された【categories（カテゴリ）】【items（備品）】【users（社員）】【loans（貸出）】の全テーブルを作成する
・カラム名、データ型、NOT NULL、UNIQUE、PRIMARY KEY、FOREIGN KEY、DEFAULTなどの制約を正確に反映する
・node:sqliteを使用する
・他のファイルは変更しないでください。
・変更する前に私に確認するようにしてください。
- 採用

### B-1 テーブル作成とサンプルデータ
- プロンプト（要約）：生成されたDDLと基本設計書2章を照合したところ、以下の不一致がありました。

・items	category_id
・設計書：INTEGER NOT NULL, FOREIGN KEY → categories(id)
・生成DDL：INTEGER NOT NULL
NG(FOREIGN KEY → categories(id)漏れ)

・loans	item_id
・設計書：INTEGER NOT NULL, FOREIGN KEY → items(id)
・生成DDL：INTEGER NOT NULL
NG(FOREIGN KEY → items(id)漏れ)

・loans	user_id
・設計書：INTEGER NOT NULL, FOREIGN KEY → categories(id)
・生成DDL：INTEGER NOT NULL
NG(FOREIGN KEY → users(id)漏れ)

設計書どおりに修正してください。
ほかのテーブル・カラム・制約は変更しないでください。
変更する前に私に確認するようにしてください。
- 採用
- 学んだこと：外部キーとして記載する場合、REFERENCESと記述すること

### B-1 テーブル作成とサンプルデータ
- 渡したコンテキスト：PROJECT_RULES.md、サンプルデータ（seed.js）
- プロンプト（要約）：PROJECT_RULES.md、と下記のサンプルデータ（seed.js）を参照し、server/seed.jsを作成してください。
【条件】
・パスワードのハッシュ化はまだ実装しないので仮の文字列を使用してください。
・node seed.js を2回続けて実行しても同じ件数になるようにしてください。
・他のファイルは変更しないでください。
・変更する前に私に確認するようにしてください。

サンプルデータ（seed.js）
【テーブル：内容】
categories：ノートPC・モニター・プロジェクター・その他 の4件
items：12件（各カテゴリ3件）。うち lent 3件、retired 1件、残りは available
users：管理者1名、一般社員3名（初期パスワードは自分で決め、ハッシュ化して保存。値はリポジトリに書かない）
loans：貸出中3件（うち1件は返却予定日が昨日＝延滞、1件は今日）、返却済み2件
・実行するたびにテーブルの中身を消して入れ直す（何度実行しても同じ状態になる）
・日付は seed.js の実行日を基準に計算する
- 採用


### B-2 備品一覧API
- 渡したコンテキスト：PROJECT_RULES.md、基本設計書 3章、seed.js、db.js
- プロンプト（要約）：このプロジェクトのルールについて、PROJECT_RULES.mdと基本設計書　3章とserver/seed.jsとserver/db.jsを参照してください。
【役割】
あなたはシステムの開発担当です。
【目的】
GET /api/categories の実装を行ってください。
【条件】
・権限チェックはまだ追加しないでください。
・対象外のAPIや他のファイルは変更しないでください。
・変更する前に私に確認するようにしてください。
- 自分で確認したこと：http://localhost:3001/api/categories → OK
- 採用

### B-2 備品一覧API
- 渡したコンテキスト：PROJECT_RULES.md、基本設計書 3章、詳細設計書　4章、seed.js、db.js、index.js、routes/categories.js
- プロンプト（要約）：このプロジェクトのルールについて、PROJECT_RULES.mdと基本設計書　3章と詳細設計書　4章とserver/seed.jsとserver/db.jsとserver/index.jsとserver/routes/categories.jsを参照してください。
【役割】
あなたはシステムの開発担当です。
【目的】
GET /api/items の実装を行ってください。
【条件】
・retired（廃棄済み）を除いた全件を取得してください。
・検索機能はまだ追加しないでください。
・権限チェックはまだ追加しないでください。
・対象外のAPIや他のファイルは変更しないでください。
・変更する前に私に確認するようにしてください。
- 自分で確認したこと：http://localhost:3001/api/items → OK
- 採用

### B-2 備品一覧API
- 渡したコンテキスト：PROJECT_RULES.md、基本設計書、seed.js、db.js、index.js、routes/items.js
- プロンプト（要約）：このプロジェクトのルールについて、PROJECT_RULES.mdと基本設計書とserver/seed.jsとserver/db.jsとserver/index.jsとserver/routes/items.jsを参照してください。
【役割】
あなたはシステムの開発担当です。
【目的】
GET /api/items/:id の実装を行ってください。
【条件】
・権限チェックはまだ追加しないでください。
・対象外のAPIや他のファイルは変更しないでください。
・変更する前に私に確認するようにしてください。
- 自分で確認したこと：プレースホルダ → OK
- 採用

### B-2 備品一覧API
- 渡したコンテキスト：PROJECT_RULES.md、基本設計書、詳細設計書、seed.js、db.js、index.js、routes/items.js
- プロンプト（要約）：このプロジェクトのルールについて、PROJECT_RULES.mdと基本設計書と詳細設計書とserver/seed.jsとserver/db.jsとserver/index.jsとserver/routes/items.jsを参照してください。
【役割】
あなたはシステムの開発担当です。
【目的】
POST /api/items（備品登録）の実装を行ってください。
【条件】
・入力チェックとエラー応答の共通化は後に追加します。
・権限チェックはまだ追加しないでください。
・対象外のAPIや他のファイルは変更しないでください。
・変更する前に私に確認するようにしてください。
- 自分で確認したこと：動作確認用のデータを登録　→ OK
- 採用

### B-2 備品一覧API
- 渡したコンテキスト：PROJECT_RULES.md、基本設計書、詳細設計書、seed.js、db.js、index.js、routes/items.js
- プロンプト（要約）：このプロジェクトのルールについて、PROJECT_RULES.mdと基本設計書と詳細設計書とserver/seed.jsとserver/db.jsとserver/index.jsとserver/routes/items.jsを参照してください。
【役割】
あなたはシステムの開発担当です。
【目的】
PUT /api/items/:id（備品更新）の実装を行ってください。
【条件】
・更新対象はname・category_id・noteです。
・入力チェックとエラー応答の共通化は後に追加します。
・権限チェックはまだ追加しないでください。
・対象外のAPIや他のファイルは変更しないでください。
・変更する前に私に確認するようにしてください。
- 自分で確認したこと：動作確認用のデータ更新　→ OK
- 採用

### B-2 備品一覧API
- 渡したコンテキスト：PROJECT_RULES.md、基本設計書、詳細設計書、seed.js、db.js、index.js、routes/items.js
- プロンプト（要約）：このプロジェクトのルールについて、PROJECT_RULES.mdと基本設計書と詳細設計書とserver/seed.jsとserver/db.jsとserver/index.jsとserver/routes/items.jsを参照してください。
【役割】
あなたはシステムの開発担当です。
【目的】
DELETE /api/items/:id（備品の廃棄）の実装を行ってください。
【条件】
・備品レコード自体は削除せず、statusをretiredに変更してください。
・入力チェックとエラー応答の共通化は後に追加します。
・権限チェックはまだ追加しないでください。
・対象外のAPIや他のファイルは変更しないでください。
・変更する前に私に確認するようにしてください。
- 自分で確認したこと：動作確認用のデータ更新　→ OK
- 採用

### B-2 備品一覧API
- 渡したコンテキスト：PROJECT_RULES.md、基本設計書、詳細設計書、index.js、routes/items.js
- プロンプト（要約）：このプロジェクトのルールについて、PROJECT_RULES.mdと基本設計書と詳細設計書ととserver/index.jsとserver/routes/items.jsを参照してください。
【役割】
あなたはシステムの開発担当です。
【目的】
入力チェックとエラー応答の共通化（例：AppError クラスとエラーハンドラ）を作成してください
【条件】
・権限チェックはまだ追加しないでください。
・対象外のAPIや他のファイルは変更しないでください。
・変更する前に私に確認するようにしてください。
- 採用