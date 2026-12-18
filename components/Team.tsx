import Image from "next/image";
import Link from "next/link";
import Icon from "./Icon";
import { Reveal, Stagger, StaggerItem } from "./Motion";
import { memberSlug, team } from "@/lib/team";

// Varianta scurtă pentru pagina principală; biografiile complete sunt pe /echipa.
export default function Team() {
  return (
    <section id="echipa" className="py-20 sm:py-28">
      <div className="container-x">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="eyebrow">Echipa</p>
          <h2 className="section-title">Echipa GANA F&amp;A</h2>
          <p className="mt-4 leading-relaxed text-navy-700/85">
            Oamenii care se ocupă de contabilitatea, fiscalitatea, resursele umane și salarizarea firmei tale.
          </p>
        </Reveal>

        <Stagger className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {team.map((m) => {
            const [title, ...rest] = m.role.split("|").map((s) => s.trim());
            return (
              <StaggerItem key={m.name} className="h-full">
                <Link
                  href={`/echipa#${memberSlug(m.name)}`}
                  className="group flex h-full flex-col overflow-hidden rounded-2xl bg-white ring-1 ring-navy-900/5 transition hover:shadow-lg"
                >
                  <Image
                    src={m.photo}
                    alt={`${m.name} – ${m.role}`}
                    width={480}
                    height={600}
                    sizes="(min-width: 1024px) 270px, (min-width: 640px) 45vw, 90vw"
                    className="aspect-[4/5] w-full object-cover"
                  />
                  <div className="flex flex-1 flex-col p-5">
                    <h3 className="font-serif text-xl font-semibold text-navy-900">{m.name}</h3>
                    <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-gold-600">{title}</p>
                    {rest.length > 0 && <p className="mt-0.5 text-sm text-navy-700/75">{rest.join(" · ")}</p>}
                    <span className="mt-auto inline-flex items-center gap-1.5 pt-4 text-sm font-semibold text-navy-900 group-hover:text-gold-600">
                      Citește mai mult
                      <Icon name="arrow" className="h-4 w-4 transition group-hover:translate-x-1" />
                    </span>
                  </div>
                </Link>
              </StaggerItem>
            );
          })}
        </Stagger>

        <div className="mt-10 text-center">
          <Link href="/echipa" className="inline-flex min-h-11 items-center gap-2 font-semibold text-navy-900 hover:text-gold-600">
            Vezi toată echipa <Icon name="arrow" className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
