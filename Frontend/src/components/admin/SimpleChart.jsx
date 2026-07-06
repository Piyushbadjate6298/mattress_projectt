export default function SimpleChart({ data = [], label }) {
  const max = Math.max(...data.map((item) => item.value), 1);

  return (
    <div className="rounded-lg bg-white p-6 shadow-sm">
      <h2 className="font-heading text-xl font-bold">{label}</h2>
      <div className="mt-6 flex h-52 items-end gap-3">
        {data.map((item) => (
          <div key={item.label} className="flex flex-1 flex-col items-center gap-2">
            <div className="w-full rounded-t-lg bg-gold" style={{ height: `${(item.value / max) * 100}%` }} />
            <span className="text-xs font-bold text-slate-500">{item.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
