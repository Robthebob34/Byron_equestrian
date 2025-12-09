import { Metadata } from 'next';
import { Hero } from '@/components/sections/Hero';
import { BookingCTA } from '@/components/sections/BookingCTA';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Button } from '@/components/ui/Button';
import { Trophy, Star, Target, Users, Calendar, Award } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Our Performance Team',
  description: 'Meet the Byron Equestrian Performance Team. Our competitive riders represent the pinnacle of our training programs.',
};

const teamMembers = [
  {
    name: 'Sophie Anderson',
    discipline: 'Dressage',
    level: 'Grand Prix',
    horse: 'Donatello BE',
    achievements: [
      'National Dressage Champion 2023',
      'State Team Representative',
      'Young Rider of the Year 2021',
    ],
    image: '/images/riding.jpg',
  },
  {
    name: 'Marcus Webb',
    discipline: 'Show Jumping',
    level: 'Grand Prix',
    horse: 'Quantum Leap',
    achievements: [
      'World Cup Qualifier',
      'State Champion 2022, 2023',
      'Junior Development Squad Alumni',
    ],
    image: '/images/riding.jpg',
  },
  {
    name: 'Isabella Chen',
    discipline: 'Eventing',
    level: 'CCI4*',
    horse: 'Midnight Storm',
    achievements: [
      'National Eventing Championships - 3rd',
      'Young Rider Eventing Champion',
      'Scholarship Recipient',
    ],
    image: '/images/riding.jpg',
  },
  {
    name: 'Thomas Burke',
    discipline: 'Dressage',
    level: 'Prix St Georges',
    horse: 'Florentino',
    achievements: [
      'State PSG Champion 2023',
      'Highest Score at Nationals',
      'Rising Star Award',
    ],
    image: '/images/riding.jpg',
  },
  {
    name: 'Emma Liu',
    discipline: 'Show Jumping',
    level: '1.40m',
    horse: 'Crystal Clear',
    achievements: [
      'Junior National Champion',
      'State Team Member',
      'Most Promising Junior 2022',
    ],
    image: '/images/riding.jpg',
  },
  {
    name: 'Jack Morrison',
    discipline: 'Eventing',
    level: 'CCI3*',
    horse: 'Bold Venture',
    achievements: [
      'Young Rider Eventing Squad',
      'State Championships - 2nd',
      'Cross Country Excellence Award',
    ],
    image: '/images/riding.jpg',
  },
];

const recentResults = [
  { event: 'National Dressage Championships', result: 'Gold - Grand Prix', rider: 'Sophie Anderson' },
  { event: 'State Show Jumping Championships', result: 'Gold - Open', rider: 'Marcus Webb' },
  { event: 'National Eventing Championships', result: 'Bronze - CCI4*', rider: 'Isabella Chen' },
  { event: 'Regional Dressage Series', result: 'Gold - PSG', rider: 'Thomas Burke' },
  { event: 'Junior National Championships', result: 'Gold - 1.30m', rider: 'Emma Liu' },
  { event: 'Young Rider Eventing Champs', result: 'Silver - CCI3*', rider: 'Jack Morrison' },
];

const programBenefits = [
  {
    icon: Trophy,
    title: 'Competition Support',
    description: 'Full support at competitions including coaching, warm-up, and strategy.',
  },
  {
    icon: Target,
    title: 'Personalized Training',
    description: 'Individual training programs designed around your competition schedule.',
  },
  {
    icon: Users,
    title: 'Team Environment',
    description: 'Train alongside other competitive riders in a supportive team atmosphere.',
  },
  {
    icon: Calendar,
    title: 'Regular Clinics',
    description: 'Access to clinics with visiting international trainers and judges.',
  },
];

export default function PerformanceTeamPage() {
  return (
    <>
      <Hero
        title="Our Performance Team"
        subtitle="Excellence in Competition"
        description="Meet the riders who represent Byron Equestrian at the highest levels of competition."
        image="/images/riding.jpg"
        size="md"
      />

      {/* Team Introduction */}
      <section className="py-20 bg-[var(--color-background)]">
        <Container>
          <div className="max-w-3xl mx-auto text-center mb-16">
            <p className="text-[var(--color-accent)] font-semibold tracking-wider uppercase mb-4 text-sm">
              Competitive Excellence
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-[var(--color-foreground)] mb-6">
              Representing Byron Equestrian
            </h2>
            <p className="text-[var(--color-foreground-muted)] leading-relaxed">
              Our Performance Team represents the pinnacle of our training programs. These dedicated 
              riders have progressed through our system and now compete at state, national, and 
              international levels. Their success is a testament to the quality of our instruction 
              and the supportive environment we cultivate.
            </p>
          </div>

          {/* Team Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {teamMembers.map((member, index) => (
              <div
                key={index}
                className="bg-[var(--color-secondary)] border border-[var(--color-border)] overflow-hidden group"
              >
                <div className="relative h-64 overflow-hidden">
                  <div
                    className="absolute inset-0 bg-cover bg-center bg-gray-200 transition-transform duration-500 group-hover:scale-105"
                    style={{ backgroundImage: `url(${member.image})` }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-primary)] via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4 text-[var(--color-secondary)]">
                    <p className="text-[var(--color-accent)] text-sm font-medium">{member.discipline} • {member.level}</p>
                    <h3 className="text-xl font-bold">{member.name}</h3>
                  </div>
                </div>
                <div className="p-6">
                  <p className="text-sm text-[var(--color-foreground-muted)] mb-4">
                    <span className="font-semibold">Horse:</span> {member.horse}
                  </p>
                  <div>
                    <p className="text-sm font-semibold text-[var(--color-foreground)] mb-2">Achievements:</p>
                    <ul className="space-y-1">
                      {member.achievements.map((achievement) => (
                        <li key={achievement} className="flex items-start gap-2 text-sm text-[var(--color-foreground-muted)]">
                          <Award className="w-3 h-3 text-[var(--color-accent)] flex-shrink-0 mt-1" />
                          {achievement}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Recent Results */}
      <section className="py-20 bg-[var(--color-background-alt)]">
        <Container>
          <SectionHeading
            title="Recent Results"
            subtitle="Our team's latest competition achievements"
          />
          <div className="max-w-4xl mx-auto">
            <div className="bg-[var(--color-secondary)] border border-[var(--color-border)]">
              <div className="grid grid-cols-3 gap-4 p-4 border-b border-[var(--color-border)] font-semibold text-[var(--color-foreground)]">
                <div>Event</div>
                <div>Result</div>
                <div>Rider</div>
              </div>
              {recentResults.map((result, index) => (
                <div
                  key={index}
                  className="grid grid-cols-3 gap-4 p-4 border-b border-[var(--color-border)] last:border-0 text-sm"
                >
                  <div className="text-[var(--color-foreground)]">{result.event}</div>
                  <div className="text-[var(--color-accent)] font-medium">{result.result}</div>
                  <div className="text-[var(--color-foreground-muted)]">{result.rider}</div>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* Join the Team */}
      <section className="py-20 bg-[var(--color-background)]">
        <Container>
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-[var(--color-accent)] font-semibold tracking-wider uppercase mb-4 text-sm">
                Join Us
              </p>
              <h2 className="text-3xl md:text-4xl font-bold text-[var(--color-foreground)] mb-6">
                Become Part of the Team
              </h2>
              <p className="text-[var(--color-foreground-muted)] mb-8 leading-relaxed">
                Our Performance Team is open to dedicated riders who are committed to competitive 
                excellence. Whether you&apos;re just starting your competition journey or already 
                competing at a high level, we can help you reach your goals.
              </p>
              <div className="grid sm:grid-cols-2 gap-6 mb-8">
                {programBenefits.map((benefit, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <div className="w-10 h-10 bg-[var(--color-accent)]/10 rounded-sm flex items-center justify-center flex-shrink-0">
                      <benefit.icon className="w-5 h-5 text-[var(--color-accent)]" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-[var(--color-foreground)]">{benefit.title}</h4>
                      <p className="text-sm text-[var(--color-foreground-muted)]">{benefit.description}</p>
                    </div>
                  </div>
                ))}
              </div>
              <Button href="/contact" variant="accent" size="lg">
                Apply to Join
              </Button>
            </div>
            <div
              className="aspect-[4/3] bg-cover bg-center"
              style={{
                backgroundImage: 'url(/images/riding.jpg',
              }}
            />
          </div>
        </Container>
      </section>

      <BookingCTA
        title="Ready to Compete?"
        description="Contact us to discuss joining our Performance Team program."
        variant="dark"
      />
    </>
  );
}
