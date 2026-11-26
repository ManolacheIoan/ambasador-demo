// Fotografie placeholder elegantă (gradient cald + ornament). Se înlocuiește cu <img> când vin pozele reale.
export function Photo({ tone, caption, className = "", large = false, decorative = false, src, eager = false }: { eager?: boolean; src?: string; decorative?: boolean; tone: string; caption: string; className?: string; large?: boolean }) {
  return (
    <span className={`photo-${tone} relative flex items-end overflow-hidden ${className}`} {...(decorative ? {} : { role: "img", "aria-label": src ? caption : `Fotografie placeholder: ${caption}` })}>
      {src ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${src}`} alt="" loading={eager ? "eager" : "lazy"} fetchPriority={eager ? "high" : undefined} decoding="async" className="absolute inset-0 h-full w-full object-cover" />
      ) : (
      <svg aria-hidden="true" viewBox="0 0 200 200" className="absolute left-1/2 top-1/2 w-1/3 max-w-40 -translate-x-1/2 -translate-y-1/2 opacity-30">
        <circle cx="100" cy="100" r="70" fill="none" stroke="#fff" strokeWidth="1" />
        <circle cx="100" cy="100" r="58" fill="none" stroke="#fff" strokeWidth="0.6" />
        <path d="M100 52 L108 92 L148 100 L108 108 L100 148 L92 108 L52 100 L92 92 Z" fill="none" stroke="#fff" strokeWidth="1" />
      </svg>
      )}
      <span aria-hidden={!decorative} className={`relative m-3 rounded-full bg-ink/70 px-3 py-1 text-white ${large ? "text-sm" : "text-xs"}`}>
        {caption}{src ? "" : " · foto [de completat]"}
      </span>
    </span>
  );
}
