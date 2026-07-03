import { type ReactNode } from 'react';

type CardVariant = 'default' | 'expertise' | 'testimonial';

interface CardProps {
  variant?: CardVariant;
  hover?: boolean;
  className?: string;
  children: ReactNode;
  onClick?: () => void;
}

const variantStyles: Record<CardVariant, string> = {
  default: 'bg-white rounded-[var(--radius-lg)] p-6 border border-[var(--color-neutral-200)]',
  expertise:
    'bg-white rounded-[var(--radius-lg)] p-6 border border-[var(--color-neutral-200)] border-t-4 border-t-[var(--color-secondary-500)]',
  testimonial:
    'bg-[var(--color-primary-50)] border-l-4 border-l-[var(--color-primary-500)] rounded-r-[var(--radius-lg)] p-6',
};

export default function Card({
  variant = 'default',
  hover = false,
  className = '',
  children,
  onClick,
}: CardProps) {
  const hoverStyles = hover
    ? 'transition-all duration-300 ease-out hover:shadow-[var(--shadow-lg)] hover:-translate-y-1 cursor-pointer'
    : '';

  return (
    <div
      className={`${variantStyles[variant]} ${hoverStyles} ${className}`}
      onClick={onClick}
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
      onKeyDown={onClick ? (e) => e.key === 'Enter' && onClick() : undefined}
    >
      {children}
    </div>
  );
}

// Sub-components for structured card content
export function CardHeader({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`flex items-center gap-3 mb-3 ${className}`}>{children}</div>;
}

export function CardTitle({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <h3 className={`text-[var(--text-h3)] font-semibold text-[var(--text-primary)] mb-2 ${className}`}>{children}</h3>;
}

export function CardBody({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`text-[var(--text-body)] text-[var(--text-secondary)] leading-[var(--leading-normal)] ${className}`}>{children}</div>;
}

export function CardFooter({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`flex items-center justify-between mt-4 pt-4 border-t border-[var(--color-neutral-200)] text-sm text-[var(--text-secondary)] ${className}`}>{children}</div>;
}

export function CardMeta({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <span className={`block text-sm text-[var(--text-secondary)] mt-3 ${className}`}>{children}</span>;
}