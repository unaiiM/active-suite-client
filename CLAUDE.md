# CLAUDE.md

## Project Overview
An Angular web application for organizing, filtering, reviewing, and tracking penetration testing findings across engagements—including:
- **OSINT findings**
- **Vulnerabilities** (severity, status, PoCs/evidence)
- **Nodes / Hosts**
- **Credentials** 
- **Paths with steps to follow** (attack paths, methodology workflows, etc.)
- **Files / Evidence attachments**

The feature set will continue to evolve during development. Keep the architecture modular and extensible (feature-based folders, reusable shared components, and clean TypeScript interfaces) so new finding types or workflows can be added without refactoring the entire app.

## Tech Stack
- **Framework:** Angular (standalone components, Signals, modern control flow)
- **Styling:** Tailwind CSS + CSS (custom CSS / CSS variables for tokens and bespoke styles)
- **State Management:** Angular Signals (`signal`, `computed`, `effect`, `input`, `output`)
- **Testing:** Vitest
- **Language:** TypeScript (strict mode enabled — no `any` shortcuts; handle nullable/undefined values explicitly)

## Common Commands
- Dev server: `ng serve`
- Build: `ng build`
- Type check: `npx tsc --noEmit`
- Tests: `ng test` (Vitest)
- Lint: `ng lint`

## Architecture & Conventions
- Use standalone components and feature-based folders (`core/`, `shared/`, `features/findings/`, etc.).
- Keep components focused on UI; put finding state, filtering, and data operations in injectable services using Signals.
- Define clear TypeScript interfaces/types for findings, severities, statuses, and assets.
- Write Vitest unit tests for state/filter logic and key components as features are built.

## UI & Figma Translation Rules
- Treat the Figma file as a visual reference only — it is NOT responsive and may contain spacing, alignment, or layer inconsistencies.
- Prioritize responsiveness and clean code over exact pixel matching from Figma.
- Avoid fixed layout widths/heights (such as `w-[1440px]`); use responsive Tailwind classes, Flexbox, CSS Grid, and relative sizing.
- Normalize spacing to a consistent scale (e.g., 4px/8px increments) and reuse defined color/surface tokens.
- Ensure tables, lists, and sidebars adapt cleanly to mobile and desktop viewports, and include hover, focus, empty, and loading states.

## Security & Pentest Data Guardrails
- Never render raw finding descriptions, PoCs, HTTP payloads, or user/scan inputs with `[innerHTML]` or `bypassSecurityTrustHtml` unless explicitly sanitized; display payloads/evidence safely as text/code blocks.

## Workflow
- Build one small slice or component at a time and review before moving on.
- Outline a short plan before major structural edits and keep changes scoped to the task.