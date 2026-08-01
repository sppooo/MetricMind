export default function Thinking() {
  return (
    <div className="flex items-center gap-3">

      <div className="h-2 w-2 animate-bounce rounded-full bg-cyan-400" />

      <div
        className="h-2 w-2 animate-bounce rounded-full bg-cyan-400"
        style={{
          animationDelay: ".15s",
        }}
      />

      <div
        className="h-2 w-2 animate-bounce rounded-full bg-cyan-400"
        style={{
          animationDelay: ".3s",
        }}
      />

      <span className="ml-3 text-slate-400">
        MetricMind is analyzing...
      </span>

    </div>
  );
}