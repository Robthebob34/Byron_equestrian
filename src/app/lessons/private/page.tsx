import { Metadata } from 'next';
import { Hero } from '@/components/sections/Hero';
import { BookingCTA } from '@/components/sections/BookingCTA';
import { CrossLinks } from '@/components/sections/CrossLinks';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Button } from '@/components/ui/Button';
import { CheckCircle, User, Clock, Target, Zap } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Private Lessons',
  description: 'One-on-one riding instruction tailored to your specific goals. Accelerate your progress with personalized attention from our expert instructors.',
};

const benefits = [
  {
    title: 'Undivided Attention',
    description: 'Your instructor focuses entirely on you, providing immediate feedback and correction.',
    icon: User,
  },
  {
    title: 'Flexible Scheduling',
    description: 'Book lessons at times that suit your schedule, including early mornings and evenings.',
    icon: Clock,
  },
  {
    title: 'Custom Curriculum',
    description: 'Lessons designed around your specific goals, whether competition prep or confidence building.',
    icon: Target,
  },
  {
    title: 'Accelerated Progress',
    description: 'Learn faster with personalized instruction that addresses your unique strengths and challenges.',
    icon: Zap,
  },
];

const idealFor = [
  'Riders preparing for competitions',
  'Those with specific goals or timelines',
  'Nervous riders who prefer one-on-one attention',
  'Riders working on particular issues',
  'Anyone wanting accelerated progress',
  'Flexible scheduling needs',
  'Riders bringing their own horse',
  'Those transitioning between levels',
];

export default function PrivateLessonsPage() {
  return (
    <>
      <Hero
        title="Private Lessons"
        subtitle="One-on-One Excellence"
        description="Personalized instruction tailored to your goals. The fastest way to improve your riding with dedicated attention from our expert instructors."
        image="/images/riding2.jpg"
        primaryCta={{ text: 'Book Private Lesson', href: '/contact' }}
        size="md"
      />

      {/* Benefits */}
      <section className="py-20 bg-[var(--color-background)]">
        <Container>
          <SectionHeading
            title="Why Choose Private Lessons?"
            subtitle="The benefits of one-on-one instruction"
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

      {/* Ideal For */}
      <section className="py-20 bg-[var(--color-background-alt)]">
        <Container>
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div
              className="aspect-[4/3] bg-cover bg-center"
              style={{ backgroundImage: 'url(/images/Dance.jpg)' }}
            />
            <div>
              <SectionHeading
                title="Private Lessons Are Ideal For"
                subtitle="Is this the right choice for you?"
                centered={false}
              />
              <div className="grid sm:grid-cols-2 gap-4">
                {idealFor.map((item) => (
                  <div key={item} className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-[var(--color-accent)] flex-shrink-0 mt-0.5" />
                    <span className="text-[var(--color-foreground-muted)] text-sm">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Options */}
      <section className="py-20 bg-[var(--color-background)]">
        <Container>
          <SectionHeading
            title="Private Lesson Options"
            subtitle="Choose the format that suits you"
          />
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div className="bg-[var(--color-secondary)] border border-[var(--color-border)] p-8">
              <h3 className="text-2xl font-bold text-[var(--color-foreground)] mb-4">On Our Horses</h3>
              <p className="text-[var(--color-foreground-muted)] mb-6">
                Ride one of our well-schooled lesson horses, matched to your level and goals.
              </p>
              <div className="space-y-3 mb-6">
                <div className="flex justify-between">
                  <span className="text-[var(--color-foreground-muted)]">Duration</span>
                  <span className="font-semibold text-[var(--color-foreground)]">60 minutes</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[var(--color-foreground-muted)]">Level</span>
                  <span className="font-semibold text-[var(--color-foreground)]">All levels</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[var(--color-foreground-muted)]">Price</span>
                  <span className="font-semibold text-[var(--color-accent)]">$130</span>
                </div>
              </div>
              <Button href="/contact" variant="accent" className="w-full">
                Book Now
              </Button>
            </div>
            <div className="bg-[var(--color-secondary)] border border-[var(--color-border)] p-8">
              <h3 className="text-2xl font-bold text-[var(--color-foreground)] mb-4">On Your Horse</h3>
              <p className="text-[var(--color-foreground-muted)] mb-6">
                Bring your own horse for instruction. We can also work on specific horse-rider combinations.
              </p>
              <div className="space-y-3 mb-6">
                <div className="flex justify-between">
                  <span className="text-[var(--color-foreground-muted)]">Duration</span>
                  <span className="font-semibold text-[var(--color-foreground)]">60 minutes</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[var(--color-foreground-muted)]">Level</span>
                  <span className="font-semibold text-[var(--color-foreground)]">All levels</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[var(--color-foreground-muted)]">Price</span>
                  <span className="font-semibold text-[var(--color-accent)]">$110</span>
                </div>
              </div>
              <Button href="/contact" variant="accent" className="w-full">
                Book Now
              </Button>
            </div>
          </div>
        </Container>
      </section>

      <CrossLinks variant="compact" />
      <BookingCTA
        title="Book Your Private Lesson"
        description="Contact us to schedule a private lesson tailored to your goals."
      />
    </>
  );
}
