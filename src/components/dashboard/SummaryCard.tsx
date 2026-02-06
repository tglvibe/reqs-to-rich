import { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface SummaryCardProps {
  label: string;
  value: number;
  icon: LucideIcon;
  accentClass?: string;
}

export default function SummaryCard({ label, value, icon: Icon, accentClass }: SummaryCardProps) {
  return (
    <div className="group relative overflow-hidden rounded-xl border border-border bg-card p-5 shadow-card transition-all duration-300 hover:shadow-card-hover hover:-translate-y-0.5">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-3xl font-bold text-foreground">{value}</p>
          <p className="mt-1 text-sm font-medium text-muted-foreground">{label}</p>
        </div>
        <div className={cn("flex h-10 w-10 items-center justify-center rounded-xl", accentClass || "bg-primary/5")}>
          <Icon className={cn("h-5 w-5", accentClass ? "text-card" : "text-primary")} />
        </div>
      </div>
      <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-primary/20 via-accent/30 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
    </div>
  );
}