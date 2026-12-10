# Maths SEE MCQ

A mathematics examination preparation platform for **25MAT204 — Discrete Mathematical Structures**.

## Overview

**Maths SEE MCQ** provides a focused, editorial examination interface built around a verified 100-question bank covering all five syllabus units. Each quiz randomizes question order without duplicates, evaluates answers immediately on selection, locks the first submitted answer to preserve scoring integrity, and presents a complete post-quiz transcript with step-by-step mathematical explanations.

## Core Features

- **Six Examination Modes**: Individual 20-question quizzes for Units I–V plus a **Mixed 20** stratified draw (exactly 4 random questions from each unit).
- **Immediate Answer Feedback & Locking**: Selecting an option highlights correctness immediately, reveals the relevant formula and mathematical explanation, and locks the first answer so marks remain accurate.
- **Interactive Question Navigator**: Collapsible palette tracking correctly answered, incorrectly answered, unattempted, and current questions.
- **Mathematical Typesetting & Diagrams**: Inline/display KaTeX equations and custom SVG Hasse diagrams for Unit II poset and lattice problems.
- **Complete Answer Review**: Post-submission transcript displaying total marks, percentage, breakdown counts, all four options per question, and filters for *All questions*, *Correct answers*, and *Incorrect answers*.
- **Light & Dark Themes**: Warm archival paper light mode and evening charcoal dark mode.

## Syllabus Coverage

| Unit | Topic | Questions |
| :--- | :--- | :---: |
| **Unit I** | Mathematical Logic | 20 |
| **Unit II** | Relations | 20 |
| **Unit III** | Groups and Coding Theory | 20 |
| **Unit IV** | Combinatorics | 20 |
| **Unit V** | Generating Functions and Recurrence Relations | 20 |
| **Mixed 20** | Stratified draw (4 questions × 5 units) | 20 |

## Technology Stack

- **Framework**: React 19, TypeScript, Vite 7
- **Styling & Typography**: Tailwind CSS v4, Instrument Serif, Geist, IBM Plex Mono
- **Math & Motion**: KaTeX, Motion, Lucide React
- **Testing**: Node.js built-in test runner (`node --test`)

## Getting Started

### Installation

```bash
cd axiom
npm install
```

### Local Development

```bash
cd axiom
npm run dev
```

### Automated Tests

```bash
cd axiom
npm test
```

### Production Build

```bash
cd axiom
npm run build
```

## Project Structure

```text
Maths-SEE/
├── .gitignore
├── README.md
└── axiom/
    ├── index.html
    ├── package.json
    ├── tsconfig.json
    ├── vercel.json
    ├── vite.config.ts
    ├── qa/
    │   └── engine.test.mjs
    └── src/
        ├── App.tsx
        ├── index.css
        ├── main.tsx
        ├── types.ts
        ├── components/
        │   ├── Footer.tsx
        │   ├── HasseDiagram.tsx
        │   ├── Masthead.tsx
        │   ├── MathText.tsx
        │   └── MathWireframe.tsx
        ├── context/
        │   └── AxiomContext.tsx
        ├── data/
        │   └── questions.json
        ├── engine/
        │   └── examEngine.ts
        └── pages/
            ├── OverviewPage.tsx
            ├── QuizPage.tsx
            └── ResultsPage.tsx
```

## Deployment (Vercel)

This repository is configured for zero-config deployment on Vercel with `axiom/vercel.json`:

1. Import the repository in Vercel.
2. Set the **Root Directory** to `axiom`.
3. Confirm the build settings:
   - **Framework Preset**: Vite
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
4. Deploy. Client-side routing rewrites are handled by `axiom/vercel.json`.

---

Developed by **Ishaan Kombrabail**
