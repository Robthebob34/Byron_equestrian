'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Menu, X, Phone } from 'lucide-react';
import { clsx } from 'clsx';
import { siteConfig, navigation } from '@/config/site.config';
import { Container } from '@/components/ui/Container';
import { Button } from '@/components/ui/Button';

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[var(--color-secondary)]/95 backdrop-blur-sm border-b border-[var(--color-border)]">
      <Container>
        <nav className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3">
            <Image
              src="/images/ByronEquestrianLogo.png"
              alt="Byron Equestrian"
              width={48}
              height={48}
              className="w-10 h-10 md:w-12 md:h-12 object-contain"
            />
            <span className="font-bold text-base md:text-lg text-[var(--color-foreground)]">{siteConfig.name}</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="text-sm font-medium text-[var(--color-foreground)] hover:text-[var(--color-accent)] transition-colors"
              >
                {item.name}
              </Link>
            ))}
          </div>

          {/* CTA Button */}
          <div className="hidden md:flex items-center gap-4">
            <a
              href={`tel:${siteConfig.contact.phone}`}
              className="flex items-center gap-2 text-sm text-[var(--color-foreground-muted)] hover:text-[var(--color-accent)]"
            >
              <Phone className="w-4 h-4" />
              {siteConfig.contact.phone}
            </a>
            <Button href="/contact" variant="accent" size="sm">
              Book Now
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 text-[var(--color-foreground)]"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </nav>
      </Container>

      {/* Mobile Menu */}
      <div
        className={clsx(
          'md:hidden fixed inset-x-0 top-16 bg-[var(--color-secondary)] border-b border-[var(--color-border)] transition-all duration-300 overflow-hidden',
          mobileMenuOpen ? 'max-h-[calc(100vh-4rem)] opacity-100' : 'max-h-0 opacity-0'
        )}
      >
        <Container>
          <div className="py-4 space-y-1">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="block py-3 text-[var(--color-foreground)] font-medium"
                onClick={() => setMobileMenuOpen(false)}
              >
                {item.name}
              </Link>
            ))}
            <div className="pt-4 border-t border-[var(--color-border)] space-y-3">
              <a
                href={`tel:${siteConfig.contact.phone}`}
                className="flex items-center gap-2 text-sm text-[var(--color-foreground-muted)]"
              >
                <Phone className="w-4 h-4" />
                {siteConfig.contact.phone}
              </a>
              <Button href="/contact" variant="accent" className="w-full">
                Book Now
              </Button>
            </div>
          </div>
        </Container>
      </div>
    </header>
  );
}
