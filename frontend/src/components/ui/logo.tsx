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
  sm: { width: 36, height: 27 },
  md: { width: 44, height: 33 },
  lg: { width: 52, height: 39 },
};

export function Logo({ variant = 'default', className, showText = true, size = 'md' }: LogoProps) {
  const dimensions = sizeMap[size];
  const isWhite = variant === 'white';

  // Use PNG logo for maximum compatibility (SVG also available as fallback)
  const logoSrc = isWhite ? '/images/logo/logo-white.svg' : '/images/logo/logo.png';

  return (
    <Link href="/" className={cn('flex flex-col items-center gap-0', className)}>
      <Image
        src={logoSrc}
        alt="Logo CESEPD"
        width={dimensions.width}
        height={dimensions.height}
        priority
        sizes={`${dimensions.width}px`}
        style={{ width: dimensions.width, height: dimensions.height }}
      />
      {showText && (
        <span className={cn(
          'font-bold text-[10px] leading-none tracking-tight whitespace-nowrap',
          isWhite ? 'text-white' : 'text-primary'
        )}>
          {SITE_CONFIG.name}
        </span>
      )}
    </Link>
  );
}
