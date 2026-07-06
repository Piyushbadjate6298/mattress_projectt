import Button from './Button.jsx';

export default function ErrorState({ title = 'Something went wrong', message, onRetry }) {
  return (
    <div className="rounded-lg border border-red-100 bg-red-50 p-8 text-center">
      <h3 className="font-heading text-xl font-bold text-red-700">{title}</h3>
      {message && <p className="mt-2 text-sm text-red-600">{message}</p>}
      {onRetry && <Button className="mt-5" variant="outline" onClick={onRetry}>Try Again</Button>}
    </div>
  );
}
