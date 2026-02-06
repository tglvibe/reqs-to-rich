import { Rocket, Video, MessageSquare } from "lucide-react";
import SectionBlock from "@/components/shared/SectionBlock";
import InfoField from "@/components/shared/InfoField";
import type { CompanyFull } from "@/data/companies";

export default function InnovXTab({ company }: { company: CompanyFull }) {
  return (
    <div className="space-y-6 py-4">
      <SectionBlock title="Case Studies & Impact" icon={Rocket}>
        <InfoField label="Case Studies" value={company.case_studies} type="chips" chipVariant="gold" />
      </SectionBlock>
      <SectionBlock title="Innovation Roadmap" icon={Rocket}>
        <div className="space-y-4">
          <InfoField label="Innovation Roadmap" value={company.innovation_roadmap} type="chips" />
          <InfoField label="Product Pipeline" value={company.product_pipeline} type="chips" />
        </div>
      </SectionBlock>
      <SectionBlock title="Media & Testimonials" icon={Video}>
        <div className="space-y-4">
          {company.marketing_video_url && company.marketing_video_url !== "NA" && (
            <div>
              <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-2">Marketing Video</p>
              <a href={company.marketing_video_url} target="_blank" rel="noopener noreferrer" className="text-sm text-primary hover:underline flex items-center gap-1.5">
                <Video className="h-4 w-4" /> Watch on YouTube
              </a>
            </div>
          )}
          <InfoField label="Customer Testimonials" value={company.customer_testimonials} type="chips" />
        </div>
      </SectionBlock>
    </div>
  );
}