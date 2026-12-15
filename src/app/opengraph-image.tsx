import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px",
          backgroundColor: "#06070A",
          backgroundImage:
            "radial-gradient(circle at 80% 20%, rgba(230,36,41,0.42), transparent 55%), radial-gradient(circle at 15% 85%, rgba(56,189,248,0.28), transparent 55%)",
          color: "#F8FAFC",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
          <div
            style={{
              backgroundColor: "#E62429",
              color: "#FFFFFF",
              padding: "10px 24px",
              fontSize: 34,
              fontWeight: 900,
              letterSpacing: "0.08em",
            }}
          >
            ARQUIVO MCU
          </div>
          <div style={{ color: "#F5C451", fontSize: 22, letterSpacing: "0.18em", fontWeight: 700 }}>
            FASES 1 A 7 • SEMPRE ATUALIZADO
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div style={{ fontSize: 70, fontWeight: 900, lineHeight: 1.04 }}>
            TODA A SAGA MARVEL EM ORDEM CRONOLÓGICA
          </div>
          <div style={{ fontSize: 26, color: "#CBD5E1", maxWidth: "960px", lineHeight: 1.35 }}>
            Resumos em 60 segundos, linha do tempo interativa, personagens, abertura oficial e radar rumo a Vingadores:
            Doomsday e Guerras Secretas.
          </div>
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 20, color: "#94A3B8" }}>
          <span>Saga do Infinito • Saga do Multiverso • Fase 7</span>
          <span style={{ color: "#F5C451", fontWeight: 700 }}>SEO + GEO • Schema.org • llms.txt</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
