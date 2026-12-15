import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";

function handleRevalidate(request: Request) {
  const secret = process.env.CRON_SECRET?.trim();
  if (secret) {
    const auth = request.headers.get("authorization");
    if (auth !== `Bearer ${secret}`) {
      return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
    }
  }

  const routes = [
    "/",
    "/linha-do-tempo-mcu",
    "/proximos-lancamentos",
    "/personagens",
    "/llms.txt",
    "/sitemap.xml",
  ];

  for (const route of routes) {
    revalidatePath(route);
  }

  return NextResponse.json({
    ok: true,
    revalidatedAt: new Date().toISOString(),
    tmdbConfigured: Boolean(process.env.TMDB_API_KEY?.trim()),
    routes,
  });
}

/** Suporta Vercel Cron Jobs (envia GET com Authorization: Bearer CRON_SECRET) */
export async function GET(request: Request) {
  return handleRevalidate(request);
}

/** Suporta GitHub Actions / webhooks manuais via POST */
export async function POST(request: Request) {
  return handleRevalidate(request);
}
