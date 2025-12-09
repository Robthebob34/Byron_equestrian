import { Metadata } from 'next';
import { Hero } from '@/components/sections/Hero';
import { BookingCTA } from '@/components/sections/BookingCTA';
import { CrossLinks } from '@/components/sections/CrossLinks';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Button } from '@/components/ui/Button';
import { CheckCircle, TrendingUp, Target, Award } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Intermediate Lessons',
  description: 'Take your riding to the next level with our intermediate lesson program. Refine your position, develop feel, and build confidence.',
};

const skills = [
  {
    title: 'Position Refinement',
    description: 'Fine-tune your seat, leg position, and hand contact for more effective communication with your horse.',
    icon: Target,
  },
  {
    title: 'Independent Aids',
    description: 'Learn to use your seat, legs, and hands independently for precise, subtle cues.',
    icon: TrendingUp,
  },
  {
    title: 'Lateral Work',
    description: 'Introduction to leg-yield, shoulder-in, and other lateral movements that improve suppleness.',
    icon: Award,
  },
];

const curriculum = [
  'Secure, balanced canter on both reins',
  'Introduction to counter-canter',
  'Basic lateral movements',
  'Lengthening and shortening stride',
  'Simple lead changes',
  'Introduction to jumping (optional)',
  'Riding different horses to develop feel',
  'Understanding horse behavior and psychology',
];

export default function IntermediateLessonsPage() {
  return (
    <>
      <Hero
        title="Intermediate Lessons"
        subtitle="Elevate Your Riding"
        description="Ready to progress beyond the basics? Our intermediate program develops the skills and feel that separate good riders from great ones."
        image="/images/riding.jpg"
        primaryCta={{ text: 'Book a Lesson', href: '/contact' }}
        size="md"
      />

      {/* Overview */}
      <section className="py-20 bg-[var(--color-background)]">
        <Container>
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h2 className="text-3xl font-bold text-[var(--color-foreground)] mb-6">
              The Next Step in Your Journey
            </h2>
            <p className="text-[var(--color-foreground-muted)] leading-relaxed">
              You&apos;ve mastered the basics - walk, trot, canter, and basic control. Now it&apos;s time 
              to refine your skills and develop the subtle communication that creates true partnership 
              with your horse. Our intermediate program focuses on feel, timing, and precision.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {skills.map((skill, index) => (
              <div key={index} className="bg-[var(--color-secondary)] border border-[var(--color-border)] p-8 text-center">
                <div className="w-16 h-16 bg-[var(--color-accent)]/10 rounded-full flex items-center justify-center mx-auto mb-6">
                  <skill.icon className="w-8 h-8 text-[var(--color-accent)]" />
                </div>
                <h3 className="text-xl font-bold text-[var(--color-foreground)] mb-3">{skill.title}</h3>
                <p className="text-[var(--color-foreground-muted)] text-sm">{skill.description}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Curriculum */}
      <section className="py-20 bg-[var(--color-background-alt)]">
        <Container>
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <SectionHeading
                title="What You'll Learn"
                subtitle="Building on your foundation"
                centered={false}
              />
              <div className="grid sm:grid-cols-2 gap-4">
                {curriculum.map((item) => (
                  <div key={item} className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-[var(--color-accent)] flex-shrink-0 mt-0.5" />
                    <span className="text-[var(--color-foreground-muted)] text-sm">{item}</span>
                  </div>
                ))}
              </div>
            </div>
            <div
              className="aspect-[4/3] bg-cover bg-center"
              style={{ backgroundImage: 'url(/images/Dance.jpg)' }}
            />
          </div>
        </Container>
      </section>

      {/* Lesson Details */}
      <section className="py-20 bg-[var(--color-background)]">
        <Container>
          <div className="max-w-2xl mx-auto">
            <SectionHeading
              title="Lesson Details"
              subtitle="Everything you need to know"
            />
            <div className="bg-[var(--color-secondary)] border border-[var(--color-border)] p-8">
              <div className="grid sm:grid-cols-2 gap-6 mb-6">
                <div>
                  <p className="text-sm text-[var(--color-foreground-muted)] mb-1">Duration</p>
                  <p className="font-semibold text-[var(--color-foreground)]">60 minutes</p>
                </div>
                <div>
                  <p className="text-sm text-[var(--color-foreground-muted)] mb-1">Group Size</p>
                  <p className="font-semibold text-[var(--color-foreground)]">1-3 riders</p>
                </div>
                <div>
                  <p className="text-sm text-[var(--color-foreground-muted)] mb-1">Prerequisites</p>
                  <p className="font-semibold text-[var(--color-foreground)]">Confident at walk, trot & canter</p>
                </div>
                <div>
                  <p className="text-sm text-[var(--color-foreground-muted)] mb-1">Price</p>
                  <p className="font-semibold text-[var(--color-accent)]">$105 per lesson</p>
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
        title="Ready to Progress?"
        description="Book an intermediate lesson and take your riding to the next level."
      />
    </>
  );
}
