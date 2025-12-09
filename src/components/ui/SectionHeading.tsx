import { clsx } from 'clsx';

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  centered?: boolean;
  className?: string;
}

export function SectionHeading({ title, subtitle, centered = true, className }: SectionHeadingProps) {
  return (
    <div className={clsx(centered && 'text-center', 'mb-12', className)}>
      <h2 className="text-3xl md:text-4xl font-bold text-[var(--color-foreground)] mb-4">
        {title}
      </h2>
      {subtitle && (
        <p className="text-lg text-[var(--color-foreground-muted)] max-w-2xl mx-auto">
          {subtitle}
        </p>
      )}
      <div className={clsx(
        'h-1 w-20 bg-[var(--color-accent)] mt-4',
        centered && 'mx-auto'
      )} />
    </div>
  );
}
