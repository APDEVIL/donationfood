import {
  pgTable,
  uuid,
  text,
  timestamp,
  varchar,
} from "drizzle-orm/pg-core";

/* -----------------------------
   AUTH USER (Better Auth)
----------------------------- */
export const user = pgTable("auth_user", {
  id: uuid("id").defaultRandom().primaryKey(),
  email: varchar("email", { length: 255 }).notNull().unique(),
  emailVerified: timestamp("email_verified"),
});

/* -----------------------------
   ACCOUNT (REQUIRED)
----------------------------- */
export const account = pgTable("auth_account", {
  id: uuid("id").defaultRandom().primaryKey(),
  userId: uuid("user_id")
    .notNull()
    .references(() => user.id, { onDelete: "cascade" }),

  provider: varchar("provider", { length: 50 }).notNull(),
  providerAccountId: varchar("provider_account_id", { length: 255 }).notNull(),

  accessToken: text("access_token"),
  refreshToken: text("refresh_token"),

  createdAt: timestamp("created_at").defaultNow().notNull(),
});

/* -----------------------------
   SESSION
----------------------------- */
export const session = pgTable("auth_session", {
  id: uuid("id").defaultRandom().primaryKey(),
  userId: uuid("user_id")
    .notNull()
    .references(() => user.id, { onDelete: "cascade" }),

  expiresAt: timestamp("expires_at").notNull(),
});