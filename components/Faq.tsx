import { Reveal } from "./Motion";
import { homeFaq } from "@/lib/faq";

export default function Faq() {
  return (
    <section id="intrebari" className="bg-white py-20 sm:py-28">
      <div className="container-x max-w-3xl">
        <Reveal className="text-center">
          <p className="eyebrow">Întrebări frecvente</p>
          <h2 className="section-title">Ce ne întreabă des antreprenorii</h2>
        </Reveal>
        <div className="mt-10 divide-y divide-navy-900/10 rounded-2xl border border-navy-900/10 bg-cream">
          {homeFaq.map((item) => (
            <details key={item.q} className="group p-6 [&_summary::-webkit-details-marker]:hidden">
              <summary className="flex cursor-pointer list-none items-start justify-between gap-4 font-semibold text-navy-900">
                {item.q}
                <span className="mt-0.5 text-xl leading-none text-gold-600 transition group-open:rotate-45" aria-hidden="true">+</span>
              </summary>
              <p className="mt-3 leading-relaxed text-navy-700/85">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
