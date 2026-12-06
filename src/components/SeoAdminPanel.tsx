import { useMemo, useState } from 'react';
import { ArrowLeft, Eye, EyeOff, FileText, Lock, Pencil, Plus, Save, Trash2 } from 'lucide-react';
import { cn } from '@/lib/cn';
import {
  createDraftArticle,
  loadAdminArticles,
  saveAdminArticles,
  type SeoArticle,
} from '@/lib/seoArticles';

interface Props {
  onExit: () => void;
  onPreview: (slug: string) => void;
}

const BLANK_DRAFT = (): SeoArticle => createDraftArticle();

export function SeoAdminPanel({ onExit, onPreview }: Props) {
  const [articles, setArticles] = useState<SeoArticle[]>(() => loadAdminArticles());
  const [editingId, setEditingId] = useState<string | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  const editing = useMemo(() => articles.find((a) => a.id === editingId) ?? null, [articles, editingId]);

  function persist(next: SeoArticle[]) {
    setArticles(next);
    saveAdminArticles(next);
  }

  function updateDraft(id: string, patch: Partial<SeoArticle>) {
    persist(articles.map((a) => (a.id === id ? { ...a, ...patch } : a)));
  }

  function createDraft() {
    const draft = BLANK_DRAFT();
    persist([draft, ...articles]);
    setEditingId(draft.id);
  }

  function togglePublish(id: string) {
    persist(
      articles.map((a) =>
        a.id === id
          ? {
              ...a,
              status: a.status === 'publicado' ? 'borrador' : 'publicado',
              publishedAt: a.publishedAt || new Date().toISOString().slice(0, 10),
            }
          : a
      )
    );
  }

  function deleteArticle(id: string) {
    const next = articles.filter((a) => a.id !== id);
    persist(next);
    if (editingId === id) setEditingId(null);
    setConfirmDeleteId(null);
  }

  if (editing) {
    return (
      <div className="space-y-6 animate-slide-up">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button onClick={() => setEditingId(null)} className="btn-ghost text-sm">
            <ArrowLeft className="h-4 w-4" /> Volver a la lista
          </button>
          <span
            className={cn(
              'rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wider ring-1',
              editing.status === 'publicado'
                ? 'bg-emerald-500/15 text-emerald-300 ring-emerald-500/30'
                : 'bg-amber-500/15 text-amber-300 ring-amber-500/30'
            )}
          >
            {editing.status}
          </span>
        </div>

        <div className="card space-y-5 p-6 sm:p-8">
          <Field label="Título del artículo">
            <input className="input" value={editing.title} onChange={(e) => updateDraft(editing.id, { title: e.target.value })} />
          </Field>
          <Field label="Dirección (slug). Ej: aprender-teoria-musical-jugando">
            <input
              className="input"
              value={editing.slug}
              onChange={(e) => updateDraft(editing.id, { slug: e.target.value.trim().toLowerCase().replace(/\s+/g, '-') })}
              placeholder="mi-articulo"
            />
            <p className="mt-2 text-xs text-slate-500">El artículo se publica en /teoria/{editing.slug || '…'}/</p>
          </Field>
          <Field label="Categoría">
            <input className="input" value={editing.category} onChange={(e) => updateDraft(editing.id, { category: e.target.value })} />
          </Field>
          <Field label="Descripción breve (aparece en la biblioteca y en buscadores)">
            <textarea className="input min-h-[80px]" value={editing.excerpt} onChange={(e) => updateDraft(editing.id, { excerpt: e.target.value })} />
          </Field>
          <Field label="Imagen de portada (URL o ruta como /cadencia_og_1200x630.jpg)">
            <input className="input" value={editing.coverImage} onChange={(e) => updateDraft(editing.id, { coverImage: e.target.value })} />
          </Field>
          <Field label="Contenido del artículo (formato markdown: ## títulos, **negrita**, listas, tablas, [IMAGEN N: descripción])">
            <textarea className="input min-h-[360px] font-mono text-sm" value={editing.content} onChange={(e) => updateDraft(editing.id, { content: e.target.value })} />
          </Field>
          <Field label="Artículos relacionados (separados por coma)">
            <input
              className="input"
              value={editing.related.join(', ')}
              onChange={(e) => updateDraft(editing.id, { related: e.target.value.split(',').map((s) => s.trim()).filter(Boolean) })}
            />
          </Field>

          <div className="flex flex-wrap gap-3 border-t border-slate-800 pt-5">
            <button onClick={() => setEditingId(null)} className="btn-primary">
              <Save className="h-4 w-4" /> Guardar cambios
            </button>
            <button
              onClick={() => togglePublish(editing.id)}
              className="btn-secondary"
              disabled={!editing.slug || !editing.title}
              title={!editing.slug || !editing.title ? 'Necesita al menos título y slug' : undefined}
            >
              {editing.status === 'publicado' ? <><EyeOff className="h-4 w-4" /> Retirar publicación</> : <><Eye className="h-4 w-4" /> Publicar</>}
            </button>
            {editing.status === 'publicado' && editing.slug && (
              <button onClick={() => onPreview(editing.slug)} className="btn-ghost text-sm">
                Ver artículo publicado
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-slide-up">
      <div className="card flex flex-wrap items-center justify-between gap-4 p-6">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-amber-300">
            <Lock className="h-3.5 w-3.5" /> Panel privado
          </div>
          <h1 className="mt-2 text-2xl font-black tracking-tight">Artículos de teoría</h1>
          <p className="mt-1 text-sm text-slate-400">Crea borradores, edítalos y publícalos cuando estén listos.</p>
        </div>
        <div className="flex gap-3">
          <button onClick={onExit} className="btn-ghost text-sm">Salir</button>
          <button onClick={createDraft} className="btn-primary">
            <Plus className="h-4 w-4" /> Nuevo artículo
          </button>
        </div>
      </div>

      <div className="space-y-3">
        {articles.map((article) => (
          <div key={article.id} className="card flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="min-w-0 flex items-start gap-4">
              <img src={article.coverImage} alt="" className="h-16 w-24 shrink-0 rounded-xl object-cover" />
              <div className="min-w-0">
                <div className="flex items-center gap-2 text-xs">
                  <span className={cn(
                    'rounded-full px-2 py-0.5 font-bold uppercase tracking-wider ring-1',
                    article.status === 'publicado'
                      ? 'bg-emerald-500/15 text-emerald-300 ring-emerald-500/30'
                      : 'bg-amber-500/15 text-amber-300 ring-amber-500/30'
                  )}>
                    {article.status}
                  </span>
                  <span className="text-slate-500">{article.category}</span>
                </div>
                <p className="mt-1.5 truncate text-sm font-bold text-slate-100">{article.title || 'Sin título'}</p>
                <p className="mt-0.5 text-xs text-slate-500">/teoria/{article.slug || 'sin-slug'}/</p>
              </div>
            </div>
            <div className="flex shrink-0 items-center gap-2">
              <button onClick={() => setEditingId(article.id)} className="btn-ghost text-sm" aria-label="Editar artículo">
                <Pencil className="h-4 w-4" /> Editar
              </button>
              <button onClick={() => togglePublish(article.id)} className="btn-ghost text-sm" aria-label={article.status === 'publicado' ? 'Retirar publicación' : 'Publicar'}>
                {article.status === 'publicado' ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                {article.status === 'publicado' ? 'Retirar' : 'Publicar'}
              </button>
              {confirmDeleteId === article.id ? (
                <button onClick={() => deleteArticle(article.id)} className="btn-ghost text-sm text-rose-300 hover:bg-rose-500/10">
                  ¿Confirmar?
                </button>
              ) : (
                <button onClick={() => setConfirmDeleteId(article.id)} className="btn-ghost text-sm text-rose-300 hover:bg-rose-500/10" aria-label="Eliminar artículo">
                  <Trash2 className="h-4 w-4" />
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      {articles.length === 0 && (
        <div className="card p-8 text-center">
          <FileText className="mx-auto h-8 w-8 text-slate-500" />
          <p className="mt-3 text-sm text-slate-400">Todavía no hay artículos. Crea el primero con «Nuevo artículo».</p>
        </div>
      )}
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-semibold text-slate-200">{label}</span>
      {children}
    </label>
  );
}
