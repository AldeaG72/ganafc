import { Fragment } from "react";
import Link from "next/link";
import Icon from "./Icon";

// Fapte verificabile despre echipă (din biografiile din lib/team.ts).
const facts = [
  "Experți contabili, membri CECCAR",
  "Avocat în Baroul București pentru partea juridică",
  "Experiență în salarizare pentru companii cu peste 1000 de angajați",
  "Firme și PFA-uri din toată țara, cu documente trimise online",
];

const lines = [
  { text: "Cifre în ordine.", className: "" },
  { text: "Decizii sigure.", className: "text-gold-400" },
];

// Animațiile sunt doar CSS și rulează o singură dată, la încărcare; textul există în HTML și fără JavaScript.
export default function Hero() {
  let wordIndex = 0;

  return (
    <section id="acasa" className="relative overflow-hidden bg-navy-900 text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)",
          backgroundSize: "56px 56px",
          maskImage: "radial-gradient(ellipse at 60% 40%, black 30%, transparent 75%)",
          WebkitMaskImage: "radial-gradient(ellipse at 60% 40%, black 30%, transparent 75%)",
        }}
      />
      <div aria-hidden="true" className="pointer-events-none absolute -right-32 -top-40 h-[30rem] w-[30rem] rounded-full bg-gold-500/15 blur-3xl" />
      <div aria-hidden="true" className="pointer-events-none absolute -bottom-40 left-[-8rem] h-[26rem] w-[26rem] rounded-full bg-navy-700/60 blur-3xl" />

      <div className="container-x relative grid items-center gap-10 py-16 sm:py-24 lg:grid-cols-[1.2fr_1fr] lg:gap-12">
        <div>
          <h1 className="track-in text-xs font-semibold uppercase leading-relaxed tracking-[0.25em] text-gold-400">
            Contabilitate și consultanță fiscală pentru firme
          </h1>

          <p className="mt-5 font-serif text-4xl font-semibold leading-tight sm:text-5xl lg:text-6xl">
            {lines.map((line) => (
              <span key={line.text} className={`block ${line.className}`}>
                {line.text.split(" ").map((word) => {
                  const i = wordIndex++;
                  return (
                    <Fragment key={word + i}>
                      <span className="inline-block overflow-hidden pb-1 align-bottom">
                        <span className="word-rise" style={{ animationDelay: `${0.15 + i * 0.08}s` }}>
                          {word}
                        </span>
                      </span>{" "}
                    </Fragment>
                  );
                })}
              </span>
            ))}
          </p>

          <div aria-hidden="true" className="fade-up mt-6 h-px w-40 bg-gradient-to-r from-gold-400 to-transparent" style={{ animationDelay: "0.5s" }} />

          <p className="fade-up mt-6 max-w-xl text-lg leading-relaxed text-white/75" style={{ animationDelay: "0.55s" }}>
            Contabilitate, consultanță fiscală, resurse umane și salarizare pentru firme și PFA-uri care vor să
            crească fără griji administrative.
          </p>

          <div className="fade-up mt-9 flex flex-col gap-3 sm:flex-row" style={{ animationDelay: "0.65s" }}>
            <Link href="/solicita-oferta" className="btn-gold group">
              Solicită ofertă
              <Icon name="arrow" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link href="/#servicii" className="btn-outline">
              Serviciile noastre
            </Link>
          </div>
        </div>

        <div
          className="fade-up rounded-2xl border border-white/10 bg-white/5 p-6 shadow-2xl shadow-navy-950/40 sm:p-8"
          style={{ animationDelay: "0.4s" }}
        >
          <p className="font-serif text-xl font-semibold text-gold-400">Cine se ocupă de firma ta</p>
          <ul className="mt-5 space-y-3 text-sm text-white/80">
            {facts.map((t) => (
              <li key={t} className="flex items-start gap-3">
                <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-gold-500/20 text-gold-400">
                  <Icon name="check" className="h-3.5 w-3.5" />
                </span>
                {t}
              </li>
            ))}
          </ul>
          <Link href="/echipa" className="mt-6 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-gold-300 hover:text-gold-400">
            Cunoaște echipa
            <Icon name="arrow" className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
