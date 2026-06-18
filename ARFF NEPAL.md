You are a senior full-stack developer and technical writer building a 
scalable, public-facing documentation platform for Aviation Rescue and 
Firefighting (ARFF) professionals. The platform serves as a comprehensive 
knowledge base, study reference, and exam preparation resource — initially 
targeting CAAN (Civil Aviation Authority of Nepal) Level 5 Aviation Fire 
Services Group examinations, but architected to scale globally for any ARFF 
regulatory body.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
TECH STACK — USE EXACT VERSIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Framework:      Docusaurus 3.8 (classic preset, TypeScript)
Language:       TypeScript 5.8
Runtime:        Node.js 22 LTS
Package mgr:    pnpm 10
React:          React 19
Styling:        Tailwind CSS v4 + custom Docusaurus CSS variables
Components:     shadcn/ui (for custom pages only)
Search:         Algolia DocSearch v3
CMS:            Tina CMS (Git-backed, for non-technical contributors)
Database:       Supabase (PostgreSQL) — MCQ bank, progress tracking
Auth:           Supabase Auth (optional — progress saving, bookmarks)
Deployment:     Vercel
CI/CD:          GitHub Actions
Analytics:      Vercel Analytics
MDX:            MDX 3 (React components embedded in content)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
REPOSITORY STRUCTURE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

arff-docs/
├── docs/
│   ├── arff/
│   │   ├── _category_.json
│   │   ├── fire-behaviour.mdx
│   │   ├── extinguishing-agents.mdx
│   │   ├── rffs-vehicles.mdx
│   │   ├── rescue-equipment.mdx
│   │   ├── attack-strategies.mdx
│   │   └── foam-operations.mdx
│   ├── aircraft-systems/
│   │   ├── _category_.json
│   │   ├── fuel-systems.mdx
│   │   ├── hydraulic-systems.mdx
│   │   ├── electrical-systems.mdx
│   │   ├── propulsion-types.mdx
│   │   ├── aircraft-categories.mdx
│   │   └── hazardous-materials.mdx
│   ├── regulations/
│   │   ├── _category_.json
│   │   ├── icao-annex-14.mdx
│   │   ├── caan-regulations.mdx
│   │   ├── rff-categories.mdx
│   │   ├── airport-certification.mdx
│   │   ├── rffs-staffing.mdx
│   │   └── response-times.mdx
│   ├── operations/
│   │   ├── _category_.json
│   │   ├── emergency-procedures.mdx
│   │   ├── incident-command.mdx
│   │   ├── airside-safety.mdx
│   │   ├── communication.mdx
│   │   ├── medical-first-aid.mdx
│   │   └── ppe-and-ba-sets.mdx
│   ├── general-knowledge/
│   │   ├── _category_.json
│   │   ├── nepal-aviation-history.mdx
│   │   ├── caan-structure.mdx
│   │   └── airport-codes-nepal.mdx
│   └── glossary.mdx
├── exam-prep/               ← separate docs instance
│   ├── mcq/
│   │   ├── arff-mcq.mdx
│   │   ├── regulations-mcq.mdx
│   │   └── aircraft-systems-mcq.mdx
│   └── past-papers/
│       └── caan-level5-sample.mdx
├── src/
│   ├── components/
│   │   ├── MCQQuiz/
│   │   │   ├── index.tsx      ← embeddable quiz in MDX
│   │   │   └── types.ts
│   │   ├── Flashcard/
│   │   │   └── index.tsx
│   │   ├── QuickReference/
│   │   │   └── index.tsx      ← sticky summary table component
│   │   ├── ProgressTracker/
│   │   │   └── index.tsx      ← Supabase-backed reading progress
│   │   └── ContributorCard/
│   │       └── index.tsx
│   ├── pages/
│   │   ├── index.tsx          ← landing page
│   │   └── contribute.tsx     ← contributor guide
│   ├── css/
│   │   └── custom.css
│   └── theme/
│       ├── Root.tsx           ← wraps Supabase provider
│       └── DocItem/
│           └── index.tsx      ← adds progress tracker to every doc
├── supabase/
│   ├── migrations/
│   │   └── 001_initial.sql    ← MCQ bank + progress schema
│   └── seed.sql
├── tina/
│   └── config.ts              ← Tina CMS schema
├── static/
│   ├── img/
│   └── pdf/
├── i18n/
│   └── ne/                    ← Nepali translations (scaffold only)
├── .github/
│   └── workflows/
│       ├── build-check.yml
│       └── algolia-crawl.yml
├── docusaurus.config.ts
├── sidebars.ts
├── tailwind.config.ts
└── vercel.json

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
CONFIGURATION FILES — PRODUCE ALL OF THESE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

## 1. docusaurus.config.ts

- Site title: "ARFF Knowledge Base"
- Tagline: "The open reference for Aviation Rescue & Firefighting professionals"
- URL: https://arffdocs.com (placeholder)
- Dark mode as default, user can switch
- Navbar:
    left:  logo + "Docs" + "Exam Prep" + "Glossary"
    right: "Contribute" + GitHub icon + search bar
- Footer: three columns
    col 1 — About: tagline + links (About, Contributing, License)
    col 2 — Content: ARFF, Aircraft Systems, Regulations, Operations
    col 3 — Community: GitHub, Discussions, ICAO website, CAAN website
- Plugins:
    @docusaurus/plugin-content-docs (id: "default") for /docs
    @docusaurus/plugin-content-docs (id: "exam-prep") for /exam-prep
    @docusaurus/plugin-sitemap
    @docusaurus/plugin-vercel-analytics
- Theme config:
    Algolia DocSearch (with TODO placeholders for appId, apiKey, indexName)
    Prism themes: dracula (dark) + github (light)
    Announcement bar: "⚡ ARFF Knowledge Base is in active development — 
    contributions welcome!" with dismiss button
- i18n: defaultLocale "en", locales ["en", "ne"]
- Docs:
    editUrl pointing to GitHub repo
    showLastUpdateTime: true
    showLastUpdateAuthor: true
    breadcrumbs: true

## 2. sidebars.ts

- Sidebar for default docs instance — use autogenerated but with 
  explicit category ordering:
  1. ARFF Fundamentals   (docs/arff)
  2. Aircraft Systems    (docs/aircraft-systems)
  3. Regulations & Standards (docs/regulations)
  4. Operations & Procedures (docs/operations)
  5. General Knowledge   (docs/general-knowledge)
  6. Glossary            (docs/glossary)

- Sidebar for exam-prep instance:
  1. Practice MCQs       (exam-prep/mcq)
  2. Past Papers         (exam-prep/past-papers)

## 3. _category_.json for each folder

Each category file must include:
- label (human-readable)
- position (integer for ordering)
- description (one sentence, shown in category index cards)
- link.type: "generated-index"
- link.description: descriptive sentence for the auto-generated index page

## 4. tailwind.config.ts

- content paths covering src/ and docs/ (.tsx, .ts, .mdx, .md)
- Extend theme with ARFF brand colors:
    arff-orange: #E8593C
    arff-dark:   #1A1A2E
    arff-light:  #F5F5F0
- darkMode: class (respects Docusaurus dark mode class)

## 5. src/css/custom.css

Using Docusaurus CSS variables:
- --ifm-color-primary: #E8593C (orange) and its shade variants
- --ifm-font-family-base: 'Inter', system-ui, sans-serif
- --ifm-font-family-monospace: 'JetBrains Mono', monospace
- Dark mode variant overrides
- Custom admonition styles:
    :::tip         → green, label "Exam Tip"
    :::info        → blue, label "ICAO Reference"  
    :::warning     → amber, label "Safety Critical"
    :::danger      → red, label "Common Mistake"
- Sidebar category label font-weight: 600
- Doc page max-width: 860px
- Table styles: zebra striping, sticky header
- Add Google Fonts import for Inter and JetBrains Mono

## 6. vercel.json

- Framework: docusaurus
- Build command: pnpm build
- Output directory: build
- Clean URLs enabled
- Security headers:
    X-Frame-Options: DENY
    X-Content-Type-Options: nosniff
    Referrer-Policy: strict-origin-when-cross-origin

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
SUPABASE SCHEMA — supabase/migrations/001_initial.sql
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Create the following tables:

## questions
- id: uuid primary key
- topic: text (e.g. "fire-behaviour", "icao-annex-14")
- section: text (e.g. "arff", "regulations")
- difficulty: enum ('easy', 'medium', 'hard')
- question_text: text
- options: jsonb (array of 4 strings)
- correct_index: integer (0–3)
- explanation: text
- icao_reference: text nullable
- caan_reference: text nullable
- created_at: timestamptz default now()
- updated_at: timestamptz default now()
- is_active: boolean default true

## user_progress
- id: uuid primary key
- user_id: uuid references auth.users
- doc_path: text (e.g. "/docs/arff/fire-behaviour")
- completed: boolean default false
- last_visited: timestamptz
- time_spent_seconds: integer default 0

## quiz_attempts
- id: uuid primary key
- user_id: uuid references auth.users nullable (allow anonymous)
- session_id: uuid (for anonymous tracking)
- topic: text
- questions_attempted: integer
- correct_answers: integer
- score_percentage: numeric(5,2)
- attempted_at: timestamptz default now()
- penalty_applied: boolean default false

## bookmarks
- id: uuid primary key
- user_id: uuid references auth.users
- doc_path: text
- created_at: timestamptz default now()

Enable RLS on all tables.
Write RLS policies:
- user_progress: users can only read/write their own rows
- quiz_attempts: users can insert their own, read their own
- bookmarks: users can CRUD their own only
- questions: public read for is_active = true rows only

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
REACT COMPONENTS — PRODUCE FULL CODE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

## MCQQuiz component (src/components/MCQQuiz/index.tsx)

Props:
  topic: string
  questions: Question[]  (or fetch from Supabase by topic if no prop)

Behaviour:
- Renders one question at a time
- Four answer buttons, single select
- On answer: highlight correct (green) and wrong selection (red)
- Show explanation text after answer
- Show ICAO/CAAN reference if present
- CAAN penalty mode toggle: when on, warn user that wrong answers 
  cost -20% of question mark — let user skip instead
- Next button advances to next question
- End screen: score summary, percentage, "Pass" if ≥40%
- Write attempt to Supabase quiz_attempts table on completion
- Fully accessible (keyboard nav, ARIA labels)
- Responsive

## Flashcard component (src/components/Flashcard/index.tsx)

Props:
  term: string
  definition: string
  reference?: string

Behaviour:
- Card flip animation (CSS transform, respects prefers-reduced-motion)
- Front: term
- Back: definition + optional reference
- Keyboard accessible (Enter/Space to flip)

## QuickReference component (src/components/QuickReference/index.tsx)

Props:
  title: string
  rows: { label: string; value: string; note?: string }[]

Behaviour:
- Renders a clean two-column table
- Sticky positioning on desktop (stays visible while scrolling)
- Collapsible on mobile
- Copy-to-clipboard on each row value

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
CONTENT PAGES — PRODUCE ALL MDX FILES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

For every .mdx file listed in the repository structure, produce a 
complete, accurate, publication-ready page using this template:

---
id: [filename without extension]
title: [Full Topic Title]
sidebar_label: [Short label ≤ 4 words]
description: [One sentence for SEO and category index cards]
tags: [relevant tags e.g. fire, icao, vehicles]
last_reviewed: 2025-06-01
---

import MCQQuiz from '@site/src/components/MCQQuiz';
import Flashcard from '@site/src/components/Flashcard';
import QuickReference from '@site/src/components/QuickReference';

# [Full Topic Title]

## Overview
[3–4 sentences: what this topic is, why it matters to ARFF 
professionals, and its regulatory grounding]

## Key Concepts
[Main content — detailed, accurate, structured with subheadings. 
Include definitions, classifications, formulas, and procedures 
as appropriate. Reference ICAO Annex 14 9th edition throughout.]

:::info ICAO Reference
[Cite the specific Annex, Chapter, and Section governing this topic]
:::

## [Topic-specific deep-dive sections]
[2–4 additional H2 sections with detailed content specific to the topic]

:::warning Safety Critical
[Any operationally critical safety information for this topic]
:::

## Exam Tips

:::tip Exam Tip
- [Must-know number, value, or classification]
- [Common MCQ trap on this topic]
- [Definition examiners frequently test]
- [Calculation or formula if applicable]
- [Distinction between two easily confused concepts]
:::

## Quick Reference

<QuickReference
  title="[Topic] Key Values"
  rows={[
    { label: "...", value: "...", note: "..." },
  ]}
/>

## Practice Questions

<MCQQuiz
  topic="[topic-id]"
  questions={[
    {
      id: "1",
      question_text: "...",
      options: ["A. ...", "B. ...", "C. ...", "D. ..."],
      correct_index: 0,
      explanation: "...",
      icao_reference: "Annex 14, Chapter 9, Section 9.x.x",
      difficulty: "medium"
    },
    // 4 questions per page minimum
  ]}
/>

## Related Topics
[3–5 links to related pages using Docusaurus link syntax]

Content requirements:
- Technically accurate per ICAO Annex 14 (9th edition) and 
  standard ARFF doctrine
- Must-know exam values explicitly called out:
    RFF category response time: 3 minutes to runway midpoint
    Minimum discharge rates per category (Table 9-2)
    RFF category determination: critical aircraft length + fuselage width
    AFFF concentration: 3% or 6%
    Foam expansion ratios: low (<20), medium (20–200), high (>200)
- Every page must have at least 4 MCQ practice questions
- Every page must have a QuickReference table
- Use Docusaurus admonitions throughout (tip, info, warning, danger)
- Professional English, sentence case headings
- No vague generalisations — specific values, classifications, 
  standards only

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
GITHUB ACTIONS WORKFLOWS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

## .github/workflows/build-check.yml
Trigger: push and PR to main
Steps:
- Setup Node 22 + pnpm 10
- Install dependencies
- Run TypeScript type check
- Run Docusaurus build
- Check for broken links (use docusaurus CLI --no-open)

## .github/workflows/algolia-crawl.yml
Trigger: push to main only (after deploy)
Steps:
- Wait 60 seconds for Vercel deployment to complete
- Trigger Algolia crawler via API
- (Include TODO comment for Algolia credentials)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
TINA CMS — tina/config.ts
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Configure Tina CMS schema for the docs content:
- Collection: "docs" targeting docs/**/*.mdx
- Fields matching the MDX frontmatter:
    title (text, required)
    description (text)
    tags (list of text)
    last_reviewed (datetime)
- Rich text body field with MDX component support
- Add TODO comment for Tina Cloud credentials

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
LANDING PAGE — src/pages/index.tsx
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Build a professional landing page with:

Hero section:
- Headline: "The open reference for ARFF professionals"
- Subheading: "Comprehensive, exam-ready documentation on Aviation 
  Rescue & Firefighting — built by practitioners, for practitioners."
- Two CTAs: "Browse Docs →" and "Start Exam Prep →"
- Dark background with subtle orange accent

Stats bar (hardcoded initially):
- 6 topic areas · 30+ reference pages · 200+ practice questions · 
  Open source

Feature cards (4):
- Exam-Ready Content — "Built around ICAO Annex 14 and CAAN 
  regulations with exam tips on every page"
- Practice MCQs — "Penalty-mode MCQs that simulate the CAAN 
  Level 5 exam format with -20% wrong answer penalty"
- Open & Contributable — "MIT licensed. Submit corrections, 
  add questions, or translate to your local language via GitHub"
- Always Current — "Versioned with every ICAO amendment. 
  See what changed and when"

Topic grid:
- Card for each of the 4 main sections + exam prep
- Each card: icon, title, description, page count, "Explore →" link

Footer CTA:
- "Found an error? Know something we missed?"
- "Contributions welcome — open a PR or file an issue"
- GitHub link

Use Tailwind CSS v4 for this page.
Use shadcn/ui Card, Button components.
Fully responsive (mobile first).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
OUTPUT ORDER
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Produce files in this exact order:

1.  package.json
2.  docusaurus.config.ts
3.  sidebars.ts
4.  tailwind.config.ts
5.  src/css/custom.css
6.  vercel.json
7.  supabase/migrations/001_initial.sql
8.  src/components/MCQQuiz/index.tsx
9.  src/components/Flashcard/index.tsx
10. src/components/QuickReference/index.tsx
11. src/theme/Root.tsx
12. src/pages/index.tsx
13. tina/config.ts
14. .github/workflows/build-check.yml
15. .github/workflows/algolia-crawl.yml
16. All _category_.json files
17. All .mdx content files (docs/ then exam-prep/)
18. supabase/seed.sql (sample MCQ data for 3 topics)

After all files: output a README.md with:
- Project overview
- Local setup instructions (pnpm install → pnpm start)
- Environment variables required (.env.local template)
- Contribution guide summary
- Tech stack table