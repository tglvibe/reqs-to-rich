import { useParams, useNavigate } from "react-router-dom";
import AppLayout from "@/components/layout/AppLayout";
import CompanyHero from "@/components/company-detail/CompanyHero";
import DetailCardPanel from "@/components/company-detail/DetailCardPanel";
import OverviewTab from "@/components/company-detail/OverviewTab";
import BusinessMarketTab from "@/components/company-detail/BusinessMarketTab";
import LeadershipTab from "@/components/company-detail/LeadershipTab";
import FinancialsTab from "@/components/company-detail/FinancialsTab";
import TechnologyTab from "@/components/company-detail/TechnologyTab";
import CultureTab from "@/components/company-detail/CultureTab";
import RiskComplianceTab from "@/components/company-detail/RiskComplianceTab";
import StrategyTab from "@/components/company-detail/StrategyTab";
import { getCompanyById } from "@/data/companies";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const tabs = [
  { value: "overview", label: "Overview" },
  { value: "business", label: "Business & Market" },
  { value: "leadership", label: "Leadership" },
  { value: "financials", label: "Financials" },
  { value: "technology", label: "Tech & Innovation" },
  { value: "culture", label: "Culture & Work Life" },
  { value: "risk", label: "Risk & ESG" },
  { value: "strategy", label: "Strategy & Outlook" },
];

export default function CompanyDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const company = getCompanyById(Number(id));

  if (!company) {
    return (
      <AppLayout>
        <div className="flex flex-col items-center justify-center py-20">
          <p className="text-lg text-muted-foreground mb-4">Company not found</p>
          <button onClick={() => navigate("/companies")} className="text-sm text-primary hover:underline">
            Back to Companies
          </button>
        </div>
      </AppLayout>
    );
  }

  return (
    <AppLayout>
      {/* Hero + Side Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_280px] gap-6 mb-6">
        <CompanyHero company={company} />
        <div className="lg:pt-10">
          <DetailCardPanel company={company} />
        </div>
      </div>

      {/* Remaining Tabs */}
      <Tabs defaultValue="overview" className="w-full">
        <TabsList className="w-full justify-start overflow-x-auto scrollbar-hide flex-nowrap bg-transparent border-b border-border rounded-none px-0 h-auto gap-0">
          {tabs.map((tab) => (
            <TabsTrigger
              key={tab.value}
              value={tab.value}
              className="whitespace-nowrap rounded-none border-b-2 border-transparent px-4 py-3 text-sm font-medium text-muted-foreground transition-colors data-[state=active]:border-primary data-[state=active]:text-foreground data-[state=active]:bg-transparent data-[state=active]:shadow-none hover:text-foreground"
            >
              {tab.label}
            </TabsTrigger>
          ))}
        </TabsList>
        <TabsContent value="overview"><OverviewTab company={company} /></TabsContent>
        <TabsContent value="business"><BusinessMarketTab company={company} /></TabsContent>
        <TabsContent value="leadership"><LeadershipTab company={company} /></TabsContent>
        <TabsContent value="financials"><FinancialsTab company={company} /></TabsContent>
        <TabsContent value="technology"><TechnologyTab company={company} /></TabsContent>
        <TabsContent value="culture"><CultureTab company={company} /></TabsContent>
        <TabsContent value="risk"><RiskComplianceTab company={company} /></TabsContent>
        <TabsContent value="strategy"><StrategyTab company={company} /></TabsContent>
      </Tabs>
    </AppLayout>
  );
}
