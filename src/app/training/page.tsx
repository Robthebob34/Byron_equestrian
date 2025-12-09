import { Metadata } from 'next';
import { Hero } from '@/components/sections/Hero';
import { BookingCTA } from '@/components/sections/BookingCTA';
import { CrossLinks } from '@/components/sections/CrossLinks';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Button } from '@/components/ui/Button';
import { CheckCircle, ArrowRight, Clock, Shield, Heart, Sparkles } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Horse Training',
  description: 'Professional horse training services at Byron Equestrian. Breaking, re-education, problem solving, and competition preparation for your horse.',
};

const trainingPrograms = [
  {
    title: 'Breaking & Starting',
    description: 'Gentle, systematic introduction to saddle and rider for young horses. We take the time to build confidence and trust.',
    duration: '6-8 weeks',
    features: [
      'Ground work foundation',
      'Lunging and long-reining',
      'First backing',
      'Walk, trot, canter under saddle',
    ],
    price: 'From $350/week',
  },
  {
    title: 'Re-Education',
    description: 'For horses with gaps in training or those needing a fresh start. We identify issues and systematically address them.',
    duration: '4-12 weeks',
    features: [
      'Full assessment',
      'Customized training plan',
      'Address specific issues',
      'Owner education sessions',
    ],
    price: 'From $300/week',
  },
  {
    title: 'Competition Preparation',
    description: 'Get your horse competition-ready with focused training in dressage, show jumping, or eventing.',
    duration: '4+ weeks',
    features: [
      'Discipline-specific training',
      'Fitness conditioning',
      'Show environment exposure',
      'Transport training',
    ],
    price: 'From $350/week',
  },
  {
    title: 'Problem Horse Rehabilitation',
    description: 'Specialized program for horses with behavioral issues, fear, or trauma. Patient, understanding approach.',
    duration: 'Varies',
    features: [
      'Behavioral assessment',
      'Trust-building exercises',
      'Desensitization',
      'Positive reinforcement',
    ],
    price: 'From $400/week',
  },
];

const trainingProcess = [
  {
    step: 1,
    title: 'Assessment',
    description: 'We evaluate your horse\'s current training, temperament, and any issues.',
    icon: Shield,
  },
  {
    step: 2,
    title: 'Training Plan',
    description: 'A customized program is developed based on your goals and your horse\'s needs.',
    icon: Clock,
  },
  {
    step: 3,
    title: 'Training',
    description: 'Your horse receives consistent, professional training 5-6 days per week.',
    icon: Heart,
  },
  {
    step: 4,
    title: 'Handover',
    description: 'Comprehensive sessions ensure you can maintain your horse\'s training.',
    icon: Sparkles,
  },
];

export default function TrainingPage() {
  return (
    <>
      <Hero
        title="Horse Training"
        subtitle="Professional Training for Your Horse"
        description="Expert horse training services from breaking to competition preparation. We treat every horse as an individual."
        image="/images/Dance.jpg"
        primaryCta={{ text: 'Enquire About Training', href: '/contact' }}
        size="md"
      />

      {/* Training Process */}
      <section className="py-20 bg-[var(--color-background)]">
        <Container>
          <SectionHeading
            title="Our Training Process"
            subtitle="A systematic approach to developing your horse"
          />
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {trainingProcess.map((step, index) => (
              <div key={index} className="relative">
                <div className="bg-[var(--color-secondary)] border border-[var(--color-border)] p-6 h-full">
                  <div className="w-12 h-12 bg-[var(--color-accent)] text-[var(--color-primary)] rounded-full flex items-center justify-center mb-4 font-bold">
                    {step.step}
                  </div>
                  <h3 className="text-xl font-bold text-[var(--color-foreground)] mb-2">{step.title}</h3>
                  <p className="text-[var(--color-foreground-muted)] text-sm">{step.description}</p>
                </div>
                {index < trainingProcess.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 -right-4 transform -translate-y-1/2 z-10">
                    <ArrowRight className="w-8 h-8 text-[var(--color-accent)]" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Training Programs */}
      <section className="py-20 bg-[var(--color-background-alt)]">
        <Container>
          <SectionHeading
            title="Training Services"
            subtitle="Professional training programs for every horse"
          />
          <div className="grid md:grid-cols-2 gap-8">
            {trainingPrograms.map((program, index) => (
              <div
                key={index}
                className="bg-[var(--color-secondary)] border border-[var(--color-border)] p-8 hover:border-[var(--color-accent)] transition-colors"
              >
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-2xl font-bold text-[var(--color-foreground)]">{program.title}</h3>
                  <span className="text-[var(--color-accent)] font-bold text-sm">{program.price}</span>
                </div>
                <p className="text-[var(--color-foreground-muted)] mb-4">{program.description}</p>
                <p className="text-sm text-[var(--color-foreground-muted)] mb-4">
                  <strong>Duration:</strong> {program.duration}
                </p>
                <ul className="space-y-2 mb-6">
                  {program.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-2 text-sm text-[var(--color-foreground-muted)]">
                      <CheckCircle className="w-4 h-4 text-[var(--color-accent)]" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <Button href="/contact" variant="outline">
                  Enquire Now
                </Button>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Training Philosophy */}
      <section className="py-20 bg-[var(--color-background)]">
        <Container>
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div
              className="aspect-[4/3] bg-cover bg-center"
              style={{
                backgroundImage: 'url(/images/riding2.jpg)',
              }}
            />
            <div>
              <h2 className="text-3xl font-bold text-[var(--color-foreground)] mb-6">
                Training Built on Trust
              </h2>
              <p className="text-[var(--color-foreground-muted)] mb-6 leading-relaxed">
                At Byron Equestrian, we believe effective horse training is built on a foundation of 
                trust and understanding. Our methods are gentle but systematic, always prioritizing 
                the horse&apos;s mental and physical wellbeing. We take the time needed to produce 
                confident, willing horses.
              </p>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-[var(--color-accent)] flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-semibold text-[var(--color-foreground)]">No Shortcuts</h4>
                    <p className="text-sm text-[var(--color-foreground-muted)]">We take the time needed for proper training - no quick fixes</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-[var(--color-accent)] flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-semibold text-[var(--color-foreground)]">Horse Welfare First</h4>
                    <p className="text-sm text-[var(--color-foreground-muted)]">Your horse&apos;s physical and mental wellbeing is our priority</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-[var(--color-accent)] flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-semibold text-[var(--color-foreground)]">Owner Involvement</h4>
                    <p className="text-sm text-[var(--color-foreground-muted)]">Regular updates and handover sessions to maintain progress</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <CrossLinks showBreeding={true} showConstruction={true} />
      <BookingCTA
        title="Ready to Start Your Horse's Training?"
        description="Contact us to discuss your horse's needs and arrange an assessment."
      />
    </>
  );
}
