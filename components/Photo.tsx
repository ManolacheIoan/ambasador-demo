const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

// Fotografie reală — fișierele stau în public/img.
export function Photo({ src, alt, className = "", eager = false }: { src: string; alt: string; className?: string; eager?: boolean }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={`${base}${src}`}
      alt={alt}
      loading={eager ? "eager" : "lazy"}
      fetchPriority={eager ? "high" : undefined}
      decoding="async"
      className={`block h-full w-full object-cover ${className}`}
    />
  );
}
