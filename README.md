# Tarun P Portfolio

![Portfolio screenshot placeholder](./docs/screenshot-placeholder.png)

A production-ready React portfolio website for Tarun P, a Hyderabad-based Salesforce and full-stack developer. The site presents his identity, engineering strengths, core skill set, and three featured projects in a data-driven structure that is easy to extend over time.

## About

This portfolio is designed with a dark editorial tech aesthetic inspired by product-led developer brands. It combines React Router for multi-page navigation, Framer Motion for smooth section reveals and hover states, and a centralized data layer so future updates stay simple.

## Tech Stack

- React with Vite
- React Router
- Framer Motion
- react-icons
- Custom CSS with a shared design system in `src/styles/globals.css`

## Folder Structure

```text
.
├── index.html
├── package.json
├── README.md
├── CONTEXT.md
├── vite.config.js
└── src
    ├── App.jsx
    ├── main.jsx
    ├── components
    │   ├── About
    │   │   └── About.jsx
    │   ├── Contact
    │   │   └── Contact.jsx
    │   ├── Hero
    │   │   └── Hero.jsx
    │   ├── Layout
    │   │   ├── Footer.jsx
    │   │   └── Navbar.jsx
    │   ├── Projects
    │   │   ├── ProjectCard.jsx
    │   │   └── Projects.jsx
    │   └── Skills
    │       ├── SkillCard.jsx
    │       └── Skills.jsx
    ├── data
    │   ├── projects.js
    │   ├── siteContent.js
    │   └── skills.js
    └── styles
        └── globals.css
```

## Run Locally

```bash
npm install
npm run dev
```

The local dev server will print a URL, usually `http://localhost:5173`.

## How To Add A New Skill

Edit [`src/data/skills.js`](/Users/tarunpokala/Doc Local/Dev/Portfolio Site/src/data/skills.js) and append a new object using the existing shape:

```js
{ label: 'New Skill', Icon: SomeReactIcon, tone: 'cyan' }
```

If the icon is new, add its import at the top of the file.

## How To Add A New Project

Edit [`src/data/projects.js`](/Users/tarunpokala/Doc Local/Dev/Portfolio Site/src/data/projects.js) and append a new object with:

- `title`
- `slug`
- `status`
- `description`
- `details`
- `stack`
- `hosting`
- `selfHosted`
- `highlights`

The project cards render automatically from this array.

## Deployment Notes

- `npm run build` outputs the production bundle to `dist/`
- This is a static Vite app and can be deployed to Netlify, Vercel, GitHub Pages, Cloudflare Pages, or any self-hosted static server
- If deployed under a subpath, update the Vite `base` option in [`vite.config.js`](/Users/tarunpokala/Doc Local/Dev/Portfolio Site/vite.config.js)
- Replace the GitHub placeholder URL and email in [`src/data/siteContent.js`](/Users/tarunpokala/Doc Local/Dev/Portfolio Site/src/data/siteContent.js) before public launch
