/** biome-ignore-all assist/source/organizeImports: <explanation> */
import { z } from "zod";
// biome-ignore lint/correctness/noUnusedImports: <explanation>
import { eq, and } from "drizzle-orm";
import { router, protectedProcedure, publicProcedure } from "../trpc";
import { pickups, foodListings } from "@/server/db/schema";

/* -----------------------------------------------------
   PICKUP ROUTER
----------------------------------------------------- */

export const pickupRouter = router({
  /* ---------------------------------
     Claim food (NGO / VOLUNTEER)
  ---------------------------------- */
  claim: protectedProcedure
    .input(
      z.object({
        foodListingId: z.string().uuid(),
        scheduledTime: z.date().optional(),
      })
    )
    .mutation(async ({ ctx, input }) => {
      if (
        ctx.dbUser.role !== "NGO" &&
        ctx.dbUser.role !== "VOLUNTEER"
      ) {
        throw new Error("Only NGOs or Volunteers can claim food");
      }

      // Mark food as claimed
      await ctx.db
        .update(foodListings)
        .set({
          status: "CLAIMED",
          updatedAt: new Date(),
        })
        .where(eq(foodListings.id, input.foodListingId));

      // Create pickup record
      await ctx.db.insert(pickups).values({
        foodListingId: input.foodListingId,
        claimedById: ctx.dbUser.id,
        scheduledTime: input.scheduledTime,
      });

      return { success: true };
    }),

  /* ---------------------------------
     Get my pickups
     (NGO / Volunteer)
  ---------------------------------- */
  myPickups: protectedProcedure.query(({ ctx }) => {
    return ctx.db.query.pickups.findMany({
      where: eq(pickups.claimedById, ctx.dbUser.id),
      orderBy: (pickups, { desc }) => [desc(pickups.createdAt)],
    });
  }),

  /* ---------------------------------
     Donor: view pickups for my food
  ---------------------------------- */
  pickupsForMyFood: protectedProcedure.query(({ ctx }) => {
    return ctx.db.query.pickups.findMany({
      where: eq(pickups.claimedById, ctx.dbUser.id),
    });
  }),

  /* ---------------------------------
     Update pickup status
     (simple flow)
  ---------------------------------- */
  updateStatus: protectedProcedure
    .input(
      z.object({
        pickupId: z.string().uuid(),
        status: z.enum([
          "PENDING",
          "ACCEPTED",
          "PICKED_UP",
          "COMPLETED",
          "CANCELLED",
        ]),
      })
    )
    .mutation(async ({ ctx, input }) => {
      await ctx.db
        .update(pickups)
        .set({
          status: input.status,
          updatedAt: new Date(),
        })
        .where(eq(pickups.id, input.pickupId));

      return { success: true };
    }),

  /* ---------------------------------
     Create Pickup (for Postman / seeding)
  ---------------------------------- */
  create: publicProcedure
    .input(
      z.object({
        foodListingId: z.string().uuid(),
        claimedById: z.string().uuid(),
        status: z.enum([
          "PENDING",
          "ACCEPTED",
          "PICKED_UP",
          "COMPLETED",
          "CANCELLED",
        ]).optional(),
        scheduledTime: z.string().optional(), // ISO string
      })
    )
    .mutation(async ({ ctx, input }) => {
      const [pickup] = await ctx.db
        .insert(pickups)
        .values({
          foodListingId: input.foodListingId,
          claimedById: input.claimedById,
          status: input.status || "PENDING",
          scheduledTime: input.scheduledTime ? new Date(input.scheduledTime) : null,
        })
        .returning();

      return pickup;
    }),
});