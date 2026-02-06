import { Users } from "lucide-react";
import AppLayout from "@/components/layout/AppLayout";
import { companiesFull, parseDelimited } from "@/data/companies";

export default function HiringRoundsPage() {
  return (
    <AppLayout>
      <header className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight text-foreground">Hiring Rounds</h1>
        <p className="mt-1 text-sm text-muted-foreground">Overview of hiring activity across companies</p>
      </header>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {companiesFull.map((c) => {
          const roles = parseDelimited(c.hiring_velocity);
          return (
            <div key={c.company_id} className="rounded-xl border border-border bg-card p-5 shadow-card">
              <div className="flex items-center gap-3 mb-4">
                <img
                  src={c.logo_url}
                  alt={c.short_name}
                  className="h-10 w-10 rounded-lg border border-border bg-card object-contain p-1"
                  onError={(e) => { e.currentTarget.src = "/placeholder.svg"; }}
                />
                <div>
                  <p className="text-sm font-semibold text-foreground">{c.short_name}</p>
                  <p className="text-xs text-muted-foreground">{c.category}</p>
                </div>
              </div>
              <div className="space-y-2">
                {roles.map((r, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <Users className="h-3 w-3 text-muted-foreground" />
                    <span className="text-xs text-muted-foreground">{r}</span>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </AppLayout>
  );
}