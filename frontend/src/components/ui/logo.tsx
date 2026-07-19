'use client';

import Link from 'next/link';
import Image from 'next/image';
import { cn } from '@/lib/utils';
import { SITE_CONFIG } from '@/lib/constants';

interface LogoProps {
  variant?: 'default' | 'white' | 'auto';
  className?: string;
  showText?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

const sizeMap = {
  sm: { width: 120, height: 36 },
  md: { width: 160, height: 48 },
  lg: { width: 200, height: 60 },
};

export function Logo({ variant = 'default', className, showText = true, size = 'md' }: LogoProps) {
  const dimensions = sizeMap[size];
  const isWhite = variant === 'white';

  // Use PNG logo for maximum compatibility (SVG also available as fallback)
  const logoSrc = isWhite ? '/images/logo/logo-white.svg' : '/images/logo/logo.png';

  return (
    <Link href="/" className={cn('flex items-center gap-3', className)}>
      <Image
        src={logoSrc}
        alt="Logo CESEPD"
        width={dimensions.width}
        height={dimensions.height}
        className="h-auto w-auto"
        priority
        sizes={`${dimensions.width}px`}
      />
      {showText && (
        <span className={cn(
          'font-bold text-lg tracking-tight',
          isWhite ? 'text-white' : 'text-primary'
        )}>
          {SITE_CONFIG.name}
        </span>
      )}
    </Link>
  );
}