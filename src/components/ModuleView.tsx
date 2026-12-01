import { useCallback, useMemo, useRef, useState } from 'react';
import { ArrowLeft, BookOpen, Sparkles } from 'lucide-react';
import type { ModuleKey } from '@/lib/difficulty';
import { updateDifficulty } from '@/lib/difficulty';
import type { Profile, ModuleProgress } from '@/lib/progress';
import { recordExercise } from '@/lib/progress';
import { makeExercise } from '@/lib/exercises';
import { ExerciseHost } from './ExerciseHost';
import { LecturaPlayer } from './LecturaPlayer';
import { AuditivoPlayer } from './AuditivoPlayer';
import { ArmarPlayer } from './ArmarPlayer';
import { LearningTip } from './LearningTip';

const MODULE_LABELS: Record<ModuleKey, string> = {
  lectura: 'Lectura de Partitura',
  auditivo: 'Entrenamiento Auditivo',
  armar: 'Armar la Partitura',
};

interface Props {
  module: ModuleKey;
  profile: Profile;
  progress: ModuleProgress;
  onBack: () => void;
  onUpdated: (profile: Profile, progress: ModuleProgress) => void;
  onOpenGuide: () => void;
}

export function ModuleView({ module, profile, progress, onBack, onUpdated, onOpenGuide }: Props) {
  const [exKey, setExKey] = useState(0);
  const [consecutiveErrors, setConsecutiveErrors] = useState(0);
  const [showHelpModal, setShowHelpModal] = useState(false);
  const startRef = useRef<number>(performance.now());
  const localProgress = useRef<ModuleProgress>(progress);
  const localProfile = useRef<Profile>(profile);

  localProgress.current = progress;
  localProfile.current = profile;

  // Generate the exercise only when the exercise key or module changes, so it
  // stays stable across re-renders (e.g. after progress is persisted).
  const exercise = useMemo(
    () => makeExercise(module, localProgress.current.difficulty),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [module, exKey]
  );

  const handleSubmit = useCallback(
    (correct: boolean, responseMs: number): number => {
      if (correct) {
        setConsecutiveErrors(0);
      } else {
        setConsecutiveErrors((count) => {
          const nextCount = count + 1;
          if (nextCount >= 3) {
            setShowHelpModal(true);
            return 0;
          }
          return nextCount;
        });
      }

      const p = localProgress.current;
      const prof = localProfile.current;
      const maxMs = 8000;
      const speed = Math.max(0, Math.min(1, 1 - responseMs / maxMs));
      const newStreak = correct ? p.current_streak + 1 : 0;
      const upd = updateDifficulty(
        { correct, speed, streak: newStreak, currentDifficulty: p.difficulty },
        p.skill_score
      );

      recordExercise(prof, p, {
        module,
        difficulty: p.difficulty,
        correct,
        responseMs,
        xpEarned: upd.xpEarned,
        newDifficulty: upd.difficulty,
        newSkill: upd.skillScore,
        newStreak,
      })
        .then(({ profile: np, progress: npr }) => {
          localProfile.current = np;
          localProgress.current = npr;
          onUpdated(np, npr);
        })
        .catch((e) => console.error('recordExercise failed', e));

      return upd.xpEarned;
    },
    [module, onUpdated]
  );

  const handleNext = useCallback(() => {
    setExKey((k) => k + 1);
    startRef.current = performance.now();
  }, []);

  return (
    <div className="space-y-5 animate-slide-up">
      <div className="flex items-center justify-between">
        <button onClick={onBack} className="btn-ghost text-sm">
          <ArrowLeft className="h-4 w-4" /> Panel
        </button>
        <div className="flex items-center gap-1.5 text-xs text-slate-400">
          <Sparkles className="h-3.5 w-3.5 text-amber-400" /> Dificultad adaptativa activa
        </div>
      </div>

      <ExerciseHost
        moduleLabel={MODULE_LABELS[module]}
        difficulty={localProgress.current.difficulty}
        streak={localProgress.current.current_streak}
        bestStreak={localProgress.current.best_streak}
        exercisesCompleted={localProgress.current.exercises_completed}
        correctCount={localProgress.current.correct_count}
        onSubmit={handleSubmit}
        onNext={handleNext}
        exerciseKey={`${module}-${exKey}`}
      >
        {(state) => {
          // Include the host's attempt counter so child players reset their
          // revealed state when the user presses "Reintentar".
          const childKey = `${module}-${exKey}-a${state.attempt}`;
          if (exercise.kind === 'lectura') {
            return (
              <LecturaPlayer
                exercise={exercise.data}
                exerciseKey={childKey}
                startRef={startRef}
                onAnswered={(correct) => state.answer(correct)}
              />
            );
          }
          if (exercise.kind === 'auditivo') {
            return (
              <AuditivoPlayer
                exercise={exercise.data}
                exerciseKey={childKey}
                startRef={startRef}
                onAnswered={(correct) => state.answer(correct)}
              />
            );
          }
          return (
            <ArmarPlayer
              exercise={exercise.data}
              exerciseKey={childKey}
              startRef={startRef}
              onAnswered={(correct) => state.answer(correct)}
            />
          );
        }}
      </ExerciseHost>

      <LearningTip module={module} difficulty={localProgress.current.difficulty} />

      {showHelpModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 px-4 backdrop-blur-sm" role="presentation">
          <div
            className="w-full max-w-md rounded-2xl border border-slate-700 bg-slate-900 p-6 shadow-2xl shadow-black/50 animate-pop-in"
            role="dialog"
            aria-modal="true"
            aria-labelledby="help-modal-title"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-500/15 text-amber-300 ring-1 ring-amber-500/30">
              <BookOpen className="h-6 w-6" />
            </div>
            <h2 id="help-modal-title" className="mt-4 text-xl font-bold text-slate-100">
              Un pequeño repaso puede ayudarte
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-300">
              Has encontrado tres respuestas difíciles seguidas. Revisa la Guía de Teoría Musical para
              reforzar los conceptos y vuelve a practicar cuando te sientas preparado.
            </p>
            <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
              <button
                onClick={() => setShowHelpModal(false)}
                className="btn-secondary"
              >
                Seguir practicando
              </button>
              <button
                onClick={() => {
                  setShowHelpModal(false);
                  onOpenGuide();
                }}
                className="btn-primary"
              >
                Ir a Guía de Teoría
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
