import { Star, Quote } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';

const testimonials = [
  {
    name: 'Sarah Mitchell',
    role: 'Adult Beginner Student',
    content: 'I started riding at 45 and was nervous about learning something new. The instructors at Byron Equestrian made me feel completely at ease. After just 6 months, I\'m confidently cantering!',
    rating: 5,
    image: '/images/testimonials/sarah.jpg',
  },
  {
    name: 'James & Emma Thompson',
    role: 'Parents of Junior Rider',
    content: 'Our daughter has been taking lessons here for two years. The progress she\'s made is incredible, and more importantly, she\'s developed a genuine love for horses and riding.',
    rating: 5,
    image: '/images/testimonials/thompson.jpg',
  },
  {
    name: 'Michael Chen',
    role: 'Dressage Competitor',
    content: 'The dressage program here is world-class. My horse and I have improved dramatically under their guidance. We recently placed at our first regional competition!',
    rating: 5,
    image: '/images/testimonials/michael.jpg',
  },
];

export function Testimonials() {
  return (
    <section className="py-20 bg-[var(--color-background)]">
      <Container>
        <SectionHeading
          title="What Our Riders Say"
          subtitle="Hear from our community of riders and their families"
        />

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-[var(--color-secondary)] border border-[var(--color-border)] p-8 relative"
            >
              <Quote className="absolute top-6 right-6 w-10 h-10 text-[var(--color-accent)]/20" />
              
              {/* Rating */}
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star
                    key={i}
                    className="w-4 h-4 text-[var(--color-accent)] fill-current"
                  />
                ))}
              </div>

              {/* Content */}
              <p className="text-[var(--color-foreground-muted)] mb-6 leading-relaxed">
                &ldquo;{testimonial.content}&rdquo;
              </p>

              {/* Author */}
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-[var(--color-accent)]/10 rounded-full flex items-center justify-center">
                  <span className="text-[var(--color-accent)] font-bold">
                    {testimonial.name.split(' ').map(n => n[0]).join('')}
                  </span>
                </div>
                <div>
                  <p className="font-semibold text-[var(--color-foreground)]">
                    {testimonial.name}
                  </p>
                  <p className="text-sm text-[var(--color-foreground-muted)]">
                    {testimonial.role}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
