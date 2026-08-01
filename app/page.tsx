import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-[#090E1A] text-white">
      <h1 className="text-6xl font-bold">MetricMind</h1>

      <p className="mt-4 text-gray-400">
        Agentic Semantic BI Engine
      </p>

      <div className="mt-10 flex gap-4">
        <Link
          href="/dashboard"
          className="rounded-xl bg-cyan-500 px-6 py-3"
        >
          Dashboard
        </Link>

        <Link
          href="/ask"
          className="rounded-xl border border-gray-700 px-6 py-3"
        >
          Ask MetricMind
        </Link>
      </div>
    </main>
  );
}