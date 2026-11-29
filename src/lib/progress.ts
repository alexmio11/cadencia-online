import type { ModuleKey } from './difficulty';

// ============================================================
// 100% client-side persistence via localStorage.
// No Supabase, no environment variables, no network calls.
// ============================================================

const PROFILE_KEY = 'mt_profile_id';
const PROFILE_DATA_KEY = 'mt_profile_data';
const PROGRESS_KEY = 'mt_module_progress';
const LOG_KEY = 'mt_exercise_log';

export interface Profile {
  id: string;
  display_name: string;
  total_xp: number;
  level: number;
  streak_days: number;
  last_played_date: string | null;
}

export interface ModuleProgress {
  id?: string;
  profile_id: string;
  module: ModuleKey;
  difficulty: number;
  skill_score: number;
  exercises_completed: number;
  correct_count: number;
  best_streak: number;
  current_streak: number;
  last_played_at: string | null;
}

export interface ExerciseLogEntry {
  id: string;
  profile_id: string;
  module: string;
  difficulty: number;
  correct: boolean;
  response_ms: number;
  xp_earned: number;
  created_at: string;
}

// --- low-level localStorage helpers ---

function readJSON<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function writeJSON(key: string, value: unknown): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (e) {
    console.error('localStorage write failed', e);
  }
}

// --- profile ---

export function getProfileId(): string {
  let id = localStorage.getItem(PROFILE_KEY);
  if (!id) {
    id = crypto.randomUUID();
    localStorage.setItem(PROFILE_KEY, id);
  }
  return id;
}

export async function loadProfile(): Promise<Profile | null> {
  const data = readJSON<Profile | null>(PROFILE_DATA_KEY, null);
  return data;
}

export async function ensureProfile(displayName = 'Estudiante'): Promise<Profile> {
  const id = getProfileId();
  const existing = await loadProfile();
  if (existing) return existing;
  const profile: Profile = {
    id,
    display_name: displayName,
    total_xp: 0,
    level: 1,
    streak_days: 0,
    last_played_date: null,
  };
  writeJSON(PROFILE_DATA_KEY, profile);
  return profile;
}

// --- module progress ---

export async function loadModuleProgress(profileId: string): Promise<Record<ModuleKey, ModuleProgress>> {
  const all = readJSON<ModuleProgress[]>(PROGRESS_KEY, []);
  const rows = all.filter((r) => r.profile_id === profileId);
  const base = (mod: ModuleKey): ModuleProgress => ({
    profile_id: profileId,
    module: mod,
    difficulty: 1.0,
    skill_score: 0,
    exercises_completed: 0,
    correct_count: 0,
    best_streak: 0,
    current_streak: 0,
    last_played_at: null,
  });
  const map: Record<ModuleKey, ModuleProgress> = {
    lectura: base('lectura'),
    auditivo: base('auditivo'),
    armar: base('armar'),
  };
  for (const r of rows) map[r.module] = r;
  return map;
}

// --- date helpers ---

function todayStr(): string {
  return new Date().toISOString().slice(0, 10);
}

function daysBetween(a: string, b: string): number {
  const da = new Date(a + 'T00:00:00').getTime();
  const db = new Date(b + 'T00:00:00').getTime();
  return Math.round((db - da) / 86400000);
}

// --- exercise result persistence ---

export interface ExerciseResult {
  module: ModuleKey;
  difficulty: number;
  correct: boolean;
  responseMs: number;
  xpEarned: number;
  newDifficulty: number;
  newSkill: number;
  newStreak: number;
}

export async function recordExercise(
  profile: Profile,
  progress: ModuleProgress,
  result: Omit<ExerciseResult, 'xpEarned' | 'newDifficulty' | 'newSkill' | 'newStreak'> & {
    xpEarned: number;
    newDifficulty: number;
    newSkill: number;
    newStreak: number;
  }
): Promise<{ profile: Profile; progress: ModuleProgress }> {
  const newStreak = result.newStreak;
  const newBest = Math.max(progress.best_streak, newStreak);
  const today = todayStr();
  let streakDays = profile.streak_days;
  if (profile.last_played_date !== today) {
    if (profile.last_played_date && daysBetween(profile.last_played_date, today) === 1) {
      streakDays = profile.streak_days + 1;
    } else if (!profile.last_played_date) {
      streakDays = 1;
    } else {
      streakDays = 1;
    }
  } else if (!profile.last_played_date) {
    streakDays = 1;
  }

  const newTotalXp = profile.total_xp + result.xpEarned;
  const newLevel = Math.max(
    1,
    Math.floor((-1 + Math.sqrt(1 + (8 * newTotalXp) / 100)) / 2) + 1
  );

  const updatedProgress: ModuleProgress = {
    ...progress,
    difficulty: result.newDifficulty,
    skill_score: result.newSkill,
    exercises_completed: progress.exercises_completed + 1,
    correct_count: progress.correct_count + (result.correct ? 1 : 0),
    best_streak: newBest,
    current_streak: newStreak,
    last_played_at: new Date().toISOString(),
  };
  if (!updatedProgress.id) {
    updatedProgress.id = crypto.randomUUID();
  }

  // Write updated module progress list.
  const allProgress = readJSON<ModuleProgress[]>(PROGRESS_KEY, []);
  const idx = allProgress.findIndex(
    (p) => p.profile_id === progress.profile_id && p.module === progress.module
  );
  if (idx >= 0) {
    allProgress[idx] = updatedProgress;
  } else {
    allProgress.push(updatedProgress);
  }
  writeJSON(PROGRESS_KEY, allProgress);

  // Append exercise log entry.
  const log = readJSON<ExerciseLogEntry[]>(LOG_KEY, []);
  log.push({
    id: crypto.randomUUID(),
    profile_id: profile.id,
    module: result.module,
    difficulty: result.difficulty,
    correct: result.correct,
    response_ms: result.responseMs,
    xp_earned: result.xpEarned,
    created_at: new Date().toISOString(),
  });
  writeJSON(LOG_KEY, log);

  // Write updated profile.
  const newProfile: Profile = {
    ...profile,
    total_xp: newTotalXp,
    level: newLevel,
    streak_days: streakDays,
    last_played_date: today,
  };
  writeJSON(PROFILE_DATA_KEY, newProfile);

  return { profile: newProfile, progress: updatedProgress };
}
