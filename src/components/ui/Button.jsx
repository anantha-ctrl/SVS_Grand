import { Link } from 'react-router-dom';

const base =
  'group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full px-8 py-3.5 font-sans text-xs uppercase tracking-wide2 transition-all duration-500 ease-luxe will-change-transform hover:-translate-y-0.5 hover:scale-[1.04] active:scale-95 focus-visible:outline-none';

const variants = {
  gold:
    'text-ink bg-gold shadow-gold hover:shadow-[0_0_50px_-6px_rgba(212,175,55,0.8)]',
  outline:
    'text-white border border-white/25 hover:border-gold/70 backdrop-blur-md',
  blue: 'text-white bg-blue shadow-glow hover:shadow-[0_0_50px_-6px_rgba(25,118,210,0.9)]',
};

function Inner({ children, variant }) {
  return (
    <>
      {/* sheen sweep */}
      <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-700 ease-luxe group-hover:translate-x-full" />
      {variant === 'outline' && (
        <span className="pointer-events-none absolute inset-0 scale-x-0 bg-white/[0.06] transition-transform duration-500 ease-luxe group-hover:scale-x-100" />
      )}
      <span className="relative z-10 flex items-center gap-2">{children}</span>
    </>
  );
}

export default function Button({
  children,
  to,
  href,
  variant = 'gold',
  className = '',
  type = 'button',
  ...props
}) {
  const cls = `${base} ${variants[variant]} ${className}`;

  if (to) {
    return (
      <Link to={to} className={cls} {...props}>
        <Inner variant={variant}>{children}</Inner>
      </Link>
    );
  }
  if (href) {
    return (
      <a href={href} className={cls} {...props}>
        <Inner variant={variant}>{children}</Inner>
      </a>
    );
  }
  return (
    <button type={type} className={cls} {...props}>
      <Inner variant={variant}>{children}</Inner>
    </button>
  );
}
