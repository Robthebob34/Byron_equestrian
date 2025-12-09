import { Metadata } from 'next';
import { Hero } from '@/components/sections/Hero';
import { BookingCTA } from '@/components/sections/BookingCTA';
import { CrossLinks } from '@/components/sections/CrossLinks';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Button } from '@/components/ui/Button';
import { CheckCircle, Award, Target, TrendingUp, Star } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Dressage Training',
  description: 'Specialized dressage training from introductory to Grand Prix level. Classical methods, expert instruction, and a focus on harmony between horse and rider.',
};

const dressageLevels = [
  {
    level: 'Introductory & Preliminary',
    description: 'Build a solid foundation with correct basics. Focus on rhythm, relaxation, and connection.',
    movements: ['20m circles', 'Transitions', 'Free walk', 'Basic figures'],
    price: 'From $105/lesson',
  },
  {
    level: 'Novice & Elementary',
    description: 'Develop suppleness and begin lateral work. Introduce lengthening and more complex figures.',
    movements: ['Leg yield', 'Lengthening', '15m circles', 'Simple changes'],
    price: 'From $120/lesson',
  },
  {
    level: 'Medium & Advanced Medium',
    description: 'Refine collection and develop more advanced movements. Prepare for competitive success.',
    movements: ['Shoulder-in', 'Travers', 'Half-pass', 'Counter canter'],
    price: 'From $140/lesson',
  },
  {
    level: 'Advanced & Grand Prix',
    description: 'Master the highest levels of dressage. Piaffe, passage, and one-time changes.',
    movements: ['Piaffe', 'Passage', 'Pirouettes', 'Tempi changes'],
    price: 'From $180/lesson',
  },
];

const dressagePrograms = [
  {
    title: 'Individual Lessons',
    description: 'One-on-one instruction tailored to your current level and goals.',
    icon: Target,
  },
  {
    title: 'Competition Preparation',
    description: 'Test riding, scoring analysis, and show day preparation.',
    icon: Award,
  },
  {
    title: 'Training Packages',
    description: 'Discounted lesson packages for committed riders.',
    icon: TrendingUp,
  },
  {
    title: 'Clinics & Masterclasses',
    description: 'Regular clinics with visiting international trainers.',
    icon: Star,
  },
];

export default function DressagePage() {
  return (
    <>
      <Hero
        title="Dressage Training"
        subtitle="The Art of Classical Riding"
        description="Develop harmony, precision, and elegance with our specialized dressage program. From introductory to Grand Prix."
        image="/images/Hero.jpg"
        primaryCta={{ text: 'Start Your Dressage Journey', href: '/contact' }}
        size="md"
      />

      {/* Philosophy */}
      <section className="py-20 bg-[var(--color-background)]">
        <Container>
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-[var(--color-accent)] font-semibold tracking-wider uppercase mb-4 text-sm">
                Our Approach
              </p>
              <h2 className="text-3xl md:text-4xl font-bold text-[var(--color-foreground)] mb-6">
                Classical Dressage Training
              </h2>
              <p className="text-[var(--color-foreground-muted)] mb-6 leading-relaxed">
                Our dressage program is rooted in classical principles that have been refined over centuries. 
                We believe that true dressage is about developing the horse&apos;s natural movement and creating 
                a willing, supple partner. Under the guidance of our head instructor Emma Richardson, 
                riders learn to communicate with subtlety and precision.
              </p>
              <ul className="space-y-3 mb-8">
                {[
                  'Systematic training scale progression',
                  'Focus on correct biomechanics',
                  'Horse welfare always comes first',
                  'Competition preparation when ready',
                  'Regular video analysis and feedback',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-[var(--color-accent)] flex-shrink-0 mt-0.5" />
                    <span className="text-[var(--color-foreground-muted)]">{item}</span>
                  </li>
                ))}
              </ul>
              <Button href="/teachers#emma" variant="outline">
                Meet Our Dressage Specialist
              </Button>
            </div>
            <div className="relative">
              <div
                className="aspect-[4/3] bg-cover bg-center"
                style={{
                  backgroundImage: 'url(/images/Hero.jpg)',
                }}
              />
              <div className="absolute -bottom-6 -right-6 bg-[var(--color-primary)] text-[var(--color-secondary)] p-6 hidden md:block">
                <p className="text-sm font-medium text-[var(--color-accent)]">Head Instructor</p>
                <p className="text-xl font-bold">Emma Richardson</p>
                <p className="text-sm opacity-80">EA Level 3 • FEI Judge</p>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Levels */}
      <section className="py-20 bg-[var(--color-background-alt)]">
        <Container>
          <SectionHeading
            title="Training by Level"
            subtitle="Structured progression through the dressage levels"
          />
          <div className="grid md:grid-cols-2 gap-8">
            {dressageLevels.map((level, index) => (
              <div
                key={index}
                className="bg-[var(--color-secondary)] border border-[var(--color-border)] p-8 hover:border-[var(--color-accent)] transition-colors"
              >
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-xl font-bold text-[var(--color-foreground)]">{level.level}</h3>
                  <span className="text-[var(--color-accent)] font-bold text-sm">{level.price}</span>
                </div>
                <p className="text-[var(--color-foreground-muted)] mb-4">{level.description}</p>
                <div>
                  <p className="text-sm font-semibold text-[var(--color-foreground)] mb-2">Key Movements:</p>
                  <div className="flex flex-wrap gap-2">
                    {level.movements.map((movement) => (
                      <span
                        key={movement}
                        className="px-2 py-1 bg-[var(--color-background-alt)] text-[var(--color-foreground-muted)] text-xs rounded-sm"
                      >
                        {movement}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Programs */}
      <section className="py-20 bg-[var(--color-background)]">
        <Container>
          <SectionHeading
            title="Dressage Programs"
            subtitle="Options to suit every rider's needs"
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {dressagePrograms.map((program, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-[var(--color-accent)]/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <program.icon className="w-8 h-8 text-[var(--color-accent)]" />
                </div>
                <h3 className="text-lg font-bold text-[var(--color-foreground)] mb-2">{program.title}</h3>
                <p className="text-sm text-[var(--color-foreground-muted)]">{program.description}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Training Scale */}
      <section className="py-20 bg-[var(--color-primary)] text-[var(--color-secondary)]">
        <Container>
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-6">The Training Scale</h2>
            <p className="text-[var(--color-secondary)]/80 mb-12">
              Our training follows the classical German training scale, building each quality upon the last.
            </p>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
              {['Rhythm', 'Suppleness', 'Contact', 'Impulsion', 'Straightness', 'Collection'].map((quality, index) => (
                <div key={quality} className="bg-[var(--color-secondary)]/10 p-4 rounded-sm">
                  <span className="text-[var(--color-accent)] font-bold text-2xl">{index + 1}</span>
                  <p className="font-semibold mt-2">{quality}</p>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      <CrossLinks showBreeding={true} showConstruction={true} />
      <BookingCTA
        title="Begin Your Dressage Journey"
        description="Whether you're new to dressage or aiming for Grand Prix, we can help you achieve your goals."
      />
    </>
  );
}
