import { cn } from "@/lib/utils";
import ChipList from "./ChipList";

interface InfoFieldProps {
  label: string;
  value: any;
  type?: "text" | "chips" | "link" | "email" | "number";
  delimiter?: string;
  chipVariant?: "default" | "outline" | "gold";
  className?: string;
}

export default function InfoField({
  label,
  value,
  type = "text",
  delimiter = ";",
  chipVariant = "default",
  className,
}: InfoFieldProps) {
  if (value === undefined || value === null || value === "" || value === "NA" || value === "N/A") {
    return (
      <div className={cn("space-y-1", className)}>
        <dt className="text-xs font-medium text-muted-foreground uppercase tracking-wider">{label}</dt>
        <dd className="text-sm text-muted-foreground/60">—</dd>
      </div>
    );
  }

  const renderValue = () => {
    switch (type) {
      case "chips":
        return <ChipList value={String(value)} delimiter={delimiter} variant={chipVariant} />;
      case "link":
        return (
          <a
            href={String(value)}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-primary hover:underline break-all"
          >
            {String(value)}
          </a>
        );
      case "email":
        return (
          <a href={`mailto:${value}`} className="text-sm text-primary hover:underline">
            {String(value)}
          </a>
        );
      case "number":
        return <dd className="text-sm font-semibold text-foreground">{value}</dd>;
      default:
        return <dd className="text-sm text-foreground/80 leading-relaxed">{String(value)}</dd>;
    }
  };

  return (
    <div className={cn("space-y-1.5", className)}>
      <dt className="text-xs font-medium text-muted-foreground uppercase tracking-wider">{label}</dt>
      {renderValue()}
    </div>
  );
}