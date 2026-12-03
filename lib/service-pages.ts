export type ServicePageContent = {
  number: string
  slug: string
  title: string
  heading: string
  description: string
  image: string
  imageAlt: string
  details: string[]
  gallery?: { src: string; alt: string }[]
}

export const servicePages = {
  'nutec-houses': {
    number: '01',
    slug: 'nutec-houses',
    title: 'Nutec Houses',
    heading: 'Nutec houses built to last.',
    description: 'Premium Nutec board construction for durable, weather-resistant structures built around your needs in Cape Town and the Western Cape.',
    image: '/nutec/nutec cover pic.jpeg',
    imageAlt: 'Nutec house project',
    details: ['Durable Nutec board construction', 'Weather-resistant materials', 'Project-specific design and quotation'],
    gallery: [
      { src: '/nutec/WhatsApp Image 2026-11-23 at 8.31.11 PM (1).jpeg', alt: 'Nutec house project' },
      { src: '/nutec/WhatsApp Image 2026-11-23 at 8.31.11 PM.jpeg', alt: 'Nutec house project' },
      { src: '/nutec/WhatsApp Image 2026-11-23 at 8.31.12 PM.jpeg', alt: 'Nutec house project' },
      { src: '/nutec/WhatsApp Image 2026-11-23 at 8.31.40 PM (1).jpeg', alt: 'Nutec house project' },
      { src: '/nutec/WhatsApp Image 2026-11-23 at 8.31.40 PM (2).jpeg', alt: 'Nutec house project' },
      { src: '/nutec/WhatsApp Image 2026-11-23 at 8.31.40 PM.jpeg', alt: 'Nutec house project' },
      { src: '/nutec/WhatsApp Image 2026-11-23 at 8.31.41 PM (1).jpeg', alt: 'Nutec house project' },
      { src: '/nutec/WhatsApp Image 2026-11-23 at 8.31.41 PM (2).jpeg', alt: 'Nutec house project' },
      { src: '/nutec/WhatsApp Image 2026-11-23 at 8.31.41 PM (3).jpeg', alt: 'Nutec house project' },
      { src: '/nutec/WhatsApp Image 2026-11-23 at 8.31.41 PM (4).jpeg', alt: 'Nutec house project' },
      { src: '/nutec/WhatsApp Image 2026-11-23 at 8.31.41 PM.jpeg', alt: 'Nutec house project' },
      { src: '/nutec/WhatsApp Image 2026-11-23 at 8.31.42 PM (1).jpeg', alt: 'Nutec house project' },
      { src: '/nutec/WhatsApp Image 2026-11-23 at 8.31.42 PM (2).jpeg', alt: 'Nutec house project' },
      { src: '/nutec/WhatsApp Image 2026-11-23 at 8.31.42 PM (3).jpeg', alt: 'Nutec house project' },
      { src: '/nutec/WhatsApp Image 2026-11-23 at 8.31.42 PM.jpeg', alt: 'Nutec house project' },
      { src: '/nutec/WhatsApp Image 2026-11-23 at 8.31.43 PM.jpeg', alt: 'Nutec house project' },
    ],
  },
  'wendy-houses': {
    number: '02',
    slug: 'wendy-houses',
    title: 'Wendy Houses',
    heading: 'Wendy houses that make room for more.',
    description: 'Custom Wendy houses for extra living space, home offices or garden rooms in Cape Town and the Western Cape.',
    image: '/wendy houses/WhatsApp Image 2026-11-23 at 8.34.08 PM.jpeg',
    imageAlt: 'Completed Wendy house project',
    details: ['Extra living space', 'Home office use', 'Garden room options'],
    gallery: [
      { src: '/wendy houses/WhatsApp Image 2026-11-23 at 8.34.08 PM (1).jpeg', alt: 'Wendy house project' },
      { src: '/wendy houses/WhatsApp Image 2026-11-23 at 8.34.08 PM (2).jpeg', alt: 'Wendy house project' },
      { src: '/wendy houses/WhatsApp Image 2026-11-23 at 8.34.08 PM.jpeg', alt: 'Wendy house project' },
      { src: '/wendy houses/WhatsApp Image 2026-11-23 at 8.34.09 PM (1).jpeg', alt: 'Wendy house project' },
      { src: '/wendy houses/WhatsApp Image 2026-11-23 at 8.34.09 PM (2).jpeg', alt: 'Wendy house project' },
      { src: '/wendy houses/WhatsApp Image 2026-11-23 at 8.34.09 PM.jpeg', alt: 'Wendy house project' },
    ],
  },
  electrical: {
    number: '04',
    slug: 'electrical',
    title: 'Electrical Services',
    heading: 'Electrical services to power your space.',
    description: 'Professional electrical services including wiring, installations and safety inspections in Cape Town and the Western Cape.',
    image: '/electrical/cover.jpeg',
    imageAlt: 'Completed electrical project',
    details: ['Wiring', 'Electrical installations', 'Safety inspections'],
    gallery: [
      { src: '/electrical/cover.jpeg', alt: 'Completed electrical project' },
      { src: '/electrical/WhatsApp Image 2026-11-23 at 8.26.49 PM (1).jpeg', alt: 'Electrical project' },
      { src: '/electrical/WhatsApp Image 2026-11-23 at 8.26.49 PM (2).jpeg', alt: 'Electrical project' },
      { src: '/electrical/WhatsApp Image 2026-11-23 at 8.26.49 PM.jpeg', alt: 'Electrical project' },
      { src: '/electrical/WhatsApp Image 2026-11-23 at 8.26.50 PM.jpeg', alt: 'Electrical project' },
    ],
  },
  flooring: {
    number: '05',
    slug: 'flooring',
    title: 'Flooring',
    heading: 'Flooring that sets a better foundation.',
    description: 'Quality tile and hardwood flooring installed with precision and care in Cape Town and the Western Cape.',
    image: '/flooring/flooring cover.jpeg',
    imageAlt: 'Finished flooring project',
    details: ['Tile flooring', 'Hardwood flooring', 'Careful installation'],
    gallery: [
      { src: '/flooring/flooring cover.jpeg', alt: 'Finished flooring project' },
      { src: '/flooring/WhatsApp Image 2026-11-23 at 8.38.57 PM.jpeg', alt: 'Flooring project' },
      { src: '/flooring/WhatsApp Image 2026-11-23 at 8.38.58 PM.jpeg', alt: 'Flooring project' },
      { src: '/flooring/WhatsApp Image 2026-12-01 at 6.28.03 PM (1).jpeg', alt: 'Flooring project' },
      { src: '/flooring/WhatsApp Image 2026-12-01 at 6.28.03 PM.jpeg', alt: 'Flooring project' },
      { src: '/flooring/WhatsApp Image 2026-12-01 at 6.28.05 PM (1).jpeg', alt: 'Flooring project' },
      { src: '/flooring/WhatsApp Image 2026-12-01 at 6.28.05 PM (2).jpeg', alt: 'Flooring project' },
      { src: '/flooring/WhatsApp Image 2026-12-01 at 6.28.05 PM.jpeg', alt: 'Flooring project' },
    ],
  },
  'painting-paving': {
    number: '06',
    slug: 'painting-paving',
    title: 'Painting & Paving',
    heading: 'Painting and paving, finished right.',
    description: 'Complete painting services and professional paving for driveways and outdoor areas in Cape Town and the Western Cape.',
    image: '/paving/WhatsApp Image 2026-11-23 at 8.45.41 PM.jpeg',
    imageAlt: 'Finished paving project',
    details: ['Painting services', 'Driveway paving', 'Outdoor areas'],
    gallery: [
      { src: '/paving/WhatsApp Image 2026-11-23 at 8.45.41 PM.jpeg', alt: 'Paving project' },
    ],
  },
} satisfies Record<string, ServicePageContent>
