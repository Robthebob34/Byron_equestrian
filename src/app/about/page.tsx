import { Metadata } from 'next';
import { Hero } from '@/components/sections/Hero';
import { BookingCTA } from '@/components/sections/BookingCTA';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { CheckCircle, Award, Users, Heart, Shield } from 'lucide-react';

export const metadata: Metadata = {
  title: 'About Us',
  description: 'Learn about Byron Equestrian - our history, values, facilities, and commitment to excellence in equestrian training.',
};

const values = [
  {
    icon: Heart,
    title: 'Horse Welfare',
    description: 'The wellbeing of our horses always comes first. We believe happy, healthy horses make the best partners.',
  },
  {
    icon: Award,
    title: 'Excellence',
    description: 'We strive for excellence in everything we do, from instruction quality to facility maintenance.',
  },
  {
    icon: Users,
    title: 'Community',
    description: 'We foster a supportive, inclusive community where riders of all levels feel welcome.',
  },
  {
    icon: Shield,
    title: 'Safety',
    description: 'Safety is paramount. We maintain the highest standards in equipment, training, and supervision.',
  },
];

const milestones = [
  { year: '2003', event: 'Byron Equestrian founded by the Richardson family' },
  { year: '2008', event: 'Expansion of facilities with new indoor arena' },
  { year: '2012', event: 'First national championship title' },
  { year: '2015', event: 'Launch of adult beginner program' },
  { year: '2018', event: 'Opening of second outdoor arena' },
  { year: '2020', event: 'Introduction of online booking system' },
  { year: '2023', event: 'Celebrated 20 years of excellence' },
];

const facilities = [
  'Olympic-size indoor arena (60m x 20m)',
  'Two outdoor arenas with premium footing',
  'Round yard for training',
  '20 spacious stables',
  'Paddock turnout areas',
  'Covered wash bays',
  'Tack room and storage',
  'Rider lounge and viewing area',
  'Ample parking including float parking',
  'Accessible facilities',
];

export default function AboutPage() {
  return (
    <>
      <Hero
        title="About Byron Equestrian"
        subtitle="Our Story"
        description="Two decades of passion, dedication, and excellence in equestrian training."
        image="/images/Hero.jpg"
        size="md"
      />

      {/* Our Story */}
      <section className="py-20 bg-[var(--color-background)]">
        <Container>
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-[var(--color-accent)] font-semibold tracking-wider uppercase mb-4 text-sm">
                Est. 2003
              </p>
              <h2 className="text-3xl md:text-4xl font-bold text-[var(--color-foreground)] mb-6">
                A Family Passion Becomes a Legacy
              </h2>
              <p className="text-[var(--color-foreground-muted)] mb-6 leading-relaxed">
                Byron Equestrian began as a dream shared by the Richardson family – to create a place 
                where riders of all ages and abilities could discover the joy of horses in a supportive, 
                professional environment.
              </p>
              <p className="text-[var(--color-foreground-muted)] mb-6 leading-relaxed">
                What started as a small operation with just a handful of horses has grown into one of 
                the region&apos;s premier equestrian facilities. Through two decades, we&apos;ve remained true to 
                our founding principles: exceptional horse care, quality instruction, and a welcoming 
                community for all.
              </p>
              <p className="text-[var(--color-foreground-muted)] leading-relaxed">
                Today, under the leadership of Emma Richardson, we continue to evolve while honoring 
                the traditions that made us who we are. Our team of dedicated instructors shares a 
                common passion for horses and a commitment to helping every rider achieve their potential.
              </p>
            </div>
            <div className="relative">
              <div
                className="aspect-[4/3] bg-cover bg-center"
                style={{
                  backgroundImage: 'url(/images/Hero.jpg)',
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

      {/* Our Values */}
      <section className="py-20 bg-[var(--color-background-alt)]">
        <Container>
          <SectionHeading
            title="Our Values"
            subtitle="The principles that guide everything we do"
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-[var(--color-accent)]/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <value.icon className="w-8 h-8 text-[var(--color-accent)]" />
                </div>
                <h3 className="text-xl font-bold text-[var(--color-foreground)] mb-2">{value.title}</h3>
                <p className="text-sm text-[var(--color-foreground-muted)]">{value.description}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Timeline */}
      <section className="py-20 bg-[var(--color-background)]">
        <Container>
          <SectionHeading
            title="Our Journey"
            subtitle="Key milestones in our history"
          />
          <div className="max-w-3xl mx-auto">
            <div className="relative">
              {/* Timeline line */}
              <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-px bg-[var(--color-border)] transform md:-translate-x-1/2" />
              
              {milestones.map((milestone, index) => (
                <div
                  key={index}
                  className={`relative flex items-center mb-8 ${
                    index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                  }`}
                >
                  <div className={`flex-1 ${index % 2 === 0 ? 'md:pr-12 md:text-right' : 'md:pl-12'} pl-8 md:pl-0`}>
                    <div className="bg-[var(--color-secondary)] border border-[var(--color-border)] p-4">
                      <span className="text-[var(--color-accent)] font-bold">{milestone.year}</span>
                      <p className="text-[var(--color-foreground-muted)] text-sm mt-1">{milestone.event}</p>
                    </div>
                  </div>
                  <div className="absolute left-0 md:left-1/2 w-4 h-4 bg-[var(--color-accent)] rounded-full transform md:-translate-x-1/2 -translate-x-1/2" />
                  <div className="flex-1 hidden md:block" />
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* Facilities */}
      <section className="py-20 bg-[var(--color-background-alt)]">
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
                World-Class Facilities
              </h2>
              <p className="text-[var(--color-foreground-muted)] mb-6 leading-relaxed">
                Our purpose-built facilities provide the perfect environment for training, 
                whether you&apos;re a beginner or a competitive rider. We continuously invest 
                in our infrastructure to ensure the best experience for horses and riders alike.
              </p>
              <div className="grid sm:grid-cols-2 gap-3">
                {facilities.map((facility) => (
                  <div key={facility} className="flex items-center gap-2 text-sm text-[var(--color-foreground-muted)]">
                    <CheckCircle className="w-4 h-4 text-[var(--color-accent)] flex-shrink-0" />
                    {facility}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Stats */}
      <section className="py-20 bg-[var(--color-primary)] text-[var(--color-secondary)]">
        <Container>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <p className="text-4xl md:text-5xl font-bold text-[var(--color-accent)]">20+</p>
              <p className="text-sm mt-2 opacity-80">Years Experience</p>
            </div>
            <div>
              <p className="text-4xl md:text-5xl font-bold text-[var(--color-accent)]">5000+</p>
              <p className="text-sm mt-2 opacity-80">Students Taught</p>
            </div>
            <div>
              <p className="text-4xl md:text-5xl font-bold text-[var(--color-accent)]">50+</p>
              <p className="text-sm mt-2 opacity-80">Competition Titles</p>
            </div>
            <div>
              <p className="text-4xl md:text-5xl font-bold text-[var(--color-accent)]">15</p>
              <p className="text-sm mt-2 opacity-80">Lesson Horses</p>
            </div>
          </div>
        </Container>
      </section>

      <BookingCTA
        title="Come Visit Us"
        description="We'd love to show you around our facilities and discuss how we can help you achieve your riding goals."
      />
    </>
  );
}
