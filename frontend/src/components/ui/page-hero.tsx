'use client';

import { motion } from 'framer-motion';
import { Container } from '@/components/ui/section-wrapper';
import { Breadcrumb } from '@/components/ui/breadcrumb';
import { ReactNode } from 'react';

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface PageHeroProps {
  title: string;
  subtitle?: string;
  children?: ReactNode;
  className?: string;
  breadcrumbs?: BreadcrumbItem[];
}

export function PageHero({ title, subtitle, children, className = '', breadcrumbs }: PageHeroProps) {
  return (
    <section className={`relative pt-32 pb-20 bg-primary overflow-hidden ${className}`}>
      <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary to-primary-900" />
      <Container className="relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          {breadcrumbs && <Breadcrumb items={breadcrumbs} />}
          <h1 className="text-4xl md:text-5xl font-bold text-white text-balance mb-4">
            {title}
          </h1>
          {subtitle && (
            <p className="text-lg text-gray-300 max-w-3xl leading-relaxed">
              {subtitle}
            </p>
          )}
          {children}
        </motion.div>
      </Container>
    </section>
  );
}
