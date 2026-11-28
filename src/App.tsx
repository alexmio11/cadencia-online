import { useEffect, useState } from 'react';
import { Music2, Loader2 } from 'lucide-react';
import { cn } from '@/lib/cn';
import { ensureProfile, loadModuleProgress } from '@/lib/progress';
import type { Profile, ModuleProgress } from '@/lib/progress';
import type { ModuleKey } from '@/lib/difficulty';
import { Dashboard } from '@/components/Dashboard';
import { ModuleView } from '@/components/ModuleView';

type View = { kind: 'dashboard' } | { kind: 'module'; module: ModuleKey };

function App() {
  const [profile, setProfile] = useState<Profile | null>(null);
  const [progress, setProgress] = useState<Record<ModuleKey, ModuleProgress> | null>(null);
  const [view, setView] = useState<View>({ kind: 'dashboard' });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const prof = await ensureProfile('Estudiante');
        if (cancelled) return;
        const prog = await loadModuleProgress(prof.id);
        if (cancelled) return;
        setProfile(prof);
        setProgress(prog);
      } catch (e) {
        console.error(e);
        if (!cancelled) setError('No se pudo cargar tu progreso. Revisa tu conexión y recarga la página.');
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  function handleUpdated(np: Profile, npr: ModuleProgress) {
    setProfile(np);
    setProgress((prev) => (prev ? { ...prev, [npr.module]: npr } : prev));
  }

  const navItems: { key: ModuleKey; label: string }[] = [
    { key: 'lectura', label: 'Lectura' },
    { key: 'auditivo', label: 'Auditivo' },
    { key: 'armar', label: 'Armar' },
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      {/* Decorative background */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-40 -left-32 h-96 w-96 rounded-full bg-amber-500/10 blur-3xl" />
        <div className="absolute top-1/3 -right-32 h-96 w-96 rounded-full bg-sky-500/10 blur-3xl" />
        <div className="absolute bottom-0 left-1/3 h-72 w-72 rounded-full bg-emerald-500/5 blur-3xl" />
      </div>

      {/* Header */}
      <header className="sticky top-0 z-20 border-b border-slate-800/60 bg-slate-950/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3 sm:px-6">
          <button onClick={() => setView({ kind: 'dashboard' })} className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-amber-400 to-orange-500 text-slate-900 shadow-lg shadow-orange-500/20">
              <Music2 className="h-5 w-5" />
            </div>
            <div className="text-left">
              <div className="text-sm font-extrabold leading-tight tracking-tight">Cadencia</div>
              <div className="text-[10px] text-slate-400 leading-tight">Teoría musical gratis</div>
            </div>
          </button>

          {/* Desktop nav */}
          <nav className="hidden sm:flex items-center gap-1">
            <button
              onClick={() => setView({ kind: 'dashboard' })}
              className={cn('px-3 py-1.5 rounded-lg text-sm font-medium transition-colors', view.kind === 'dashboard' ? 'bg-slate-800 text-slate-100' : 'text-slate-400 hover:text-slate-100 hover:bg-slate-800/50')}
            >
              Panel
            </button>
            {navItems.map((m) => (
              <button
                key={m.key}
                onClick={() => setView({ kind: 'module', module: m.key })}
                className={cn('px-3 py-1.5 rounded-lg text-sm font-medium transition-colors', view.kind === 'module' && view.module === m.key ? 'bg-slate-800 text-slate-100' : 'text-slate-400 hover:text-slate-100 hover:bg-slate-800/50')}
              >
                {m.label}
              </button>
            ))}
          </nav>

          {profile && (
            <div className="flex items-center gap-2">
              <span className="pill bg-amber-500/15 text-amber-300 ring-1 ring-amber-500/30">
                Nivel {profile.level}
              </span>
              <span className="pill bg-slate-800 text-slate-300 ring-1 ring-slate-700 hidden sm:inline-flex">
                {profile.total_xp} XP
              </span>
            </div>
          )}
        </div>
      </header>

      {/* Main */}
      <main className="relative z-10 mx-auto max-w-5xl px-4 py-6 sm:px-6 sm:py-8">
        {loading && (
          <div className="flex flex-col items-center justify-center py-32 text-slate-400">
            <Loader2 className="h-8 w-8 animate-spin text-amber-400" />
            <p className="mt-3 text-sm">Cargando tu estudio…</p>
          </div>
        )}

        {error && !loading && (
          <div className="card p-6 text-center">
            <p className="text-rose-300">{error}</p>
          </div>
        )}

        {!loading && !error && profile && progress && (
          view.kind === 'dashboard' ? (
            <Dashboard
              profile={profile}
              progress={progress}
              onPick={(m) => setView({ kind: 'module', module: m })}
            />
          ) : (
            <ModuleView
              module={view.module}
              profile={profile}
              progress={progress[view.module]}
              onBack={() => setView({ kind: 'dashboard' })}
              onUpdated={handleUpdated}
            />
          )
        )}
      </main>

      {/* Footer */}
      <footer className="relative z-10 mx-auto max-w-5xl px-4 sm:px-6 py-8 text-center text-xs text-slate-500">
        <p>Cadencia — teoría musical gamificada y gratuita. Siempre gratis, gracias a la publicidad.</p>
      </footer>

      {/* Mobile bottom nav */}
      <nav className="sm:hidden fixed bottom-0 inset-x-0 z-30 border-t border-slate-800 bg-slate-950/90 backdrop-blur-md">
        <div className="grid grid-cols-4">
          <MobileTab active={view.kind === 'dashboard'} onClick={() => setView({ kind: 'dashboard' })} label="Panel" />
          {navItems.map((m) => (
            <MobileTab
              key={m.key}
              active={view.kind === 'module' && view.module === m.key}
              onClick={() => setView({ kind: 'module', module: m.key })}
              label={m.label}
            />
          ))}
        </div>
      </nav>
      {/* Spacer for mobile bottom nav */}
      <div className="h-16 sm:hidden" />
    </div>
  );
}

function MobileTab({ active, onClick, label }: { active: boolean; onClick: () => void; label: string }) {
  return (
    <button
      onClick={onClick}
      className={cn('py-3 text-xs font-medium transition-colors', active ? 'text-amber-400' : 'text-slate-400')}
    >
      {label}
    </button>
  );
}

export default App;
