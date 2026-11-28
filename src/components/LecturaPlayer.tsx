import { useEffect, useState } from 'react';
import { Play, Repeat, Check, X, Volume2 } from 'lucide-react';
import { playNote, playCorrectSound, playWrongSound } from '@/lib/audio';
import { Staff } from './Staff';
import type { LecturaExercise } from '@/lib/exercises';
import { cn } from '@/lib/cn';

interface Props {
  exercise: LecturaExercise;
  exerciseKey: string;
  startRef: React.MutableRefObject<number>;
  onAnswered: (correct: boolean) => void;
}

export function LecturaPlayer({ exercise, exerciseKey, startRef, onAnswered }: Props) {
  const [selected, setSelected] = useState<number | null>(null);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    setSelected(null);
    setRevealed(false);
  }, [exerciseKey]);

  // Auto-play the note once.
  useEffect(() => {
    const t = window.setTimeout(() => playNote(exercise.note, { duration: 0.7, type: 'sine' }), 250);
    return () => window.clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [exerciseKey]);

  function play() {
    playNote(exercise.note, { duration: 0.7, type: 'sine' });
  }

  function choose(idx: number) {
    if (revealed) return;
    const correct = idx === exercise.answerIndex;
    setSelected(idx);
    setRevealed(true);
    if (correct) playCorrectSound();
    else playWrongSound();
    onAnswered(correct);
  }

  const noteState = revealed ? (selected === exercise.answerIndex ? 'correct' : 'wrong') : 'idle';

  return (
    <div className="flex flex-1 flex-col">
      <div className="mb-4 flex items-center justify-between gap-3">
        <div>
          <p className="text-sm text-slate-300">{exercise.question}</p>
          <p className="text-xs text-slate-500">Clave de Sol · identifica la nota en el pentagrama</p>
        </div>
        <button onClick={play} className="btn-secondary">
          <Volume2 className="h-4 w-4" /> Escuchar
        </button>
      </div>

      {/* Staff */}
      <div className="flex justify-center my-3">
        <div className="rounded-xl bg-slate-950/60 ring-1 ring-slate-800 px-4 py-2">
          <Staff
            notes={[{ midi: exercise.note, state: noteState, label: revealed ? exercise.noteName : undefined }]}
            width={320}
            height={150}
          />
        </div>
      </div>

      {/* Answer buttons */}
      <div className="grid grid-cols-4 sm:grid-cols-7 gap-2 mt-auto">
        {exercise.options.map((opt, idx) => {
          const isCorrect = idx === exercise.answerIndex;
          const isChosen = idx === selected;
          return (
            <button
              key={opt}
              onClick={() => choose(idx)}
              disabled={revealed}
              className={cn(
                'relative rounded-xl px-2 py-3 text-sm font-bold ring-1 transition-all duration-150',
                !revealed && 'bg-slate-800 ring-slate-700 hover:bg-slate-700 hover:ring-amber-500/40 active:scale-[0.98]',
                revealed && isCorrect && 'bg-emerald-500/20 ring-emerald-500/50 text-emerald-200',
                revealed && isChosen && !isCorrect && 'bg-rose-500/20 ring-rose-500/50 text-rose-200',
                revealed && !isCorrect && !isChosen && 'bg-slate-800/50 ring-slate-800 text-slate-500'
              )}
            >
              {opt}
              {revealed && isCorrect && <Check className="absolute right-1 top-1 h-3.5 w-3.5 text-emerald-400" />}
              {revealed && isChosen && !isCorrect && <X className="absolute right-1 top-1 h-3.5 w-3.5 text-rose-400" />}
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
