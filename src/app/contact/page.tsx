import { Metadata } from 'next';
import { Hero } from '@/components/sections/Hero';
import { SquareBooking } from '@/components/sections/SquareBooking';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { siteConfig } from '@/config/site.config';
import { Phone, Mail, MapPin, Clock, Facebook, Instagram, Youtube } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Contact Us',
  description: 'Get in touch with Byron Equestrian. Call, email, or visit us at 568 Myocum Road.',
};

export default function ContactPage() {
  return (
    <>
      <Hero
        title="Contact Us"
        subtitle="Get in Touch"
        description="We'd love to hear from you. Reach out to discuss lessons, training, or just to say hello."
        image="/images/Hero.jpg"
        size="sm"
      />

      {/* Contact Info Section */}
      <section className="py-20 bg-[var(--color-background)]">
        <Container>
          <div className="grid lg:grid-cols-2 gap-16">
            {/* Contact Cards */}
            <div>
              <h2 className="text-3xl font-bold text-[var(--color-foreground)] mb-8">
                Get In Touch
              </h2>
              
              {/* Phone */}
              <a
                href={`tel:${siteConfig.contact.phone}`}
                className="flex items-center gap-6 p-6 bg-[var(--color-secondary)] border border-[var(--color-border)] hover:border-[var(--color-accent)] transition-colors mb-4 group"
              >
                <div className="w-16 h-16 bg-[var(--color-accent)] rounded-full flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                  <Phone className="w-7 h-7 text-[var(--color-primary)]" />
                </div>
                <div>
                  <h3 className="text-sm font-medium text-[var(--color-foreground-muted)] mb-1">Call Us</h3>
                  <p className="text-2xl font-bold text-[var(--color-foreground)] group-hover:text-[var(--color-accent)] transition-colors">
                    {siteConfig.contact.phone}
                  </p>
                </div>
              </a>

              {/* Email */}
              <a
                href={`mailto:${siteConfig.contact.email}`}
                className="flex items-center gap-6 p-6 bg-[var(--color-secondary)] border border-[var(--color-border)] hover:border-[var(--color-accent)] transition-colors mb-4 group"
              >
                <div className="w-16 h-16 bg-[var(--color-accent)] rounded-full flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                  <Mail className="w-7 h-7 text-[var(--color-primary)]" />
                </div>
                <div>
                  <h3 className="text-sm font-medium text-[var(--color-foreground-muted)] mb-1">Email Us</h3>
                  <p className="text-xl font-bold text-[var(--color-foreground)] group-hover:text-[var(--color-accent)] transition-colors">
                    {siteConfig.contact.email}
                  </p>
                </div>
              </a>

              {/* Address */}
              <div className="flex items-center gap-6 p-6 bg-[var(--color-secondary)] border border-[var(--color-border)] mb-4">
                <div className="w-16 h-16 bg-[var(--color-accent)] rounded-full flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-7 h-7 text-[var(--color-primary)]" />
                </div>
                <div>
                  <h3 className="text-sm font-medium text-[var(--color-foreground-muted)] mb-1">Visit Us</h3>
                  <p className="text-xl font-bold text-[var(--color-foreground)]">
                    {siteConfig.contact.address}
                  </p>
                  <p className="text-[var(--color-foreground-muted)]">Byron Bay, NSW</p>
                </div>
              </div>

              {/* Hours */}
              <div className="flex items-center gap-6 p-6 bg-[var(--color-secondary)] border border-[var(--color-border)] mb-8">
                <div className="w-16 h-16 bg-[var(--color-accent)] rounded-full flex items-center justify-center flex-shrink-0">
                  <Clock className="w-7 h-7 text-[var(--color-primary)]" />
                </div>
                <div>
                  <h3 className="text-sm font-medium text-[var(--color-foreground-muted)] mb-1">Opening Hours</h3>
                  <p className="text-lg font-bold text-[var(--color-foreground)]">Mon - Sat: 7am - 6pm</p>
                  <p className="text-lg font-bold text-[var(--color-foreground)]">Sunday: 8am - 4pm</p>
                </div>
              </div>

              {/* Social Links */}
              <div>
                <h3 className="text-lg font-bold text-[var(--color-foreground)] mb-4">Follow Us</h3>
                <div className="flex gap-4">
                  <a
                    href={siteConfig.social.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-14 h-14 bg-[var(--color-secondary)] border border-[var(--color-border)] hover:bg-[var(--color-accent)] hover:border-[var(--color-accent)] rounded-full flex items-center justify-center transition-colors group"
                    aria-label="Facebook"
                  >
                    <Facebook className="w-6 h-6 text-[var(--color-foreground)] group-hover:text-[var(--color-primary)]" />
                  </a>
                  <a
                    href={siteConfig.social.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-14 h-14 bg-[var(--color-secondary)] border border-[var(--color-border)] hover:bg-[var(--color-accent)] hover:border-[var(--color-accent)] rounded-full flex items-center justify-center transition-colors group"
                    aria-label="Instagram"
                  >
                    <Instagram className="w-6 h-6 text-[var(--color-foreground)] group-hover:text-[var(--color-primary)]" />
                  </a>
                  <a
                    href={siteConfig.social.youtube}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-14 h-14 bg-[var(--color-secondary)] border border-[var(--color-border)] hover:bg-[var(--color-accent)] hover:border-[var(--color-accent)] rounded-full flex items-center justify-center transition-colors group"
                    aria-label="YouTube"
                  >
                    <Youtube className="w-6 h-6 text-[var(--color-foreground)] group-hover:text-[var(--color-primary)]" />
                  </a>
                </div>
              </div>
            </div>

            {/* Google Map */}
            <div>
              <h2 className="text-3xl font-bold text-[var(--color-foreground)] mb-8">
                Find Us
              </h2>
              <div className="aspect-square lg:aspect-auto lg:h-full min-h-[400px] border border-[var(--color-border)]">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3527.8!2d153.5!3d-28.65!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2s568+Myocum+Road%2C+Myocum+NSW!5e0!3m2!1sen!2sau!4v1"
                  width="100%"
                  height="100%"
                  style={{ border: 0, minHeight: '400px' }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Byron Equestrian Location"
                />
              </div>
              <a
                href="https://www.google.com/maps/search/568+Myocum+Road+Myocum+NSW"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 mt-4 text-[var(--color-accent)] hover:underline"
              >
                <MapPin className="w-4 h-4" />
                Open in Google Maps
              </a>
            </div>
          </div>
        </Container>
      </section>

      {/* Square Booking */}
      <SquareBooking />

      {/* FAQ */}
      <section className="py-20 bg-[var(--color-background-alt)]">
        <Container>
          <SectionHeading
            title="Frequently Asked Questions"
            subtitle="Quick answers to common questions"
          />
          <div className="max-w-3xl mx-auto space-y-6">
            {[
              {
                q: 'How do I book a lesson?',
                a: 'You can book online through our Square booking system, call us directly, or send us an email.',
              },
              {
                q: 'What is your cancellation policy?',
                a: 'We require 24 hours notice for cancellations. Lessons cancelled with less notice may be charged at full rate.',
              },
              {
                q: 'Do I need my own equipment?',
                a: 'No, we provide helmets and all necessary equipment. You just need to wear long pants and closed-toe shoes.',
              },
              {
                q: 'Can I come and watch before booking?',
                a: 'Absolutely! We welcome visitors to come and see our facilities. Please call ahead to arrange a convenient time.',
              },
            ].map((faq, index) => (
              <div key={index} className="bg-[var(--color-secondary)] border border-[var(--color-border)] p-6">
                <h3 className="font-bold text-[var(--color-foreground)] mb-2">{faq.q}</h3>
                <p className="text-[var(--color-foreground-muted)]">{faq.a}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
