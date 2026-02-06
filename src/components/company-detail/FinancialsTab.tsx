import { DollarSign, TrendingUp, PieChart, BarChart } from "lucide-react";
import SectionBlock from "@/components/shared/SectionBlock";
import InfoField from "@/components/shared/InfoField";
import { formatGrowthRate } from "@/data/companies";
import type { CompanyFull } from "@/data/companies";

export default function FinancialsTab({ company }: { company: CompanyFull }) {
  return (
    <div className="space-y-6 py-4">
      <SectionBlock title="Revenue & Profitability" icon={DollarSign}>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <InfoField label="Annual Revenue" value={company.annual_revenue} />
          <InfoField label="Annual Profit" value={company.annual_profit} />
          <InfoField label="Valuation" value={company.valuation} />
          <InfoField label="YoY Growth" value={formatGrowthRate(company.yoy_growth_rate)} />
          <InfoField label="Profitability Status" value={company.profitability_status} />
          <InfoField label="Market Share" value={company.market_share_percentage} />
        </div>
      </SectionBlock>
      <SectionBlock title="Revenue Mix" icon={PieChart}>
        <InfoField label="Revenue Mix" value={company.revenue_mix} type="chips" />
      </SectionBlock>
      <SectionBlock title="Investors & Funding" icon={TrendingUp}>
        <div className="space-y-4">
          <InfoField label="Key Investors" value={company.key_investors} type="chips" />
          <InfoField label="Recent Funding Rounds" value={company.recent_funding_rounds} />
          <InfoField label="Total Capital Raised" value={company.total_capital_raised} />
        </div>
      </SectionBlock>
      <SectionBlock title="Unit Economics" icon={BarChart}>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <InfoField label="Customer Acquisition Cost" value={company.customer_acquisition_cost} />
          <InfoField label="Customer Lifetime Value" value={company.customer_lifetime_value} />
          <InfoField label="CAC/LTV Ratio" value={company.cac_ltv_ratio} />
          <InfoField label="Churn Rate" value={company.churn_rate} />
          <InfoField label="Net Promoter Score" value={company.net_promoter_score} />
          <InfoField label="Customer Concentration Risk" value={company.customer_concentration_risk} />
          <InfoField label="Burn Rate" value={company.burn_rate} />
          <InfoField label="Runway" value={company.runway_months} />
          <InfoField label="Burn Multiplier" value={company.burn_multiplier} />
        </div>
      </SectionBlock>
    </div>
  );
}