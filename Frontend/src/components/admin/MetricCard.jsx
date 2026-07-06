export default function MetricCard({ label, value, note }) {
  return (
    <div className="rounded-lg border border-slate-100 bg-white p-6 shadow-sm">
      <p className="text-sm font-semibold text-slate-500">{label}</p>
      <p className="mt-3 font-heading text-3xl font-extrabold text-primary">{value}</p>
      {note && <p className="mt-2 text-sm text-slate-500">{note}</p>}
    </div>
  );
}
