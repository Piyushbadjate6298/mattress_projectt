import { Link } from 'react-router-dom';
import { FiChevronRight } from 'react-icons/fi';

export default function Breadcrumb({ items = [] }) {
  return (
    <nav className="flex flex-wrap items-center gap-2 text-sm text-slate-500" aria-label="Breadcrumb">
      {items.map((item, index) => {
        const isLast = index === items.length - 1;
        return (
          <span key={item.label} className="flex items-center gap-2">
            {item.href && !isLast ? (
              <Link to={item.href} className="font-semibold hover:text-gold">
                {item.label}
              </Link>
            ) : (
              <span className="font-semibold text-primary">{item.label}</span>
            )}
            {!isLast && <FiChevronRight aria-hidden="true" />}
          </span>
        );
      })}
    </nav>
  );
}
