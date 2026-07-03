import { type ButtonHTMLAttributes, type ReactNode } from 'react';

type ButtonVariant = 'primary' | 'secondary' | 'green' | 'ghost' | 'outline-white';
type ButtonSize = 'sm' | 'md' | 'lg';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  isLoading?: boolean;
  href?: string;
  children: ReactNode;
}

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    'bg-[var(--color-primary-500)] text-white border-2 border-transparent hover:bg-[var(--color-primary-600)] hover:shadow-lg hover:shadow-[var(--color-primary-500)]/30 active:translate-y-0',
  secondary:
    'bg-transparent text-[var(--color-primary-500)] border-2 border-[var(--color-primary-500)] hover:bg-[var(--color-primary-500)] hover:text-white',
  green:
    'bg-[var(--color-secondary-500)] text-white border-2 border-transparent hover:bg-[var(--color-secondary-600)] hover:shadow-lg hover:shadow-[var(--color-secondary-500)]/30',
  ghost:
    'bg-transparent text-[var(--color-primary-500)] border-2 border-transparent hover:bg-[var(--color-primary-50)]',
  'outline-white':
    'bg-transparent text-white border-2 border-white/50 hover:bg-white/10 hover:border-white',
};

const sizeStyles: Record<ButtonSize, string> = {
  sm: 'px-4 py-1.5 text-sm',
  md: 'px-7 py-3 text-base',
  lg: 'px-10 py-4 text-lg',
};

export default function Button({
  variant = 'primary',
  size = 'md',
  isLoading = false,
  href,
  children,
  className = '',
  disabled,
  ...props
}: ButtonProps) {
  const baseStyles =
    'inline-flex items-center justify-center gap-2 font-medium rounded-[var(--radius-md)] transition-all duration-200 ease-out no-underline whitespace-nowrap cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed active:scale-[0.98]';

  const classes = `${baseStyles} ${variantStyles[variant]} ${sizeStyles[size]} ${className}`;

  if (href) {
    return (
      <a href={href} className={classes}>
        {isLoading ? (
          <span className="inline-block w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
        ) : (
          children
        )}
      </a>
    );
  }

  return (
    <button className={classes} disabled={disabled || isLoading} {...props}>
      {isLoading ? (
        <span className="inline-flex items-center gap-2">
          <span className="inline-block w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
          <span>Chargement...</span>
        </span>
      ) : (
        children
      )}
    </button>
  );
}