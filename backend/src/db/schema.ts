import { pgTable, serial, varchar, boolean, integer, timestamp } from "drizzle-orm/pg-core";

// ----------------------------------------
// users テーブルの定義
// ----------------------------------------
export const users = pgTable("users", {
  id:        serial("id").primaryKey(),
  name:      varchar("name", { length: 100 }).notNull(),
  email:     varchar("email", { length: 255 }).notNull().unique(),
  createdAt: timestamp("created_at").defaultNow(),
});

// ----------------------------------------
// todos テーブルの定義
// ----------------------------------------
export const todos = pgTable("todos", {
  id:        serial("id").primaryKey(),
  title:     varchar("title", { length: 500 }).notNull(),
  completed: boolean("completed").default(false),
  // userId は users.id への外部キー（ユーザーが削除されると関連するTodoも削除される）
  userId:    integer("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  createdAt: timestamp("created_at").defaultNow(),
});

// TypeScriptの型をエクスポート（ルートで使う）
export type User = typeof users.$inferSelect;
export type NewUser = typeof users.$inferInsert;
export type Todo = typeof todos.$inferSelect;
export type NewTodo = typeof todos.$inferInsert;
