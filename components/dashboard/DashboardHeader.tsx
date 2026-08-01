export default function DashboardHeader() {
  return (
    <div className="mb-10">

      <span className="rounded-full border border-cyan-500/30 bg-cyan-500/10 px-4 py-1 text-sm text-cyan-300">
        Semantic Layer Connected
      </span>

      <h1 className="mt-6 text-5xl font-bold tracking-tight">
        Governed Metrics Dashboard
      </h1>

      <p className="mt-4 max-w-3xl text-lg leading-8 text-slate-400">
        Explore trusted business metrics powered by your semantic layer.
        Every KPI shown here uses governed metric definitions.
      </p>

    </div>
  );
}