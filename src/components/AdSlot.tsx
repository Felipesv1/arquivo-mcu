"use client";

import { useEffect, useRef, useState } from "react";
import { MONETIZATION_CONFIG, readStoredConsent } from "@/lib/monetization";

interface AdSlotProps {
  slotKey: "home" | "timeline" | "detail";
  format?: "horizontal" | "rectangle";
  className?: string;
}

declare global {
  interface Window {
    adsbygoogle?: Array<Record<string, unknown>>;
    __mcuAdSenseLoaded?: boolean;
  }
}

/**
 * Slot modular de Google AdSense com:
 * - Zero impacto no PageSpeed (só injeta script após consentimento LGPD + proximidade da viewport).
 * - Zero CLS (altura reservada fixa quando ativo).
 * - Oculto automaticamente enquanto NEXT_PUBLIC_ADSENSE_CLIENT não estiver configurada.
 */
export function AdSlot({ slotKey, format = "horizontal", className = "" }: AdSlotProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const pushedRef = useRef(false);

  const client = MONETIZATION_CONFIG.adsenseClient;
  const slotId = MONETIZATION_CONFIG.adsenseSlots[slotKey];

  const [consented, setConsented] = useState(false);
  const [nearViewport, setNearViewport] = useState(false);

  useEffect(() => {
    const syncConsent = () => {
      const stored = readStoredConsent();
      setConsented(Boolean(stored?.advertising));
    };
    syncConsent();
    window.addEventListener("mcu-consent-changed", syncConsent);
    return () => window.removeEventListener("mcu-consent-changed", syncConsent);
  }, []);

  useEffect(() => {
    if (!client || !slotId || !consented) return;
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setNearViewport(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setNearViewport(true);
          observer.disconnect();
        }
      },
      { rootMargin: "240px 0px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [client, slotId, consented]);

  useEffect(() => {
    if (!client || !slotId || !consented || !nearViewport || pushedRef.current) return;

    const pushAd = () => {
      try {
        window.adsbygoogle = window.adsbygoogle || [];
        window.adsbygoogle.push({});
        pushedRef.current = true;
      } catch {
        // ignore adblock / initialization errors
      }
    };

    if (!window.__mcuAdSenseLoaded) {
      window.__mcuAdSenseLoaded = true;
      const script = document.createElement("script");
      script.async = true;
      script.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${encodeURIComponent(client)}`;
      script.crossOrigin = "anonymous";
      script.onload = pushAd;
      document.head.appendChild(script);
    } else {
      pushAd();
    }
  }, [client, slotId, consented, nearViewport]);

  // Não exibe caixas vazias antes de configurar o AdSense nem quando o usuário recusou publicidade
  if (!client || !slotId || !consented) {
    return null;
  }

  return (
    <aside
      ref={containerRef}
      aria-label="Publicidade"
      className={`mx-auto w-full max-w-[1260px] ${className}`}
    >
      <div
        className={`flex flex-col items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-[#0B0C10]/80 p-3 text-center ${
          format === "rectangle" ? "min-h-[268px]" : "min-h-[116px]"
        }`}
      >
        <span className="mb-1.5 text-[10px] font-semibold uppercase tracking-[0.24em] text-[#A8A298]">
          Publicidade
        </span>
        <ins
          className="adsbygoogle block w-full"
          style={{ display: "block" }}
          data-ad-client={client}
          data-ad-slot={slotId}
          data-ad-format="auto"
          data-full-width-responsive="true"
        />
      </div>
    </aside>
  );
}
