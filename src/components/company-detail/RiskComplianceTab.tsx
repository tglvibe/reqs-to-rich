import { ShieldAlert, Leaf, AlertTriangle } from "lucide-react";
import SectionBlock from "@/components/shared/SectionBlock";
import InfoField from "@/components/shared/InfoField";
import type { CompanyFull } from "@/data/companies";

export default function RiskComplianceTab({ company }: { company: CompanyFull }) {
  return (
    <div className="space-y-6 py-4">
      <SectionBlock title="Regulatory & Compliance" icon={ShieldAlert}>
        <div className="space-y-4">
          <InfoField label="Regulatory Status" value={company.regulatory_status} type="chips" chipVariant="gold" />
          <InfoField label="Legal Issues" value={company.legal_issues} />
        </div>
      </SectionBlock>
      <SectionBlock title="Risk Factors" icon={AlertTriangle}>
        <div className="space-y-4">
          <InfoField label="Supply Chain Dependencies" value={company.supply_chain_dependencies} type="chips" />
          <InfoField label="Geopolitical Risks" value={company.geopolitical_risks} type="chips" />
          <InfoField label="Macro Risks" value={company.macro_risks} type="chips" />
        </div>
      </SectionBlock>
      <SectionBlock title="ESG & Sustainability" icon={Leaf}>
        <div className="space-y-4">
          <InfoField label="ESG Ratings" value={company.esg_ratings} type="chips" />
          <InfoField label="Carbon Footprint" value={company.carbon_footprint} />
          <InfoField label="Ethical Sourcing" value={company.ethical_sourcing} type="chips" />
          <InfoField label="Sustainability & CSR" value={company.sustainability_csr} type="chips" />
          <InfoField label="Crisis Behavior" value={company.crisis_behavior} />
        </div>
      </SectionBlock>
    </div>
  );
}