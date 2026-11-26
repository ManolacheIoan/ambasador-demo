import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { site } from "@/content/site";
import "./globals.css";

// Fonturi găzduite local. Fișierele „latin” n-au font de rezervă, ca ă/ș/ț să vină din „latin-ext”, nu din Georgia.
const serifLatin = localFont({
  src: [
    { path: "./fonts/cormorant-garamond-latin-500-normal.woff2", weight: "500" },
    { path: "./fonts/cormorant-garamond-latin-600-normal.woff2", weight: "600" },
    { path: "./fonts/cormorant-garamond-latin-500-italic.woff2", weight: "500", style: "italic" },
    { path: "./fonts/cormorant-garamond-latin-600-italic.woff2", weight: "600", style: "italic" },
  ],
  variable: "--font-serif-latin",
  display: "swap",
  fallback: [],
  adjustFontFallback: false,
});
const serifExt = localFont({
  src: [
    { path: "./fonts/cormorant-garamond-latin-ext-500-normal.woff2", weight: "500" },
    { path: "./fonts/cormorant-garamond-latin-ext-600-normal.woff2", weight: "600" },
    { path: "./fonts/cormorant-garamond-latin-ext-500-italic.woff2", weight: "500", style: "italic" },
    { path: "./fonts/cormorant-garamond-latin-ext-600-italic.woff2", weight: "600", style: "italic" },
  ],
  variable: "--font-serif-ext",
  display: "swap",
  preload: false,
});
const sansLatin = localFont({
  src: "./fonts/inter-latin-wght-normal.woff2",
  weight: "100 900",
  variable: "--font-sans-latin",
  display: "swap",
  fallback: [],
  adjustFontFallback: false,
});
const sansExt = localFont({
  src: "./fonts/inter-latin-ext-wght-normal.woff2",
  weight: "100 900",
  variable: "--font-sans-ext",
  display: "swap",
  preload: false,
});

const title = `${site.name} Tecuci — nunți, botezuri și evenimente`;

export const metadata: Metadata = {
  metadataBase: new URL(site.url + "/"),
  title,
  description: site.description,
  alternates: { canonical: "./" },
  keywords: ["restaurant Tecuci", "sală nuntă Tecuci", "botez Tecuci", "Ballroom Ambasador", "Restaurant Ambasador", "sală evenimente Tecuci"],
  openGraph: { type: "website", locale: "ro_RO", siteName: site.name, title, description: site.description, url: "./", images: [{ url: "img/fatada.jpg", width: 447, height: 447, alt: site.photos.facade.alt }] },
  twitter: { card: "summary", title, description: site.description },
  robots: site.indexable ? { index: true, follow: true } : { index: false, follow: false },
};

export const viewport: Viewport = { themeColor: "#faf6ef", colorScheme: "light" };

const jsonLd = {
  "@context": "https://schema.org",
  "@type": ["Restaurant", "EventVenue"],
  "@id": `${site.url}/#venue`,
  name: site.name,
  alternateName: site.altName,
  description: site.description,
  url: site.url + "/",
  telephone: site.phone.tel,
  address: {
    "@type": "PostalAddress",
    streetAddress: site.address.street,
    addressLocality: site.address.city,
    addressRegion: site.address.county,
    addressCountry: site.address.country,
  },
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: site.google.ratingValue,
    bestRating: 5,
    reviewCount: site.google.reviewCount,
  },
  sameAs: [site.social.instagram.url],
  hasMap: site.google.directionsUrl,
  image: `${site.url}/img/fatada.jpg`,
};

const fonts = [serifLatin, serifExt, sansLatin, sansExt].map((f) => f.variable).join(" ");

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ro" className={fonts}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        {children}
      </body>
    </html>
  );
}
