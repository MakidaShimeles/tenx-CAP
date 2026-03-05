# Workflow Rules — Tenx Impact Architect

## Agentic Engineering Principles
Every mistake becomes a rule. Rules are enforced here.

## Confirmed Rules
1. Use `lucide-react` for all icons — no emoji icons in UI
2. All API calls go through `src/api.ts` — never inline fetch/axios
3. All FastAPI handlers must be `async def`
4. No `any` types in TypeScript — use proper interfaces
5. CSS: vanilla custom properties only — no Tailwind
6. Role context is set via `RoleContext` — not URL params
7. Calculator logic lives in backend — frontend only sends inputs, receives outputs
8. Every pillar page has a "Book Demo" CTA at the bottom
9. Colors must follow the Red/White brand system from `conductor/techstack.md`
10. Recharts is preferred over Chart.js (already installed)

## Track Structure
- **Track-01**: Foundation — dashboard shell, sidebar, layout, role-select
- **Track-02**: Calculators — Knowledge Debt + TCU Bundle Builder
- **Track-03**: Immersive — Speed Simulator + 3D Skill Bridge

## File Naming
- Pages: `PascalCase.tsx` in `src/pages/`
- Components: `PascalCase.tsx` in `src/components/`
- Styles: `kebab-case.css` colocated with component or in `src/styles/`

## Mistakes Log
- (empty — add mistakes here as they occur)
