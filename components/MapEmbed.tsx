"use client";

import { useState } from "react";
import Icon from "./Icon";
import { site } from "@/lib/site";

// Harta Google se încarcă doar la cerere, pentru că Google Maps setează propriile cookie-uri.
export default function MapEmbed() {
  const [show, setShow] = useState(false);
  const src = `https://www.google.com/maps?q=${encodeURIComponent(site.mapQuery)}&output=embed`;
  if (show)
    return (
      <iframe
        title="Locația GANA F&A pe hartă"
        src={src}
        className="h-full min-h-[320px] w-full grayscale-[30%]"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />
    );
  return (
    <div className="flex h-full min-h-[320px] flex-col items-center justify-center gap-4 p-8 text-center">
      <span className="grid h-14 w-14 place-items-center rounded-full bg-white/10 text-gold-400">
        <Icon name="pin" className="h-6 w-6" />
      </span>
      <p className="font-medium">{site.address}</p>
      <p className="max-w-xs text-sm text-white/60">Harta este oferită de Google Maps, care poate seta cookie-uri proprii.</p>
      <div className="flex flex-wrap justify-center gap-3">
        <button type="button" onClick={() => setShow(true)} className="btn-gold min-h-11">
          Afișează harta
        </button>
        <a
          href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.mapQuery)}`}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-outline min-h-11"
        >
          Deschide în Google Maps
        </a>
      </div>
    </div>
  );
}
