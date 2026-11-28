import { cn } from '@/lib/cn';

export function AdSlot({ variant = 'banner', className }: { variant?: 'banner' | 'square' | 'inline'; className?: string }) {
  // Ad placeholder. In production, this slot is filled by an ad network
  // (e.g. Google AdSense) via an ins block with a publisher ID. We render a
  // labeled container so the layout is ready and clearly marked.
  const sizes: Record<string, string> = {
    banner: 'h-24 sm:h-28',
    square: 'h-64 sm:h-72',
    inline: 'h-20',
  };
  return (
    <div
      className={cn(
        'relative w-full overflow-hidden rounded-xl ring-1 ring-slate-800/80 bg-gradient-to-br from-slate-900 to-slate-950 flex items-center justify-center text-center px-4',
        sizes[variant],
        className
      )}
      aria-label="Publicidad"
    >
      <div className="absolute inset-0 opacity-[0.06] pointer-events-none"
        style={{ backgroundImage: 'repeating-linear-gradient(45deg, #fff 0 2px, transparent 2px 14px)' }} />
      <div className="relative">
        <p className="text-[10px] uppercase tracking-widest text-slate-500 font-semibold">Publicidad</p>
        <p className="text-sm text-slate-400 mt-1">Tu anuncio podría ir aquí</p>
        <p className="text-[10px] text-slate-600 mt-0.5">Mantiene Cadencia gratis para todos</p>
      </div>
    </div>
  );
}
