import { TBD } from "@/content/site";

// Afișează textul și scoate în evidență, discret, fiecare „[de completat]”.
export function T({ children }: { children: string }) {
  const parts = children.split(TBD);
  return (
    <>
      {parts.map((p, i) => (
        <span key={i}>
          {p}
          {i < parts.length - 1 && (
            <span className="whitespace-nowrap rounded-sm border border-dashed border-current/40 px-1.5 font-sans text-[0.8em] font-normal not-italic opacity-80">{TBD}</span>
          )}
        </span>
      ))}
    </>
  );
}
