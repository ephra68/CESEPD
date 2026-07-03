import { type ReactNode } from 'react';
import Container from './Container';

interface SectionProps {
  title?: string;
  subtitle?: string;
  variant?: 'default' | 'alt' | 'dark' | 'green';
  containerSize?: 'sm' | 'md' | 'lg' | 'xl' | '2xl';
  className?: string;
  children: ReactNode;
  id?: string;
}

const variantStyles = {
  default: 'bg-[var(--bg-primary)]',
  alt: 'bg-[var(--bg-alt)]',
  dark: 'bg-[var(--color-primary-800)] text-white',
  green: 'bg-gradient-to-r from-[var(--color-primary-800)] to-[var(--color-secondary-600)] text-white',
};

export default function Section({
  title,
  subtitle,
  variant = 'default',
  containerSize = 'xl',
  className = '',
  children,
  id,
}: SectionProps) {
  const isDark = variant === 'dark' || variant === 'green';

  return (
    <section
      id={id}
      className={`py-16 md:py-24 ${variantStyles[variant]} ${className}`}
    >
      <Container size={containerSize}>
        {title && (
          <div className="text-center mb-12 md:mb-16">
            <h2
              className={`text-[var(--text-h2-mobile)] md:text-[var(--text-h2)] font-bold leading-[var(--leading-tight)] ${
                isDark ? 'text-white' : 'text-[var(--text-primary)]'
              }`}
            >
              {title}
            </h2>
            {subtitle && (
              <p
                className={`mt-4 text-lg max-w-2xl mx-auto leading-[var(--leading-normal)] ${
                  isDark ? 'text-white/80' : 'text-[var(--text-secondary)]'
                }`}
              >
                {subtitle}
              </p>
            )}
          </div>
        )}
        {children}
      </Container>
    </section>
  );
}