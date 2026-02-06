import { Info, Building, Globe, Users, Eye, History, Award, Star } from "lucide-react";
import SectionBlock from "@/components/shared/SectionBlock";
import InfoField from "@/components/shared/InfoField";
import type { CompanyFull } from "@/data/companies";
import { formatFollowers } from "@/data/companies";

export default function OverviewTab({ company }: { company: CompanyFull }) {
  return (
    <div className="space-y-6 py-4">
      <SectionBlock title="About" icon={Info}>
        <p className="text-sm text-foreground/80 leading-relaxed">{company.overview_text}</p>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 mt-4">
          <InfoField label="Nature" value={company.nature_of_company} />
          <InfoField label="Founded" value={company.incorporation_year} />
          <InfoField label="Headquarters" value={company.headquarters_address} />
        </div>
      </SectionBlock>

      <SectionBlock title="Global Presence" icon={Globe}>
        <div className="space-y-4">
          <InfoField label="Operating Countries" value={company.operating_countries} type="chips" />
          <InfoField label="Office Count" value={company.office_count} />
          <InfoField label="Office Locations" value={company.office_locations} type="chips" />
        </div>
      </SectionBlock>

      <SectionBlock title="Workforce" icon={Users}>
        <div className="grid gap-4 sm:grid-cols-2">
          <InfoField label="Employee Size" value={company.employee_size} />
          <InfoField label="Employee Turnover" value={company.employee_turnover} />
          <InfoField label="Avg Retention Tenure" value={company.avg_retention_tenure} />
          <InfoField label="Hiring Velocity" value={company.hiring_velocity} type="chips" />
        </div>
      </SectionBlock>

      <SectionBlock title="Vision & Mission" icon={Eye}>
        <div className="space-y-4">
          <InfoField label="Vision" value={company.vision_statement} />
          <InfoField label="Mission" value={company.mission_statement} />
          <InfoField label="Core Values" value={company.core_values} type="chips" chipVariant="gold" />
        </div>
      </SectionBlock>

      <SectionBlock title="History & News" icon={History}>
        <div className="space-y-4">
          <InfoField label="Timeline" value={company.history_timeline} />
          <InfoField label="Recent News" value={company.recent_news} type="chips" />
        </div>
      </SectionBlock>

      <SectionBlock title="Recognition & Digital Presence" icon={Award}>
        <div className="space-y-4">
          <InfoField label="Awards" value={company.awards_recognitions} type="chips" chipVariant="gold" />
          <InfoField label="Brand Sentiment" value={company.brand_sentiment_score} />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <InfoField label="Social Media Followers" value={formatFollowers(company.social_media_followers)} />
            <InfoField label="Glassdoor Rating" value={company.glassdoor_rating > 10 ? "N/A" : `${company.glassdoor_rating}/5`} />
            <InfoField label="Indeed Rating" value={company.indeed_rating > 10 ? "N/A" : `${company.indeed_rating}/5`} />
            <InfoField label="Google Rating" value={company.google_rating > 10 ? "N/A" : `${company.google_rating}/5`} />
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <InfoField label="Website Quality" value={company.website_quality} />
            <InfoField label="Website Traffic Rank" value={company.website_traffic_rank} />
          </div>
        </div>
      </SectionBlock>
    </div>
  );
}