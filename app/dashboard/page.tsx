import DashboardLayout from "@/components/layout/DashboardLayout";
import DashboardHeader from "@/components/dashboard/DashboardHeader";
import MetricCard from "@/components/dashboard/MetricCard";
import ChartCard from "@/components/dashboard/ChartCard";

import RevenueChart from "@/components/charts/RevenueChart";
import MarginChart from "@/components/charts/MarginChart";
import GrossMarginTrend from "@/components/charts/GrossMarginTrend";

export default function DashboardPage() {
  return (
    <DashboardLayout>
      <DashboardHeader />

      {/* KPI Cards */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4">
        <MetricCard
          title="Revenue"
          value="$12.4M"
          change="+12.8%"
        />

        <MetricCard
          title="Gross Margin"
          value="34.6%"
          change="-2.3%"
          positive={false}
        />

        <MetricCard
          title="ARR"
          value="$8.2M"
          change="+6.4%"
        />

        <MetricCard
          title="Active Customers"
          value="2,438"
          change="+142"
        />
      </div>

      {/* Revenue & Margin Charts */}
      <div className="mt-10 grid gap-6 lg:grid-cols-2">
        <ChartCard title="Revenue vs COGS">
          <RevenueChart />
        </ChartCard>

        <ChartCard title="Margin by Region">
          <MarginChart />
        </ChartCard>
      </div>

      {/* Gross Margin Trend */}
      <div className="mt-10">
        <ChartCard title="Gross Margin Trend">
          <GrossMarginTrend />
        </ChartCard>
      </div>
    </DashboardLayout>
  );
}