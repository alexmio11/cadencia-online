import { useMemo } from 'react';
import { ArrowLeft, ArrowRight, CalendarDays, Clock, Gamepad2, Home } from 'lucide-react';
import type { ModuleKey } from '@/lib/difficulty';
import { ARTICLE_IMAGES, getPublishedArticles, type SeoArticle } from '@/lib/seoArticles';

interface Props {
  article: SeoArticle;
  onBack: () => void;
  onHome: () => void;
  onOpenArticle: (slug: string) => void;
  onPlay: (module: ModuleKey) => void;
}

type Block =
  | { t: 'h2' | 'h3' | 'p'; text: string }
  | { t: 'ul' | 'ol'; items: string[] }
  | { t: 'table'; head: string[]; rows: string[][] }
  | { t: 'img'; num: number; desc: string };

function parseBlocks(content: string): Block[] {
  const blocks: Block[] = [];
  const lines = content.split('\n');
  let list: { t: 'ul' | 'ol'; items: string[] } | null = null;
  let table: { head: string[]; rows: string[][] } | null = null;

  const flushList = () => { if (list) { blocks.push(list); list = null; } };
  const flushTable = () => { if (table) { blocks.push(table); table = null; } };
  const flushAll = () => { flushList(); flushTable(); };

  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (!line) { flushAll(); continue; }
    if (line.startsWith('### ')) { flushAll(); blocks.push({ t: 'h3', text: line.slice(4) }); continue; }
    if (line.startsWith('## ')) { flushAll(); blocks.push({ t: 'h2', text: line.slice(3) }); continue; }
    if (line.startsWith('# ')) { flushAll(); continue; }
    const imgMatch = line.match(/^\[IMAGEN (\d+):\s*(.+?)\]$/);
    if (imgMatch) { flushAll(); blocks.push({ t: 'img', num: Number(imgMatch[1]), desc: imgMatch[2] }); continue; }
    if (line.startsWith('|')) {
      if (/^\|[\s:|-]+\|$/.test(line)) continue;
      const cells = line.split('|').slice(1, -1).map((cell) => cell.trim());
      if (table) { table.rows.push(cells); } else { table = { head: cells, rows: [] }; }
      continue;
    }
    flushTable();
    if (line.startsWith('- ')) {
      if (!list || list.t !== 'ul') { flushList(); list = { t: 'ul', items: [] }; }
      list.items.push(line.slice(2));
      continue;
    }
    const ordered = line.match(/^(\d+)\.\s+(.*)$/);
    if (ordered) {
      if (!list || list.t !== 'ol') { flushList(); list = { t: 'ol', items: [] }; }
      list.items.push(ordered[2]);
      continue;
    }
    flushAll();
    blocks.push({ t: 'p', text: line });
  }
  flushAll();
  return blocks;
}

function renderInline(text: string, onInternalLink: (href: string) => void): React.ReactNode[] {
  return text
    .split(/(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/g)
    .filter((part) => part !== '')
    .map((part, i) => {
      const key = `tok-${i}`;
      if (part.startsWith('**') && part.endsWith('**')) {
        return <strong key={key} className="font-bold text-slate-100">{part.slice(2, -2)}</strong>;
      }
      const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
      if (link) {
        const label = link[1];
        const href = link[2];
        if (href.startsWith('/')) {
          return (
            <a
              key={key}
              href={href}
              onClick={(event) => { event.preventDefault(); onInternalLink(href); }}
              className="font-semibold text-sky-300 underline decoration-sky-400/40 underline-offset-2 transition-colors hover:text-sky-200"
            >
              {label}
            </a>
          );
        }
        return (
          <a
            key={key}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-sky-300 underline decoration-sky-400/40 underline-offset-2 transition-colors hover:text-sky-200"
          >
            {label}
          </a>
        );
      }
      return <span key={key}>{part}</span>;
    });
}

export function ArticleView({ article, onBack, onHome, onOpenArticle, onPlay }: Props) {
  const handleInternalLink = (href: string) => {
    const match = href.match(/^\/teoria\/([a-z0-9-]+)\/?$/);
    if (match) { onOpenArticle(match[1]); return; }
    if (href.startsWith('/')) { onHome(); return; }
    window.location.href = href;
  };
  const blocks = useMemo(() => parseBlocks(article.content), [article.content]);
  const related = useMemo(
    () => article.related
      .map((slug) => getPublishedArticles().find((a) => a.slug === slug))
      .filter((a): a is SeoArticle => Boolean(a)),
    [article.related]
  );

  return (
    <article className="mx-auto max-w-3xl space-y-6 animate-slide-up">
      <nav aria-label="Ruta de navegación" className="flex flex-wrap items-center gap-1.5 text-sm text-slate-400">
        <button onClick={onHome} className="inline-flex items-center gap-1.5 rounded-lg px-2 py-1 transition-colors hover:bg-slate-800 hover:text-slate-100">
          <Home className="h-3.5 w-3.5" /> Inicio
        </button>
        <span aria-hidden="true">/</span>
        <button onClick={onBack} className="rounded-lg px-2 py-1 transition-colors hover:bg-slate-800 hover:text-slate-100">
          Teoría
        </button>
        <span aria-hidden="true">/</span>
        <span className="truncate px-2 py-1 text-slate-300" aria-current="page">{article.title}</span>
      </nav>

      <header className="card overflow-hidden">
        <img src={article.coverImage} alt={article.coverAlt} className="aspect-[16/8] w-full object-cover" />
        <div className="p-6 sm:p-8">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs">
            <span className="rounded-full bg-amber-500/15 px-3 py-1 font-bold uppercase tracking-wider text-amber-300 ring-1 ring-amber-500/30">
              {article.category}
            </span>
            <span className="inline-flex items-center gap-1.5 text-slate-400">
              <CalendarDays className="h-3.5 w-3.5" />
              <time dateTime={article.publishedAt}>
                {new Date(`${article.publishedAt}T00:00:00`).toLocaleDateString('es-ES', { day: 'numeric', month: 'long', year: 'numeric' })}
              </time>
            </span>
            <span className="inline-flex items-center gap-1.5 text-slate-400">
              <Clock className="h-3.5 w-3.5" /> {article.readingTime}
            </span>
          </div>
          <h1 className="mt-4 text-3xl font-black leading-tight tracking-tight sm:text-4xl">{article.title}</h1>
          <p className="mt-4 text-base leading-relaxed text-slate-300">{article.excerpt}</p>
        </div>
      </header>

      <div className="card space-y-5 p-6 sm:p-8">
        {blocks.map((block, index) => {
          const key = `block-${index}`;
          const inline = renderInline('text' in block ? block.text : '', handleInternalLink);
          switch (block.t) {
            case 'h2':
              return (
                <h2 key={key} className="pt-2 text-2xl font-bold tracking-tight text-slate-100">
                  {renderInline(block.text, handleInternalLink)}
                </h2>
              );
            case 'h3':
              return (
                <h3 key={key} className="pt-1 text-xl font-bold tracking-tight text-slate-100">
                  {renderInline(block.text, handleInternalLink)}
                </h3>
              );
            case 'p':
              return <p key={key} className="text-base leading-[1.75] text-slate-300">{inline}</p>;
            case 'ul':
              return (
                <ul key={key} className="list-disc space-y-2 pl-6 text-base leading-relaxed text-slate-300">
                  {block.items.map((item, i) => <li key={`${key}-${i}`}>{renderInline(item, handleInternalLink)}</li>)}
                </ul>
              );
            case 'ol':
              return (
                <ol key={key} className="list-decimal space-y-2 pl-6 text-base leading-relaxed text-slate-300">
                  {block.items.map((item, i) => <li key={`${key}-${i}`}>{renderInline(item, handleInternalLink)}</li>)}
                </ol>
              );
            case 'table':
              return (
                <div key={key} className="overflow-x-auto rounded-xl border border-slate-700/60">
                  <table className="w-full text-left text-sm">
                    <thead className="bg-slate-800/80 text-slate-100">
                      <tr>{block.head.map((cell, i) => <th key={i} className="px-4 py-3 font-bold">{cell}</th>)}</tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800 text-slate-300">
                      {block.rows.map((row, r) => (
                        <tr key={r} className="transition-colors hover:bg-slate-800/40">
                          {row.map((cell, c) => <td key={c} className="px-4 py-3">{cell}</td>)}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              );
            case 'img': {
              const image = ARTICLE_IMAGES[(block.num - 1) % ARTICLE_IMAGES.length];
              return (
                <figure key={key} className="my-2 overflow-hidden rounded-2xl border border-slate-700/60 bg-slate-950/60">
                  <img src={image.src} alt={block.desc || image.alt} loading="lazy" className="aspect-[16/9] w-full object-cover" />
                  <figcaption className="px-4 py-2.5 text-xs text-slate-400">{block.desc} — {image.credit}</figcaption>
                </figure>
              );
            }
            default:
              return null;
          }
        })}
      </div>

      <section className="card border-amber-500/20 bg-gradient-to-br from-amber-500/10 to-slate-900 p-6 sm:p-8">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-amber-300">Aprender haciendo</p>
            <h2 className="mt-2 text-2xl font-black">Pon en práctica lo que acabas de leer</h2>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-slate-300">
              Abre los minijuegos de Cadencia y refuerza la lectura musical, el oído y el pentagrama con ejercicios adaptativos.
            </p>
          </div>
          <button onClick={() => onPlay('lectura')} className="btn-primary shrink-0">
            <Gamepad2 className="h-4 w-4" /> Practicar ahora
          </button>
        </div>
      </section>

      {related.length > 0 && (
        <section aria-label="Artículos relacionados" className="space-y-4">
          <h2 className="text-xl font-bold tracking-tight">Sigue aprendiendo</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {related.map((rel) => (
              <button
                key={rel.slug}
                onClick={() => onOpenArticle(rel.slug)}
                className="group card flex items-center justify-between gap-4 p-5 text-left transition-all duration-200 hover:-translate-y-1 hover:shadow-xl hover:shadow-black/30"
              >
                <span>
                  <span className="block text-sm font-bold text-slate-100">{rel.title}</span>
                  <span className="mt-1 block text-xs text-slate-400">{rel.category} · {rel.readingTime}</span>
                </span>
                <ArrowRight className="h-4 w-4 shrink-0 text-sky-300 transition-all group-hover:translate-x-1" />
              </button>
            ))}
          </div>
        </section>
      )}

      <div className="flex justify-start pb-4">
        <button onClick={onBack} className="btn-ghost text-sm">
          <ArrowLeft className="h-4 w-4" /> Volver a la biblioteca de teoría
        </button>
      </div>
    </article>
  );
}
