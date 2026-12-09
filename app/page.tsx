import { faq } from "@/lib/content";
import { Hero } from "@/components/hero";
import { Principles } from "@/components/principles";
import { CinematicBand } from "@/components/cinematic-band";
import { About } from "@/components/about";
import { Capabilities } from "@/components/capabilities";
import { Industries } from "@/components/industries";
import { Methodology } from "@/components/methodology";
import { WhyCreativa } from "@/components/why-creativa";
import { Marquee } from "@/components/marquee";
import { BookingSection } from "@/components/booking-section";
import { Faq } from "@/components/faq";
import { ContactSection } from "@/components/contact-section";

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.items.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: { "@type": "Answer", text: item.a },
  })),
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <Principles />
      <CinematicBand />
      <About />
      <Capabilities />
      <Industries />
      <Methodology />
      <WhyCreativa />
      <Marquee />
      <BookingSection />
      <Faq />
      <ContactSection />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
    </>
  );
}
