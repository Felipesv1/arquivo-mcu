"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Cookie, Settings2, ShieldCheck, X } from "lucide-react";
import { readStoredConsent, saveStoredConsent } from "@/lib/monetization";

/**
 * Banner de consentimento LGPD (Lei 13.709/2018) e preferências de cookies de publicidade.
 * - Monta apenas pós-hidratação em posição fixa (zero CLS / zero impacto em FCP e LCP).
 * - Pode ser reaberto a qualquer momento via evento "open-cookie-settings".
 */
export function ConsentBanner() {
  const [visible, setVisible] = useState(false);
  const [customizing, setCustomizing] = useState(false);
  const [allowAds, setAllowAds] = useState(true);

  useEffect(() => {
    const existing = readStoredConsent();
    if (!existing) {
      // Exibe suavemente após a pintura inicial para manter métricas de carregamento intactas
      const timer = window.setTimeout(() => setVisible(true), 1200);
      return () => window.clearTimeout(timer);
    }
    setAllowAds(existing.advertising);
  }, []);

  useEffect(() => {
    const onOpenSettings = () => {
      const existing = readStoredConsent();
      if (existing) setAllowAds(existing.advertising);
      setCustomizing(true);
      setVisible(true);
    };
    window.addEventListener("open-cookie-settings", onOpenSettings);
    return () => window.removeEventListener("open-cookie-settings", onOpenSettings);
  }, []);

  if (!visible) return null;

  const acceptAll = () => {
    saveStoredConsent(true);
    setAllowAds(true);
    setVisible(false);
    setCustomizing(false);
  };

  const onlyEssential = () => {
    saveStoredConsent(false);
    setAllowAds(false);
    setVisible(false);
    setCustomizing(false);
  };

  const saveCustom = () => {
    saveStoredConsent(allowAds);
    setVisible(false);
    setCustomizing(false);
  };

  return (
    <aside
      role="region"
      aria-label="Aviso de privacidade e preferências de cookies (LGPD)"
      className="fixed bottom-4 left-4 right-4 z-[88] mx-auto max-w-2xl rounded-2xl border border-white/18 bg-[#0B0C10]/96 p-4 text-[#F4F0E8] shadow-[0_24px_70px_rgba(0,0,0,0.88)] backdrop-blur-xl sm:bottom-5 sm:p-5"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-start gap-3">
          <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#D9B26F]/20 text-[#D9B26F]">
            <Cookie className="h-4 w-4" aria-hidden="true" />
          </span>
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#D9B26F]">
              Privacidade & Cookies (LGPD)
            </p>
            <p className="mt-1 text-xs leading-relaxed text-[#D2CCC2]">
              Usamos armazenamento local para salvar seu progresso da maratona e acessibilidade, além de cookies
              opcionais para publicidade contextual e links de afiliado que mantêm o Arquivo MCU gratuito. Leia nossa{" "}
              <Link href="/politica-de-privacidade" className="font-semibold text-[#F4F0E8] underline hover:text-[#D9B26F]">
                Política de Privacidade
              </Link>
              .
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={onlyEssential}
          aria-label="Fechar aviso usando apenas cookies essenciais"
          className="rounded-lg p-1 text-[#B4AFA6] hover:bg-white/10 hover:text-white"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      {customizing && (
        <div className="mt-4 space-y-2.5 rounded-xl border border-white/12 bg-black/55 p-3.5 text-xs">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="font-semibold text-white">Armazenamento Essencial (Sempre ativo)</p>
              <p className="text-[11px] text-[#B4AFA6]">
                Salva suas preferências de acessibilidade e obras marcadas como assistidas no seu navegador.
              </p>
            </div>
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/20 px-2.5 py-0.5 text-[10px] font-bold uppercase text-emerald-300">
              <ShieldCheck className="h-3 w-3" aria-hidden="true" />
              Ativo
            </span>
          </div>

          <div className="flex items-center justify-between gap-3 border-t border-white/10 pt-2.5">
            <div>
              <p className="font-semibold text-white">Publicidade Contextual & AdSense</p>
              <p className="text-[11px] text-[#B4AFA6]">
                Permite exibição de anúncios relevantes para financiar a manutenção gratuita do portal.
              </p>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={allowAds}
              onClick={() => setAllowAds((v) => !v)}
              className={`inline-flex h-6 w-11 shrink-0 items-center rounded-full p-0.5 transition ${
                allowAds ? "bg-[#D9B26F]" : "bg-white/20"
              }`}
              aria-label="Permitir cookies de publicidade"
            >
              <span
                className={`h-5 w-5 rounded-full bg-black transition-transform ${
                  allowAds ? "translate-x-5" : "translate-x-0"
                }`}
              />
            </button>
          </div>
        </div>
      )}

      <div className="mt-4 flex flex-wrap items-center justify-end gap-2">
        {!customizing ? (
          <>
            <button
              type="button"
              onClick={() => setCustomizing(true)}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-black/45 px-3.5 py-2 text-[11px] font-semibold text-[#E0DBD2] transition hover:border-white/40 hover:text-white"
            >
              <Settings2 className="h-3.5 w-3.5" aria-hidden="true" />
              Personalizar
            </button>
            <button
              type="button"
              onClick={onlyEssential}
              className="rounded-full border border-white/20 bg-black/45 px-4 py-2 text-[11px] font-semibold text-[#F4F0E8] transition hover:border-white/40"
            >
              Apenas Essenciais
            </button>
            <button
              type="button"
              onClick={acceptAll}
              className="rounded-full bg-[#D9B26F] px-5 py-2 text-[11px] font-bold uppercase tracking-wider text-[#070709] transition hover:brightness-110"
            >
              Aceitar Todos
            </button>
          </>
        ) : (
          <>
            <button
              type="button"
              onClick={onlyEssential}
              className="rounded-full border border-white/20 bg-black/45 px-4 py-2 text-[11px] font-semibold text-[#F4F0E8]"
            >
              Recusar Publicidade
            </button>
            <button
              type="button"
              onClick={saveCustom}
              className="rounded-full bg-[#D9B26F] px-5 py-2 text-[11px] font-bold uppercase tracking-wider text-[#070709]"
            >
              Salvar Preferências
            </button>
          </>
        )}
      </div>
    </aside>
  );
}
