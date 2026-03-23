import { Pool } from "pg";
import { drizzle } from "drizzle-orm/node-postgres";
import * as schema from "./schema";
import dotenv from "dotenv";

// .envファイルを読み込む
dotenv.config();

// PostgreSQLへの接続プールを作成する
// プール = 複数のDB接続を使いまわす仕組み（効率が良い）
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

// Drizzle ORMのインスタンスを作成する
// db を使うことで、SQL文字列を直接書かずにDBを操作できる
export const db = drizzle(pool, { schema });

/**
 * データベースを初期化する関数
 * サーバー起動時に呼ばれ、テーブルが存在しない場合は自動で作成する
 */
export async function initializeDatabase(): Promise<void> {
  const client = await pool.connect();
  try {
    // usersテーブルの作成（既に存在する場合はスキップ）
    await client.query(`
      CREATE TABLE IF NOT EXISTS users (
        id         SERIAL PRIMARY KEY,
        name       VARCHAR(100) NOT NULL,
        email      VARCHAR(255) NOT NULL UNIQUE,
        created_at TIMESTAMP DEFAULT NOW()
      )
    `);

    // todosテーブルの作成（既に存在する場合はスキップ）
    await client.query(`
      CREATE TABLE IF NOT EXISTS todos (
        id         SERIAL PRIMARY KEY,
        title      VARCHAR(500) NOT NULL,
        completed  BOOLEAN DEFAULT FALSE,
        user_id    INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
        created_at TIMESTAMP DEFAULT NOW()
      )
    `);

    console.log("✅ データベースの初期化が完了しました");
  } catch (err) {
    console.error("❌ データベースの初期化に失敗しました:", err);
    throw err;
  } finally {
    // 必ずクライアントをプールに返却する
    client.release();
  }
}
