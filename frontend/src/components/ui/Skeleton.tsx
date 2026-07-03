interface SkeletonProps {
  className?: string;
  variant?: 'text' | 'circular' | 'rectangular';
  width?: string | number;
  height?: string | number;
}

export default function Skeleton({
  className = '',
  variant = 'text',
  width,
  height,
}: SkeletonProps) {
  const baseStyles = 'animate-pulse bg-[var(--color-neutral-200)] rounded-[var(--radius-md)]';

  const variantStyles = {
    text: 'h-4 w-full rounded',
    circular: 'rounded-full',
    rectangular: 'rounded-[var(--radius-md)]',
  };

  const style: React.CSSProperties = {};
  if (width) style.width = typeof width === 'number' ? `${width}px` : width;
  if (height) style.height = typeof height === 'number' ? `${height}px` : height;

  return (
    <div
      className={`${baseStyles} ${variantStyles[variant]} ${className}`}
      style={style}
      aria-hidden="true"
    />
  );
}

// Pre-built skeleton layouts
export function CardSkeleton() {
  return (
    <div className="bg-white rounded-[var(--radius-lg)] p-6 border border-[var(--color-neutral-200)]">
      <Skeleton className="h-48 w-full mb-4" variant="rectangular" />
      <Skeleton className="h-4 w-3/4 mb-2" />
      <Skeleton className="h-4 w-full mb-1" />
      <Skeleton className="h-4 w-2/3" />
    </div>
  );
}

export function PageHeroSkeleton() {
  return (
    <div className="bg-[var(--color-primary-500)] py-16">
      <div className="max-w-[var(--container-xl)] mx-auto px-4">
        <Skeleton className="h-10 w-1/3 mx-auto mb-4" variant="text" />
        <Skeleton className="h-5 w-1/2 mx-auto" variant="text" />
      </div>
    </div>
  );
}