import { Metadata } from 'next';
import { Hero } from '@/components/sections/Hero';
import { BookingCTA } from '@/components/sections/BookingCTA';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Award, Star, CheckCircle } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Our Instructors',
  description: 'Meet our team of certified, experienced equestrian instructors. Passionate professionals dedicated to helping you achieve your riding goals.',
};

const teachers = [
  {
    id: 'emma',
    name: 'Emma Richardson',
    title: 'Head Instructor & Dressage Specialist',
    image: '/images/riding.jpg',
    experience: '20+ years',
    certifications: ['EA Level 3 Coach', 'FEI Dressage Judge', 'First Aid Certified'],
    specialties: ['Dressage', 'Competition Preparation', 'Advanced Training'],
    bio: 'Emma is the heart and soul of Byron Equestrian. With over two decades of experience and multiple national dressage titles, she brings a wealth of knowledge and passion to every lesson. Her classical training approach, combined with a deep understanding of horse psychology, has helped countless riders achieve their competition goals. Emma specializes in developing the partnership between horse and rider, believing that true excellence comes from harmony and mutual respect.',
    achievements: [
      'Multiple National Dressage Champion',
      'Trained riders to Grand Prix level',
      'International clinic presenter',
      'Published author on dressage training',
    ],
    featured: true,
  },
  {
    id: 'james',
    name: 'James Cooper',
    title: 'Youth Program Director',
    image: '/images/riding.jpg',
    experience: '15 years',
    certifications: ['EA Level 2 Coach', 'Pony Club Instructor', 'Working with Children Check'],
    specialties: ["Children's Lessons", 'Pony Club Preparation', 'Beginner Training'],
    bio: "James has a natural gift for working with young riders. His patient, encouraging approach helps children build confidence and develop a lifelong love of horses. Before joining Byron Equestrian, James ran successful youth programs across NSW and has helped hundreds of young riders earn their Pony Club certificates. He believes that learning should be fun, and his lessons are filled with games, challenges, and positive reinforcement.",
    achievements: [
      'Developed award-winning youth curriculum',
      'Pony Club Zone Chief Instructor',
      '500+ students taught',
      'Youth Riding Program of the Year 2022',
    ],
    featured: true,
  },
  {
    id: 'sarah',
    name: 'Sarah Chen',
    title: 'Adult Program Specialist',
    image: '/images/riding.jpg',
    experience: '12 years',
    certifications: ['EA Level 2 Coach', 'Sports Psychology Certificate', 'First Aid Certified'],
    specialties: ['Adult Beginners', 'Nervous Riders', 'Returning Riders'],
    bio: "Sarah understands the unique challenges adult learners face. Having started riding herself at 30, she knows firsthand the fears and frustrations that can come with learning later in life. Her calm, methodical approach and background in sports psychology make her exceptionally skilled at helping nervous riders build confidence. Sarah's lessons focus on creating a safe, supportive environment where adults can learn at their own pace without judgment.",
    achievements: [
      'Specialized in adult education',
      'Developed nervous rider program',
      'Sports psychology integration',
      'Adult Instructor of the Year 2023',
    ],
    featured: false,
  },
  {
    id: 'michael',
    name: 'Michael Torres',
    title: 'Show Jumping Coach',
    image: '/images/riding.jpg',
    experience: '18 years',
    certifications: ['EA Level 3 Coach', 'Show Jumping Judge', 'Course Designer'],
    specialties: ['Show Jumping', 'Eventing', 'Course Design'],
    bio: 'Michael brings international show jumping experience to Byron Equestrian. Having competed at Grand Prix level across Europe and Australia, he now dedicates his expertise to developing the next generation of jumping talent. His technical knowledge of course design gives students unique insights into competition strategy. Michael is known for his ability to build rider confidence over fences while maintaining the highest safety standards.',
    achievements: [
      'International Grand Prix competitor',
      'Trained multiple national champions',
      'FEI course designer',
      'Olympic team shortlist',
    ],
    featured: false,
  },
  {
    id: 'lisa',
    name: 'Lisa Nguyen',
    title: 'Horse Training Specialist',
    image: '/images/riding.jpg',
    experience: '14 years',
    certifications: ['EA Level 2 Coach', 'Equine Behavior Specialist', 'Natural Horsemanship Certified'],
    specialties: ['Horse Training', 'Problem Horses', 'Ground Work'],
    bio: "Lisa's expertise lies in understanding horse behavior and psychology. She specializes in working with difficult or problem horses, using gentle, natural methods to build trust and cooperation. Her horse training services have transformed many horses that others had given up on. Lisa also teaches riders how to better communicate with their horses through ground work and in-hand exercises, creating stronger partnerships.",
    achievements: [
      'Rehabilitated 100+ problem horses',
      'Natural horsemanship clinician',
      'Equine behavior researcher',
      'Published in equine journals',
    ],
    featured: false,
  },
];

export default function TeachersPage() {
  return (
    <>
      <Hero
        title="Meet Our Instructors"
        subtitle="Passionate Professionals"
        description="Our team of certified instructors brings decades of combined experience and a shared passion for developing riders of all levels."
        image="/images/riding.jpg"
        size="md"
      />

      {/* Team Overview */}
      <section className="py-20 bg-[var(--color-background)]">
        <Container>
          <SectionHeading
            title="Our Teaching Team"
            subtitle="Expert instruction from passionate equestrians"
          />
          <div className="space-y-16">
            {teachers.map((teacher, index) => (
              <div
                key={teacher.id}
                id={teacher.id}
                className={`grid lg:grid-cols-2 gap-12 items-start ${
                  index % 2 === 1 ? 'lg:flex-row-reverse' : ''
                }`}
              >
                <div className={index % 2 === 1 ? 'lg:order-2' : ''}>
                  <div className="relative">
                    <div
                      className="aspect-[3/4] bg-cover bg-center bg-gray-200"
                      style={{ backgroundImage: `url(${teacher.image})` }}
                    />
                    {teacher.featured && (
                      <div className="absolute top-4 right-4 bg-[var(--color-accent)] text-[var(--color-primary)] p-2 rounded-full">
                        <Star className="w-5 h-5 fill-current" />
                      </div>
                    )}
                  </div>
                </div>
                <div className={index % 2 === 1 ? 'lg:order-1' : ''}>
                  <div className="flex items-center gap-3 mb-2">
                    <Award className="w-5 h-5 text-[var(--color-accent)]" />
                    <span className="text-[var(--color-accent)] font-medium">{teacher.experience} experience</span>
                  </div>
                  <h2 className="text-3xl font-bold text-[var(--color-foreground)] mb-1">{teacher.name}</h2>
                  <p className="text-lg text-[var(--color-foreground-muted)] mb-6">{teacher.title}</p>
                  
                  <p className="text-[var(--color-foreground-muted)] mb-6 leading-relaxed">{teacher.bio}</p>

                  {/* Certifications */}
                  <div className="mb-6">
                    <h4 className="font-semibold text-[var(--color-foreground)] mb-3">Certifications</h4>
                    <div className="flex flex-wrap gap-2">
                      {teacher.certifications.map((cert) => (
                        <span
                          key={cert}
                          className="px-3 py-1 bg-[var(--color-background-alt)] text-[var(--color-foreground-muted)] text-sm rounded-sm"
                        >
                          {cert}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Specialties */}
                  <div className="mb-6">
                    <h4 className="font-semibold text-[var(--color-foreground)] mb-3">Specialties</h4>
                    <div className="flex flex-wrap gap-2">
                      {teacher.specialties.map((specialty) => (
                        <span
                          key={specialty}
                          className="px-3 py-1 bg-[var(--color-accent)]/10 text-[var(--color-accent)] text-sm rounded-sm font-medium"
                        >
                          {specialty}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Achievements */}
                  <div>
                    <h4 className="font-semibold text-[var(--color-foreground)] mb-3">Key Achievements</h4>
                    <ul className="space-y-2">
                      {teacher.achievements.map((achievement) => (
                        <li key={achievement} className="flex items-center gap-2 text-sm text-[var(--color-foreground-muted)]">
                          <CheckCircle className="w-4 h-4 text-[var(--color-accent)]" />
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

      <BookingCTA
        title="Learn from the Best"
        description="Book a lesson with one of our expert instructors today."
      />
    </>
  );
}
