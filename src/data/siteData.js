

// ─────────────────────────────────────────────────────────────
//  EDIT YOUR WEBSITE CONTENT HERE.
//  Change text, prices, services, images and the WhatsApp number
//  without touching any component.
// ─────────────────────────────────────────────────────────────

export const brand = {
  name: 'Glam by Ivy',
  tagline: 'Makeup Atelier',
  city: 'Nairobi, KE',
  // Country code + number, digits only (no + or spaces)
  whatsapp: '254724083803',
}

export const nav = [
  { label: 'The Glam Menu', href: '#menu' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Reviews', href: '#reviews' },
]

export const hero = {
  eyebrow: 'The Beauty Atelier',
  titleLine1: 'Glamour,',
  titleLine2: 'made personal.',
  text: "Bespoke bridal, occasion and editorial makeup for the moments you'll always remember.",
  cta: 'Book Your Glam',
  byLine: 'By appointment · Nairobi, Kenya',
  // Put your photo in /public/images and update the path
  image: '/src/assets/Hero.png',
  // NEW: width / height of your hero photo, e.g. '4 / 5' portrait, '1 / 1' square
  imageAspect: '4 / 5',
  caption: 'Vol. 01 / The Roselle Edit',
}

export const categories = [
  'Bridal Beauty',
  'Special Occasions',
  'Editorial Artistry',
  'Lashes & Add-ons',
]

export const menu = {
  eyebrow: '01 | The Atelier Menu',
  title: 'The Glam Menu',
  subtitle: 'Choose your services and set the quantity for each person.',
}



export const services = [
  // Makeup
  {
    id: 'soft-glam',
    tag: 'Makeup',
    name: 'Soft Glam',
    description: 'Polished, natural-looking skin with softly defined features and a radiant, camera-ready finish ideal for daytime events and subtle occasions.',
    price: 1500,
    unit: 'per person',
  },
  {
    id: 'full-glam',
    tag: 'Makeup',
    name: 'Full Glam',
    description: 'A flawless, sculpted full-coverage look with bold definition and long-wear luminosity, perfect for parties, dinners, and special nights out.',
    price: 2500,
    unit: 'per person',
  },
  {
    id: 'creative-makeup',
    tag: 'Makeup',
    name: 'Creative',
    description: 'An expressive, editorial-style look featuring artistic detailing, bold color play, or dramatic finishes tailored for shoots and statement appearances.',
    price: 4500,
    unit: 'per look',
  },

  // Cluster Lashes
  {
    id: 'cluster-classic',
    tag: 'Cluster Lashes',
    name: 'Classic Cluster Lashes',
    description: 'Lightweight, everyday lash clusters applied neatly along the lash line for a clean, subtly enhanced mascara effect.',
    price: 1000,
    unit: 'per set',
  },
  {
    id: 'cluster-cat-eye',
    tag: 'Cluster Lashes',
    name: 'Cat Eye Cluster Lashes',
    description: 'Graduated lash clusters styled longer toward the outer corners to lift and elongate the eye for a sleek, winged finish.',
    price: 1500,
    unit: 'per set',
  },
  {
    id: 'cluster-wispy',
    tag: 'Cluster Lashes',
    name: 'Wispy Cluster Lashes',
    description: 'Textured, layered clusters that mimic the look of fluttery lash extensions for soft volume and an airy, wispy silhouette.',
    price: 1700,
    unit: 'per set',
  },

  // Human Lashes
  {
    id: 'human-classic',
    tag: 'Human Lashes',
    name: 'Classic Human Lashes',
    description: 'Individual one-to-one human hair lash extensions that add natural length, curl, and gentle fullness while blending seamlessly.',
    price: 2500,
    unit: 'per set',
  },
  {
    id: 'human-hybrid',
    tag: 'Human Lashes',
    name: 'Hybrid Human Lashes',
    description: 'A balanced blend of classic single lashes and volume fans for added texture, soft density, and a customizable, feathery look.',
    price: 3500,
    unit: 'per set',
  },
  {
    id: 'human-russian',
    tag: 'Human Lashes',
    name: 'Russian Human Lashes',
    description: 'Handmade multi-lash volume fans placed on each natural lash to deliver rich, uniform fullness with a plush, lightweight feel.',
    price: 4500,
    unit: 'per set',
  },
  {
    id: 'human-mega-volume',
    tag: 'Human Lashes',
    name: 'Mega Volume Human Lashes',
    description: 'Ultra-dense, dark, and dramatic lash fans designed for maximum glamour and bold, full-impact definition.',
    price: 5500,
    unit: 'per set',
  },

  // Brow Services
  {
    id: 'brow-tinting',
    tag: 'Brow Services',
    name: 'Brow Tinting',
    description: 'Semi-permanent color application that darkens, defines, and fills in the appearance of your natural brows for weeks.',
    price: 500,
    unit: 'per session',
  },
  {
    id: 'brow-shaping',
    tag: 'Brow Services',
    name: 'Brow Shaping',
    description: 'Precision grooming and sculpting tailored to your facial structure to leave your brows clean, balanced, and lifted.',
    price: 200,
    unit: 'per session',
  },
  {
    id: 'microblading',
    tag: 'Brow Services',
    name: 'Microblading',
    description: 'Semi-permanent cosmetic tattooing using ultra-fine, hair-like strokes to naturally reshape, fill sparse areas, and create lasting symmetry.',
    price: 12500,
    unit: 'per session',
  },
];

export const calendarNote = {
  eyebrow: 'The Calendar Note',
  title: 'Getting ready together?',
  text: 'If you have a wedding party, share your venue and getting-ready time and we will plan the morning around you.',
}

export const portfolio = {
  eyebrow: '02 | Selected Work',
  title: 'The Roselle Edit',
  subtitle: 'Bridal portraits, soft glam and looks made for the camera.',
  items: [
    { id: 1, title: 'The Modern Bride', image: '/src/assets/Portfolio1.png', fallback: 'from-[#e9d3c3] via-[#c9a58f] to-[#8a5a4a]' },
    { id: 2, title: 'Soft Focus', image: '/src/assets/Portfolio2.png', fallback: 'from-[#e8a07a] via-[#c2714f] to-[#7a3b2a]' },
    { id: 3, title: 'Velvet After Dark', image: '/src/assets/Portfolio3.png', fallback: 'from-[#8c1b3b] via-[#5a1027] to-[#2a0a1b]' },
    { id: 4, title: 'Gilded Skin', image: '/src/assets/Portfolio4.png', fallback: 'from-[#e0b36a] via-[#a8642f] to-[#4a2210]' },
  ],
}

export const reviews = {
  eyebrow: '03 | Client Notes',
  title: 'Love Letters',
  items: [
    {
      id: 1,
      quote: 'My makeup looked just as beautiful after hours of dancing as it did when I walked down the aisle.',
      name: 'Amara N.',
      service: 'Bridal Glam',
    },
    {
      id: 2,
      quote: 'I still looked like myself, just a little more polished. She knew exactly when to stop.',
      name: 'Zahra K.',
      service: 'Soft Glam',
    },
    {
      id: 3,
      quote: 'The makeup looked incredible on camera without losing the texture of my skin.',
      name: 'Wanjiru M.',
      service: 'Full Editorial',
    },
  ],
}

export const footer = {
  subtitle: 'Makeup Artistry',
  links: [
    { label: 'Glam Menu', href: '#menu' },
    { label: 'Portfolio', href: '#portfolio' },
    { label: 'By Appointment', href: '#top' },
  ],
}

export const booking = {
  eyebrow: 'Maison Roselle · Booking',
  title: "Let's book your glam.",
  subtitle: "Share your event details and we'll confirm availability on WhatsApp.",
  button: 'Continue to WhatsApp',
  note: 'Opens WhatsApp with your details ready to send.',
  // NEW: pre-filled in the location box; clients can type over it
  defaultLocation: 'Walk In',
}