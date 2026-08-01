import Avatar from "./Avatar";

interface Props {
  role: "user" | "assistant";
  message: string;
}

export default function ChatBubble({
  role,
  message,
}: Props) {
  const assistant = role === "assistant";

  return (
    <div
      className={`flex gap-4 ${
        assistant ? "" : "flex-row-reverse"
      }`}
    >
      <Avatar role={role} />

      <div
        className={`max-w-3xl rounded-3xl border px-6 py-5 ${
          assistant
            ? "border-slate-800 bg-[#111827]"
            : "border-cyan-500 bg-cyan-500 text-black"
        }`}
      >
        <p className="leading-8 whitespace-pre-wrap">
          {message}
        </p>
      </div>
    </div>
  );
}