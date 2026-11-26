/**
 * Tot conținutul site-ului. Editați aici; restul codului doar îl afișează.
 * Orice text „[de completat]” trebuie confirmat cu proprietarul înainte de lansare.
 */

export const TBD = "[de completat]";

export type Availability = "Liber" | "Puține locuri" | "Ocupat";

export const site = {
  name: "Restaurant Ambasador",
  altName: "Ballroom Ambasador",
  tagline: "Restaurant & Cramă",
  demoBanner: "Demo realizat de Manotek — propunere pentru Restaurant Ambasador",
  // Domeniul final (pentru link canonic și schema.org). Până la lansare rămâne adresa demo.
  url: "https://manolacheioan.github.io/ambasador-demo",
  // Demo: nu lăsăm Google să indexeze copia, ca să nu concureze cu prezența reală a restaurantului.
  indexable: false,
  description:
    "Restaurant Ambasador (Ballroom Ambasador) din Tecuci — sală de evenimente cu candelabre de cristal pentru nunți, botezuri, aniversări și evenimente corporate. 4,6 pe Google. Verificați data liberă și cereți o ofertă.",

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
  social: {
    // url gol = butonul nu se afișează. Puneți aici adresa exactă a paginii (ex. https://www.facebook.com/numepagina).
    facebook: { url: "", label: "Facebook", note: "3.700+ urmăritori" },
    instagram: { url: "https://www.instagram.com/restaurant_ambasador/", label: "Instagram", note: "@restaurant_ambasador" },
  },

  // Formspree: puneți aici ID-ul formularului (ex. „xyzabcd”). Gol = cererea se trimite pe WhatsApp.
  formspreeId: "",

  photos: {
    facade: { src: "/img/fatada.jpg", alt: "Fațada albă a Restaurantului Ambasador din Tecuci, cu balcoane pline de flori" },
    ballroom: { src: "/img/sala-nunta.jpg", alt: "Primul dans al mirilor în Ballroom Ambasador, sub candelabre de cristal, cu fum greu și artificii reci" },
  },

  hero: {
    eyebrow: "Restaurant & Cramă · Ballroom · Tecuci",
    title: "Nunți, botezuri și evenimente în Tecuci",
    lead: "O sală albă, cu coloane și candelabre de cristal, unde familia voastră sărbătorește momentele care contează — de la primul dans până la ultimul toast.",
  },

  trust: [
    { value: "4,6", label: "nota pe Google" },
    { value: "200+", label: "recenzii pe Google" },
    { value: "3.700+", label: "urmăritori pe Facebook" },
    { value: "Sală & cramă", label: "sub același acoperiș" },
  ],

  hall: {
    intro:
      "Ballroom Ambasador este o sală luminoasă, cu coloane albe, draperii grele și candelabre de cristal. Restaurantul și crama sunt sub același acoperiș, așa că sala, meniul și vinul se discută cu o singură echipă.",
    facts: [
      { label: "Capacitate", value: `${TBD} invitați` },
      { label: "Suprafață", value: TBD },
      { label: "Parcare", value: TBD },
    ],
    // Primele elemente se văd în fotografiile reale; restul se confirmă.
    amenities: [
      "Candelabre de cristal și coloane albe",
      "Ring de dans în centrul sălii",
      "Efecte pentru primul dans: fum greu, artificii reci",
      "Aer condiționat",
      "Terase cu flori pe fațadă",
      "Cramă proprie",
      `Sonorizare și lumini — ${TBD}`,
      `Acces persoane cu dizabilități — ${TBD}`,
    ],
  },

  events: [
    { title: "Nunți", text: "Sala, meniul, decorul și momentul primului dans, puse la punct împreună cu echipa restaurantului." },
    { title: "Botezuri", text: "Petreceri de familie calde, cu meniuri gândite și pentru cei mici." },
    { title: "Aniversări", text: "Zile de naștere, majorate, cununii civile și alte sărbători în familie." },
    { title: "Corporate", text: "Cine de firmă, petreceri de sfârșit de an și întâlniri cu partenerii." },
  ],

  steps: [
    { title: "Verificați data", text: "Vedeți mai jos lunile libere sau sunați-ne direct." },
    { title: "Vizitați sala", text: "Veniți să vedeți sala și să discutăm meniul, decorul și numărul de invitați." },
    { title: "Rezervați", text: `Stabilim oferta și blocăm data pentru voi. Avans: ${TBD}.` },
  ],

  menus: {
    note: "Meniurile se personalizează pentru fiecare eveniment. Prețurile de mai jos se confirmă la ofertă.",
    items: [
      { name: "Clasic", price: `${TBD} lei / persoană`, courses: [`Aperitiv rece — ${TBD}`, `Antreu cald — ${TBD}`, `Fel principal — ${TBD}`, `Desert — ${TBD}`], featured: false },
      { name: "Festiv", price: `${TBD} lei / persoană`, courses: [`Platou de aperitive — ${TBD}`, `Antreu — ${TBD}`, `Fel principal — ${TBD}`, `Sarmale — ${TBD}`, `Tort / desert — ${TBD}`], featured: true },
      { name: "Copii", price: `${TBD} lei / persoană`, courses: [`Aperitiv — ${TBD}`, `Fel principal — ${TBD}`, `Desert — ${TBD}`], featured: false },
    ],
  },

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
  availabilityNote: `Statusurile sunt orientative și se actualizează de restaurant (${TBD}). Pentru o zi anume, sunați-ne.`,

  eventTypes: ["Nuntă", "Botez", "Aniversare", "Eveniment corporate", "Altul"],
} as const;
