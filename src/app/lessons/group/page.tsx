import { Metadata } from 'next';
import { Hero } from '@/components/sections/Hero';
import { BookingCTA } from '@/components/sections/BookingCTA';
import { CrossLinks } from '@/components/sections/CrossLinks';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Button } from '@/components/ui/Button';
import { CheckCircle, Users, Heart, DollarSign, Calendar } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Group Lessons',
  description: 'Learn to ride alongside other riders in our small group lessons. Build skills, make friends, and enjoy the social side of riding.',
};

const benefits = [
  {
    title: 'Social Learning',
    description: 'Learn alongside others, share experiences, and make friends who share your passion.',
    icon: Users,
  },
  {
    title: 'Supportive Environment',
    description: 'Encourage each other, celebrate progress together, and enjoy the camaraderie.',
    icon: Heart,
  },
  {
    title: 'Great Value',
    description: 'Quality instruction at a more affordable price point than private lessons.',
    icon: DollarSign,
  },
  {
    title: 'Regular Schedule',
    description: 'Weekly sessions at set times make it easy to build riding into your routine.',
    icon: Calendar,
  },
];

const groupTypes = [
  {
    title: 'Beginner Groups',
    level: 'New to riding',
    description: 'For those just starting their riding journey. Learn the basics in a supportive group setting.',
    skills: ['Mounting & dismounting', 'Walk & trot', 'Basic steering', 'Emergency stop'],
    price: '$75',
  },
  {
    title: 'Improver Groups',
    level: 'Walk, trot & learning canter',
    description: 'Building on the basics, developing confidence and introducing canter work.',
    skills: ['Confident trot', 'Introduction to canter', 'Circles & transitions', 'Rising trot'],
    price: '$75',
  },
  {
    title: 'Intermediate Groups',
    level: 'Confident at all paces',
    description: 'Refining skills and introducing more advanced concepts in a group setting.',
    skills: ['Balanced canter', 'Simple lateral work', 'Pole work', 'School figures'],
    price: '$85',
  },
];

export default function GroupLessonsPage() {
  return (
    <>
      <Hero
        title="Group Lessons"
        subtitle="Learn Together, Grow Together"
        description="Join our small group lessons and discover the joy of learning alongside fellow riders. Great value, great fun, great progress."
        image="/images/voltige.jpg"
        primaryCta={{ text: 'Join a Group', href: '/contact' }}
        size="md"
      />

      {/* Benefits */}
      <section className="py-20 bg-[var(--color-background)]">
        <Container>
          <SectionHeading
            title="Why Group Lessons?"
            subtitle="The benefits of learning together"
          />
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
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

      {/* Group Types */}
      <section className="py-20 bg-[var(--color-background-alt)]">
        <Container>
          <SectionHeading
            title="Find Your Group"
            subtitle="We match you with riders at a similar level"
          />
          <div className="grid md:grid-cols-3 gap-8">
            {groupTypes.map((group, index) => (
              <div key={index} className="bg-[var(--color-secondary)] border border-[var(--color-border)] p-8">
                <div className="mb-4">
                  <h3 className="text-xl font-bold text-[var(--color-foreground)]">{group.title}</h3>
                  <p className="text-sm text-[var(--color-accent)]">{group.level}</p>
                </div>
                <p className="text-[var(--color-foreground-muted)] text-sm mb-6">{group.description}</p>
                <div className="space-y-2 mb-6">
                  {group.skills.map((skill) => (
                    <div key={skill} className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-[var(--color-accent)]" />
                      <span className="text-sm text-[var(--color-foreground-muted)]">{skill}</span>
                    </div>
                  ))}
                </div>
                <div className="pt-4 border-t border-[var(--color-border)] mb-6">
                  <span className="text-2xl font-bold text-[var(--color-accent)]">{group.price}</span>
                  <span className="text-[var(--color-foreground-muted)] text-sm"> / lesson</span>
                </div>
                <Button href="/contact" variant="outline" className="w-full">
                  Book Now
                </Button>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* How It Works */}
      <section className="py-20 bg-[var(--color-background)]">
        <Container>
          <div className="max-w-3xl mx-auto">
            <SectionHeading
              title="How Group Lessons Work"
              subtitle="What to expect"
            />
            <div className="space-y-6">
              <div className="bg-[var(--color-secondary)] border border-[var(--color-border)] p-6">
                <h3 className="font-bold text-[var(--color-foreground)] mb-2">Small Groups</h3>
                <p className="text-[var(--color-foreground-muted)] text-sm">
                  Our groups have a maximum of 4 riders, ensuring everyone gets attention and arena space.
                </p>
              </div>
              <div className="bg-[var(--color-secondary)] border border-[var(--color-border)] p-6">
                <h3 className="font-bold text-[var(--color-foreground)] mb-2">Matched Levels</h3>
                <p className="text-[var(--color-foreground-muted)] text-sm">
                  We carefully group riders of similar ability so everyone can progress together.
                </p>
              </div>
              <div className="bg-[var(--color-secondary)] border border-[var(--color-border)] p-6">
                <h3 className="font-bold text-[var(--color-foreground)] mb-2">Regular Schedule</h3>
                <p className="text-[var(--color-foreground-muted)] text-sm">
                  Groups meet weekly at the same time. We offer morning, afternoon, and weekend options.
                </p>
              </div>
              <div className="bg-[var(--color-secondary)] border border-[var(--color-border)] p-6">
                <h3 className="font-bold text-[var(--color-foreground)] mb-2">60 Minute Sessions</h3>
                <p className="text-[var(--color-foreground-muted)] text-sm">
                  Each lesson is a full hour of riding time, plus time to prepare and cool down your horse.
                </p>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <CrossLinks variant="compact" />
      <BookingCTA
        title="Join a Group Lesson"
        description="Contact us to find a group that matches your level and schedule."
      />
    </>
  );
}
