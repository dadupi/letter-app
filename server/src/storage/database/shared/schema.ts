import { sql } from "drizzle-orm";
import { pgTable, text, varchar, timestamp, boolean, integer, jsonb, index, uuid } from "drizzle-orm/pg-core";

// 用户表
export const users = pgTable(
  "users",
  {
    id: uuid("id").primaryKey().default(sql`gen_random_uuid()`),
    openid: varchar("openid", { length: 128 }).notNull().unique(), // 微信openid
    nickname: varchar("nickname", { length: 64 }).notNull().default("小初"),
    avatar_url: varchar("avatar_url", { length: 512 }),
    anonymous_name: varchar("anonymous_name", { length: 32 }), // 匿名代称
    letter_count: integer("letter_count").notNull().default(0), // 信件数量
    healed_count: integer("healed_count").notNull().default(0), // 已释懂数量
    subscription_status: varchar("subscription_status", { length: 20 }).notNull().default("free"), // free/subscribed
    created_at: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
    updated_at: timestamp("updated_at", { withTimezone: true }),
  },
  (table) => [
    index("users_openid_idx").on(table.openid),
  ]
);

// 信件表
export const letters = pgTable(
  "letters",
  {
    id: uuid("id").primaryKey().default(sql`gen_random_uuid()`),
    user_id: uuid("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
    recipient_type: varchar("recipient_type", { length: 32 }).notNull(), // ex, parent, self, deceased, enemy, pet, lost, custom
    recipient_custom: varchar("recipient_custom", { length: 64 }), // 自定义收信人名称
    content: text("content").notNull(),
    images: jsonb("images").$type<string[]>(), // 图片URL数组
    emotion_tags: jsonb("emotion_tags").$type<string[]>(), // 情绪标签数组
    status: varchar("status", { length: 20 }).notNull().default("draft"), // draft, private, public
    is_healed: boolean("is_healed").notNull().default(false), // 是否已释怀
    is_public: boolean("is_public").notNull().default(false), // 是否公开
    anonymous_name: varchar("anonymous_name", { length: 32 }), // 发布时使用的匿名代称
    like_count: integer("like_count").notNull().default(0), // 点赞数
    comment_count: integer("comment_count").notNull().default(0), // 评论数
    created_at: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
    updated_at: timestamp("updated_at", { withTimezone: true }),
  },
  (table) => [
    index("letters_user_id_idx").on(table.user_id),
    index("letters_status_idx").on(table.status),
    index("letters_is_public_idx").on(table.is_public),
    index("letters_recipient_type_idx").on(table.recipient_type),
    index("letters_created_at_idx").on(table.created_at),
  ]
);

// 评论表
export const comments = pgTable(
  "comments",
  {
    id: uuid("id").primaryKey().default(sql`gen_random_uuid()`),
    letter_id: uuid("letter_id").notNull().references(() => letters.id, { onDelete: "cascade" }),
    user_id: uuid("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
    content: text("content").notNull(),
    anonymous_name: varchar("anonymous_name", { length: 32 }), // 评论时使用的匿名代称
    created_at: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  },
  (table) => [
    index("comments_letter_id_idx").on(table.letter_id),
    index("comments_user_id_idx").on(table.user_id),
  ]
);

// 点赞表
export const likes = pgTable(
  "likes",
  {
    id: uuid("id").primaryKey().default(sql`gen_random_uuid()`),
    letter_id: uuid("letter_id").notNull().references(() => letters.id, { onDelete: "cascade" }),
    user_id: uuid("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
    created_at: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  },
  (table) => [
    index("likes_letter_id_idx").on(table.letter_id),
    index("likes_user_id_idx").on(table.user_id),
  ]
);

// 导出类型
export type User = typeof users.$inferSelect;
export type Letter = typeof letters.$inferSelect;
export type Comment = typeof comments.$inferSelect;
export type Like = typeof likes.$inferSelect;
