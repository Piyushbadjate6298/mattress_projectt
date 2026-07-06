export default function Textarea({ label, error, className = '', ...props }) {
  return (
    <label className="block">
      {label && <span className="mb-2 block text-sm font-semibold text-slate-700">{label}</span>}
      <textarea
        className={`focus-ring min-h-32 w-full resize-y rounded-lg border border-slate-200 bg-white px-4 py-3 text-primary placeholder:text-slate-400 focus:border-gold ${className}`}
        {...props}
      />
      {error && <span className="mt-1 block text-sm text-red-600">{error}</span>}
    </label>
  );
}
