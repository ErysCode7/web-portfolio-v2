import { defineContent, testimonialSchema } from '@/content/schema'

/**
 * Quote first, attribution small and muted. No avatars — a stock headshot next
 * to a quote reads as decoration and undermines the quote.
 *
 * TODO(owner): these are PLACEHOLDER quotes attributed to invented people at
 * invented companies. Replace with real, attributable quotes or delete the
 * section — fabricated testimonials on a live site are a genuine problem, not
 * a styling detail.
 */
export const testimonials = defineContent(testimonialSchema, [
  {
    quote:
      "Kit is the only engineer I've worked with who argues to remove things. The design system got smaller every quarter and better every quarter, which I didn't think was possible.",
    name: 'Ines Vaz',
    title: 'Head of Design, Tessellate',
  },
  {
    quote:
      'We handed over a performance problem that two teams had failed to fix. Three weeks later the ticket queue for it was empty, and the fix came with a written explanation the whole team could follow.',
    name: 'Daniel Okonjo',
    title: 'VP Engineering, Cadence Health',
  },
  {
    quote:
      "The accessibility work wasn't a checklist exercise. It changed how we scoped features — we stopped writing tickets that were impossible to build correctly.",
    name: 'Marit Lindqvist',
    title: 'Product Lead, Cadence Health',
  },
  {
    quote:
      "Reviews from Kit were the fastest I've ever grown as an engineer. Direct, specific, and never once about style preferences.",
    name: 'Tomás Berg',
    title: 'Senior Engineer, Northbound',
  },
])
