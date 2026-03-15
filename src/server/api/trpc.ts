// src/server/api/trpc.ts

import { initTRPC, TRPCError } from "@trpc/server";
import type { inferAsyncReturnType } from "@trpc/server";
import { db } from "@/server/db";
import { getSession } from "@/server/better-auth/server";

// ➕ REQUIRED FIX
import SuperJSON from "superjson";

// existing imports (unchanged)
import { users } from "@/server/db/schema";
import { eq } from "drizzle-orm";

/* -----------------------------------------------------
   Context
----------------------------------------------------- */

export async function createTRPCContext(p0: { headers: Headers; }) {
  const session = await getSession();

  // DEFAULT CONTEXT (no user)
  if (!session?.user) {
    return {
      db,
      user: null,
      dbUser: null,
    };
  }

  // FETCH FULL USER FROM DB
  const dbUser = await db.query.users.findFirst({
    where: eq(users.id, session.user.id),
  });

  if (!dbUser) {
    throw new TRPCError({ code: "UNAUTHORIZED" });
  }

  return {
    db,
    user: session.user, // auth user
    dbUser,             // full DB user (role, etc.)
  };
}

export type TRPCContext = inferAsyncReturnType<
  typeof createTRPCContext
>;

/* -----------------------------------------------------
   tRPC initialization
----------------------------------------------------- */

// ✅ ONLY CHANGE IS HERE (transformer added)
const t = initTRPC.context<TRPCContext>().create({
  transformer: SuperJSON,
});

/* -----------------------------------------------------
   Helpers
----------------------------------------------------- */

export const router = t.router;

export const publicProcedure = t.procedure;

export const protectedProcedure = t.procedure.use(({ ctx, next }) => {
  if (!ctx.user || !ctx.dbUser) {
    throw new TRPCError({
      code: "UNAUTHORIZED",
      message: "Authentication required",
    });
  }

  return next({
    ctx: {
      ...ctx,
      user: ctx.user,
      dbUser: ctx.dbUser,
    },
  });
});