import type { Metadata } from "next";
import Link from "next/link";
import { MONETIZATION_CONFIG } from "@/lib/monetization";

export const metadata: Metadata = {
  title: "Termos de Uso",
  description:
    "Termos de Uso do Arquivo MCU: regras de utilização, isenção de afiliação com Marvel Studios/Disney, direitos autorais e transparência de afiliados.",
  alternates: { canonical: "/termos-de-uso" },
};

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-[980px] space-y-8 px-5 pb-20 pt-32 sm:px-8">
      <article className="cine-panel space-y-6">
        <nav aria-label="Breadcrumb" className="text-xs text-[#B4AFA6]">
          <Link href="/" className="hover:text-[#F4F0E8]">
            Abertura
          </Link>{" "}
          / <span className="text-[#D9B26F]">Termos de Uso</span>
        </nav>

        <div>
          <span className="block text-xs font-semibold uppercase tracking-[0.28em] text-[#D9B26F]">
            Condições Gerais de Uso
          </span>
          <h1 className="mt-3 font-cinema text-5xl leading-[0.95] text-[#F4F0E8] sm:text-6xl">
            TERMOS DE USO
          </h1>
          <p className="mt-2 text-xs text-[#B4AFA6]">Última atualização: 16 de dezembro de 2026</p>
        </div>

        <div className="space-y-5 text-sm leading-relaxed text-[#D2CCC2]">
          <section className="space-y-2">
            <h2 className="font-editorial text-2xl text-[#F4F0E8]">1. Natureza Editorial e Independência</h2>
            <p>
              O <strong className="text-[#F4F0E8]">Arquivo MCU</strong> é um guia informativo e cultural independente
              sobre o Universo Cinematográfico Marvel. Não possuímos qualquer vínculo comercial, patrocínio ou endosso
              oficial da Marvel Studios, Marvel Entertainment ou The Walt Disney Company.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-editorial text-2xl text-[#F4F0E8]">2. Propriedade Intelectual</h2>
            <p>
              Nomes de personagens, filmes, séries, logotipos, pôsteres obtidos via API da TMDB e trailers incorporados
              do canal oficial @marvel no YouTube são de propriedade exclusiva de seus respectivos titulares. Os textos
              editoriais originais, organização da linha do tempo, código-fonte e recursos de acessibilidade deste
              portal pertencem ao Arquivo MCU.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-editorial text-2xl text-[#F4F0E8]">3. Uso Aceitável e Ausência de Pirataria</h2>
            <p>
              Este site tem finalidade exclusivamente informativa e educacional. Não hospedamos, transmitimos nem
              fornecemos links para cópias não autorizadas de obras protegidas por direitos autorais.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-editorial text-2xl text-[#F4F0E8]">4. Links Externos, Afiliados e Publicidade</h2>
            <p>
              Ao clicar em links para lojas parceiras (como Amazon Brasil) ou serviços de streaming (como Disney+), você
              será direcionado a ambientes externos regidos por termos e políticas próprios. Preços, disponibilidade e
              entregas são de responsabilidade exclusiva dos respectivos lojistas.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-editorial text-2xl text-[#F4F0E8]">5. Atualização das Informações e Contato</h2>
            <p>
              Datas de estreia futuras de filmes e séries podem sofrer alterações pelos estúdios sem aviso prévio. Caso
              note qualquer incorreção ou queira solicitar esclarecimentos, escreva para{" "}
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
      </article>
    </div>
  );
}
