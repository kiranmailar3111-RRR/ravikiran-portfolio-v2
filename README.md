# Ravikiran G Mailar — Portfolio v2

Dark, animated single-page portfolio. React 18 + Vite, zero UI libraries —
all motion is hand-rolled CSS/canvas/rAF.

## Run it

```bash
npm install
npm run dev      # local dev server
npm run build    # production build to /dist
```

## ⚠️ One-time git fixes (do these in your OLD repo before pushing)

Your existing repo has two problems this zip can't fix for you:

**1. It's stuck mid-merge.** Finish or abort it:

```bash
git status                # you'll see "All conflicts fixed but you are still merging"
git commit                # concludes the merge
```

**2. Commits are authored as your coworker.** Fix your identity first:

```bash
git config user.name  "Ravikiran G Mailar"
git config user.email "kiranmailar3111@gmail.com"
```

Then replace the old `src/`, `index.html`, `package.json` and `public/favicon.ico`
with the files from this folder, delete `src/App.css` and unused assets, run
`npm install` (six unused packages were removed), and commit.

## What changed from v1

- **Fixed**: broken favicon link, hero count-up timer leak, flip cards unusable on touch, missing SEO/OG meta, missing aria labels & keyboard focus states
- **Removed**: 6 unused npm packages (framer-motion, react-countup, react-scroll, react-type-animation, react-intersection-observer, lucide-react), dead files (App.css, unused assets), all AI-assistant comments, self-scored skill percentages, self-written "testimonials" (now honest impact cards)
- **Performance**: canvas is DPR-aware, no shadowBlur, static grid pre-rendered, pauses on hidden tab, fewer particles on mobile, fully disabled for reduced-motion users; fonts trimmed from 12 weights to 8
- **New polish**: orchestrated hero entrance, terminal-style status line, tech marquee, magnetic buttons with shine sweep, 3D tilt photo, animated gradient card borders, timeline draw-in, scroll-staggered chips
