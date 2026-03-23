import { Hono } from "hono";
import { pool } from "../db/client";

const users = new Hono();

// ========================================
// GET /api/users - ユーザー一覧を取得する
// ========================================
// これは実装済みです。参考にしてください。
users.get("/", async (c) => {
  const result = await pool.query(
    "SELECT id, name, email, created_at FROM users ORDER BY created_at DESC"
  );
  return c.json(result.rows);
});

// ========================================
// POST /api/users - 新しいユーザーを作成する
// ========================================
//
// TODO: 以下の処理を実装してください
//
// 手順:
//   1. リクエストボディ（JSON）から name と email を取得する
//   2. name または email が空の場合は 400 エラーを返す
//   3. pool.query() を使って users テーブルに INSERT する
//   4. 作成したユーザーを JSON で返す（ステータスコード: 201）
//
// ヒント:
//   const { name, email } = await c.req.json();
//   const result = await pool.query(
//     "INSERT INTO users (name, email) VALUES ($1, $2) RETURNING *",
//     [name, email]
//   );
//   return c.json(result.rows[0], 201);
//
users.post("/", async (c) => {
  // ここに実装してください ↓

  return c.json({ message: "未実装です。実装してみましょう！" }, 501);
});

export default users;
