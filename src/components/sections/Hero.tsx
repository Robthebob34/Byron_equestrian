import { Button } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';

interface HeroProps {
  title: string;
  subtitle?: string;
  description?: string;
  image: string;
  primaryCta?: {
    text: string;
    href: string;
  };
  secondaryCta?: {
    text: string;
    href: string;
  };
  overlay?: boolean;
  size?: 'sm' | 'md' | 'lg' | 'full';
}

export function Hero({
  title,
  subtitle,
  description,
  image,
  primaryCta,
  secondaryCta,
  overlay = true,
  size = 'lg',
}: HeroProps) {
  const heights = {
    sm: 'min-h-[40vh]',
    md: 'min-h-[60vh]',
    lg: 'min-h-[80vh]',
    full: 'min-h-screen',
  };

  return (
    <section
      className={`relative ${heights[size]} flex items-center justify-center`}
      style={{
        backgroundImage: `url(${image})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      {overlay && <div className="absolute inset-0 hero-gradient" />}
      
      <Container className="relative z-10 text-center text-[var(--color-secondary)] py-20">
        {subtitle && (
          <p className="text-[var(--color-accent)] font-semibold tracking-wider uppercase mb-4 text-sm md:text-base">
            {subtitle}
          </p>
        )}
        <h1 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold mb-6 leading-tight">
          {title}
        </h1>
        {description && (
          <p className="text-lg md:text-xl text-[var(--color-secondary)]/90 max-w-2xl mx-auto mb-8">
            {description}
          </p>
        )}
        {(primaryCta || secondaryCta) && (
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            {primaryCta && (
              <Button href={primaryCta.href} variant="accent" size="lg">
                {primaryCta.text}
              </Button>
            )}
            {secondaryCta && (
              <Button href={secondaryCta.href} variant="outline" size="lg" className="border-[var(--color-secondary)] text-[var(--color-secondary)] hover:bg-[var(--color-secondary)] hover:text-[var(--color-primary)]">
                {secondaryCta.text}
              </Button>
            )}
          </div>
        )}
      </Container>
    </section>
  );
}
