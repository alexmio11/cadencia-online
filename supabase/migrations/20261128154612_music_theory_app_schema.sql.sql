/*
# Music Theory Learning App - Schema

## Overview
Single-tenant (no auth) schema for a gamified music theory learning app.
Tracks per-profile progress across Rhythm, Melody, and Ear Training modules.
A profile_id (generated client-side and stored in localStorage) identifies each
learner. The app is free with ads; data is intentionally shared/public so anon
read/write is allowed.

## Tables

1. `profiles`
   - id (uuid, primary key) - generated client-side, stored in localStorage
   - display_name (text)
   - total_xp (integer, default 0)
   - level (integer, default 1)
   - streak_days (integer, default 0)
   - last_played_date (date, nullable)
   - created_at (timestamptz)

2. `module_progress`
   - id (uuid, primary key)
   - profile_id (uuid, references profiles)
   - module (text: 'rhythm' | 'melody' | 'ear')
   - difficulty (real, default 1.0) - adaptive difficulty 1.0-10.0
   - skill_score (real, default 0.0) - ELO-like internal rating
   - exercises_completed (integer, default 0)
   - correct_count (integer, default 0)
   - best_streak (integer, default 0)
   - current_streak (integer, default 0)
   - last_played_at (timestamptz, nullable)
   - unique(profile_id, module)

3. `exercise_log`
   - id (uuid, primary key)
   - profile_id (uuid, references profiles)
   - module (text)
   - difficulty (real)
   - correct (boolean)
   - response_ms (integer) - response time in ms
   - xp_earned (integer, default 0)
   - created_at (timestamptz)

## Security
- RLS enabled on all tables.
- CRUD granted to anon + authenticated (intentionally public, no-auth app).
- USING (true) / WITH CHECK (true) acceptable: data is intentionally shared,
  filtering by profile_id happens client-side.
*/

CREATE TABLE IF NOT EXISTS profiles (
  id uuid PRIMARY KEY,
  display_name text NOT NULL DEFAULT 'Learner',
  total_xp integer NOT NULL DEFAULT 0,
  level integer NOT NULL DEFAULT 1,
  streak_days integer NOT NULL DEFAULT 0,
  last_played_date date,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS module_progress (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  profile_id uuid NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  module text NOT NULL CHECK (module IN ('rhythm', 'melody', 'ear')),
  difficulty real NOT NULL DEFAULT 1.0,
  skill_score real NOT NULL DEFAULT 0.0,
  exercises_completed integer NOT NULL DEFAULT 0,
  correct_count integer NOT NULL DEFAULT 0,
  best_streak integer NOT NULL DEFAULT 0,
  current_streak integer NOT NULL DEFAULT 0,
  last_played_at timestamptz,
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (profile_id, module)
);

CREATE TABLE IF NOT EXISTS exercise_log (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  profile_id uuid NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  module text NOT NULL,
  difficulty real NOT NULL,
  correct boolean NOT NULL,
  response_ms integer NOT NULL DEFAULT 0,
  xp_earned integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_module_progress_profile ON module_progress(profile_id);
CREATE INDEX IF NOT EXISTS idx_exercise_log_profile ON exercise_log(profile_id);
CREATE INDEX IF NOT EXISTS idx_exercise_log_created ON exercise_log(created_at DESC);

ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE module_progress ENABLE ROW LEVEL SECURITY;
ALTER TABLE exercise_log ENABLE ROW LEVEL SECURITY;

GRANT SELECT, INSERT, UPDATE, DELETE ON profiles TO anon, authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON module_progress TO anon, authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON exercise_log TO anon, authenticated;

-- profiles policies
DROP POLICY IF EXISTS "anon_select_profiles" ON profiles;
CREATE POLICY "anon_select_profiles" ON profiles FOR SELECT
  TO anon, authenticated USING (true);
DROP POLICY IF EXISTS "anon_insert_profiles" ON profiles;
CREATE POLICY "anon_insert_profiles" ON profiles FOR INSERT
  TO anon, authenticated WITH CHECK (true);
DROP POLICY IF EXISTS "anon_update_profiles" ON profiles;
CREATE POLICY "anon_update_profiles" ON profiles FOR UPDATE
  TO anon, authenticated USING (true) WITH CHECK (true);
DROP POLICY IF EXISTS "anon_delete_profiles" ON profiles;
CREATE POLICY "anon_delete_profiles" ON profiles FOR DELETE
  TO anon, authenticated USING (true);

-- module_progress policies
DROP POLICY IF EXISTS "anon_select_module_progress" ON module_progress;
CREATE POLICY "anon_select_module_progress" ON module_progress FOR SELECT
  TO anon, authenticated USING (true);
DROP POLICY IF EXISTS "anon_insert_module_progress" ON module_progress;
CREATE POLICY "anon_insert_module_progress" ON module_progress FOR INSERT
  TO anon, authenticated WITH CHECK (true);
DROP POLICY IF EXISTS "anon_update_module_progress" ON module_progress;
CREATE POLICY "anon_update_module_progress" ON module_progress FOR UPDATE
  TO anon, authenticated USING (true) WITH CHECK (true);
DROP POLICY IF EXISTS "anon_delete_module_progress" ON module_progress;
CREATE POLICY "anon_delete_module_progress" ON module_progress FOR DELETE
  TO anon, authenticated USING (true);

-- exercise_log policies
DROP POLICY IF EXISTS "anon_select_exercise_log" ON exercise_log;
CREATE POLICY "anon_select_exercise_log" ON exercise_log FOR SELECT
  TO anon, authenticated USING (true);
DROP POLICY IF EXISTS "anon_insert_exercise_log" ON exercise_log;
CREATE POLICY "anon_insert_exercise_log" ON exercise_log FOR INSERT
  TO anon, authenticated WITH CHECK (true);
DROP POLICY IF EXISTS "anon_update_exercise_log" ON exercise_log;
CREATE POLICY "anon_update_exercise_log" ON exercise_log FOR UPDATE
  TO anon, authenticated USING (true) WITH CHECK (true);
DROP POLICY IF EXISTS "anon_delete_exercise_log" ON exercise_log;
CREATE POLICY "anon_delete_exercise_log" ON exercise_log FOR DELETE
  TO anon, authenticated USING (true);
