import Link from 'next/link';
import { Award, Star } from 'lucide-react';

export interface TeacherCardProps {
  name: string;
  title: string;
  image: string;
  specialties: string[];
  experience: string;
  bio: string;
  href: string;
  featured?: boolean;
}

export function TeacherCard({
  name,
  title,
  image,
  specialties,
  experience,
  bio,
  href,
  featured = false,
}: TeacherCardProps) {
  return (
    <Link
      href={href}
      className="group block bg-[var(--color-secondary)] border border-[var(--color-border)] overflow-hidden card-hover"
    >
      {/* Image */}
      <div className="relative h-72 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center bg-gray-200 transition-transform duration-500 group-hover:scale-105"
          style={{ backgroundImage: `url(${image})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-primary)] via-transparent to-transparent" />
        {featured && (
          <div className="absolute top-4 right-4 bg-[var(--color-accent)] text-[var(--color-primary)] p-2 rounded-full">
            <Star className="w-4 h-4 fill-current" />
          </div>
        )}
        <div className="absolute bottom-4 left-4 right-4 text-[var(--color-secondary)]">
          <h3 className="text-xl font-bold mb-1">{name}</h3>
          <p className="text-sm opacity-90">{title}</p>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        {/* Experience */}
        <div className="flex items-center gap-2 text-[var(--color-accent)] text-sm font-medium mb-3">
          <Award className="w-4 h-4" />
          {experience}
        </div>

        {/* Bio */}
        <p className="text-[var(--color-foreground-muted)] text-sm mb-4 line-clamp-3">
          {bio}
        </p>

        {/* Specialties */}
        <div className="flex flex-wrap gap-2">
          {specialties.slice(0, 3).map((specialty) => (
            <span
              key={specialty}
              className="px-3 py-1 bg-[var(--color-background-alt)] text-[var(--color-foreground-muted)] text-xs rounded-sm"
            >
              {specialty}
            </span>
          ))}
        </div>
      </div>
    </Link>
  );
}
