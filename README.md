# Byron Equestrian Website

A professional equestrian lesson and training website built with Next.js 15, React, and Tailwind CSS.

## Features

- **Theme System**: Easily switchable themes (Black/White, Black/White/Gold, Black/White/Silver)
- **Responsive Design**: Mobile-first approach with full responsiveness
- **SEO Optimized**: Meta tags, structured data, and semantic HTML
- **Square Integration**: Online booking and payments via Square
- **Reusable Components**: Modular lesson cards, teacher profiles, and UI elements

## Pages

- **Home** - Hero, features, testimonials, booking CTA
- **Lessons** - Overview of all lesson programs
  - Children's Lessons
  - Adult Beginners
- **Training** - Advanced training programs
- **Teachers** - Instructor profiles and qualifications
- **Dressage** - Specialized dressage training
- **Horse Training** - Professional horse training services
- **Performance Team** - Competitive riders showcase
- **About** - Company history and values
- **Contact** - Contact form and Square booking

## Theme Configuration

To change the theme, edit `src/config/theme.config.ts`:

```typescript
// Change this value to switch themes:
// 'blackWhite' | 'blackWhiteGold' | 'blackWhiteSilver'
export const ACTIVE_THEME: ThemeName = 'blackWhiteGold';
```

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Copy environment variables:
```bash
cp .env.example .env.local
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000)

## Environment Variables

```
NEXT_PUBLIC_SQUARE_APP_ID=your_square_application_id
NEXT_PUBLIC_SQUARE_LOCATION_ID=your_square_location_id
NEXT_PUBLIC_SITE_URL=https://byronequestrian.com.au
```

## Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── about/
│   ├── contact/
│   ├── dressage/
│   ├── horse-training/
│   ├── lessons/
│   │   ├── adults/
│   │   └── children/
│   ├── performance-team/
│   ├── teachers/
│   ├── training/
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── cards/              # Reusable card components
│   ├── layout/             # Navbar, Footer
│   ├── sections/           # Page sections
│   └── ui/                 # UI primitives
└── config/
    ├── site.config.ts      # Site settings, navigation
    └── theme.config.ts     # Theme colors
```

## Cross-Linking

The site includes cross-links to sister websites:
- **Byron Breeding** - Horses and foals for sale
- **Byron Construction** - Stables and arena construction

Configure URLs in `src/config/site.config.ts`.

## Technologies

- **Next.js 15** - React framework with App Router
- **TypeScript** - Type safety
- **Tailwind CSS** - Utility-first styling
- **Lucide React** - Icons
- **Square** - Booking and payments

## Deployment

Deploy to Vercel, Netlify, or any platform supporting Next.js:

```bash
npm run build
```

## License

Private - Byron Equestrian
