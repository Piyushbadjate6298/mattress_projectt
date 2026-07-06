const variants = {
  primary: 'bg-primary text-white hover:bg-slate-800',
  gold: 'bg-gold text-primary hover:bg-amber-400',
  outline: 'border border-slate-300 bg-white text-primary hover:border-gold',
  ghost: 'bg-transparent text-primary hover:bg-slate-100'
};

const sizes = {
  sm: 'px-4 py-2 text-sm',
  md: 'px-5 py-3 text-sm',
  lg: 'px-7 py-4 text-base'
};

export default function Button({
  children,
  type = 'button',
  variant = 'primary',
  size = 'md',
  className = '',
  ...props
}) {
  return (
    <button
      type={type}
      className={`focus-ring inline-flex items-center justify-center gap-2 rounded-lg font-bold transition disabled:cursor-not-allowed disabled:opacity-60 ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
