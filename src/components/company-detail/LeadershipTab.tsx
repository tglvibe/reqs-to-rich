import { UserCircle, Users, Phone } from "lucide-react";
import SectionBlock from "@/components/shared/SectionBlock";
import InfoField from "@/components/shared/InfoField";
import { parseDelimited } from "@/data/companies";
import type { CompanyFull } from "@/data/companies";

export default function LeadershipTab({ company }: { company: CompanyFull }) {
  const leaders = parseDelimited(company.key_leaders).map((l) => {
    const parts = l.split(",");
    return { name: parts[0]?.trim(), title: parts[1]?.trim() || "" };
  });

  return (
    <div className="space-y-6 py-4">
      <SectionBlock title="CEO" icon={UserCircle}>
        <div className="grid gap-4 sm:grid-cols-2">
          <InfoField label="Name" value={company.ceo_name} />
          <InfoField label="LinkedIn" value={company.ceo_linkedin_url} type="link" />
        </div>
      </SectionBlock>
      <SectionBlock title="Key Leaders" icon={Users}>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {leaders.map((l, i) => (
            <div key={i} className="rounded-lg border border-border bg-secondary/50 p-3">
              <p className="text-sm font-semibold text-foreground">{l.name}</p>
              <p className="text-xs text-muted-foreground">{l.title}</p>
            </div>
          ))}
        </div>
        <div className="mt-4">
          <InfoField label="Board Members" value={company.board_members} type="chips" />
        </div>
      </SectionBlock>
      <SectionBlock title="Access & Introductions" icon={Users}>
        <div className="space-y-4">
          <InfoField label="Warm Intro Pathways" value={company.warm_intro_pathways} type="chips" />
          <InfoField label="Decision Maker Access" value={company.decision_maker_access} />
        </div>
      </SectionBlock>
      <SectionBlock title="Contact Information" icon={Phone}>
        <div className="grid gap-4 sm:grid-cols-2">
          <InfoField label="Primary Email" value={company.primary_contact_email} type="email" />
          <InfoField label="Primary Phone" value={company.primary_phone_number} />
          <InfoField label="Contact Person" value={company.contact_person_name} />
          <InfoField label="Contact Title" value={company.contact_person_title} />
          <InfoField label="Contact Email" value={company.contact_person_email} type="email" />
          <InfoField label="Contact Phone" value={company.contact_person_phone} />
        </div>
      </SectionBlock>
    </div>
  );
}