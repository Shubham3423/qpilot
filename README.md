# QPilot

QPilot is an AI-powered QA workflow learning platform. Phase 1 focuses on capturing manual testing sessions as structured workflow events and turning completed sessions into application journeys.

## What Phase 1 includes

- a strict TypeScript pnpm monorepo
- shared recording domain types for sessions, events, workflows, and locator candidates
- a recorder service with session lifecycle management and journey generation
- a browser extension foundation for start/stop recording and event capture concepts
- a minimal Next.js landing experience that explains the MVP

## Architecture

- `apps/web` - Next.js landing experience
- `apps/extension` - Manifest V3 foundation for recording UI and event handling concepts
- `services/recorder` - session lifecycle orchestration and journey generation
- `packages/types` - reusable domain contracts
- `packages/shared` - environment, logging, and shared infra helpers

## Local development

```bash
pnpm install
pnpm build
pnpm lint
pnpm typecheck
pnpm test
```

## Extension loading

1. Build the extension package.
2. Open `chrome://extensions`.
3. Enable Developer mode.
4. Load the unpacked extension directory from `apps/extension`.

## Security note

Sensitive values are redacted before persistence. Password-like input is recorded as an interaction without storing the secret.

## Current limitations

- Phase 1 uses an in-memory recorder repository.
- The browser extension is a foundation and does not yet implement full browser instrumentation beyond structured event capture concepts.

## Future roadmap

- persistent workflow memory
- Playwright automation generation
- AI-driven workflow reasoning
- MCP server integration
