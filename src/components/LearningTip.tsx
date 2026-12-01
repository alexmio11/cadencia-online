import { BookOpen, Ear, Lightbulb, Music2, Target } from 'lucide-react';
import type { ModuleKey } from '@/lib/difficulty';
import { difficultyTier } from '@/lib/difficulty';

type Tier = 'easy' | 'medium' | 'hard' | 'expert';

type Tip = {
  title: string;
  explanation: string;
  practice: string;
};

const TIPS: Record<ModuleKey, Record<Tier, Tip>> = {
  lectura: {
    easy: {
      title: 'Memoriza las notas de referencia',
      explanation: 'En la clave de Sol, las líneas son Mi, Sol, Si, Re, Fa y los espacios son Fa, La, Do, Mi.',
      practice: 'Di en voz alta «Mi Sol Si Re Fa» y «Fa La Do Mi» antes de responder.',
    },
    medium: {
      title: 'Lee por pasos, no por adivinanza',
      explanation: 'Primero identifica si la nota está en una línea o en un espacio y después cuenta desde una nota que ya conozcas.',
      practice: 'Usa Mi o Fa como punto de partida y cuenta hacia arriba o hacia abajo hasta la nota mostrada.',
    },
    hard: {
      title: 'Las alteraciones cambian medio tono',
      explanation: 'Un sostenido sube la nota un semitono y un bemol la baja. El símbolo delante de la nota es parte de la respuesta.',
      practice: 'Comprueba siempre la altura y el símbolo antes de elegir entre una nota natural y una alterada.',
    },
    expert: {
      title: 'Domina las líneas adicionales',
      explanation: 'Cuando la nota sale del pentagrama, continúa el orden de las notas naturales y cuenta las líneas cortas con calma.',
      practice: 'Localiza primero la línea o espacio más cercano del pentagrama y avanza por grados conjuntos.',
    },
  },
  auditivo: {
    easy: {
      title: 'Construye una nota de referencia',
      explanation: 'Relacionar cada sonido con una nota conocida ayuda a que el oído aprenda de forma estable.',
      practice: 'Canta suavemente la nota escuchada y compárala con las opciones antes de responder.',
    },
    medium: {
      title: 'Escucha la dirección de la melodía',
      explanation: 'Para saber si subió o bajó, compara la segunda nota con la primera, no con el silencio que queda entre ellas.',
      practice: 'Imagina una flecha: hacia arriba significa que la segunda nota es más aguda; hacia abajo, más grave.',
    },
    hard: {
      title: 'Los semitonos son distancias pequeñas',
      explanation: 'Un intervalo es la distancia entre dos notas. Los intervalos cortos suenan más juntos y los amplios generan más separación.',
      practice: 'Escucha primero si la distancia es pequeña, media o grande y después decide el nombre exacto.',
    },
    expert: {
      title: 'Reconoce el carácter del acorde',
      explanation: 'Los acordes mayores suelen sonar abiertos, los menores más oscuros, y los disminuidos o aumentados producen mayor tensión.',
      practice: 'Escucha el conjunto completo y no te quedes únicamente con la nota más grave.',
    },
  },
  armar: {
    easy: {
      title: 'Busca el patrón de la melodía',
      explanation: 'Las melodías sencillas suelen repetir una forma: suben, bajan o vuelven a una nota de descanso.',
      practice: 'Mira la nota anterior y la siguiente para detectar si falta un paso cercano.',
    },
    medium: {
      title: 'Piensa en la dirección musical',
      explanation: 'Una melodía normalmente conserva una dirección durante varios pasos antes de resolver en una nota estable.',
      practice: 'Observa el contorno completo antes de seleccionar una opción.',
    },
    hard: {
      title: 'Completa la frase, no solo el hueco',
      explanation: 'La nota correcta debe encajar tanto con sus vecinas como con el ritmo y la forma general de la melodía.',
      practice: 'Reproduce la melodía y escucha qué opción hace que la frase suene continua.',
    },
    expert: {
      title: 'Busca la resolución',
      explanation: 'Las frases musicales suelen crear movimiento y después descansar en una nota de llegada. Ese destino es una pista importante.',
      practice: 'Escucha la melodía completa y pregunta qué nota hace que el final se sienta estable.',
    },
  },
};

const MODULE_STYLE: Record<ModuleKey, { icon: React.ReactNode; accent: string; label: string }> = {
  lectura: {
    icon: <Music2 className="h-5 w-5" />,
    accent: 'text-sky-300 bg-sky-500/10 ring-sky-500/20',
    label: 'Lectura de Partitura',
  },
  auditivo: {
    icon: <Ear className="h-5 w-5" />,
    accent: 'text-emerald-300 bg-emerald-500/10 ring-emerald-500/20',
    label: 'Entrenamiento Auditivo',
  },
  armar: {
    icon: <Target className="h-5 w-5" />,
    accent: 'text-amber-300 bg-amber-500/10 ring-amber-500/20',
    label: 'Armar la Partitura',
  },
};

export function LearningTip({ module, difficulty }: { module: ModuleKey; difficulty: number }) {
  const tier = difficultyTier(difficulty);
  const tip = TIPS[module][tier];
  const style = MODULE_STYLE[module];

  return (
    <aside className="card overflow-hidden ring-1 ring-slate-800/80" aria-label="Consejo de aprendizaje">
      <div className="flex items-start gap-3 p-5">
        <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ring-1 ${style.accent}`}>
          <Lightbulb className="h-5 w-5" />
        </div>
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
            <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-amber-400">Pista para este nivel</span>
            <span className="text-xs text-slate-500">· {style.label}</span>
          </div>
          <h3 className="mt-1 text-base font-bold text-slate-100">{tip.title}</h3>
          <p className="mt-2 text-sm leading-relaxed text-slate-300">{tip.explanation}</p>
          <p className="mt-3 flex items-start gap-2 text-sm leading-relaxed text-slate-400">
            <BookOpen className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
            <span><strong className="text-slate-200">Prueba esto:</strong> {tip.practice}</span>
          </p>
        </div>
      </div>
    </aside>
  );
}
