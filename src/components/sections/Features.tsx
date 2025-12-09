import { Award, Users, Shield, Heart, Clock, Star } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';

const features = [
  {
    icon: Award,
    title: 'Expert Instructors',
    description: 'Our certified instructors bring decades of combined experience in dressage, jumping, and general horsemanship.',
  },
  {
    icon: Users,
    title: 'All Skill Levels',
    description: 'From complete beginners to competitive riders, we have programs tailored to every level and age group.',
  },
  {
    icon: Shield,
    title: 'Safety First',
    description: 'We maintain the highest safety standards with well-trained horses, quality equipment, and supervised sessions.',
  },
  {
    icon: Heart,
    title: 'Horse Welfare',
    description: 'Our horses are treated as family. We prioritize their health, happiness, and well-being above all else.',
  },
  {
    icon: Clock,
    title: 'Flexible Scheduling',
    description: 'Book lessons at times that suit you with our easy online booking system. Morning, afternoon, or weekend slots available.',
  },
  {
    icon: Star,
    title: 'Premium Facilities',
    description: 'Train in our state-of-the-art indoor and outdoor arenas, designed for optimal learning in any weather.',
  },
];

export function Features() {
  return (
    <section className="py-20 bg-[var(--color-background-alt)]">
      <Container>
        <SectionHeading
          title="Why Choose Byron Equestrian"
          subtitle="Experience the difference of training with passionate professionals"
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-[var(--color-secondary)] border border-[var(--color-border)] p-8 hover:border-[var(--color-accent)] transition-colors group"
            >
              <div className="w-14 h-14 bg-[var(--color-accent)]/10 rounded-sm flex items-center justify-center mb-6 group-hover:bg-[var(--color-accent)] transition-colors">
                <feature.icon className="w-7 h-7 text-[var(--color-accent)] group-hover:text-[var(--color-primary)] transition-colors" />
              </div>
              <h3 className="text-xl font-bold text-[var(--color-foreground)] mb-3">
                {feature.title}
              </h3>
              <p className="text-[var(--color-foreground-muted)] leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
