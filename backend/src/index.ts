import { serve } from "@hono/node-server";
import { Hono } from "hono";
import { cors } from "hono/cors";
import dotenv from "dotenv";
import { initializeDatabase } from "./db/client";
import usersRoute from "./routes/users";
import todosRoute from "./routes/todos";

// .envファイルを読み込む
dotenv.config();

// Honoアプリケーションを作成
const app = new Hono();

// ----------------------------------------
// CORS設定
// フロントエンドからのAPIリクエストを許可するための設定
// ----------------------------------------
app.use(
  "*",
  cors({
    origin: process.env.FRONTEND_URL || "*",
    allowMethods: ["GET", "POST", "PATCH", "DELETE", "OPTIONS"],
    allowHeaders: ["Content-Type"],
  })
);

// ----------------------------------------
// ヘルスチェック
// サーバーが起動しているか確認するためのエンドポイント
// ----------------------------------------
app.get("/", (c) => {
  return c.json({ status: "ok", message: "Todo APIサーバーが起動しています 🚀" });
});

// ----------------------------------------
// ルーティング設定
// /api/users → usersRoute へ
// /api/todos → todosRoute へ
// ----------------------------------------
app.route("/api/users", usersRoute);
app.route("/api/todos", todosRoute);

// 404ハンドラー（存在しないパスへのアクセス）
app.notFound((c) => {
  return c.json({ error: "そのAPIエンドポイントは存在しません" }, 404);
});

// ----------------------------------------
// サーバーの起動
// ----------------------------------------
const PORT = Number(process.env.PORT) || 3000;

// まずデータベースを初期化してから、サーバーを起動する
initializeDatabase()
  .then(() => {
    serve(
      {
        fetch: app.fetch,
        port: PORT,
        // 0.0.0.0 = すべてのネットワークインターフェースで待ち受け
        // これにより、同じLAN内の別PCからもアクセスできるようになる
        hostname: "0.0.0.0",
      },
      () => {
        console.log(`🚀 サーバー起動: http://localhost:${PORT}`);
        console.log(`📡 LAN接続用: http://<このPCのIPアドレス>:${PORT}`);
      }
    );
  })
  .catch((err) => {
    console.error("サーバーの起動に失敗しました:", err);
    process.exit(1);
  });
