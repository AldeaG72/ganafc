// Consimțământul pentru cookie-uri, păstrat în browserul vizitatorului.
export type Consent = { analytics: boolean; date: string; v: 1 };

const KEY = "gana-consent";
export const OPEN_SETTINGS_EVENT = "gana:cookie-settings";
export const CONSENT_CHANGED_EVENT = "gana:consent-changed";

export function readConsent(): Consent | null {
  try {
    const raw = localStorage.getItem(KEY);
    const c = raw ? (JSON.parse(raw) as Consent) : null;
    return c && c.v === 1 && typeof c.analytics === "boolean" ? c : null;
  } catch {
    return null;
  }
}

export function saveConsent(analytics: boolean) {
  const c: Consent = { analytics, date: new Date().toISOString(), v: 1 };
  try {
    localStorage.setItem(KEY, JSON.stringify(c));
  } catch {}
  window.dispatchEvent(new CustomEvent(CONSENT_CHANGED_EVENT, { detail: c }));
}

// Trimite un eveniment în Google Analytics, doar dacă GA a fost încărcat (adică după acord).
export function track(name: string, params: Record<string, string | number> = {}) {
  const w = window as unknown as { gtag?: (...a: unknown[]) => void };
  w.gtag?.("event", name, params);
}
