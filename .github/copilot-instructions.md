# Active Suite Project Guidelines

## Project Context

Active Suite is an Angular application for organizing, filtering, reviewing, and tracking penetration-testing findings across engagements. Supported data includes OSINT findings, vulnerabilities, hosts/nodes, credentials, attack paths, and evidence files.

Keep the architecture modular and extensible so new finding types and workflows can be added without restructuring the application.

## Technology

- Use Angular standalone components, Signals, and modern control flow.
- Use strict TypeScript. Do not use `any`; handle `null` and `undefined` explicitly.
- Use SCSS for component styling and CSS custom properties for shared design tokens.
- Use Angular Signals (`signal`, `computed`, `effect`, `input`, and `output`) for state.
- Use Vitest for unit tests.

## Architecture

- Keep code feature-oriented under `src/app/features/`.
- Put global singletons and the application shell under `src/app/core/`.
- Keep `src/app/shared/` strictly presentational and free of business logic.
- Use standalone components by default.
- Keep components focused on UI. Put finding state, filtering, and data operations in injectable services using Signals.
- Define clear TypeScript interfaces or types for findings, severities, statuses, and assets.
- Follow the route and component split already used in the project: separate TypeScript, HTML, and SCSS files when a template or stylesheet is non-trivial.
- Prefer focused changes that preserve the existing domain boundaries. For new features, use a structure such as `feature/components/`, `feature/services/`, `feature/store/`, routes, and the feature component as needed.

## SCSS And UI

- Give each component its own `<name>.component.scss`, linked with `styleUrl`.
- Use BEM-style class names such as `nav__link` and `nav__link--active`; do not use utility-class-only templates.
- Keep shared SCSS in `src/styles/`: `_tokens.scss`, `_mixins.scss`, `_reset.scss`, and `_icons.scss`.
- In component SCSS, use `@use 'mixins' as *;` when mixins are needed, including `space()`, `up()`, `hover`, `touch`, `focus-ring()`, `text()`, `truncate`, and `tint()`.
- Prefer tokens such as `var(--color-ink)` over hard-coded colors. Component-specific values may remain in that component's SCSS.
- Treat Figma as a visual reference, not as fixed responsive output.
- Use Grid, Flexbox, relative sizing, and `clamp()` instead of fixed page dimensions or viewport-width font sizing.
- Use consistent spacing from the project's scale and defined color, surface, typography, and radius tokens.
- Make tables, lists, sidebars, and navigation responsive. Include hover, focus, loading, and empty states where relevant.

## Security

- Never render raw findings, descriptions, proof-of-concept code, HTTP payloads, evidence, or user/scan input with `[innerHTML]`.
- Do not use `bypassSecurityTrustHtml` unless the content has been explicitly and correctly sanitized. Prefer plain text or code blocks.

## Testing And Commands

- Add focused Vitest tests for state/filter logic and key component behavior.
- Build one small slice at a time and review it before expanding scope.
- Outline a short plan before major structural changes.

Common commands:

- Dev server: `ng serve`
- Build: `ng build`
- Type check: `npx tsc --noEmit`
- Tests: `ng test`
- Lint: `ng lint`

## Source Of Truth

- Verify static asset paths in `angular.json` before changing `public/` assets.
- Follow the established patterns in neighboring components and services when implementing similar behavior.
