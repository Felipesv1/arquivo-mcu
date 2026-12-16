/**
 * Configuração centralizada de monetização do Arquivo MCU.
 * Todas as integrações são ativadas por variáveis de ambiente públicas (sem segredos)
 * e respeitam transparência editorial, LGPD e zero impacto em Core Web Vitals.
 */

export const MONETIZATION_CONFIG = {
  /** ID do publicador Google AdSense (ex.: ca-pub-1234567890123456) */
  adsenseClient: (process.env.NEXT_PUBLIC_ADSENSE_CLIENT || "").trim(),
  adsenseSlots: {
    home: (process.env.NEXT_PUBLIC_ADSENSE_SLOT_HOME || "").trim(),
    timeline: (process.env.NEXT_PUBLIC_ADSENSE_SLOT_TIMELINE || "").trim(),
    detail: (process.env.NEXT_PUBLIC_ADSENSE_SLOT_DETAIL || "").trim(),
  },
  /** Tag do programa Amazon Associados Brasil (ex.: arquivomcu-20) */
  amazonTag: (process.env.NEXT_PUBLIC_AMAZON_TAG || "").trim(),
  /** Link oficial ou afiliado do Disney+ Marvel */
  disneyPlusUrl:
    (process.env.NEXT_PUBLIC_DISNEY_PLUS_URL || "").trim() ||
    "https://www.disneyplus.com/pt-br/brand/marvel",
  /** Link opcional de apoio voluntário (Apoia.se, Pix, Kiwify, Buy Me a Coffee) */
  supportUrl: (process.env.NEXT_PUBLIC_SUPPORT_URL || "").trim(),
  /** E-mail editorial / LGPD exibido nas páginas institucionais */
  contactEmail:
    (process.env.NEXT_PUBLIC_CONTACT_EMAIL || "").trim() || "contato@arquivomcu.com.br",
};

/**
 * Monta URL de busca na Amazon Brasil com tag de afiliado quando configurada.
 */
export function buildAmazonSearchUrl(query: string): string {
  const url = new URL("https://www.amazon.com.br/s");
  url.searchParams.set("k", query);
  if (MONETIZATION_CONFIG.amazonTag) {
    url.searchParams.set("tag", MONETIZATION_CONFIG.amazonTag);
  }
  return url.toString();
}

export interface CookieConsent {
  essential: true;
  advertising: boolean;
  updatedAt: string;
}

export const CONSENT_STORAGE_KEY = "mcu_cookie_consent_v1";

export function readStoredConsent(): CookieConsent | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(CONSENT_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<CookieConsent>;
    if (typeof parsed.advertising !== "boolean") return null;
    return {
      essential: true,
      advertising: parsed.advertising,
      updatedAt: parsed.updatedAt || new Date().toISOString(),
    };
  } catch {
    return null;
  }
}

export function saveStoredConsent(advertising: boolean): CookieConsent {
  const consent: CookieConsent = {
    essential: true,
    advertising,
    updatedAt: new Date().toISOString(),
  };
  try {
    localStorage.setItem(CONSENT_STORAGE_KEY, JSON.stringify(consent));
  } catch {
    // ignore storage errors
  }
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent("mcu-consent-changed", { detail: consent }));
  }
  return consent;
}
