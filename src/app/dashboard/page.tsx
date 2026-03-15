import AnalyticsCard from "@/app/_components/analytics-card";
import DashboardTabs from "@/app/_components/dashboard-tabs";

export default function DashboardPage() {
  return (
    <div className="space-y-6 p-6">
      {/* Page Title */}
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Dashboard</h1>
        <p className="text-muted-foreground">
          Manage food listings, pickups, notifications, and sessions
        </p>
      </div>

      {/* Analytics Overview */}
      <AnalyticsCard />

      {/* Main Dashboard Content */}
      <DashboardTabs />
    </div>
  );
}