import { useEffect, useMemo, useState } from 'react';
import { Play, Check, X, Music4, RotateCcw } from 'lucide-react';
import { playSkeleton, playSequence, playCorrectSound, playWrongSound } from '@/lib/audio';
import { Staff, noteToStaffNote } from './Staff';
import type { ArmarExercise } from '@/lib/exercises';
import { cn } from '@/lib/cn';

interface Props {
  exercise: ArmarExercise;
  exerciseKey: string;
  startRef: React.MutableRefObject<number>;
  onAnswered: (correct: boolean) => void;
}

const DIATONIC_NAME_TO_PC: Record<string, number> = {
  Do: 0, Re: 2, Mi: 4, Fa: 5, Sol: 7, La: 9, Si: 11,
};

// Approximate the MIDI note for a chosen Latin name by using the octave of the
// hole's answer note (so it lands in the same register).
function nameToMidi(name: string, refMidi: number): number {
  const pc = DIATONIC_NAME_TO_PC[name] ?? 0;
  const refPc = refMidi % 12;
  const refOct = Math.floor(refMidi / 12);
  // Choose the octave nearest the reference.
  let candidate = (refOct - 1) * 12 + pc;
  if (candidate < refMidi - 6) candidate += 12;
  if (candidate > refMidi + 6) candidate -= 12;
  return candidate;
}

export function ArmarPlayer({ exercise, exerciseKey, startRef, onAnswered }: Props) {
  const [placed, setPlaced] = useState<number | null>(null); // chosen midi note
  const [revealed, setRevealed] = useState(false);
  const [dragName, setDragName] = useState<string | null>(null);

  useEffect(() => {
    setPlaced(null);
    setRevealed(false);
    setDragName(null);
  }, [exerciseKey]);

  function playSkeletonNow() {
    // Play skeleton with placed note (if any) or hole as silence.
    const seq = exercise.skeleton.map((n, i) =>
      i === exercise.holeIndex ? (placed ?? null) : n
    );
    playSkeleton(seq, { noteDuration: 0.45, gap: 0.16, type: 'sine' });
  }

  // Auto-play skeleton once on new exercise.
  useEffect(() => {
    const t = window.setTimeout(playSkeletonNow, 300);
    return () => window.clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [exerciseKey]);

  function placeNote(name: string) {
    if (revealed) return;
    const midi = nameToMidi(name, exercise.answerNote);
    setPlaced(midi);
    // Play just the placed note.
    playSequence([midi], { noteDuration: 0.4, gap: 0, type: 'sine' });
  }

  function submit() {
    if (revealed || placed === null) return;
    const placedMidi = placed;
    const correctMidi = exercise.answerNote;
    // Correct if the pitch class matches (octave-insensitive for note naming).
    const correct = (placedMidi % 12) === (correctMidi % 12);
    setRevealed(true);
    if (correct) playCorrectSound();
    else playWrongSound();
    // Play the full correct melody for feedback.
    if (correct) {
      window.setTimeout(() => playSequence(exercise.fullMelody, { noteDuration: 0.45, gap: 0.16 }), 350);
    }
    onAnswered(correct);
  }

  const staffNotes = useMemo(() => {
    return exercise.skeleton.map((n, i) => {
      if (i === exercise.holeIndex) {
        if (revealed) {
          const isCorrect = placed !== null && (placed % 12) === (exercise.answerNote % 12);
          return noteToStaffNote(exercise.answerNote, {
            state: isCorrect ? 'correct' : 'wrong',
            label: exercise.options[exercise.answerIndex],
          });
        }
        if (placed !== null) {
          return noteToStaffNote(placed, { state: 'placed' });
        }
        return { midi: exercise.answerNote, isHole: true };
      }
      return noteToStaffNote(n!, { state: 'idle' });
    });
  }, [exercise, placed, revealed]);

  return (
    <div className="flex flex-1 flex-col">
      <div className="mb-4 flex items-center justify-between gap-3">
        <div>
          <p className="text-sm text-slate-300">{exercise.question}</p>
          <p className="text-xs text-slate-500">Arrastra una nota al hueco o tócala para seleccionarla</p>
        </div>
        <button onClick={playSkeletonNow} className="btn-secondary">
          <Play className="h-4 w-4" /> Escuchar
        </button>
      </div>

      {/* Staff with the melody and hole */}
      <div className="flex justify-center my-3">
        <div className="rounded-xl bg-slate-950/60 ring-1 ring-slate-800 px-4 py-2">
          <Staff notes={staffNotes} width={Math.max(320, 70 + exercise.skeleton.length * 44)} height={150} />
        </div>
      </div>

      {/* Drop zone for the hole */}
      <div
        onDragOver={(e) => e.preventDefault()}
        onDrop={(e) => {
          e.preventDefault();
          const name = e.dataTransfer.getData('text/plain');
          if (name) placeNote(name);
        }}
        className={cn(
          'mx-auto mt-2 mb-4 flex h-14 w-40 items-center justify-center rounded-xl border-2 border-dashed transition-colors',
          dragName ? 'border-amber-400 bg-amber-400/10' : 'border-slate-700 bg-slate-900/40',
          placed !== null && !revealed && 'border-sky-400/60 bg-sky-400/10'
        )}
      >
        {placed !== null && !revealed ? (
          <span className="text-sm font-bold text-sky-300 flex items-center gap-1">
            <Music4 className="h-4 w-4" /> {exercise.options.find((o) => (nameToMidi(o, exercise.answerNote) % 12) === (placed % 12)) ?? 'Nota'}
          </span>
        ) : revealed ? (
          <span className="text-sm font-bold text-amber-300">
            Respuesta: {exercise.options[exercise.answerIndex]}
          </span>
        ) : (
          <span className="text-xs text-slate-500">Suelta aquí la nota</span>
        )}
      </div>

      {/* Note palette (draggable + clickable) */}
      <div className="grid grid-cols-4 sm:grid-cols-7 gap-2 mt-auto">
        {exercise.options.map((opt) => {
          const placedName = placed !== null
            ? exercise.options.find((o) => (nameToMidi(o, exercise.answerNote) % 12) === (placed % 12))
            : null;
          const isSelected = placedName === opt;
          const isAnswer = revealed && opt === exercise.options[exercise.answerIndex];
          return (
            <button
              key={opt}
              draggable={!revealed}
              onDragStart={(e) => {
                e.dataTransfer.setData('text/plain', opt);
                setDragName(opt);
              }}
              onDragEnd={() => setDragName(null)}
              onClick={() => !revealed && placeNote(opt)}
              disabled={revealed}
              className={cn(
                'relative cursor-grab active:cursor-grabbing rounded-xl px-2 py-3 text-sm font-bold ring-1 transition-all duration-150 select-none',
                !revealed && !isSelected && 'bg-slate-800 ring-slate-700 hover:bg-slate-700 hover:ring-amber-500/40 active:scale-[0.98]',
                !revealed && isSelected && 'bg-sky-500/20 ring-sky-500/50 text-sky-200',
                revealed && isAnswer && 'bg-emerald-500/20 ring-emerald-500/50 text-emerald-200',
                revealed && !isAnswer && 'bg-slate-800/50 ring-slate-800 text-slate-500'
              )}
            >
              {opt}
              {revealed && isAnswer && <Check className="absolute right-1 top-1 h-3.5 w-3.5 text-emerald-400" />}
            </button>
          );
        })}
      </div>

      {/* Submit / retry */}
      <div className="mt-4 flex items-center justify-center gap-3">
        {!revealed ? (
          <button onClick={submit} disabled={placed === null} className="btn-primary">
            <Check className="h-4 w-4" /> Comprobar
          </button>
        ) : (
          <button
            onClick={() => {
              setPlaced(null);
              setRevealed(false);
            }}
            className="btn-secondary"
          >
            <RotateCcw className="h-4 w-4" /> Reintentar
          </button>
        )}
      </div>

      {revealed && (
        <div className="mt-3 flex items-center justify-center">
          <button onClick={() => playSequence(exercise.fullMelody, { noteDuration: 0.45, gap: 0.16 })} className="btn-ghost text-sm">
            <Play className="h-4 w-4" /> Escuchar melodía completa
          </button>
        </div>
      )}
    </div>
  );
}
