"use client";

import RevenueChart from "@/components/charts/RevenueChart";
import MarginChart from "@/components/charts/MarginChart";
import {
    TrendingDown,
    Lightbulb,
    BarChart3
} from "lucide-react";

export default function AnalysisCard() {

    return (

        <div className="space-y-8">

            {/* Executive Summary */}

            <section className="rounded-3xl border border-slate-800 bg-[#111827] p-7">

                <h2 className="flex items-center gap-3 text-xl font-semibold">

                    <BarChart3
                        className="text-cyan-400"
                    />

                    Executive Summary

                </h2>

                <p className="mt-5 leading-8 text-slate-300">

                    European gross margin declined by
                    <span className="font-semibold text-white">

                        {" "}2.3%

                    </span>

                    due to higher logistics expenses,
                    manufacturing costs and weaker
                    enterprise renewals.

                </p>

            </section>

            {/* Revenue */}

            <section className="rounded-3xl border border-slate-800 bg-[#111827] p-7">

                <h2 className="mb-5 font-semibold text-xl">

                    Revenue vs COGS

                </h2>

                <RevenueChart />

            </section>

            {/* Margin */}

            <section className="rounded-3xl border border-slate-800 bg-[#111827] p-7">

                <h2 className="mb-5 font-semibold text-xl">

                    Margin by Region

                </h2>

                <MarginChart />

            </section>

            {/* Recommendations */}

            <section className="rounded-3xl border border-slate-800 bg-[#111827] p-7">

                <h2 className="flex items-center gap-3 text-xl font-semibold">

                    <Lightbulb
                        className="text-yellow-400"
                    />

                    Recommendations

                </h2>

                <ul className="mt-5 space-y-3 text-slate-300">

                    <li>

                        ✓ Optimize freight contracts

                    </li>

                    <li>

                        ✓ Review pricing in Europe

                    </li>

                    <li>

                        ✓ Analyze Germany profitability

                    </li>

                    <li>

                        ✓ Monitor supplier cost increases

                    </li>

                </ul>

            </section>

            {/* Follow Up */}

            <section className="rounded-3xl border border-slate-800 bg-[#111827] p-7">

                <h2 className="flex items-center gap-3 text-xl font-semibold">

                    <TrendingDown
                        className="text-violet-400"
                    />

                    Suggested Follow-ups

                </h2>

                <div className="mt-6 flex flex-wrap gap-4">

                    {[
                        "Compare Germany vs France",
                        "Explain Logistics Costs",
                        "Revenue Forecast",
                        "Top Customers",
                    ].map((item) => (

                        <button
                            key={item}
                            className="rounded-full border border-slate-700 px-5 py-3 transition hover:border-cyan-500 hover:bg-slate-900"
                        >

                            {item}

                        </button>

                    ))}

                </div>

            </section>

        </div>

    );

}