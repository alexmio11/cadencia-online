import { useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, BookOpen, Gamepad2, Search, Sparkles } from 'lucide-react';
import type { ModuleKey } from '@/lib/difficulty';
import { getPublishedArticles } from '@/lib/seoArticles';

interface Props {
  onBack: () => void;
  onOpenArticle: (slug: string) => void;
  onPlay: (module: ModuleKey) => void;
}

const PUBLISHED = getPublishedArticles();
const CATEGORIES = ['Todos', ...Array.from(new Set(PUBLISHED.map((article) => article.category)))];

export function TheoryLibrary({ onBack, onOpenArticle, onPlay }: Props) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('Todos');
  const normalizedQuery = query.trim().toLowerCase();
  const filteredArticles = useMemo(
    () => PUBLISHED.filter((article) => {
      const matchesCategory = category === 'Todos' || article.category === category;
      const matchesQuery = !normalizedQuery || `${article.title} ${article.excerpt} ${article.category}`.toLowerCase().includes(normalizedQuery);
      return matchesCategory && matchesQuery;
    }),
    [category, normalizedQuery]
  );
  const featured = PUBLISHED[0];

  return (
    <div className="space-y-6 animate-slide-up">
      <div className="card overflow-hidden">
        <div className="relative grid gap-6 p-6 sm:p-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div className="absolute -right-20 -top-24 h-64 w-64 rounded-full bg-sky-500/10 blur-3xl" />
          <div className="relative">
            <button onClick={onBack} className="btn-ghost mb-5 text-sm">
              <ArrowLeft className="h-4 w-4" /> Volver a Practicar
            </button>
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-sky-300">
              <BookOpen className="h-4 w-4" /> Biblioteca educativa
            </div>
            <h1 className="mt-3 max-w-xl text-3xl font-black tracking-tight sm:text-4xl">
              Teoría musical para aprender a tu ritmo
            </h1>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-300">
              Artículos claros, ejercicios prácticos y rutas de aprendizaje para entender la música y practicarla con Cadencia.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <button onClick={() => onOpenArticle(featured.slug)} className="btn-primary">
                Leer artículo destacado <ArrowRight className="h-4 w-4" />
              </button>
              <button onClick={() => onPlay('lectura')} className="btn-secondary">
                <Gamepad2 className="h-4 w-4" /> Practicar ahora
              </button>
            </div>
          </div>
          <div className="relative overflow-hidden rounded-2xl border border-slate-700/80 bg-slate-950/60 shadow-2xl shadow-black/30">
            <img src={featured.coverImage} alt={featured.coverAlt} className="aspect-[16/10] w-full object-cover" />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950 via-slate-950/80 to-transparent px-4 pb-4 pt-12">
              <p className="text-xs font-semibold uppercase tracking-wider text-amber-300">Empieza aquí</p>
              <p className="mt-1 text-sm font-bold text-white">Aprender teoría musical jugando</p>
            </div>
          </div>
        </div>
      </div>

      <section className="card p-5 sm:p-6" aria-label="Buscar artículos de teoría musical">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="text-lg font-bold">Explora la biblioteca</h2>
            <p className="mt-1 text-sm text-slate-400">Encuentra una explicación y llévala directamente a la práctica.</p>
          </div>
          <label className="relative block w-full lg:max-w-sm">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Buscar por tema…"
              className="input pl-9"
              aria-label="Buscar artículos"
            />
          </label>
        </div>
        <div className="mt-5 flex flex-wrap gap-2">
          {CATEGORIES.map((item) => (
            <button
              key={item}
              onClick={() => setCategory(item)}
              className={`rounded-full px-3 py-1.5 text-xs font-semibold transition-colors ${
                category === item
                  ? 'bg-sky-500/20 text-sky-200 ring-1 ring-sky-400/40'
                  : 'bg-slate-800 text-slate-400 hover:bg-slate-700 hover:text-slate-100'
              }`}
            >
              {item}
            </button>
          ))}
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-2" aria-live="polite">
        {filteredArticles.map((article) => (
          <article key={article.id} className="group card overflow-hidden transition-all duration-200 hover:-translate-y-1 hover:shadow-2xl hover:shadow-black/30">
            <button onClick={() => onOpenArticle(article.slug)} className="block w-full text-left">
              <img src={article.coverImage} alt={article.coverAlt} loading="lazy" className="aspect-[16/8] w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]" />
              <div className="p-5">
                <div className="flex items-center justify-between gap-3 text-xs">
                  <span className="font-bold uppercase tracking-wider text-amber-300">{article.category}</span>
                  <span className="text-slate-500">{article.readingTime}</span>
                </div>
                <h2 className="mt-3 text-xl font-bold leading-tight text-slate-100">{article.title}</h2>
                <p className="mt-3 text-sm leading-relaxed text-slate-400">{article.excerpt}</p>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-sky-300 transition-all group-hover:gap-2.5">
                  Leer artículo <ArrowRight className="h-4 w-4" />
                </span>
              </div>
            </button>
          </article>
        ))}
      </section>

      {filteredArticles.length === 0 && (
        <div className="card p-8 text-center">
          <Sparkles className="mx-auto h-8 w-8 text-amber-400" />
          <h2 className="mt-3 text-lg font-bold">No encontramos ese tema todavía</h2>
          <p className="mt-1 text-sm text-slate-400">Prueba con otra palabra o vuelve a ver todas las categorías.</p>
        </div>
      )}

      <section className="card border-sky-500/20 bg-gradient-to-br from-sky-500/10 to-slate-900 p-6 sm:p-8">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-sky-300">Aprender haciendo</p>
            <h2 className="mt-2 text-2xl font-black">Convierte una idea en práctica</h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-300">
              Después de leer, elige un minijuego para comprobar lo aprendido con ejercicios adaptativos y feedback inmediato.
            </p>
          </div>
          <button onClick={() => onPlay('auditivo')} className="btn-primary shrink-0">
            Ir a los minijuegos <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </section>
    </div>
  );
}
