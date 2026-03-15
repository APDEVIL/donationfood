import { z } from "zod";
import { eq, and } from "drizzle-orm";
import { router, protectedProcedure, publicProcedure } from "../trpc";
import { notifications } from "@/server/db/schema";

/* -----------------------------------------------------
   NOTIFICATION ROUTER (In-app only)
----------------------------------------------------- */

export const notificationRouter = router({
  /* ---------------------------------
     Get my notifications
  ---------------------------------- */
  myNotifications: protectedProcedure.query(({ ctx }) => {
    return ctx.db.query.notifications.findMany({
      where: eq(notifications.userId, ctx.dbUser.id),
      orderBy: (notifications, { desc }) => [
        desc(notifications.createdAt),
      ],
    });
  }),

  /* ---------------------------------
     Mark notification as read
  ---------------------------------- */
  markAsRead: protectedProcedure
    .input(
      z.object({
        notificationId: z.string().uuid(),
      })
    )
    .mutation(async ({ ctx, input }) => {
      await ctx.db
        .update(notifications)
        .set({ isRead: true })
        .where(
          and(
            eq(notifications.id, input.notificationId),
            eq(notifications.userId, ctx.dbUser.id)
          )
        );

      return { success: true };
    }),

  /* ---------------------------------
     Mark ALL notifications as read
  ---------------------------------- */
  markAllAsRead: protectedProcedure.mutation(async ({ ctx }) => {
    await ctx.db
      .update(notifications)
      .set({ isRead: true })
      .where(eq(notifications.userId, ctx.dbUser.id));

    return { success: true };
  }),

  /* ---------------------------------
     Create Notification (for Postman / seeding)
  ---------------------------------- */
  create: publicProcedure
    .input(
      z.object({
        userId: z.string().uuid(),
        title: z.string().min(1),
        message: z.string().min(1),
        isRead: z.boolean().optional(),
      })
    )
    .mutation(async ({ ctx, input }) => {
      const [notification] = await ctx.db
        .insert(notifications)
        .values({
          userId: input.userId,
          title: input.title,
          message: input.message,
          isRead: input.isRead || false,
        })
        .returning();

      return notification;
    }),
});