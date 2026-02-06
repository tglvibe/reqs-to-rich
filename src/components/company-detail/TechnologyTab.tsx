import { Cpu, Shield, Lightbulb, Wrench } from "lucide-react";
import SectionBlock from "@/components/shared/SectionBlock";
import InfoField from "@/components/shared/InfoField";
import type { CompanyFull } from "@/data/companies";

export default function TechnologyTab({ company }: { company: CompanyFull }) {
  return (
    <div className="space-y-6 py-4">
      <SectionBlock title="Tech Stack" icon={Cpu}>
        <div className="space-y-4">
          <InfoField label="Technology Stack" value={company.tech_stack} type="chips" chipVariant="gold" />
          <InfoField label="AI/ML Adoption" value={company.ai_ml_adoption_level} />
          <InfoField label="Tech Adoption Rating" value={company.tech_adoption_rating} />
          <InfoField label="Automation Level" value={company.automation_level} />
        </div>
      </SectionBlock>
      <SectionBlock title="R&D & IP" icon={Lightbulb}>
        <div className="space-y-4">
          <InfoField label="R&D Investment" value={company.r_and_d_investment} />
          <InfoField label="Intellectual Property" value={company.intellectual_property} type="chips" />
          <InfoField label="Training Spend" value={company.training_spend} />
        </div>
      </SectionBlock>
      <SectionBlock title="Security & Infrastructure" icon={Shield}>
        <InfoField label="Cybersecurity Posture" value={company.cybersecurity_posture} type="chips" />
      </SectionBlock>
      <SectionBlock title="Innovation Pipeline" icon={Wrench}>
        <div className="space-y-4">
          <InfoField label="Innovation Roadmap" value={company.innovation_roadmap} type="chips" />
          <InfoField label="Product Pipeline" value={company.product_pipeline} type="chips" />
        </div>
      </SectionBlock>
    </div>
  );
}