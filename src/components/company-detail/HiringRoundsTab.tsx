import { Briefcase, DollarSign, Gift, UserCheck } from "lucide-react";
import SectionBlock from "@/components/shared/SectionBlock";
import InfoField from "@/components/shared/InfoField";
import { parseDelimited } from "@/data/companies";
import type { CompanyFull } from "@/data/companies";

export default function HiringRoundsTab({ company }: { company: CompanyFull }) {
  const roles = parseDelimited(company.hiring_velocity).map((r) => {
    const match = r.match(/^(.+?)~?([\d,]+)\s*open roles?$/i);
    if (match) return { role: match[1].trim(), openings: match[2].trim() };
    return { role: r, openings: "" };
  });

  return (
    <div className="space-y-6 py-4">
      <SectionBlock title="Hiring Velocity" icon={Briefcase}>
        <div className="grid gap-3 sm:grid-cols-2">
          {roles.map((r, i) => (
            <div key={i} className="flex items-center justify-between rounded-lg border border-border bg-secondary/50 p-4">
              <span className="text-sm font-medium text-foreground">{r.role}</span>
              {r.openings && (
                <span className="text-xs font-semibold text-primary bg-primary/10 rounded-full px-2.5 py-1">
                  ~{r.openings} roles
                </span>
              )}
            </div>
          ))}
        </div>
      </SectionBlock>
      <SectionBlock title="Compensation Structure" icon={DollarSign}>
        <div className="grid gap-4 sm:grid-cols-2">
          <InfoField label="Fixed vs Variable Pay" value={company.fixed_vs_variable_pay} />
          <InfoField label="Bonus Predictability" value={company.bonus_predictability} />
          <InfoField label="ESOPs & Incentives" value={company.esops_incentives} type="chips" />
        </div>
      </SectionBlock>
      <SectionBlock title="Benefits & Support" icon={Gift}>
        <div className="grid gap-4 sm:grid-cols-2">
          <InfoField label="Family Health Insurance" value={company.family_health_insurance} type="chips" />
          <InfoField label="Relocation Support" value={company.relocation_support} type="chips" />
          <InfoField label="Lifestyle Benefits" value={company.lifestyle_benefits} type="chips" />
        </div>
      </SectionBlock>
      <SectionBlock title="Onboarding & Role" icon={UserCheck}>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <InfoField label="Onboarding Quality" value={company.onboarding_quality} />
          <InfoField label="Role Clarity" value={company.role_clarity} />
          <InfoField label="Early Ownership" value={company.early_ownership} />
          <InfoField label="Work Impact" value={company.work_impact} type="chips" />
        </div>
      </SectionBlock>
    </div>
  );
}