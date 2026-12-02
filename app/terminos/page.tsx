import LegalPage from "@/components/LegalPage";

export const metadata = { title: "Términos del servicio · Fitra" };

const CONTACTO = "diegoabc1999@gmail.com";

export default function Terminos() {
  return (
    <LegalPage title="Términos del servicio" updated="2 de diciembre de 2026">
      <p>
        Estos términos regulan el uso de <b>Fitra</b> y de <b>Content Factory</b>, ambos operados por Alejandro Castillo.
        Al usar el servicio aceptas estos términos.
      </p>

      <h2>1. El servicio</h2>
      <p>
        Fitra es una plataforma de entrenamiento, nutrición y seguimiento con coach. Content Factory es una herramienta
        interna para crear vídeos y publicarlos en las cuentas propias del responsable en Facebook, Instagram, YouTube y TikTok.
      </p>

      <h2>2. Uso correcto</h2>
      <ul>
        <li>Usa el servicio de forma legal y sin intentar acceder a datos o cuentas de otras personas.</li>
        <li>Eres responsable del contenido que subes y de que tengas derecho a usarlo.</li>
        <li>Las recomendaciones de entrenamiento y nutrición son orientativas y no sustituyen el consejo médico.</li>
      </ul>

      <h2>3. Plataformas de terceros</h2>
      <p>
        Al conectar una cuenta de YouTube, Meta o TikTok también se aplican sus condiciones, incluidos los{" "}
        <a href="https://www.youtube.com/t/terms" target="_blank" rel="noreferrer">Términos del Servicio de YouTube</a>.
        El acceso se puede revocar en cualquier momento desde cada plataforma.
      </p>

      <h2>4. Disponibilidad y responsabilidad</h2>
      <p>
        Intentamos que el servicio funcione siempre, pero puede haber interrupciones. En la medida que permita la ley, no
        respondemos de daños indirectos derivados del uso del servicio.
      </p>

      <h2>5. Privacidad</h2>
      <p>El tratamiento de datos se explica en la <a href="/privacidad">política de privacidad</a>.</p>

      <h2>6. Cambios y contacto</h2>
      <p>
        Podemos actualizar estos términos; la fecha de arriba indica la última versión. Para cualquier duda:{" "}
        <a href={`mailto:${CONTACTO}`}>{CONTACTO}</a>.
      </p>
    </LegalPage>
  );
}
