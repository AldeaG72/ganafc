import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Icon from "@/components/Icon";
import { memberSlug, team } from "@/lib/team";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Echipa – experți contabili CECCAR, avocat și specialist HR",
  description:
    "Cunoaște echipa GANA F&A: experți contabili membri CECCAR, avocat în Baroul București și specialist în resurse umane și salarizare.",
  alternates: { canonical: "/echipa" },
  openGraph: { url: "/echipa", title: `Echipa ${site.name}` },
};

const people = team.map((m) => ({
  "@type": "Person",
  "@id": `${site.url}/echipa#${memberSlug(m.name)}`,
  name: m.name,
  jobTitle: m.role.replace(" | ", ", "),
  image: `${site.url}${m.photo}`,
  description: m.bio?.join(" "),
  worksFor: { "@type": "AccountingService", name: site.name, url: site.url },
}));

const structuredData = [
  ...people.map((p) => ({ "@context": "https://schema.org", ...p })),
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Acasă", item: site.url },
      { "@type": "ListItem", position: 2, name: "Echipa", item: `${site.url}/echipa` },
    ],
  },
];

export default function EchipaPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />

      <section className="bg-navy-900 py-14 text-white sm:py-20">
        <div className="container-x">
          <nav aria-label="Navigare ierarhică" className="text-xs text-white/60">
            <ol className="flex flex-wrap items-center gap-1.5">
              <li>
                <Link href="/" className="hover:text-gold-300">Acasă</Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-white/90">Echipa</li>
            </ol>
          </nav>
          <h1 className="fade-up mt-8 max-w-3xl font-serif text-3xl font-semibold leading-tight sm:text-5xl">
            Echipa GANA F&amp;A
          </h1>
          <p className="fade-up mt-5 max-w-2xl text-lg leading-relaxed text-white/75" style={{ animationDelay: "0.1s" }}>
            Experți contabili membri CECCAR, un avocat și un specialist în resurse umane și salarizare. Oamenii
            care se ocupă direct de firma ta.
          </p>
        </div>
      </section>

      <section className="py-14 sm:py-20">
        <div className="container-x mx-auto grid max-w-5xl gap-6 sm:gap-8">
          {team.map((m) => {
            const [title, ...rest] = m.role.split("|").map((s) => s.trim());
            return (
              <article
                key={m.name}
                id={memberSlug(m.name)}
                className="flex scroll-mt-24 flex-col gap-6 rounded-2xl bg-white p-5 ring-1 ring-navy-900/5 sm:flex-row sm:items-start sm:p-7"
              >
                <div className="mx-auto w-full max-w-[260px] shrink-0 overflow-hidden rounded-xl shadow-md sm:mx-0 sm:w-48 lg:w-56">
                  <Image
                    src={m.photo}
                    alt={`${m.name} – ${m.role}`}
                    width={480}
                    height={600}
                    sizes="(min-width: 1024px) 224px, (min-width: 640px) 192px, 260px"
                    className="aspect-[4/5] w-full object-cover"
                  />
                </div>
                <div className="min-w-0">
                  <h2 className="font-serif text-2xl font-semibold text-navy-900">{m.name}</h2>
                  <p className="mt-1.5 text-xs font-semibold uppercase tracking-wider text-gold-600">
                    {title}
                    {rest.length > 0 && (
                      <span className="font-normal normal-case tracking-normal text-navy-700/75"> · {rest.join(" · ")}</span>
                    )}
                  </p>
                  <span className="mt-4 block h-0.5 w-10 bg-gold-500" />
                  {m.bio?.map((p) => (
                    <p key={p} className="mt-4 text-[15px] leading-relaxed text-navy-700/85">
                      {p}
                    </p>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="pb-20 sm:pb-28">
        <div className="container-x mx-auto max-w-5xl">
          <div className="flex flex-col items-start justify-between gap-5 rounded-2xl bg-navy-900 p-8 text-white sm:flex-row sm:items-center">
            <div>
              <h2 className="font-serif text-2xl font-semibold">Vrei să lucrăm împreună?</h2>
              <p className="mt-2 text-sm text-white/70">Spune-ne de ce are nevoie firma ta și primești o ofertă în cel mult o zi lucrătoare.</p>
            </div>
            <Link href="/solicita-oferta" className="btn-gold shrink-0">
              Solicită ofertă <Icon name="arrow" className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
