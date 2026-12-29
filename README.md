# InfraFlow — Application Graph Builder

TypeScript/React application graph interface with React Flow, TanStack Query, Zustand and Mock Service Worker dependencies. Source is organized into app, components, services, mocks, store and types.

## Project structure

- `index.html` — Page entry point
- `public/` — Static assets
- `src/` — Application source

## Run locally

Install Node.js and npm. Use the repository's existing lockfiles and configure any required services before starting.


```bash
git clone https://github.com/sumitkshatrya/InfraFlow.git
cd InfraFlow
```
### Application


```bash
npm install
npm run dev
```
Available checks: `npm run build`, `npm run preview`, `npm run lint`, `npm run typecheck`.

## Technology

`react` · `vite` · `typescript` · `zustand` · `tailwindcss` · `reactflow` · `@tanstack/react-query` · `msw`

## Verification

Start the app and exercise graph interactions; inspect mock and service behavior. Set `VITE_USE_MOCKS` as appropriate for the local environment.

The commands above are defined by the repository. Build and runtime results should be checked in the target environment before deployment.

## Maintenance

Keep changes focused, document configuration requirements, and follow the [commit and review conventions](https://github.com/sumitkshatrya/sumitkshatrya/blob/main/CONTRIBUTING.md). Report reproducible bugs through the repository's issue tracker without including credentials or personal data.
