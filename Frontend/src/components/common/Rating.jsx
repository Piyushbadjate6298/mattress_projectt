import { FiStar } from 'react-icons/fi';

export default function Rating({ value = 0, reviews }) {
  return (
    <div className="flex items-center gap-2 text-sm">
      <div className="flex text-gold">
        {Array.from({ length: 5 }).map((_, index) => (
          <FiStar
            key={index}
            className={index < Math.round(value) ? 'fill-current' : 'text-slate-300'}
          />
        ))}
      </div>
      <span className="font-semibold text-slate-700">{value}</span>
      {reviews && <span className="text-slate-500">({reviews})</span>}
    </div>
  );
}
