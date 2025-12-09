import { Metadata } from 'next';
import { Hero } from '@/components/sections/Hero';
import { BookingCTA } from '@/components/sections/BookingCTA';
import { CrossLinks } from '@/components/sections/CrossLinks';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Button } from '@/components/ui/Button';
import { CheckCircle, Clock, Users, Target, Sparkles } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Adult Beginner Lessons',
  description: "It's never too late to learn to ride. Our adult beginner program offers patient, supportive instruction for riders of all ages.",
};

const programs = [
  {
    title: 'Complete Beginner',
    description: 'Never sat on a horse? No problem! Start from the very beginning with our supportive introduction to riding.',
    duration: '60 minutes',
    price: '$95',
    features: [
      'Ground work and safety',
      'Mounting and dismounting',
      'Basic position and balance',
      'Walk and steering',
    ],
  },
  {
    title: 'Returning Rider',
    description: "Rode as a child and want to get back in the saddle? We'll help you rebuild your skills and confidence.",
    duration: '60 minutes',
    price: '$95',
    features: [
      'Skills assessment',
      'Refresher on basics',
      'Rebuild muscle memory',
      'Progress at your pace',
    ],
  },
  {
    title: 'Nervous Rider',
    description: 'Specialized program for adults who feel anxious around horses. Build confidence through gradual, positive experiences.',
    duration: '60 minutes',
    price: '$105',
    features: [
      'Extra time with horse',
      'Confidence building exercises',
      'Patient, calm instruction',
      'No pressure environment',
    ],
  },
];

const faqs = [
  {
    question: "Am I too old to learn to ride?",
    answer: "Absolutely not! We've taught riders in their 60s and 70s to ride for the first time. As long as you're reasonably fit and mobile, you can learn to ride.",
  },
  {
    question: "I'm nervous around horses. Is that okay?",
    answer: "Completely normal! Many adult beginners feel nervous at first. Our instructors are experienced in helping nervous riders build confidence gradually.",
  },
  {
    question: "What should I wear?",
    answer: "Long pants (jeans are fine), closed-toe shoes with a small heel, and comfortable clothing you can move in. We provide helmets.",
  },
  {
    question: "How long until I can canter?",
    answer: "Everyone progresses differently, but most adult beginners are cantering within 10-15 lessons. We focus on building a solid foundation first.",
  },
  {
    question: "Do I need my own horse?",
    answer: "No! We provide well-trained lesson horses suitable for beginners. If you do have your own horse, we can discuss incorporating them into lessons.",
  },
];

export default function AdultLessonsPage() {
  return (
    <>
      <Hero
        title="Adult Beginner Lessons"
        subtitle="It's Never Too Late"
        description="Discover the joy of riding in a supportive, judgment-free environment designed specifically for adult learners."
        image="/images/Hero.jpg"
        primaryCta={{ text: 'Book Your First Lesson', href: '/contact' }}
        size="md"
      />

      {/* Why Adults Love Learning Here */}
      <section className="py-20 bg-[var(--color-background)]">
        <Container>
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-[var(--color-accent)] font-semibold tracking-wider uppercase mb-4 text-sm">
                Designed for Adults
              </p>
              <h2 className="text-3xl md:text-4xl font-bold text-[var(--color-foreground)] mb-6">
                A Different Approach to Learning
              </h2>
              <p className="text-[var(--color-foreground-muted)] mb-6 leading-relaxed">
                Adult learners have different needs than children. You might have more fear, less flexibility, 
                and higher expectations of yourself. Our program is specifically designed to address these 
                challenges with patience, understanding, and proven techniques.
              </p>
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-[var(--color-accent)]/10 rounded-sm flex items-center justify-center flex-shrink-0">
                    <Target className="w-5 h-5 text-[var(--color-accent)]" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-[var(--color-foreground)]">Goal-Oriented</h4>
                    <p className="text-sm text-[var(--color-foreground-muted)]">Clear progression and milestones</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-[var(--color-accent)]/10 rounded-sm flex items-center justify-center flex-shrink-0">
                    <Clock className="w-5 h-5 text-[var(--color-accent)]" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-[var(--color-foreground)]">Flexible Scheduling</h4>
                    <p className="text-sm text-[var(--color-foreground-muted)]">Weekday and weekend options</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-[var(--color-accent)]/10 rounded-sm flex items-center justify-center flex-shrink-0">
                    <Users className="w-5 h-5 text-[var(--color-accent)]" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-[var(--color-foreground)]">Adults Only Groups</h4>
                    <p className="text-sm text-[var(--color-foreground-muted)]">Learn with peers your age</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-[var(--color-accent)]/10 rounded-sm flex items-center justify-center flex-shrink-0">
                    <Sparkles className="w-5 h-5 text-[var(--color-accent)]" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-[var(--color-foreground)]">No Judgment</h4>
                    <p className="text-sm text-[var(--color-foreground-muted)]">Supportive, encouraging environment</p>
                  </div>
                </div>
              </div>
            </div>
            <div
              className="aspect-[4/3] bg-cover bg-center"
              style={{
                backgroundImage: 'url(/images/Hero.jpg)',
              }}
            />
          </div>
        </Container>
      </section>

      {/* Programs */}
      <section className="py-20 bg-[var(--color-background-alt)]">
        <Container>
          <SectionHeading
            title="Choose Your Starting Point"
            subtitle="Programs tailored to your experience and comfort level"
          />
          <div className="grid lg:grid-cols-3 gap-8">
            {programs.map((program, index) => (
              <div
                key={index}
                className="bg-[var(--color-secondary)] border border-[var(--color-border)] p-8 hover:border-[var(--color-accent)] transition-colors"
              >
                <h3 className="text-2xl font-bold text-[var(--color-foreground)] mb-3">{program.title}</h3>
                <p className="text-[var(--color-foreground-muted)] mb-6">{program.description}</p>
                
                <div className="flex items-center gap-4 mb-6 text-sm">
                  <div className="flex items-center gap-2 text-[var(--color-foreground-muted)]">
                    <Clock className="w-4 h-4" />
                    {program.duration}
                  </div>
                  <div className="text-[var(--color-accent)] font-bold text-lg">{program.price}</div>
                </div>

                <ul className="space-y-2 mb-6">
                  {program.features.map((feature) => (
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

      {/* FAQs */}
      <section className="py-20 bg-[var(--color-background)]">
        <Container>
          <SectionHeading
            title="Frequently Asked Questions"
            subtitle="Common questions from adult beginners"
          />
          <div className="max-w-3xl mx-auto space-y-6">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="bg-[var(--color-secondary)] border border-[var(--color-border)] p-6"
              >
                <h3 className="text-lg font-bold text-[var(--color-foreground)] mb-2">{faq.question}</h3>
                <p className="text-[var(--color-foreground-muted)]">{faq.answer}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <CrossLinks showBreeding={true} showConstruction={false} />
      <BookingCTA
        title="Your Riding Journey Starts Here"
        description="Take the first step. Book your introductory lesson today."
      />
    </>
  );
}
