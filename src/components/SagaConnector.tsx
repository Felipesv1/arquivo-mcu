interface SagaConnectorProps {
  label: string;
  theme?: "infinito" | "multiverso" | "xmen" | "marvel";
}

const THEME_STYLES = {
  infinito: {
    line: "from-amber-500/10 via-[#F5C451]/70 to-amber-500/10",
    pulse: "bg-[#F5C451] shadow-[0_0_18px_#F5C451]",
    badge: "border-[#F5C451]/40 bg-[#F5C451]/10 text-[#F5C451]",
    dot: "bg-[#F5C451]",
  },
  multiverso: {
    line: "from-emerald-500/10 via-sky-400/75 to-violet-500/20",
    pulse: "bg-sky-400 shadow-[0_0_18px_#38BDF8]",
    badge: "border-sky-400/40 bg-sky-500/10 text-sky-200",
    dot: "bg-emerald-400",
  },
  xmen: {
    line: "from-sky-500/10 via-[#FACC15]/80 to-blue-500/20",
    pulse: "bg-[#FACC15] shadow-[0_0_20px_#FACC15]",
    badge: "border-[#FACC15]/45 bg-[#FACC15]/10 text-amber-200",
    dot: "bg-[#FACC15]",
  },
  marvel: {
    line: "from-red-600/10 via-[#E62429]/80 to-red-600/10",
    pulse: "bg-[#E62429] shadow-[0_0_18px_#E62429]",
    badge: "border-[#E62429]/45 bg-[#E62429]/15 text-red-200",
    dot: "bg-[#E62429]",
  },
};

/**
 * Conector visual de energia entre capítulos da página:
 * liga visualmente a Saga do Infinito -> Multiverso -> Era X-Men conforme o usuário rola.
 */
export function SagaConnector({ label, theme = "multiverso" }: SagaConnectorProps) {
  const s = THEME_STYLES[theme];

  return (
    <div className="relative flex flex-col items-center py-2" aria-hidden="true">
      <div className={`relative h-14 w-[2px] overflow-hidden bg-gradient-to-b ${s.line}`}>
        <span className={`conduit-pulse absolute inset-x-0 top-0 h-6 w-full rounded-full ${s.pulse}`} />
      </div>
      <span
        className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1 text-[10px] font-bold uppercase tracking-[0.24em] backdrop-blur-md ${s.badge}`}
      >
        <span className={`h-1.5 w-1.5 rounded-full ${s.dot}`} />
        {label}
      </span>
      <div className={`relative h-10 w-[2px] overflow-hidden bg-gradient-to-b ${s.line}`}>
        <span
          className={`conduit-pulse absolute inset-x-0 top-0 h-5 w-full rounded-full ${s.pulse}`}
          style={{ animationDelay: "1.2s" }}
        />
      </div>
    </div>
  );
}
