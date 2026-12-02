# Project memory

## Product intent & audience

- Full-stack web app for a dairy processing company, built with React (Vite) frontend and Django backend.
- Dual purpose: (1) present/showcase the dairy company publicly, and (2) help farmers transform their products (likely a farmer-facing tool/portal).
- French-language product — UI copy and user interactions expected in French.
- Example/placeholder company name seen: "Laiterie Valmont" (confirm whether real or demo name).

## Brand personality & voice

- Dairy/agri-food sector; tone likely professional, trustworthy, grounded, and close to producers/farmers.
- French-language communication throughout.

## Visual design & UX direction

- Production-quality, distinctive (non-cookie-cutter) aesthetics expected per global instructions.
- Stack-specific UI conventions: Tailwind CSS for styling, Lucide React for icons, React hooks, `@/` import alias to `src/`.
- No additional UI theme/icon packages unless explicitly requested.

## Decisions, constraints & rationale

- Frontend: Vite + React + Tailwind + Lucide React.
- Backend: Django.
- Import paths use `@/` alias (maps to `src/`).
- Avoid installing extra UI dependencies unless necessary.

## Open questions & assumptions

- Is "Laiterie Valmont" the real company name or a placeholder?
- What specific "transformation" workflows do farmers need (e.g., milk quality tracking, order submission, pricing, education)?
- Is the farmer-facing section authenticated/portal-based, or public?
- What Django API structure is expected (DRF, sessions vs. token auth)?
- Target deployment environment and hosting?