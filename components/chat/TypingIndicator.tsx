export default function TypingIndicator() {
  return (
    <div className="flex items-center gap-2 rounded-2xl bg-[#111827] px-5 py-4 w-fit border border-slate-800">

      <span className="h-2 w-2 animate-bounce rounded-full bg-cyan-400" />

      <span
        className="h-2 w-2 animate-bounce rounded-full bg-cyan-400"
        style={{ animationDelay: ".2s" }}
      />

      <span
        className="h-2 w-2 animate-bounce rounded-full bg-cyan-400"
        style={{ animationDelay: ".4s" }}
      />

    </div>
  );
}