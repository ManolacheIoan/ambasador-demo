/**
 * Tot conținutul site-ului. Editați aici; restul codului doar îl afișează.
 * Orice „[de completat]” se confirmă cu proprietarul înainte de lansare.
 */

export const TBD = "[de completat]";

export type Availability = "Liber" | "Puține locuri" | "Ocupat";

export type Img = { name: string; alt: string; ratio: string; illustrative?: boolean };

/** Fotografii din public/images (variante -640/-1280/-1920.webp). Surse în CREDITS.md. */
export const images = {
  hero: { name: "sala-coloane", alt: "Sală de bal albă cu coloane și candelabru auriu", ratio: "2/3", illustrative: true },
  hall: { name: "mese-lungi", alt: "Mese lungi aranjate pentru eveniment, sub ferestre în arc", ratio: "2/3", illustrative: true },
  wedding: { name: "masa-nunta", alt: "Masă de nuntă cu flori albe, lumânări și pahare de cristal", ratio: "3/2", illustrative: true },
  cake: { name: "tort", alt: "Tort în trei etaje decorat cu flori", ratio: "2/3", illustrative: true },
  toast: { name: "sampanie", alt: "Două pahare de șampanie între decorațiuni aurii", ratio: "2/3", illustrative: true },
  cellar: { name: "crama", alt: "Butoaie de vin într-o cramă boltită, în lumină caldă", ratio: "2/3", illustrative: true },
  dish: { name: "preparat", alt: "Preparat din pește cu legume, servit pe farfurie închisă la culoare", ratio: "3/2", illustrative: true },
  candles: { name: "lumanari", alt: "Lumânări aprinse pe o masă festivă", ratio: "3/2", illustrative: true },
} satisfies Record<string, Img>;

export const site = {
  name: "Restaurant Ambasador",
  altName: "Ballroom Ambasador",
  tagline: "Restaurant & Cramă",
  demoBanner: "Demo realizat de Manotek — propunere pentru Restaurant Ambasador",
  // Domeniul final (link canonic, sitemap, schema.org). Până la lansare rămâne adresa demo.
  url: "https://manolacheioan.github.io/ambasador-demo",
  indexable: true,
  description:
    "Restaurant Ambasador din Tecuci: sală de evenimente cu restaurant și cramă proprie, pentru nunți, botezuri, aniversări și evenimente corporate. 4,6 pe Google. Verificați data liberă și cereți o ofertă.",

  phone: { display: "0742 581 074", tel: "+40742581074", whatsapp: "40742581074" },
  address: { street: "Str. 1 Decembrie 1918 nr. 134", city: "Tecuci", county: "Galați", country: "RO" },
  hours: TBD,
  email: TBD,

  google: {
    rating: "4,6",
    ratingValue: 4.6,
    reviewsLabel: "peste 200 de recenzii",
    reviewCount: 200,
    reviewsUrl: "https://www.google.com/maps/search/?api=1&query=Ballroom+Ambasador+Tecuci",
    mapsEmbed: "https://www.google.com/maps?q=Str.+1+Decembrie+1918+nr.+134,+Tecuci&output=embed",
    directionsUrl: "https://www.google.com/maps/dir/?api=1&destination=Str.+1+Decembrie+1918+nr.+134,+Tecuci",
  },
  // url gol = linkul nu se afișează (nu trimitem vizitatorul într-o pagină goală).
  social: [
    { label: "Instagram", note: "@restaurant_ambasador", url: "https://www.instagram.com/restaurant_ambasador/" },
    { label: "Facebook", note: "3.700+ urmăritori", url: "" },
  ],

  // Formspree: ID-ul formularului (ex. „xyzabcd”). Gol = cererea pleacă pe WhatsApp.
  formspreeId: "",

  nav: [
    { href: "/#sala", label: "Sala" },
    { href: "/#evenimente", label: "Evenimente" },
    { href: "/#meniuri", label: "Meniuri" },
    { href: "/#galerie", label: "Galerie" },
    { href: "/#date-libere", label: "Date libere" },
    { href: "/#contact", label: "Contact" },
  ],

  hero: {
    eyebrow: "Restaurant & Cramă · Tecuci",
    lead: "Sală de evenimente, bucătărie și cramă sub același acoperiș. Voi vă bucurați de invitați, noi ne ocupăm de rest.",
  },

  trust: [
    { value: "4,6", label: "nota pe Google" },
    { value: "200+", label: "recenzii pe Google" },
    { value: "3.700+", label: "urmăritori pe Facebook" },
    { value: "1 echipă", label: "pentru sală, meniu și vin" },
  ],

  hall: {
    intro:
      "Ballroom Ambasador e sala restaurantului: coloane albe, draperii grele, candelabre de cristal și ring de dans în mijloc. Sala, meniul și vinul le stabiliți cu o singură echipă.",
    facts: [
      { label: "Capacitate", value: `${TBD} invitați` },
      { label: "Suprafață", value: `${TBD} m²` },
      { label: "Parcare", value: TBD },
    ],
    amenities: [
      "Candelabre de cristal și coloane albe",
      "Ring de dans în centrul sălii",
      "Fum greu și artificii reci la primul dans",
      "Aer condiționat",
      "Terase cu flori pe fațadă",
      "Cramă proprie",
      `Sonorizare și lumini: ${TBD}`,
      `Acces pentru persoane cu dizabilități: ${TBD}`,
    ],
  },

  events: [
    { title: "Nunți", text: "Sala, meniul, decorul și primul dans, puse la punct cu echipa noastră.", image: "wedding" },
    { title: "Botezuri", text: "Petreceri de familie, cu meniu gândit și pentru cei mici.", image: "cake" },
    { title: "Aniversări", text: "Zile de naștere, majorate, cununii civile și alte sărbători.", image: "toast" },
    { title: "Corporate", text: "Cine de firmă, petreceri de final de an, întâlniri cu partenerii.", image: "hall" },
  ],

  steps: [
    { title: "Verificați data", text: "Vedeți lunile libere pe site sau sunați-ne." },
    { title: "Veniți să vedeți sala", text: "Discutăm meniul, decorul și numărul de invitați." },
    { title: "Rezervați", text: `Stabilim oferta și blocăm data pentru voi. Avans: ${TBD}.` },
  ],

  menus: {
    note: "Fiecare meniu se adaptează evenimentului. Prețurile se confirmă în ofertă.",
    items: [
      { name: "Clasic", price: `${TBD} lei / persoană`, courses: [`Aperitiv rece: ${TBD}`, `Antreu cald: ${TBD}`, `Fel principal: ${TBD}`, `Desert: ${TBD}`], featured: false },
      { name: "Festiv", price: `${TBD} lei / persoană`, courses: [`Platou de aperitive: ${TBD}`, `Antreu: ${TBD}`, `Fel principal: ${TBD}`, `Sarmale: ${TBD}`, `Tort: ${TBD}`], featured: true },
      { name: "Copii", price: `${TBD} lei / persoană`, courses: [`Aperitiv: ${TBD}`, `Fel principal: ${TBD}`, `Desert: ${TBD}`], featured: false },
    ],
  },

  cellar: {
    title: "Crama Ambasador",
    text: "Ambasador e restaurant și cramă. Vinul pentru eveniment îl alegeți aici, cu sfatul nostru, fără să căutați în altă parte.",
    details: [`Vinuri disponibile: ${TBD}`, `Degustare înainte de eveniment: ${TBD}`],
  },

  gallery: ["wedding", "hero", "hall", "cake", "toast", "cellar"] as const,

  // Calendar „Date libere”: schimbați doar statusul fiecărei luni.
  availability: [
    { month: "Decembrie", year: "2026", status: "Ocupat" },
    { month: "Ianuarie", year: "2027", status: "Liber" },
    { month: "Februarie", year: "2027", status: "Liber" },
    { month: "Martie", year: "2027", status: "Liber" },
    { month: "Aprilie", year: "2027", status: "Puține locuri" },
    { month: "Mai", year: "2027", status: "Puține locuri" },
    { month: "Iunie", year: "2027", status: "Ocupat" },
    { month: "Iulie", year: "2027", status: "Puține locuri" },
    { month: "August", year: "2027", status: "Ocupat" },
    { month: "Septembrie", year: "2027", status: "Puține locuri" },
    { month: "Octombrie", year: "2027", status: "Liber" },
    { month: "Noiembrie", year: "2027", status: "Liber" },
  ] satisfies { month: string; year: string; status: Availability }[],
  availabilityNote: `Statusurile sunt orientative și le actualizează restaurantul (${TBD}). Pentru o zi anume, sunați-ne.`,

  eventTypes: ["Nuntă", "Botez", "Aniversare", "Eveniment corporate", "Altul"],
} as const;

export const tel = `tel:${site.phone.tel}`;
export const whatsapp = (text = `Bună ziua! Aș dori informații despre o rezervare la ${site.name}.`) =>
  `https://wa.me/${site.phone.whatsapp}?text=${encodeURIComponent(text)}`;
