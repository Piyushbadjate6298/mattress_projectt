import { FiBox } from 'react-icons/fi';
import Button from './Button.jsx';

export default function EmptyState({ title, description, actionLabel, onAction }) {
  return (
    <div className="rounded-lg border border-dashed border-slate-300 bg-white p-10 text-center">
      <FiBox className="mx-auto text-4xl text-gold" />
      <h3 className="mt-4 font-heading text-xl font-bold text-primary">{title}</h3>
      {description && <p className="mx-auto mt-2 max-w-md text-sm text-slate-600">{description}</p>}
      {actionLabel && (
        <Button className="mt-6" variant="gold" onClick={onAction}>
          {actionLabel}
        </Button>
      )}
    </div>
  );
}
