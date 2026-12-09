# Morshed Arifin | Portfolio

React + Vite + Framer Motion + Lucide icons. Content lives in `src/data/`, so you can update your details without touching components.

## Run locally
```bash
npm install      # install dependencies (Node 18+)
npm run dev      # http://localhost:5173
```

## Build for production
```bash
npm run build    # output goes to dist/
npm run preview  # test the production build locally
```

## Edit your content
- `src/data/site.js`: name, contact, about text, stats
- `src/data/experience.js`, `skills.js`, `projects.js`, `certifications.js`
- Replace the photo at `src/assets/images/portrait.webp`
- Replace the CV at `public/assets/Morshed_Arifin_CV.pdf`
- Colors and fonts: `src/styles/variables.css`

## Deploy on Netlify
**Drag and drop:** run `npm run build`, then drag the `dist` folder onto https://app.netlify.com/drop.

**GitHub (automatic deploys):**
1. Push this folder to a new GitHub repository.
2. In Netlify choose Add new site > Import an existing project > GitHub, then pick the repository.
3. Netlify reads `netlify.toml` (build command `npm run build`, publish directory `dist`, Node 20). Click Deploy.
4. Every push to the main branch now redeploys automatically.

No environment variables are needed.
