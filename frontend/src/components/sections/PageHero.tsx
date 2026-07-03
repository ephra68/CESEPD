import { Link } from 'react-router-dom';

interface PageHeroProps {
  title: string;
  subtitle?: string;
  breadcrumb?: { label: string; href: string }[];
  size?: 'sm' | 'md' | 'lg';
}

const sizeStyles = {
  sm: 'py-12 md:py-16',
  md: 'py-16 md:py-20',
  lg: 'py-20 md:py-28',
};

export default function PageHero({
  title,
  subtitle,
  breadcrumb,
  size = 'md',
}: PageHeroProps) {
  return (
    <section
      className={`relative ${sizeStyles[size]} bg-gradient-to-br from-[var(--color-primary-900)] via-[var(--color-primary-700)] to-[var(--color-primary-500)] text-center overflow-hidden`}
    >
      {/* Decorative pattern */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)',
          backgroundSize: '40px 40px',
        }}
      />

      <div className="relative z-10 max-w-[var(--container-xl)] mx-auto px-4">
        {breadcrumb && breadcrumb.length > 0 && (
          <nav className="flex items-center justify-center gap-2 text-sm text-white/60 mb-4" aria-label="Fil d'Ariane">
            {breadcrumb.map((item, index) => (
              <span key={item.href} className="flex items-center gap-2">
                {index > 0 && <span aria-hidden="true">/</span>}
                {index === breadcrumb.length - 1 ? (
                  <span className="text-white/80" aria-current="page">
                    {item.label}
                  </span>
                ) : (
                  <Link to={item.href} className="hover:text-white transition-colors">
                    {item.label}
                  </Link>
                )}
              </span>
            ))}
          </nav>
        )}

        <h1 className="text-[var(--text-h1-mobile)] md:text-[var(--text-h1)] font-bold text-white leading-[var(--leading-tight)] mb-4">
          {title}
        </h1>

        {subtitle && (
          <p className="text-lg md:text-xl text-white/80 max-w-2xl mx-auto leading-[var(--leading-normal)]">
            {subtitle}
          </p>
        )}
      </div>
    </section>
  );
}