import { FiX } from 'react-icons/fi';

export default function Modal({ isOpen, title, children, onClose }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 px-4">
      <div className="w-full max-w-lg rounded-lg bg-white p-6 shadow-luxury">
        <div className="flex items-center justify-between gap-4">
          <h2 className="font-heading text-xl font-bold text-primary">{title}</h2>
          <button
            type="button"
            className="focus-ring rounded-full p-2 text-slate-500 hover:bg-slate-100"
            onClick={onClose}
            aria-label="Close modal"
          >
            <FiX />
          </button>
        </div>
        <div className="mt-5">{children}</div>
      </div>
    </div>
  );
}
