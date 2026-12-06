import { useEffect, useState } from 'react';
import { Music2, Loader2, BookOpen, Info, Mail, Shield, FileText, Home } from 'lucide-react';
import { cn } from '@/lib/cn';
import { ensureProfile, loadModuleProgress } from '@/lib/progress';
import type { Profile, ModuleProgress } from '@/lib/progress';
import type { ModuleKey } from '@/lib/difficulty';
import { Dashboard } from '@/components/Dashboard';
import { ModuleView } from '@/components/ModuleView';
import { TheoryGuide } from '@/components/TheoryGuide';
import { TheoryLibrary } from '@/components/TheoryLibrary';
import { ArticleView } from '@/components/ArticleView';
import { SeoAdminPanel } from '@/components/SeoAdminPanel';
import { getPublishedArticles } from '@/lib/seoArticles';
import { ContactPage, AboutPage, PrivacyPage, TermsPage } from '@/components/InfoPages';

type View =
  | { kind: 'dashboard' }
  | { kind: 'module'; module: ModuleKey }
  | { kind: 'guide' }
  | { kind: 'library' }
  | { kind: 'article'; slug: string }
  | { kind: 'admin' }
  | { kind: 'about' }
  | { kind: 'contact' }
  | { kind: 'privacy' }
  | { kind: 'terms' };

function viewFromPath(pathname: string): View {
  const path = pathname.replace(/\/$/, '');
  if (path === '/teoria') return { kind: 'library' };
  if (path === '/guia' || path === '/teoria-guia') return { kind: 'guide' };
  if (path.startsWith('/admin')) return { kind: 'admin' };
  const articleMatch = path.match(/^\/teoria\/([a-z0-9-]+)$/);
  if (articleMatch && getPublishedArticles().some((a) => a.slug === articleMatch[1])) {
    return { kind: 'article', slug: articleMatch[1] };
  }
  return { kind: 'dashboard' };
}

function pathForView(view: View): string {
  switch (view.kind) {
    case 'dashboard': return '/';
    case 'guide': return '/guia';
    case 'library': return '/teoria';
    case 'article': return `/teoria/${view.slug}`;
    case 'admin': return '/admin/seo';
    default: return '/';
  }
}

function titleForView(view: View): string {
  switch (view.kind) {
    case 'guide': return 'Guía de Teoría Musical Gratis | Cadencia';
    case 'library': return 'Biblioteca de Teoría Musical Gratis | Cadencia';
    case 'article': {
      const article = getPublishedArticles().find((a) => a.slug === view.slug);
      return article ? `${article.title} | Cadencia` : 'Biblioteca de Teoría Musical | Cadencia';
    }
    case 'admin': return 'Panel de artículos | Cadencia';
    default: return 'Cadencia — Aprende Teoría Musical Jugando';
  }
}

function App() {
  const [profile, setProfile] = useState<Profile | null>(null);
  const [progress, setProgress] = useState<Record<ModuleKey, ModuleProgress> | null>(null);
  const [view, setView] = useState<View>(() => viewFromPath(window.location.pathname));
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

  useEffect(() => {
    const handlePopState = () => setView(viewFromPath(window.location.pathname));
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    document.title = titleForView(view);
    const canonical = document.querySelector('link[rel="canonical"]');
    const url = `https://cadencia-online.netlify.app${pathForView(view)}`;
    if (canonical) canonical.setAttribute('href', url);
  }, [view]);

  // Scroll to top whenever the view changes.
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [view]);

  function navigateTo(nextView: View) {
    const pathname = pathForView(nextView);
    if (window.location.pathname !== pathname) {
      window.history.pushState({}, '', pathname);
    }
    setView(nextView);
  }

  function handleViewChange(nextView: View) {
    navigateTo(nextView);
  }

  function openArticle(slug: string) {
    navigateTo({ kind: 'article', slug });
  }

  function openLibrary() {
    navigateTo({ kind: 'library' });
  }

  function handleUpdated(np: Profile, npr: ModuleProgress) {
    setProfile(np);
    setProgress((prev) => (prev ? { ...prev, [npr.module]: npr } : prev));
  }

  const navItems: { key: ModuleKey; label: string }[] = [
    { key: 'lectura', label: 'Lectura' },
    { key: 'auditivo', label: 'Auditivo' },
    { key: 'armar', label: 'Armar' },
  ];

  const footerLinks: { label: string; icon: React.ReactNode; view: View }[] = [
    { label: 'Inicio', icon: <Home className="h-4 w-4" />, view: { kind: 'dashboard' } },
    { label: 'Biblioteca de Teoría', icon: <BookOpen className="h-4 w-4" />, view: { kind: 'library' } },
    { label: 'Guía de Teoría', icon: <BookOpen className="h-4 w-4" />, view: { kind: 'guide' } },
    { label: 'Sobre Nosotros', icon: <Info className="h-4 w-4" />, view: { kind: 'about' } },
    { label: 'Contacto', icon: <Mail className="h-4 w-4" />, view: { kind: 'contact' } },
    { label: 'Política de Privacidad', icon: <Shield className="h-4 w-4" />, view: { kind: 'privacy' } },
    { label: 'Términos y Condiciones', icon: <FileText className="h-4 w-4" />, view: { kind: 'terms' } },
  ];

  function isActive(v: View): boolean {
    if (view.kind !== v.kind) return false;
    if (view.kind === 'module' && v.kind === 'module') return view.module === v.module;
    return true;
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col">
      {/* Decorative background */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-40 -left-32 h-96 w-96 rounded-full bg-amber-500/10 blur-3xl" />
        <div className="absolute top-1/3 -right-32 h-96 w-96 rounded-full bg-sky-500/10 blur-3xl" />
        <div className="absolute bottom-0 left-1/3 h-72 w-72 rounded-full bg-emerald-500/5 blur-3xl" />
      </div>

      {/* Header */}
      <header className="sticky top-0 z-20 border-b border-slate-800/60 bg-slate-950/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3 sm:px-6">
          <button onClick={() => handleViewChange({ kind: 'dashboard' })} className="flex items-center gap-2.5">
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
              onClick={() => handleViewChange({ kind: 'dashboard' })}
              className={cn('px-3 py-1.5 rounded-lg text-sm font-medium transition-colors', view.kind === 'dashboard' ? 'bg-slate-800 text-slate-100' : 'text-slate-400 hover:text-slate-100 hover:bg-slate-800/50')}
            >
              Inicio
            </button>
            <button
              onClick={() => handleViewChange({ kind: 'library' })}
              className={cn('px-3 py-1.5 rounded-lg text-sm font-medium transition-colors', view.kind === 'library' || view.kind === 'article' ? 'bg-slate-800 text-slate-100' : 'text-slate-400 hover:text-slate-100 hover:bg-slate-800/50')}
            >
              Teoría
            </button>
            {navItems.map((m) => (
              <button
                key={m.key}
                onClick={() => handleViewChange({ kind: 'module', module: m.key })}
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
      <main className="relative z-10 mx-auto w-full max-w-5xl flex-1 px-4 py-6 sm:px-6 sm:py-8">
        {loading && view.kind !== 'guide' && view.kind !== 'library' && view.kind !== 'article' && view.kind !== 'admin' && (
          <div className="flex flex-col items-center justify-center py-32 text-slate-400">
            <Loader2 className="h-8 w-8 animate-spin text-amber-400" />
            <p className="mt-3 text-sm">Cargando tu estudio…</p>
          </div>
        )}

        {error && !loading && view.kind !== 'guide' && view.kind !== 'library' && view.kind !== 'article' && view.kind !== 'admin' && (
          <div className="card p-6 text-center">
            <p className="text-rose-300">{error}</p>
          </div>
        )}

        {view.kind === 'guide' && <TheoryGuide onBack={() => handleViewChange({ kind: 'dashboard' })} />}

        {view.kind === 'library' && (
          <TheoryLibrary
            onBack={() => handleViewChange({ kind: 'dashboard' })}
            onOpenArticle={openArticle}
            onPlay={(m) => handleViewChange({ kind: 'module', module: m })}
          />
        )}

        {view.kind === 'article' && (() => {
          const article = getPublishedArticles().find((a) => a.slug === view.slug);
          if (!article) {
            return (
              <div className="card p-8 text-center">
                <p className="text-slate-300">Este artículo no está disponible.</p>
                <button onClick={openLibrary} className="btn-primary mt-4">Ir a la biblioteca</button>
              </div>
            );
          }
          return (
            <ArticleView
              article={article}
              onBack={openLibrary}
              onHome={() => handleViewChange({ kind: 'dashboard' })}
              onOpenArticle={openArticle}
              onPlay={(m) => handleViewChange({ kind: 'module', module: m })}
            />
          );
        })()}

        {view.kind === 'admin' && (
          <SeoAdminPanel
            onExit={() => handleViewChange({ kind: 'dashboard' })}
            onPreview={openArticle}
          />
        )}

        {!loading && !error && profile && progress && view.kind !== 'guide' && view.kind !== 'library' && view.kind !== 'article' && view.kind !== 'admin' && (
          <>
            {view.kind === 'dashboard' && (
              <Dashboard
                profile={profile}
                progress={progress}
                onPick={(m) => handleViewChange({ kind: 'module', module: m })}
              />
            )}
            {view.kind === 'module' && (
              <ModuleView
                module={view.module}
                profile={profile}
                progress={progress[view.module]}
                onBack={() => handleViewChange({ kind: 'dashboard' })}
                onUpdated={handleUpdated}
                onOpenGuide={() => handleViewChange({ kind: 'guide' })}
              />
            )}
            {view.kind === 'about' && <AboutPage />}
            {view.kind === 'contact' && <ContactPage />}
            {view.kind === 'privacy' && <PrivacyPage />}
            {view.kind === 'terms' && <TermsPage />}
          </>
        )}
      </main>

      {/* Footer */}
      <footer className="relative z-10 border-t border-slate-800/60 bg-slate-950/60 mt-auto">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 py-8">
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-x-6 gap-y-3 mb-6">
            {footerLinks.map((link) => (
              <button
                key={link.label}
                onClick={() => handleViewChange(link.view)}
                className={cn(
                  'flex items-center gap-2 text-sm transition-colors text-left',
                  isActive(link.view) ? 'text-amber-400 font-semibold' : 'text-slate-400 hover:text-slate-100'
                )}
              >
                <span className="text-slate-500">{link.icon}</span>
                {link.label}
              </button>
            ))}
          </div>
          <div className="border-t border-slate-800/60 pt-5 text-center text-xs text-slate-500 space-y-1">
            <p>Cadencia — teoría musical gamificada y gratuita para aprender a tu ritmo.</p>
            <p>
              © 2026 Cadencia. Todos los derechos reservados.
            </p>
          </div>
        </div>
      </footer>

      {/* Mobile bottom nav */}
      <nav className="sm:hidden fixed bottom-0 inset-x-0 z-30 border-t border-slate-800 bg-slate-950/90 backdrop-blur-md">
        <div className="grid grid-cols-5">
          <MobileTab active={view.kind === 'dashboard'} onClick={() => handleViewChange({ kind: 'dashboard' })} label="Inicio" />
          <MobileTab active={view.kind === 'library' || view.kind === 'article'} onClick={() => handleViewChange({ kind: 'library' })} label="Teoría" />
          {navItems.map((m) => (
            <MobileTab
              key={m.key}
              active={view.kind === 'module' && view.module === m.key}
              onClick={() => handleViewChange({ kind: 'module', module: m.key })}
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
      className={cn('py-3 text-[11px] font-medium transition-colors', active ? 'text-amber-400' : 'text-slate-400')}
    >
      {label}
    </button>
  );
}

export default App;
