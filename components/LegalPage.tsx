import Link from "next/link";

export default function LegalPage({ title, updated, children }: { title: string; updated: string; children: React.ReactNode }) {
  return (
    <main style={{ maxWidth: 760, margin: "0 auto", padding: "48px 20px 80px", lineHeight: 1.65, fontFamily: "system-ui, -apple-system, sans-serif" }}>
      <Link href="/" style={{ fontSize: 14, opacity: 0.7, textDecoration: "none", color: "inherit" }}>← Fitra</Link>
      <h1 style={{ fontSize: 30, margin: "18px 0 4px" }}>{title}</h1>
      <p style={{ opacity: 0.6, fontSize: 14, marginTop: 0 }}>Última actualización: {updated}</p>
      <div style={{ fontSize: 16 }}>{children}</div>
      <p style={{ marginTop: 40, fontSize: 14, opacity: 0.7 }}>
        <Link href="/privacidad" style={{ color: "inherit" }}>Política de privacidad</Link> ·{" "}
        <Link href="/terminos" style={{ color: "inherit" }}>Términos del servicio</Link>
      </p>
    </main>
  );
}
