// Adaptive difficulty engine.
//
// Difficulty is a real value in [1, 10]. After each exercise we update it based
// on correctness, response time, and the current streak. The goal is to keep
// the learner in a zone of proximal development (~70-85% expected accuracy).

export type ModuleKey = 'lectura' | 'auditivo' | 'armar';

export interface PerfInput {
  correct: boolean;
  // Normalized speed score in [0,1]: 1 = instant, 0 = slow. Caller computes.
  speed: number;
  streak: number;
  currentDifficulty: number;
}

export interface DifficultyUpdate {
  difficulty: number;
  skillScore: number;
  xpEarned: number;
}

export function clamp(v: number, lo: number, hi: number): number {
  return Math.max(lo, Math.min(hi, v));
}

export function levelForXp(xp: number): number {
  // Each level needs progressively more XP. Level n requires 100 * n * (n+1)/2 cumulative.
  // Solve for n: n^2 + n - 2*xp/100 = 0.
  const n = Math.floor((-1 + Math.sqrt(1 + (8 * xp) / 100)) / 2);
  return Math.max(1, n + 1);
}

export function xpForLevel(level: number): number {
  // Cumulative XP required to *reach* this level.
  return Math.round(100 * (level - 1) * level / 2);
}

export function progressToNextLevel(totalXp: number): { level: number; into: number; needed: number; pct: number } {
  const level = levelForXp(totalXp);
  const base = xpForLevel(level);
  const next = xpForLevel(level + 1);
  const into = totalXp - base;
  const needed = next - base;
  return { level, into, needed, pct: clamp(into / needed, 0, 1) };
}

// Update difficulty and skill score from a single exercise result.
export function updateDifficulty(input: PerfInput, prevSkill: number): DifficultyUpdate {
  const { correct, speed, streak, currentDifficulty } = input;

  // Base XP: correct answers earn more, scaled by difficulty.
  const baseXp = correct ? Math.round(10 + currentDifficulty * 4) : Math.round(2);
  // Speed bonus for correct fast answers.
  const speedBonus = correct ? Math.round(speed * 8) : 0;
  // Streak bonus.
  const streakBonus = correct ? Math.min(streak, 10) * 2 : 0;
  const xpEarned = baseXp + speedBonus + streakBonus;

  // Difficulty delta. Correct + fast + high streak -> up; wrong -> down.
  let delta = 0;
  if (correct) {
    delta = 0.15 + speed * 0.25;
    if (streak >= 3) delta += Math.min(streak - 2, 5) * 0.05;
  } else {
    delta = -0.35 - speed * 0.1;
  }

  const newDifficulty = clamp(currentDifficulty + delta, 1, 10);

  // Skill score is an ELO-like smoothed rating.
  const expected = 1 / (1 + Math.pow(10, (currentDifficulty - 5) / 4));
  const result = correct ? 1 : 0;
  const k = 24;
  const newSkill = prevSkill + k * (result - expected) + (correct ? speed * 4 : -2);

  return {
    difficulty: newDifficulty,
    skillScore: newSkill,
    xpEarned,
  };
}

// Map a difficulty in [1,10] to a discrete exercise parameter set.
export function difficultyTier(d: number): 'easy' | 'medium' | 'hard' | 'expert' {
  if (d < 2.5) return 'easy';
  if (d < 5) return 'medium';
  if (d < 7.5) return 'hard';
  return 'expert';
}
