// src/server/api/routers/food.router.ts
import { z } from "zod";
import { router, publicProcedure } from "../trpc"; // ✅ removed protectedProcedure
import { foodListings } from "@/server/db/schema";

export const foodRouter = router({
  /* ---------------------------------
     Create Food Listing
     Now public for testing/seeding
  ---------------------------------- */
  create: publicProcedure
    .input(
      z.object({
        donorId: z.string().uuid(),
        foodType: z.string().min(1),
        quantity: z.number().int().positive(),
        expiryTime: z.string(),             // ISO timestamp string
        pickupAddress: z.string().min(1),
        pickupTimeSlot: z.string().optional(),
        imageUrl: z.string().optional(),
        status: z.enum(["AVAILABLE","CLAIMED","EXPIRED"]).optional(),
      })
    )
    .mutation(async ({ ctx, input }) => {
      const [food] = await ctx.db
        .insert(foodListings)
        .values({
          donorId: input.donorId,
          foodType: input.foodType,
          quantity: input.quantity,
          expiryTime: new Date(input.expiryTime),
          pickupAddress: input.pickupAddress,
          pickupTimeSlot: input.pickupTimeSlot,
          imageUrl: input.imageUrl,
          status: input.status || "AVAILABLE",
        })
        .returning();

      return food;
    }),

  /* ---------------------------------
     List all food listings (optional GET example)
  ---------------------------------- */
  list: publicProcedure.query(({ ctx }) => {
    return ctx.db.query.foodListings.findMany();
  }),
});