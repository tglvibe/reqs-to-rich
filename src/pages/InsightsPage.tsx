import { Lightbulb } from "lucide-react";
import AppLayout from "@/components/layout/AppLayout";

export default function InsightsPage() {
  return (
    <AppLayout>
      <header className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight text-foreground">Insights</h1>
        <p className="mt-1 text-sm text-muted-foreground">Placement trends and intelligence highlights</p>
      </header>
      <div className="flex flex-col items-center justify-center rounded-2xl border border-border bg-card p-16 shadow-card">
        <Lightbulb className="h-16 w-16 text-muted-foreground/30 mb-4" />
        <h2 className="text-lg font-semibold text-foreground mb-2">Coming Soon</h2>
        <p className="text-sm text-muted-foreground text-center max-w-md">
          Placement insights, sector trends, and aggregated analytics will be available here
          as more company data is added to the platform.
        </p>
      </div>
    </AppLayout>
  );
}