import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

type AnalyticsItem = {
  title: string;
  value: string;
  description?: string;
};

export default function AnalyticsCard() {
  const analytics: AnalyticsItem[] = [
    {
      title: "Total Food Listings",
      value: "42",
      description: "All time",
    },
    {
      title: "Successful Pickups",
      value: "28",
      description: "Completed",
    },
    {
      title: "Pending Pickups",
      value: "6",
      description: "Awaiting NGOs",
    },
    {
      title: "Notifications",
      value: "14",
      description: "Unread",
    },
  ];

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {analytics.map((item) => (
        <Card key={item.title}>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              {item.title}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{item.value}</div>
            {item.description && (
              <p className="text-xs text-muted-foreground">
                {item.description}
              </p>
            )}
          </CardContent>
        </Card>
      ))}
    </div>
  );
}