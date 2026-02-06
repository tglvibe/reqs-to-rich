import { Compass, Award, Globe, TrendingUp } from "lucide-react";
import SectionBlock from "@/components/shared/SectionBlock";
import InfoField from "@/components/shared/InfoField";
import type { CompanyFull } from "@/data/companies";

export default function StrategyTab({ company }: { company: CompanyFull }) {
  return (
    <div className="space-y-6 py-4">
      <SectionBlock title="Strategic Priorities" icon={Compass}>
        <div className="space-y-4">
          <InfoField label="Strategic Priorities" value={company.strategic_priorities} type="chips" chipVariant="gold" />
          <InfoField label="Future Projections" value={company.future_projections} />
        </div>
      </SectionBlock>
      <SectionBlock title="Company Profile" icon={Award}>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <InfoField label="Company Maturity" value={company.company_maturity} />
          <InfoField label="Brand Value" value={company.brand_value} />
          <InfoField label="Client Quality" value={company.client_quality} type="chips" />
          <InfoField label="Mission Clarity" value={company.mission_clarity} />
          <InfoField label="Layoff History" value={company.layoff_history} />
        </div>
      </SectionBlock>
      <SectionBlock title="Exit & Career Value" icon={TrendingUp}>
        <div className="space-y-4">
          <InfoField label="Exit Strategy History" value={company.exit_strategy_history} type="chips" />
          <InfoField label="Exit Opportunities" value={company.exit_opportunities} type="chips" chipVariant="gold" />
          <div className="grid gap-4 sm:grid-cols-2">
            <InfoField label="External Recognition" value={company.external_recognition} />
            <InfoField label="Skill Relevance" value={company.skill_relevance} />
            <InfoField label="Network Strength" value={company.network_strength} type="chips" />
            <InfoField label="Global Exposure" value={company.global_exposure} type="chips" />
          </div>
        </div>
      </SectionBlock>
      <SectionBlock title="Industry Engagement" icon={Globe}>
        <div className="space-y-4">
          <InfoField label="Industry Associations" value={company.industry_associations} type="chips" />
          <InfoField label="Event Participation" value={company.event_participation} type="chips" />
        </div>
      </SectionBlock>
    </div>
  );
}