// Placeholder photography (Pexels, free to use) for slots the client hasn't supplied yet.
// Swap any entry for a CMS / Supabase image when real photos arrive.

export type PhotoRef = { id: number; alt: string };

export const pexels = (id: number, w = 1600) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}`;

export const photos = {
  hero: { id: 14558560, alt: "A doctor checks a patient's blood pressure in a clinic in Lagos" },
  about: { id: 30677714, alt: "A healthcare business team in a meeting in a Lagos office" },
  services: {
    "health-digital-marketing": { id: 40680178, alt: "A filmmaker in Lagos recording content with a professional camera" },
    "digital-health-software-development": { id: 30678212, alt: "Two professionals working together on a laptop in a Lagos office" },
    "healthcare-consulting": { id: 30689114, alt: "Consultants collaborating around a laptop in a Lagos office" },
    "momentum-academy": { id: 3869649, alt: "Healthcare professionals in a training session" },
    "medical-tourism": { id: 4173241, alt: "A traveller with her passport and luggage at the airport" },
  } as Record<string, PhotoRef>,
  projects: [
    { id: 30689114, alt: "Consultants collaborating in a Lagos office" },
    { id: 7993903, alt: "Two software developers discussing a project on their laptops" },
    { id: 30690402, alt: "A media team working with laptops in a Lagos office" },
  ],
  posts: [
    { id: 5622645, alt: "A smiling traveller with her passport and suitcase" },
    { id: 6098051, alt: "A doctor reviewing patient records" },
    { id: 34185202, alt: "A nurse caring for a young patient in a hospital ward in Nigeria" },
  ],
  clinic: [
    { id: 14558557, alt: "A doctor examines a patient with a stethoscope" },
    { id: 8248433, alt: "A health worker checks an elderly woman's blood pressure" },
    { id: 6303650, alt: "A doctor explains a diagnosis to a patient in a hospital corridor" },
    { id: 6129242, alt: "A doctor examines a patient in a hospital ward" },
  ],
  people: [
    { id: 19596247, alt: "Portrait of a smiling doctor" },
  ],
} as const;
