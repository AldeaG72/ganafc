import Link from "next/link";
import Icon from "./Icon";
import { site } from "@/lib/site";

// Bară fixă jos, doar pe telefon: sună, WhatsApp, ofertă.
export default function MobileBar() {
  const cls = "flex flex-1 flex-col items-center justify-center gap-0.5 py-2 text-[11px] font-semibold";
  return (
    <nav
      aria-label="Contact rapid"
      className="fixed inset-x-0 bottom-0 z-40 flex border-t border-white/10 bg-navy-900/95 text-white backdrop-blur md:hidden"
      style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
    >
      <a href={site.phoneHref} className={cls}>
        <Icon name="phone" className="h-5 w-5 text-gold-400" />
        Sună
      </a>
      <a href={site.whatsappHref} target="_blank" rel="noopener noreferrer" className={cls}>
        <svg className="h-5 w-5 text-gold-400" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.74 1.21c5.46 0 9.91-4.45 9.91-9.91S17.5 2 12.04 2zm5.8 14.03c-.24.68-1.42 1.3-1.95 1.35-.5.05-.97.23-3.27-.68-2.77-1.09-4.53-3.93-4.67-4.11-.13-.18-1.11-1.48-1.11-2.82 0-1.34.7-2 .95-2.27.25-.27.54-.34.72-.34h.52c.17 0 .39-.06.61.47.23.54.77 1.88.84 2.02.07.13.11.29.02.47-.09.18-.13.29-.27.45-.13.16-.28.35-.4.47-.13.13-.27.28-.12.55.16.27.7 1.15 1.5 1.86 1.03.92 1.9 1.2 2.17 1.34.27.13.43.11.59-.07.16-.18.68-.79.86-1.06.18-.27.36-.23.61-.14.25.09 1.59.75 1.86.88.27.14.45.2.52.32.07.11.07.66-.17 1.33z" />
        </svg>
        WhatsApp
      </a>
      <Link href="/solicita-oferta" className={`${cls} bg-gold-500 text-navy-950`}>
        <Icon name="mail" className="h-5 w-5" />
        Cere ofertă
      </Link>
    </nav>
  );
}
