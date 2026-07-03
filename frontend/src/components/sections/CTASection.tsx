import Section from '../ui/Section';
import Button from '../ui/Button';

interface CTASectionProps {
  title: string;
  subtitle: string;
  ctaPrimary?: { label: string; href: string };
  ctaSecondary?: { label: string; href: string };
}

export default function CTASection({
  title,
  subtitle,
  ctaPrimary = { label: 'Contactez-nous', href: '/contact' },
  ctaSecondary = { label: 'Demander une consultation', href: '/contact' },
}: CTASectionProps) {
  return (
    <Section variant="green" className="text-center">
      <div className="max-w-2xl mx-auto">
        <h2 className="text-[var(--text-h2-mobile)] md:text-[var(--text-h2)] font-bold text-white mb-4 leading-[var(--leading-tight)]">
          {title}
        </h2>
        <p className="text-lg text-white/80 mb-8 leading-[var(--leading-normal)]">
          {subtitle}
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button variant="green" size="lg" href={ctaPrimary.href}>
            {ctaPrimary.label}
          </Button>
          <Button variant="outline-white" size="lg" href={ctaSecondary.href}>
            {ctaSecondary.label}
          </Button>
        </div>
      </div>
    </Section>
  );
}