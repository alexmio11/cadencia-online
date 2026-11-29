import { Music4, Ear, Trophy, Flame, Zap, Target, TrendingUp, ChevronRight, ClipboardList, GraduationCap } from 'lucide-react';
import { cn } from '@/lib/cn';
import { progressToNextLevel } from '@/lib/difficulty';
import type { Profile, ModuleProgress } from '@/lib/progress';
import type { ModuleKey } from '@/lib/difficulty';

interface Props {
  profile: Profile;
  progress: Record<ModuleKey, ModuleProgress>;
  onPick: (m: ModuleKey) => void;
}

const MODULES: { key: ModuleKey; label: string; desc: string; icon: React.ReactNode; gradient: string; ring: string }[] = [
  {
    key: 'lectura',
    label: 'Lectura de Partitura',
    desc: 'Identifica notas en el pentagrama (Clave de Sol)',
    icon: <ClipboardList className="h-6 w-6" />,
    gradient: 'from-sky-500/20 to-cyan-500/10',
    ring: 'ring-sky-500/30',
  },
  {
    key: 'auditivo',
    label: 'Entrenamiento Auditivo',
    desc: 'Reconoce notas, intervalos y acordes de oído',
    icon: <Ear className="h-6 w-6" />,
    gradient: 'from-emerald-500/20 to-teal-500/10',
    ring: 'ring-emerald-500/30',
  },
  {
    key: 'armar',
    label: 'Armar la Partitura',
    desc: 'Completa la melodía con las notas correctas',
    icon: <Music4 className="h-6 w-6" />,
    gradient: 'from-amber-500/20 to-orange-500/10',
    ring: 'ring-amber-500/30',
  },
];

export function Dashboard({ profile, progress, onPick }: Props) {
  const lvl = progressToNextLevel(profile.total_xp);
  const totalExercises = Object.values(progress).reduce((s, p) => s + p.exercises_completed, 0);
  const totalCorrect = Object.values(progress).reduce((s, p) => s + p.correct_count, 0);
  const overallAcc = totalExercises > 0 ? Math.round((totalCorrect / totalExercises) * 100) : 0;

  return (
    <div className="space-y-6 animate-slide-up">
      {/* Hero / level header */}
      <div className="card overflow-hidden">
        <div className="relative p-6 sm:p-8">
          <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-amber-500/10 blur-3xl" />
          <div className="absolute -left-10 -bottom-20 h-40 w-40 rounded-full bg-sky-500/10 blur-3xl" />
          <div className="relative flex flex-wrap items-center justify-between gap-6">
            <div>
              <p className="text-sm text-slate-400">Bienvenido de nuevo,</p>
              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                {profile.display_name}
              </h1>
              <div className="mt-3 flex flex-wrap items-center gap-2">
                <span className="pill bg-amber-500/15 text-amber-300 ring-1 ring-amber-500/30">
                  <Trophy className="h-3.5 w-3.5" /> Nivel {lvl.level}
                </span>
                <span className="pill bg-orange-500/15 text-orange-300 ring-1 ring-orange-500/30">
                  <Flame className="h-3.5 w-3.5" /> {profile.streak_days} {profile.streak_days === 1 ? 'día' : 'días'} de racha
                </span>
                <span className="pill bg-sky-500/15 text-sky-300 ring-1 ring-sky-500/30">
                  <Zap className="h-3.5 w-3.5" /> {profile.total_xp} XP
                </span>
                <span className="pill bg-emerald-500/15 text-emerald-300 ring-1 ring-emerald-500/30">
                  <Target className="h-3.5 w-3.5" /> {overallAcc}% precisión
                </span>
              </div>
            </div>
            {/* Level ring */}
            <div className="relative h-24 w-24 shrink-0">
              <svg className="h-full w-full -rotate-90" viewBox="0 0 100 100">
                <circle cx="50" cy="50" r="42" fill="none" stroke="#1e293b" strokeWidth="8" />
                <circle
                  cx="50" cy="50" r="42" fill="none" stroke="url(#g)" strokeWidth="8" strokeLinecap="round"
                  strokeDasharray={`${lvl.pct * 264} 264`}
                />
                <defs>
                  <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0" stopColor="#fbbf24" />
                    <stop offset="1" stopColor="#f97316" />
                  </linearGradient>
                </defs>
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-2xl font-black">{lvl.level}</span>
                <span className="text-[10px] uppercase tracking-wide text-slate-500">Nivel</span>
              </div>
            </div>
          </div>
          {/* XP progress */}
          <div className="relative mt-5">
            <div className="flex justify-between text-xs text-slate-400 mb-1">
              <span>{lvl.into} XP</span>
              <span>{lvl.needed} XP para el nivel {lvl.level + 1}</span>
            </div>
            <div className="h-2 w-full overflow-hidden rounded-full bg-slate-800">
              <div className="h-full rounded-full bg-gradient-to-r from-amber-400 to-orange-500 transition-all duration-500" style={{ width: `${lvl.pct * 100}%` }} />
            </div>
          </div>
        </div>
      </div>

      {/* Module cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {MODULES.map((m) => {
          const p = progress[m.key];
          const acc = p.exercises_completed > 0 ? Math.round((p.correct_count / p.exercises_completed) * 100) : 0;
          const diffPct = (p.difficulty / 10) * 100;
          return (
            <button
              key={m.key}
              onClick={() => onPick(m.key)}
              className={cn(
                'group card p-5 text-left ring-1 transition-all duration-200 hover:-translate-y-1 hover:shadow-2xl hover:shadow-black/40',
                m.ring
              )}
            >
              <div className={cn('inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ring-1', m.gradient, m.ring)}>
                <span className="text-slate-100">{m.icon}</span>
              </div>
              <h3 className="mt-4 text-lg font-bold">{m.label}</h3>
              <p className="text-sm text-slate-400">{m.desc}</p>

              <div className="mt-4 space-y-3">
                <div>
                  <div className="flex justify-between text-xs text-slate-400 mb-1">
                    <span>Dificultad</span>
                    <span className="font-semibold text-slate-200">{p.difficulty.toFixed(1)}</span>
                  </div>
                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-800">
                    <div className="h-full rounded-full bg-gradient-to-r from-emerald-400 via-sky-400 via-amber-400 to-rose-500" style={{ width: `${diffPct}%` }} />
                  </div>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-slate-400 flex items-center gap-1"><TrendingUp className="h-3 w-3" /> {p.exercises_completed} hechos</span>
                  <span className="text-slate-400 flex items-center gap-1"><Flame className="h-3 w-3 text-orange-400" /> racha {p.current_streak}</span>
                  <span className="text-slate-400 flex items-center gap-1"><Target className="h-3 w-3 text-sky-400" /> {acc}%</span>
                </div>
              </div>
              <div className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-amber-400 group-hover:gap-2 transition-all">
                Empezar a practicar <ChevronRight className="h-4 w-4" />
              </div>
            </button>
          );
        })}
      </div>

      {/* Stats footer */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <StatCard label="XP total" value={profile.total_xp} icon={<Zap className="h-5 w-5 text-amber-400" />} />
        <StatCard label="Mejor racha" value={Math.max(...Object.values(progress).map((p) => p.best_streak), 0)} icon={<Flame className="h-5 w-5 text-orange-400" />} />
        <StatCard label="Ejercicios" value={totalExercises} icon={<TrendingUp className="h-5 w-5 text-sky-400" />} />
        <StatCard label="Precisión" value={`${overallAcc}%`} icon={<Target className="h-5 w-5 text-emerald-400" />} />
      </div>

      {/* Educational introduction */}
      <div className="card p-6 sm:p-8">
        <div className="flex items-center gap-3 mb-4">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-sky-500/20 to-cyan-500/10 ring-1 ring-sky-500/30">
            <GraduationCap className="h-5 w-5 text-sky-400" />
          </div>
          <h2 className="text-lg font-bold">¿Cómo te ayuda Cadencia?</h2>
        </div>
        <div className="space-y-4 text-sm text-slate-300 leading-relaxed">
          <p>
            Cadencia es una plataforma de teoría musical gamificada que convierte el aprendizaje en una
            experiencia interactiva. Mediante ejercicios visuales y auditivos, los estudiantes desarrollan
            habilidades fundamentales como la lectura a primera vista, el reconocimiento de intervalos y la
            construcción de melodías, todo a su propio ritmo.
          </p>
          <p>
            El modo de <strong className="text-slate-100">Lectura de Partitura</strong> entrena la
            identificación de notas en el pentagrama con Clave de Sol, desde las notas básicas hasta líneas
            adicionales y alteraciones. El <strong className="text-slate-100">Entrenamiento Auditivo</strong>
            afina el oído con notas, intervalos melódicos y acordes, mientras que <strong className="text-slate-100">Armar la Partitura</strong>
            desafía al estudiante a completar melodías incompletas, reforzando la comprensión de las relaciones
            entre notas.
          </p>
          <p>
            Cada ejercicio ajusta su dificultad automáticamente según tu desempeño, de modo que siempre estés
            en el nivel adecuado para progresar sin frustrarte. Practica unos minutos al día, acumula puntos
            de experiencia, sube de nivel y mantén tu racha para construir una base sólida en teoría musical.
          </p>
        </div>
      </div>
    </div>
  );
}

function StatCard({ label, value, icon }: { label: string; value: React.ReactNode; icon: React.ReactNode }) {
  return (
    <div className="card p-4">
      <div className="flex items-center gap-2 text-slate-400 text-xs uppercase tracking-wide">{icon} {label}</div>
      <div className="mt-1 text-2xl font-black">{value}</div>
    </div>
  );
}
