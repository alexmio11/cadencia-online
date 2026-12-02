import { useState } from 'react';
import { Send, CheckCircle2, Mail, MessageSquare, User } from 'lucide-react';
import { cn } from '@/lib/cn';

export function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);
  const [error, setError] = useState<string | null>(null);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    if (!name.trim() || !email.trim() || !message.trim()) {
      setError('Por favor, completa todos los campos.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('Introduce un correo electrónico válido.');
      return;
    }
    // In a real deployment this would POST to an edge function or email service.
    setSent(true);
  }

  if (sent) {
    return (
      <div className="card p-8 text-center animate-pop-in max-w-lg mx-auto">
        <CheckCircle2 className="h-12 w-12 text-emerald-400 mx-auto" />
        <h2 className="mt-4 text-xl font-bold">¡Mensaje enviado!</h2>
        <p className="mt-2 text-sm text-slate-400">
          Gracias por escribirnos, {name}. Te responderemos lo antes posible a {email}.
        </p>
        <button
          onClick={() => {
            setSent(false);
            setName('');
            setEmail('');
            setMessage('');
          }}
          className="btn-secondary mt-5"
        >
          Enviar otro mensaje
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-lg mx-auto animate-slide-up">
      <PageHeader
        title="Contacto"
        subtitle="¿Tienes dudas, sugerencias o quieres colaborar? Escríbenos."
      />
      <form onSubmit={submit} className="card p-6 space-y-4">
        <Field label="Nombre" icon={<User className="h-4 w-4" />}>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Tu nombre"
            className="input"
          />
        </Field>
        <Field label="Correo electrónico" icon={<Mail className="h-4 w-4" />}>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="tucorreo@ejemplo.com"
            className="input"
          />
        </Field>
        <Field label="Mensaje" icon={<MessageSquare className="h-4 w-4" />}>
          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Cuéntanos en qué podemos ayudarte…"
            rows={5}
            className="input resize-none"
          />
        </Field>
        {error && <p className="text-sm text-rose-400">{error}</p>}
        <button type="submit" className="btn-primary w-full">
          <Send className="h-4 w-4" /> Enviar mensaje
        </button>
      </form>
    </div>
  );
}

function Field({ label, icon, children }: { label: string; icon: React.ReactNode; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1.5 flex items-center gap-1.5 text-sm font-medium text-slate-300">
        <span className="text-slate-500">{icon}</span> {label}
      </span>
      {children}
    </label>
  );
}

export function PageHeader({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <div className="card p-6 sm:p-8 mb-5">
      <h1 className="text-2xl font-extrabold tracking-tight">{title}</h1>
      {subtitle && <p className="mt-1 text-sm text-slate-400">{subtitle}</p>}
    </div>
  );
}

export function AboutPage() {
  return (
    <div className="max-w-2xl mx-auto animate-slide-up">
      <PageHeader
        title="Sobre Nosotros"
        subtitle="Conoce la misión detrás de Cadencia."
      />
      <div className="card p-6 sm:p-8 space-y-4 text-sm text-slate-300 leading-relaxed">
        <p>
          <strong className="text-slate-100">Cadencia</strong> es una plataforma educativa gratuita
          diseñada para que cualquier persona pueda aprender teoría musical de forma interactiva y
          divertida. Nuestro objetivo es eliminar las barreras económicas del aprendizaje musical.
        </p>
        <p>
          Creemos que la educación musical debe ser accesible para todos. Por eso ofrecemos tres
          modos de juego —Lectura de Partitura, Entrenamiento Auditivo y Armar la Partitura— con un
          sistema de dificultad adaptativa que se ajusta a tu ritmo de aprendizaje.
        </p>
        <p>
          La plataforma se mantiene gratuita y abierta para todos. Nunca cobraremos por acceder a los
          ejercicios, ni por tu progreso ni por las funciones educativas.
        </p>
        <div className="grid grid-cols-3 gap-3 pt-2">
          <Stat value="100%" label="Gratis" />
          <Stat value="3" label="Modos de juego" />
          <Stat value="∞" label="Ejercicios" />
        </div>
      </div>
    </div>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div className="text-center rounded-xl bg-slate-800/40 ring-1 ring-slate-800 py-4">
      <div className="text-2xl font-black text-amber-400">{value}</div>
      <div className="text-xs text-slate-400 mt-1">{label}</div>
    </div>
  );
}

export function PrivacyPage() {
  return (
    <div className="max-w-2xl mx-auto animate-slide-up">
      <PageHeader title="Política de Privacidad" subtitle="Última actualización: noviembre de 2026" />
      <div className="card p-6 sm:p-8 space-y-5 text-sm text-slate-300 leading-relaxed">
        <Section title="1. Información que recopilamos">
          Cadencia almacena tu progreso de aprendizaje (puntos de experiencia, nivel, racha de días y
          estadísticas por módulo) asociado a un identificador anónimo generado automáticamente en tu
          navegador. No recopilamos nombres reales, correos electrónicos ni datos personales a menos
          que nos los envíes voluntariamente a través del formulario de contacto.
        </Section>
        <Section title="2. Cookies, almacenamiento local y medición">
          Utilizamos el almacenamiento local del navegador (localStorage) para recordar tu identificador
          de progreso entre sesiones. También usamos Google Tag Manager para gestionar herramientas de
          medición anónima y conocer cómo se utiliza la plataforma. Estas herramientas pueden emplear
          cookies o tecnologías similares según la configuración de los servicios incluidos en el
          contenedor de medición. No vendemos tus datos personales ni los usamos para identificarte.
        </Section>
        <Section title="3. Publicidad de terceros (Google AdSense)">
          Esta plataforma muestra anuncios a través de redes publicitarias de terceros, que pueden
          utilizar cookies y tecnologías similares para mostrar anuncios relevantes según tus
          intereses. Como usuario, puedes desactivar la publicidad personalizada en la configuración
          de tu cuenta de Google o mediante herramientas como{' '}
          <em>www.aboutads.info/choices</em>. El uso de cookies publicitarias está sujeto a las
          políticas de privacidad de los respectivos proveedores.
        </Section>
        <Section title="4. Datos de rendimiento">
          Registramos métricas anónimas de tu desempeño (aciertos, errores, tiempo de respuesta) para
          ajustar automáticamente la dificultad de los ejercicios. Estos datos no se comparten con
          terceros ni se utilizan para identificarte personalmente.
        </Section>
        <Section title="5. Tus derechos">
          Puedes borrar todo tu progreso en cualquier momento eliminando los datos de almacenamiento
          local de tu navegador. Al hacerlo, tu identificador anónimo y tu progreso se perderán.
        </Section>
        <Section title="6. Contacto">
          Si tienes preguntas sobre esta política, puedes escribirnos desde la página de Contacto.
        </Section>
      </div>
    </div>
  );
}

export function TermsPage() {
  return (
    <div className="max-w-2xl mx-auto animate-slide-up">
      <PageHeader title="Términos y Condiciones" subtitle="Última actualización: noviembre de 2026" />
      <div className="card p-6 sm:p-8 space-y-5 text-sm text-slate-300 leading-relaxed">
        <Section title="1. Aceptación de los términos">
          Al acceder y utilizar Cadencia, aceptas los presentes Términos y Condiciones. Si no estás
          de acuerdo con alguna de las cláusulas, te pedimos que no utilices la plataforma.
        </Section>
        <Section title="2. Uso de la plataforma">
          Cadencia es una herramienta educativa gratuita. Te comprometes a utilizarla con fines
          lícitos y de aprendizaje. No está permitido intentar manipular el sistema de puntuación,
          extraer datos de forma automatizada ni interferir con el funcionamiento de la aplicación.
        </Section>
        <Section title="3. Propiedad intelectual">
          El diseño de la plataforma, los ejercicios generados y los contenidos educativos de la
          Guía de Teoría son originales de Cadencia. Las nomenclaturas musicales y los conceptos
          teóricos son de dominio público.
        </Section>
        <Section title="4. Publicidad">
          La plataforma es gratuita y se financia mediante publicidad. Los anuncios mostrados
          provienen de redes de terceros y Cadencia no se responsabiliza del contenido de dichos
          anuncios ni de las transacciones que realices con los anunciantes.
        </Section>
        <Section title="5. Limitación de responsabilidad">
          Cadencia se ofrece «tal cual» sin garantías de ningún tipo. Aunque nos esforzamos por
          mantener la precisión de los contenidos educativos, no garantizamos la ausencia total de
          errores.
        </Section>
        <Section title="6. Modificaciones">
          Nos reservamos el derecho de modificar estos términos en cualquier momento. Las cambios
          entrarán en vigor al publicarse la versión actualizada en esta página.
        </Section>
      </div>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h2 className="text-base font-bold text-slate-100 mb-1.5">{title}</h2>
      <p>{children}</p>
    </div>
  );
}
