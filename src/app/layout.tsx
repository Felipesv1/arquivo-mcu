import type { Metadata, Viewport } from "next";
import { Bebas_Neue, Fraunces, Inter_Tight } from "next/font/google";
import "./globals.css";
import { SITE_META } from "@/data/mcu-index";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

const bebasNeue = Bebas_Neue({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-bebas",
  display: "swap",
});

const fraunces = Fraunces({
  weight: ["300", "500"],
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
});

const interTight = Inter_Tight({
  weight: ["400", "500", "600", "700"],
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
        <Navbar />
        <main className="relative z-10">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
