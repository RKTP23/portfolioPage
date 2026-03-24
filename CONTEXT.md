# Tarun P Portfolio Context

## Identity Summary

- Name: Tarun P
- Location: Hyderabad, India
- Role: Salesforce + Full-Stack Developer
- Personality summary: Tech-forward developer who uses AI to accelerate app development, researches thoroughly before building, and enjoys self-hosting personal projects on a laptop-first setup.
- Professional strengths:
  - Salesforce development and administration
  - Java and Spring Boot backend engineering
  - React Native and modern frontend delivery
  - AI-assisted prototyping and implementation
  - End-to-end ownership from planning through hosting

## Skill Inventory Represented On The Site

The live portfolio currently showcases these skills:

- Java
- Apex (Salesforce)
- LWC (Lightning Web Components)
- Salesforce Admin
- Spring Boot
- React / React Native
- REST APIs
- SQL / Databases
- AI-Assisted Development
- Git / GitHub

The implementation also includes two adjacent capability labels for richer presentation:

- Platform Configuration
- Relational Data Modeling

All skill data lives in [`src/data/skills.js`](/Users/tarunpokala/Doc Local/Dev/Portfolio Site/src/data/skills.js).

## Project Details

### 1. Mobile Budget Tracker

- Status: Completed
- Type: Personal full-stack mobile project
- Frontend: React Native
- Backend: Spring Boot
- Database: Relational database
- Hosting: Self-hosted on personal laptop
- Key angle: Tarun built the backend himself and owned the project end to end
- Narrative intent on site: Demonstrates full-stack ownership, backend depth, and AI-assisted frontend acceleration

### 2. Calorie Tracker App

- Status: Work In Progress
- Type: Mobile health-tech app
- Frontend: React Native
- Backend: Spring Boot
- Special capability: Local LLM integration for food recognition and suggestions
- Hosting: Self-hosted on personal laptop
- Key angle: Explores privacy-conscious, local inference and AI-native product thinking
- Narrative intent on site: Shows experimentation with applied AI and product R&D

### 3. Salesforce Budget Tracker

- Status: Completed
- Type: Salesforce-native budgeting solution
- Platform: Salesforce org
- Components:
  - Custom objects
  - Multiple fields
  - Reports
  - Dashboards
- Key angle: Demonstrates both Salesforce admin and development fluency
- Narrative intent on site: Shows platform-native delivery and end-to-end configuration skills

All project data lives in [`src/data/projects.js`](/Users/tarunpokala/Doc Local/Dev/Portfolio Site/src/data/projects.js).

## Design Decisions

- Visual thesis: A dark, editorial developer portfolio that feels like a technical magazine cover crossed with a premium product site.
- Layout approach:
  - Full-width-feeling hero inside a large framed canvas
  - Asymmetric two-column opening section
  - Section-based composition instead of generic dashboard-style cards
  - Generous whitespace, horizontal dividers, and subtle grid texture
- Theme:
  - Background: near-black `#0a0a0f`
  - Accent: electric cyan `#59d0ff`
  - Text: off-white with muted blue-gray secondary tones
- Typography:
  - Heading font: Space Grotesk
  - Body/utility font: IBM Plex Mono
- Motion choices:
  - Hero stagger entrance
  - Scroll reveal for sections
  - Hover lift for skill cards
  - Hover glow/lift for project cards

All global theme variables and layout tokens are in [`src/styles/globals.css`](/Users/tarunpokala/Doc Local/Dev/Portfolio Site/src/styles/globals.css).

## Component Map

- [`src/components/Layout/Navbar.jsx`](/Users/tarunpokala/Doc Local/Dev/Portfolio Site/src/components/Layout/Navbar.jsx)
  - Sticky nav with brandmark and route/hash navigation
- [`src/components/Hero/Hero.jsx`](/Users/tarunpokala/Doc Local/Dev/Portfolio Site/src/components/Hero/Hero.jsx)
  - Hero landing section using `siteContent.js`
- [`src/components/About/About.jsx`](/Users/tarunpokala/Doc Local/Dev/Portfolio Site/src/components/About/About.jsx)
  - About section with biography paragraphs and structured callouts
- [`src/components/Skills/Skills.jsx`](/Users/tarunpokala/Doc Local/Dev/Portfolio Site/src/components/Skills/Skills.jsx)
  - Skills section that maps over `skills.js`
- [`src/components/Skills/SkillCard.jsx`](/Users/tarunpokala/Doc Local/Dev/Portfolio Site/src/components/Skills/SkillCard.jsx)
  - Individual animated skill tile
- [`src/components/Projects/Projects.jsx`](/Users/tarunpokala/Doc Local/Dev/Portfolio Site/src/components/Projects/Projects.jsx)
  - Project listing section, supports `highlight` and `full` variants
- [`src/components/Projects/ProjectCard.jsx`](/Users/tarunpokala/Doc Local/Dev/Portfolio Site/src/components/Projects/ProjectCard.jsx)
  - Individual project card with status, hosting, stack, and highlight list
- [`src/components/Contact/Contact.jsx`](/Users/tarunpokala/Doc Local/Dev/Portfolio Site/src/components/Contact/Contact.jsx)
  - Contact section using `siteContent.js`
- [`src/components/Layout/Footer.jsx`](/Users/tarunpokala/Doc Local/Dev/Portfolio Site/src/components/Layout/Footer.jsx)
  - Minimal footer with identity and GitHub link

## Data Contract

### `skills.js`

Each entry is a plain object with:

```js
{
  label: 'React / React Native',
  Icon: FaReact,
  tone: 'blue'
}
```

Notes:

- `Icon` must be a valid React icon component import
- `tone` maps to CSS classes like `tone-blue`, `tone-lime`, etc.

### `projects.js`

Each project is a plain object with:

```js
{
  title: 'Project name',
  slug: 'project-name',
  status: 'Completed',
  description: 'Short summary',
  details: 'Longer supporting context',
  stack: ['React', 'Spring Boot'],
  hosting: 'Self-hosted on personal laptop',
  selfHosted: true,
  highlights: ['Point one', 'Point two']
}
```

### `siteContent.js`

This file centralizes all non-project, non-skill copy:

- `siteMeta`
- `navigationLinks`
- `heroContent`
- `aboutContent`
- `contactContent`

Future AI agents should update copy here instead of hardcoding text inside components.

## Routing Model

- `/` renders the main landing page with Hero, About, Skills, Projects, and Contact
- `/projects` renders a dedicated project-focused page using the same project dataset
- Unknown routes redirect back to `/`

## Extension Instructions

### Update Bio

Edit the `aboutContent` object in [`src/data/siteContent.js`](/Users/tarunpokala/Doc Local/Dev/Portfolio Site/src/data/siteContent.js).

### Update Contact Details

Edit the `contactContent` object in [`src/data/siteContent.js`](/Users/tarunpokala/Doc Local/Dev/Portfolio Site/src/data/siteContent.js). Replace the GitHub placeholder URL and demo email before publishing.

### Add A New Section

1. Create a new component under `src/components/<SectionName>/`
2. Add any new copy or list content to a file in `src/data/`
3. Import the component into [`src/App.jsx`](/Users/tarunpokala/Doc Local/Dev/Portfolio Site/src/App.jsx)
4. Insert the new section in the desired route composition
5. Add any new visual tokens or styles to [`src/styles/globals.css`](/Users/tarunpokala/Doc Local/Dev/Portfolio Site/src/styles/globals.css)

### Change Color Or Font System

- Update CSS variables and Google Font import in [`src/styles/globals.css`](/Users/tarunpokala/Doc Local/Dev/Portfolio Site/src/styles/globals.css)
- If heading/body roles change, keep the distinction clear across `h1`, `h2`, navigation, and utility labels

### Add More Routes

- Extend the `Routes` tree in [`src/App.jsx`](/Users/tarunpokala/Doc Local/Dev/Portfolio Site/src/App.jsx)
- Prefer reusing existing section components and shared data contracts

## Implementation Notes

- The site uses custom CSS only; there is no UI component framework
- Framer Motion handles entrance and hover animation
- React Router powers navigation
- The current README screenshot is intentionally a placeholder path; replace with a real image once one is captured
- If the site is deployed to a non-root path, configure Vite `base` accordingly
