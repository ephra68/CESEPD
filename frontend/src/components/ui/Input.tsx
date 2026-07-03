import { type InputHTMLAttributes, type TextareaHTMLAttributes, forwardRef } from 'react';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helperText?: string;
}

interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
  helperText?: string;
}

const baseInputStyles =
  'w-full px-4 py-3 text-base font-[var(--font-sans)] text-[var(--text-primary)] bg-white border-[1.5px] rounded-[var(--radius-md)] transition-all duration-200 outline-none';

const normalBorder = 'border-[var(--color-neutral-300)]';
const focusStyles = 'focus:border-[var(--color-primary-500)] focus:shadow-[0_0_0_3px_rgba(30,58,95,0.1)]';
const errorBorder = 'border-[var(--color-error)]';
const errorFocusStyles = 'focus:border-[var(--color-error)] focus:shadow-[0_0_0_3px_rgba(220,38,38,0.1)]';

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, helperText, className = '', id, ...props }, ref) => {
    const inputId = id || label?.toLowerCase().replace(/\s+/g, '-');
    const borderStyle = error ? errorBorder : normalBorder;
    const focusStyle = error ? errorFocusStyles : focusStyles;

    return (
      <div className="mb-5">
        {label && (
          <label htmlFor={inputId} className="block font-medium mb-1.5 text-sm text-[var(--color-neutral-800)]">
            {label}
          </label>
        )}
        <input
          ref={ref}
          id={inputId}
          className={`${baseInputStyles} ${borderStyle} ${focusStyle} ${error ? errorBorder : ''} ${className}`}
          aria-invalid={error ? 'true' : 'false'}
          aria-describedby={error ? `${inputId}-error` : helperText ? `${inputId}-helper` : undefined}
          {...props}
        />
        {error && (
          <p id={`${inputId}-error`} className="mt-1.5 text-sm text-[var(--color-error)]" role="alert">
            {error}
          </p>
        )}
        {helperText && !error && (
          <p id={`${inputId}-helper`} className="mt-1.5 text-sm text-[var(--text-secondary)]">
            {helperText}
          </p>
        )}
      </div>
    );
  }
);

Input.displayName = 'Input';

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ label, error, helperText, className = '', id, rows = 4, ...props }, ref) => {
    const inputId = id || label?.toLowerCase().replace(/\s+/g, '-');
    const borderStyle = error ? errorBorder : normalBorder;
    const focusStyle = error ? errorFocusStyles : focusStyles;

    return (
      <div className="mb-5">
        {label && (
          <label htmlFor={inputId} className="block font-medium mb-1.5 text-sm text-[var(--color-neutral-800)]">
            {label}
          </label>
        )}
        <textarea
          ref={ref}
          id={inputId}
          rows={rows}
          className={`${baseInputStyles} ${borderStyle} ${focusStyle} ${error ? errorBorder : ''} resize-y min-h-[100px] ${className}`}
          aria-invalid={error ? 'true' : 'false'}
          aria-describedby={error ? `${inputId}-error` : helperText ? `${inputId}-helper` : undefined}
          {...props}
        />
        {error && (
          <p id={`${inputId}-error`} className="mt-1.5 text-sm text-[var(--color-error)]" role="alert">
            {error}
          </p>
        )}
        {helperText && !error && (
          <p id={`${inputId}-helper`} className="mt-1.5 text-sm text-[var(--text-secondary)]">
            {helperText}
          </p>
        )}
      </div>
    );
  }
);

Textarea.displayName = 'Textarea';