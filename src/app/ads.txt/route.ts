import { NextResponse } from "next/server";
import { MONETIZATION_CONFIG } from "@/lib/monetization";

export const revalidate = 86400;

/**
 * Rota dinâmica /ads.txt exigida pelo Google AdSense.
 * Assim que NEXT_PUBLIC_ADSENSE_CLIENT (ex.: ca-pub-1234567890123456) for configurada
 * na Vercel, o arquivo /ads.txt é publicado automaticamente no formato oficial.
 */
export function GET() {
  const client = MONETIZATION_CONFIG.adsenseClient;
  const pubId = client.replace(/^ca-/i, "");

  const body = pubId
    ? `google.com, ${pubId}, DIRECT, f08c47fec0942fa0\n`
    : `# Arquivo MCU - Configure NEXT_PUBLIC_ADSENSE_CLIENT na Vercel para ativar ads.txt automaticamente.\n`;

  return new NextResponse(body, {
    status: 200,
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  });
}
