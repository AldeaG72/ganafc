import type { Metadata } from "next";
import Link from "next/link";
import LegalPage from "@/components/LegalPage";
import CookieSettingsLink from "@/components/CookieSettingsLink";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  alternates: { canonical: "/politica-cookies" },
  title: "Politica de cookie-uri",
  description: "Ce cookie-uri folosește site-ul GANA F&A, de ce și cum îți poți retrage acordul.",
};

export default function PoliticaCookies() {
  return (
    <LegalPage eyebrow="Informații legale" title="Politica de cookie-uri" updated="18 decembrie 2026">
      <p>
        Această pagină explică ce cookie-uri și tehnologii similare folosește site-ul{" "}
        <Link href="/">ganaaccounting.ro</Link>, operat de {site.company.name}, și cum îți poți controla
        alegerea.
      </p>

      <h2>1. Ce sunt cookie-urile</h2>
      <p>
        Cookie-urile sunt fișiere mici salvate de browser pe dispozitivul tău când vizitezi un site. Ele permit
        site-ului să rețină anumite informații, de exemplu dacă ai acceptat statisticile.
      </p>

      <h2>2. Ce folosim</h2>
      <ul>
        <li>
          <strong>Strict necesare (fără acord):</strong> alegerea ta despre cookie-uri este păstrată în browser
          (localStorage, cheia „gana-consent”), ca să nu te întrebăm la fiecare vizită. Nu identifică persoana.
        </li>
        <li>
          <strong>Statistică – Google Analytics 4 (doar cu acordul tău):</strong> cookie-ul <code>_ga</code>{" "}
          (deosebește vizitatorii, durată 2 ani) și <code>_ga_&lt;ID&gt;</code> (păstrează sesiunea, durată 2 ani).
          Furnizor: Google Ireland Ltd. Le folosim ca să vedem câte persoane vizitează site-ul, din ce surse vin,
          ce pagini citesc și câte ne contactează prin formular, telefon, WhatsApp sau email. Adresa IP este
          anonimizată.
        </li>
        <li>
          <strong>Statistică anonimă – Vercel Web Analytics:</strong> nu folosește cookie-uri și nu identifică
          vizitatorii; numără doar vizitele, agregat.
        </li>
        <li>
          <strong>Harta Google Maps:</strong> se încarcă doar dacă apeși „Afișează harta”. În acel moment, Google
          poate seta cookie-uri proprii, conform politicii Google.
        </li>
      </ul>
      <p>Nu folosim cookie-uri de publicitate sau de remarketing.</p>

      <h2>3. Cum îți schimbi alegerea</h2>
      <p>
        Îți poți da sau retrage oricând acordul pentru statistici din{" "}
        <CookieSettingsLink className="font-medium text-navy-900 underline decoration-gold-500 underline-offset-2" />{" "}
        (linkul este și în subsolul fiecărei pagini). La retragere, ștergem cookie-urile Google Analytics. Poți
        șterge sau bloca oricând cookie-urile și din setările browserului.
      </p>

      <h2>4. Mai multe informații</h2>
      <p>
        Despre prelucrarea datelor personale află mai multe în{" "}
        <Link href="/politica-confidentialitate">Politica de confidențialitate</Link>. Pentru întrebări, ne
        poți scrie la <a href={`mailto:${site.email}`}>{site.email}</a>.
      </p>
    </LegalPage>
  );
}
