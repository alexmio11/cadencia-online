import { useEffect, useState } from 'react';
import { Play, Repeat, Check, X, Volume2 } from 'lucide-react';
import { playNote, playSequence, playCorrectSound, playWrongSound } from '@/lib/audio';
import type { AuditivoExercise } from '@/lib/exercises';
import { cn } from '@/lib/cn';

interface Props {
  exercise: AuditivoExercise;
  exerciseKey: string;
  startRef: React.MutableRefObject<number>;
  onAnswered: (correct: boolean) => void;
}

export function AuditivoPlayer({ exercise, exerciseKey, startRef, onAnswered }: Props) {
  const [selected, setSelected] = useState<number | null>(null);
  const [revealed, setRevealed] = useState(false);
  const [playCount, setPlayCount] = useState(0);

  useEffect(() => {
    setSelected(null);
    setRevealed(false);
    setPlayCount(0);
  }, [exerciseKey]);

  function play() {
    if (exercise.simultaneous) {
      exercise.notes.forEach((n, i) =>
        playNote(n, { duration: 1.4, delay: i * 0.012, type: 'triangle', gain: 0.18 })
      );
    } else {
      playSequence(exercise.notes, { noteDuration: 0.6, gap: 0.22, type: 'triangle' });
    }
    setPlayCount((c) => c + 1);
  }

  useEffect(() => {
    const t = window.setTimeout(play, 250);
    return () => window.clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [exerciseKey]);

  function choose(idx: number) {
    if (revealed) return;
    const correct = idx === exercise.answerIndex;
    setSelected(idx);
    setRevealed(true);
    if (correct) playCorrectSound();
    else playWrongSound();
    onAnswered(correct);
  }

  const cols = exercise.options.length <= 3 ? 'grid-cols-3' : 'grid-cols-2 sm:grid-cols-4';

  return (
    <div className="flex flex-1 flex-col">
      <div className="mb-4 flex items-center justify-between gap-3">
        <div>
          <p className="text-sm text-slate-300">{exercise.question}</p>
          <p className="text-xs text-slate-500">
            {exercise.simultaneous ? 'Sonará un acorde' : 'Las notas sonarán en secuencia'} · puedes repetirlo.
          </p>
        </div>
        <button onClick={play} className="btn-secondary">
          <Play className="h-4 w-4" /> Escuchar
        </button>
      </div>

      <div className="flex items-center justify-center my-6">
        <div
          className={cn(
            'flex h-24 w-24 items-center justify-center rounded-full ring-2 transition-all',
            playCount > 0 ? 'bg-amber-400/10 ring-amber-500/40' : 'bg-slate-800 ring-slate-700'
          )}
        >
          <Volume2 className={cn('h-10 w-10', playCount > 0 ? 'text-amber-400 animate-pulse' : 'text-slate-500')} />
        </div>
      </div>
      <p className="text-center text-xs text-slate-500 -mt-4 mb-4">
        Reproducido {playCount} {playCount === 1 ? 'vez' : 'veces'}
      </p>

      <div className={cn('grid gap-2.5 mt-auto', cols)}>
        {exercise.options.map((opt, idx) => {
          const isCorrect = idx === exercise.answerIndex;
          const isChosen = idx === selected;
          return (
            <button
              key={opt}
              onClick={() => choose(idx)}
              disabled={revealed}
              className={cn(
                'relative rounded-xl px-3 py-3.5 text-sm font-semibold ring-1 transition-all duration-150',
                !revealed && 'bg-slate-800 ring-slate-700 hover:bg-slate-700 hover:ring-amber-500/40 active:scale-[0.98]',
                revealed && isCorrect && 'bg-emerald-500/20 ring-emerald-500/50 text-emerald-200',
                revealed && isChosen && !isCorrect && 'bg-rose-500/20 ring-rose-500/50 text-rose-200',
                revealed && !isCorrect && !isChosen && 'bg-slate-800/50 ring-slate-800 text-slate-500'
              )}
            >
              {opt}
              {revealed && isCorrect && <Check className="absolute right-2 top-2 h-4 w-4 text-emerald-400" />}
              {revealed && isChosen && !isCorrect && <X className="absolute right-2 top-2 h-4 w-4 text-rose-400" />}
            </button>
          );
        })}
      </div>

      {revealed && (
        <button onClick={play} className="btn-ghost text-sm mt-3 self-center">
          <Repeat className="h-4 w-4" /> Escuchar otra vez
        </button>
      )}
    </div>
  );
}
