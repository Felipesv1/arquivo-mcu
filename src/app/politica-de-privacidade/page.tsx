import type { Metadata } from "next";
import Link from "next/link";
import { MONETIZATION_CONFIG } from "@/lib/monetization";
import { CookieSettingsButton } from "@/components/CookieSettingsButton";

export const metadata: Metadata = {
  title: "Política de Privacidade & Cookies (LGPD)",
  description:
    "Política de Privacidade do Arquivo MCU em conformidade com a LGPD (Lei nº 13.709/2018), incluindo uso de armazenamento local, Google AdSense, YouTube e links de afiliado.",
  alternates: { canonical: "/politica-de-privacidade" },
};

export default function PrivacyPolicyPage() {
  return (
    <div className="mx-auto max-w-[980px] space-y-8 px-5 pb-20 pt-32 sm:px-8">
      <article className="cine-panel space-y-6">
        <nav aria-label="Breadcrumb" className="text-xs text-[#B4AFA6]">
          <Link href="/" className="hover:text-[#F4F0E8]">
            Abertura
          </Link>{" "}
          / <span className="text-[#D9B26F]">Política de Privacidade</span>
        </nav>

        <div>
          <span className="block text-xs font-semibold uppercase tracking-[0.28em] text-[#D9B26F]">
            LGPD · Lei nº 13.709/2018
          </span>
          <h1 className="mt-3 font-cinema text-5xl leading-[0.95] text-[#F4F0E8] sm:text-6xl">
            POLÍTICA DE PRIVACIDADE & COOKIES
          </h1>
          <p className="mt-2 text-xs text-[#B4AFA6]">Última atualização: 16 de dezembro de 2026</p>
        </div>

        <div className="space-y-5 text-sm leading-relaxed text-[#D2CCC2]">
          <section className="space-y-2">
            <h2 className="font-editorial text-2xl text-[#F4F0E8]">1. Dados coletados e armazenamento local</h2>
            <p>
              O <strong className="text-[#F4F0E8]">Arquivo MCU</strong> não exige cadastro, login nem coleta dados
              pessoais sensíveis. Para melhorar sua experiência, armazenamos localmente no seu próprio navegador
              (<code className="rounded bg-white/10 px-1.5 py-0.5 text-xs">localStorage</code>):
            </p>
            <ul className="list-disc space-y-1 pl-5">
              <li>
                <strong className="text-[#F4F0E8]">Progresso da maratona</strong> (<code className="text-xs">mcu_watched_slugs</code>):
                obras que você marcou como assistidas na Linha do Tempo.
              </li>
              <li>
                <strong className="text-[#F4F0E8]">Preferências de acessibilidade</strong> (<code className="text-xs">mcu_a11y_prefs_v1</code>):
                tamanho de fonte, alto contraste, filtro de daltonismo, modo dislexia, legendas e velocidade de voz.
              </li>
              <li>
                <strong className="text-[#F4F0E8]">Preferências de cookies</strong> (<code className="text-xs">mcu_cookie_consent_v1</code>):
                sua escolha sobre autorizar ou recusar publicidade.
              </li>
            </ul>
          </section>

          <section className="space-y-2">
            <h2 className="font-editorial text-2xl text-[#F4F0E8]">2. Publicidade (Google AdSense) e Cookies de Terceiros</h2>
            <p>
              Quando ativado e autorizado por você no banner LGPD, este site pode utilizar o{" "}
              <strong className="text-[#F4F0E8]">Google AdSense</strong> para veicular anúncios. O Google e seus
              parceiros utilizam cookies (como o cookie DART/DoubleClick) para exibir anúncios com base em visitas
              anteriores a este ou outros sites na internet.
            </p>
            <p>
              Você pode gerenciar ou desativar a personalização de anúncios diretamente em{" "}
              <a
                href="https://adssettings.google.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#D9B26F] underline hover:text-white"
              >
                Configurações de Anúncios do Google
              </a>{" "}
              ou ajustar sua escolha neste portal a qualquer momento usando o botão abaixo.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-editorial text-2xl text-[#F4F0E8]">3. Links de Afiliado (Amazon Associados e Parceiros)</h2>
            <p>
              O Arquivo MCU participa de programas de afiliados, incluindo o{" "}
              <strong className="text-[#F4F0E8]">Programa de Associados da Amazon Brasil</strong>. Links sinalizados
              como recomendações oficiais ou colecionáveis podem gerar uma pequena comissão para o portal caso você
              realize uma compra qualificada, sem custo adicional para você.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-editorial text-2xl text-[#F4F0E8]">4. Incorporações de Terceiros</h2>
            <p>
              Os vídeos oficiais de abertura e trailers utilizam incorporações do YouTube (com modo de privacidade
              aprimorada <code className="text-xs">youtube-nocookie.com</code> na abertura), e o tradutor oficial de
              Libras (VLibras / Gov.br) só é carregado quando ativado manualmente na Central de Acessibilidade.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-editorial text-2xl text-[#F4F0E8]">5. Seus Direitos sob a LGPD & Contato</h2>
            <p>
              Em conformidade com a Lei Geral de Proteção de Dados (Lei nº 13.709/2018), você pode revogar seu
              consentimento de cookies a qualquer momento, limpar o armazenamento local do navegador ou entrar em
              contato conosco pelo e-mail{" "}
              <a
                href={`mailto:${MONETIZATION_CONFIG.contactEmail}`}
                className="font-semibold text-[#D9B26F] underline hover:text-white"
              >
                {MONETIZATION_CONFIG.contactEmail}
              </a>
              .
            </p>
          </section>
        </div>

        <div className="border-t border-white/10 pt-5">
          <CookieSettingsButton
            label="Abrir Preferências de Cookies Agora"
            className="rounded-full bg-[#D9B26F] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-[#070709] transition hover:brightness-110"
          />
        </div>
      </article>
    </div>
  );
}
