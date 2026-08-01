import { Sparkles } from "lucide-react";

interface Props {
  text: string;
  onClick: () => void;
}

export default function PromptCard({
  text,
  onClick,
}: Props) {
  return (
    <button
      onClick={onClick}
      className="group rounded-3xl border border-slate-800 bg-[#111827] p-6 text-left transition-all duration-300 hover:-translate-y-1 hover:border-cyan-500 hover:shadow-xl hover:shadow-cyan-500/10"
    >
      <Sparkles
        size={18}
        className="mb-4 text-cyan-400"
      />

      <p className="leading-7">
        {text}
      </p>
    </button>
  );
}