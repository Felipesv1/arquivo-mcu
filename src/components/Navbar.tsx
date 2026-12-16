"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Accessibility, Menu, Search, X } from "lucide-react";

const GlobalSearchModal = dynamic(
  () => import("./GlobalSearchModal").then((m) => m.GlobalSearchModal),
  { ssr: false }
);

const NAV_LINKS = [
  { href: "/", label: "Abertura" },
  { href: "/linha-do-tempo-mcu", label: "Linha do Tempo" },
  { href: "/personagens", label: "Personagens" },
  { href: "/proximos-lancamentos", label: "Próximos Capítulos" },
];

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen((v) => !v);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const solidHeader = scrolled || mobileOpen;

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          solidHeader
            ? "border-b border-white/10 bg-[#070709]/80 backdrop-blur-xl"
            : "border-b border-transparent bg-gradient-to-b from-black/80 via-black/40 to-transparent"
        }`}
      >
        <div className="mx-auto flex max-w-[1320px] items-center justify-between gap-4 px-5 py-4 sm:px-8">
          <Link href="/" className="group flex items-center gap-3">
            <span className="inline-flex items-center bg-[#E62429] px-2.5 py-0.5 font-cinema text-2xl leading-none tracking-wider text-white shadow-[0_0_24px_rgba(230,36,41,0.5)] transition-transform group-hover:scale-105">
              ARQUIVO MCU
            </span>
            <span className="hidden text-[11px] font-medium uppercase tracking-[0.26em] text-[#B4AFA6] sm:inline">
              Edição Cinema
            </span>
          </Link>

          <nav className="hidden items-center gap-7 md:flex" aria-label="Navegação principal">
            {NAV_LINKS.map((item) => {
              const active = pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href));
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`text-sm tracking-wide transition ${
                    active ? "font-semibold text-[#F4F0E8]" : "text-[#F4F0E8]/75 hover:text-[#F4F0E8]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              data-a11y-control="true"
              onClick={() => window.dispatchEvent(new Event("open-accessibility-hub"))}
              className="inline-flex h-9 items-center gap-1.5 rounded-full border border-[#FACC15]/45 bg-black/45 px-3 text-xs font-semibold text-[#FACC15] backdrop-blur-md transition hover:bg-[#FACC15] hover:text-black"
              title="Central de Acessibilidade (Alt+A)"
            >
              <Accessibility className="h-4 w-4" aria-hidden="true" />
              <span className="hidden lg:inline">Acessibilidade</span>
              <span className="sr-only">Abrir Central de Acessibilidade (atalho Alt+A)</span>
            </button>

            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="flex items-center gap-2 rounded-full border border-white/15 bg-black/35 px-3.5 py-2 text-xs font-medium text-[#F4F0E8] backdrop-blur-md transition hover:border-[#D9B26F]/60 hover:bg-black/60"
              title="Buscar na Saga (Ctrl+K)"
            >
              <Search className="h-3.5 w-3.5 text-[#D9B26F]" aria-hidden="true" />
              <span className="hidden sm:inline">Buscar</span>
              <span className="sr-only"> filmes, séries e personagens na saga</span>
              <kbd aria-hidden="true" className="hidden rounded bg-white/10 px-1.5 py-0.5 text-[10px] text-slate-200 lg:inline">
                Ctrl K
              </kbd>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-black/40 text-[#F4F0E8] md:hidden"
              aria-label={mobileOpen ? "Fechar menu de navegação" : "Abrir menu de navegação"}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div className="border-t border-white/10 bg-[#0A0A0E]/95 px-5 py-4 backdrop-blur-xl md:hidden">
            <nav className="flex flex-col gap-2">
              {NAV_LINKS.map((item) => {
                const active = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={`rounded-xl px-4 py-3 text-sm font-medium ${
                      active ? "bg-[#E62429]/20 text-white" : "text-[#B4AFA6] hover:bg-white/5 hover:text-white"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>
          </div>
        )}
      </header>

      {searchOpen && <GlobalSearchModal open={searchOpen} onClose={() => setSearchOpen(false)} />}
    </>
  );
}
