import Link from "next/link";
import { SITE_META } from "@/data/mcu-index";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative z-10 mt-24 border-t border-white/10 bg-[#040508]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-2">
            <div className="inline-flex items-center bg-[#E62429] px-3 py-1 font-cinema text-2xl tracking-wider text-white">
              ARQUIVO MCU
            </div>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-slate-400">
              Enciclopédia cinematográfica em português cobrindo toda a Saga do Infinito, a Saga do Multiverso e os
              próximos capítulos confirmados do Universo Cinematográfico Marvel — otimizada para fãs, buscadores e IAs.
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-3 text-xs text-slate-500">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-emerald-300">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                Atualização contínua (ISR + Feed Oficial @marvel)
              </span>
            </div>
          </div>

          <div>
            <h3 className="font-cinema text-lg tracking-wider text-white">Navegação</h3>
            <ul className="mt-3 space-y-2 text-sm text-slate-400">
              <li>
                <Link href="/" className="hover:text-white">
                  Início & Abertura Oficial
                </Link>
              </li>
              <li>
                <Link href="/linha-do-tempo-mcu" className="hover:text-white">
                  Linha do Tempo Completa
                </Link>
              </li>
              <li>
                <Link href="/personagens" className="hover:text-white">
                  Enciclopédia de Personagens
                </Link>
              </li>
              <li>
                <Link href="/proximos-lancamentos" className="hover:text-white">
                  Radar de Próximos Capítulos
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-cinema text-lg tracking-wider text-white">Indexação & Fontes</h3>
            <ul className="mt-3 space-y-2 text-sm text-slate-400">
              <li>
                <a href="/sitemap.xml" className="hover:text-white">
                  Mapa do Site (sitemap.xml)
                </a>
              </li>
              <li>
                <a href="/llms.txt" className="hover:text-white">
                  Índice para IAs (llms.txt)
                </a>
              </li>
              <li>
                <a href="/robots.txt" className="hover:text-white">
                  Diretrizes de Bots (robots.txt)
                </a>
              </li>
              <li>
                <a
                  href={SITE_META.officialMarvelChannelUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white"
                >
                  Canal Oficial Marvel (@marvel)
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-6 text-xs leading-relaxed text-slate-500">
          <p>
            <strong>Aviso de transparência:</strong> O <em>Arquivo MCU</em> é um portal informativo independente feito
            para fãs, sem afiliação oficial com a Marvel Studios ou The Walt Disney Company. Todos os personagens,
            nomes e marcas pertencem aos seus respectivos detentores. Os vídeos exibidos são incorporados diretamente do
            YouTube oficial e os metadados dinâmicos são suportados pela API da TMDB.
          </p>
          <p className="mt-2">© {year} Arquivo MCU — Todos os direitos editoriais reservados.</p>
        </div>
      </div>
    </footer>
  );
}
