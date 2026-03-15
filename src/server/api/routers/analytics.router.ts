import { eq } from "drizzle-orm";
import { router, protectedProcedure } from "../trpc";
import {
  foodListings,
  pickups,
} from "@/server/db/schema";

/* -----------------------------------------------------
   ANALYTICS ROUTER (Simple counts only)
----------------------------------------------------- */

export const analyticsRouter = router({
  /* ---------------------------------
     Donor analytics
  ---------------------------------- */
  donorStats: protectedProcedure.query(async ({ ctx }) => {
    if (ctx.dbUser.role !== "DONOR") {
      throw new Error("Only donors can view donor analytics");
    }

    const totalListings = await ctx.db
      .select()
      .from(foodListings)
      .where(eq(foodListings.donorId, ctx.dbUser.id));

    const completedPickups = await ctx.db
      .select()
      .from(foodListings)
      .where(eq(foodListings.status, "CLAIMED"));

    return {
      totalDonations: totalListings.length,
      foodClaimed: completedPickups.length,
    };
  }),

  /* ---------------------------------
     NGO / Volunteer analytics
  ---------------------------------- */
  pickupStats: protectedProcedure.query(async ({ ctx }) => {
    if (
      ctx.dbUser.role !== "NGO" &&
      ctx.dbUser.role !== "VOLUNTEER"
    ) {
      throw new Error("Only NGOs or Volunteers can view pickup analytics");
    }

    const myPickups = await ctx.db
      .select()
      .from(pickups)
      .where(eq(pickups.claimedById, ctx.dbUser.id));

    const completed = myPickups.filter(
      (p) => p.status === "COMPLETED"
    );

    return {
      totalPickups: myPickups.length,
      completedPickups: completed.length,
    };
  }),

  /* ---------------------------------
     Admin analytics (overview)
  ---------------------------------- */
  adminOverview: protectedProcedure.query(async ({ ctx }) => {
    if (ctx.dbUser.role !== "ADMIN") {
      throw new Error("Only admin can view analytics");
    }

    const allFood = await ctx.db.select().from(foodListings);
    const allPickups = await ctx.db.select().from(pickups);

    return {
      totalFoodListings: allFood.length,
      totalPickups: allPickups.length,
    };
  }),
});