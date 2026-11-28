import { useEffect, useRef, useState } from 'react';
import { AudioLines, RotateCcw, ChevronRight, Trophy, Flame, Zap, Target } from 'lucide-react';
import { cn } from '@/lib/cn';
import { difficultyTier } from '@/lib/difficulty';

export interface ExerciseHostProps {
  moduleLabel: string;
  difficulty: number;
  streak: number;
  bestStreak: number;
  exercisesCompleted: number;
  correctCount: number;
  // Render the exercise body. `submit` is called with correctness + responseMs.
  children: (state: ExerciseState) => React.ReactNode;
  // Called when the user answers. Return the XP actually awarded so the host
  // can show an accurate badge.
  onSubmit: (correct: boolean, responseMs: number) => number;
  onNext: () => void;
  exerciseKey: string; // changes when a new exercise loads
}

export interface ExerciseState {
  correct: boolean | null;
  selectedIndex: number | null;
  flash: 'correct' | 'wrong' | null;
  // Call to record an answer.
  answer: (correct: boolean, selectedIndex?: number) => void;
  // Reset for next attempt (replay).
  replay: () => void;
  // Increments each time the user hits "Reintentar", so child players can
  // reset their internal revealed state alongside the host.
  attempt: number;
}

const tierColor: Record<string, string> = {
  easy: 'text-emerald-400',
  medium: 'text-sky-400',
  hard: 'text-amber-400',
  expert: 'text-rose-400',
};

const tierLabelMap: Record<string, string> = {
  easy: 'Fácil',
  medium: 'Media',
  hard: 'Difícil',
  expert: 'Experto',
};

export function ExerciseHost(props: ExerciseHostProps) {
  const { moduleLabel, difficulty, streak, bestStreak, exercisesCompleted, correctCount, onSubmit, onNext, exerciseKey } = props;

  const [correct, setCorrect] = useState<boolean | null>(null);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [flash, setFlash] = useState<'correct' | 'wrong' | null>(null);
  const [xpGained, setXpGained] = useState<number | null>(null);
  const [attempt, setAttempt] = useState(0);
  const startRef = useRef<number>(performance.now());
  const flashTimer = useRef<number | null>(null);

  // Reset on new exercise.
  useEffect(() => {
    setCorrect(null);
    setSelectedIndex(null);
    setFlash(null);
    setXpGained(null);
    setAttempt(0);
    startRef.current = performance.now();
    return () => {
      if (flashTimer.current) window.clearTimeout(flashTimer.current);
    };
  }, [exerciseKey]);

  function answer(isCorrect: boolean, idx?: number) {
    if (correct !== null) return;
    const responseMs = Math.round(performance.now() - startRef.current);
    setCorrect(isCorrect);
    if (idx !== undefined) setSelectedIndex(idx);
    setFlash(isCorrect ? 'correct' : 'wrong');
    if (flashTimer.current) window.clearTimeout(flashTimer.current);
    flashTimer.current = window.setTimeout(() => setFlash(null), 700);
    const xp = onSubmit(isCorrect, responseMs);
    setXpGained(xp);
  }

  function replay() {
    setCorrect(null);
    setSelectedIndex(null);
    setFlash(null);
    setXpGained(null);
    setAttempt((a) => a + 1);
    startRef.current = performance.now();
  }

  const tier = difficultyTier(difficulty);
  const tierLabel = tierLabelMap[tier];
  const accuracy = exercisesCompleted > 0 ? Math.round((correctCount / exercisesCompleted) * 100) : 0;

  return (
    <div className="space-y-5">
      {/* Header strip */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-amber-400/20 to-orange-500/20 ring-1 ring-amber-500/30">
            <AudioLines className="h-5 w-5 text-amber-400" />
          </div>
          <div>
            <h2 className="text-lg font-bold leading-tight">{moduleLabel}</h2>
            <p className="text-xs text-slate-400">
              Dificultad <span className={cn('font-semibold', tierColor[tier])}>{tierLabel}</span> · {difficulty.toFixed(1)}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Stat icon={<Flame className="h-4 w-4 text-orange-400" />} label="Racha" value={streak} />
          <Stat icon={<Trophy className="h-4 w-4 text-amber-400" />} label="Mejor" value={bestStreak} />
          <Stat icon={<Target className="h-4 w-4 text-sky-400" />} label="Prec." value={`${accuracy}%`} />
        </div>
      </div>

      {/* Difficulty bar */}
      <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-800">
        <div
          className="h-full rounded-full bg-gradient-to-r from-emerald-400 via-sky-400 via-amber-400 to-rose-500 transition-all duration-500"
          style={{ width: `${(difficulty / 10) * 100}%` }}
        />
      </div>

      {/* Exercise body */}
      <div
        className={cn(
          'relative card p-5 sm:p-7 min-h-[280px] flex flex-col',
          flash === 'correct' && 'animate-flash-correct',
          flash === 'wrong' && 'animate-flash-wrong'
        )}
      >
        {props.children({ correct, selectedIndex, flash, answer, replay, attempt })}
        {xpGained !== null && correct !== null && (
          <div className="pointer-events-none absolute right-4 top-4 animate-xp-fly">
            <span className={cn('pill', correct ? 'bg-emerald-500/20 text-emerald-300' : 'bg-slate-700/60 text-slate-300')}>
              <Zap className="h-3 w-3" /> +{xpGained} XP
            </span>
          </div>
        )}
      </div>

      {/* Footer actions */}
      {correct !== null && (
        <div className="flex items-center justify-between animate-slide-up">
          <button onClick={replay} className="btn-ghost text-sm">
            <RotateCcw className="h-4 w-4" /> Reintentar
          </button>
          <button onClick={onNext} className="btn-primary">
            Siguiente <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      )}
    </div>
  );
}

function Stat({ icon, label, value }: { icon: React.ReactNode; label: string; value: React.ReactNode }) {
  return (
    <div className="card px-3 py-1.5 flex items-center gap-2">
      {icon}
      <div className="leading-tight">
        <div className="text-[10px] uppercase tracking-wide text-slate-500">{label}</div>
        <div className="text-sm font-bold text-slate-100">{value}</div>
      </div>
    </div>
  );
}
