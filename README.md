# Faculty Portfolio Website Template

A refined, responsive **8-page academic faculty portfolio** built with React, Vite, Tailwind CSS, Lucide Icons, and React Router. Designed as an easily customizable template for professors, lecturers, assistant professors, and academic researchers.

> **Demo Notice:** All biographical text, institutions, publications, DOIs, grants, awards, certifications, and contact information are placeholder demo records. Replace them with verified academic credentials before publishing.

## Pages Included

1. **Home (`/`)** — Split hero portrait, academic statistics strip, research highlights, areas of expertise, featured publications, and collaboration call-to-action.
2. **About (`/about`)** — Detailed academic biography, educational credentials, teaching philosophy, career milestone timeline, and personal academic interests.
3. **Experience (`/experience`)** — Current appointment spotlight, professional teaching timeline, academic governance responsibilities, and institutions worked with.
4. **Research (`/research`)** — Research areas, laboratory overview, filterable ongoing and completed projects, contributions, and collaborations.
5. **Publications (`/publications`)** — Searchable catalog with type tabs, year and sort filters, expandable abstracts, DOI links, and one-click APA citation copy.
6. **Teaching (`/teaching`)** — Teaching methodology, level-filtered courses and modules, syllabus resource outlines, and featured lectures.
7. **Achievements (`/achievements`)** — Awards and recognitions, interactive certificate preview cards, professional memberships, and filterable workshops table.
8. **Contact (`/contact`)** — Official office info, one-click email copy, academic profile links, validated contact form, and configurable campus location section.

## Project Structure

```text
├── public/                     # Static files served as-is
├── src/
│   ├── assets/images/          # Generated editorial academic photography
│   ├── components/             # Shared Header, Footer, Layout, PageHeader, BackToTop, etc.
│   ├── data/
│   │   └── facultyData.ts      # Single central file for customizing all faculty content
│   ├── hooks/                  # usePageMeta (SEO titles/descriptions) & useScrollReveal
│   ├── pages/                  # All 8 separate page components
│   ├── App.tsx                 # React Router routes configuration
│   ├── index.css               # Tailwind CSS v4 theme tokens & typography
│   └── main.tsx                # Application entry point
├── index.html                  # Fonts & base SEO metadata
├── package.json
├── vercel.json                 # SPA routing rewrite for Vercel
└── vite.config.ts
```

## Customizing Content

Open **`src/data/facultyData.ts`** to edit:

- Name, designation, department, institution, office hours, and email
- Biography paragraphs, teaching philosophy, and personal interests
- Education history, career milestones, and teaching appointments
- Research areas, funded projects, and collaborations
- Publications (titles, authors, venues, DOIs, abstracts, keywords)
- Courses, syllabus outlines, and featured lectures
- Awards, certifications, memberships, and workshops
- Campus location label, coordinates, and Google Maps search query

To replace photographs, place your images in `src/assets/images/` and update the `images` paths inside `facultyProfile`.

## Local Development

```bash
# Install dependencies
npm install

# Start the development server
npm run dev
```

## Production Build

```bash
# Type-check and compile production bundle
npm run lint
npm run build

# Preview production build locally
npm run preview
```

## Deployment (GitHub & Vercel)

1. Push this project folder to a new GitHub repository.
2. Sign in to [Vercel](https://vercel.com) and click **Add New → Project**.
3. Import your GitHub repository.
4. Confirm the detected build settings:
   - **Framework Preset:** Vite
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
5. Click **Deploy**. The included `vercel.json` ensures direct links and browser refreshes on all 8 routes resolve properly.

## Contact Form Integration

The contact form on `/contact` provides full client-side validation and confirmation UI. To deliver real messages in production, wire `handleSubmit` in `src/pages/ContactPage.tsx` to your preferred form endpoint (such as Formspree, Basin, or a university mail API).
