/**
 * Tot conținutul site-ului. Editați aici; restul codului doar îl afișează.
 * Orice text „[de completat]” trebuie confirmat cu proprietarul înainte de lansare.
 */

export const TBD = "[de completat]";

export type Availability = "Liber" | "Puține locuri" | "Ocupat";

export const site = {
  name: "Restaurant Ambasador",
  tagline: "Restaurant & Cramă",
  altName: "Ballroom Ambasador",
  demoBanner: "Demo realizat de Manotek — propunere pentru Restaurant Ambasador",
  // Domeniul final (pentru link canonic și schema.org). Până la lansare rămâne adresa demo.
  url: "https://manolacheioan.github.io/ambasador-demo",
  // Demo: nu lăsăm Google să indexeze copia, ca să nu concureze cu prezența reală a restaurantului.
  indexable: false,
  description:
    "Restaurant Ambasador (Ballroom Ambasador) din Tecuci — sală de evenimente pentru nunți, botezuri, aniversări și evenimente corporate. Verificați data liberă și cereți o ofertă.",

  phone: { display: "0742 581 074", tel: "+40742581074", whatsapp: "40742581074" },
  address: {
    street: "Str. 1 Decembrie 1918 nr. 134",
    city: "Tecuci",
    county: "Galați",
    postalCode: "",
    country: "RO",
  },
  hours: TBD,
  email: TBD,

  google: {
    rating: "4,6",
    ratingValue: 4.6,
    reviewsLabel: "peste 200 de recenzii",
    reviewCount: 200,
    reviewsUrl: "https://www.google.com/maps/search/?api=1&query=Ballroom+Ambasador+Tecuci",
    mapsEmbed:
      "https://www.google.com/maps?q=Str.+1+Decembrie+1918+nr.+134,+Tecuci&output=embed",
    directionsUrl:
      "https://www.google.com/maps/dir/?api=1&destination=Str.+1+Decembrie+1918+nr.+134,+Tecuci",
  },
  social: {
    facebook: { url: "https://www.facebook.com/search/top?q=Restaurant%20Ambasador%20Tecuci", label: "Facebook", note: "3.700+ urmăritori" },
    instagram: { url: "https://www.instagram.com/restaurant_ambasador/", label: "Instagram", note: "@restaurant_ambasador" },
  },

  // Formspree: puneți aici ID-ul formularului (ex. „xyzabcd”). Gol = cererea se trimite pe WhatsApp.
  formspreeId: "",

  hero: {
    eyebrow: "Restaurant & Cramă · Ballroom · Tecuci",
    title: "Nunți, botezuri și evenimente în Tecuci",
    lead: "Un loc elegant pentru momentele importante ale familiei voastre — de la primul dans până la ultimul toast.",
  },

  hall: {
    title: "Sala",
    intro: "Ballroom Ambasador este o sală luminoasă, cu coloane albe, draperii grele și candelabre de cristal — gândită pentru nunți și petreceri cu mulți invitați.",
    facts: [
      { label: "Capacitate", value: `${TBD} invitați` },
      { label: "Suprafață", value: TBD },
      { label: "Parcare", value: TBD },
    ],
    amenities: [
      `Ringul de dans — ${TBD}`,
      `Sonorizare și lumini — ${TBD}`,
      `Aer condiționat — ${TBD}`,
      `Decor și aranjamente florale — ${TBD}`,
      `Bucătărie proprie — ${TBD}`,
      `Acces persoane cu dizabilități — ${TBD}`,
    ],
    gallery: [
      { caption: "Primul dans în Ballroom Ambasador", tone: "a", src: "/img/sala-nunta.jpg" },
      { caption: "Masa mirilor", tone: "b" },
      { caption: "Ringul de dans", tone: "c" },
      { caption: "Decor floral", tone: "d" },
      { caption: "Aranjarea meselor", tone: "b" },
      { caption: "Restaurantul, văzut din stradă", tone: "a", src: "/img/fatada.jpg" },
    ],
  },

  events: [
    { title: "Nunți", text: "Sala, meniul și decorul pentru ziua voastră, organizate împreună cu echipa restaurantului." },
    { title: "Botezuri", text: "Petreceri de familie calde, cu meniuri potrivite și pentru cei mici." },
    { title: "Aniversări", text: "Zile de naștere, majorate, cununii civile și alte sărbători în familie." },
    { title: "Evenimente corporate", text: "Cine de firmă, petreceri de sfârșit de an și întâlniri cu partenerii." },
  ],

  menus: {
    note: "Meniurile exacte și prețurile se stabilesc împreună cu restaurantul, în funcție de eveniment.",
    items: [
      { name: "Meniul Clasic", price: `${TBD} lei / persoană`, courses: ["Aperitiv rece — " + TBD, "Antreu cald — " + TBD, "Fel principal — " + TBD, "Desert — " + TBD] },
      { name: "Meniul Festiv", price: `${TBD} lei / persoană`, courses: ["Platou de aperitive — " + TBD, "Antreu — " + TBD, "Fel principal — " + TBD, "Sarmale — " + TBD, "Tort / desert — " + TBD], featured: true },
      { name: "Meniul Copii", price: `${TBD} lei / persoană`, courses: ["Aperitiv — " + TBD, "Fel principal — " + TBD, "Desert — " + TBD] },
    ],
  },

  // Calendar „Date libere”: schimbați doar statusul fiecărei luni.
  availability: [
    { month: "Decembrie 2026", status: "Ocupat" },
    { month: "Ianuarie 2027", status: "Liber" },
    { month: "Februarie 2027", status: "Liber" },
    { month: "Martie 2027", status: "Liber" },
    { month: "Aprilie 2027", status: "Puține locuri" },
    { month: "Mai 2027", status: "Puține locuri" },
    { month: "Iunie 2027", status: "Ocupat" },
    { month: "Iulie 2027", status: "Puține locuri" },
    { month: "August 2027", status: "Ocupat" },
    { month: "Septembrie 2027", status: "Puține locuri" },
    { month: "Octombrie 2027", status: "Liber" },
    { month: "Noiembrie 2027", status: "Liber" },
  ] satisfies { month: string; status: Availability }[],
  availabilityNote: "Statusurile din demo sunt exemple — [de completat] de restaurant. Pentru o dată exactă, sunați-ne.",

  eventTypes: ["Nuntă", "Botez", "Aniversare", "Eveniment corporate", "Altul"],
} as const;
