# ARFF Nepal — Product Gist

## What the product is

ARFF Nepal is a trustworthy bilingual learning and reference platform for Aviation Rescue and Firefighting professionals, trainees, and exam candidates in Nepal.

The product should make technical ARFF knowledge easier to find, understand, study, and verify. It is an educational reference—not a replacement for approved airport SOPs, incident command, formal training, or emergency operational direction.

## Primary users

- ARFF and RFFS personnel
- Airport firefighters and rescue crews
- CAAN and airport-service exam candidates
- Instructors and training organizations
- Aviation safety professionals who need a structured ARFF reference

## Core product experience

1. Users browse structured ARFF topics such as fire behaviour, extinguishing agents, vehicles, rescue equipment, aircraft systems, regulations, incident command, communications, PPE, medical aid, and airside safety.
2. Topic cards use the supplied image library, with accessible contrast treatments so titles and summaries remain readable over photography.
3. Each topic provides concise explanations, definitions, procedures for study, diagrams or images where useful, references, and links to related material.
4. Sources are visible and traceable. Public references link to their original pages. Supplied extracts are identified through source notes without publishing excessive copyrighted text.
5. A future signed-in AI tutor answers questions in English or Nepali using only approved ARFF Nepal content and supplied sources. Answers stream with citations, state when evidence is insufficient, and never improvise command advice for active emergencies.
6. Learners can later use quizzes, flashcards, progress tracking, bookmarks, and revision paths built from the same verified content model.

## How it should work

The content system ingests authored topic pages and approved source extracts, normalizes them, records source metadata, and makes them searchable. Conventional search handles direct discovery. Semantic and keyword retrieval can supply grounded evidence to the AI tutor.

Authenticated users privately retain conversations and learning progress. Server-side APIs verify identity, ownership, quotas, and request validity before accessing retrieval or AI providers. Provider keys and privileged database credentials remain server-only.

The platform should be responsive, accessible, fast on low-bandwidth mobile connections, indexable by search engines, and deployable through automated staging and production pipelines.

## Product principles

- Safety before convenience
- Evidence before confident wording
- Clear citations and source provenance
- English and Nepali support
- Mobile-first, keyboard-accessible UI
- Strong readability in dark and light themes
- Private user data with least-privilege access
- Modular architecture that can scale without an early rewrite
- Observability without logging private message content

## Initial scalable product boundaries

- Public knowledge library and search
- Source notes and citation model
- Optional account system
- Grounded, citation-first AI tutor behind a feature flag
- Private conversation history with usage limits
- Content ingestion and validation pipeline
- Automated unit, API, database, accessibility, and browser tests
- Staging deployment before production rollout

## Preserved inputs for the rebuild

- `Source/`: supplied reference extracts
- `Images/`: logos, topic covers, screenshots, and other visual assets

This document captures the product direction only. Framework, database, hosting, content architecture, authentication, AI provider, costs, licensing, moderation, analytics, and rollout decisions should be reconsidered deliberately during the new planning phase.
