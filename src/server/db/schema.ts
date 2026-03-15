// src/server/db/schema.ts

// biome-ignore assist/source/organizeImports: <explanation>
import {
  pgTable,
  uuid,
  varchar,
  text,
  timestamp,
  integer,
  boolean,
  pgEnum,
} from "drizzle-orm/pg-core";

/* -------------------------------------------------
   ENUMS (keep minimal & readable)
-------------------------------------------------- */

export const userRoleEnum = pgEnum("user_role", [
  "DONOR",
  "NGO",
  "VOLUNTEER",
  "ADMIN",
]);

export const pickupStatusEnum = pgEnum("pickup_status", [
  "PENDING",
  "ACCEPTED",
  "PICKED_UP",
  "COMPLETED",
  "CANCELLED",
]);

export const foodStatusEnum = pgEnum("food_status", [
  "AVAILABLE",
  "CLAIMED",
  "EXPIRED",
]);

/* -------------------------------------------------
   USERS
-------------------------------------------------- */

export const users = pgTable("users", {
  id: uuid("id").defaultRandom().primaryKey(),

  name: varchar("name", { length: 100 }).notNull(),
  email: varchar("email", { length: 255 }).notNull().unique(),
  passwordHash: text("password_hash").notNull(),

  role: userRoleEnum("role").notNull(),

  // NGO specific
  organizationName: varchar("organization_name", { length: 150 }),
  isNgoVerified: boolean("is_ngo_verified").default(false),

  phone: varchar("phone", { length: 20 }),
  address: text("address"),

  isActive: boolean("is_active").default(true),

  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

/* -------------------------------------------------
   SESSIONS (cookie-based auth)
-------------------------------------------------- */

export const sessions = pgTable("sessions", {
  id: uuid("id").defaultRandom().primaryKey(),

  userId: uuid("user_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),

  expiresAt: timestamp("expires_at").notNull(),

  createdAt: timestamp("created_at").defaultNow().notNull(),
});

/* -------------------------------------------------
   FOOD LISTINGS
-------------------------------------------------- */

export const foodListings = pgTable("food_listings", {
  id: uuid("id").defaultRandom().primaryKey(),

  donorId: uuid("donor_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),

  foodType: varchar("food_type", { length: 100 }).notNull(),
  quantity: integer("quantity").notNull(),

  expiryTime: timestamp("expiry_time").notNull(),

  pickupAddress: text("pickup_address").notNull(),
  pickupTimeSlot: varchar("pickup_time_slot", { length: 100 }),

  imageUrl: text("image_url"),

  status: foodStatusEnum("status").default("AVAILABLE").notNull(),

  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

/* -------------------------------------------------
   PICKUPS (Claims + Status)
-------------------------------------------------- */

export const pickups = pgTable("pickups", {
  id: uuid("id").defaultRandom().primaryKey(),

  foodListingId: uuid("food_listing_id")
    .notNull()
    .references(() => foodListings.id, { onDelete: "cascade" }),

  claimedById: uuid("claimed_by_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),

  status: pickupStatusEnum("status").default("PENDING").notNull(),

  scheduledTime: timestamp("scheduled_time"),

  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

/* -------------------------------------------------
   NOTIFICATIONS (In-app only)
-------------------------------------------------- */

export const notifications = pgTable("notifications", {
  id: uuid("id").defaultRandom().primaryKey(),

  userId: uuid("user_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),

  title: varchar("title", { length: 150 }).notNull(),
  message: text("message").notNull(),

  isRead: boolean("is_read").default(false),

  createdAt: timestamp("created_at").defaultNow().notNull(),
});