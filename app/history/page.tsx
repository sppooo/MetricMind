"use client";

import DashboardLayout from "@/components/layout/DashboardLayout";
import HistoryCard from "@/components/history/HistoryCard";
import { Search } from "lucide-react";

const conversations = [
  {
    date: "Today",
    items: [
      "Why did European margins drop?",
      "Compare Revenue vs COGS",
      "Gross Margin Trend",
    ],
  },
  {
    date: "Yesterday",
    items: [
      "Top Performing Regions",
      "ARR Analysis",
    ],
  },
  {
    date: "Last Week",
    items: [
      "Customer Churn",
      "Sales Forecast",
    ],
  },
];

export default function HistoryPage() {
  return (
    <DashboardLayout>

      <div className="max-w-5xl">

        <h1 className="text-5xl font-bold">
          Conversation History
        </h1>

        <p className="mt-3 text-slate-400">
          Browse previous MetricMind analyses.
        </p>

        <div className="mt-8 flex items-center rounded-2xl border border-slate-700 bg-[#111827] px-5 py-4">

          <Search
            size={18}
            className="mr-3 text-slate-500"
          />

          <input
            placeholder="Search previous conversations..."
            className="flex-1 bg-transparent outline-none placeholder:text-slate-500"
          />

        </div>

        <div className="mt-10 space-y-8">

          {conversations.map((section) => (

            <div key={section.date}>

              <h2 className="mb-5 text-xl font-semibold text-cyan-400">

                {section.date}

              </h2>

              <div className="space-y-4">

                {section.items.map((item) => (

                  <HistoryCard
                    key={item}
                    title={item}
                  />

                ))}

              </div>

            </div>

          ))}

        </div>

      </div>

    </DashboardLayout>
  );
}