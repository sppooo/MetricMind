interface Props {
  title: string;
  children: React.ReactNode;
}

export default function ChartCard({
  title,
  children,
}: Props) {
  return (
    <div className="rounded-3xl border border-slate-800 bg-[#111827] p-8">

      <h2 className="mb-6 text-xl font-semibold">

        {title}

      </h2>

      {children}

    </div>
  );
}