import { supabase } from './supabase';
import type { ModuleKey } from './difficulty';

const PROFILE_KEY = 'mt_profile_id';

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

export function getProfileId(): string {
  let id = localStorage.getItem(PROFILE_KEY);
  if (!id) {
    id = crypto.randomUUID();
    localStorage.setItem(PROFILE_KEY, id);
  }
  return id;
}

export async function loadProfile(): Promise<Profile | null> {
  const id = getProfileId();
  const { data } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', id)
    .maybeSingle();
  return (data as Profile) ?? null;
}

export async function ensureProfile(displayName = 'Learner'): Promise<Profile> {
  const id = getProfileId();
  const existing = await loadProfile();
  if (existing) return existing;
  const row = {
    id,
    display_name: displayName,
    total_xp: 0,
    level: 1,
    streak_days: 0,
    last_played_date: null,
  };
  const { data, error } = await supabase
    .from('profiles')
    .insert(row)
    .select()
    .maybeSingle();
  if (error || !data) throw new Error('Failed to create profile');
  return data as Profile;
}

export async function loadModuleProgress(profileId: string): Promise<Record<ModuleKey, ModuleProgress>> {
  const { data } = await supabase
    .from('module_progress')
    .select('*')
    .eq('profile_id', profileId);
  const rows = (data as ModuleProgress[]) ?? [];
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

function todayStr(): string {
  return new Date().toISOString().slice(0, 10);
}

function daysBetween(a: string, b: string): number {
  const da = new Date(a + 'T00:00:00').getTime();
  const db = new Date(b + 'T00:00:00').getTime();
  return Math.round((db - da) / 86400000);
}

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

// Persist an exercise result: update module_progress, exercise_log, and the
// profile's XP/level/streak. Returns the refreshed profile + module progress.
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

  // Upsert module_progress.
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

  if (progress.id) {
    const { error } = await supabase
      .from('module_progress')
      .update({
        difficulty: updatedProgress.difficulty,
        skill_score: updatedProgress.skill_score,
        exercises_completed: updatedProgress.exercises_completed,
        correct_count: updatedProgress.correct_count,
        best_streak: updatedProgress.best_streak,
        current_streak: updatedProgress.current_streak,
        last_played_at: updatedProgress.last_played_at,
      })
      .eq('id', progress.id);
    if (error) console.error('update module_progress failed', error);
  } else {
    const { data, error } = await supabase
      .from('module_progress')
      .insert({
        profile_id: progress.profile_id,
        module: progress.module,
        difficulty: updatedProgress.difficulty,
        skill_score: updatedProgress.skill_score,
        exercises_completed: updatedProgress.exercises_completed,
        correct_count: updatedProgress.correct_count,
        best_streak: updatedProgress.best_streak,
        current_streak: updatedProgress.current_streak,
        last_played_at: updatedProgress.last_played_at,
      })
      .select()
      .maybeSingle();
    if (error) console.error('insert module_progress failed', error);
    if (data) updatedProgress.id = (data as ModuleProgress).id;
  }

  // Insert exercise log.
  await supabase.from('exercise_log').insert({
    profile_id: profile.id,
    module: result.module,
    difficulty: result.difficulty,
    correct: result.correct,
    response_ms: result.responseMs,
    xp_earned: result.xpEarned,
  });

  // Update profile.
  const newProfile: Profile = {
    ...profile,
    total_xp: newTotalXp,
    level: newLevel,
    streak_days: streakDays,
    last_played_date: today,
  };
  const { error: pErr } = await supabase
    .from('profiles')
    .update({
      total_xp: newTotalXp,
      level: newLevel,
      streak_days: streakDays,
      last_played_date: today,
    })
    .eq('id', profile.id);
  if (pErr) console.error('update profile failed', pErr);

  return { profile: newProfile, progress: updatedProgress };
}
