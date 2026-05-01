export const site = {
  name: "Roast House",
  tagline: "Slow coffee, made with care.",
  description:
    "A neighborhood roastery and café in the heart of the city. Single-origin beans, hand-pulled espresso, all-day pastries.",
  url: "https://roasthouse.netlify.app",
  copyright: "© 2026 Roast House Coffee Co. Brewed in Manila.",
} as const;

export const contact = {
  phone: "(02) 8123 4567",
  phoneTel: "+6328123456",
  email: "hello@roasthouse.ph",
} as const;

export const address = {
  street: "42 Mahogany Street",
  district: "Poblacion, Makati City",
  region: "Metro Manila, Philippines",
  mapsUrl:
    "https://www.google.com/maps/dir/?api=1&destination=42+Mahogany+Street,+Poblacion,+Makati,+Metro+Manila,+Philippines",
} as const;

export const social = [
  {
    label: "Instagram",
    href: "https://www.instagram.com/",
  },
  {
    label: "Facebook",
    href: "https://www.facebook.com/",
  },
  {
    label: "Careers",
    href: "/careers",
  },
] as const;
