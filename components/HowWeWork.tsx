import Link from "next/link";
import Icon from "./Icon";
import { Reveal, Stagger, StaggerItem } from "./Motion";
import { workSteps } from "@/lib/service-pages";

export default function HowWeWork() {
  return (
    <section className="py-20 sm:py-28">
      <div className="container-x">
        <Reveal className="max-w-2xl">
          <p className="eyebrow">Cum lucrăm</p>
          <h2 className="section-title">De la prima discuție la colaborarea lunară</h2>
        </Reveal>
        <Stagger className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {workSteps.map((step, i) => (
            <StaggerItem key={step.title} className="rounded-2xl bg-white p-6 ring-1 ring-navy-900/5">
              <span className="grid h-9 w-9 place-items-center rounded-full bg-gold-500 text-sm font-bold text-navy-950">{i + 1}</span>
              <h3 className="mt-4 font-semibold text-navy-900">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-navy-700/80">{step.text}</p>
            </StaggerItem>
          ))}
        </Stagger>
        <Link href="/solicita-oferta" className="btn-gold mt-10">
          Începe cu pasul 1 <Icon name="arrow" className="h-4 w-4" />
        </Link>
      </div>
    </section>
  );
}
