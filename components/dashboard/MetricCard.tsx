import {
  ArrowDownRight,
  ArrowUpRight,
} from "lucide-react";

interface Props {
  title: string;
  value: string;
  change: string;
  positive?: boolean;
}

export default function MetricCard({
  title,
  value,
  change,
  positive = true,
}: Props) {
  return (
    <div className="rounded-3xl border border-slate-800 bg-gradient-to-br from-[#111827] to-[#0F172A] p-7 transition duration-300 hover:-translate-y-1 hover:border-cyan-500/40">

      <p className="text-sm text-slate-400">
        {title}
      </p>

      <h2 className="mt-4 text-4xl font-bold">
        {value}
      </h2>

      <div
        className={`mt-5 flex items-center gap-2 ${
          positive
            ? "text-green-400"
            : "text-red-400"
        }`}
      >
        {positive ? (
          <ArrowUpRight size={18} />
        ) : (
          <ArrowDownRight size={18} />
        )}

        {change}

        <span className="text-slate-500">
          vs last quarter
        </span>

      </div>

    </div>
  );
}