import type { Metadata, Viewport } from "next";
import { Bebas_Neue, Fraunces, Inter_Tight } from "next/font/google";
import "./globals.css";
import { SITE_META } from "@/data/mcu-index";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { AccessibilityHub } from "@/components/AccessibilityHub";
import { ConsentBanner } from "@/components/ConsentBanner";

const bebasNeue = Bebas_Neue({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-bebas",
  display: "swap",
});

const fraunces = Fraunces({
  weight: ["400"],
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
});

const interTight = Inter_Tight({
  weight: ["400", "600", "700"],
  subsets: ["latin"],
  variable: "--font-inter-tight",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#070709",
  colorScheme: "dark",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_META.siteUrl),
  title: {
    default: SITE_META.fullTitle,
    template: "%s | Arquivo MCU",
  },
  description: SITE_META.description,
  keywords: [
    "MCU",
    "Marvel",
    "X-Men",
    "Linha do tempo Marvel",
    "Ordem cronológica MCU",
    "Saga do Infinito",
    "Saga do Multiverso",
    "Vingadores Doomsday",
    "Vingadores Guerras Secretas",
    "Resumo filmes Marvel",
    "Próximos filmes da Marvel",
  ],
  authors: [{ name: "Arquivo MCU Editorial" }],
  creator: "Arquivo MCU",
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: SITE_META.siteUrl,
    siteName: SITE_META.name,
    title: SITE_META.fullTitle,
    description: SITE_META.description,
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_META.fullTitle,
    description: SITE_META.description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  alternates: {
    canonical: "/",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${bebasNeue.variable} ${fraunces.variable} ${interTight.variable}`}>
      <body className="min-h-screen bg-[#070709] text-[#F4F0E8] antialiased selection:bg-[#E62429] selection:text-white">
        {/* Skip Links para navegação imediata por teclado e leitores de tela */}
        <a
          href="#conteudo-principal"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[110] focus:rounded-full focus:bg-[#FACC15] focus:px-5 focus:py-2.5 focus:text-xs focus:font-bold focus:uppercase focus:tracking-wider focus:text-black focus:shadow-2xl"
        >
          Pular para o conteúdo principal
        </a>

        <div id="a11y-filter-scope">
          <Navbar />
          <main id="conteudo-principal" tabIndex={-1} className="relative z-10 focus:outline-none">
            {children}
          </main>
          <Footer />
        </div>

        <AccessibilityHub />
        <ConsentBanner />
      </body>
    </html>
  );
}
