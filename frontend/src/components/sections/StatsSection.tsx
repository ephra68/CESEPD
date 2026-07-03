import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import Section from '../ui/Section';

interface Stat {
  value: string;
  label: string;
}

interface StatsSectionProps {
  stats: Stat[];
  variant?: 'default' | 'alt' | 'dark';
}

function AnimatedCounter({ value, isVisible }: { value: string; isVisible: boolean }) {
  const numericValue = parseInt(value.replace(/\D/g, ''), 10);
  const suffix = value.replace(/\d+/g, '');

  return (
    <motion.span
      className="block text-4xl md:text-5xl font-bold text-[var(--color-primary-500)] mb-2"
      initial={{ opacity: 0, scale: 0.5 }}
      animate={isVisible ? { opacity: 1, scale: 1 } : {}}
      transition={{ duration: 0.5, ease: 'easeOut' }}
    >
      {isVisible ? (
        <CountingNumber target={numericValue} suffix={suffix} />
      ) : (
        '0'
      )}
    </motion.span>
  );
}

function CountingNumber({ target, suffix }: { target: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true });

  return (
    <span ref={ref}>
      {isInView ? (
        <motion.span
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 2, ease: 'easeOut' }}
        >
          {target}{suffix}
        </motion.span>
      ) : (
        `0${suffix}`
      )}
    </span>
  );
}

export default function StatsSection({ stats, variant = 'default' }: StatsSectionProps) {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });

  return (
    <Section variant={variant} className="text-center">
      <div ref={sectionRef} className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: index * 0.15, ease: 'easeOut' }}
          >
            <AnimatedCounter value={stat.value} isVisible={isInView} />
            <span className="text-sm md:text-base text-[var(--text-secondary)] font-medium">
              {stat.label}
            </span>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}