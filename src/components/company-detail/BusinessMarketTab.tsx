import { Briefcase, Target, Shield, Handshake } from "lucide-react";
import SectionBlock from "@/components/shared/SectionBlock";
import InfoField from "@/components/shared/InfoField";
import type { CompanyFull } from "@/data/companies";

export default function BusinessMarketTab({ company }: { company: CompanyFull }) {
  return (
    <div className="space-y-6 py-4">
      <SectionBlock title="Market Focus" icon={Target}>
        <div className="space-y-4">
          <InfoField label="Focus Sectors" value={company.focus_sectors} type="chips" chipVariant="gold" />
          <InfoField label="Pain Points Addressed" value={company.pain_points_addressed} type="chips" />
          <InfoField label="Top Customers" value={company.top_customers} type="chips" />
        </div>
      </SectionBlock>
      <SectionBlock title="Offerings & Value" icon={Briefcase}>
        <div className="space-y-4">
          <InfoField label="Offerings" value={company.offerings_description} type="chips" />
          <InfoField label="Core Value Proposition" value={company.core_value_proposition} type="chips" chipVariant="gold" />
          <InfoField label="Go-to-Market Strategy" value={company.go_to_market_strategy} type="chips" />
          <InfoField label="Sales Motion" value={company.sales_motion} />
        </div>
      </SectionBlock>
      <SectionBlock title="Competitive Landscape" icon={Shield}>
        <div className="space-y-4">
          <InfoField label="Unique Differentiators" value={company.unique_differentiators} type="chips" />
          <InfoField label="Competitive Advantages" value={company.competitive_advantages} type="chips" />
          <InfoField label="Key Competitors" value={company.key_competitors} type="chips" />
          <InfoField label="Benchmark vs Peers" value={company.benchmark_vs_peers} type="chips" />
          <InfoField label="Weaknesses & Gaps" value={company.weaknesses_gaps} type="chips" />
          <InfoField label="Key Challenges" value={company.key_challenges_needs} type="chips" />
        </div>
      </SectionBlock>
      <SectionBlock title="Partnerships & Market Size" icon={Handshake}>
        <div className="space-y-4">
          <InfoField label="Technology Partners" value={company.technology_partners} type="chips" />
          <InfoField label="Partnership Ecosystem" value={company.partnership_ecosystem} type="chips" />
          <div className="grid gap-4 sm:grid-cols-3">
            <InfoField label="TAM" value={company.tam} />
            <InfoField label="SAM" value={company.sam} />
            <InfoField label="SOM" value={typeof company.som === "number" ? `${(company.som * 100).toFixed(0)}%` : company.som} />
          </div>
        </div>
      </SectionBlock>
    </div>
  );
}