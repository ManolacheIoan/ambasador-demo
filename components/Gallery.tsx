"use client";

import { useEffect, useRef, useState } from "react";
import { Photo } from "./Photo";

type Item = { src: string; alt: string; caption: string };

export function Gallery({ items, instagram }: { items: readonly Item[]; instagram: { url: string; note: string } }) {
  const [open, setOpen] = useState<number | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    const d = dialog.current;
    if (!d) return;
    if (open !== null && !d.open) d.showModal();
    if (open === null && d.open) d.close();
  }, [open]);

  const step = (dir: number) => setOpen((i) => (i === null ? i : (i + dir + items.length) % items.length));

  return (
    <>
      <ul className="grid gap-3 md:grid-cols-[1.6fr_1fr] md:grid-rows-2">
        {items.map((it, i) => (
          <li key={it.src} className={i === 0 ? "md:row-span-2" : ""}>
            <button
              type="button"
              className="group relative block aspect-[4/3] h-full w-full overflow-hidden md:aspect-auto"
              onClick={(e) => { opener.current = e.currentTarget; setOpen(i); }}
            >
              <span className="sr-only">Mărește fotografia: </span>
              <Photo src={it.src} alt="" className="transition duration-700 group-hover:scale-105" />
              <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/85 to-transparent p-4 pt-12 text-left text-sm text-white">{it.caption}</span>
            </button>
          </li>
        ))}
        <li>
          <a href={instagram.url} target="_blank" rel="noopener" className="flex h-full min-h-44 flex-col justify-between bg-ink p-6 text-white transition hover:bg-gold-dark">
            <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#e6cf9f]">Galeria completă</span>
            <span>
              <span className="block font-serif text-3xl">Mai multe pe Instagram</span>
              <span className="mt-1 block text-sm text-white/80">{instagram.note} →</span>
            </span>
          </a>
        </li>
      </ul>

      <dialog
        ref={dialog}
        aria-label="Galerie foto"
        className="m-auto max-w-[92vw] bg-transparent p-0 backdrop:bg-ink/95"
        onClose={() => { setOpen(null); opener.current?.focus(); }}
        onKeyDown={(e) => { if (e.key === "ArrowRight") step(1); if (e.key === "ArrowLeft") step(-1); }}
        onClick={(e) => { if (e.target === e.currentTarget) setOpen(null); }}
      >
        {open !== null && (
          <figure>
            <Photo src={items[open].src} alt={items[open].alt} className="mx-auto max-h-[78vh] !w-auto max-w-full" />
            <figcaption className="mt-3 text-center text-sm text-white" aria-live="polite">{open + 1} / {items.length} — {items[open].caption}</figcaption>
            <div className="mt-3 flex justify-center gap-3">
              <button type="button" onClick={() => step(-1)} className="rounded-full border border-white/50 px-4 py-2 text-sm text-white hover:bg-white/10">‹ Anterioara</button>
              <button type="button" onClick={() => step(1)} className="rounded-full border border-white/50 px-4 py-2 text-sm text-white hover:bg-white/10">Următoarea ›</button>
              <button type="button" onClick={() => setOpen(null)} className="rounded-full bg-white px-4 py-2 text-sm text-ink" autoFocus>Închide</button>
            </div>
          </figure>
        )}
      </dialog>
    </>
  );
}
