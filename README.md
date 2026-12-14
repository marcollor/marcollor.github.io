# marcollor · Portfolio

Personal portfolio for a Mathematics and Computer Engineering student at Universidad Autónoma de Madrid. **[Open the live portfolio](https://marcollor.github.io/)** · **[Español](https://marcollor.github.io/es/)**.

The site uses Astro and TypeScript to present education, a downloadable CV, and selected team projects: TemporalCNN and a library REST API. It defaults to English and to the light version of **Enfoque**. The language switch stays on the corresponding page; the light/dark button remembers the visitor’s choice.

## Run locally

Requires Node.js 20 (the version used in GitHub Actions).

```bash
git clone https://github.com/marcollor/marcollor.github.io.git
cd marcollor.github.io
npm ci
npm run dev
```

Open <http://localhost:4321/>. For Spanish, use `/es/`.

## Content and design

- `src/data/profile.yaml`, `education.yaml`, and `projects.yaml` hold the content. The `es` fields hold the Spanish version.
- `src/utils/language.ts` contains navigation and shared interface labels.
- `src/styles/themes/enfoque.css` defines both palettes without changing page layout.
- `public/curriculum.pdf` is the public CV. Keep private contact details and editable files out of this repository.

## Tests and deployment

```bash
npm run typecheck
npm test
npm run build
npx playwright install chromium
npm run test:e2e
```

GitHub Actions runs the checks and builds the site; successful changes to `main` deploy to GitHub Pages.

The site is adapted from the Astro portfolio template used in the GDG on Campus UAM portfolio workshop. The original template and workshop material remain in the repository history and `taller/`. Original template license: MIT.
