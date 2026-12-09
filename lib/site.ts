export const site = {
  name: "Creativa Labs",
  legalName: "Creativa Labs",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://creativalabs.vercel.app",
  email: "creativalabs.ai@gmail.com",
  website: "creativalabs.vercel.app",
  location: "India · Working with businesses globally.",
  description:
    "Creativa Labs is an AI-first technology company engineering bespoke intelligent solutions for businesses across industries.",
  tagline: "Engineering Intelligence. Accelerating Possibilities.",
  socials: {
    linkedin: process.env.NEXT_PUBLIC_LINKEDIN_URL ?? "",
    github: process.env.NEXT_PUBLIC_GITHUB_URL ?? "",
  },
};

export const navLinks = [
  { label: "About", href: "/#about" },
  { label: "Capabilities", href: "/#capabilities" },
  { label: "Industries", href: "/#industries" },
  { label: "Process", href: "/#method" },
  { label: "Why Creativa", href: "/#why" },
  { label: "FAQ", href: "/#faq" },
];

export const sectionIds = navLinks.map((link) => link.href.split("#")[1]);
