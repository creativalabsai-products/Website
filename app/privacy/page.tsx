import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How Creativa Labs collects, uses and protects the information you share through creativalabs.vercel.app.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <LegalPage
      label="Legal · Privacy"
      title="Privacy Policy."
      updated="Last updated · 9 December 2026"
      intro={`Creativa Labs respects your privacy. This policy explains what information we collect through ${site.website}, why we collect it and how it is handled. It applies to this website and to enquiries submitted through it.`}
      sections={[
        {
          title: "Information you provide",
          paragraphs: [
            "When you submit a consultation request or a project enquiry, we collect the details you choose to share. This typically includes your name, work email address, company or organisation, industry, preferred meeting date and time, meeting purpose and a description of your requirements.",
            `We also receive the contents of any email you send to ${site.email}.`,
          ],
        },
        {
          title: "Information collected automatically",
          paragraphs: [
            "Our hosting infrastructure may process limited technical information needed to serve the website securely, such as request timestamps, general device information and approximate region. We do not use advertising trackers on this site.",
            "The website does not set non-essential cookies. Theme, motion and accessibility preferences are handled locally in your browser.",
          ],
        },
        {
          title: "How we use information",
          bullets: [
            "To respond to your enquiry and arrange requested consultations.",
            "To understand your requirements and prepare relevant follow-up.",
            "To operate, secure and improve the website.",
            "To meet legal, accounting or regulatory obligations where applicable.",
          ],
          paragraphs: [
            "We do not sell your personal information, and we do not use enquiry details for unrelated marketing.",
          ],
        },
        {
          title: "Sharing and processors",
          paragraphs: [
            "Enquiries are delivered to our team through an email delivery provider, and the website is hosted on third-party infrastructure. These providers process information on our behalf and only for the purposes described in this policy.",
            "We may disclose information where required by law, or where necessary to protect our rights, users or the integrity of our services.",
          ],
        },
        {
          title: "Data retention",
          paragraphs: [
            "We keep enquiry information only for as long as needed to respond, evaluate and follow up on the request, or as required by law. When information is no longer needed, we delete or anonymise it.",
          ],
        },
        {
          title: "Security",
          paragraphs: [
            "We apply reasonable technical and organisational measures to protect the information you share, including encrypted transport for website traffic and access restricted to team members who need it. No method of transmission or storage is entirely secure, so we cannot guarantee absolute security.",
          ],
        },
        {
          title: "Your rights",
          paragraphs: [
            `Depending on where you are located, you may have rights to access, correct, delete or restrict the use of your personal information, or to object to certain processing. To exercise a right, contact us at ${site.email}. We will respond in accordance with applicable law.`,
          ],
        },
        {
          title: "Changes to this policy",
          paragraphs: [
            "We may update this policy as our website or services evolve. Material changes will be reflected by a new update date on this page.",
          ],
        },
        {
          title: "Contact",
          paragraphs: [
            `Questions about this policy or your information can be sent to ${site.email}.`,
            "Creativa Labs · India · Working with businesses globally.",
          ],
        },
      ]}
    />
  );
}
