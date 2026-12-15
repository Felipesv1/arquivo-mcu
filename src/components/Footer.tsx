import Link from "next/link";
import { SITE_META } from "@/data/mcu-index";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative z-10 px-5 pb-12 pt-8 sm:px-8">
      <div className="cine-panel mx-auto max-w-[1260px]">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
          <div>
            <Link href="/" className="inline-flex items-center bg-[#E62429] px-3 py-1 font-cinema text-2xl tracking-wider text-white">
              ARQUIVO MCU
            </Link>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-[#B4AFA6]">
              Guia cinematográfico independente dedicado às histórias, personagens e próximos capítulos do Universo
              Marvel e dos X-Men.
            </p>
          </div>

          <nav aria-label="Links do rodapé" className="flex flex-wrap gap-x-7 gap-y-3 text-sm text-[#D2CCC2]">
            <Link href="/linha-do-tempo-mcu" className="transition hover:text-[#D9B26F]">
              Linha do Tempo
            </Link>
            <Link href="/personagens" className="transition hover:text-[#D9B26F]">
              Personagens
            </Link>
            <Link href="/proximos-lancamentos" className="transition hover:text-[#D9B26F]">
              Próximos Capítulos
            </Link>
            <a
              href={SITE_META.officialMarvelChannelUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="transition hover:text-[#D9B26F]"
            >
              Canal @marvel
            </a>
          </nav>
        </div>

        <div className="mt-8 flex flex-col justify-between gap-2 border-t border-white/10 pt-5 text-xs text-[#857F76] sm:flex-row sm:items-center">
          <p>
            Portal independente feito para fãs, sem afiliação oficial com Marvel Studios ou Disney. Vídeos oficiais
            incorporados do YouTube e metadados via TMDB.
          </p>
          <p className="shrink-0">© {year} Arquivo MCU</p>
        </div>
      </div>
    </footer>
  );
}
