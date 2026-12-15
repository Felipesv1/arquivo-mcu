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
          <div style={{ color: "#D9B26F", fontSize: 22, letterSpacing: "0.2em", fontWeight: 700 }}>
            EDIÇÃO CINEMA · FASES 1 A 7
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div style={{ fontSize: 70, fontWeight: 900, lineHeight: 1.04 }}>
            TODA A SAGA MARVEL EM ORDEM CRONOLÓGICA
          </div>
          <div style={{ fontSize: 26, color: "#D2CCC2", maxWidth: "960px", lineHeight: 1.35 }}>
            Da Saga do Infinito ao Multiverso e à Era dos X-Men: linha do tempo interativa, personagens e próximos
            capítulos nos cinemas.
          </div>
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 20, color: "#B4AFA6" }}>
          <span>Saga do Infinito · Saga do Multiverso · X-Men</span>
          <span style={{ color: "#D9B26F", fontWeight: 700 }}>arquivo-mcu.vercel.app</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
