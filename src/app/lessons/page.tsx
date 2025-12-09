import { Metadata } from 'next';
import { Hero } from '@/components/sections/Hero';
import { BookingCTA } from '@/components/sections/BookingCTA';
import { CrossLinks } from '@/components/sections/CrossLinks';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { LessonCard } from '@/components/cards/LessonCard';

export const metadata: Metadata = {
  title: 'Riding Lessons',
  description: 'Discover our range of riding lessons for all ages and skill levels. From children\'s programs to adult beginners, find the perfect lesson for you.',
};

const lessons = [
  {
    title: "Children's Riding Lessons",
    description: 'Fun, safe, and educational riding lessons designed specifically for young riders aged 5-16. Our experienced instructors make learning to ride an exciting adventure.',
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
    description: "It's never too late to learn! Our patient instructors specialize in helping adult beginners discover the joy of riding in a supportive environment.",
    image: '/images/riding.jpg',
    href: '/lessons/adults',
    duration: '60 min',
    groupSize: '1-3 riders',
    level: 'Beginner',
    price: '$95',
  },
  {
    title: 'Intermediate Lessons',
    description: 'Take your riding to the next level with our intermediate program. Focus on refining your position, developing feel, and building confidence.',
    image: '/images/Dance.jpg',
    href: '/lessons/intermediate',
    duration: '60 min',
    groupSize: '1-3 riders',
    level: 'Intermediate',
    price: '$105',
  },
  {
    title: 'Private Lessons',
    description: 'One-on-one instruction tailored to your specific goals. Ideal for riders who want accelerated progress or have specific areas to work on.',
    image: '/images/riding2.jpg',
    href: '/lessons/private',
    duration: '60 min',
    groupSize: 'Private',
    level: 'All levels',
    price: '$130',
  },
  {
    title: 'Group Lessons',
    description: 'Learn alongside other riders in our small group sessions. A great way to build skills while enjoying the social aspect of riding.',
    image: '/images/riding.jpg',
    href: '/lessons/group',
    duration: '60 min',
    groupSize: '3-4 riders',
    level: 'Similar levels',
    price: '$75',
  },
  {
    title: 'Dressage Specialist Lessons',
    description: 'Expert dressage instruction from our specialist trainers. Develop precision, harmony, and elegance in your riding.',
    image: '/images/Dance.jpg',
    href: '/dressage',
    duration: '60 min',
    groupSize: 'Private',
    level: 'All levels',
    price: 'From $120',
  },
];

export default function LessonsPage() {
  return (
    <>
      <Hero
        title="Riding Lessons"
        subtitle="Find Your Perfect Program"
        description="From first-time riders to experienced equestrians, we have a lesson program designed for you."
        image="/images/Hero.jpg"
        size="md"
      />

      <section className="py-20 bg-[var(--color-background)]">
        <Container>
          <SectionHeading
            title="Our Lesson Programs"
            subtitle="Quality instruction for every rider, every goal"
          />
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {lessons.map((lesson) => (
              <LessonCard key={lesson.title} {...lesson} />
            ))}
          </div>
        </Container>
      </section>

      {/* What to Expect */}
      <section className="py-20 bg-[var(--color-background-alt)]">
        <Container>
          <div className="max-w-3xl mx-auto">
            <SectionHeading
              title="What to Expect"
              subtitle="Everything you need to know before your first lesson"
            />
            <div className="space-y-8">
              <div className="bg-[var(--color-secondary)] border border-[var(--color-border)] p-6">
                <h3 className="text-xl font-bold text-[var(--color-foreground)] mb-3">Before Your Lesson</h3>
                <ul className="space-y-2 text-[var(--color-foreground-muted)]">
                  <li>• Arrive 15 minutes early to meet your horse and instructor</li>
                  <li>• Wear long pants and closed-toe shoes with a small heel</li>
                  <li>• We provide helmets, but you&apos;re welcome to bring your own</li>
                  <li>• No prior experience necessary for beginner lessons</li>
                </ul>
              </div>
              <div className="bg-[var(--color-secondary)] border border-[var(--color-border)] p-6">
                <h3 className="text-xl font-bold text-[var(--color-foreground)] mb-3">During Your Lesson</h3>
                <ul className="space-y-2 text-[var(--color-foreground-muted)]">
                  <li>• Learn proper mounting, dismounting, and basic position</li>
                  <li>• Practice walking, steering, and stopping</li>
                  <li>• Progress at your own pace with personalized instruction</li>
                  <li>• Build confidence through positive reinforcement</li>
                </ul>
              </div>
              <div className="bg-[var(--color-secondary)] border border-[var(--color-border)] p-6">
                <h3 className="text-xl font-bold text-[var(--color-foreground)] mb-3">After Your Lesson</h3>
                <ul className="space-y-2 text-[var(--color-foreground-muted)]">
                  <li>• Receive feedback and tips for improvement</li>
                  <li>• Book your next lesson to continue your progress</li>
                  <li>• Ask questions about equipment, horse care, or future goals</li>
                </ul>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <CrossLinks showBreeding={true} showConstruction={false} variant="compact" />
      <BookingCTA />
    </>
  );
}
