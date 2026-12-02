import LegalPage from "@/components/LegalPage";

export const metadata = { title: "Política de privacidad · Fitra" };

const CONTACTO = "diegoabc1999@gmail.com";

export default function Privacidad() {
  return (
    <LegalPage title="Política de privacidad" updated="2 de diciembre de 2026">
      <p>
        Esta política explica qué datos tratan <b>Fitra</b> (app de entrenamiento y seguimiento con coach) y{" "}
        <b>Content Factory</b> (herramienta interna con la que Alejandro Castillo crea y publica contenido en sus propias
        cuentas de redes sociales), para qué se usan y cómo puedes pedir que se borren.
      </p>

      <h2>1. Responsable</h2>
      <p>Alejandro Castillo. Contacto para cualquier asunto de privacidad: <a href={`mailto:${CONTACTO}`}>{CONTACTO}</a>.</p>

      <h2>2. Datos que tratamos</h2>
      <ul>
        <li><b>Usuarios de Fitra:</b> nombre, correo, datos de entrenamiento, nutrición y progreso que tú registras, y las notificaciones que aceptas recibir.</li>
        <li><b>Content Factory y redes sociales:</b> cuando una cuenta de Facebook, Instagram, YouTube o TikTok se conecta, guardamos el identificador de la cuenta, su nombre público y los tokens de acceso que la plataforma entrega. Solo se conectan cuentas propias del responsable.</li>
        <li><b>Mensajes y comentarios:</b> si alguien comenta o escribe por mensaje directo a nuestras cuentas, podemos guardar el texto, su nombre de usuario público y el identificador que da la plataforma, para responder y llevar el hilo de la conversación.</li>
      </ul>

      <h2>3. Para qué los usamos</h2>
      <ul>
        <li>Prestar el servicio de Fitra (planes, seguimiento y comunicación con tu coach).</li>
        <li>Subir vídeos como borrador, programarlos o publicarlos en nuestras propias cuentas, y leer sus métricas.</li>
        <li>Responder comentarios y mensajes que recibimos.</li>
      </ul>
      <p>No vendemos datos ni los usamos para publicidad de terceros.</p>

      <h2>4. Datos de Google / YouTube</h2>
      <p>
        Content Factory usa los servicios de la API de YouTube solo para subir vídeos a los canales propios del responsable
        y leer la información básica del canal. El uso de la información recibida de las API de Google cumple la{" "}
        <a href="https://developers.google.com/terms/api-services-user-data-policy" target="_blank" rel="noreferrer">Política de Datos de Usuario de los Servicios de las API de Google</a>,
        incluidos los requisitos de uso limitado. También aplican los{" "}
        <a href="https://www.youtube.com/t/terms" target="_blank" rel="noreferrer">Términos del Servicio de YouTube</a> y la{" "}
        <a href="https://policies.google.com/privacy" target="_blank" rel="noreferrer">Política de Privacidad de Google</a>.
        Puedes retirar el acceso en <a href="https://myaccount.google.com/permissions" target="_blank" rel="noreferrer">myaccount.google.com/permissions</a>.
      </p>

      <h2>5. Meta (Facebook e Instagram) y TikTok</h2>
      <p>
        Los datos que llegan de Meta y TikTok se usan solo para lo descrito en el punto 3 y según sus condiciones de
        plataforma. Puedes revocar el acceso desde la configuración de tu cuenta en cada plataforma (apps y sitios web conectados).
      </p>

      <h2>6. Dónde se guardan y cuánto tiempo</h2>
      <p>
        Los datos se guardan en Supabase (Unión Europea) y Vercel, con acceso restringido. Los conservamos mientras la cuenta
        esté activa o sean necesarios para el servicio, y los borramos cuando lo pides o cuando dejan de ser necesarios.
      </p>

      <h2>7. Borrado de datos y tus derechos</h2>
      <p>
        Puedes pedir acceso, corrección o eliminación de tus datos escribiendo a{" "}
        <a href={`mailto:${CONTACTO}?subject=Borrado%20de%20datos`}>{CONTACTO}</a> con el asunto «Borrado de datos» e
        indicando tu usuario o cuenta. Lo atendemos en un plazo máximo de 30 días y te confirmamos cuando esté hecho.
        Si lo deseas, también puedes reclamar ante la autoridad de protección de datos de tu país.
      </p>

      <h2>8. Cambios</h2>
      <p>Si cambiamos esta política, actualizaremos la fecha de arriba.</p>
    </LegalPage>
  );
}
