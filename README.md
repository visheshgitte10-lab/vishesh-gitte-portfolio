# Vishesh Gitte · Interactive Portfolio

A responsive React, TypeScript, Vite and Tailwind portfolio with a procedural Three.js galaxy, Motion interactions, GSAP scroll reveals, original SVG illustrations, an interactive learning map and a 3D system architecture explorer.

## Run locally

```bash
npm install
npm run dev
```

Open the URL printed by Vite. For a production build and local preview:

```bash
npm run build
npm run preview
npm run lint
```

## Design and performance

The galaxy is lazy-loaded, uses a reduced particle count on smaller screens, and stops rendering when off screen or the tab is hidden. Reduced-motion preferences disable continuous animation by default. Visitors can explicitly animate or pause the galaxy. Software graphics and low frame rates trigger a lower-cost rendering path. If WebGL is unavailable, the site uses its lightweight canvas artwork. The scene and its resources are cleaned up on unmount.

The system explorer loads its 3D scene near the viewport, highlights the selected architecture stage, and pauses rendering off screen. It includes an SVG fallback and a motion control. The learning map filters the skill cards and adapts to a compact grid on mobile. Both diagrams remain usable with reduced motion enabled.

In development, append `?profile=1` to the local URL to display the galaxy's rendered frames per second and average CPU submission time. This measures the scene's JavaScript rendering work and does not measure GPU execution time.

## Content

Edit the navigation and hero in `src/App.tsx`, and the skills, project, journey and contact content in `src/components/PortfolioSections.tsx`. The DisasterLens AI spotlight is presented as a concept until a project repository or demo is supplied. The contact section links to `visheshgitte10@gmail.com` and offers a copy button. The form opens a prefilled draft in the visitor's email application. Visitors must send it themselves.

The galaxy lives in `src/components/GalaxyScene.tsx`, with fallback artwork in `src/components/Atmosphere.tsx`. The architecture explorer is in `src/components/SystemLab.tsx` and `src/components/LabScene.tsx`. The learning map is in `src/components/LearningMap.tsx`. Editable illustrations live in `public/art`. Styles are in `src/styles.css`, `src/experience.css` and `src/lab.css`.

## Deployment

For Vercel, import the repository, select Vite, use `npm run build` and publish `dist`. For GitHub Pages, publish `dist` through your Pages workflow. Vite uses relative asset paths and navigation uses in-page anchors.
