# QPilot

QPilot is an enterprise-grade AI-powered QA platform built as a monorepo with strict TypeScript, scalable services, and extension points for AI-driven test generation.

## Architecture

- `apps/web` - Next.js marketing and product UI.
- `apps/extension` - browser extension runtime scaffold.
- `apps/desktop` - placeholder for a future Electron or desktop client.
- `services/*` - API microservices with dedicated responsibilities.
- `packages/*` - shared libraries, UI components, SDKs, prompts, and type contracts.

## Getting Started

1. Install dependencies:
   ```bash
   pnpm install
   ```
2. Generate Prisma client:
   ```bash
   pnpm prisma generate
   ```
3. Run development services:
   ```bash
   pnpm dev
   ```
4. Run lint and tests:
   ```bash
   pnpm lint
   pnpm test
   ```

## Docker

```bash
docker compose up --build
```
