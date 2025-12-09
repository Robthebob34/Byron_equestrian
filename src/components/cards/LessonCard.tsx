import Link from 'next/link';
import { Clock, Users, Award, ArrowRight } from 'lucide-react';
import { clsx } from 'clsx';

export interface LessonCardProps {
  title: string;
  description: string;
  image: string;
  href: string;
  duration?: string;
  groupSize?: string;
  level?: string;
  price?: string;
  featured?: boolean;
}

export function LessonCard({
  title,
  description,
  image,
  href,
  duration,
  groupSize,
  level,
  price,
  featured = false,
}: LessonCardProps) {
  return (
    <Link
      href={href}
      className={clsx(
        'group block bg-[var(--color-secondary)] border overflow-hidden card-hover',
        featured
          ? 'border-[var(--color-accent)] shadow-lg'
          : 'border-[var(--color-border)]'
      )}
    >
      {/* Image */}
      <div className="relative h-56 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
          style={{ backgroundImage: `url(${image})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-primary)]/60 to-transparent" />
        {featured && (
          <div className="absolute top-4 right-4 bg-[var(--color-accent)] text-[var(--color-primary)] px-3 py-1 text-xs font-bold uppercase tracking-wider">
            Featured
          </div>
        )}
        {price && (
          <div className="absolute bottom-4 left-4 text-[var(--color-secondary)]">
            <span className="text-sm opacity-80">From</span>
            <span className="block text-2xl font-bold">{price}</span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-6">
        <h3 className="text-xl font-bold text-[var(--color-foreground)] mb-2 group-hover:text-[var(--color-accent)] transition-colors">
          {title}
        </h3>
        <p className="text-[var(--color-foreground-muted)] text-sm mb-4 line-clamp-2">
          {description}
        </p>

        {/* Meta */}
        <div className="flex flex-wrap gap-4 text-xs text-[var(--color-foreground-muted)] mb-4">
          {duration && (
            <div className="flex items-center gap-1">
              <Clock className="w-4 h-4" />
              {duration}
            </div>
          )}
          {groupSize && (
            <div className="flex items-center gap-1">
              <Users className="w-4 h-4" />
              {groupSize}
            </div>
          )}
          {level && (
            <div className="flex items-center gap-1">
              <Award className="w-4 h-4" />
              {level}
            </div>
          )}
        </div>

        {/* CTA */}
        <div className="flex items-center text-[var(--color-accent)] font-semibold text-sm group-hover:gap-3 gap-2 transition-all">
          Learn More
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </div>
      </div>
    </Link>
  );
}
