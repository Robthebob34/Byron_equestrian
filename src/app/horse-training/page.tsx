import { Metadata } from 'next';
import { Hero } from '@/components/sections/Hero';
import { BookingCTA } from '@/components/sections/BookingCTA';
import { CrossLinks } from '@/components/sections/CrossLinks';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Button } from '@/components/ui/Button';
import { CheckCircle, Clock, Calendar, Shield, Heart, Sparkles } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Horse Training Services',
  description: 'Professional horse training services including breaking, re-education, problem solving, and competition preparation. Expert care for your horse.',
};

const trainingServices = [
  {
    title: 'Breaking & Starting',
    description: 'Gentle, systematic introduction to saddle and rider for young horses. We take the time to build confidence and trust.',
    duration: '6-8 weeks',
    price: 'From $350/week',
    includes: [
      'Ground work foundation',
      'Lunging and long-reining',
      'First backing',
      'Walk, trot, canter under saddle',
      'Basic steering and stopping',
      'Trail exposure',
    ],
  },
  {
    title: 'Re-Education',
    description: 'For horses with gaps in training or those needing a fresh start. We identify issues and systematically address them.',
    duration: '4-12 weeks',
    price: 'From $300/week',
    includes: [
      'Full assessment',
      'Customized training plan',
      'Address specific issues',
      'Rebuild confidence',
      'Owner education sessions',
      'Progress reports',
    ],
  },
  {
    title: 'Problem Horse Rehabilitation',
    description: 'Specialized program for horses with behavioral issues, fear, or trauma. Patient, understanding approach.',
    duration: 'Varies',
    price: 'From $400/week',
    includes: [
      'Behavioral assessment',
      'Veterinary consultation if needed',
      'Trust-building exercises',
      'Desensitization',
      'Positive reinforcement',
      'Owner coaching',
    ],
  },
  {
    title: 'Competition Preparation',
    description: 'Get your horse competition-ready with focused training in your chosen discipline.',
    duration: '4+ weeks',
    price: 'From $350/week',
    includes: [
      'Discipline-specific training',
      'Fitness conditioning',
      'Show environment exposure',
      'Test/course practice',
      'Transport training',
      'Competition day support',
    ],
  },
];

const process = [
  {
    step: 1,
    title: 'Initial Assessment',
    description: 'We evaluate your horse\'s current training, temperament, and any issues to create a customized plan.',
    icon: Shield,
  },
  {
    step: 2,
    title: 'Training Plan',
    description: 'A detailed training program is developed based on your goals and your horse\'s needs.',
    icon: Calendar,
  },
  {
    step: 3,
    title: 'Regular Training',
    description: 'Your horse receives consistent, professional training 5-6 days per week.',
    icon: Clock,
  },
  {
    step: 4,
    title: 'Progress Updates',
    description: 'Weekly reports, videos, and owner sessions keep you informed and involved.',
    icon: Heart,
  },
  {
    step: 5,
    title: 'Handover',
    description: 'Comprehensive handover sessions ensure you can maintain your horse\'s training.',
    icon: Sparkles,
  },
];

export default function HorseTrainingPage() {
  return (
    <>
      <Hero
        title="Horse Training Services"
        subtitle="Professional Care for Your Horse"
        description="Expert training services from breaking to competition preparation. We treat every horse as an individual."
        image="/images/Hero.jpg"
        primaryCta={{ text: 'Enquire About Training', href: '/contact' }}
        size="md"
      />

      {/* Our Approach */}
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
              <p className="text-[var(--color-accent)] font-semibold tracking-wider uppercase mb-4 text-sm">
                Our Philosophy
              </p>
              <h2 className="text-3xl md:text-4xl font-bold text-[var(--color-foreground)] mb-6">
                Training Built on Trust
              </h2>
              <p className="text-[var(--color-foreground-muted)] mb-6 leading-relaxed">
                At Byron Equestrian, we believe that effective horse training is built on a foundation of 
                trust and understanding. Our methods are gentle but systematic, always prioritizing the 
                horse&apos;s mental and physical wellbeing. We take the time needed to produce confident, 
                willing horses that are a pleasure to ride.
              </p>
              <ul className="space-y-3">
                {[
                  'No shortcuts or quick fixes',
                  'Positive reinforcement methods',
                  'Individual attention for every horse',
                  'Regular veterinary and farrier care',
                  'Quality nutrition and turnout',
                  'Owner involvement encouraged',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-[var(--color-accent)] flex-shrink-0 mt-0.5" />
                    <span className="text-[var(--color-foreground-muted)]">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </section>

      {/* Services */}
      <section className="py-20 bg-[var(--color-background-alt)]">
        <Container>
          <SectionHeading
            title="Training Services"
            subtitle="Comprehensive programs for every need"
          />
          <div className="grid md:grid-cols-2 gap-8">
            {trainingServices.map((service, index) => (
              <div
                key={index}
                className="bg-[var(--color-secondary)] border border-[var(--color-border)] p-8"
              >
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-2xl font-bold text-[var(--color-foreground)]">{service.title}</h3>
                </div>
                <p className="text-[var(--color-foreground-muted)] mb-4">{service.description}</p>
                
                <div className="flex gap-6 mb-6 text-sm">
                  <div>
                    <span className="text-[var(--color-foreground-muted)]">Duration:</span>
                    <span className="ml-2 font-semibold text-[var(--color-foreground)]">{service.duration}</span>
                  </div>
                  <div>
                    <span className="text-[var(--color-foreground-muted)]">Price:</span>
                    <span className="ml-2 font-semibold text-[var(--color-accent)]">{service.price}</span>
                  </div>
                </div>

                <div>
                  <p className="text-sm font-semibold text-[var(--color-foreground)] mb-3">Includes:</p>
                  <ul className="grid grid-cols-2 gap-2">
                    {service.includes.map((item) => (
                      <li key={item} className="flex items-center gap-2 text-sm text-[var(--color-foreground-muted)]">
                        <CheckCircle className="w-3 h-3 text-[var(--color-accent)]" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Process */}
      <section className="py-20 bg-[var(--color-background)]">
        <Container>
          <SectionHeading
            title="Our Training Process"
            subtitle="A systematic approach to developing your horse"
          />
          <div className="max-w-4xl mx-auto">
            <div className="space-y-8">
              {process.map((step, index) => (
                <div key={index} className="flex gap-6">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 bg-[var(--color-accent)] text-[var(--color-primary)] rounded-full flex items-center justify-center font-bold text-lg">
                      {step.step}
                    </div>
                  </div>
                  <div className="flex-1 pb-8 border-b border-[var(--color-border)] last:border-0">
                    <h3 className="text-xl font-bold text-[var(--color-foreground)] mb-2">{step.title}</h3>
                    <p className="text-[var(--color-foreground-muted)]">{step.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* Facilities */}
      <section className="py-20 bg-[var(--color-primary)] text-[var(--color-secondary)]">
        <Container>
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-6">First-Class Facilities</h2>
            <p className="text-[var(--color-secondary)]/80 mb-8">
              Your horse will be cared for in our modern, purpose-built facilities.
            </p>
            <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6 text-left">
              {[
                'Large individual stables',
                'Indoor arena',
                'Outdoor arena',
                'Round yard',
                'Paddock turnout',
                'Wash bay',
                'Tack room',
                'Feed room',
                'Veterinary access',
              ].map((facility) => (
                <div key={facility} className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-[var(--color-accent)]" />
                  <span>{facility}</span>
                </div>
              ))}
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
