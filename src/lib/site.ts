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
    consultation: "/consultations",
    // TODO: GHL calendar links
    bookConsultation: "#book-consultation",
    bookClass: "#book-class",
    joinMembership: "#join-membership",
    videoTrial: "#video-trial",
    classes: "/classes",
    membership: "/membership",
    reset: "/#five-day-reset",
    retreats: "/retreats",
    about: "/#meet-phillipa",
    contact: "/contact",
    retreatBooking: "https://forms.gle/vutRYwBCEkJy1KgZ8",
    podcast: "https://podcasts.apple.com/gb/podcast/moving-through-menopause/id1517220584",
    spotify: "https://open.spotify.com/show/2mlCdSKHfsPh6gcPzp7JP5",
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
    email: "hi@precizion.co.uk",
    whatsapp: "447570089150",
    area: "Lincoln, UK",
  },

  social: {
    facebook: "https://www.facebook.com/precizionltd",
    instagram: "https://www.instagram.com/precizion.uk",
    youtube: "https://www.youtube.com/channel/UCudDlTqNQujy06Bk73nBdPA",
    linkedin: "https://www.linkedin.com/company/precizionltd/",
  },

  company: {
    name: "Precizion Ltd",
    number: "12435069",
    office: "16 Dorchester Way, North Hykeham, Lincoln, LN6 9HH",
  },
} as const;

// From her "About" page on the old site. TODO: confirm with Phillipa.
export const credentials = [
  "Chartered Physiotherapist since 1988",
  "HCPC registered",
  "APPI Mat and Reformer Pilates",
  "200-hour Hatha Yoga teacher",
  "Menopause and pelvic health training",
  "Hypopressives, levels 1 to 3",
];

// From the current class pages on precizion.co.uk. TODO: confirm which in-person classes also stream on Zoom.
export type ClassSlot = { day: string; time: string; name: string; where: string };
export const timetable: ClassSlot[] = [
  { day: "Monday", time: "7:15pm", name: "Hatha Yoga", where: "Online" },
  { day: "Wednesday", time: "11:30am", name: "Beginner Pilates", where: "Carlton le Moorland" },
  { day: "Thursday", time: "10:00am", name: "Mixed Ability Pilates", where: "Bassingham" },
  { day: "Thursday", time: "6:30pm", name: "Mixed Ability Pilates", where: "Carlton le Moorland" },
  { day: "Friday", time: "9:00am", name: "Mixed Ability Pilates", where: "Online" },
];

export const venues = [
  { name: "Carlton-le-Moorland Village Hall", postcode: "LN5 9HP" },
  { name: "Hammond Hall, Bassingham", postcode: "LN5 9HQ" },
];

export const nav = [
  { label: "Classes", href: "/classes" },
  { label: "Consultations", href: "/consultations" },
  { label: "Retreats", href: "/retreats" },
  { label: "Video library", href: "/membership" },
  { label: "Contact", href: "/contact" },
];
