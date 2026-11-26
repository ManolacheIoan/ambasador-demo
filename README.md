# Restaurant Ambasador — site demo

Propunere de site pentru Restaurant Ambasador (Ballroom Ambasador), Tecuci. Demo realizat de Manotek.
Live: https://manolacheioan.github.io/ambasador-demo/

- Next.js 16 (App Router) + TypeScript + Tailwind v4, export static pe GitHub Pages (`.github/workflows/pages.yml`).
- **Tot conținutul e în `content/site.ts`**: texte, date libere (Liber / Puține locuri / Ocupat), meniuri, linkuri sociale, ID Formspree.
- Fotografii: `public/images/*.webp` (640/960/1280/1920), surse în `CREDITS.md`. Sunt ilustrative și se înlocuiesc cu pozele reale.
- Textele `[de completat]` se confirmă cu proprietarul.
- Formular: dacă `formspreeId` e gol, cererea pleacă pe WhatsApp cu mesaj precompletat.
- Un link social cu `url: ""` nu se afișează (fără linkuri moarte).

```bash
npm install && npm run dev     # local
npm run build                  # export static în out/
```

Notă: Tailwind se compilează prin loaderul `@tailwindcss/turbopack` din `next.config.ts` — nu-l scoateți.
