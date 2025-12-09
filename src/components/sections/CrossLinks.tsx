import { ExternalLink, Heart, Building2 } from 'lucide-react';
import { siteConfig } from '@/config/site.config';
import { Container } from '@/components/ui/Container';

interface CrossLinksProps {
  showBreeding?: boolean;
  showConstruction?: boolean;
  variant?: 'default' | 'compact';
}

export function CrossLinks({
  showBreeding = true,
  showConstruction = true,
  variant = 'default',
}: CrossLinksProps) {
  if (!showBreeding && !showConstruction) return null;

  if (variant === 'compact') {
    return (
      <div className="bg-[var(--color-background-alt)] py-8 border-y border-[var(--color-border)]">
        <Container>
          <div className="flex flex-col md:flex-row gap-4 justify-center items-center">
            {showBreeding && (
              <a
                href={siteConfig.sisterSites.breeding.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-[var(--color-foreground-muted)] hover:text-[var(--color-accent)] transition-colors"
              >
                <Heart className="w-4 h-4" />
                <span className="text-sm">{siteConfig.sisterSites.breeding.cta}</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            )}
            {showBreeding && showConstruction && (
              <span className="hidden md:inline text-[var(--color-border)]">|</span>
            )}
            {showConstruction && (
              <a
                href={siteConfig.sisterSites.construction.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-[var(--color-foreground-muted)] hover:text-[var(--color-accent)] transition-colors"
              >
                <Building2 className="w-4 h-4" />
                <span className="text-sm">{siteConfig.sisterSites.construction.cta}</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            )}
          </div>
        </Container>
      </div>
    );
  }

  return (
    <section className="py-16 bg-[var(--color-background-alt)]">
      <Container>
        <div className="grid md:grid-cols-2 gap-6">
          {showBreeding && (
            <a
              href={siteConfig.sisterSites.breeding.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative overflow-hidden bg-[var(--color-secondary)] border border-[var(--color-border)] p-8 hover:border-[var(--color-accent)] transition-colors"
            >
              <div className="flex items-start gap-4">
                <div className="w-14 h-14 bg-[var(--color-accent)]/10 rounded-sm flex items-center justify-center flex-shrink-0 group-hover:bg-[var(--color-accent)] transition-colors">
                  <Heart className="w-7 h-7 text-[var(--color-accent)] group-hover:text-[var(--color-primary)] transition-colors" />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-[var(--color-foreground)] mb-2 group-hover:text-[var(--color-accent)] transition-colors">
                    Looking for a Horse?
                  </h3>
                  <p className="text-[var(--color-foreground-muted)] text-sm mb-4">
                    {siteConfig.sisterSites.breeding.cta}
                  </p>
                  <span className="inline-flex items-center gap-2 text-[var(--color-accent)] font-semibold text-sm">
                    Visit {siteConfig.sisterSites.breeding.name}
                    <ExternalLink className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </span>
                </div>
              </div>
            </a>
          )}
          {showConstruction && (
            <a
              href={siteConfig.sisterSites.construction.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative overflow-hidden bg-[var(--color-secondary)] border border-[var(--color-border)] p-8 hover:border-[var(--color-accent)] transition-colors"
            >
              <div className="flex items-start gap-4">
                <div className="w-14 h-14 bg-[var(--color-accent)]/10 rounded-sm flex items-center justify-center flex-shrink-0 group-hover:bg-[var(--color-accent)] transition-colors">
                  <Building2 className="w-7 h-7 text-[var(--color-accent)] group-hover:text-[var(--color-primary)] transition-colors" />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-[var(--color-foreground)] mb-2 group-hover:text-[var(--color-accent)] transition-colors">
                    Need Facilities?
                  </h3>
                  <p className="text-[var(--color-foreground-muted)] text-sm mb-4">
                    {siteConfig.sisterSites.construction.cta}
                  </p>
                  <span className="inline-flex items-center gap-2 text-[var(--color-accent)] font-semibold text-sm">
                    Visit {siteConfig.sisterSites.construction.name}
                    <ExternalLink className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </span>
                </div>
              </div>
            </a>
          )}
        </div>
      </Container>
    </section>
  );
}
