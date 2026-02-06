import { BookOpen, Code, Brain, Layers } from "lucide-react";
import SectionBlock from "@/components/shared/SectionBlock";
import InfoField from "@/components/shared/InfoField";
import type { CompanyFull } from "@/data/companies";

export default function SkillsTab({ company }: { company: CompanyFull }) {
  return (
    <div className="space-y-6 py-4">
      <SectionBlock title="Required Technology Skills" icon={Code}>
        <InfoField label="Tech Stack" value={company.tech_stack} type="chips" chipVariant="gold" />
      </SectionBlock>
      <SectionBlock title="Skill Relevance & Tools" icon={Brain}>
        <div className="grid gap-4 sm:grid-cols-2">
          <InfoField label="Skill Relevance" value={company.skill_relevance} />
          <InfoField label="Tools Access" value={company.tools_access} type="chips" />
        </div>
      </SectionBlock>
      <SectionBlock title="Learning & Growth" icon={BookOpen}>
        <div className="grid gap-4 sm:grid-cols-2">
          <InfoField label="Learning Culture" value={company.learning_culture} type="chips" />
          <InfoField label="Exposure Quality" value={company.exposure_quality} />
          <InfoField label="Mentorship Availability" value={company.mentorship_availability} type="chips" />
          <InfoField label="Cross-Functional Exposure" value={company.cross_functional_exposure} type="chips" />
        </div>
      </SectionBlock>
      <SectionBlock title="Bloom's Taxonomy Skill Model" icon={Layers}>
        <div className="rounded-lg bg-secondary/50 border border-border p-6 text-center">
          <Layers className="h-10 w-10 text-muted-foreground/40 mx-auto mb-3" />
          <p className="text-sm font-medium text-foreground mb-1">Skill Matrix Coming Soon</p>
          <p className="text-xs text-muted-foreground max-w-md mx-auto">
            The detailed Bloom's Taxonomy skill matrix (CU → AP → AN → EV → CR) with proficiency levels 
            will be rendered here once skill-specific data is available in the company dataset.
          </p>
        </div>
      </SectionBlock>
    </div>
  );
}