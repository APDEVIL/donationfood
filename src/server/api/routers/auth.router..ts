// src/server/api/trpc.ts

import { initTRPC, TRPCError } from "@trpc/server";
import { headers } from "next/headers";
import superjson from "superjson";

import { db } from "@/server/db";
import { getSession } from "@/server/better-auth/server";

/* -----------------------------------------------------
   Context
----------------------------------------------------- */
export const createTRPCContext = async () => {
  const reqHeaders = await headers();
  const session = await getSession();

  return {
    db,
    session,
    headers: reqHeaders,
  };
};

export type Context = Awaited<ReturnType<typeof createTRPCContext>>;

/* -----------------------------------------------------
   tRPC Init
----------------------------------------------------- */
const t = initTRPC.context<Context>().create({
  transformer: superjson,
});

/* -----------------------------------------------------
   Procedures
----------------------------------------------------- */
export const router = t.router;

export const publicProcedure = t.procedure;

export const protectedProcedure = t.procedure.use(({ ctx, next }) => {
  if (!ctx.session?.user) {
    throw new TRPCError({
      code: "UNAUTHORIZED",
      message: "Login required",
    });
  }

  return next({
    ctx: {
      ...ctx,
      user: ctx.session.user,
    },
  });
});