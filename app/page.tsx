import { Gallery } from "@/components/Gallery";
import { Photo } from "@/components/Photo";
import { QuoteForm } from "@/components/QuoteForm";
import { T } from "@/components/Tbd";
import { site, type Availability } from "@/content/site";

const nav = [
  ["#sala", "Sala"],
  ["#evenimente", "Evenimente"],
  ["#meniuri", "Meniuri"],
  ["#date-libere", "Date libere"],
  ["#contact", "Contact"],
];

const status: Record<Availability, { box: string; dot: string }> = {
  Liber: { box: "border-emerald-700/25 bg-white", dot: "bg-emerald-600" },
  "Puține locuri": { box: "border-gold/60 bg-[#fbf3e4]", dot: "bg-amber-500" },
  Ocupat: { box: "border-line bg-cream text-muted", dot: "bg-stone-400" },
};

const tel = `tel:${site.phone.tel}`;
const wa = `https://wa.me/${site.phone.whatsapp}?text=${encodeURIComponent(`Bună ziua! Aș dori informații despre o rezervare la ${site.name}.`)}`;

const btnGold = "inline-flex items-center justify-center gap-2 rounded-full bg-[#c9a45c] px-7 py-3.5 font-medium text-ink shadow-lg shadow-black/20 transition hover:bg-[#dcbc7c]";
const btnGhost = "inline-flex items-center justify-center gap-2 rounded-full border border-white/50 px-7 py-3.5 font-medium text-white transition hover:bg-white/10";
const btnInk = "inline-flex items-center justify-center gap-2 rounded-full bg-ink px-7 py-3.5 font-medium text-white transition hover:bg-gold-dark";

function PhoneIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className={`${className} fill-current`}><path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1z" /></svg>
  );
}

function Ornament({ light = false }: { light?: boolean }) {
  return (
    <span aria-hidden="true" className={`flex items-center gap-3 ${light ? "text-[#c9a45c]" : "text-gold"}`}>
      <span className="h-px w-10 bg-current opacity-60" />
      <svg viewBox="0 0 12 12" className="h-2.5 w-2.5 fill-current"><path d="M6 0l1.4 4.6L12 6 7.4 7.4 6 12 4.6 7.4 0 6l4.6-1.4z" /></svg>
      <span className="h-px w-10 bg-current opacity-60" />
    </span>
  );
}

function Heading({ id, kicker, title, lead, light = false, center = false }: { id: string; kicker: string; title: string; lead?: string; light?: boolean; center?: boolean }) {
  return (
    <div className={`mb-10 max-w-2xl md:mb-12 ${center ? "mx-auto flex flex-col items-center text-center" : ""}`}>
      <p className={`mb-3 text-xs font-semibold uppercase tracking-[0.28em] ${light ? "text-[#e6cf9f]" : "text-gold-dark"}`}>{kicker}</p>
      <h2 id={id} className="text-4xl leading-tight md:text-5xl">{title}</h2>
      {lead && <p className={`mt-4 text-lg ${light ? "text-white/80" : "text-muted"}`}>{lead}</p>}
    </div>
  );
}

export default function Home() {
  const galleryItems = [
    { ...site.photos.ballroom, caption: "Primul dans, sub candelabre de cristal" },
    { ...site.photos.facade, caption: "Restaurant & Cramă Ambasador, Tecuci" },
  ];

  return (
    <>
      <a href="#continut" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-50 focus:bg-white focus:p-3">Sari la conținut</a>

      <div className="bg-gold-dark px-4 py-1.5 text-center text-[0.72rem] font-medium tracking-wide text-white">{site.demoBanner}</div>

      <header className="sticky top-0 z-40 border-b border-line/80 bg-ivory/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-2.5">
          <a href="#" className="leading-none" aria-label={`${site.name} — începutul paginii`}>
            <span className="block font-serif text-[1.9rem] font-semibold italic text-gold-dark">Ambasador</span>
            <span className="block text-[0.6rem] uppercase tracking-[0.32em] text-muted">{site.tagline}</span>
          </a>
          <nav aria-label="Principal" className="hidden lg:block">
            <ul className="flex gap-7 text-sm">
              {nav.map(([h, l]) => <li key={h}><a href={h} className="inline-block py-3 transition hover:text-gold-dark">{l}</a></li>)}
            </ul>
          </nav>
          <div className="flex items-center gap-2">
            <a href={tel} className="hidden items-center gap-2 px-3 py-2 text-sm font-medium sm:inline-flex hover:text-gold-dark"><PhoneIcon />{site.phone.display}</a>
            <a href="#oferta" className="rounded-full bg-gold-dark px-5 py-2.5 text-sm font-medium text-white transition hover:bg-ink">Cere ofertă</a>
          </div>
        </div>
      </header>

      <main id="continut">
        {/* HERO */}
        <section aria-labelledby="hero-t" className="photo-hero relative overflow-hidden text-white">
          <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 pb-14 pt-12 md:grid-cols-[1.05fr_0.95fr] md:pb-20 md:pt-16">
            <div>
              <p className="mb-5 text-xs font-semibold uppercase tracking-[0.28em] text-[#e6cf9f]">{site.hero.eyebrow}</p>
              <h1 id="hero-t" className="text-[2.9rem] leading-[1.02] md:text-[4.6rem]">
                Nunți, botezuri <br className="hidden md:block" />și evenimente <em className="text-[#e6cf9f]">în Tecuci</em>
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/85">{site.hero.lead}</p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a href={tel} className={btnGold}><PhoneIcon />Sună acum</a>
                <a href="#date-libere" className={btnGhost}>Verifică data liberă</a>
              </div>
              <a href={site.google.reviewsUrl} target="_blank" rel="noopener" className="mt-8 inline-flex items-center gap-3 text-sm text-white/85 transition hover:text-white">
                <span aria-hidden="true" className="tracking-[0.15em] text-[#e6cf9f]">★★★★★</span>
                <span><strong className="text-white">{site.google.rating}</strong> pe Google · {site.google.reviewsLabel}</span>
              </a>
            </div>

            {/* Colaj: fațada în arc + sala, suprapuse */}
            <div className="relative mx-auto w-full max-w-md pb-14 md:max-w-none md:pb-16">
              <div className="ml-auto aspect-[4/5] w-[82%] overflow-hidden rounded-t-full border border-[#c9a45c]/50 p-2">
                <div className="h-full overflow-hidden rounded-t-full">
                  <Photo eager src={site.photos.facade.src} alt={site.photos.facade.alt} />
                </div>
              </div>
              <div className="absolute bottom-0 left-0 w-[58%] border-4 border-ivory shadow-2xl shadow-black/50">
                <div className="aspect-[4/3]"><Photo src={site.photos.ballroom.src} alt={site.photos.ballroom.alt} /></div>
              </div>
              <span aria-hidden="true" className="absolute -left-2 top-6 hidden font-serif text-8xl italic leading-none text-[#c9a45c]/25 md:block">A</span>
            </div>
          </div>

          {/* Bandă de încredere — doar cifre reale */}
          <div className="border-t border-white/10 bg-black/20">
            <dl className="mx-auto grid max-w-6xl grid-cols-2 px-5 md:grid-cols-4">
              {site.trust.map((t, i) => (
                <div key={t.label} className={`py-6 md:px-6 ${i % 2 ? "pl-5 border-l border-white/10" : ""} ${i > 0 ? "md:border-l md:border-white/10" : ""} ${i > 1 ? "border-t border-white/10 md:border-t-0" : ""}`}>
                  <dt className="sr-only">{t.label}</dt>
                  <dd>
                    <span className="block font-serif text-3xl text-[#e6cf9f] md:text-4xl">{t.value}</span>
                    <span className="mt-1 block text-sm text-white/75">{t.label}</span>
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* SALA */}
        <section id="sala" aria-labelledby="sala-t" className="bg-ivory px-5 py-16 md:py-20">
          <div className="mx-auto max-w-6xl">
            <div className="grid gap-10 md:grid-cols-[1fr_1fr] md:gap-14">
              <div>
                <Heading id="sala-t" kicker="Ballroom Ambasador" title="O sală care se ține minte" />
                <p className="-mt-4 text-lg leading-relaxed text-muted">{site.hall.intro}</p>
                <dl className="mt-8 grid grid-cols-3 divide-x divide-line border-y border-line">
                  {site.hall.facts.map((f) => (
                    <div key={f.label} className="px-3 py-5 first:pl-0">
                      <dt className="text-[0.68rem] uppercase tracking-[0.2em] text-muted">{f.label}</dt>
                      <dd className="mt-1.5 font-serif text-lg leading-snug"><T>{f.value}</T></dd>
                    </div>
                  ))}
                </dl>
              </div>
              <div className="md:pt-2">
                <h3 className="mb-5 flex items-center gap-4 text-2xl">Dotări <Ornament /></h3>
                <ul className="grid gap-x-6 gap-y-3.5 sm:grid-cols-2 md:grid-cols-1 lg:grid-cols-2">
                  {site.hall.amenities.map((a) => (
                    <li key={a} className="flex gap-3 text-[0.97rem] leading-snug">
                      <svg aria-hidden="true" viewBox="0 0 12 12" className="mt-1.5 h-2.5 w-2.5 shrink-0 fill-gold"><path d="M6 0l1.4 4.6L12 6 7.4 7.4 6 12 4.6 7.4 0 6l4.6-1.4z" /></svg>
                      <span><T>{a}</T></span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="mt-12">
              <Gallery items={galleryItems} instagram={site.social.instagram} />
            </div>
          </div>
        </section>

        {/* EVENIMENTE */}
        <section id="evenimente" aria-labelledby="ev-t" className="bg-cream px-5 py-16 md:py-20">
          <div className="mx-auto max-w-6xl">
            <Heading id="ev-t" kicker="Ce sărbătorim împreună" title="Evenimente" lead="Fiecare eveniment are ritmul lui. Noi ne ocupăm de sală, meniu și servire — voi vă bucurați de invitați." />
            <ul className="grid gap-px overflow-hidden border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
              {site.events.map((e, i) => (
                <li key={e.title} className="group flex flex-col bg-ivory p-7 transition hover:bg-white">
                  <span className="font-serif text-5xl italic text-gold/70">0{i + 1}</span>
                  <h3 className="mt-4 text-3xl">{e.title}</h3>
                  <p className="mt-2 flex-1 leading-relaxed text-muted">{e.text}</p>
                  <a href="#oferta" className="mt-6 inline-flex items-center gap-2 py-1 text-sm font-medium text-gold-dark">
                    Cere ofertă<span className="sr-only"> pentru {e.title.toLowerCase()}</span>
                    <span aria-hidden="true" className="transition group-hover:translate-x-1">→</span>
                  </a>
                </li>
              ))}
            </ul>

            {/* Pași */}
            <div className="mt-14 grid gap-8 md:grid-cols-[0.8fr_2fr] md:items-start">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.28em] text-gold-dark">Simplu și clar</p>
                <h3 className="mt-3 text-3xl md:text-4xl">Rezervarea, în trei pași</h3>
              </div>
              <ol className="grid gap-6 sm:grid-cols-3">
                {site.steps.map((s, i) => (
                  <li key={s.title} className="border-t-2 border-gold pt-5">
                    <span className="text-xs font-semibold tracking-[0.2em] text-gold-dark">PASUL {i + 1}</span>
                    <h4 className="mt-2 font-serif text-2xl">{s.title}</h4>
                    <p className="mt-1.5 text-[0.97rem] leading-relaxed text-muted"><T>{s.text}</T></p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        {/* MENIURI */}
        <section id="meniuri" aria-labelledby="men-t" className="photo-hero px-5 py-16 text-white md:py-20">
          <div className="mx-auto max-w-6xl">
            <Heading id="men-t" light center kicker="Din bucătăria Ambasador" title="Meniuri pentru evenimente" lead={site.menus.note} />
            <div className="grid items-stretch gap-5 md:grid-cols-3">
              {site.menus.items.map((m) => (
                <article key={m.name} className={`relative flex flex-col p-8 ${m.featured ? "bg-ivory text-ink shadow-2xl shadow-black/40 md:-my-4 md:py-12" : "border border-white/15 bg-white/[0.04]"}`}>
                  {m.featured && <span className="absolute -top-3 left-8 rounded-full bg-gold-dark px-3 py-1 text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-white">Recomandat</span>}
                  <p className={`text-xs uppercase tracking-[0.25em] ${m.featured ? "text-gold-dark" : "text-[#e6cf9f]"}`}>Meniul</p>
                  <h3 className="mt-1 text-4xl">{m.name}</h3>
                  <p className={`mt-2 text-sm ${m.featured ? "text-muted" : "text-white/75"}`}><T>{m.price}</T></p>
                  <ul className={`mt-6 flex-1 space-y-3 border-t pt-6 text-[0.95rem] ${m.featured ? "border-line" : "border-white/15"}`}>
                    {m.courses.map((c) => <li key={c}><T>{c}</T></li>)}
                  </ul>
                  <a href="#oferta" className={`mt-8 text-center ${m.featured ? btnInk : btnGhost}`}>Cere meniul {m.name}</a>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* DATE LIBERE */}
        <section id="date-libere" aria-labelledby="dl-t" className="bg-cream px-5 py-16 md:py-20">
          <div className="mx-auto max-w-6xl">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <Heading id="dl-t" kicker="Calendar" title="Date libere" lead="Weekendurile căutate se rezervă din timp. Verificați luna care vă interesează." />
              <ul className="mb-10 flex flex-wrap gap-5 text-sm md:mb-12" aria-label="Legendă">
                {(Object.keys(status) as Availability[]).map((s) => (
                  <li key={s} className="flex items-center gap-2"><span aria-hidden="true" className={`h-2.5 w-2.5 rounded-full ${status[s].dot}`} />{s}</li>
                ))}
              </ul>
            </div>
            <ul className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-6">
              {site.availability.map((a) => (
                <li key={a.month + a.year} className={`border px-4 py-4 ${status[a.status].box}`}>
                  <span className="block text-[0.68rem] tracking-[0.2em] text-muted">{a.year}</span>
                  <span className="block font-serif text-2xl leading-tight">{a.month}</span>
                  <span className="mt-2 flex items-center gap-2 text-sm font-medium"><span aria-hidden="true" className={`h-2 w-2 rounded-full ${status[a.status].dot}`} />{a.status}</span>
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-col gap-4 border-t border-line pt-8 sm:flex-row sm:items-center sm:justify-between">
              <p className="max-w-xl text-sm text-muted"><T>{site.availabilityNote}</T></p>
              <a href="#oferta" className={btnInk}>Rezervă data voastră</a>
            </div>
          </div>
        </section>

        {/* OFERTĂ */}
        <section id="oferta" aria-labelledby="of-t" className="bg-ivory px-5 py-16 md:py-20">
          <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-[0.85fr_1.15fr] md:gap-14">
            <div>
              <Heading id="of-t" kicker="Fără obligații" title="Cereți o ofertă" lead="Spuneți-ne data, tipul evenimentului și câți invitați aveți. Vă răspundem cu o ofertă personalizată." />
              <ul className="-mt-2 space-y-3 text-[0.97rem]">
                {["Oferta e gratuită și nu vă obligă la nimic", "Vorbiți direct cu restaurantul, fără intermediari", "Puteți veni să vedeți sala înainte să decideți"].map((x) => (
                  <li key={x} className="flex gap-3"><span aria-hidden="true" className="text-gold-dark">✓</span>{x}</li>
                ))}
              </ul>
              <div className="mt-8 flex flex-col gap-2 border-l-2 border-gold pl-5">
                <span className="text-sm text-muted">Preferați telefonul?</span>
                <a href={tel} className="font-serif text-3xl hover:text-gold-dark">{site.phone.display}</a>
                <a href={wa} target="_blank" rel="noopener" className="text-sm font-medium text-gold-dark underline-offset-4 hover:underline">sau scrieți-ne pe WhatsApp →</a>
              </div>
            </div>
            <div className="border border-line bg-white p-6 shadow-[0_30px_60px_-30px_rgba(42,20,25,0.25)] md:p-9">
              <QuoteForm />
            </div>
          </div>
        </section>

        {/* RECENZII */}
        <section aria-labelledby="rec-t" className="photo-hero px-5 py-16 text-center text-white md:py-20">
          <div className="mx-auto flex max-w-3xl flex-col items-center">
            <Ornament light />
            <p className="mt-6 text-xs font-semibold uppercase tracking-[0.28em] text-[#e6cf9f]">Ce spun invitații</p>
            <h2 id="rec-t" className="mt-3 text-5xl md:text-6xl"><span className="text-[#e6cf9f]">{site.google.rating}</span> din 5 pe Google</h2>
            <p className="mt-4 text-lg text-white/80">Din {site.google.reviewsLabel} lăsate de oaspeți reali.</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href={site.google.reviewsUrl} target="_blank" rel="noopener" className={btnGold}>Citiți recenziile pe Google</a>
              <a href={tel} className={btnGhost}><PhoneIcon />Sună acum</a>
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" aria-labelledby="ct-t" className="bg-cream px-5 py-16 md:py-20">
          <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-2 md:gap-14">
            <div>
              <Heading id="ct-t" kicker="Vă așteptăm" title="Contact" />
              <address className="-mt-4 not-italic">
                <dl className="divide-y divide-line border-y border-line">
                  <div className="py-5">
                    <dt className="text-[0.68rem] uppercase tracking-[0.2em] text-muted">Adresă</dt>
                    <dd className="mt-1">
                      <span className="block font-serif text-2xl">{site.address.street}, {site.address.city}</span>
                      <a className="inline-block py-1.5 text-sm font-medium text-gold-dark underline-offset-4 hover:underline" href={site.google.directionsUrl} target="_blank" rel="noopener">Indicații rutiere →</a>
                    </dd>
                  </div>
                  <div className="py-5">
                    <dt className="text-[0.68rem] uppercase tracking-[0.2em] text-muted">Telefon</dt>
                    <dd className="mt-1 font-serif text-2xl"><a href={tel} className="hover:text-gold-dark">{site.phone.display}</a></dd>
                  </div>
                  <div className="py-5">
                    <dt className="text-[0.68rem] uppercase tracking-[0.2em] text-muted">Program</dt>
                    <dd className="mt-1"><T>{site.hours}</T></dd>
                  </div>
                  <div className="py-5">
                    <dt className="text-[0.68rem] uppercase tracking-[0.2em] text-muted">Urmăriți-ne</dt>
                    <dd className="mt-2 flex flex-wrap gap-2.5">
                      {Object.values(site.social).map((s) => (
                        <a key={s.label} href={s.url} target="_blank" rel="noopener" className="rounded-full border border-ink/70 px-4 py-2 text-sm transition hover:bg-ink hover:text-white">{s.label} · {s.note}</a>
                      ))}
                    </dd>
                  </div>
                </dl>
              </address>
            </div>
            <iframe title={`Hartă: ${site.name}, ${site.address.street}, ${site.address.city}`} src={site.google.mapsEmbed} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="h-80 w-full border border-line grayscale-[35%] md:h-full md:min-h-[26rem]" />
          </div>
        </section>
      </main>

      <footer className="bg-ink px-5 pb-24 pt-12 text-sm text-white/70 md:pb-10">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="block font-serif text-3xl font-semibold italic text-[#e6cf9f]">Ambasador</span>
            <span className="block text-[0.6rem] uppercase tracking-[0.32em]">{site.tagline} · Tecuci</span>
          </div>
          <div className="md:text-right">
            <p>© {new Date().getFullYear()} {site.name} · {site.address.street}, {site.address.city} · <a href={tel} className="hover:text-white">{site.phone.display}</a></p>
            <p className="mt-1 text-white/70">{site.demoBanner}</p>
          </div>
        </div>
      </footer>

      {/* Mobil: bară fixă cu acțiunile principale */}
      <nav aria-label="Acțiuni rapide" className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-3 border-t border-white/10 bg-ink text-white md:hidden">
        <a href={tel} className="flex flex-col items-center gap-1 py-3 text-xs font-medium"><PhoneIcon className="h-5 w-5" />Sună</a>
        <a href={wa} target="_blank" rel="noopener" className="flex flex-col items-center gap-1 border-x border-white/10 py-3 text-xs font-medium">
          <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5 fill-current"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.3 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .1-3.3-.8a11.6 11.6 0 0 1-4.5-4c-.3-.5-1.1-1.5-1.1-2.8s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.4 0 .5l-.4.6-.4.4c-.1.2-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.4 2.4 1.5.3.1.5.1.6-.1l.9-1c.2-.3.4-.2.6-.1l2 1c.3.1.5.2.5.3.1.1.1.6-.1 1.2z" /></svg>
          WhatsApp
        </a>
        <a href="#oferta" className="flex flex-col items-center gap-1 bg-gold-dark py-3 text-xs font-medium">
          <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5 fill-none stroke-current" strokeWidth="1.8"><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M3 10h18M8 3v4M16 3v4" /></svg>
          Ofertă
        </a>
      </nav>

      {/* Desktop: buton fix „Sună” */}
      <a href={tel} className="fixed bottom-5 right-5 z-40 hidden items-center gap-2 rounded-full bg-gold-dark px-5 py-3.5 font-medium text-white shadow-xl shadow-ink/30 transition hover:bg-ink md:inline-flex">
        <PhoneIcon className="h-5 w-5" />Sună {site.phone.display}
      </a>
    </>
  );
}
