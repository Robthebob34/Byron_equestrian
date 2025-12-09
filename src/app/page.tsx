import { Hero } from '@/components/sections/Hero';
import { Features } from '@/components/sections/Features';
import { Testimonials } from '@/components/sections/Testimonials';
import { BookingCTA } from '@/components/sections/BookingCTA';
import { CrossLinks } from '@/components/sections/CrossLinks';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { LessonCard } from '@/components/cards/LessonCard';
import { TeacherCard } from '@/components/cards/TeacherCard';
import { Button } from '@/components/ui/Button';
import { ArrowRight, CheckCircle } from 'lucide-react';

const featuredLessons = [
  {
    title: "Children's Riding Lessons",
    description: 'Fun, safe, and educational riding lessons designed specifically for young riders aged 5-16.',
    image: '/images/voltige.jpg',
    href: '/lessons/children',
    duration: '45-60 min',
    groupSize: '1-4 riders',
    level: 'All levels',
    price: '$85',
    featured: true,
  },
  {
    title: 'Adult Beginner Lessons',
    description: "It's never too late to learn! Our patient instructors specialize in helping adult beginners discover the joy of riding.",
    image: '/images/riding.jpg',
    href: '/lessons/adults',
    duration: '60 min',
    groupSize: '1-3 riders',
    level: 'Beginner',
    price: '$95',
  },
  {
    title: 'Dressage Training',
    description: 'Elevate your riding with our specialized dressage program, from introductory to advanced levels.',
    image: '/images/Dance.jpg',
    href: '/dressage',
    duration: '60 min',
    groupSize: 'Private',
    level: 'Intermediate+',
    price: '$120',
  },
];

const featuredTeachers = [
  {
    name: 'Emma Richardson',
    title: 'Head Instructor & Dressage Specialist',
    image: '/images/riding.jpg',
    specialties: ['Dressage', 'Competition Prep', 'Advanced Training'],
    experience: '20+ years experience',
    bio: 'Emma is a certified EA Level 3 instructor with multiple national dressage titles. Her passion for classical training methods has helped countless riders achieve their competition goals.',
    href: '/teachers#emma',
    featured: true,
  },
  {
    name: 'James Cooper',
    title: 'Youth Program Director',
    image: '/images/riding.jpg',
    specialties: ['Children\'s Lessons', 'Pony Club', 'Beginner Training'],
    experience: '15 years experience',
    bio: 'James has a natural gift for working with young riders. His patient, encouraging approach helps children build confidence and develop a lifelong love of horses.',
    href: '/teachers#james',
  },
];

export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <Hero
        title="Excellence in Equestrian Training"
        subtitle="Byron Equestrian"
        description="Premier riding lessons and horse training in the heart of Byron Bay. Expert instruction for all ages and skill levels."
        image="/images/Hero.jpg"
        primaryCta={{ text: 'Book a Lesson', href: '/contact' }}
        secondaryCta={{ text: 'View Programs', href: '/lessons' }}
        size="full"
      />

      {/* Features Section */}
      <Features />

      {/* Featured Lessons */}
      <section className="py-20 bg-[var(--color-background)]">
        <Container>
          <SectionHeading
            title="Our Programs"
            subtitle="Discover the perfect program for your riding journey"
          />
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {featuredLessons.map((lesson) => (
              <LessonCard key={lesson.title} {...lesson} />
            ))}
          </div>
          <div className="text-center">
            <Button href="/lessons" variant="outline" size="lg">
              View All Programs
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
          </div>
        </Container>
      </section>

      {/* About Preview */}
      <section className="py-20 bg-[var(--color-background-alt)]">
        <Container>
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-[var(--color-accent)] font-semibold tracking-wider uppercase mb-4 text-sm">
                About Byron Equestrian
              </p>
              <h2 className="text-3xl md:text-4xl font-bold text-[var(--color-foreground)] mb-6">
                A Legacy of Excellence in Equestrian Training
              </h2>
              <p className="text-[var(--color-foreground-muted)] mb-6 leading-relaxed">
                For over two decades, Byron Equestrian has been the premier destination for riders seeking 
                exceptional instruction in the Byron Bay region. Our state-of-the-art facilities and 
                world-class instructors create an environment where both horses and riders can thrive.
              </p>
              <ul className="space-y-3 mb-8">
                {[
                  'Certified EA instructors with competition experience',
                  'Well-schooled horses suitable for all levels',
                  'Indoor and outdoor arenas for year-round training',
                  'Small class sizes for personalized attention',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-[var(--color-accent)] flex-shrink-0 mt-0.5" />
                    <span className="text-[var(--color-foreground-muted)]">{item}</span>
                  </li>
                ))}
              </ul>
              <Button href="/about" variant="primary">
                Learn More About Us
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </div>
            <div className="relative">
              <div
                className="aspect-[4/3] bg-cover bg-center"
                style={{
                  backgroundImage: 'url(/images/riding2.jpg)',
                }}
              />
              <div className="absolute -bottom-6 -left-6 bg-[var(--color-accent)] text-[var(--color-primary)] p-6 hidden md:block">
                <p className="text-4xl font-bold">20+</p>
                <p className="text-sm font-medium">Years of Excellence</p>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Featured Teachers */}
      <section className="py-20 bg-[var(--color-background)]">
        <Container>
          <SectionHeading
            title="Meet Our Instructors"
            subtitle="Learn from passionate professionals dedicated to your success"
          />
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto mb-12">
            {featuredTeachers.map((teacher) => (
              <TeacherCard key={teacher.name} {...teacher} />
            ))}
          </div>
          <div className="text-center">
            <Button href="/teachers" variant="outline" size="lg">
              Meet the Full Team
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
          </div>
        </Container>
      </section>

      {/* Testimonials */}
      <Testimonials />

      {/* Cross Links */}
      <CrossLinks />

      {/* Booking CTA */}
      <BookingCTA variant="dark" />
    </>
  );
}
