import { type ReactNode } from 'react';

type AlertVariant = 'info' | 'success' | 'error' | 'warning';

interface AlertProps {
  variant?: AlertVariant;
  title?: string;
  className?: string;
  children: ReactNode;
  onClose?: () => void;
}

const variantStyles: Record<AlertVariant, string> = {
  info:    'bg-[#eff6ff] border-[#bfdbfe] text-[#1e40af]',
  success: 'bg-[#f0fdf4] border-[#bbf7d0] text-[#166534]',
  error:   'bg-[#fef2f2] border-[#fecaca] text-[#991b1b]',
  warning: 'bg-[#fffbeb] border-[#fde68a] text-[#92400e]',
};

const iconMap: Record<AlertVariant, string> = {
  info:    'ℹ️',
  success: '✅',
  error:   '❌',
  warning: '⚠️',
};

export default function Alert({
  variant = 'info',
  title,
  className = '',
  children,
  onClose,
}: AlertProps) {
  return (
    <div
      className={`flex items-start gap-3 p-4 border rounded-[var(--radius-md)] ${variantStyles[variant]} ${className}`}
      role="alert"
    >
      <span className="flex-shrink-0 text-lg leading-none mt-0.5" aria-hidden="true">
        {iconMap[variant]}
      </span>
      <div className="flex-1 min-w-0">
        {title && <p className="font-semibold mb-1">{title}</p>}
        <div className="text-sm leading-[var(--leading-normal)]">{children}</div>
      </div>
      {onClose && (
        <button
          onClick={onClose}
          className="flex-shrink-0 ml-2 opacity-60 hover:opacity-100 transition-opacity text-lg leading-none"
          aria-label="Fermer"
        >
          ✕
        </button>
      )}
    </div>
  );
}