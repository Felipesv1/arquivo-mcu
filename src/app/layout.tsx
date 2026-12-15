import type { Metadata, Viewport } from "next";
import { Bebas_Neue, Inter } from "next/font/google";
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

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#06070A",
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
    "Linha do tempo Marvel",
    "Ordem cronológica MCU",
    "Saga do Infinito",
    "Saga do Multiverso",
    "Vingadores Doomsday",
    "Vingadores Guerras Secretas",
    "Resumo filmes Marvel",
    "Próximos filmes da Marvel",
    "Séries Marvel Disney+",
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
    <html lang="pt-BR" className={`${bebasNeue.variable} ${inter.variable}`}>
      <body className="min-h-screen bg-[#06070A] text-slate-100 antialiased selection:bg-[#E62429] selection:text-white">
        <div className="film-grain" aria-hidden="true" />
        <Navbar />
        <main className="relative z-10">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
