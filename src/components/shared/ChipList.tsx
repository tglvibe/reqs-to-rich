import { cn } from "@/lib/utils";
import { parseDelimited } from "@/data/companies";

interface ChipListProps {
  value: string | undefined | null;
  delimiter?: string;
  variant?: "default" | "outline" | "gold";
  className?: string;
}

export default function ChipList({ value, delimiter = ";", variant = "default", className }: ChipListProps) {
  const items = parseDelimited(value, delimiter);
  if (items.length === 0) return <span className="text-sm text-muted-foreground">—</span>;

  return (
    <div className={cn("flex flex-wrap gap-1.5", className)}>
      {items.map((item, i) => (
        <span
          key={i}
          className={cn(
            "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium transition-colors",
            variant === "default" && "bg-secondary text-secondary-foreground",
            variant === "outline" && "border border-border text-muted-foreground",
            variant === "gold" && "bg-gold-light text-accent-foreground border border-gold/20"
          )}
        >
          {item}
        </span>
      ))}
    </div>
  );
}