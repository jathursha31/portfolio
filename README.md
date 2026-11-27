# Jathursha Nagarasha — 3D Portfolio

React + Vite · Tailwind CSS v4 · Three.js / React Three Fiber / Drei · Framer Motion · Lucide

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
npm run preview  # serve the production build
```

## Editing content

Everything on the page reads from `src/data/`:

| File | What it controls |
| --- | --- |
| `profile.js` | Name, title, roles, contact details, About text, education, **LinkedIn**, **photo**, **CV path** |
| `experience.js` | Timeline entries |
| `skills.js` | Skill groups (cards + 3D constellation) |
| `projects.js` | Project cards: GitHub / live links, tech badges, optional screenshot |
| `achievements.js` | Award & certification cards |

### Placeholders to fill in

- **LinkedIn:** set `linkedin` in `profile.js`. While it's `null`, LinkedIn icons show a muted "coming soon" state.
- **Profile photo:** add e.g. `public/profile.jpg` and set `photo: '/profile.jpg'`. Until then a "JN" monogram is shown.
- **CV:** add `public/Jathursha-Nagarasha-CV.pdf`. Until it exists, "Download CV" shows a friendly "email me for a copy" message instead of a broken download.
- **Project screenshots:** add images in `public/projects/` and set `image: '/projects/flowboard.png'` on each project. Until then a generated cover illustration is used.

## Contact form

There is no backend: the form validates input and then opens the visitor's email app with the message pre-filled (`mailto:`). The page says so. To send messages directly, replace `onSubmit` in `src/components/sections/Contact.jsx` with a call to Formspree, EmailJS or your own API.

## Structure

```
src/
  components/
    three/      BackgroundScene (hero core, particles, floating geometry), SkillsScene
    sections/   Hero, About, Experience, Skills, Projects, Achievements, Contact
    ui/         Primitives (Section, Tilt, SocialButtons), ProjectCover, BrandIcons
    Navbar.jsx, Footer.jsx
  data/         editable content
```

Performance notes: the 3D scenes are lazy-loaded; mobile gets fewer particles/shapes, lower DPR and no contact shadows; the skills canvas pauses when off-screen; `prefers-reduced-motion` slows 3D motion and disables CSS animations.
