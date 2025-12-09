'use client';

import { useEffect, useRef } from 'react';
import { siteConfig } from '@/config/site.config';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Button } from '@/components/ui/Button';
import { Calendar, ExternalLink } from 'lucide-react';

interface SquareBookingProps {
  showHeading?: boolean;
  embedded?: boolean;
}

export function SquareBooking({ showHeading = true, embedded = false }: SquareBookingProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Square Appointments embed script would be loaded here
    // For production, you would add the Square embed script
    if (embedded && siteConfig.square.applicationId) {
      // Load Square booking widget
      const script = document.createElement('script');
      script.src = 'https://square.site/appointments/buyer/widget.js';
      script.async = true;
      document.body.appendChild(script);

      return () => {
        document.body.removeChild(script);
      };
    }
  }, [embedded]);

  if (embedded) {
    return (
      <section className="py-16 bg-[var(--color-background)]">
        <Container>
          {showHeading && (
            <SectionHeading
              title="Book Your Lesson"
              subtitle="Select a time that works for you and book instantly online"
            />
          )}
          <div
            ref={containerRef}
            className="max-w-3xl mx-auto bg-[var(--color-secondary)] border border-[var(--color-border)] p-8 min-h-[500px] flex items-center justify-center"
          >
            {/* Square booking widget would render here */}
            <div className="text-center">
              <Calendar className="w-16 h-16 text-[var(--color-accent)] mx-auto mb-4" />
              <p className="text-[var(--color-foreground-muted)] mb-6">
                Square booking widget will load here when configured.
              </p>
              <Button href={siteConfig.square.bookingUrl} variant="accent">
                <ExternalLink className="w-4 h-4 mr-2" />
                Book on Square
              </Button>
            </div>
          </div>
        </Container>
      </section>
    );
  }

  return (
    <section className="py-16 bg-[var(--color-background)]">
      <Container>
        {showHeading && (
          <SectionHeading
            title="Book Your Lesson"
            subtitle="Easy online booking through Square Appointments"
          />
        )}
        <div className="max-w-2xl mx-auto text-center">
          <div className="bg-[var(--color-background-alt)] border border-[var(--color-border)] p-8 mb-8">
            <Calendar className="w-16 h-16 text-[var(--color-accent)] mx-auto mb-4" />
            <h3 className="text-xl font-bold text-[var(--color-foreground)] mb-2">
              Online Booking Available
            </h3>
            <p className="text-[var(--color-foreground-muted)] mb-6">
              Book your lesson instantly through our secure Square Appointments system.
              View available times and pay securely online.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                href={siteConfig.square.bookingUrl}
                variant="accent"
                size="lg"
              >
                <Calendar className="w-5 h-5 mr-2" />
                Book Now
              </Button>
              <Button href="/contact" variant="outline" size="lg">
                Contact for Custom Booking
              </Button>
            </div>
          </div>
          <p className="text-sm text-[var(--color-foreground-muted)]">
            Secure payments powered by Square. Cancel or reschedule up to 24 hours before your lesson.
          </p>
        </div>
      </Container>
    </section>
  );
}
