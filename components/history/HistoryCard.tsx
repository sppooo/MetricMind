"use client";

import {
  ChevronRight,
  Clock3,
} from "lucide-react";

interface Props {
  title: string;
}

export default function HistoryCard({
  title,
}: Props) {
  return (
    <button className="group flex w-full items-center justify-between rounded-3xl border border-slate-800 bg-[#111827] p-6 transition-all duration-300 hover:border-cyan-500 hover:bg-slate-900">

      <div className="flex items-center gap-4">

        <Clock3
          className="text-cyan-400"
          size={20}
        />

        <span className="text-lg">

          {title}

        </span>

      </div>

      <ChevronRight
        className="transition group-hover:translate-x-1"
      />

    </button>
  );
}