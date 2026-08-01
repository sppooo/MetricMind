"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Sparkles,
  History,
  Database,
} from "lucide-react";

const links = [
  {
    name: "Dashboard",
    href: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    name: "Ask MetricMind",
    href: "/ask",
    icon: Sparkles,
  },
  {
    name: "History",
    href: "/history",
    icon: History,
  },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="flex h-screen w-72 flex-col border-r border-slate-800 bg-[#0A0F1F]">

      {/* Logo */}

      <div className="border-b border-slate-800 p-8">

        <div className="flex items-center gap-4">

          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-400 to-blue-600 text-lg font-bold text-black shadow-lg shadow-cyan-500/30">
            M
          </div>

          <div>

            <h1 className="text-xl font-bold tracking-wide">
              MetricMind
            </h1>

            <p className="text-sm text-slate-400">
              Semantic BI Engine
            </p>

          </div>

        </div>

      </div>

      {/* Navigation */}

      <nav className="flex-1 space-y-3 p-6">

        {links.map((item) => {
          const Icon = item.icon;

          const active = pathname === item.href;

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`group flex items-center gap-4 rounded-2xl px-5 py-4 transition-all duration-300 ${
                active
                  ? "bg-cyan-500 text-black shadow-lg shadow-cyan-500/20"
                  : "text-slate-300 hover:bg-slate-800 hover:text-white"
              }`}
            >
              <Icon size={20} />

              <span className="font-medium">
                {item.name}
              </span>
            </Link>
          );
        })}

      </nav>

      {/* Bottom Card */}

      <div className="p-6">

        <div className="rounded-3xl border border-slate-700 bg-[#111827] p-5">

          <div className="flex items-center gap-3">

            <Database
              className="text-green-400"
              size={20}
            />

            <div>

              <h3 className="font-semibold">
                Semantic Layer
              </h3>

              <p className="text-sm text-slate-400">
                Connected
              </p>

            </div>

          </div>

          <div className="mt-5 space-y-3 text-sm">

            <div className="flex justify-between">

              <span className="text-slate-400">
                Cube.dev
              </span>

              <span className="text-green-400">
                Online
              </span>

            </div>

            <div className="flex justify-between">

              <span className="text-slate-400">
                Snowflake
              </span>

              <span className="text-cyan-400">
                Ready
              </span>

            </div>

          </div>

        </div>

      </div>

    </aside>
  );
}