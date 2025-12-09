import { Calendar, Phone, Mail } from 'lucide-react';
import { siteConfig } from '@/config/site.config';
import { Container } from '@/components/ui/Container';
import { Button } from '@/components/ui/Button';

interface BookingCTAProps {
  title?: string;
  description?: string;
  variant?: 'default' | 'dark' | 'accent';
}

export function BookingCTA({
  title = 'Ready to Start Your Equestrian Journey?',
  description = 'Book your first lesson today and discover the joy of riding with our expert instructors.',
  variant = 'default',
}: BookingCTAProps) {
  const variants = {
    default: 'bg-[var(--color-background-alt)]',
    dark: 'bg-[var(--color-primary)] text-[var(--color-secondary)]',
    accent: 'bg-[var(--color-accent)]',
  };

  const textColor = variant === 'dark' ? 'text-[var(--color-secondary)]' : 'text-[var(--color-foreground)]';
  const mutedColor = variant === 'dark' ? 'text-[var(--color-secondary)]/80' : 'text-[var(--color-foreground-muted)]';

  return (
    <section className={`py-20 ${variants[variant]}`}>
      <Container>
        <div className="max-w-4xl mx-auto text-center">
          <h2 className={`text-3xl md:text-4xl font-bold mb-4 ${textColor}`}>
            {title}
          </h2>
          <p className={`text-lg mb-8 ${mutedColor}`}>
            {description}
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Button
              href={siteConfig.square.bookingUrl}
              variant={variant === 'accent' ? 'primary' : 'accent'}
              size="lg"
            >
              <Calendar className="w-5 h-5 mr-2" />
              Book Online
            </Button>
            <Button
              href="/contact"
              variant={variant === 'dark' ? 'outline' : 'secondary'}
              size="lg"
              className={variant === 'dark' ? 'border-[var(--color-secondary)] text-[var(--color-secondary)] hover:bg-[var(--color-secondary)] hover:text-[var(--color-primary)]' : ''}
            >
              Contact Us
            </Button>
          </div>

          <div className="flex flex-col sm:flex-row gap-8 justify-center items-center">
            <a
              href={`tel:${siteConfig.contact.phone}`}
              className={`flex items-center gap-2 ${mutedColor} hover:text-[var(--color-accent)] transition-colors`}
            >
              <Phone className="w-5 h-5" />
              {siteConfig.contact.phone}
            </a>
            <a
              href={`mailto:${siteConfig.contact.email}`}
              className={`flex items-center gap-2 ${mutedColor} hover:text-[var(--color-accent)] transition-colors`}
            >
              <Mail className="w-5 h-5" />
              {siteConfig.contact.email}
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}
