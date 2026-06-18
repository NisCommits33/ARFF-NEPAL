# ARFF Knowledge Base

An open, scalable documentation platform for Aviation Rescue and Firefighting (ARFF)
professionals — built to support exam preparation for the **CAAN (Civil Aviation Authority of
Nepal) Level 5 Aviation Fire Services Group** exam, while remaining structured to scale to
other regulators and aerodromes globally.

The site combines structured reference content (regulations, aircraft systems, operations
procedures) with interactive learning tools: flashcards, quick-reference tables, and
practice MCQ quizzes with optional Supabase-backed question loading and CAAN-style penalty scoring.

## Tech stack

| Layer | Technology |
|-------|------------|
| Static site framework | Docusaurus 3.8 (Classic preset, dual docs instances) |
| Language | TypeScript 5.8 |
| UI | React 19, CSS Modules, local design-system primitives |
| Content | MDX 3 |
| Search | Algolia DocSearch v3 (enabled when configured) |
| CMS | Git-backed MDX; browser editing via GitHub |
| Database / Auth scaffold | Supabase (Postgres + RLS) |
| Hosting | Vercel |
| CI | GitHub Actions |
| Package manager | pnpm 10 |
| Runtime | Node 22 |

## Project structure

```
arff-docs/
├── docs/                     # /docs section (reference content)
│   ├── arff/                 # ARFF Fundamentals
│   ├── aircraft-systems/     # Aircraft Systems
│   ├── regulations/          # Regulations & Standards (ICAO/CAAN)
│   ├── operations/           # Operations & Procedures
│   ├── general-knowledge/    # Nepal-specific general knowledge
│   └── glossary.mdx
├── exam-prep/                 # /exam-prep section
│   ├── mcq/                   # Practice MCQ banks
│   └── past-papers/           # Sample past papers
├── src/
│   ├── components/            # MCQQuiz, Flashcard, QuickReference, ui/, ContributorCard
│   ├── lib/                    # Supabase client helpers
│   ├── pages/                  # Landing page, Contribute page
│   └── theme/                  # Root theme wrapper
├── docusaurus.config.ts
├── sidebars.ts
├── tailwind.config.ts
└── vercel.json

supabase/
├── migrations/001_initial.sql  # questions, user_progress, quiz_attempts, bookmarks schema + RLS
└── seed.sql                     # sample MCQ data for 3 topics

.github/workflows/
├── build-check.yml             # typecheck + build + broken link check
└── algolia-crawl.yml           # post-deploy Algolia crawler trigger
```

## Local setup

### Prerequisites

- Node.js 22+
- pnpm 10 (`corepack enable` or `npm install -g pnpm@10`)

### Install and run

```bash
cd arff-docs
pnpm install
pnpm start
```

The dev server runs at `http://localhost:3000` by default.

### Build

```bash
pnpm build
```

## Environment variables

Copy `arff-docs/.env.local.example` to `arff-docs/.env.local` and fill in values as needed:

```
SUPABASE_URL=
SUPABASE_ANON_KEY=
ALGOLIA_APP_ID=
ALGOLIA_SEARCH_API_KEY=
ALGOLIA_INDEX_NAME=
```

- `SUPABASE_URL` / `SUPABASE_ANON_KEY` — wire the `MCQQuiz` component to a live Supabase
  project. A default project is already configured for development via
  `docusaurus.config.ts` `customFields`, but production deployments should set these
  explicitly.
- `ALGOLIA_*` — enables DocSearch once an Algolia application/index has been created. The
  search control stays hidden when these values are absent.

## Supabase

The `supabase/migrations/001_initial.sql` file defines:

- `questions` — MCQ bank (topic, section, difficulty, options, correct answer, ICAO/CAAN
  references)
- `user_progress`, `quiz_attempts`, `bookmarks` — scaffolded for future authenticated user
  features (auth UI is not yet implemented; these tables are schema-only at this stage)

Row Level Security (RLS) policies allow public read access to active questions, while
progress, attempt, and bookmark tables are restricted to authenticated users' own rows.

Run `supabase/seed.sql` against your project to populate sample questions for the
`fire-behaviour`, `icao-annex-14`, and `emergency-procedures` topics.

## Content model

Each reference page in `docs/` and `exam-prep/` follows a consistent structure:

1. Frontmatter (id, title, sidebar_label, description, tags, last_reviewed)
2. Overview
3. Key Concepts
4. ICAO Reference admonition
5. Topic deep-dive sections
6. Safety Critical warning admonition
7. Exam Tips (5 bullet points)
8. `<QuickReference />` — 5-row summary table
9. `<MCQQuiz />` — practice questions (CAAN penalty mode available)
10. Related Topics links

## Contributing

See [/contribute](arff-docs/src/pages/contribute.tsx) for contribution guidelines, including
how to propose new content, report inaccuracies, and the review process. Content accuracy
against current ICAO Annex 14 and CAAN regulations is the top priority — please cite sources
in pull requests.

## CI/CD

- **build-check.yml** — runs on PRs: typecheck, build, and broken-link check
  (`DOCUSAURUS_BROKEN_LINKS=throw`)
- **algolia-crawl.yml** — triggers the Algolia crawler after deployment (requires
  `ALGOLIA_CRAWLER_*` secrets)

Deployment is configured for Vercel via `vercel.json` (framework: `docusaurus`).
