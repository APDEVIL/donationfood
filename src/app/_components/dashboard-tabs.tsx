/** biome-ignore-all assist/source/organizeImports: <explanation> */
"use client";

import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import FoodTable from "./food-table";
import PickupTable from "./pickups-tables";
import NotificationTable from "./notifications-table";
import SessionTable from "./sessions-table";

export default function DashboardTabs() {
  return (
    <Tabs defaultValue="food" className="w-full">
      <TabsList className="mb-4">
        <TabsTrigger value="food">Food Listings</TabsTrigger>
        <TabsTrigger value="pickups">Pickups</TabsTrigger>
        <TabsTrigger value="notifications">Notifications</TabsTrigger>
        <TabsTrigger value="sessions">Sessions</TabsTrigger>
      </TabsList>

      <TabsContent value="food">
        <FoodTable />
      </TabsContent>

      <TabsContent value="pickups">
        <PickupTable />
      </TabsContent>

      <TabsContent value="notifications">
        <NotificationTable />
      </TabsContent>

      <TabsContent value="sessions">
        <SessionTable />
      </TabsContent>
    </Tabs>
  );
}