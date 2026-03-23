import { Hono } from "hono";
import { eq, asc } from "drizzle-orm";
import { db } from "../db/client";
import { todos } from "../db/schema";

const todosRoute = new Hono();

// ========================================
// GET /api/todos?userId=xxx - Todo一覧を取得する
// ========================================
//
// TODO: 以下の処理を実装してください
//
// 手順:
//   1. クエリパラメータから userId を取得する
//   2. userId が指定されていない場合は 400 エラーを返す
//   3. db.select() を使って userId が一致する todos を取得する（createdAt 昇順）
//   4. 取得した Todo 一覧を JSON で返す
//
// ヒント:
//   const userId = c.req.query("userId");
//   const result = await db
//     .select()
//     .from(todos)
//     .where(eq(todos.userId, Number(userId)))
//     .orderBy(asc(todos.createdAt));
//   return c.json(result);
//
todosRoute.get("/", async (c) => {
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
//   3. db.insert() を使って todos テーブルにデータを挿入する
//   4. 作成した Todo を JSON で返す（ステータスコード: 201）
//
// ヒント:
//   const { title, userId } = await c.req.json();
//   const inserted = await db
//     .insert(todos)
//     .values({ title, userId: Number(userId) })
//     .returning();
//   return c.json(inserted[0], 201);
//
todosRoute.post("/", async (c) => {
  // ここに実装してください ↓

  return c.json({ message: "未実装です。実装してみましょう！" }, 501);
});

// ========================================
// PATCH /api/todos/:id - 完了状態を切り替える（実装済み）
// ========================================
todosRoute.patch("/:id", async (c) => {
  const id = c.req.param("id");
  const { completed } = await c.req.json();

  const updated = await db
    .update(todos)
    .set({ completed })
    .where(eq(todos.id, Number(id)))
    .returning();

  if (updated.length === 0) {
    return c.json({ error: "Todoが見つかりません" }, 404);
  }

  return c.json(updated[0]);
});

// ========================================
// DELETE /api/todos/:id - Todo を削除する
// ========================================
//
// TODO: 以下の処理を実装してください
//
// 手順:
//   1. URLパラメータから id を取得する
//   2. db.delete() を使って該当する Todo を削除する
//   3. 削除対象が存在しない（0件）場合は 404 エラーを返す
//   4. 成功した場合は { message: "削除しました" } を返す
//
// ヒント:
//   const id = c.req.param("id");
//   const deleted = await db
//     .delete(todos)
//     .where(eq(todos.id, Number(id)))
//     .returning();
//   if (deleted.length === 0) { ... }
//   return c.json({ message: "削除しました" });
//
todosRoute.delete("/:id", async (c) => {
  // ここに実装してください ↓

  return c.json({ message: "未実装です。実装してみましょう！" }, 501);
});

export default todosRoute;
