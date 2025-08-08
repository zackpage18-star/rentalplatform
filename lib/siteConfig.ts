
export const siteConfig = {
  name: "Tathastu Event Design & Decor",
  description: "Transform your special events with Tathastu Event Design & Decor. Premium event rentals, wedding decor, and party supplies in Langford, BC, Canada.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://tathastu-events.com",
  ogImage: "/og-image.jpg",
  links: {
    phone: "(250) 555-0123",
    email: "hello@tathastuevent.com",
    address: "Langford, BC, Canada"
  },
  social: {
    instagram: "https://instagram.com/tathastuevent",
    facebook: "https://facebook.com/tathastuevent"
  },
  business: {
    hours: {
      weekdays: "9AM - 6PM",
      weekends: "By Appointment"
    },
    serviceArea: "Langford, Victoria, Vancouver Island"
  }
}

export const navigation = [
  { name: "Home", href: "/" },
  { name: "Rentals", href: "/rentals" },
  { name: "About", href: "/about" },
  { name: "Contact", href: "/contact" }
]
