import { Heart, Clock, MapPin, Shield, GraduationCap, ArrowUpRight } from "lucide-react";
import SectionBlock from "@/components/shared/SectionBlock";
import InfoField from "@/components/shared/InfoField";
import type { CompanyFull } from "@/data/companies";

export default function CultureTab({ company }: { company: CompanyFull }) {
  return (
    <div className="space-y-6 py-4">
      <SectionBlock title="Work Culture" icon={Heart}>
        <div className="grid gap-4 sm:grid-cols-2">
          <InfoField label="Culture Summary" value={company.work_culture_summary} type="chips" />
          <InfoField label="Manager Quality" value={company.manager_quality} />
          <InfoField label="Psychological Safety" value={company.psychological_safety} />
          <InfoField label="Feedback Culture" value={company.feedback_culture} type="chips" />
        </div>
      </SectionBlock>
      <SectionBlock title="Diversity & Ethics" icon={Shield}>
        <div className="grid gap-4 sm:grid-cols-2">
          <InfoField label="Diversity Metrics" value={company.diversity_metrics} type="chips" />
          <InfoField label="D&I Score" value={company.diversity_inclusion_score} type="chips" />
          <InfoField label="Ethical Standards" value={company.ethical_standards} type="chips" />
        </div>
      </SectionBlock>
      <SectionBlock title="Work-Life Balance" icon={Clock}>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <InfoField label="Typical Hours" value={company.typical_hours} />
          <InfoField label="Overtime" value={company.overtime_expectations} />
          <InfoField label="Weekend Work" value={company.weekend_work} />
          <InfoField label="Flexibility" value={company.flexibility_level} type="chips" />
          <InfoField label="Remote Policy" value={company.remote_policy_details} />
          <InfoField label="Leave Policy" value={company.leave_policy} type="chips" />
          <InfoField label="Burnout Risk" value={company.burnout_risk} />
          <InfoField label="Execution/Thinking Balance" value={company.execution_thinking_balance} />
        </div>
      </SectionBlock>
      <SectionBlock title="Location & Commute" icon={MapPin}>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <InfoField label="Location Centrality" value={company.location_centrality} />
          <InfoField label="Public Transport" value={company.public_transport_access} type="chips" />
          <InfoField label="Cab Policy" value={company.cab_policy} type="chips" />
          <InfoField label="Airport Commute" value={company.airport_commute_time} />
          <InfoField label="Office Zone" value={company.office_zone_type} />
          <InfoField label="Area Safety" value={company.area_safety} type="chips" />
        </div>
      </SectionBlock>
      <SectionBlock title="Safety & Health" icon={Shield}>
        <div className="grid gap-4 sm:grid-cols-2">
          <InfoField label="Safety Policies" value={company.safety_policies} type="chips" />
          <InfoField label="Infrastructure Safety" value={company.infrastructure_safety} type="chips" />
          <InfoField label="Emergency Preparedness" value={company.emergency_preparedness} type="chips" />
          <InfoField label="Health Support" value={company.health_support} type="chips" />
        </div>
      </SectionBlock>
      <SectionBlock title="Career Growth" icon={ArrowUpRight}>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <InfoField label="Internal Mobility" value={company.internal_mobility} />
          <InfoField label="Promotion Clarity" value={company.promotion_clarity} type="chips" />
        </div>
      </SectionBlock>
    </div>
  );
}