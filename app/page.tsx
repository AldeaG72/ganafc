import type { Metadata } from "next";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import WhyUs from "@/components/WhyUs";
import About from "@/components/About";
import Team from "@/components/Team";
import Contact from "@/components/Contact";
import HowWeWork from "@/components/HowWeWork";
import Faq from "@/components/Faq";
import { homeFaq } from "@/lib/faq";
import { site, social } from "@/lib/site";
import { memberSlug, team } from "@/lib/team";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

// Date structurate pentru Google: cine este firma și cum se mai numește.
const organization = {
  "@context": "https://schema.org",
  "@type": "AccountingService",
  name: site.name,
  alternateName: [site.fullName, "GANA Accounting"],
  legalName: site.company.name,
  taxID: site.company.cui,
  address: { "@type": "PostalAddress", ...site.company.postalAddress },
  url: site.url,
  logo: `${site.url}/logo-gana.png`,
  image: `${site.url}/opengraph-image.png`,
  telephone: site.phone.replace(/\s/g, ""),
  email: site.email,
  areaServed: [
    { "@type": "City", name: "București" },
    { "@type": "Country", name: "România" },
  ],
  foundingDate: "2026-12-09",
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
    opens: "09:00",
    closes: "18:00",
  },
  knowsLanguage: "ro",
  sameAs: social.map((s) => s.href),
  employee: team.map((m) => ({ "@type": "Person", "@id": `${site.url}/echipa#${memberSlug(m.name)}`, name: m.name, jobTitle: m.role.replace(" | ", ", ") })),
};

const faqPage = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: homeFaq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify([organization, faqPage]) }} />
      <Hero />
      <Services />
      <WhyUs />
      <HowWeWork />
      <About />
      <Team />
      <Faq />
      <Contact />
    </>
  );
}
