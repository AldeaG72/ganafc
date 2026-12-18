import Link from "next/link";
import Icon from "./Icon";
import { Reveal, Stagger, StaggerItem } from "./Motion";

// Fapte din biografiile echipei (lib/team.ts).
const credentials = [
  { title: "Experți contabili CECCAR", text: "Doi parteneri experți contabili, cu master la ASE București și peste șapte ani de experiență." },
  { title: "Avocat în Baroul București", text: "Din 2019, specializată în drept corporativ." },
  { title: "Salarizare la scară mare", text: "Experiență în payroll pentru companii cu peste 1000 de angajați." },
  { title: "Sisteme ERP", text: "Experiență în implementarea SAP FI/CO și în procese digitale." },
];

const values = [
  { title: "Integritate", text: "Transparență totală în tot ce facem." },
  { title: "Precizie", text: "Fiecare cifră contează și este verificată." },
  { title: "Parteneriat", text: "Creștem împreună cu clienții noștri." },
];

export default function About() {
  return (
    <section id="despre" className="bg-white py-20 sm:py-28">
      <div className="container-x grid gap-12 lg:grid-cols-2 lg:items-center">
        <Reveal className="relative" direction="right">
          <div className="rounded-2xl bg-navy-900 p-6 text-white shadow-xl sm:p-8">
            <p className="font-serif text-xl font-semibold text-gold-400">Pregătirea echipei</p>
            <ul className="mt-6 grid gap-5 sm:grid-cols-2">
              {credentials.map((c) => (
                <li key={c.title} className="border-l-2 border-gold-500 pl-4">
                  <p className="font-semibold">{c.title}</p>
                  <p className="mt-1 text-sm leading-relaxed text-white/70">{c.text}</p>
                </li>
              ))}
            </ul>
            <Link href="/echipa" className="mt-7 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-gold-300 hover:text-gold-400">
              Cunoaște echipa <Icon name="arrow" className="h-4 w-4" />
            </Link>
          </div>
        </Reveal>

        <Reveal direction="left" delay={0.1}>
          <p className="eyebrow">Despre noi</p>
          <h2 className="section-title">Rigoare, transparență și o abordare personală</h2>
          <div className="mt-6 space-y-4 leading-relaxed text-navy-700/85">
            <p>
              GANA F&amp;A (Finance &amp; Accounting) este o firmă de contabilitate și consultanță fiscală care
              sprijină antreprenorii și companiile din România să își administreze corect și eficient finanțele.
            </p>
            <p>
              Suntem o firmă nou înființată, construită pe ideea că fiecare client merită atenție reală, explicații
              pe înțeles și servicii făcute cu grijă. Ne adresăm firmelor de toate dimensiunile — de la start-up-uri
              și PFA-uri până la companii în creștere.
            </p>
          </div>
          <Stagger className="mt-8 grid gap-4 sm:grid-cols-3">
            {values.map((v) => (
              <StaggerItem key={v.title} className="rounded-xl border border-navy-900/10 bg-cream p-4 transition duration-300 hover:-translate-y-1 hover:border-gold-500/50 hover:shadow-md">
                <p className="font-semibold text-navy-900">{v.title}</p>
                <p className="mt-1 text-sm text-navy-700/75">{v.text}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </Reveal>
      </div>
    </section>
  );
}
