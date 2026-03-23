# 📝 Todo アプリ ハンズオン

ユーザー管理とTodo管理ができるシンプルなWebアプリを作るハンズオンです。

## 構成

```
first_todos/
├── docker-compose.yml   # PostgreSQL の Docker 設定
├── backend/             # Node.js + TypeScript バックエンド
│   ├── src/
│   │   ├── index.ts           # サーバーのエントリーポイント
│   │   ├── db/
│   │   │   └── client.ts      # DB接続・初期化（実装済み）
│   │   └── routes/
│   │       ├── users.ts       # ユーザーAPI（一部未実装）
│   │       └── todos.ts       # TodoAPI（一部未実装）
└── frontend/            # HTML/CSS/JavaScript フロントエンド
    ├── index.html
    ├── style.css
    └── app.js           # フロントエンドロジック（一部未実装）
```

## 🚀 起動方法（MVP: 1台のPC）

### ステップ1: PostgreSQLを起動する

```bash
# プロジェクトのルートディレクトリで実行
docker compose up -d
```

### ステップ2: バックエンドの準備

```bash
cd backend

# .envファイルの作成
cp .env.example .env  # または手動で .env を作成（内容は .env.example を参照）

# 依存パッケージのインストール
npm install

# バックエンドサーバーの起動
npm run dev
```

`✅ データベースの初期化が完了しました` と表示されれば成功です。

### ステップ3: フロントエンドを開く

`frontend/index.html` をブラウザで開きます。

VS Codeの場合、**Live Server** 拡張機能を使うと便利です：
1. `index.html` を右クリック
2. 「Open with Live Server」をクリック

---

## 🌐 LAN接続（2台のPC）

バックエンドPCとフロントエンドPCを分けた場合の設定です。

### バックエンドPC側

1. 上記の「ステップ1」「ステップ2」を実行する
2. このPCのIPアドレスを確認する：
   - Mac: `ifconfig | grep "inet " | grep -v 127.0.0.1`
   - Windows: `ipconfig`
   - 例: `192.168.1.100`

### フロントエンドPC側

`frontend/app.js` の先頭にある `API_BASE_URL` を変更します：

```javascript
// 変更前
const API_BASE_URL = "http://localhost:3000";

// 変更後（バックエンドPCのIPアドレスに変更）
const API_BASE_URL = "http://192.168.1.100:3000";
```

---

## 🔧 穴埋め課題

以下のファイルに TODO コメントがあります。実装してみましょう！

### バックエンド (`backend/src/routes/`)

| ファイル | メソッド | エンドポイント | 内容 |
|---------|---------|--------------|------|
| `users.ts` | POST | `/api/users` | ユーザーを作成する |
| `todos.ts` | GET | `/api/todos` | Todoをユーザーでフィルタして取得 |
| `todos.ts` | POST | `/api/todos` | Todoを作成する |
| `todos.ts` | DELETE | `/api/todos/:id` | Todoを削除する |

### フロントエンド (`frontend/app.js`)

| 関数名 | 内容 |
|--------|------|
| `createUser()` | POST APIを呼んでユーザーを作成する |
| `loadTodos()` | GET APIを呼んでTodo一覧を取得する |

---

## API仕様

| メソッド | パス | 説明 |
|---------|------|------|
| GET | `/api/users` | ユーザー一覧取得 |
| POST | `/api/users` | ユーザー作成 |
| GET | `/api/todos?userId=1` | Todo一覧取得（ユーザーでフィルタ） |
| POST | `/api/todos` | Todo作成 |
| PATCH | `/api/todos/:id` | 完了状態の切り替え |
| DELETE | `/api/todos/:id` | Todo削除 |
