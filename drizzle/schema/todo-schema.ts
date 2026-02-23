import { boolean, index, pgTable, text, timestamp } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { user } from "./auth-schema";

export const todo = pgTable(
  "todo",
  {
    id: text("id")
      .primaryKey()
      .default(sql`gen_random_uuid()`),

    title: text("title").notNull(),

    completed: boolean("completed").default(false).notNull(),

    createdAt: timestamp("created_at").defaultNow().notNull(),

    updatedAt: timestamp("updated_at").$onUpdate(() => new Date()),

    userId: text("user_id")
      .notNull()
      .references(() => user.id, { onDelete: "cascade" }),
  },
  (table) => [index("todo_userId_idx").on(table.userId)],
);

export type Todo = typeof todo.$inferInsert;
