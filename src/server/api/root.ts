/** biome-ignore-all assist/source/organizeImports: <explanation> */
import { router } from "./trpc";
import { userRouter } from "./routers/user.router";
import { foodRouter } from "./routers/food.router"; // ✅ Correct import
import { pickupRouter } from "./routers/pickup.router";
import { notificationRouter } from "./routers/notification.router";
import { analyticsRouter } from "./routers/analytics.router";

/* -----------------------------------------------------
   ROOT API ROUTER
----------------------------------------------------- */

export const appRouter = router({
  user: userRouter,
  food: foodRouter,
  pickup: pickupRouter,
  notification: notificationRouter,
  analytics: analyticsRouter,
});

export type AppRouter = typeof appRouter;

export const createCaller = appRouter.createCaller;