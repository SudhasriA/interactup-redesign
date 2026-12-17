# InteractUp — Platform Redesign

A modern, responsive web platform for **InteractUp** — a 100% free, student-led global public speaking, leadership, and real-world project community built for students across disciplines, working professionals, and founders.

**Live Website:** [https://interactup-redesign.web.app](https://interactup-redesign.web.app)

---

## Features

- **Frosted Glass Intro Splash (`IntroSplash`):** Displays the InteractUp logo on a frosted glass pedestal on load/refresh, brings it forward, and dissolves smoothly into the main site.
- **Dual Theme (Night & Day):**
  - **Night Mode:** Deep black-and-blue palette with a calm starfield and flowing blue `<ColorBends />` WebGL waves.
  - **Day Mode:** Smooth silk-milk white and ice-pearl shades with high-contrast slate typography.
- **Mobile-Safe Glassmorphism & Animations:** Pure-CSS frosted glass cards (`.glass-box` / `.editorial-card`), orbiting specular button borders, scrollable `PillNav` section tabs, and a single mobile-safe Three.js `<ColorBends />` shader with CSS fallback.
- **Ecosystem Sections:** Hero Showcase, Mission & Promise, Impact Statistics, Live Projects, Initiatives, Campus Chapters & FAQ, Speaker Booth, Event Gallery, Streak Arena & LinkedIn Branding, Circle Finder & Announcements, Core Committee & Charter, and Startup Launchpad & Mind Nutrients Portal.
- **Firebase Integration:** Firebase Authentication and Cloud Firestore for Team Login, Member Portal, and Admin Console.

---

## Tech Stack

- **Frontend:** React 19, TypeScript, Vite 8
- **Styling:** Tailwind CSS v4, custom CSS glassmorphism & specular animations, Inter & Instrument Serif fonts (`@fontsource`)
- **Icons & Motion:** Lucide React, Framer Motion
- **3D / Shader Background:** Three.js (`ColorBends`)
- **Backend & Hosting:** Firebase Authentication, Cloud Firestore, Firebase Hosting

---

## Getting Started

### 1. Install dependencies
```bash
npm install
```

### 2. Configure environment variables
Copy `.env.example` to `.env` and add your Firebase Web API key:
```bash
cp .env.example .env
```
```env
VITE_FIREBASE_API_KEY=your_firebase_api_key_here
```

### 3. Run locally
```bash
npm run dev
```

### 4. Build for production
```bash
npm run build
```

### 5. Deploy to Firebase Hosting
```bash
npx firebase-tools deploy --only hosting
```

---

## Project Structure

```text
├── public/                 # Static assets, gallery media, and standalone HTML pages
├── src/
│   ├── components/         # UI components (IntroSplash, ColorBends, PillNav, sections, modals)
│   │   └── neuralyn/       # Navbar, Hero, Mission, Impact, Initiatives, Footer
│   ├── data/               # Static community and committee seed data
│   ├── services/           # Firebase Auth & Firestore integration
│   ├── types/              # TypeScript interfaces
│   ├── App.tsx             # Root application & theme/portal state
│   └── index.css           # Theme variables, silk background, starfield, glassmorphism styles
├── .env.example            # Environment variable template
├── firebase.json           # Firebase Hosting configuration
└── package.json            # Dependencies and build scripts
```
