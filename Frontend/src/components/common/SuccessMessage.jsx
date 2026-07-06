export default function SuccessMessage({ title = 'Success', message }) {
  return (
    <div className="rounded-lg border border-emerald-100 bg-emerald-50 p-5 text-success">
      <p className="font-heading text-lg font-bold">{title}</p>
      {message && <p className="mt-1 text-sm">{message}</p>}
    </div>
  );
}
