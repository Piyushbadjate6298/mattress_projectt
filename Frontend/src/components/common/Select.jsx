export default function Select({ label, error, options = [], className = '', ...props }) {
  return (
    <label className="block">
      {label && <span className="mb-2 block text-sm font-semibold text-slate-700">{label}</span>}
      <select
        className={`focus-ring w-full rounded-lg border border-slate-200 bg-white px-4 py-3 text-primary focus:border-gold ${className}`}
        {...props}
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      {error && <span className="mt-1 block text-sm text-red-600">{error}</span>}
    </label>
  );
}
