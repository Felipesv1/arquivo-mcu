import Link from "next/link";
import { SITE_META } from "@/data/mcu-index";
import { MONETIZATION_CONFIG } from "@/lib/monetization";
import { CookieSettingsButton } from "./CookieSettingsButton";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative z-10 px-5 pb-12 pt-8 sm:px-8">
      <div className="cine-panel mx-auto max-w-[1260px]">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-start">
          <div>
            <Link
              href="/"
              className="inline-flex items-center bg-[#E62429] px-3 py-1 font-cinema text-2xl tracking-wider text-white"
            >
              ARQUIVO MCU
            </Link>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-[#C2BDB4]">
              Guia cinematográfico independente dedicado às histórias, personagens e próximos capítulos do Universo
              Marvel e dos X-Men.
            </p>
          </div>

          <div className="flex flex-wrap gap-10 text-sm text-[#D2CCC2]">
            <nav aria-label="Explorar o portal" className="flex flex-col gap-2.5">
              <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#D9B26F]">Explorar</p>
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

            <nav aria-label="Institucional e transparência" className="flex flex-col gap-2.5">
              <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#D9B26F]">Institucional</p>
              <Link href="/sobre" className="transition hover:text-[#D9B26F]">
                Sobre o Portal
              </Link>
              <Link href="/politica-de-privacidade" className="transition hover:text-[#D9B26F]">
                Política de Privacidade
              </Link>
              <Link href="/termos-de-uso" className="transition hover:text-[#D9B26F]">
                Termos de Uso
              </Link>
              <CookieSettingsButton />
              {MONETIZATION_CONFIG.supportUrl && (
                <a
                  href={MONETIZATION_CONFIG.supportUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-[#D9B26F] transition hover:text-white"
                >
                  Apoiar o Projeto →
                </a>
              )}
            </nav>
          </div>
        </div>

        <div className="mt-8 flex flex-col justify-between gap-2 border-t border-white/10 pt-5 text-xs text-[#B4AFA6] sm:flex-row sm:items-center">
          <p>
            Portal independente feito para fãs, sem afiliação oficial com Marvel Studios ou Disney. Como Associado da
            Amazon, links sinalizados podem gerar comissão em compras qualificadas sem custo extra para você.
          </p>
          <p className="shrink-0">© {year} Arquivo MCU</p>
        </div>
      </div>
    </footer>
  );
}
