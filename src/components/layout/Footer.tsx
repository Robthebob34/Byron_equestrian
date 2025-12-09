import Link from 'next/link';
import Image from 'next/image';
import { Facebook, Instagram, Youtube, Mail, Phone, MapPin, ExternalLink } from 'lucide-react';
import { siteConfig } from '@/config/site.config';
import { Container } from '@/components/ui/Container';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[var(--color-primary)] text-[var(--color-secondary)]">
      {/* Cross-links Banner */}
      <div className="bg-[var(--color-accent)] py-6">
        <Container>
          <div className="grid md:grid-cols-2 gap-4">
            <a
              href={siteConfig.sisterSites.breeding.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between p-4 bg-[var(--color-primary)]/10 hover:bg-[var(--color-primary)]/20 transition-colors rounded-sm group"
            >
              <div>
                <p className="font-semibold text-[var(--color-primary)]">
                  {siteConfig.sisterSites.breeding.cta}
                </p>
              </div>
              <ExternalLink className="w-5 h-5 text-[var(--color-primary)] group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href={siteConfig.sisterSites.construction.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between p-4 bg-[var(--color-primary)]/10 hover:bg-[var(--color-primary)]/20 transition-colors rounded-sm group"
            >
              <div>
                <p className="font-semibold text-[var(--color-primary)]">
                  {siteConfig.sisterSites.construction.cta}
                </p>
              </div>
              <ExternalLink className="w-5 h-5 text-[var(--color-primary)] group-hover:translate-x-1 transition-transform" />
            </a>
          </div>
        </Container>
      </div>

      {/* Main Footer */}
      <div className="py-16">
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
            {/* Brand */}
            <div>
              <div className="flex items-center gap-3 mb-6">
                <Image
                  src="/images/ByronEquestrianLogo.png"
                  alt="Byron Equestrian"
                  width={48}
                  height={48}
                  className="w-12 h-12 object-contain"
                />
                <div>
                  <span className="font-bold text-lg">{siteConfig.name}</span>
                  <span className="block text-xs text-[var(--color-secondary)]/70 tracking-wider uppercase">
                    {siteConfig.tagline}
                  </span>
                </div>
              </div>
              <p className="text-[var(--color-secondary)]/80 text-sm leading-relaxed mb-6">
                Premier equestrian training facility offering expert instruction for riders of all ages and skill levels.
              </p>
              <div className="flex gap-4">
                <a
                  href={siteConfig.social.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-[var(--color-secondary)]/10 hover:bg-[var(--color-accent)] rounded-sm flex items-center justify-center transition-colors"
                  aria-label="Facebook"
                >
                  <Facebook className="w-5 h-5" />
                </a>
                <a
                  href={siteConfig.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-[var(--color-secondary)]/10 hover:bg-[var(--color-accent)] rounded-sm flex items-center justify-center transition-colors"
                  aria-label="Instagram"
                >
                  <Instagram className="w-5 h-5" />
                </a>
                <a
                  href={siteConfig.social.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-[var(--color-secondary)]/10 hover:bg-[var(--color-accent)] rounded-sm flex items-center justify-center transition-colors"
                  aria-label="YouTube"
                >
                  <Youtube className="w-5 h-5" />
                </a>
              </div>
            </div>

            {/* Rider Lessons */}
            <div>
              <h3 className="font-bold text-lg mb-6">Rider Lessons</h3>
              <ul className="space-y-3">
                <li>
                  <Link href="/lessons/children" className="text-[var(--color-secondary)]/80 hover:text-[var(--color-accent)] transition-colors text-sm">
                    Children&apos;s Lessons
                  </Link>
                </li>
                <li>
                  <Link href="/lessons/adults" className="text-[var(--color-secondary)]/80 hover:text-[var(--color-accent)] transition-colors text-sm">
                    Adult Beginners
                  </Link>
                </li>
                <li>
                  <Link href="/dressage" className="text-[var(--color-secondary)]/80 hover:text-[var(--color-accent)] transition-colors text-sm">
                    Dressage Specialist
                  </Link>
                </li>
                <li>
                  <Link href="/teachers" className="text-[var(--color-secondary)]/80 hover:text-[var(--color-accent)] transition-colors text-sm">
                    Our Teachers
                  </Link>
                </li>
              </ul>
            </div>

            {/* Horse Training */}
            <div>
              <h3 className="font-bold text-lg mb-6">Horse Training</h3>
              <ul className="space-y-3">
                <li>
                  <Link href="/training" className="text-[var(--color-secondary)]/80 hover:text-[var(--color-accent)] transition-colors text-sm">
                    Training Programs
                  </Link>
                </li>
                <li>
                  <Link href="/horse-training" className="text-[var(--color-secondary)]/80 hover:text-[var(--color-accent)] transition-colors text-sm">
                    Horse Training Services
                  </Link>
                </li>
                <li>
                  <Link href="/performance-team" className="text-[var(--color-secondary)]/80 hover:text-[var(--color-accent)] transition-colors text-sm">
                    Performance Team
                  </Link>
                </li>
                <li>
                  <Link href="/about" className="text-[var(--color-secondary)]/80 hover:text-[var(--color-accent)] transition-colors text-sm">
                    About Us
                  </Link>
                </li>
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h3 className="font-bold text-lg mb-6">Contact Us</h3>
              <ul className="space-y-4">
                <li>
                  <a
                    href={`tel:${siteConfig.contact.phone}`}
                    className="flex items-start gap-3 text-[var(--color-secondary)]/80 hover:text-[var(--color-accent)] transition-colors text-sm"
                  >
                    <Phone className="w-5 h-5 flex-shrink-0 mt-0.5" />
                    {siteConfig.contact.phone}
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${siteConfig.contact.email}`}
                    className="flex items-start gap-3 text-[var(--color-secondary)]/80 hover:text-[var(--color-accent)] transition-colors text-sm"
                  >
                    <Mail className="w-5 h-5 flex-shrink-0 mt-0.5" />
                    {siteConfig.contact.email}
                  </a>
                </li>
                <li>
                  <div className="flex items-start gap-3 text-[var(--color-secondary)]/80 text-sm">
                    <MapPin className="w-5 h-5 flex-shrink-0 mt-0.5" />
                    {siteConfig.contact.address}
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </Container>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-[var(--color-secondary)]/10 py-6">
        <Container>
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-[var(--color-secondary)]/60">
            <p>&copy; {currentYear} {siteConfig.name}. All rights reserved.</p>
            <div className="flex gap-6">
              <Link href="/privacy" className="hover:text-[var(--color-accent)] transition-colors">
                Privacy Policy
              </Link>
              <Link href="/terms" className="hover:text-[var(--color-accent)] transition-colors">
                Terms of Service
              </Link>
            </div>
          </div>
        </Container>
      </div>
    </footer>
  );
}
