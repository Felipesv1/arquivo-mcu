import { BookOpen, CalendarClock, ExternalLink, Package, ShoppingBag, Tv } from "lucide-react";
import { buildAmazonSearchUrl, MONETIZATION_CONFIG } from "@/lib/monetization";
import type { WorkStatus } from "@/types/mcu";

interface AffiliateItem {
  eyebrow: string;
  title: string;
  description: string;
  cta: string;
  href: string;
  icon: "stream" | "upcoming" | "book" | "collectible" | "merch";
  accent: string;
}

interface AffiliateShelfProps {
  contextTitle: string;
  contextType: "work" | "character" | "timeline";
  searchTopic: string;
  workSlug?: string;
  workStatus?: WorkStatus;
  releaseDate?: string;
  displayDate?: string;
  compact?: boolean;
}

function isFutureOrUnreleased(workStatus?: WorkStatus, releaseDate?: string): boolean {
  if (workStatus && workStatus !== "lancado") return true;
  if (releaseDate) {
    const todayIso = new Date().toISOString().slice(0, 10);
    if (releaseDate > todayIso) return true;
  }
  return false;
}

function getItems(props: AffiliateShelfProps): AffiliateItem[] {
  const { contextType, contextTitle, searchTopic, workSlug, workStatus, releaseDate, displayDate } = props;

  if (contextType === "character") {
    return [
      {
        eyebrow: "Leitura Oficial · Amazon",
        title: `HQs essenciais de ${contextTitle}`,
        description: `Quadrinhos clássicos, edições definitivas e sagas em português estrelando ${contextTitle}.`,
        cta: "Ver HQs na Amazon",
        href: buildAmazonSearchUrl(`HQ Marvel ${searchTopic} Panini`),
        icon: "book",
        accent: "#D9B26F",
      },
      {
        eyebrow: "Colecionáveis · Amazon",
        title: "Funko Pop & Action Figures",
        description: `Bonecos licenciados, estatuetas Marvel Legends e peças de coleção de ${contextTitle}.`,
        cta: "Ver Colecionáveis",
        href: buildAmazonSearchUrl(`Funko Pop Marvel ${searchTopic}`),
        icon: "collectible",
        accent: "#38BDF8",
      },
      {
        eyebrow: "Streaming Oficial",
        title: "Maratone no Disney+",
        description: `Assista oficialmente aos filmes e séries já lançados com ${contextTitle} disponíveis no catálogo do Disney+.`,
        cta: "Abrir Disney+",
        href: MONETIZATION_CONFIG.disneyPlusUrl,
        icon: "stream",
        accent: "#E62429",
      },
    ];
  }

  if (contextType === "timeline") {
    return [
      {
        eyebrow: "Streaming Oficial",
        title: "Maratone as Obras Já Lançadas no Disney+",
        description:
          "Acesse filmes e séries já lançados da Marvel Studios oficialmente em 4K e IMAX Enhanced enquanto aguarda as próximas estreias nos cinemas.",
        cta: "Ir para o Disney+",
        href: MONETIZATION_CONFIG.disneyPlusUrl,
        icon: "stream",
        accent: "#38BDF8",
      },
      {
        eyebrow: "Leitura & Referência · Amazon",
        title: "HQs e Guias Oficiais do MCU",
        description: "Livro oficial da Linha do Tempo Marvel, Guerras Secretas, Desafio Infinito e enciclopédias.",
        cta: "Ver Livros e HQs",
        href: buildAmazonSearchUrl("Marvel Studios Linha do Tempo oficial HQ Guerras Secretas"),
        icon: "book",
        accent: "#D9B26F",
      },
      {
        eyebrow: "Colecionáveis · Amazon",
        title: "LEGO Marvel, Funko Pop e Action Figures",
        description: "Itens licenciados oficiais dos Vingadores, Quarteto Fantástico e X-Men.",
        cta: "Explorar Ofertas",
        href: buildAmazonSearchUrl("LEGO Marvel Funko Pop Vingadores"),
        icon: "merch",
        accent: "#FF5A5F",
      },
    ];
  }

  const isInTheatersOnly = workStatus === "em-cartaz";
  const unreleased = !isInTheatersOnly && isFutureOrUnreleased(workStatus, releaseDate);
  const isSonySpiderMan = Boolean(workSlug?.startsWith("homem-aranha-"));

  const firstCard: AffiliateItem = isInTheatersOnly
    ? {
        eyebrow: `Exclusivo nos Cinemas · ${displayDate || "Em cartaz"}`,
        title: `${contextTitle} está nos cinemas (fora do Disney+)`,
        description: `${contextTitle} está em cartaz nos cinemas brasileiros e ainda não chegou ao catálogo do Disney+. Enquanto aguarda a chegada ao streaming, maratone as obras anteriores do MCU no Disney+.`,
        cta: "Maratonar obras anteriores no Disney+",
        href: MONETIZATION_CONFIG.disneyPlusUrl,
        icon: "upcoming",
        accent: "#FF5A5F",
      }
    : unreleased
      ? {
          eyebrow: `Ainda não disponível no streaming · ${displayDate || "Em breve"}`,
          title: `Prepare-se antes de ${contextTitle}`,
          description: `${contextTitle} ainda não estreou no Disney+ (estreia prevista nos cinemas: ${
            displayDate || "em breve"
          }). Enquanto aguarda, maratone as obras anteriores do MCU no catálogo oficial do Disney+.`,
          cta: "Maratonar obras anteriores no Disney+",
          href: MONETIZATION_CONFIG.disneyPlusUrl,
          icon: "upcoming",
          accent: "#FACC15",
        }
      : isSonySpiderMan
        ? {
            eyebrow: "Distribuição Sony Pictures / Marvel",
            title: `Catálogo Marvel & Edições de ${contextTitle}`,
            description:
              "Os filmes do Homem-Aranha têm distribuição da Sony Pictures e a disponibilidade em streaming varia conforme o catálogo vigente no Brasil. Confira o acervo oficial do MCU no Disney+.",
            cta: "Explorar Catálogo MCU no Disney+",
            href: MONETIZATION_CONFIG.disneyPlusUrl,
            icon: "stream",
            accent: "#38BDF8",
          }
        : {
            eyebrow: "Onde Assistir Oficialmente",
            title: `Ver ${contextTitle} no Disney+`,
            description:
              "Disponível no catálogo oficial da Marvel Studios no Disney+ com áudio original, dublagem em português e legendas.",
            cta: "Abrir no Disney+",
            href: MONETIZATION_CONFIG.disneyPlusUrl,
            icon: "stream",
            accent: "#38BDF8",
          };

  return [
    firstCard,
    {
      eyebrow: "Quadrinhos que Inspiraram · Amazon",
      title: `HQs & Livros de ${contextTitle}`,
      description: `Encontre os quadrinhos clássicos da Marvel e edições colecionáveis ligadas a ${contextTitle}.`,
      cta: "Buscar na Amazon",
      href: buildAmazonSearchUrl(`HQ Marvel ${searchTopic}`),
      icon: "book",
      accent: "#D9B26F",
    },
    {
      eyebrow: "Colecionáveis Oficiais · Amazon",
      title: "Funko Pop, LEGO e Pôsteres",
      description: `Produtos licenciados de ${contextTitle} para colecionadores e fãs da saga.`,
      cta: "Ver na Amazon",
      href: buildAmazonSearchUrl(`Marvel ${searchTopic} Funko Pop LEGO`),
      icon: "collectible",
      accent: "#FF5A5F",
    },
  ];
}

function ShelfIcon({ kind }: { kind: AffiliateItem["icon"] }) {
  if (kind === "stream") return <Tv className="h-4 w-4" aria-hidden="true" />;
  if (kind === "upcoming") return <CalendarClock className="h-4 w-4" aria-hidden="true" />;
  if (kind === "book") return <BookOpen className="h-4 w-4" aria-hidden="true" />;
  if (kind === "collectible") return <Package className="h-4 w-4" aria-hidden="true" />;
  return <ShoppingBag className="h-4 w-4" aria-hidden="true" />;
}

/**
 * Vitrine editorial de afiliados contextuais (Amazon Associados + Disney+).
 * - Valida automaticamente status/data de lançamento para nunca indicar obras futuras como já disponíveis no Disney+.
 * - 100% transparente (rel="sponsored noopener noreferrer" + aviso de afiliado).
 * - Sem imagens pesadas externas (zero impacto em LCP/CLS).
 */
export function AffiliateShelf(props: AffiliateShelfProps) {
  const { contextTitle, contextType, compact = false } = props;
  const items = getItems(props);

  return (
    <section
      aria-label={`Recomendações oficiais e colecionáveis de ${contextTitle}`}
      className={`cine-panel ${compact ? "!p-5 sm:!p-6" : ""}`}
    >
      <div className="flex flex-wrap items-end justify-between gap-3 border-b border-white/10 pb-4">
        <div>
          <span className="block text-[11px] font-semibold uppercase tracking-[0.26em] text-[#D9B26F]">
            Maratona & Coleção Oficial
          </span>
          <h2 className="mt-1 font-editorial text-2xl text-[#F4F0E8] sm:text-3xl">
            {contextType === "timeline"
              ? "Prepare sua maratona Marvel"
              : `Para mergulhar mais fundo em ${contextTitle}`}
          </h2>
        </div>
        <span className="text-[11px] text-[#B4AFA6]">
          Links oficiais e de afiliado · Apoiam o portal sem custo extra
        </span>
      </div>

      <div className="mt-5 grid gap-4 md:grid-cols-3">
        {items.map((item) => (
          <a
            key={item.title}
            href={item.href}
            target="_blank"
            rel="sponsored noopener noreferrer"
            className="group flex flex-col justify-between rounded-2xl border border-white/12 bg-black/50 p-4 transition duration-300 hover:-translate-y-1 hover:border-[#D9B26F]/60 hover:bg-black/70"
          >
            <div>
              <span
                className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.2em]"
                style={{ color: item.accent }}
              >
                <ShelfIcon kind={item.icon} />
                {item.eyebrow}
              </span>
              <h3 className="mt-2 text-base font-bold text-[#F4F0E8] group-hover:text-[#D9B26F]">
                {item.title}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[#C2BDB4]">{item.description}</p>
            </div>

            <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#F4F0E8] group-hover:text-[#D9B26F]">
              {item.cta}
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
          </a>
        ))}
      </div>
    </section>
  );
}
