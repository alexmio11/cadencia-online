import { useState } from 'react';
import { ArrowLeft, BookOpen, ChevronDown, Music2, Clock, Ear } from 'lucide-react';
import { cn } from '@/lib/cn';
import { Staff, noteToStaffNote } from './Staff';

interface Article {
  id: string;
  title: string;
  icon: React.ReactNode;
  intro: string;
  sections: { heading: string; body: React.ReactNode }[];
}

export function TheoryGuide({ onBack }: { onBack: () => void }) {
  const [open, setOpen] = useState<string | null>('staff');

  const articles: Article[] = [
    {
      id: 'staff',
      title: 'Cómo leer el pentagrama (Clave de Sol)',
      icon: <Music2 className="h-5 w-5" />,
      intro:
        'El pentagrama es el conjunto de cinco líneas y cuatro espacios donde se escriben las notas musicales. En Clave de Sol, las notas se leen de abajo hacia arriba.',
      sections: [
        {
          heading: 'Las líneas del pentagrama',
          body: (
            <div className="space-y-3">
              <p>
                De abajo hacia arriba, las cinco líneas corresponden a las notas{' '}
                <strong className="text-amber-300">Mi, Sol, Si, Re, Fa</strong>.
              </p>
              <div className="rounded-xl bg-slate-950/60 ring-1 ring-slate-800 p-3 flex justify-center">
                <Staff
                  notes={[
                    noteToStaffNote(64, { label: 'Mi' }),
                    noteToStaffNote(67, { label: 'Sol' }),
                    noteToStaffNote(71, { label: 'Si' }),
                    noteToStaffNote(74, { label: 'Re' }),
                    noteToStaffNote(77, { label: 'Fa' }),
                  ]}
                  width={340}
                  height={150}
                />
              </div>
            </div>
          ),
        },
        {
          heading: 'Los espacios del pentagrama',
          body: (
            <div className="space-y-3">
              <p>
                De abajo hacia arriba, los cuatro espacios corresponden a las notas{' '}
                <strong className="text-amber-300">Fa, La, Do, Mi</strong>.
              </p>
              <div className="rounded-xl bg-slate-950/60 ring-1 ring-slate-800 p-3 flex justify-center">
                <Staff
                  notes={[
                    noteToStaffNote(65, { label: 'Fa' }),
                    noteToStaffNote(69, { label: 'La' }),
                    noteToStaffNote(72, { label: 'Do' }),
                    noteToStaffNote(76, { label: 'Mi' }),
                  ]}
                  width={300}
                  height={150}
                />
              </div>
              <p className="text-sm text-slate-400">
                Un truco para memorizar las líneas: <em>«Mi Sol Si Re Fa»</em>. Y para los espacios:{' '}
                <em>«Fa La Do Mi»</em>.
              </p>
            </div>
          ),
        },
        {
          heading: 'Líneas adicionales',
          body: (
            <p>
              Cuando una nota es más grave o más aguda que el pentagrama, se añaden{' '}
              <strong className="text-amber-300">líneas adicionales</strong> cortas encima o debajo.
              El <strong>Do central</strong> (Do4) se escribe en una línea adicional por debajo del
              pentagrama.
            </p>
          ),
        },
      ],
    },
    {
      id: 'durations',
      title: 'Duraciones de las notas',
      icon: <Clock className="h-5 w-5" />,
      intro:
        'La duración de una nota indica cuánto tiempo debe sonar. Se representa con la forma de la nota en el pentagrama.',
      sections: [
        {
          heading: 'Valores básicos',
          body: (
            <div className="space-y-2">
              <Row name="Redonda" desc="4 tiempos" dots={<span className="text-2xl">𝅝</span>} />
              <Row name="Blanca" desc="2 tiempos" dots={<span className="text-2xl">𝅗𝅥</span>} />
              <Row name="Negra" desc="1 tiempo" dots={<span className="text-2xl">♩</span>} />
              <Row name="Corchea" desc="½ tiempo" dots={<span className="text-2xl">♪</span>} />
              <Row name="Semicorchea" desc="¼ de tiempo" dots={<span className="text-2xl">♬</span>} />
              <p className="text-sm text-slate-400 mt-3">
                Cada valor dura la mitad que el anterior: una blanca dura lo mismo que dos negras, y
                una negra dura lo mismo que dos corcheas.
              </p>
            </div>
          ),
        },
        {
          heading: 'Silencios',
          body: (
            <p>
              Así como existen notas, existen <strong className="text-amber-300">silencios</strong>:
              símbolos que indican cuánto tiempo NO se debe tocar. Cada tipo de nota tiene su
              silencio equivalente con la misma duración.
            </p>
          ),
        },
      ],
    },
    {
      id: 'accidentals',
      title: 'Notas especiales y alteraciones',
      icon: <span className="text-xl leading-none">♯</span>,
      intro:
        'Las alteraciones son símbolos que modifican la altura de una nota natural medio tono (un semitono) hacia arriba o hacia abajo, o que restauran su altura original.',
      sections: [
        {
          heading: 'Los tres símbolos',
          body: (
            <div className="space-y-2">
              <Row
                name="Sostenido (♯)"
                desc="sube la nota 1 semitono"
                dots={<span className="font-mono text-amber-300">Do → Do♯</span>}
              />
              <Row
                name="Bemol (♭)"
                desc="baja la nota 1 semitono"
                dots={<span className="font-mono text-amber-300">Mi → Mi♭</span>}
              />
              <Row
                name="Becuadro (♮)"
                desc="restaura la nota natural"
                dots={<span className="font-mono text-amber-300">Do♯ → Do</span>}
              />
            </div>
          ),
        },
        {
          heading: 'Qué significa cada uno',
          body: (
            <div className="space-y-3">
              <p>
                El <strong className="text-amber-300">sostenido (♯)</strong> sube una nota natural un
                semitono. Por ejemplo, <strong>Do♯</strong> suena justo después de Do, más agudo.
              </p>
              <p>
                El <strong className="text-amber-300">bemol (♭)</strong> baja una nota natural un
                semitono. Por ejemplo, <strong>Mi♭</strong> suena justo antes de Mi, más grave.
              </p>
              <p>
                El <strong className="text-amber-300">becuadro (♮)</strong> anula un sostenido o bemol
                anterior y devuelve la nota a su estado natural. Se usa sobre todo después de que una
                alteración ya se haya aplicado en el compás.
              </p>
            </div>
          ),
        },
        {
          heading: 'Consejos para los juegos',
          body: (
            <div className="space-y-3">
              <div className="rounded-xl bg-slate-800/40 ring-1 ring-slate-800 p-4">
                <h4 className="font-bold text-slate-100 mb-1.5">En Lectura de Partitura</h4>
                <p className="text-slate-300">
                  Fíjate si delante de la nota hay un pequeño símbolo: un rombo relleno con una línea
                  hacia arriba a la derecha es un <strong className="text-amber-300">♯</strong> y la
                  nota será «sostenida»; con curvas suaves hacia la izquierda es un{' '}
                  <strong className="text-amber-300">♭</strong> y será «bemol». Si la nota no tiene
                  símbolo delante, es natural. Al responder, elige la opción que incluye el símbolo
                  cuando lo veas (por ejemplo «Fa♯», no «Fa»).
                </p>
              </div>
              <div className="rounded-xl bg-slate-800/40 ring-1 ring-slate-800 p-4">
                <h4 className="font-bold text-slate-100 mb-1.5">En Entrenamiento Auditivo</h4>
                <p className="text-slate-300">
                  Escucha si la segunda nota suena «más tensa» o «fuera del tono natural»: los
                  semitonos creados por alteraciones producen intervalos de sonido distintivo, más
                  cromático. Un truco útil: canta mentalmente la nota que escuchaste y compárala con
                  la versión natural que conoces; si es ligeramente más aguda, es sostenido; si es
                  más grave, es bemol.
                </p>
              </div>
              <div className="rounded-xl bg-slate-800/40 ring-1 ring-slate-800 p-4">
                <h4 className="font-bold text-slate-100 mb-1.5">En Armar la Partitura</h4>
                <p className="text-slate-300">
                  Antes de elegir la nota que falta, mira las notas vecinas: si alguna lleva
                  alteración en el mismo compás, es probable que la nota faltada también la lleve o
                  que el becuadro la cancele. Busca coherencia melódica: si la melodía sube por
                  grados (Do, Re, Mi…), la nota que falta seguirá ese patrón.
                </p>
              </div>
            </div>
          ),
        },
      ],
    },
    {
      id: 'intervals',
      title: 'Intervalos musicales',
      icon: <Ear className="h-5 w-5" />,
      intro:
        'Un intervalo es la distancia entre dos notas. Se nombra con un número (2ª, 3ª, 5ª…) y una cualidad (mayor, menor, justa, etc.).',
      sections: [
        {
          heading: 'Intervalos simples',
          body: (
            <div className="space-y-2">
              <Row name="2ª menor" desc="1 semitono" dots={<span className="font-mono text-amber-300">Do – Re♭</span>} />
              <Row name="2ª mayor" desc="2 semitonos" dots={<span className="font-mono text-amber-300">Do – Re</span>} />
              <Row name="3ª menor" desc="3 semitonos" dots={<span className="font-mono text-amber-300">Do – Mi♭</span>} />
              <Row name="3ª mayor" desc="4 semitonos" dots={<span className="font-mono text-amber-300">Do – Mi</span>} />
              <Row name="4ª justa" desc="5 semitonos" dots={<span className="font-mono text-amber-300">Do – Fa</span>} />
              <Row name="5ª justa" desc="7 semitonos" dots={<span className="font-mono text-amber-300">Do – Sol</span>} />
              <Row name="6ª mayor" desc="9 semitonos" dots={<span className="font-mono text-amber-300">Do – La</span>} />
              <Row name="8ª (octava)" desc="12 semitonos" dots={<span className="font-mono text-amber-300">Do – Do</span>} />
            </div>
          ),
        },
        {
          heading: 'Cómo se cuentan',
          body: (
            <p>
              El número del intervalo se cuenta incluyendo ambas notas. Por ejemplo, de{' '}
              <strong className="text-amber-300">Do a Mi</strong> hay una 3ª (Do=1, Re=2, Mi=3). La
              cualidad (mayor, menor, justa) depende de la cantidad de semitonos entre las dos notas.
            </p>
          ),
        },
        {
          heading: 'Melódico vs. armónico',
          body: (
            <p>
              Un intervalo <strong className="text-amber-300">melódico</strong> se forma cuando las
              dos notas suenan una tras otra. Un intervalo{' '}
              <strong className="text-amber-300">armónico</strong> se forma cuando suenan al mismo
              tiempo (como en un acorde).
            </p>
          ),
        },
      ],
    },
  ];

  return (
    <div className="space-y-6 animate-slide-up">
      <div className="card p-6 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-sky-500/20 to-cyan-500/10 ring-1 ring-sky-500/30">
              <BookOpen className="h-6 w-6 text-sky-400" />
            </div>
            <div>
              <h1 className="text-2xl font-extrabold tracking-tight">Guía de Teoría Musical</h1>
              <p className="text-sm text-slate-400">
                Aprende los fundamentos antes de practicar con los juegos.
              </p>
            </div>
          </div>
          <button onClick={onBack} className="btn-secondary text-sm">
            <ArrowLeft className="h-4 w-4" /> Volver a Practicar
          </button>
        </div>
      </div>

      <div className="space-y-3">
        {articles.map((art) => {
          const isOpen = open === art.id;
          return (
            <div key={art.id} className="card overflow-hidden ring-1 ring-slate-800">
              <button
                onClick={() => setOpen(isOpen ? null : art.id)}
                className="flex w-full items-center justify-between gap-3 p-5 text-left transition-colors hover:bg-slate-800/40"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-slate-800 text-sky-400">
                    {art.icon}
                  </span>
                  <h2 className="text-base font-bold">{art.title}</h2>
                </div>
                <ChevronDown
                  className={cn(
                    'h-5 w-5 text-slate-400 transition-transform duration-200',
                    isOpen && 'rotate-180'
                  )}
                />
              </button>
              {isOpen && (
                <div className="animate-slide-up border-t border-slate-800 px-5 pb-5 pt-4 space-y-5">
                  <p className="text-sm text-slate-300 leading-relaxed">{art.intro}</p>
                  {art.sections.map((sec, i) => (
                    <div key={i}>
                      <h3 className="text-sm font-bold text-amber-300 mb-2">{sec.heading}</h3>
                      <div className="text-sm text-slate-300 leading-relaxed">{sec.body}</div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

function Row({ name, desc, dots }: { name: string; desc: string; dots: React.ReactNode }) {
  return (
    <div className="flex items-center justify-between rounded-lg bg-slate-800/40 px-3 py-2 ring-1 ring-slate-800">
      <div className="flex items-center gap-3">
        <span className="font-semibold text-slate-100">{name}</span>
        <span className="text-xs text-slate-400">{desc}</span>
      </div>
      <span className="text-slate-200">{dots}</span>
    </div>
  );
}
