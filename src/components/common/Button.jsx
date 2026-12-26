import { Link } from 'react-router-dom';

const VARIANTS = {
  primary:
    'bg-teal text-surface hover:bg-teal-dark shadow-xs hover:shadow-sm active:scale-[0.99]',
  navy:
    'bg-navy text-surface hover:bg-navy-dark shadow-xs hover:shadow-sm active:scale-[0.99]',
  gold:
    'bg-gold text-navy font-semibold hover:brightness-95 shadow-xs active:scale-[0.99]',
  outline:
    'border border-navy/45 bg-surface text-navy shadow-2xs hover:bg-teal-soft hover:border-teal hover:text-navy active:scale-[0.99]',
  ghost:
    'text-navy hover:bg-teal-soft/75 hover:text-teal',
};

const SIZES = {
  sm: 'min-h-[38px] px-4 py-2 text-xs sm:text-sm rounded-lg',
  md: 'min-h-[44px] px-5 py-2.5 text-sm rounded-xl',
  lg: 'min-h-[48px] px-6 py-3 text-sm sm:text-base rounded-xl',
};

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  to,
  href,
  className = '',
  type = 'button',
  ...props
}) {
  const baseClasses =
    'inline-flex items-center justify-center gap-2 text-center font-semibold tracking-tight transition-all duration-200 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed sm:whitespace-nowrap';
  const classes = `${baseClasses} ${VARIANTS[variant] || VARIANTS.primary} ${SIZES[size] || SIZES.md} ${className}`;

  if (to) {
    return (
      <Link to={to} className={classes} {...props}>
        {children}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} className={classes} {...props}>
        {children}
      </a>
    );
  }

  return (
    <button type={type} className={classes} {...props}>
      {children}
    </button>
  );
}
