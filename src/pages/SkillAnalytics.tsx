import { BarChart3 } from "lucide-react";
import AppLayout from "@/components/layout/AppLayout";

export default function SkillAnalytics() {
  return (
    <AppLayout>
      <header className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight text-foreground">Skill Set Analytics</h1>
        <p className="mt-1 text-sm text-muted-foreground">Cross-company skill comparison matrix</p>
      </header>
      <div className="flex flex-col items-center justify-center rounded-2xl border border-border bg-card p-16 shadow-card">
        <BarChart3 className="h-16 w-16 text-muted-foreground/30 mb-4" />
        <h2 className="text-lg font-semibold text-foreground mb-2">Coming Soon</h2>
        <p className="text-sm text-muted-foreground text-center max-w-md">
          The cross-company skill comparison matrix will allow you to compare skill requirements
          across up to 5 companies using Bloom's Taxonomy dimensions.
        </p>
      </div>
    </AppLayout>
  );
}