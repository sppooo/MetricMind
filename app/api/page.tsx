import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#0b1120] text-white flex items-center justify-center">
      <div className="text-center space-y-6">
        <h1 className="text-5xl font-bold">
          MetricMind
        </h1>

        <p className="text-gray-400 text-lg">
        </p>

        <div className="flex justify-center gap-4">
          <Link
            href="/dashboard"
            className="rounded-xl bg-cyan-500 px-6 py-3 font-medium hover:bg-cyan-400 transition"
          >
            Dashboard
          </Link>

          <Link
            href="/ask"
            className="rounded-xl border border-gray-700 px-6 py-3 hover:bg-gray-800 transition"
          >
            Ask MetricMind
          </Link>
        </div>
      </div>
    </main>
  );
}