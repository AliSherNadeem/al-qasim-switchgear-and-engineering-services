import { products } from "@/lib/products";

export type SiteAddress = {
  label: string;
  text: string;
  postal: {
    streetAddress: string;
    addressLocality: string;
    addressRegion: string;
  };
  map?: {
    href: string;
    embedSrc: string;
  };
};

const addresses: SiteAddress[] = [
  {
    label: "Head Office and Factory",
    text: "Jamia Bus Stop, Defence Rd, Sherwani Town, Lahore.",
    postal: {
      streetAddress: "Jamia Bus Stop, Defence Road, Sherwani Town",
      addressLocality: "Lahore",
      addressRegion: "Punjab",
    },
    map: {
      href: "https://www.google.com/maps?q=31.427927,74.3385287&z=17&hl=en",
      embedSrc:
        "https://www.google.com/maps?q=31.427927,74.3385287&z=17&hl=en&output=embed",
    },
  },
  {
    label: "Shorkot Office",
    text: "Multan road opposite to Bloom park society, Shorkot City, District Jhang.",
    postal: {
      streetAddress: "Multan Road, opposite Bloom Park Society",
      addressLocality: "Shorkot City",
      addressRegion: "Jhang",
    },
  },
];

// Set NEXT_PUBLIC_SITE_URL to the real production domain when deploying.
export const siteConfig = {
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  name: "Al-Qasim Switch Gear Manufacturing and Engineering Services",
  nameLines: [
    "Al-Qasim Switch Gear",
    "Manufacturing and",
    "Engineering Services",
  ] as const,
  description:
    "Al-Qasim Switch Gear Manufacturing and Engineering Services designs and manufactures reliable switchgear and electrical engineering solutions for industrial and commercial projects.",
  ogImage: {
    url: "/images/about-us.jpg",
    width: 7008,
    height: 4672,
    alt: "Inside an Al-Qasim Switch Gear control panel, showing wiring and control components",
  },
  phone: {
    display: "0319 1247525",
    href: "tel:+923191247525",
  },
  email: {
    display: "qasimswitchgear@gmail.com",
    href: "mailto:qasimswitchgear@gmail.com",
  },
  website: {
    display: "www.alqasimswitchgears.com",
    href: "https://www.alqasimswitchgears.com",
  },
  addresses,
  ceo: {
    title: "CEO",
    name: "Engineer Sarfraz Ahmad",
    phone: {
      display: "0319 1247525",
      href: "tel:+923191247525",
    },
  },
  director: {
    title: "Director",
    name: "Engineer Adnan Ashraf",
    phone: {
      display: "0301 4155070",
      href: "tel:+923014155070",
    },
  },
  social: {
    facebook: "https://www.facebook.com/profile.php?id=61563219915037",
    instagram:
      "https://www.instagram.com/sarfraz320p1674?utm_source=qr&igsh=MTk3bGhjdHJ6bGxlMA==",
    whatsapp: "https://wa.me/923191247525",
    tiktok: "https://vm.tiktok.com/ZS9h8Hod6VQon-RsFfX/",
  },
} as const;

export type NavItem = {
  label: string;
  href: string;
};

export const navItems: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Products", href: "/products" },
  { label: "Contact Us", href: "/contact" },
];

// Items without a real page yet use "#" as a static placeholder href,
// per instruction not to create new routes for these until content exists.
export const footerNav = {
  links: [
    { label: "Home", href: "/" },
    { label: "About Us", href: "/about" },
    { label: "Vision / Mission / Quality Policy", href: "/#mission-vision" },
    { label: "Valuable Clients", href: "/#clients" },
    { label: "Certification", href: "#" },
    { label: "Contact Us", href: "/contact" },
  ] satisfies NavItem[],
  products: products.map((product) => ({
    label: product.name,
    href: `/products/${product.slug}`,
  })) satisfies NavItem[],
} as const;
