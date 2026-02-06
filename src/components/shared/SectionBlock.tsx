import { cn } from "@/lib/utils";
import { LucideIcon } from "lucide-react";

interface SectionBlockProps {
  title: string;
  icon?: LucideIcon;
  children: React.ReactNode;
  className?: string;
}

export default function SectionBlock({ title, icon: Icon, children, className }: SectionBlockProps) {
  return (
    <section className={cn("animate-fade-in", className)}>
      <div className="flex items-center gap-2.5 mb-4">
        {Icon && (
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/5">
            <Icon className="h-4 w-4 text-primary" />
          </div>
        )}
        <h3 className="text-base font-semibold text-foreground">{title}</h3>
      </div>
      <div className="rounded-xl border border-border bg-card p-5 shadow-card">
        {children}
      </div>
    </section>
  );
}