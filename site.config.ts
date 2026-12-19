import type { SiteConfig } from "@/lib/types";

export const site: SiteConfig = {
  name: "Queen's Hair Braiding",
  shortName: "Queen's Braiding",
  tagline: "African hair braiding, sew ins and installations in Toronto.",
  category: "Hair braiding salon",
  schemaType: "HairSalon",
  area: "Toronto, ON",
  siteUrl: "https://queens-hair-braiding-ca.vercel.app",

  theme: {
    preset: "barber-bold",
    colors: { accent: "#c58539" },
    wordmark: "display",
  },
  logo: "/images/logo.jpg",
  showNameWithLogo: true,

  hero: {
    eyebrow: "African hair braiding in Toronto",
    headline: "Clean parts, neat braids, a flawless finish",
    subhead: "Queen's Hair Braiding is a Toronto braiding salon for cornrows, stitch braids, knotless braids, men's braids and kids braids, plus sew ins and installations. Open for booking: call 437-669-4301 or send a DM.",
    primaryCta: { label: "Call to book", href: "tel:+14376694301" },
    images: [
      { src: "/images/post-4.jpg", alt: "Long neat braids seen from the back in the salon", width: 640, height: 1136 },
      { src: "/images/post-10.jpg", alt: "Long curly braids styled up", width: 1320, height: 2347 },
      { src: "/images/post-2.jpg", alt: "Men's cornrows with a high bun", width: 1320, height: 2347 },
    ],
    secondaryCta: { label: "See the braids", href: "#gallery" },
  },

  highlights: [
    "Cornrows and stitch braids",
    "Knotless braids",
    "Men's and kids braids",
    "Sew ins and installations",
    "Toronto salon",
  ],

  about: {
    title: "Braids made with care",
    body: [
      "Queen's Hair Braiding is a Toronto salon for professional hair braiding, sew ins and installations.",
      "From clean cornrows and neat stitch braids to knotless braids, men's styles and kids braids, every style is finished with care.",
    ],
    image: { src: "/images/post-6.jpg", alt: "Stitch braids in progress in the salon chair", width: 1320, height: 2347 },
  },

  menu: {
    label: "Services",
    title: "Braiding services",
    variant: "list",
    showPrices: false,
    priceNote: "Call or DM for pricing and availability.",
    groups: [
      {
        title: "Braids",
        items: [
          { name: "Cornrows", description: "Clean cornrows with sharp parts." },
          { name: "Stitch braids", description: "Neat stitches and a flawless finish." },
          { name: "Knotless braids", description: "Clean parts and neat finishing." },
          { name: "Men's braids and cornrows", description: "Sharp, clean styles for men." },
          { name: "Kids braids", description: "Pretty braids for little ones." },
        ],
      },
      {
        title: "Sew ins and installations",
        items: [
          { name: "Sew ins", description: "Professional sew in services." },
          { name: "Installations", description: "Professional hair installations." },
        ],
      },
    ],
    footnote: "A deposit is required to book. Deposits are not refundable.",
  },

  gallery: {
    title: "Recent braids",
    items: [
      { src: "/images/post-4.jpg", width: 640, height: 1136, alt: "Long braids from the back", caption: "Long braids", href: "https://www.instagram.com/p/Dg46_2RvH25/" },
      { src: "/images/post-10.jpg", width: 1320, height: 2347, alt: "Long curly braids", caption: "Curly braids", href: "https://www.instagram.com/p/DguvvBSP2sZ/" },
      { src: "/images/post-2.jpg", width: 1320, height: 2347, alt: "Men's cornrows", caption: "Men's cornrows", href: "https://www.instagram.com/p/Dg-Y90yv58W/" },
      { src: "/images/post-9.jpg", width: 1320, height: 2347, alt: "Colourful braids styled up", caption: "Colourful braids", href: "https://www.instagram.com/p/Dgz4ueqv4Be/" },
      { src: "/images/post-6.jpg", width: 1320, height: 2347, alt: "Stitch braids", caption: "Stitch braids", href: "https://www.instagram.com/p/Dg46Btov37A/" },
      { src: "/images/post-7.jpg", width: 640, height: 1136, alt: "Kids braids in progress", caption: "Kids braids", href: "https://www.instagram.com/p/Dg2ilKXPLg-/" },
      { src: "/images/post-1.jpg", width: 1320, height: 2347, alt: "Men's braids in progress", caption: "Men's braids", href: "https://www.instagram.com/p/DhBy-OVPuBR/" },
      { src: "/images/post-5.jpg", width: 1320, height: 2347, alt: "Knotless braids in progress", caption: "Knotless braids", href: "https://www.instagram.com/p/Dg46h8qPqjO/" },
    ],
  },

  reels: { items: [] },

  instagram: {
    handle: "queenshair.official",
    embeds: ["https://www.instagram.com/p/Dg71T0rPyoB/", "https://www.instagram.com/p/Dg46h8qPqjO/", "https://www.instagram.com/p/DhBy-OVPuBR/"],
  },

  order: {
    label: "How to book",
    title: "Book your appointment",
    intro: "Open for booking. Call 437-669-4301 or send a DM to book your appointment.",
    headerCtaLabel: "Book",
    dmMessage: "Hi Queen's Hair Braiding! I would like to book an appointment.\nPreferred date:\nStyle:\nHair length:",
    links: [
      { label: "Call 437-669-4301", href: "tel:+14376694301" },
      { label: "DM to book", href: "https://ig.me/m/queenshair.official" },
    ],
    note: "A deposit is required to book. Deposits are not refundable.",
  },

  reviews: { items: [] },

  faq: [
    { q: "How do I book?", a: "Call 437-669-4301 or send a DM to book your appointment." },
    { q: "Is a deposit required?", a: "Yes, a deposit is required to book, and deposits are not refundable." },
    { q: "What services do you offer?", a: "Cornrows, stitch braids, knotless braids, men's braids, kids braids, sew ins and installations." },
    { q: "Where are you located?", a: "Toronto, ON. Message us for location details when you book." },
  ],

  contact: {
    title: "Contact",
    area: "Toronto, ON",
    phone: "437-669-4301",
    socials: [
    ],
  },

  seo: {
    title: "Queen's Hair Braiding | African hair braiding in Toronto",
    description: "Toronto braiding salon for cornrows, stitch braids, knotless braids, men's and kids braids, sew ins and installations. Call 437-669-4301 or DM to book.",
    keywords: ["Toronto hair braiding", "African hair braiding Toronto", "knotless braids Toronto", "kids braids Toronto"],
    ogPhoto: "/images/og-photo.jpg",
  },
};
