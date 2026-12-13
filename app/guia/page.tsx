import Link from "next/link";
import { ArrowRight, Download, Check, Gift } from "lucide-react";

/**
 * /guia — página de entrega de la guía gratis del Laboratorio del Fitness.
 *
 * Es el enlace de la bio y de los vídeos (no el QR del PDF, que va directo a
 * /onboarding?campana=…). Paso 1: descarga la guía. Paso 2: «reclama tu recompensa»,
 * que es crear la cuenta en Fitra con la campaña: la rutina de la guía queda
 * cargada en la app (ver migrations/011_campaigns.sql, redeem_campaign()).
 */

export const metadata = {
  title: "Tu rutina, hecha tuya · Guía gratis · Fitra",
  description: "Descarga gratis la rutina en casa del Laboratorio del Fitness y llévala lista en Fitra.",
};

const CAMPANA = "guia-casa";
const PDF = "/guias/tu-rutina-hecha-tuya.pdf";

const palette = {
  bg: "#FFFFFF",
  soft: "#F4F5F7",
  panelBorder: "rgba(15,18,24,0.10)",
  ink: "#181B21",
  inkDim: "#6B7280",
  accent: "#3D4451",
  accentDeep: "#181B21",
};

const INCLUYE = [
  "Una rutina completa en casa, solo con tu peso",
  "Cómo ajustarla a tu nivel y cuándo subir",
  "Hecha por un licenciado en Educación Física y Deportes",
];

const RECOMPENSA = [
  "La rutina de la guía, ya cargada en la app",
  "Apuntas series y repeticiones y ves tus récords",
  "Rachas y logros para no fallar",
];

export default function Guia() {
  return (
    <main style={{ background: palette.bg, color: palette.ink, minHeight: "100vh", fontFamily: "system-ui, -apple-system, sans-serif" }}>
      <style>{`
        .gu-wrap { max-width: 560px; margin: 0 auto; padding: 0 20px; }
        .gu-btn { display: flex; align-items: center; justify-content: center; gap: 8px; width: 100%;
          padding: 16px 20px; border-radius: 13px; text-decoration: none; font-weight: 700; font-size: 15.5px; }
      `}</style>

      <div className="gu-wrap" style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "18px 20px" }}>
        <span style={{ fontSize: 13, fontWeight: 800, letterSpacing: "0.08em", textTransform: "uppercase", color: palette.accent }}>
          Laboratorio del Fitness
        </span>
        <span style={{ fontSize: 15, fontWeight: 800 }}>Fitra</span>
      </div>

      <section className="gu-wrap" style={{ textAlign: "center", paddingTop: 12 }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/guias/alien.png" alt="" width={110} height={210} style={{ display: "block", margin: "0 auto 12px", height: 150, width: "auto" }} />
        <p style={{ fontSize: 12, fontWeight: 800, color: palette.accent, textTransform: "uppercase", letterSpacing: "0.12em", margin: "0 0 12px" }}>
          Guía gratis
        </p>
        <h1 style={{ fontSize: "clamp(30px, 8vw, 38px)", lineHeight: 1.12, fontWeight: 800, letterSpacing: "-0.03em", margin: "0 0 14px" }}>
          Tu rutina, hecha tuya
        </h1>
        <p style={{ color: palette.inkDim, fontSize: 16, lineHeight: 1.55, margin: "0 0 22px" }}>
          Vuelve a entrenar en casa, sin material y en tu nivel.
        </p>
      </section>

      {/* Paso 1: descarga */}
      <section className="gu-wrap" style={{ marginTop: 8 }}>
        <div style={{ border: `1px solid ${palette.panelBorder}`, borderRadius: 18, padding: 20 }}>
          <p style={{ fontSize: 12, fontWeight: 800, color: palette.inkDim, margin: "0 0 10px", letterSpacing: "0.08em" }}>PASO 1</p>
          <ul style={{ listStyle: "none", padding: 0, margin: "0 0 18px", display: "grid", gap: 10 }}>
            {INCLUYE.map((t) => (
              <li key={t} style={{ display: "flex", gap: 10, fontSize: 15, lineHeight: 1.45 }}>
                <Check size={18} color={palette.accent} style={{ flexShrink: 0, marginTop: 1 }} /> {t}
              </li>
            ))}
          </ul>
          <a href={PDF} download className="gu-btn" style={{ background: palette.soft, color: palette.ink, border: `1px solid ${palette.panelBorder}` }}>
            <Download size={17} /> Descargar la guía (PDF)
          </a>
        </div>
      </section>

      {/* Paso 2: recompensa */}
      <section className="gu-wrap" style={{ marginTop: 14 }}>
        <div style={{ background: palette.accentDeep, color: "#fff", borderRadius: 18, padding: 20 }}>
          <p style={{ fontSize: 12, fontWeight: 800, opacity: 0.7, margin: "0 0 10px", letterSpacing: "0.08em" }}>PASO 2 · TU RECOMPENSA</p>
          <h2 style={{ fontSize: 22, lineHeight: 1.2, fontWeight: 800, margin: "0 0 14px", display: "flex", gap: 10, alignItems: "center" }}>
            <Gift size={22} /> Tu rutina lista para entrenar en Fitra
          </h2>
          <ul style={{ listStyle: "none", padding: 0, margin: "0 0 18px", display: "grid", gap: 10 }}>
            {RECOMPENSA.map((t) => (
              <li key={t} style={{ display: "flex", gap: 10, fontSize: 15, lineHeight: 1.45, opacity: 0.92 }}>
                <Check size={18} style={{ flexShrink: 0, marginTop: 1 }} /> {t}
              </li>
            ))}
          </ul>
          <Link href={`/onboarding?campana=${CAMPANA}`} className="gu-btn" style={{ background: "#fff", color: palette.accentDeep }}>
            Reclamar mi recompensa <ArrowRight size={17} />
          </Link>
          <p style={{ fontSize: 13, opacity: 0.7, margin: "12px 0 0", textAlign: "center" }}>
            Creas tu cuenta gratis con tu correo y la rutina ya aparece en tu app.
          </p>
        </div>
      </section>

      <section className="gu-wrap" style={{ padding: "28px 20px 56px", textAlign: "center" }}>
        <p style={{ fontSize: 13, color: palette.inkDim, lineHeight: 1.5, margin: 0 }}>
          Información general, no consejo médico.{" "}
          <Link href="/privacidad" style={{ color: "inherit" }}>Privacidad</Link> ·{" "}
          <Link href="/terminos" style={{ color: "inherit" }}>Términos</Link>
        </p>
      </section>
    </main>
  );
}
