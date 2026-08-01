interface Props {
  role: "user" | "assistant";
}

export default function Avatar({
  role,
}: Props) {
  if (role === "assistant") {
    return (
      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-cyan-500 font-bold text-black shadow-lg shadow-cyan-500/30">
        M
      </div>
    );
  }

  return (
    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-violet-500 font-bold shadow-lg shadow-violet-500/30">
      U
    </div>
  );
}