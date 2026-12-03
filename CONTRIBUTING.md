# Contributing to SwapShelf

Thank you for your interest in improving **SwapShelf — Campus Book Exchange Platform**.

## Development Workflow

1. Fork the repository and create a new feature branch from `main`:
   ```bash
   git checkout -b feat/your-feature-name
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the local development server:
   ```bash
   npm run dev
   ```
4. Verify TypeScript types and production bundle before opening a pull request:
   ```bash
   npm run lint
   npm run build
   ```

## Code Style & Guidelines

- Write strict TypeScript with explicit types in `src/types/index.ts`.
- Keep UI components modular and reusable inside `src/components/`.
- Validate all new forms with `react-hook-form` and `zod`.
- Ensure responsive behavior across mobile (`< 640px`), tablet, and desktop (`>= 1024px`) viewports.
- Never commit secrets, `.env` files, `node_modules/`, or `dist/`.

## Submitting Changes

Open a clear pull request describing what changed, why it helps students on campus, and include screenshots for any UI updates.
