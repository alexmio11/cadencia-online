/*
# Update module enum for new Spanish game modes

## Overview
The app is being redesigned with three new game modes in Spanish:
- 'lectura'   (Lectura de Partitura / Sight-Reading)
- 'auditivo'  (Entrenamiento Auditivo / Ear Training)
- 'armar'     (Armar la Partitura / Melody Builder)

The previous modules ('rhythm', 'melody', 'ear') are replaced. This migration
relaxes the CHECK constraint on `module_progress.module` and `exercise_log.module`
so the new mode keys are accepted. The constraint is dropped (rather than altered)
to avoid rejecting any legacy rows during the transition; the column remains text.

## Changes
1. Drop constraint `module_progress_module_check` if it exists.
2. Drop constraint `exercise_log_module_check` if it exists.
3. Add a new CHECK constraint allowing only the three new mode keys on both tables.
   Any pre-existing rows with old mode values are remapped to 'lectura' first so
   the new constraint can be added without violating existing data.

## Security
- No RLS or grant changes.
*/

-- Remap any legacy module values to the new schema so the new CHECK can be added.
UPDATE module_progress SET module = 'lectura' WHERE module NOT IN ('lectura', 'auditivo', 'armar');
UPDATE exercise_log SET module = 'lectura' WHERE module NOT IN ('lectura', 'auditivo', 'armar');

-- Replace the CHECK constraint on module_progress.module.
DO $$
BEGIN
  IF EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'module_progress_module_check') THEN
    ALTER TABLE module_progress DROP CONSTRAINT module_progress_module_check;
  END IF;
END $$;

ALTER TABLE module_progress
  ADD CONSTRAINT module_progress_module_check
  CHECK (module IN ('lectura', 'auditivo', 'armar'));

-- Replace the CHECK constraint on exercise_log.module.
DO $$
BEGIN
  IF EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'exercise_log_module_check') THEN
    ALTER TABLE exercise_log DROP CONSTRAINT exercise_log_module_check;
  END IF;
END $$;

ALTER TABLE exercise_log
  ADD CONSTRAINT exercise_log_module_check
  CHECK (module IN ('lectura', 'auditivo', 'armar'));
