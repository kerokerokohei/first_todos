import { Hono } from "hono";
import { pool } from "../db/client";

const todos = new Hono();

// ========================================
// GET /api/todos?userId=xxx - Todo一覧を取得する
// ========================================
//
// TODO: 以下の処理を実装してください
//
// 手順:
//   1. クエリパラメータから userId を取得する
//   2. userId が指定されていない場合は 400 エラーを返す
//   3. pool.query() を使って user_id が一致する todos を取得する（created_at 昇順）
//   4. 取得した Todo 一覧を JSON で返す
//
// ヒント:
//   const userId = c.req.query("userId");
//   const result = await pool.query(
//     "SELECT * FROM todos WHERE user_id = $1 ORDER BY created_at ASC",
//     [userId]
//   );
//   return c.json(result.rows);
//
todos.get("/", async (c) => {
  // ここに実装してください ↓

  return c.json({ message: "未実装です。実装してみましょう！" }, 501);
});

// ========================================
// POST /api/todos - 新しい Todo を作成する
// ========================================
//
// TODO: 以下の処理を実装してください
//
// 手順:
//   1. リクエストボディから title と userId を取得する
//   2. title または userId が空の場合は 400 エラーを返す
//   3. pool.query() を使って todos テーブルに INSERT する
//   4. 作成した Todo を JSON で返す（ステータスコード: 201）
//
// ヒント:
//   const { title, userId } = await c.req.json();
//   const result = await pool.query(
//     "INSERT INTO todos (title, user_id) VALUES ($1, $2) RETURNING *",
//     [title, userId]
//   );
//   return c.json(result.rows[0], 201);
//
todos.post("/", async (c) => {
  // ここに実装してください ↓

  return c.json({ message: "未実装です。実装してみましょう！" }, 501);
});

// ========================================
// PATCH /api/todos/:id - 完了状態を切り替える（実装済み）
// ========================================
todos.patch("/:id", async (c) => {
  const id = c.req.param("id");
  const { completed } = await c.req.json();

  const result = await pool.query(
    "UPDATE todos SET completed = $1 WHERE id = $2 RETURNING *",
    [completed, id]
  );

  if (result.rows.length === 0) {
    return c.json({ error: "Todoが見つかりません" }, 404);
  }

  return c.json(result.rows[0]);
});

// ========================================
// DELETE /api/todos/:id - Todo を削除する
// ========================================
//
// TODO: 以下の処理を実装してください
//
// 手順:
//   1. URLパラメータから id を取得する
//   2. pool.query() を使って該当する Todo を削除する
//   3. 削除対象が存在しない（0件）場合は 404 エラーを返す
//   4. 成功した場合は { message: "削除しました" } を返す
//
// ヒント:
//   const id = c.req.param("id");
//   const result = await pool.query(
//     "DELETE FROM todos WHERE id = $1 RETURNING *",
//     [id]
//   );
//   if (result.rows.length === 0) { ... }
//   return c.json({ message: "削除しました" });
//
todos.delete("/:id", async (c) => {
  // ここに実装してください ↓

  return c.json({ message: "未実装です。実装してみましょう！" }, 501);
});

export default todos;
