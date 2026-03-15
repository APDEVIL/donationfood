/** biome-ignore-all assist/source/organizeImports: <explanation> */
import { z } from "zod";
import { eq } from "drizzle-orm";
import { TRPCError } from "@trpc/server";

import { router, publicProcedure } from "../trpc";
import { users } from "@/server/db/schema";

export const loginRouter = router({
  login: publicProcedure
    .input(
      z.object({
        email: z.string().email(),
        password: z.string().min(1),
      })
    )
    .mutation(async ({ ctx, input }) => {
      const user = await ctx.db.query.users.findFirst({
        where: eq(users.email, input.email),
      });

      if (!user) {
        throw new TRPCError({
          code: "UNAUTHORIZED",
          message: "Invalid email or password",
        });
      }

      // ❌ NO bcrypt — direct comparison
      if (user.passwordHash !== input.password) {
        throw new TRPCError({
          code: "UNAUTHORIZED",
          message: "Invalid email or password",
        });
      }

      // ✅ Login success
      return {
        id: user.id,
        email: user.email,
        role: user.role,
      };
    }),
});