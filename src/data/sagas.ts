import type { SagaInfo } from "@/types/mcu";

export const SAGAS: SagaInfo[] = [
  {
    id: "infinito",
    name: "A Saga do Infinito",
    englishName: "The Infinity Saga",
    phases: [1, 2, 3],
    years: "2008 – 2019",
    tagline: "De uma caverna no Afeganistão ao estalar de dedos que dividiu o universo.",
    summary:
      "Os 23 filmes que fundaram o Universo Cinematográfico Marvel. Começa com a criação da armadura do Homem de Ferro e a formação da Iniciativa Vingadores, expande para o cosmos e as artes místicas, e culmina na busca de Thanos pelas seis Joias do Infinito em Guerra Infinita e Ultimato.",
    keyTurningPoints: [
      "Formação dos Vingadores na Batalha de Nova York (2012)",
      "Queda da S.H.I.E.L.D. e ascensão de Ultron e Sokovia (2014–2015)",
      "Guerra Civil divide os heróis antes da chegada de Thanos (2016)",
      "O Blip apaga metade da vida no universo e o Assalto no Tempo reverte tudo em Ultimato (2018–2023)",
    ],
    accentColor: "#F5C451",
    glowClass: "from-amber-500/20 via-red-600/10 to-transparent",
  },
  {
    id: "multiverso",
    name: "A Saga do Multiverso",
    englishName: "The Multiverse Saga",
    phases: [4, 5, 6],
    years: "2021 – 2027",
    tagline: "A Linha do Tempo Sagrada se rompeu. Realidades colidem rumo às Guerras Secretas.",
    summary:
      "Após a queda de Thanos, filmes e séries do Disney+ passam a compor a mesma narrativa contínua. A morte d'Aquele Que Permanece em Loki liberta o Multiverso, abrindo espaço para variantes, Incursões, a chegada do Quarteto Fantástico e a ascensão do Doutor Destino rumo a Vingadores: Doomsday e Guerras Secretas.",
    keyTurningPoints: [
      "Wanda libera a Feiticeira Escarlate em Westview e Loki destrói a Linha do Tempo Sagrada (2021)",
      "Feitiço de Doutor Estranho rasga o Multiverso em Homem-Aranha: Sem Volta Para Casa (2021)",
      "Loki torna-se o Deus das Histórias segurando todas as ramificações do Multiverso (2023)",
      "Deadpool & Wolverine une a linha temporal da Fox ao MCU e o Quarteto Fantástico entra em cena (2024–2025)",
      "O clímax da Fase 6: Homem-Aranha: Brand New Day, Vingadores: Doomsday (2026) e Vingadores: Guerras Secretas (2027)",
    ],
    accentColor: "#38BDF8",
    glowClass: "from-sky-500/20 via-violet-600/15 to-transparent",
  },
  {
    id: "futuro",
    name: "Horizonte: Fase 7 e Além",
    englishName: "Beyond Secret Wars",
    phases: [7],
    years: "2028+",
    tagline: "Uma nova era para os Mutantes, o lado sobrenatural e o renascimento do universo.",
    summary:
      "Depois da reconfiguração multiversal de Vingadores: Guerras Secretas, a Marvel Studios prepara a Era dos Mutantes com os X-Men integrados à linha principal do MCU, além da expansão do núcleo sobrenatural (Blade / Filhos da Meia-Noite) e novos capítulos cósmicos e urbanos.",
    keyTurningPoints: [
      "Chegada oficial da nova equipe dos X-Men no MCU principal",
      "Expansão do núcleo sobrenatural e dos heróis de rua em Nova York",
      "Nova geração de Vingadores e Jovens Vingadores liderando o futuro da saga",
    ],
    accentColor: "#E62429",
    glowClass: "from-red-600/20 via-fuchsia-600/10 to-transparent",
  },
];

export const PHASE_LABELS: Record<number, { title: string; subtitle: string; saga: string }> = {
  1: { title: "Fase 1", subtitle: "Avante, Vingadores", saga: "Saga do Infinito" },
  2: { title: "Fase 2", subtitle: "Consequências & Cosmos", saga: "Saga do Infinito" },
  3: { title: "Fase 3", subtitle: "Guerra Civil ao Ultimato", saga: "Saga do Infinito" },
  4: { title: "Fase 4", subtitle: "Luto, Legado e Fendas", saga: "Saga do Multiverso" },
  5: { title: "Fase 5", subtitle: "Variantes e Novos Equilíbrios", saga: "Saga do Multiverso" },
  6: { title: "Fase 6", subtitle: "Doomsday e Guerras Secretas", saga: "Saga do Multiverso" },
  7: { title: "Fase 7", subtitle: "A Era dos Mutantes (Em Desenvolvimento)", saga: "Horizonte Futuro" },
};
