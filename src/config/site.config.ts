/**
 * Byron Equestrian Site Configuration
 * Central configuration for site-wide settings
 */

export const siteConfig = {
  name: 'Byron Equestrian',
  tagline: 'Excellence in Equestrian Training',
  description: 'Premier equestrian lessons and training services in Byron. Expert instruction for children, adults, and competitive riders. Dressage specialists and professional horse training.',
  url: 'https://byronequestrian.com.au',
  
  contact: {
    phone: '0468 414 677',
    email: 'info@byronequestrian.com.au',
    address: '568 Myocum Road',
  },
  
  social: {
    facebook: 'https://www.facebook.com/ByronBayEquestrianCentre/?locale=fr_FR',
    instagram: 'https://www.instagram.com/byroneq/',
    youtube: 'https://www.youtube.com/@byronequestrian3641/featured',
  },
  
  // Cross-linking to sister sites
  sisterSites: {
    breeding: {
      name: 'Byron Breeding',
      url: 'https://byronbreeding.com.au',
      description: 'Horses and foals for sale',
      cta: 'No horse? Visit our Breeding Website to see horses and foals for sale.',
    },
    construction: {
      name: 'Byron Construction',
      url: 'https://byronconstruction.com.au',
      description: 'Stables and arena construction',
      cta: 'Need stables or an arena? Visit the Construction Website.',
    },
  },
  
  // Square integration
  square: {
    applicationId: process.env.NEXT_PUBLIC_SQUARE_APP_ID || '',
    locationId: process.env.NEXT_PUBLIC_SQUARE_LOCATION_ID || '',
    bookingUrl: 'https://squareup.com/appointments/book/byron-equestrian',
  },
  
  // SEO defaults
  seo: {
    titleTemplate: '%s | Byron Equestrian',
    defaultTitle: 'Byron Equestrian - Premier Equestrian Lessons & Training',
    keywords: [
      'equestrian lessons',
      'horse riding lessons',
      'dressage training',
      'horse training',
      'Byron Bay equestrian',
      'children riding lessons',
      'adult horse riding',
      'competitive riding',
    ],
  },
};

export const navigation = [
  { name: 'Lessons', href: '/lessons' },
  { name: 'Horse Training', href: '/training' },
  { name: 'Our Team', href: '/teachers' },
  { name: 'About Us', href: '/about' },
  { name: 'Contact', href: '/contact' },
];

// Full navigation for footer and sitemap
export const fullNavigation = {
  riderLessons: [
    { name: "Children's Lessons", href: '/lessons/children' },
    { name: 'Adult Beginners', href: '/lessons/adults' },
    { name: 'Dressage Specialist', href: '/dressage' },
    { name: 'Our Teachers', href: '/teachers' },
  ],
  horseTraining: [
    { name: 'Training Programs', href: '/training' },
    { name: 'Horse Training Services', href: '/horse-training' },
    { name: 'Performance Team', href: '/performance-team' },
  ],
  about: [
    { name: 'About Us', href: '/about' },
    { name: 'Contact', href: '/contact' },
  ],
};
