import type { Metadata, Viewport } from "next";
import { Inter, Instrument_Serif, Space_Grotesk } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { site } from "@/lib/site";
import { Nav } from "@/components/nav";
import { Footer } from "@/components/footer";
import { SmoothScroll } from "@/components/smooth-scroll";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const grotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-grotesk",
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
});

const instrument = Instrument_Serif({
  subsets: ["latin"],
  variable: "--font-instrument",
  display: "swap",
  weight: "400",
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Creativa Labs — Engineering Intelligence. Accelerating Possibilities.",
    template: "%s · Creativa Labs",
  },
  description: site.description,
  applicationName: site.name,
  generator: "Next.js",
  keywords: [
    "Creativa Labs",
    "AI-first technology company",
    "bespoke AI solutions",
    "AI engineering India",
    "generative AI development",
    "intelligent automation",
    "custom software engineering",
    "data intelligence",
    "AI consulting",
  ],
  authors: [{ name: "Creativa Labs", url: site.url }],
  creator: "Creativa Labs",
  publisher: "Creativa Labs",
  alternates: { canonical: "/" },
  category: "technology",
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "/",
    siteName: "Creativa Labs",
    title: "Creativa Labs — Engineering Intelligence. Accelerating Possibilities.",
    description: site.description,
  },
  twitter: {
    card: "summary_large_image",
    title: "Creativa Labs — Engineering Intelligence.",
    description: site.description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#f8f1e7",
  colorScheme: "light",
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${site.url}/#organization`,
      name: site.name,
      legalName: site.legalName,
      url: site.url,
      logo: `${site.url}/brand/logo-black.png`,
      email: site.email,
      description: site.description,
      slogan: site.tagline,
      foundingLocation: { "@type": "Place", addressCountry: "IN" },
      address: { "@type": "PostalAddress", addressCountry: "IN" },
      areaServed: "Worldwide",
      knowsAbout: [
        "Artificial Intelligence",
        "Machine Learning",
        "Generative AI",
        "Autonomous Agents",
        "Intelligent Automation",
        "Custom Software Engineering",
        "Data Intelligence",
        "Cloud Infrastructure",
      ],
      sameAs: [site.socials.linkedin, site.socials.github].filter(Boolean),
    },
    {
      "@type": "WebSite",
      "@id": `${site.url}/#website`,
      url: site.url,
      name: site.name,
      description: site.description,
      publisher: { "@id": `${site.url}/#organization` },
      inLanguage: "en",
    },
  ],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} ${grotesk.variable} ${instrument.variable}`}>
      <body className="bg-cream text-ink antialiased">
        <noscript>
          <style>{`[style*="opacity: 0"]{opacity:1!important;transform:none!important}`}</style>
        </noscript>
        <a
          href="#main"
          className="fixed left-4 top-4 z-[100] -translate-y-24 rounded-full bg-wine px-5 py-3 text-sm text-cream transition-transform focus:translate-y-0"
        >
          Skip to content
        </a>
        <SmoothScroll />
        <Nav />
        <main id="main">{children}</main>
        <Footer />
        <Analytics />
        <div className="grain" aria-hidden />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </body>
    </html>
  );
}
