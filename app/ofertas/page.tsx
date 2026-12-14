"use client";

import { useState } from "react";
import { Check, ArrowRight, Lock } from "lucide-react";

/**
 * /ofertas — BOCETO de la página de ventas de Coach (escalera low / medium / high).
 *
 * Sin pagos reales todavía: cada botón lee un Stripe Payment Link de una variable
 * NEXT_PUBLIC_STRIPE_LINK_*. Si la variable no existe, el botón queda desactivado
 * («Muy pronto»). Apple Pay lo muestra Stripe solo en su página de pago, sin
 * configurar nada aquí.
 *
 * Precios aprobados por Alejo el 14-dic-2026 (USD y EUR redondeados).
 */

type Moneda = "USD" | "EUR";

const C = {
  bg: "#0A0C10",
  panel: "#13161C",
  border: "rgba(201,206,214,0.14)",
  ink: "#F4F5F7",
  dim: "#9AA1AC",
  silver: "#C9CED6",
  silverDeep: "#8E959F",
};

const LINKS = {
  rutina: process.env.NEXT_PUBLIC_STRIPE_LINK_RUTINA,
  libro: process.env.NEXT_PUBLIC_STRIPE_LINK_LIBRO,
  combo: process.env.NEXT_PUBLIC_STRIPE_LINK_COMBO,
  semanal: process.env.NEXT_PUBLIC_STRIPE_LINK_SEMANAL,
};

const PLAZAS_TT90 = 5;

type Oferta = {
  id: keyof typeof LINKS;
  nivel: string;
  nombre: string;
  precio: Record<Moneda, string>;
  antes?: Record<Moneda, string>;
  nota?: string;
  incluye: string[];
  destacada?: boolean;
};

const LOW: Oferta[] = [
  {
    id: "rutina",
    nivel: "Rutina",
    nombre: "Tu plan de 8 semanas",
    precio: { USD: "9,90 USD", EUR: "9,90 €" },
    incluye: ["1 de 24 planes según tu nivel, días y foco", "En PDF y cargado en Fitra", "Progresión semana a semana"],
  },
  {
    id: "combo",
    nivel: "Combo",
    nombre: "Libro + rutina",
    precio: { USD: "22,90 USD", EUR: "22,90 €" },
    antes: { USD: "26,90 USD", EUR: "26,90 €" },
    incluye: [
      "Tu plan de 8 semanas en Fitra",
      "«De Novato a Gymrat» (117 págs.)",
      "Biblioteca de ejercicios, guía de alimentación y 28 comidas",
      "Anatomía y kinesiología (118 págs.)",
    ],
    destacada: true,
  },
  {
    id: "libro",
    nivel: "Libro",
    nombre: "De Novato a Gymrat",
    precio: { USD: "17 USD", EUR: "17 €" },
    incluye: ["117 páginas", "Los 4 bonos del libro", "Llamada gratis de 20 min"],
  },
];

function Boton({ href, children, fuerte }: { href?: string; children: React.ReactNode; fuerte?: boolean }) {
  const base: React.CSSProperties = {
    display: "flex", alignItems: "center", justifyContent: "center", gap: 8, width: "100%",
    padding: "15px 18px", borderRadius: 12, fontWeight: 800, fontSize: 15, textDecoration: "none",
  };
  if (!href) {
    return (
      <span style={{ ...base, background: "transparent", color: C.dim, border: `1px dashed ${C.border}` }}>
        <Lock size={15} /> Muy pronto
      </span>
    );
  }
  return (
    <a href={href} style={{ ...base, background: fuerte ? C.silver : "transparent", color: fuerte ? C.bg : C.ink, border: `1px solid ${fuerte ? C.silver : C.border}` }}>
      {children} <ArrowRight size={16} />
    </a>
  );
}

function Lista({ items }: { items: string[] }) {
  return (
    <ul style={{ listStyle: "none", padding: 0, margin: "0 0 20px", display: "grid", gap: 9 }}>
      {items.map((t) => (
        <li key={t} style={{ display: "flex", gap: 9, fontSize: 14.5, lineHeight: 1.45, color: C.ink }}>
          <Check size={17} color={C.silver} style={{ flexShrink: 0, marginTop: 2 }} /> {t}
        </li>
      ))}
    </ul>
  );
}

export default function Ofertas() {
  const [moneda, setMoneda] = useState<Moneda>("USD");

  return (
    <main style={{ background: C.bg, color: C.ink, minHeight: "100vh", fontFamily: "system-ui, -apple-system, sans-serif" }}>
      <style>{`
        .of-wrap { max-width: 1040px; margin: 0 auto; padding: 0 20px; }
        .of-grid { display: grid; gap: 16px; grid-template-columns: repeat(3, 1fr); }
        .of-grid2 { display: grid; gap: 16px; grid-template-columns: 1fr 1fr; }
        @media (max-width: 820px) { .of-grid, .of-grid2 { grid-template-columns: 1fr; } }
        .of-card { background: ${C.panel}; border: 1px solid ${C.border}; border-radius: 18px; padding: 22px; display: flex; flex-direction: column; }
        .of-kicker { font-size: 11.5px; font-weight: 800; letter-spacing: .14em; text-transform: uppercase; color: ${C.silverDeep}; margin: 0 0 10px; }
      `}</style>

      {/* Barra superior */}
      <div style={{ background: `linear-gradient(90deg, ${C.silverDeep}, ${C.silver})`, color: C.bg, textAlign: "center", fontSize: 13, fontWeight: 800, padding: "9px 12px" }}>
        Transformación 90: solo {PLAZAS_TT90} plazas de lanzamiento
      </div>

      <header className="of-wrap" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "18px 20px" }}>
        <span style={{ fontWeight: 800, letterSpacing: ".06em" }}>ALEJO CASTILLO · COACH</span>
        <div role="group" aria-label="Moneda" style={{ display: "flex", border: `1px solid ${C.border}`, borderRadius: 10, overflow: "hidden" }}>
          {(["USD", "EUR"] as Moneda[]).map((m) => (
            <button key={m} onClick={() => setMoneda(m)} style={{
              padding: "7px 12px", fontWeight: 800, fontSize: 13, border: "none", cursor: "pointer",
              background: moneda === m ? C.silver : "transparent", color: moneda === m ? C.bg : C.dim,
            }}>{m}</button>
          ))}
        </div>
      </header>

      {/* Hero */}
      <section className="of-wrap" style={{ padding: "36px 20px 28px" }}>
        <h1 style={{ fontSize: "clamp(34px, 6vw, 60px)", lineHeight: 1.04, fontWeight: 900, letterSpacing: "-0.03em", margin: "0 0 14px", maxWidth: 760 }}>
          Entrena con un plan hecho para ti, <span style={{ color: C.silver }}>y con alguien que lo revisa.</span>
        </h1>
        <p style={{ color: C.dim, fontSize: 17, lineHeight: 1.55, maxWidth: 620, margin: 0 }}>
          Empieza con una rutina, sube a la revisión semanal o trabaja conmigo 1:1 durante 90 días. Todo dentro de Fitra.
        </p>
      </section>

      {/* Low ticket */}
      <section className="of-wrap" style={{ paddingBottom: 36 }}>
        <p className="of-kicker">Empieza por tu cuenta</p>
        <div className="of-grid">
          {LOW.map((o) => (
            <div key={o.id} className="of-card" style={o.destacada ? { borderColor: C.silver } : undefined}>
              {o.destacada && <span style={{ alignSelf: "flex-start", fontSize: 11, fontWeight: 800, background: C.silver, color: C.bg, borderRadius: 6, padding: "3px 8px", marginBottom: 10 }}>EL MÁS ELEGIDO</span>}
              <p className="of-kicker">{o.nivel}</p>
              <h3 style={{ fontSize: 20, fontWeight: 800, margin: "0 0 8px" }}>{o.nombre}</h3>
              <p style={{ fontSize: 34, fontWeight: 900, margin: "0 0 4px" }}>
                {o.precio[moneda]}{" "}
                {o.antes && <span style={{ fontSize: 15, color: C.dim, textDecoration: "line-through", fontWeight: 700 }}>{o.antes[moneda]}</span>}
              </p>
              <p style={{ fontSize: 12.5, color: C.dim, margin: "0 0 16px" }}>Pago único · Apple Pay, tarjeta y PayPal</p>
              <Lista items={o.incluye} />
              <div style={{ marginTop: "auto" }}>
                <Boton href={LINKS[o.id]} fuerte={o.destacada}>Lo quiero</Boton>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Medium + High */}
      <section className="of-wrap" style={{ paddingBottom: 48 }}>
        <p className="of-kicker">Con mi revisión</p>
        <div className="of-grid2">
          <div className="of-card">
            <p className="of-kicker">Coach Semanal · asincrónico</p>
            <p style={{ fontSize: 34, fontWeight: 900, margin: "0 0 4px" }}>{moneda === "USD" ? "59 USD" : "55 €"}<span style={{ fontSize: 15, color: C.dim }}> /mes</span></p>
            <p style={{ fontSize: 12.5, color: C.dim, margin: "0 0 16px" }}>o {moneda === "USD" ? "149 USD" : "139 €"} por 3 meses</p>
            <Lista items={[
              "Rutina personalizada en Fitra",
              "Registro de comidas con IA (foto, texto o voz)",
              "Cada semana: tu informe + mi audio o vídeo con los ajustes",
              "2 correcciones de técnica por vídeo a la semana",
              "Plan nuevo cada 4 semanas",
            ]} />
            <div style={{ marginTop: "auto" }}><Boton href={LINKS.semanal}>Empezar</Boton></div>
          </div>

          <div className="of-card" style={{ borderColor: C.silver }}>
            <p className="of-kicker">Transformación Total 90 · 1:1</p>
            <p style={{ fontSize: 34, fontWeight: 900, margin: "0 0 4px" }}>{moneda === "USD" ? "497 USD" : "459 €"}</p>
            <p style={{ fontSize: 12.5, color: C.dim, margin: "0 0 16px" }}>o {moneda === "USD" ? "197 USD" : "179 €"} al mes · {PLAZAS_TT90} plazas de lanzamiento</p>
            <Lista items={[
              "Todo lo de Coach Semanal",
              "Videollamada semanal conmigo",
              "WhatsApp directo y técnica sin límite",
              "Garantía: si registras 90 días en Fitra y no llegas al objetivo, te devuelvo el dinero",
            ]} />
            <div style={{ marginTop: "auto" }}>
              <Boton href="https://alejocastillob.netlify.app/#solicitud" fuerte>Agendar llamada gratis</Boton>
            </div>
          </div>
        </div>
      </section>

      <footer className="of-wrap" style={{ borderTop: `1px solid ${C.border}`, padding: "20px", fontSize: 12.5, color: C.dim }}>
        Boceto. Los pagos se activan cuando existan los enlaces de Stripe.
      </footer>
    </main>
  );
}
