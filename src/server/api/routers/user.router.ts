import { z } from "zod";
import { eq, and } from "drizzle-orm";
import { router, protectedProcedure, publicProcedure } from "../trpc";
import { users } from "@/server/db/schema";
import { TRPCError } from "@trpc/server";

/* -----------------------------------------------------
   USER ROUTER (Schema-aligned)
----------------------------------------------------- */

export const userRouter = router({
  /* ---------------------------------
     Get current logged-in user
     (Already available in ctx.dbUser)
  ---------------------------------- */
  me: protectedProcedure.query(({ ctx }) => {
    return ctx.dbUser;
  }),

  /* ---------------------------------
     Update own profile
  ---------------------------------- */
  updateProfile: protectedProcedure
    .input(
      z.object({
        name: z.string().min(1).optional(),
        phone: z.string().optional(),
        address: z.string().optional(),
        organizationName: z.string().optional(),
      })
    )
    .mutation(async ({ ctx, input }) => {
      await ctx.db
        .update(users)
        .set({
          ...input,
          updatedAt: new Date(),
        })
        .where(eq(users.id, ctx.dbUser.id));

      return { success: true };
    }),

  /* ---------------------------------
     Public: list verified NGOs
  ---------------------------------- */
  listVerifiedNgos: publicProcedure.query(({ ctx }) => {
    return ctx.db.query.users.findMany({
      where: and(
        eq(users.role, "NGO"),
        eq(users.isNgoVerified, true),
        eq(users.isActive, true),
      ),
    });
  }),

  /* ---------------------------------
     Admin: verify NGO
  ---------------------------------- */
  verifyNgo: protectedProcedure
    .input(
      z.object({
        ngoId: z.string().uuid(),
      })
    )
    .mutation(async ({ ctx, input }) => {
      if (ctx.dbUser.role !== "ADMIN") {
        throw new Error("Only admin can verify NGOs");
      }

      await ctx.db
        .update(users)
        .set({
          isNgoVerified: true,
          updatedAt: new Date(),
        })
        .where(eq(users.id, input.ngoId));

      return { success: true };
    }),

  /* ---------------------------------
     Admin: deactivate user
  ---------------------------------- */
  deactivateUser: protectedProcedure
    .input(
      z.object({
        userId: z.string().uuid(),
      })
    )
    .mutation(async ({ ctx, input }) => {
      if (ctx.dbUser.role !== "ADMIN") {
        throw new Error("Only admin can deactivate users");
      }

      await ctx.db
        .update(users)
        .set({
          isActive: false,
          updatedAt: new Date(),
        })
        .where(eq(users.id, input.userId));

      return { success: true };
    }),

  /* ---------------------------------
     Admin: Create User (for seeding / Postman)
  ---------------------------------- */
  create: publicProcedure // <-- changed from protectedProcedure
    .input(
      z.object({
        name: z.string().min(1),
        email: z.string().email(),
        passwordHash: z.string(),
        role: z.enum(["DONOR", "NGO", "VOLUNTEER", "ADMIN"]),
        phone: z.string().optional(),
        address: z.string().optional(),
        organizationName: z.string().optional(),
        isNgoVerified: z.boolean().optional(),
      })
    )
    .mutation(async ({ ctx, input }) => {
      const [user] = await ctx.db
        .insert(users)
        .values({
          name: input.name,
          email: input.email,
          passwordHash: input.passwordHash,
          role: input.role,
          phone: input.phone,
          address: input.address,
          organizationName: input.organizationName,
          isNgoVerified: input.isNgoVerified,
        })
        .returning();

      return user;
    }),
    /* ---------------------------------
     Public: Login (simple email + password)
     NO Better Auth
  ---------------------------------- */
  login: publicProcedure
    .input(
      z.object({
        email: z.string().email(),
        password: z.string(),
      })
    )
    .mutation(async ({ ctx, input }) => {
      const user = await ctx.db.query.users.findFirst({
        where: (u, { eq }) => eq(u.email, input.email),
      });

      if (!user || user.passwordHash !== input.password) {
        throw new TRPCError({
          code: "UNAUTHORIZED",
          message: "Invalid email or password",
        });
      }

      if (!user.isActive) {
        throw new TRPCError({
          code: "FORBIDDEN",
          message: "User account is deactivated",
        });
      }

      return {
        id: user.id,
        email: user.email,
        role: user.role,
        name: user.name,
      };
    }),
});