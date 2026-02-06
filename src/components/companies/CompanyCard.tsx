import { useNavigate } from "react-router-dom";
import { MapPin, Users, TrendingUp, Globe } from "lucide-react";
import type { CompanyShort } from "@/data/companies";
import { parseDelimited } from "@/data/companies";

interface CompanyCardProps {
  company: CompanyShort;
}

export default function CompanyCard({ company }: CompanyCardProps) {
  const navigate = useNavigate();
  const countries = parseDelimited(company.operating_countries);
  const offices = parseDelimited(company.office_locations);

  return (
    <button
      onClick={() => navigate(`/company/${company.company_id}`)}
      className="group flex flex-col items-start rounded-xl border border-border bg-card p-5 text-left shadow-card transition-all duration-300 hover:shadow-card-hover hover:-translate-y-1 focus:outline-none focus:ring-2 focus:ring-primary/20"
    >
      <div className="flex w-full items-start justify-between mb-4">
        <img
          src={company.logo_url}
          alt={company.short_name}
          className="h-12 w-12 rounded-lg border border-border bg-card object-contain p-1.5"
          onError={(e) => {
            e.currentTarget.src = "/placeholder.svg";
          }}
        />
        <span className="inline-flex items-center rounded-full bg-gold-light px-2.5 py-0.5 text-xs font-medium text-accent-foreground border border-gold/20">
          {company.category}
        </span>
      </div>

      <h3 className="text-base font-semibold text-foreground group-hover:text-primary transition-colors">
        {company.name}
      </h3>

      <div className="mt-3 w-full space-y-2">
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <Users className="h-3.5 w-3.5 shrink-0" />
          <span>{company.employee_size}</span>
        </div>
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <TrendingUp className="h-3.5 w-3.5 shrink-0" />
          <span>YoY Growth: {company.yoy_growth_rate}</span>
        </div>
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <Globe className="h-3.5 w-3.5 shrink-0" />
          <span>{countries.length} countries</span>
        </div>
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <MapPin className="h-3.5 w-3.5 shrink-0" />
          <span>{offices.slice(0, 3).join(" · ")}{offices.length > 3 ? ` +${offices.length - 3}` : ""}</span>
        </div>
      </div>

      <div className="mt-4 w-full pt-3 border-t border-border">
        <div className="flex flex-wrap gap-1">
          {countries.slice(0, 4).map((c) => (
            <span key={c} className="text-[10px] rounded-full bg-secondary px-2 py-0.5 text-muted-foreground">
              {c}
            </span>
          ))}
          {countries.length > 4 && (
            <span className="text-[10px] rounded-full bg-secondary px-2 py-0.5 text-muted-foreground">
              +{countries.length - 4}
            </span>
          )}
        </div>
      </div>
    </button>
  );
}