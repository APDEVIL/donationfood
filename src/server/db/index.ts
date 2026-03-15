// src/server/db/index.ts

import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";
import * as schema from "./schema";

/* -------------------------------------------------
   PostgreSQL connection pool
-------------------------------------------------- */

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

/* -------------------------------------------------
   Drizzle instance
-------------------------------------------------- */

export const db = drizzle(pool, {
  schema,
  logger: process.env.NODE_ENV === "development",
});

/* -------------------------------------------------
   Export types (optional but helpful)
-------------------------------------------------- */

export type DB = typeof db;