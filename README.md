# GOKUL D. — AI/ML & Engineering Portfolio

Personal engineering portfolio for **Gokul D.** (`Computer Science Engineer | AI & Machine Learning Specialist`), built with React, TypeScript, Tailwind CSS, and Lucide icons.

## Project Structure

```text
src/
├── assets/          # Static assets (if needed)
├── components/      # Reusable UI components (Navbar, Footer, Reveal, SectionHeading)
├── data/
│   └── profile.ts   # Centralized configuration for all personal & portfolio data
├── sections/        # Page sections (Hero, About, Education, Experience, Skills, Projects, Research, Contact)
├── styles/
│   └── index.css    # Tailwind CSS setup and theme utilities
├── App.tsx          # Root application layout
└── main.tsx         # React DOM entry point
```

## Getting Started

1. Install dependencies:

```bash
npm install
```

2. Start the development server:

```bash
npm run dev
```

3. Build for production:

```bash
npm run build
```

4. Preview the production build locally:

```bash
npm run preview
```

## How to Edit Your Profile

All personal details, education, experience, skills, projects, research publications, social links, and resume URL live in a single file:

- [`src/data/profile.ts`](src/data/profile.ts)

### Common Updates
- **Year / Semester or CGPA**: Update `education[0].yearSemester` and `education[0].scoreValue` in `src/data/profile.ts`.
- **Resume URL**: Update `contact.resumeUrl` in `src/data/profile.ts`.
- **IEEE Publication Link**: Update `research[0].publicationUrl` in `src/data/profile.ts` if needed.

## Deployment

This is a static Vite + React application and can be deployed to any static host (Vercel, Netlify, GitHub Pages, or Cloudflare Pages):

- **Build command**: `npm run build`
- **Output directory**: `dist`
