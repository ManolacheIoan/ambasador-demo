"use client";

import { useEffect, useRef, useState } from "react";
import { Photo } from "./Photo";

type Item = { caption: string; tone: string; src?: string };

export function Gallery({ items }: { items: readonly Item[] }) {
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
      <ul className="grid grid-cols-2 gap-3 md:grid-cols-3">
        {items.map((it, i) => (
          <li key={i} className={i === 0 ? "col-span-2 row-span-2" : ""}>
            <button
              type="button"
              className="block h-full w-full overflow-hidden rounded-sm text-left"
              onClick={(e) => { opener.current = e.currentTarget; setOpen(i); }}
            >
              <span className="sr-only">Mărește fotografia: </span>
              <Photo decorative src={it.src} tone={it.tone} caption={it.caption} className={`h-full w-full transition duration-500 hover:scale-[1.03] ${i === 0 ? "aspect-square" : "aspect-[4/3]"}`} />
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialog}
        aria-label="Galerie foto"
        className="m-auto w-[min(92vw,1000px)] bg-transparent p-0 backdrop:bg-ink/90"
        onClose={() => { setOpen(null); opener.current?.focus(); }}
        onKeyDown={(e) => { if (e.key === "ArrowRight") step(1); if (e.key === "ArrowLeft") step(-1); }}
        onClick={(e) => { if (e.target === e.currentTarget) setOpen(null); }}
      >
        {open !== null && (
          <div className="relative">
            <Photo src={items[open].src} tone={items[open].tone} caption={items[open].caption} className="mx-auto aspect-[4/3] max-h-[75vh] w-auto max-w-full" large />
            <p className="mt-3 text-center text-sm text-white" aria-live="polite">{open + 1} / {items.length} — {items[open].caption}</p>
            <div className="mt-3 flex justify-center gap-3">
              {[["‹ Anterioara", -1], ["Următoarea ›", 1]].map(([label, d]) => (
                <button key={label} type="button" onClick={() => step(d as number)} className="rounded-full border border-white/50 px-4 py-2 text-sm text-white hover:bg-white/10">{label}</button>
              ))}
              <button type="button" onClick={() => setOpen(null)} className="rounded-full bg-white px-4 py-2 text-sm text-ink" autoFocus>Închide</button>
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
