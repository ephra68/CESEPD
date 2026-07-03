import { type ReactNode } from 'react';

type BadgeVariant = 'primary' | 'secondary' | 'success' | 'error' | 'warning' | 'info' | 'outline';

interface BadgeProps {
  variant?: BadgeVariant;
  className?: string;
  children: ReactNode;
}

const variantStyles: Record<BadgeVariant, string> = {
  primary: 'bg-[var(--color-primary-100)] text-[var(--color-primary-700)]',
  secondary: 'bg-[var(--color-secondary-100)] text-[var(--color-secondary-700)]',
  success: 'bg-green-100 text-green-700',
  error: 'bg-red-100 text-red-700',
  warning: 'bg-yellow-100 text-yellow-700',
  info: 'bg-blue-100 text-blue-700',
  outline: 'bg-transparent border border-[var(--color-neutral-300)] text-[var(--color-neutral-600)]',
};

const statusMap: Record<string, BadgeVariant> = {
  ouverte: 'success',
  fermee: 'error',
  pourvue: 'warning',
  ongoing: 'info',
  completed: 'success',
  upcoming: 'warning',
  en_cours: 'info',
};

export default function Badge({ variant = 'primary', className = '', children }: BadgeProps) {
  const label = typeof children === 'string' ? children.toLowerCase() : '';
  const resolvedVariant = statusMap[label] || variant;

  return (
    <span
      className={`inline-flex items-center px-3 py-0.5 text-xs font-medium rounded-full ${variantStyles[resolvedVariant]} ${className}`}
    >
      {children}
    </span>
  );
}