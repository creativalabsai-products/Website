import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "The terms that govern use of the Creativa Labs website and engagement enquiries.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <LegalPage
      label="Legal · Terms"
      title="Terms of Service."
      updated="Last updated · 9 December 2026"
      intro={`These terms govern your use of ${site.website}, operated by Creativa Labs. By using this website, you agree to them. If you do not agree, please do not use the site.`}
      sections={[
        {
          title: "Use of this website",
          paragraphs: [
            "You may use this website for lawful purposes and to learn about our capabilities or contact our team. You agree not to interfere with the site's operation, attempt unauthorised access, submit false or misleading information, or use the site in a way that harms others.",
          ],
        },
        {
          title: "Services and engagements",
          paragraphs: [
            "This website describes our approach and capabilities in general terms. Submitting a booking or enquiry does not create a client relationship or any obligation on either side.",
            "Any engagement with Creativa Labs is governed by a separate written agreement, proposal or statement of work signed by both parties. Those documents take precedence over anything described on this website.",
          ],
        },
        {
          title: "Intellectual property",
          paragraphs: [
            "The Creativa Labs name, logo, visual identity, copy, layout and other content on this website are owned by or licensed to Creativa Labs and are protected by applicable intellectual property laws.",
            "You may view and share links to this website. You may not reproduce, modify, distribute or use our branding or content for commercial purposes without prior written permission.",
          ],
        },
        {
          title: "Your submissions",
          paragraphs: [
            "When you send us information through the site or by email, you confirm that you have the right to share it and that it does not infringe the rights of any third party or contain unlawful material.",
            "Please do not send confidential or proprietary information before a confidentiality agreement is in place.",
          ],
        },
        {
          title: "Third-party links",
          paragraphs: [
            "This website may link to external sites, such as our professional profiles. Those sites are operated independently, and we are not responsible for their content or practices.",
          ],
        },
        {
          title: "Disclaimers",
          paragraphs: [
            "The website is provided on an “as is” and “as available” basis. We aim to keep information accurate and current, but we make no warranties that the site will be uninterrupted, error-free or complete, or that information on it is suitable for any particular purpose.",
            "Nothing on this website constitutes legal, financial or other professional advice.",
          ],
        },
        {
          title: "Limitation of liability",
          paragraphs: [
            "To the fullest extent permitted by law, Creativa Labs is not liable for indirect, incidental or consequential loss arising from your use of this website. Nothing in these terms excludes liability that cannot lawfully be excluded.",
          ],
        },
        {
          title: "Governing law",
          paragraphs: [
            "These terms are governed by the laws of India. Any dispute relating to this website is subject to the exclusive jurisdiction of the courts of India.",
          ],
        },
        {
          title: "Changes to these terms",
          paragraphs: [
            "We may update these terms from time to time. Continued use of the website after changes are published constitutes acceptance of the updated terms.",
          ],
        },
        {
          title: "Contact",
          paragraphs: [
            `Questions about these terms can be sent to ${site.email}.`,
            "Creativa Labs · India · Working with businesses globally.",
          ],
        },
      ]}
    />
  );
}
