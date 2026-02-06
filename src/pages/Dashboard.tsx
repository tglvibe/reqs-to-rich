import { Building2, Crown, Star, Sparkles, Briefcase } from "lucide-react";
import AppLayout from "@/components/layout/AppLayout";
import SummaryCard from "@/components/dashboard/SummaryCard";
import GlobalSearch from "@/components/dashboard/GlobalSearch";
import { companiesFull } from "@/data/companies";

const categoryConfig: Record<string, { icon: any; accent: string }> = {
  Marquee: { icon: Crown, accent: "bg-accent" },
  "Super Dream": { icon: Sparkles, accent: "bg-primary" },
  Dream: { icon: Star, accent: "bg-primary/80" },
  Regular: { icon: Briefcase, accent: "bg-muted-foreground/20" },
};

export default function Dashboard() {
  const total = companiesFull.length;
  const categoryCounts: Record<string, number> = {};
  companiesFull.forEach((c) => {
    categoryCounts[c.category] = (categoryCounts[c.category] || 0) + 1;
  });

  const summaryCards = [
    { label: "Total Companies", value: total, icon: Building2, accentClass: "bg-primary" },
    { label: "Marquee", value: categoryCounts["Marquee"] || 0, icon: Crown, accentClass: "bg-accent" },
    { label: "Super Dream", value: categoryCounts["Super Dream"] || 0, icon: Sparkles, accentClass: "bg-primary" },
    { label: "Dream", value: categoryCounts["Dream"] || 0, icon: Star, accentClass: "bg-primary/70" },
    { label: "Regular", value: categoryCounts["Regular"] || 0, icon: Briefcase, accentClass: undefined },
  ];

  return (
    <AppLayout>
      <header className="mb-10">
        <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          Company Intelligence
        </h1>
        <p className="mt-2 text-base text-muted-foreground">
          Explore, research, and prepare — your placement journey starts here.
        </p>
      </header>

      {/* Summary Cards */}
      <section className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5 mb-10">
        {summaryCards.map((card) => (
          <SummaryCard key={card.label} {...card} />
        ))}
      </section>

      {/* Global Search */}
      <section className="mb-10">
        <div className="relative rounded-2xl border border-border bg-gradient-to-br from-card via-card to-surface p-8 sm:p-12 shadow-card">
          <div className="text-center mb-6">
            <h2 className="text-xl font-semibold text-foreground sm:text-2xl">
              Find Your Target Company
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Search by name, category, or sector
            </p>
          </div>
          <GlobalSearch />
        </div>
      </section>

      {/* Quick Stats */}
      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <div className="rounded-xl border border-border bg-card p-5 shadow-card">
          <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-2">Categories</p>
          <div className="flex flex-wrap gap-2">
            {Object.entries(categoryCounts).map(([cat, count]) => (
              <span key={cat} className="inline-flex items-center gap-1.5 rounded-full bg-secondary px-3 py-1 text-xs font-medium text-secondary-foreground">
                {cat}
                <span className="inline-flex h-4 w-4 items-center justify-center rounded-full bg-primary/10 text-[10px] font-bold text-primary">
                  {count}
                </span>
              </span>
            ))}
          </div>
        </div>
        <div className="rounded-xl border border-border bg-card p-5 shadow-card">
          <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-2">Total Sectors Covered</p>
          <p className="text-2xl font-bold text-foreground">
            {new Set(companiesFull.flatMap((c) => c.focus_sectors?.split(";").map((s: string) => s.trim()) || [])).size}
          </p>
        </div>
        <div className="rounded-xl border border-border bg-card p-5 shadow-card">
          <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-2">Data Points Per Company</p>
          <p className="text-2xl font-bold text-foreground">163+</p>
          <p className="text-xs text-muted-foreground mt-1">Comprehensive intelligence coverage</p>
        </div>
      </section>
    </AppLayout>
  );
}