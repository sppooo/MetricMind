"use client";

import { SendHorizontal } from "lucide-react";
import { useState } from "react";

interface Props {
  onSend: (text: string) => void;
}

export default function ChatInput({
  onSend,
}: Props) {
  const [value, setValue] = useState("");

  return (
    <div className="sticky bottom-6 mt-8">

      <div className="flex items-center rounded-2xl border border-slate-700 bg-[#111827] px-5 py-4 shadow-xl">

        <textarea
          rows={1}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="Ask anything about your governed metrics..."
          className="max-h-40 flex-1 resize-none bg-transparent outline-none placeholder:text-slate-500"
        />

        <button
          onClick={() => {
            if (!value.trim()) return;

            onSend(value);

            setValue("");
          }}
          className="ml-4 rounded-xl bg-cyan-500 p-3 text-black transition hover:scale-105 hover:bg-cyan-400"
        >
          <SendHorizontal size={18} />
        </button>

      </div>

    </div>
  );
}