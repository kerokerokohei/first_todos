import { Hono } from "hono";
import { desc } from "drizzle-orm";
import { db } from "../db/client";
import { users } from "../db/schema";

const usersRoute = new Hono();

// ========================================
// GET /api/users - ユーザー一覧を取得する（実装済み）
// ========================================
// Drizzle ORM の書き方を参考にして、下の POST も実装しよう
usersRoute.get("/", async (c) => {
  const result = await db
    .select()
    .from(users)
    .orderBy(desc(users.createdAt));

  return c.json(result);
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
//   3. db.insert() を使って users テーブルにデータを挿入する
//   4. 作成したユーザーを JSON で返す（ステータスコード: 201）
//
// ヒント:
//   const { name, email } = await c.req.json();
//   const inserted = await db.insert(users).values({ name, email }).returning();
//   return c.json(inserted[0], 201);
//
usersRoute.post("/", async (c) => {
  // ここに実装してください ↓

  return c.json({ message: "未実装です。実装してみましょう！" }, 501);
});

export default usersRoute;
