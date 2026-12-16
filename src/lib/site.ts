/**
 * Site-wide settings. Everything marked TODO needs a real value before launch.
 * Booking links point at GoHighLevel calendars; paste each calendar's public link here.
 */
export const site = {
  name: "Precizion Pilates & Yoga",
  owner: "Phillipa Butler",
  url: "https://precizion.co.uk",
  description:
    "Physiotherapist-led Pilates and yoga for women in midlife, online and in Lincoln. Start with the free 5-Day Reset.",

  links: {
    // TODO: GHL calendar link for the free first online class
    freeClass: "#book-free-class",
    // TODO: GHL calendar link for consultations
    consultation: "/consultations",
    classes: "/classes",
    membership: "/membership",
    reset: "/#five-day-reset",
    retreats: "/retreats",
    about: "/#meet-phillipa",
    contact: "/contact",
    // TODO: podcast link (Spotify / Apple Podcasts)
    podcast: "#",
    privacy: "/privacy",
    terms: "/terms",
  },

  ghl: {
    // Phillipa's white-labelled GHL domain
    domain: "https://link.precizion.co.uk",
    // GHL form "Healthy Ageing Lead Magnet" (the 5-Day Reset sign-up)
    resetFormId: "XvAtQBWD79s7jbca4cIL",
  },

  contact: {
    // TODO: confirm contact details
    email: "hello@precizion.co.uk",
    area: "Lincoln, UK",
  },

  social: {
    // TODO: real profile links
    facebook: "#",
    instagram: "#",
    youtube: "#",
  },
} as const;

// Taken from her course materials (MSc MCSP HCPC APPI AACP). TODO: confirm with Phillipa.
export const credentials = [
  "Chartered Physiotherapist (MCSP)",
  "HCPC registered",
  "MSc qualified",
  "APPI Pilates teacher",
  "200-hour Hatha Yoga teacher",
  "Certified Meditation teacher",
];

// From the latest timetable graphic. TODO: confirm times and venues are current.
export type ClassSlot = { day: string; time: string; name: string; where: "Online" | "Bassingham" | "Carlton le Moorland" };
export const timetable: ClassSlot[] = [
  { day: "Monday", time: "7:15pm", name: "Hatha Yoga, mixed ability", where: "Online" },
  { day: "Tuesday", time: "9:00am", name: "Mixed Ability Pilates", where: "Online" },
  { day: "Wednesday", time: "11:30am", name: "Beginner Pilates", where: "Carlton le Moorland" },
  { day: "Thursday", time: "10:00am", name: "Mixed Ability Pilates", where: "Bassingham" },
  { day: "Thursday", time: "11:15am", name: "Beginner Pilates", where: "Bassingham" },
  { day: "Thursday", time: "6:30pm", name: "Mixed Ability Pilates", where: "Carlton le Moorland" },
  { day: "Friday", time: "9:00am", name: "Mixed Ability Pilates", where: "Online" },
];

export const nav = [
  { label: "Classes", href: site.links.classes },
  { label: "Consultations", href: site.links.consultation },
  { label: "5-Day Reset", href: site.links.reset },
  { label: "Retreats", href: site.links.retreats },
  { label: "About", href: site.links.about },
];
