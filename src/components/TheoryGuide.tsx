import { useState } from 'react';
import { BookOpen, ChevronDown, Music2, Clock, Ear } from 'lucide-react';
import { cn } from '@/lib/cn';
import { Staff, noteToStaffNote } from './Staff';

interface Article {
  id: string;
  title: string;
  icon: React.ReactNode;
  intro: string;
  sections: { heading: string; body: React.ReactNode }[];
}

export function TheoryGuide() {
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
