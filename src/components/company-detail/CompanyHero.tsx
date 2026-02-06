import { useNavigate } from "react-router-dom";
import { Globe, Linkedin, Twitter, Instagram, Facebook, Mail, MapPin, Users } from "lucide-react";
import DetailCardPanel from "./DetailCardPanel";
import type { CompanyFull } from "@/data/companies";

interface CompanyHeroProps {
  company: CompanyFull;
}

export default function CompanyHero({ company }: CompanyHeroProps) {
  const navigate = useNavigate();

  const socialLinks = [
    { url: company.website_url, icon: Globe, label: "Website" },
    { url: company.linkedin_url, icon: Linkedin, label: "LinkedIn" },
    { url: company.twitter_handle?.startsWith("@") ? `https://twitter.com/${company.twitter_handle.slice(1)}` : company.twitter_handle, icon: Twitter, label: "Twitter" },
    { url: company.instagram_url, icon: Instagram, label: "Instagram" },
    { url: company.facebook_url, icon: Facebook, label: "Facebook" },
  ].filter((l) => l.url && l.url !== "NA");

  return (
    <div className="mb-6">
      <button onClick={() => navigate(-1)} className="mb-4 text-sm text-muted-foreground hover:text-foreground transition-colors">
        ← Back
      </button>
      <div className="rounded-2xl border border-border bg-card p-6 sm:p-8 shadow-card">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-start">
          {/* Left: Company info */}
          <div className="flex flex-col gap-6 sm:flex-row sm:items-start flex-1 min-w-0">
            <img
              src={company.logo_url}
              alt={company.short_name}
              className="h-20 w-20 rounded-xl border border-border bg-card object-contain p-2 shadow-sm"
              onError={(e) => { e.currentTarget.src = "/placeholder.svg"; }}
            />
            <div className="flex-1 min-w-0">
              <div className="flex flex-wrap items-center gap-3 mb-2">
                <h1 className="text-2xl font-bold text-foreground sm:text-3xl">{company.name}</h1>
                <span className="inline-flex items-center rounded-full bg-gold-light px-3 py-1 text-xs font-semibold text-accent-foreground border border-gold/20">
                  {company.category}
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground mb-4">
                <span className="flex items-center gap-1.5"><MapPin className="h-3.5 w-3.5" />{company.headquarters_address}</span>
                <span className="flex items-center gap-1.5"><Users className="h-3.5 w-3.5" />{company.employee_size}</span>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                {socialLinks.map((link) => (
                  <a
                    key={link.label}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-secondary text-muted-foreground transition-colors hover:bg-primary hover:text-primary-foreground hover:border-primary"
                    title={link.label}
                  >
                    <link.icon className="h-4 w-4" />
                  </a>
                ))}
                {company.primary_contact_email && company.primary_contact_email !== "NA" && (
                  <a
                    href={`mailto:${company.primary_contact_email}`}
                    className="flex items-center gap-1.5 rounded-lg border border-border bg-secondary px-3 py-2 text-xs font-medium text-muted-foreground transition-colors hover:bg-primary hover:text-primary-foreground hover:border-primary"
                  >
                    <Mail className="h-3.5 w-3.5" />
                    Contact
                  </a>
                )}
              </div>
            </div>
          </div>

          {/* Right: Detail Cards */}
          <div className="lg:w-[200px] lg:shrink-0 border-t lg:border-t-0 lg:border-l border-border pt-4 lg:pt-0 lg:pl-5">
            <DetailCardPanel company={company} />
          </div>
        </div>
      </div>
    </div>
  );
}