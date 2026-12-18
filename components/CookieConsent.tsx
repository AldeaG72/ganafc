"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { OPEN_SETTINGS_EVENT, readConsent, saveConsent, track } from "@/lib/consent";
import { site } from "@/lib/site";

type W = Window & { dataLayer?: unknown[]; gtag?: (...a: unknown[]) => void };

// Google Analytics se încarcă DOAR după ce vizitatorul acceptă cookie-urile de statistică.
function loadGA(id: string) {
  const w = window as W;
  if (w.gtag) {
    w.gtag("consent", "update", { analytics_storage: "granted" });
    return;
  }
  w.dataLayer = w.dataLayer || [];
  w.gtag = function gtag() {
    // eslint-disable-next-line prefer-rest-params
    w.dataLayer!.push(arguments);
  };
  w.gtag("consent", "default", {
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
    analytics_storage: "granted",
  });
  w.gtag("js", new Date());
  w.gtag("config", id, { anonymize_ip: true });
  const s = document.createElement("script");
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`;
  document.head.appendChild(s);
}

// La retragerea acordului: GA nu mai trimite date și ștergem cookie-urile _ga.
function stopGA() {
  const w = window as W;
  w.gtag?.("consent", "update", { analytics_storage: "denied" });
  const host = location.hostname.replace(/^www\./, "");
  for (const c of document.cookie.split(";")) {
    const name = c.split("=")[0].trim();
    if (name.startsWith("_ga")) {
      for (const domain of ["", `; domain=${host}`, `; domain=.${host}`]) {
        document.cookie = `${name}=; Max-Age=0; path=/${domain}`;
      }
    }
  }
}

export default function CookieConsent() {
  const gaId = site.gaId;
  const [open, setOpen] = useState(false);
  const [details, setDetails] = useState(false);
  const [analytics, setAnalytics] = useState(false);

  const apply = useCallback(
    (ok: boolean) => {
      if (!gaId) return;
      if (ok) loadGA(gaId);
      else stopGA();
    },
    [gaId],
  );

  useEffect(() => {
    if (!gaId) return;
    const c = readConsent();
    if (c) {
      setAnalytics(c.analytics);
      apply(c.analytics);
    } else {
      setOpen(true);
    }
    const onOpen = () => {
      setAnalytics(readConsent()?.analytics ?? false);
      setDetails(true);
      setOpen(true);
    };
    window.addEventListener(OPEN_SETTINGS_EVENT, onOpen);
    return () => window.removeEventListener(OPEN_SETTINGS_EVENT, onOpen);
  }, [gaId, apply]);

  // Măsurăm contactările: apel, WhatsApp, email (doar dacă GA e activ).
  useEffect(() => {
    if (!gaId) return;
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest("a");
      if (!a) return;
      const href = a.getAttribute("href") || "";
      if (href.startsWith("tel:")) track("click_telefon");
      else if (href.includes("wa.me")) track("click_whatsapp");
      else if (href.startsWith("mailto:") || href.includes("mail.google.com") || href.includes("outlook.live.com"))
        track("click_email");
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, [gaId]);

  if (!gaId || !open) return null;

  const decide = (ok: boolean) => {
    saveConsent(ok);
    setAnalytics(ok);
    apply(ok);
    setOpen(false);
    setDetails(false);
  };

  return (
    <div
      role="dialog"
      aria-modal="false"
      aria-labelledby="cookie-title"
      className="fixed inset-x-0 bottom-[calc(56px+env(safe-area-inset-bottom))] z-50 p-3 md:bottom-0 md:p-5"
    >
      <div className="mx-auto max-w-3xl rounded-2xl border border-navy-900/10 bg-white p-5 text-navy-900 shadow-2xl shadow-navy-950/25 sm:p-6">
        <h2 id="cookie-title" className="font-serif text-lg font-semibold">
          Cookie-uri pe {site.name}
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-navy-700/85">
          Folosim cookie-uri Google Analytics ca să înțelegem cum este folosit site-ul (de exemplu, de unde vin
          vizitatorii și câți ne contactează). Le activăm doar cu acordul tău. Nu folosim cookie-uri de publicitate.{" "}
          <Link href="/politica-cookies" className="font-medium underline decoration-gold-500 underline-offset-2">
            Politica de cookie-uri
          </Link>
        </p>

        {details && (
          <div className="mt-4 space-y-3 rounded-xl bg-cream p-4 text-sm">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-semibold">Strict necesare</p>
                <p className="text-navy-700/75">Păstrează alegerea ta despre cookie-uri. Mereu active.</p>
              </div>
              <span className="shrink-0 text-xs font-semibold text-navy-700/60">Mereu active</span>
            </div>
            <label className="flex cursor-pointer items-start justify-between gap-4">
              <span>
                <span className="block font-semibold">Statistică (Google Analytics)</span>
                <span className="text-navy-700/75">Vizite, pagini văzute, sursa vizitelor, contactări.</span>
              </span>
              <input
                type="checkbox"
                checked={analytics}
                onChange={(e) => setAnalytics(e.target.checked)}
                className="mt-1 h-5 w-5 shrink-0 accent-gold-500"
              />
            </label>
          </div>
        )}

        <div className="mt-5 flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center">
          <button type="button" onClick={() => decide(true)} className="btn-gold min-h-11">
            Accept toate
          </button>
          <button
            type="button"
            onClick={() => decide(false)}
            className="inline-flex min-h-11 items-center justify-center rounded-full border border-navy-900/20 px-6 text-sm font-semibold text-navy-900 transition hover:border-gold-500"
          >
            Refuz
          </button>
          {details ? (
            <button
              type="button"
              onClick={() => decide(analytics)}
              className="inline-flex min-h-11 items-center justify-center px-4 text-sm font-semibold text-navy-900 underline decoration-gold-500 underline-offset-2"
            >
              Salvează alegerea
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setDetails(true)}
              className="inline-flex min-h-11 items-center justify-center px-4 text-sm font-semibold text-navy-900 underline decoration-gold-500 underline-offset-2"
            >
              Setări
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
