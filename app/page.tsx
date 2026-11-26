import { Gallery } from "@/components/Gallery";
import { Photo } from "@/components/Photo";
import { QuoteForm } from "@/components/QuoteForm";
import { site, type Availability } from "@/content/site";

const nav = [
  ["#sala", "Sala"],
  ["#evenimente", "Evenimente"],
  ["#meniuri", "Meniuri"],
  ["#date-libere", "Date libere"],
  ["#oferta", "Cere ofertă"],
  ["#contact", "Contact"],
];

const statusStyle: Record<Availability, string> = {
  Liber: "bg-emerald-50 text-emerald-900 border-emerald-200",
  "Puține locuri": "bg-amber-50 text-amber-900 border-amber-200",
  Ocupat: "bg-stone-100 text-stone-700 border-stone-300",
};
const statusDot: Record<Availability, string> = { Liber: "bg-emerald-600", "Puține locuri": "bg-amber-500", Ocupat: "bg-stone-400" };

function Eyebrow({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return (
    <p className={`mb-3 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.25em] ${light ? "text-[#e6cf9f]" : "text-gold-dark"}`}>
      <span aria-hidden="true" className="h-px w-8 bg-current" />
      {children}
    </p>
  );
}

function Section({ id, eyebrow, title, children, className = "" }: { id: string; eyebrow: string; title: string; children: React.ReactNode; className?: string }) {
  return (
    <section id={id} aria-labelledby={`${id}-t`} className={`px-5 py-20 md:py-28 ${className}`}>
      <div className="mx-auto max-w-6xl">
        <Eyebrow>{eyebrow}</Eyebrow>
        <h2 id={`${id}-t`} className="mb-10 text-4xl md:text-5xl">{title}</h2>
        {children}
      </div>
    </section>
  );
}

export default function Home() {
  const tel = `tel:${site.phone.tel}`;
  return (
    <>
      <a href="#continut" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-50 focus:bg-white focus:p-3">Sari la conținut</a>

      <div className="bg-gold-dark px-4 py-2 text-center text-xs font-medium text-white">{site.demoBanner}</div>

      <header className="sticky top-0 z-40 border-b border-line bg-ivory/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3">
          <a href="#" className="leading-none">
            <span className="block font-serif text-3xl italic font-semibold text-gold-dark">Ambasador</span>
            <span className="block text-[0.65rem] uppercase tracking-[0.3em] text-muted">{site.tagline}</span>
          </a>
          <nav aria-label="Principal" className="hidden lg:block">
            <ul className="flex gap-6 text-sm">
              {nav.map(([h, l]) => <li key={h}><a href={h} className="inline-block py-3 hover:text-gold-dark">{l}</a></li>)}
            </ul>
          </nav>
          <a href={tel} className="rounded-full border border-ink px-4 py-2 text-sm font-medium hover:bg-ink hover:text-white">{site.phone.display}</a>
        </div>
      </header>

      <main id="continut">
        {/* HERO */}
        <section className="photo-hero relative overflow-hidden text-white">
          <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-16 md:min-h-[80svh] md:py-20 md:grid-cols-[1.1fr_0.9fr]">
            <div>
              <Eyebrow light>{site.hero.eyebrow}</Eyebrow>
              <h1 className="text-5xl leading-[1.05] md:text-7xl">{site.hero.title}</h1>
              <p className="mt-6 max-w-lg text-lg text-white/85">{site.hero.lead}</p>
              <div className="mt-9 flex flex-wrap gap-3">
                <a href={tel} className="rounded-full bg-[#c9a45c] px-7 py-4 font-medium text-ink hover:bg-[#dcbc7c]">Sună acum</a>
                <a href="#date-libere" className="rounded-full border border-white/60 px-7 py-4 font-medium hover:bg-white/10">Verifică data liberă</a>
              </div>
              <a href={site.google.reviewsUrl} target="_blank" rel="noopener" className="mt-10 inline-flex items-center gap-3 text-sm text-white/85 hover:text-white">
                <span aria-hidden="true" className="text-[#e6cf9f]">★★★★★</span>
                <span><strong className="text-white">{site.google.rating}</strong> pe Google · {site.google.reviewsLabel}</span>
              </a>
            </div>
            <Photo eager tone="c" src="/img/fatada.jpg" caption="Restaurant Ambasador, Tecuci" className="aspect-square rounded-t-full border-4 border-[#c9a45c]/40 shadow-2xl shadow-black/40" />
          </div>
        </section>

        {/* SALA */}
        <Section id="sala" eyebrow="Ballroom Ambasador" title={site.hall.title} className="bg-ivory">
          <div className="mb-12 grid gap-10 md:grid-cols-[1.1fr_0.9fr]">
            <div>
              <p className="text-lg text-muted">{site.hall.intro}</p>
              <dl className="mt-8 grid grid-cols-3 border-y border-line py-6">
                {site.hall.facts.map((f) => (
                  <div key={f.label} className="pr-3">
                    <dt className="text-xs uppercase tracking-widest text-muted">{f.label}</dt>
                    <dd className="mt-1 font-serif text-xl">{f.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div>
              <h3 className="mb-4 text-2xl">Dotări</h3>
              <ul className="grid gap-3">
                {site.hall.amenities.map((a) => (
                  <li key={a} className="flex gap-3"><span aria-hidden="true" className="mt-2.5 h-1.5 w-1.5 shrink-0 rotate-45 bg-gold" />{a}</li>
                ))}
              </ul>
            </div>
          </div>
          <h3 className="mb-5 text-2xl">Galerie foto</h3>
          <Gallery items={site.hall.gallery} />
        </Section>

        {/* EVENIMENTE */}
        <Section id="evenimente" eyebrow="Ce organizăm" title="Evenimente" className="bg-cream">
          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {site.events.map((e, i) => (
              <li key={e.title} className="group bg-ivory">
                <Photo tone={["a", "b", "d", "c"][i]} src={i === 0 ? "/img/sala-nunta.jpg" : undefined} caption={e.title} className="aspect-[4/3]" />
                <div className="p-6">
                  <h3 className="text-2xl">{e.title}</h3>
                  <p className="mt-2 text-muted">{e.text}</p>
                  <a href="#oferta" className="mt-4 inline-block text-sm font-medium text-gold-dark underline-offset-4 hover:underline">Cere ofertă<span className="sr-only"> pentru {e.title.toLowerCase()}</span> →</a>
                </div>
              </li>
            ))}
          </ul>
        </Section>

        {/* MENIURI */}
        <Section id="meniuri" eyebrow="Pentru evenimente" title="Meniuri" className="bg-ivory">
          <p className="-mt-4 mb-10 max-w-2xl text-muted">{site.menus.note}</p>
          <div className="grid gap-6 md:grid-cols-3">
            {site.menus.items.map((m) => (
              <article key={m.name} className={`border p-8 ${"featured" in m ? "border-gold bg-cream" : "border-line"}`}>
                {"featured" in m && <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-gold-dark">Cel mai ales</p>}
                <h3 className="text-3xl">{m.name}</h3>
                <p className="mt-1 text-sm text-muted">{m.price}</p>
                <ul className="mt-6 space-y-3 border-t border-line pt-6">
                  {m.courses.map((c) => <li key={c}>{c}</li>)}
                </ul>
              </article>
            ))}
          </div>
        </Section>

        {/* DATE LIBERE */}
        <Section id="date-libere" eyebrow="Calendar" title="Date libere" className="bg-cream">
          <ul className="mb-6 flex flex-wrap gap-4 text-sm" aria-label="Legendă">
            {(Object.keys(statusDot) as Availability[]).map((s) => (
              <li key={s} className="flex items-center gap-2"><span aria-hidden="true" className={`h-2.5 w-2.5 rounded-full ${statusDot[s]}`} />{s}</li>
            ))}
          </ul>
          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
            {site.availability.map((a) => (
              <li key={a.month} className={`flex flex-col gap-1 border px-4 py-4 ${statusStyle[a.status]}`}>
                <span className="font-serif text-xl">{a.month}</span>
                <span className="flex items-center gap-2 text-sm font-medium"><span aria-hidden="true" className={`h-2 w-2 rounded-full ${statusDot[a.status]}`} />{a.status}</span>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-sm text-muted">{site.availabilityNote}</p>
          <a href="#oferta" className="mt-6 inline-block rounded-full bg-ink px-7 py-4 font-medium text-white hover:bg-gold-dark">Rezervă o dată</a>
        </Section>

        {/* OFERTĂ */}
        <Section id="oferta" eyebrow="Fără obligații" title="Cere ofertă" className="bg-ivory">
          <div className="max-w-3xl"><QuoteForm /></div>
        </Section>

        {/* RECENZII */}
        <section aria-labelledby="recenzii-t" className="photo-hero px-5 py-20 text-center text-white">
          <Eyebrow light><span className="mx-auto">Recenzii</span></Eyebrow>
          <h2 id="recenzii-t" className="text-4xl md:text-5xl">{site.google.rating} din 5 pe Google</h2>
          <p className="mt-3 text-white/85">Din {site.google.reviewsLabel}. Citiți ce spun invitații noștri.</p>
          <a href={site.google.reviewsUrl} target="_blank" rel="noopener" className="mt-8 inline-block rounded-full bg-[#c9a45c] px-7 py-4 font-medium text-ink hover:bg-[#dcbc7c]">Vezi recenziile pe Google</a>
        </section>

        {/* CONTACT */}
        <Section id="contact" eyebrow="Vă așteptăm" title="Contact" className="bg-cream">
          <div className="grid gap-10 md:grid-cols-2">
            <address className="not-italic">
              <dl className="space-y-6">
                <div><dt className="text-xs uppercase tracking-widest text-muted">Adresă</dt><dd className="mt-1"><span className="block font-serif text-2xl">{site.address.street}, {site.address.city}</span>
                  <a className="inline-block py-2 text-sm text-gold-dark underline" href={site.google.directionsUrl} target="_blank" rel="noopener">Indicații rutiere</a></dd></div>
                <div><dt className="text-xs uppercase tracking-widest text-muted">Telefon</dt><dd className="mt-1 font-serif text-2xl"><a href={tel} className="hover:text-gold-dark">{site.phone.display}</a></dd></div>
                <div><dt className="text-xs uppercase tracking-widest text-muted">Program</dt><dd className="mt-1">{site.hours}</dd></div>
                <div><dt className="text-xs uppercase tracking-widest text-muted">Urmăriți-ne</dt>
                  <dd className="mt-2 flex flex-wrap gap-3">
                    {Object.values(site.social).map((s) => (
                      <a key={s.label} href={s.url} target="_blank" rel="noopener" className="rounded-full border border-ink px-4 py-2 text-sm hover:bg-ink hover:text-white">{s.label} · {s.note}</a>
                    ))}
                  </dd></div>
              </dl>
            </address>
            <iframe title={`Hartă: ${site.name}, ${site.address.street}, ${site.address.city}`} src={site.google.mapsEmbed} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="h-80 w-full border border-line md:h-full md:min-h-96" />
          </div>
        </Section>
      </main>

      <footer className="bg-ink px-5 pb-28 pt-10 text-sm text-white/75 md:pb-10">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 md:flex-row md:justify-between">
          <p>© {new Date().getFullYear()} {site.name} · {site.address.street}, {site.address.city}</p>
          <p>{site.demoBanner}</p>
        </div>
      </footer>

      {/* Buton fix „Sună” */}
      <a href={tel} className="fixed bottom-4 right-4 z-40 flex items-center gap-2 rounded-full bg-ink px-5 py-4 font-medium text-white shadow-xl shadow-ink/30 hover:bg-gold-dark">
        <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5 fill-current"><path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1z" /></svg>
        Sună
      </a>
    </>
  );
}
