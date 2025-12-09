import { Metadata } from 'next';
import { Hero } from '@/components/sections/Hero';
import { BookingCTA } from '@/components/sections/BookingCTA';
import { CrossLinks } from '@/components/sections/CrossLinks';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Button } from '@/components/ui/Button';
import { CheckCircle, Star, Shield, Heart, Clock, Users } from 'lucide-react';

export const metadata: Metadata = {
  title: "Children's Riding Lessons",
  description: 'Fun, safe, and educational horse riding lessons for children aged 5-16. Expert instruction in a supportive environment.',
};

const ageGroups = [
  {
    title: 'Little Riders (5-7 years)',
    description: 'Introduction to horses through fun, confidence-building activities. Focus on safety, basic horse care, and gentle riding on lead rein.',
    duration: '45 minutes',
    price: '$75',
    features: ['Lead rein riding', 'Horse care basics', 'Games on horseback', 'Small group sizes'],
  },
  {
    title: 'Junior Riders (8-12 years)',
    description: 'Develop core riding skills including walk, trot, and canter. Learn to ride independently and begin understanding horse behavior.',
    duration: '60 minutes',
    price: '$85',
    features: ['Independent riding', 'All three gaits', 'Jumping introduction', 'Pony Club prep'],
  },
  {
    title: 'Teen Riders (13-16 years)',
    description: 'Advanced skill development for serious young riders. Competition preparation, specialized disciplines, and leadership opportunities.',
    duration: '60 minutes',
    price: '$95',
    features: ['Advanced techniques', 'Competition training', 'Discipline specialization', 'Mentorship program'],
  },
];

const benefits = [
  {
    icon: Shield,
    title: 'Safety First',
    description: 'All lessons supervised by certified instructors with first aid training. Helmets provided and required.',
  },
  {
    icon: Heart,
    title: 'Confidence Building',
    description: 'Positive, encouraging environment that helps children develop self-esteem and resilience.',
  },
  {
    icon: Star,
    title: 'Qualified Horses',
    description: 'Our lesson horses are carefully selected for their calm temperament and suitability for young riders.',
  },
  {
    icon: Users,
    title: 'Small Groups',
    description: 'Maximum 4 riders per group ensures personalized attention and faster progress.',
  },
];

export default function ChildrenLessonsPage() {
  return (
    <>
      <Hero
        title="Children's Riding Lessons"
        subtitle="Ages 5-16"
        description="Where young riders discover the magic of horses in a safe, fun, and nurturing environment."
        image="/images/Hero.jpg"
        primaryCta={{ text: 'Book a Trial Lesson', href: '/contact' }}
        size="md"
      />

      {/* Benefits */}
      <section className="py-20 bg-[var(--color-background)]">
        <Container>
          <SectionHeading
            title="Why Choose Our Children's Program"
            subtitle="A foundation for lifelong horsemanship"
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-[var(--color-accent)]/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <benefit.icon className="w-8 h-8 text-[var(--color-accent)]" />
                </div>
                <h3 className="text-lg font-bold text-[var(--color-foreground)] mb-2">{benefit.title}</h3>
                <p className="text-sm text-[var(--color-foreground-muted)]">{benefit.description}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Age Groups */}
      <section className="py-20 bg-[var(--color-background-alt)]">
        <Container>
          <SectionHeading
            title="Programs by Age"
            subtitle="Tailored instruction for every stage of development"
          />
          <div className="grid lg:grid-cols-3 gap-8">
            {ageGroups.map((group, index) => (
              <div
                key={index}
                className="bg-[var(--color-secondary)] border border-[var(--color-border)] p-8 hover:border-[var(--color-accent)] transition-colors"
              >
                <h3 className="text-2xl font-bold text-[var(--color-foreground)] mb-3">{group.title}</h3>
                <p className="text-[var(--color-foreground-muted)] mb-6">{group.description}</p>
                
                <div className="flex items-center gap-4 mb-6 text-sm">
                  <div className="flex items-center gap-2 text-[var(--color-foreground-muted)]">
                    <Clock className="w-4 h-4" />
                    {group.duration}
                  </div>
                  <div className="text-[var(--color-accent)] font-bold text-lg">{group.price}</div>
                </div>

                <ul className="space-y-2 mb-6">
                  {group.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-2 text-sm text-[var(--color-foreground-muted)]">
                      <CheckCircle className="w-4 h-4 text-[var(--color-accent)]" />
                      {feature}
                    </li>
                  ))}
                </ul>

                <Button href="/contact" variant="outline" className="w-full">
                  Book Now
                </Button>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* What They'll Learn */}
      <section className="py-20 bg-[var(--color-background)]">
        <Container>
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div
              className="aspect-[4/3] bg-cover bg-center"
              style={{
                backgroundImage: 'url(/images/Hero.jpg)',
              }}
            />
            <div>
              <h2 className="text-3xl font-bold text-[var(--color-foreground)] mb-6">
                More Than Just Riding
              </h2>
              <p className="text-[var(--color-foreground-muted)] mb-6">
                Our children&apos;s program teaches valuable life skills alongside horsemanship. 
                Young riders learn responsibility, patience, empathy, and perseverance through 
                their interactions with horses.
              </p>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-[var(--color-accent)] flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-semibold text-[var(--color-foreground)]">Horse Care & Grooming</h4>
                    <p className="text-sm text-[var(--color-foreground-muted)]">Learn to care for horses before and after riding</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-[var(--color-accent)] flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-semibold text-[var(--color-foreground)]">Stable Management</h4>
                    <p className="text-sm text-[var(--color-foreground-muted)]">Understanding horse needs, feeding, and health</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-[var(--color-accent)] flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-semibold text-[var(--color-foreground)]">Riding Theory</h4>
                    <p className="text-sm text-[var(--color-foreground-muted)]">Building knowledge for Pony Club and beyond</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <CrossLinks showBreeding={true} showConstruction={false} />
      <BookingCTA
        title="Give Your Child the Gift of Riding"
        description="Book a trial lesson and watch their confidence soar."
      />
    </>
  );
}
